import React, { useState, useEffect } from 'react';
import { useAtom } from 'jotai';
import { accessTokenAtom, refreshTokenAtom, userAtom } from '../../utils/atoms/authuser';
import { loginUser } from '../../services/authService';
import { useNavigate } from 'react-router-dom';

type SnackbarType = 'success' | 'error';

interface LoginFormProps {
  onSwitch: () => void;
  backgroundUrl: string;
}

const LoginForm: React.FC<LoginFormProps> = ({ onSwitch, backgroundUrl }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);

  const [, setAccessToken] = useAtom(accessTokenAtom);
  const [, setRefreshToken] = useAtom(refreshTokenAtom);
  const [, setUser] = useAtom(userAtom);

  const navigate = useNavigate();
  const [snackbar, setSnackbar] = useState<{ open: boolean; message: string; type: SnackbarType }>({
    open: false,
    message: '',
    type: 'success'
  });
  const [showLoadingOverlay, setShowLoadingOverlay] = useState(false);

  useEffect(() => {
    // Si tienes lógica de navegación con el token, ponla aquí
    // Ejemplo: Si usas atoms en vez de window.location.href
    // if (accessToken) {
    //   setShowLoadingOverlay(true);
    //   setTimeout(() => navigate('/portal'), 800);
    // }
  }, [navigate]);

  const triggerSnackbar = (message: string, type: SnackbarType = 'success') => {
    setSnackbar({ open: true, message, type });
    setTimeout(() => {
      setSnackbar(s => ({ ...s, open: false }));
    }, 3500);
  };

  const handleSubmit = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Llama a la API
      const response = await loginUser({
        username: formData.email,
        password: formData.password,
      });

      // Guarda en localStorage
      localStorage.setItem('accessToken', response.accessToken);
      localStorage.setItem('refreshToken', response.refreshToken);
      localStorage.setItem('user', JSON.stringify(response.user));

      // Guarda en Jotai
      setAccessToken(response.accessToken);
      setRefreshToken(response.refreshToken);
      setUser(response.user);

      triggerSnackbar('¡Inicio de sesión exitoso!', 'success');
      setShowLoadingOverlay(true);

      window.location.href = '/portal'; // recarga total
    } catch (error: any) {
      triggerSnackbar(error.message || 'Error al iniciar sesión', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleBack = () => {
    window.location.href = '/';
  };

  return (
    <div
      className="w-screen h-screen flex flex-col items-center justify-center relative"
      style={{
        backgroundImage: `url(${backgroundUrl})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Loading Overlay */}
      {showLoadingOverlay && (
        <div className="fixed inset-0 bg-[#0d1740] z-[100] flex flex-col items-center justify-center">
          <div className="w-20 h-20 border-4 border-white/20 border-t-white rounded-full animate-spin"></div>
          <p className="text-white text-xl font-semibold mt-6 animate-pulse">Cargando...</p>
        </div>
      )}

      {/* Snackbar */}
      {snackbar.open && (
        <div
          className={`fixed top-8 right-8 z-50 min-w-[260px] max-w-xs px-6 py-4 rounded-md shadow-lg font-semibold text-base transition-all duration-500
            ${snackbar.type === 'success'
              ? 'bg-green-600 text-white'
              : 'bg-red-600 text-white'}
            animate-slideInRight`}
          style={{
            animation: 'slideInRight 0.5s, fadeOut 0.5s 3s',
          }}
        >
          {snackbar.message}
        </div>
      )}

      {/* Animaciones para el snackbar */}
      <style>{`
        @keyframes slideInRight {
          from { transform: translateX(120%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        @keyframes fadeOut {
          to { opacity: 0; }
        }
        .animate-slideInRight {
          animation: slideInRight 0.5s, fadeOut 0.5s 3s;
        }
      `}</style>

      {/* Overlay */}
      <div className="absolute inset-0 bg-[#173a6b]/80 pointer-events-none" />

      {/* Top nav */}
      <div className="absolute left-0 top-0 w-full flex justify-between items-center px-12 py-6 z-10">
        <img
          src="https://res.cloudinary.com/df6m46xxz/image/upload/v1759692970/descarga_poy9qy.png"
          alt="LAMB University"
          className="h-10"
        />
        <div className="flex gap-8 text-white font-semibold text-base">
          <a href="#" className="hover:underline">Admisión</a>
          <a href="#" className="hover:underline">Plan académico</a>
          <a href="#" className="hover:underline">Consultas</a>
        </div>
      </div>

      {/* Login Card */}
      <div className="relative z-10 w-full max-w-md bg-white/30 backdrop-blur-md rounded-2xl shadow-xl mx-4 flex flex-col items-center px-8 py-10 border border-white/40">
        {/* Botón de retroceso */}
        <button
          type="button"
          onClick={handleBack}
          className="absolute right-0 top-0 bg-[#0d1740] hover:bg-[#172a50] w-16 h-16 flex items-center justify-center rounded-tr-2xl"
          aria-label="Volver"
        >
          <svg width={36} height={36} viewBox="0 0 36 36" fill="none">
            <path d="M25 18H11" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M16 13L11 18L16 23" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>

        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-8 text-center">Iniciar sesión</h2>

        <form className="w-full flex flex-col gap-5" autoComplete="off">
          <input
            type="email"
            name="email"
            value={formData.email}
            autoComplete="username"
            onChange={handleChange}
            className="px-5 py-3 rounded-full border border-white bg-transparent focus:bg-white/40 text-white placeholder-white/80 font-medium outline-none focus:ring-2 focus:ring-blue-200 transition"
            placeholder="Correo electrónico"
          />
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              name="password"
              value={formData.password}
              autoComplete="current-password"
              onChange={handleChange}
              className="px-5 py-3 rounded-full border border-white bg-transparent focus:bg-white/40 text-white placeholder-white/80 font-medium outline-none focus:ring-2 focus:ring-blue-200 transition w-full"
              placeholder="Contraseña"
            />
            <button
              type="button"
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white"
              tabIndex={-1}
              onClick={() => setShowPassword((v) => !v)}
            >
              {showPassword ? (
                <svg width={22} height={22} fill="none" viewBox="0 0 24 24">
                  <path stroke="#fff" strokeWidth="1.5" d="M2 12C2 12 5.636 5 12 5s10 7 10 7-3.636 7-10 7S2 12 2 12Z"/>
                  <circle cx="12" cy="12" r="3" stroke="#fff" strokeWidth="1.5"/>
                </svg>
              ) : (
                <svg width={22} height={22} fill="none" viewBox="0 0 24 24">
                  <path stroke="#fff" strokeWidth="1.5" d="M17.94 17.94C16.13 19.05 14.16 19.66 12 19.66c-6.364 0-10-7.66-10-7.66s1.615-3.032 4.06-5.06M7.06 7.06C8.87 5.95 10.84 5.34 13 5.34c6.364 0 10 7.66 10 7.66s-1.615 3.032-4.06 5.06M1 1l22 22"/>
                </svg>
              )}
            </button>
          </div>

          <div className="flex justify-end w-full">
            <button
              type="button"
              className="text-white/90 hover:underline text-sm font-semibold"
              onClick={() => alert('Funcionalidad de recuperación de contraseña')}
            >
              ¿Olvidaste tu contraseña?
            </button>
          </div>

          <button
            type="button"
            onClick={handleSubmit}
            className="w-full py-3 rounded-full bg-[#0d1740] hover:bg-[#162a62] text-white font-semibold text-lg transition mt-2"
            disabled={loading}
          >
            {loading ? 'Ingresando...' : 'Log in'}
          </button>

          <button
            type="button"
            className="w-full py-3 rounded-full bg-[#5373ec] hover:bg-[#3b57b6] text-white font-semibold text-lg flex items-center justify-center gap-2 transition"
          >
            <svg width="22" height="22" viewBox="0 0 24 24">
              <rect fill="#f25022" x="1" y="1" width="10" height="10"/>
              <rect fill="#7fba00" x="13" y="1" width="10" height="10"/>
              <rect fill="#00a4ef" x="1" y="13" width="10" height="10"/>
              <rect fill="#ffb900" x="13" y="13" width="10" height="10"/>
            </svg>
            Iniciar sesión con Microsoft
          </button>
        </form>

        <div className="w-full text-center mt-7">
          <span className="text-white/90 text-sm">
            ¿No cuentas con una cuenta?{' '}
            <button
              type="button"
              onClick={onSwitch}
              className="font-semibold underline text-white hover:text-white/80"
            >
              Registrar
            </button>
          </span>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;