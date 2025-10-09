import { useState } from 'react';
import { logout } from '../services';

export const useLogout = () => {
  const [loading, setLoading] = useState(false);

  const handleLogout = async (
    onSuccess?: () => void,
    onError?: (message: string) => void
  ) => {
    setLoading(true);
    try {
      const refreshToken = localStorage.getItem('refreshToken');
      if (refreshToken) {
        await logout(refreshToken);
      }
      
      onSuccess?.();
      
      // Simular tiempo de carga como en el login
      setTimeout(() => {
        // Limpiar localStorage
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        localStorage.removeItem('user');

        // Redirigir al login
        window.location.href = '/log';
      }, 800);

    } catch (error: any) {
      onError?.(error.message || 'Error al cerrar sesión');
      // Aún así limpiamos y redirigimos en caso de error
      setTimeout(() => {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        localStorage.removeItem('user');
        window.location.href = '/log';
      }, 500);
    } finally {
      // No ponemos setLoading(false) aquí porque queremos mantener el loading hasta la redirección
    }
  };

  return {
    handleLogout,
    loading
  };
};