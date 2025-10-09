import { fetchWithAuth } from '../../utils/fetchWithAuth';

// Ejemplo de servicio que usa el fetchWithAuth para renovación automática
export const userService = {
  // Obtener perfil del usuario (requiere autenticación)
  async getProfile() {
    const response = await fetchWithAuth('http://localhost:8080/api/v1/user/profile');
    
    if (!response.ok) {
      throw new Error('Error al obtener perfil');
    }
    
    return response.json();
  },

  // Actualizar perfil del usuario
  async updateProfile(profileData: any) {
    const response = await fetchWithAuth('http://localhost:8080/api/v1/user/profile', {
      method: 'PUT',
      body: JSON.stringify(profileData),
    });
    
    if (!response.ok) {
      throw new Error('Error al actualizar perfil');
    }
    
    return response.json();
  },

  // Obtener lista de usuarios (ejemplo para admins)
  async getUsers() {
    const response = await fetchWithAuth('http://localhost:8080/api/v1/admin/users');
    
    if (!response.ok) {
      throw new Error('Error al obtener usuarios');
    }
    
    return response.json();
  },
};