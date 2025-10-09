import { useAppDispatch } from '../redux/hooks';
import { logout as logoutAction } from '../redux/slices/authSlice';
import { clearUser } from '../redux/slices/userSlice';
import { logout } from '../features/auth/services';

export function useLogout() {
  const dispatch = useAppDispatch();

  return async (refreshTokenValue: string) => {
    await logout(refreshTokenValue);
    
    // Limpiar estado de Redux (esto también limpiará localStorage)
    dispatch(logoutAction());
    dispatch(clearUser());
  };
}