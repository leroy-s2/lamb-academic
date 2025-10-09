// src/routes/AppRoutes.tsx
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import { LandingPage } from '../features/landing';
import { LoginForm, RegisterForm, WelcomePage } from '../features/auth';
import { CategoriesPage, UsersPage } from '../features/Administrador';
import { useInitializeAuth } from '../hooks/useInitializeAuth';
import { useTokenRefresh } from '../hooks/useTokenRefresh';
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
  // Inicializar el estado desde localStorage
  useInitializeAuth();
  
  // Iniciar sistema de renovación automática de tokens
  useTokenRefresh();

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/log" element={<LoginFormWrapper />} />
        <Route path="/register" element={<RegisterFormWrapper />} />
        <Route
          path="/portal"
          element={
            <ProtectedRoute>
              <WelcomePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/categories"
          element={
            <ProtectedRoute>
              <CategoriesPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/users"
          element={
            <ProtectedRoute>
              <UsersPage />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
