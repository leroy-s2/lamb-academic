import { api } from '../../../shared/services/http';
import { store } from '../../../redux/store';

const BASE_URL = 'http://localhost:8081/api/v1/categories';

export const categoriesService = {
  async getAll() {
    const { accessToken } = store.getState().auth;
    try {
      const response = await api.get(`${BASE_URL}`, {
        headers: { Authorization: `Bearer ${accessToken}` }
      });
      return response.data;
    } catch (error: any) {
      throw new Error(`Error al obtener categorías: ${error?.response?.data || error?.message || String(error)}`);
    }
  },

  async getById(id: string | number) {
    const { accessToken } = store.getState().auth;
    try {
      const response = await api.get(`${BASE_URL}/${id}`, {
        headers: { Authorization: `Bearer ${accessToken}` }
      });
      return response.data;
    } catch (error: any) {
      throw new Error(`Error al obtener categoría ${id}: ${error?.response?.data || error?.message || String(error)}`);
    }
  },

  async create(category: { name: string; description?: string; active?: boolean }) {
    const { accessToken } = store.getState().auth;
    try {
      const response = await api.post(`${BASE_URL}`, category, {
        headers: { Authorization: `Bearer ${accessToken}` }
      });
      return response.data;
    } catch (error: any) {
      throw new Error(`Error al crear categoría: ${error?.response?.data || error?.message || String(error)}`);
    }
  },

  async update(id: string | number, category: { name?: string; description?: string; active?: boolean }) {
    const { accessToken } = store.getState().auth;
    try {
      const response = await api.put(`${BASE_URL}/${id}`, category, {
        headers: { Authorization: `Bearer ${accessToken}` }
      });
      return response.data;
    } catch (error: any) {
      throw new Error(`Error al actualizar categoría ${id}: ${error?.response?.data || error?.message || String(error)}`);
    }
  },

  async remove(id: string | number) {
    const { accessToken } = store.getState().auth;
    try {
      const response = await api.delete(`${BASE_URL}/${id}`, {
        headers: { Authorization: `Bearer ${accessToken}` }
      });
      return response.data;
    } catch (error: any) {
      throw new Error(`Error al eliminar categoría ${id}: ${error?.response?.data || error?.message || String(error)}`);
  }
  },

  // Health check / ping endpoint
  async ping() {
    const { accessToken } = store.getState().auth;
    try {
      const response = await api.get(`${BASE_URL}/ping`, {
        headers: { Authorization: `Bearer ${accessToken}` }
      });
      return response.data;
    } catch (error: any) {
      throw new Error(`Error en ping de categorías: ${error?.response?.data || error?.message || String(error)}`);
    }
  },
};

export default categoriesService;
