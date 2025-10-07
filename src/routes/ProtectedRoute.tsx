import React, { useEffect, useState } from 'react';
import { useAtomValue } from 'jotai';
import { accessTokenAtom } from '../utils/atoms/authuser';
import { Navigate } from 'react-router-dom';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const token = useAtomValue(accessTokenAtom);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [graceToken, setGraceToken] = useState<string | null>(null);

  useEffect(() => {
    let done = false;

    // 🔹 Espera 400 ms antes de decidir si no hay token
    const timeout = setTimeout(() => {
      if (!done) setCheckingAuth(false);
    }, 400);

    // 🔹 Si el token aparece durante ese tiempo, cancela la espera
    if (token) {
      done = true;
      setGraceToken(token);
      setCheckingAuth(false);
      clearTimeout(timeout);
    }

    return () => clearTimeout(timeout);
  }, [token]);

  // 🌀 Pantalla de carga corta mientras valida
  if (checkingAuth) {
    return (
      <div className="w-screen h-screen flex flex-col items-center justify-center bg-[#0d1740] text-white">
        <div className="w-12 h-12 border-4 border-white/30 border-t-white rounded-full animate-spin" />
        <p className="mt-4 text-lg font-semibold animate-pulse">Verificando sesión...</p>
      </div>
    );
  }

  // 🚫 Si no hay token ni siquiera en graceToken → redirige al login
  if (!token && !graceToken) {
    return <Navigate to="/log" replace />;
  }

  // ✅ Si hay token, renderiza el contenido protegido
  return <>{children}</>;
};

export default ProtectedRoute;
