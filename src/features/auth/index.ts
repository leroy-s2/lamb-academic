// Exportaciones públicas de la feature auth
// Re-exports desde `pages` para una entrada clara a los componentes principales
export { default as LoginForm } from './pages/LoginPage';
export { default as RegisterForm } from './pages/RegisterPage';
export { default as WelcomePage } from './pages/WelcomePage';

// Hooks
export { useLogin } from './hooks';

// Types
export type { LoginRequest, LoginResponseData, AuthTokens, AuthState } from './types';

// Services (si necesitas usarlos desde otras features)
export { loginUser, refreshToken, logout } from './services';