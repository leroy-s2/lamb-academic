# Sistema de Refresh Token Automático

## 🔄 Cómo Funciona

El sistema implementado maneja automáticamente la renovación de tokens de acceso para mantener la sesión del usuario sin interrupciones.

### 🏗️ Arquitectura

```
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐
│   useTokenRefresh   │    │   fetchWithAuth      │    │   API Backend      │
│   (Hook)            │    │   (Interceptor)      │    │                    │
├─────────────────┤    ├──────────────────┤    ├─────────────────┤
│ ⏰ Verifica cada │    │ 🔄 Renueva en     │    │ 🔐 Valida tokens │
│   60 segundos    │    │   requests 401    │    │   JWT            │
│ 📅 5min antes    │    │ 🔁 Reintenta      │    │ ⚡ Expira tokens │
│   de expirar     │    │   automáticamente │    │   seguridad      │
└─────────────────┘    └──────────────────┘    └─────────────────┘
```

## 🚀 Implementación

### 1. Hook de Renovación Automática (`useTokenRefresh`)

```typescript
// Se ejecuta en AppRoutes para toda la aplicación
export default function AppRoutes() {
  useInitializeAuth();    // Carga estado inicial
  useTokenRefresh();      // 🔄 Sistema automático de refresh
  // ...
}
```

**Características:**
- ⏰ **Verificación cada 60 segundos**: Chequea si el token está próximo a expirar
- 📅 **Margen de 5 minutos**: Renueva el token antes de que expire
- 🔄 **Renovación automática**: Sin intervención del usuario
- 🧹 **Cleanup automático**: Limpia intervals al desmontar

### 2. Interceptor de Requests (`fetchWithAuth`)

```typescript
// Usar en lugar de fetch normal
const response = await fetchWithAuth('/api/user/profile');
```

**Flujo de trabajo:**
1. 🚀 **Request inicial** con token actual
2. ❌ **Si falla (401)**: Token expirado
3. 🔄 **Renovación automática** del token
4. 🔁 **Reintento del request** con nuevo token
5. ✅ **Respuesta exitosa** o error final

### 3. Redux Thunks

#### `refreshTokenAsync`
```typescript
// Llamada automática desde el hook o interceptor
dispatch(refreshTokenAsync(refreshToken));
```

**Payload del backend:**
```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIs..."
}
```

**Respuesta esperada:**
```json
{
  "data": {
    "accessToken": "nuevo_access_token",
    "refreshToken": "nuevo_refresh_token",
    "user": { "firstName": "...", "lastName": "...", "role": "..." }
  }
}
```

## 🛡️ Manejo de Estados

### AuthSlice - Estados del Refresh Token

```typescript
// ⏳ Renovando token
.addCase(refreshTokenAsync.pending, (state) => {
  state.isLoading = true;
})

// ✅ Token renovado exitosamente
.addCase(refreshTokenAsync.fulfilled, (state, action) => {
  state.accessToken = action.payload.accessToken;
  state.refreshToken = action.payload.refreshToken;
  // Guardado automático en localStorage
})

// ❌ Error al renovar - Logout automático
.addCase(refreshTokenAsync.rejected, (state) => {
  // Limpia todo el estado y localStorage
  state.isAuthenticated = false;
})
```

## 📱 Ejemplo de Uso

### Servicio con Renovación Automática

```typescript
import { fetchWithAuth } from '../utils/fetchWithAuth';

export const userService = {
  async getProfile() {
    // 🔄 Renovación automática si token expira
    const response = await fetchWithAuth('/api/user/profile');
    return response.json();
  },

  async updateProfile(data) {
    const response = await fetchWithAuth('/api/user/profile', {
      method: 'PUT',
      body: JSON.stringify(data),
    });
    return response.json();
  }
};
```

### Hook de Usuario

```typescript
export const useUserProfile = () => {
  const [profile, setProfile] = useState(null);
  
  const fetchProfile = async () => {
    try {
      // 🔄 Si token expira, se renueva automáticamente
      const data = await userService.getProfile();
      setProfile(data);
    } catch (error) {
      // Error después de intentar renovar token
      console.error('Error:', error);
    }
  };

  return { profile, fetchProfile };
};
```

## ⚙️ Configuración

### Tiempos de Renovación

```typescript
// Hook useTokenRefresh
const timeUntilExpiry = tokenPayload.exp - currentTime;

// 🕐 Renueva 5 minutos antes de expirar
if (timeUntilExpiry < 300 && timeUntilExpiry > 0) {
  dispatch(refreshTokenAsync(refreshToken));
}

// ⏰ Verifica cada 60 segundos
setInterval(checkAndRefreshToken, 60000);
```

### Personalizar Configuración

```typescript
// En useTokenRefresh.ts
const REFRESH_THRESHOLD = 300;  // 5 minutos en segundos
const CHECK_INTERVAL = 60000;   // 60 segundos en ms

// En fetchWithAuth.ts
if (response.status === 401 && refreshToken) {
  // Lógica de renovación automática
}
```

## 🔒 Seguridad

### Protecciones Implementadas

1. **🛡️ Validation de Token**: Decodifica JWT para verificar expiración
2. **🔄 Renovación Proactiva**: Antes de que expire, no después
3. **🚪 Logout Automático**: Si falla la renovación
4. **🧹 Limpieza Completa**: localStorage y estado Redux
5. **⚡ Sin Bucles Infinitos**: Manejo de errores controlado

### Flujo de Seguridad

```
Token válido (>5min) ─── ✅ Request normal
       │
Token próximo (<5min) ─── 🔄 Renovación automática ─── ✅ Continúa
       │                         │
Token expirado ──────────── 🔄 Renovación en request ─── ✅ Reintenta
       │                         │
Refresh fallido ─────────── ❌ Logout automático ─── 🚪 Redirect login
```

## 📊 Monitoreo

### Logs en Consola

```
🔄 Token próximo a expirar, renovando automáticamente...
✅ Token renovado exitosamente
❌ No se pudo renovar el token, cerrando sesión
```

### Redux DevTools

- **Estado en tiempo real** del auth
- **Acciones de refresh** tracked
- **Timeline** de renovaciones

## ✅ Ventajas del Sistema

1. **🔄 Transparente**: Usuario no nota las renovaciones
2. **⚡ Proactivo**: Renueva antes de expirar
3. **🛡️ Seguro**: Logout automático si falla
4. **🧹 Limpio**: Sin memory leaks ni intervals huérfanos
5. **📱 Escalable**: Funciona con cualquier API call
6. **🔧 Configurable**: Fácil de ajustar tiempos
7. **🐛 Debuggeable**: Logs claros y Redux DevTools

El sistema garantiza que los usuarios mantengan su sesión activa sin interrupciones, mejorando significativamente la UX mientras mantiene la seguridad.