import { api } from '../../../shared/services/http';
import { store } from '../../../redux/store';
import type { InstitutionSetting } from "../types/settings";

export const settingsService = {
  async getSettings(code: string): Promise<InstitutionSetting[]> {
    const { accessToken } = store.getState().auth;
    const res = await api.get(`/institutions/${code}/settings`, {
      headers: { Authorization: `Bearer ${accessToken}` }
    });
    return res.data.data;
  },

  async getSetting(code: string, module: string, key: string): Promise<InstitutionSetting> {
    const { accessToken } = store.getState().auth;
    const res = await api.get(`/institutions/${code}/settings/${module}/${key}`, {
      headers: { Authorization: `Bearer ${accessToken}` }
    });
    return res.data.data;
  },

  async createSetting(code: string, setting: InstitutionSetting): Promise<InstitutionSetting> {
    const { accessToken } = store.getState().auth;
    const res = await api.post(`/institutions/${code}/settings`, setting, {
      headers: { Authorization: `Bearer ${accessToken}` }
    });
    return res.data.data;
  },

  async updateSetting(id: number, setting: InstitutionSetting): Promise<InstitutionSetting> {
    const { accessToken } = store.getState().auth;
    const res = await api.put(`/institutions/settings/${id}`, setting, {
      headers: { Authorization: `Bearer ${accessToken}` }
    });
    return res.data.data;
  },

  async deleteSetting(id: number): Promise<void> {
    const { accessToken } = store.getState().auth;
    await api.delete(`/institutions/settings/${id}`, {
      headers: { Authorization: `Bearer ${accessToken}` }
    });
  },
};
