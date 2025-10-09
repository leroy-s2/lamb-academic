import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useAppDispatch } from '../redux/hooks';
import { logout as logoutAction } from '../redux/slices/authSlice';
import { clearUser } from '../redux/slices/userSlice';

export const useAuth = () => {
  const dispatch = useAppDispatch();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const navigate = useNavigate();

  const logout = async () => {
    setIsLoggingOut(true);
    
    // Simular tiempo de logout
    setTimeout(() => {
      // Limpiar estado de Redux (esto también limpiará localStorage)
      dispatch(logoutAction());
      dispatch(clearUser());
      
      // Navegar al login
      navigate('/login', { replace: true });
      setIsLoggingOut(false);
    }, 1000);
  };

  return {
    logout,
    isLoggingOut
  };
};