import { store } from '../redux/store';
import { refreshTokenAsync, logout } from '../redux';

// Estado para manejar refresh concurrente
let isRefreshing = false;
let refreshPromise: Promise<any> | null = null;

// Queue de requests pendientes durante refresh
let pendingRequests: Array<{
  resolve: (value: Response) => void;
  reject: (reason: any) => void;
  request: () => Promise<Response>;
}> = [];

// Procesar queue de requests pendientes
const processQueue = (error: any = null) => {
  pendingRequests.forEach(({ resolve, reject, request }) => {
    if (error) {
      reject(error);
    } else {
      request().then(resolve).catch(reject);
    }
  });
  pendingRequests = [];
};

// Interceptor mejorado para requests con manejo automático de refresh token
export const fetchWithAuth = async (url: string, options: RequestInit = {}): Promise<Response> => {
  const state = store.getState();
  const { accessToken } = state.auth;

  // Función para realizar el request
  const makeRequest = async (token: string | null = accessToken): Promise<Response> => {
    const headers = {
      'Content-Type': 'application/json',
      ...options.headers,
      ...(token && { Authorization: `Bearer ${token}` }),
    };

    return fetch(url, {
      ...options,
      headers,
    });
  };

  // Si ya hay un refresh en progreso, agregar a la queue
  if (isRefreshing && refreshPromise) {
    return new Promise((resolve, reject) => {
      pendingRequests.push({
        resolve,
        reject,
        request: () => makeRequest(),
      });
    });
  }

  // Realizar request inicial
  let response = await makeRequest();

  // Si el request falla con 401 (Unauthorized), intentar refresh token
  if (response.status === 401) {
    const currentState = store.getState();
    const { refreshToken } = currentState.auth;

    if (!refreshToken) {
      console.log('❌ No hay refresh token disponible');
      store.dispatch(logout());
      throw new Error('Token expirado y no hay refresh token');
    }

    // 🔒 Evitar múltiples refresh simultáneos
    if (isRefreshing && refreshPromise) {
      console.log('⏳ Refresh en progreso, agregando a la queue...');
      return new Promise((resolve, reject) => {
        pendingRequests.push({
          resolve,
          reject,
          request: () => makeRequest(),
        });
      });
    }

    console.log('🔄 Token expirado (401), intentando renovar...');
    
    try {
      // Marcar como refreshing y crear promesa
      isRefreshing = true;
      refreshPromise = store.dispatch(refreshTokenAsync(refreshToken)).unwrap();
      
      // Esperar a que termine el refresh
      await refreshPromise;
      
      console.log('✅ Token renovado exitosamente via interceptor');
      
      // Obtener el nuevo token del estado actualizado
      const newState = store.getState();
      const newAccessToken = newState.auth.accessToken;
      
      if (!newAccessToken) {
        throw new Error('No se obtuvo nuevo token después del refresh');
      }
      
      // Procesar queue con éxito
      processQueue();
      
      // Reintentar el request original con el nuevo token
      response = await makeRequest(newAccessToken);
      
    } catch (error) {
      console.error('❌ Error al renovar token via interceptor:', error);
      console.log('🚪 Cerrando sesión automáticamente');
      
      // Procesar queue con error
      processQueue(error);
      
      store.dispatch(logout());
      throw new Error('Token expirado y no se pudo renovar');
    } finally {
      // Limpiar estado de refreshing
      isRefreshing = false;
      refreshPromise = null;
    }
  }

  return response;
};
