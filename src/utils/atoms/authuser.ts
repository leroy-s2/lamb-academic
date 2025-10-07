import { atom } from 'jotai';

// Guarda los tokens y datos de usuario
export const accessTokenAtom = atom<string | null>(null);
export const refreshTokenAtom = atom<string | null>(null);
export const userAtom = atom<any | null>(null);

// Helper para cargar desde localStorage al iniciar la app
export const initializeAuthAtom = atom(null, (_, set) => {
  set(accessTokenAtom, localStorage.getItem('accessToken'));
  set(refreshTokenAtom, localStorage.getItem('refreshToken'));
  const userStr = localStorage.getItem('user');
  set(userAtom, userStr ? JSON.parse(userStr) : null);
});

