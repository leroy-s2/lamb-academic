import { useSetAtom } from 'jotai';
import { accessTokenAtom, refreshTokenAtom, userAtom } from '../utils/atoms/authuser';
import { logout } from '../services/authService';

export function useLogout() {
  const setAccessToken = useSetAtom(accessTokenAtom);
  const setRefreshToken = useSetAtom(refreshTokenAtom);
  const setUser = useSetAtom(userAtom);

  return async (refreshTokenValue: string) => {
    await logout(refreshTokenValue);
    setAccessToken(null);
    setRefreshToken(null);
    setUser(null);
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
  };
}