import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch } from '../../../redux/hooks';
import { setTokens } from '../../../redux/slices/authSlice';
import { setUser } from '../../../redux/slices/userSlice';
import { loginUser } from '../services';
import type { LoginRequest } from '../types';

export const useLogin = () => {
  const [loading, setLoading] = useState(false);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const login = async (
    credentials: LoginRequest,
    onSuccess?: () => void,
    onError?: (message: string) => void
  ) => {
    setLoading(true);
    try {
      const response = await loginUser(credentials);

      // Guardar tokens en Redux (esto automáticamente guarda en localStorage)
      dispatch(setTokens({
        accessToken: response.accessToken,
        refreshToken: response.refreshToken
      }));
      
      // Guardar usuario en Redux (esto automáticamente guarda en localStorage)
      dispatch(setUser(response.user));

      onSuccess?.();
      
      // Redirigir al portal usando navigate en lugar de window.location
      setTimeout(() => {
        navigate('/portal');
      }, 800);

    } catch (error: any) {
      onError?.(error.message || 'Error al iniciar sesión');
    } finally {
      setLoading(false);
    }
  };

  return {
    login,
    loading
  };
};