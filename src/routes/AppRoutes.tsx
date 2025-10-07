// src/routes/AppRoutes.tsx
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { useSetAtom } from 'jotai';
import UPeULanding from '../pages/Loading/LandingPage';
import LoginForm from '../features/auth/LoginForm';
import RegisterForm from '../features/auth/RegisterForm';
import UPeUDashboard from '../features/auth/bienbenida';
import { initializeAuthAtom } from '../utils/atoms/authuser';
import ProtectedRoute from './ProtectedRoute';

function LoginFormWrapper() {
  const navigate = useNavigate();
  return (
    <LoginForm
      onSwitch={() => navigate('/register')}
      backgroundUrl="https://i.ytimg.com/vi/P_ajjxDUH-M/maxresdefault.jpg"
    />
  );
}

function RegisterFormWrapper() {
  const navigate = useNavigate();
  return (
    <RegisterForm
      onSwitch={() => navigate('/log')}
      backgroundUrl="https://i.ytimg.com/vi/P_ajjxDUH-M/maxresdefault.jpg"
    />
  );
}

export default function AppRoutes() {
  const initializeAuth = useSetAtom(initializeAuthAtom);

  useEffect(() => {
    initializeAuth();
  }, [initializeAuth]);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<UPeULanding />} />
        <Route path="/log" element={<LoginFormWrapper />} />
        <Route path="/register" element={<RegisterFormWrapper />} />
        <Route
          path="/portal"
          element={
            <ProtectedRoute>
              <UPeUDashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
