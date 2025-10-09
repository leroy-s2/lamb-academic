import { useEffect } from 'react';
import { useAppDispatch } from '../redux/hooks';
import { initializeAuth } from '../redux/slices/authSlice';
import { initializeUser } from '../redux/slices/userSlice';

export const useInitializeAuth = () => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    // Inicializar el estado desde localStorage al cargar la app
    dispatch(initializeAuth());
    dispatch(initializeUser());
  }, [dispatch]);
};