import { fetchWithAuth } from '../../../utils/fetchWithAuth';

const BASE_URL = 'http://localhost:8080/api/v1/categories';

export const categoriesService = {
  async getAll() {
    const response = await fetchWithAuth(`${BASE_URL}`);
    if (!response.ok) {
      const text = await response.text();
      throw new Error(`Error al obtener categorías: ${text}`);
    }
    return response.json();
  },

  async getById(id: string | number) {
    const response = await fetchWithAuth(`${BASE_URL}/${id}`);
    if (!response.ok) {
      const text = await response.text();
      throw new Error(`Error al obtener categoría ${id}: ${text}`);
    }
    return response.json();
  },

  async create(category: { name: string; description?: string; active?: boolean }) {
    const response = await fetchWithAuth(`${BASE_URL}`, {
      method: 'POST',
      body: JSON.stringify(category),
    });

    if (!response.ok) {
      const text = await response.text();
      throw new Error(`Error al crear categoría: ${text}`);
    }

    return response.json();
  },

  async update(id: string | number, category: { name?: string; description?: string; active?: boolean }) {
    const response = await fetchWithAuth(`${BASE_URL}/${id}`, {
      method: 'PUT',
      body: JSON.stringify(category),
    });

    if (!response.ok) {
      const text = await response.text();
      throw new Error(`Error al actualizar categoría ${id}: ${text}`);
    }

    return response.json();
  },

  async remove(id: string | number) {
    const response = await fetchWithAuth(`${BASE_URL}/${id}`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      const text = await response.text();
      throw new Error(`Error al eliminar categoría ${id}: ${text}`);
    }

    return response.json();
  },

  // Health check / ping endpoint
  async ping() {
    const response = await fetchWithAuth(`${BASE_URL}/ping`);
    if (!response.ok) {
      const text = await response.text();
      throw new Error(`Error en ping de categorías: ${text}`);
    }
    return response.json();
  },
};

export default categoriesService;
