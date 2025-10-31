import { api } from '../../../shared/services/http';
import { store } from '../../../redux/store';
import type { InstitutionRequest, InstitutionResponse } from '../types/institution';

export const institutionService = {
  async getInstitution(code: string): Promise<InstitutionResponse> {
    const { accessToken } = store.getState().auth;
    const res = await api.get(`/institutions/${code}`, {
      headers: { Authorization: `Bearer ${accessToken}` },
    });
    return res.data.data;
  },

  async createInstitution(payload: InstitutionRequest): Promise<InstitutionResponse> {
    const { accessToken } = store.getState().auth;
    const res = await api.post(`/institutions`, payload, {
      headers: { Authorization: `Bearer ${accessToken}` },
    });
    return res.data.data;
  },

  async updateInstitution(code: string, payload: InstitutionRequest): Promise<InstitutionResponse> {
    const { accessToken } = store.getState().auth;
    const res = await api.put(`/institutions/${code}`, payload, {
      headers: { Authorization: `Bearer ${accessToken}` },
    });
    return res.data.data;
  },

  async uploadLogo(code: string, file: File): Promise<string> {
    const { accessToken } = store.getState().auth;
    const formData = new FormData();
    formData.append('file', file);
    const res = await api.post(`/institutions/${code}/logo`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
        Authorization: `Bearer ${accessToken}`,
      },
    });
    return res.data.data.logoUrl;
  },
};
