import React from 'react';
import { useAtom } from 'jotai';
import { userAtom } from '../../utils/atoms/authuser'; // Ajusta la ruta según tu estructura
import { logout } from '../../services/authService'; // Ajusta la ruta según tu estructura

const icons = [
  {
    label: 'TABLA Categorias(prueba)',
    svg: (
      <svg width={60} height={60} fill="none" viewBox="0 0 60 60">
        <rect width="60" height="60" rx="8" fill="none" />
        <rect x="17" y="17" width="26" height="26" rx="3" stroke="#fff" strokeWidth="2" />
        <line x1="22" y1="28" x2="38" y2="28" stroke="#fff" strokeWidth="2" />
        <line x1="22" y1="34" x2="38" y2="34" stroke="#fff" strokeWidth="2" />
      </svg>
    ),
  },
];

export default function UPeULanding() {
  const [user] = useAtom(userAtom);

  const handleLogout = async () => {
    try {
      const refreshToken = localStorage.getItem('refreshToken');
      if (refreshToken) {
        await logout(refreshToken);
      }
    } catch (error) {
      console.error('Error al cerrar sesión:', error);
    } finally {
      // Limpia localStorage
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
      localStorage.removeItem('user');

      // 🔥 Fuerza recarga total hacia el login (como un F5)
      window.location.href = '/log';
    }
  };

  // Construye el nombre y avatar dinámicamente
  const avatarUrl = user
    ? `https://ui-avatars.com/api/?name=${encodeURIComponent(
        `${user.firstName ?? ''} ${user.lastName ?? ''}`
      )}&background=173a6b&color=fff&size=128`
    : 'https://ui-avatars.com/api/?name=UPeU&background=173a6b&color=fff&size=128';

  return (
    <div
      className="relative w-screen min-h-screen flex"
      style={{
        backgroundImage: 'url(https://upeu.edu.pe/wp-content/uploads/2024/03/C-Lima.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="absolute inset-0 bg-black/30 z-0" />

      <div className="relative flex-1 flex flex-col items-start pt-16 pl-16 z-10">
        <div className="flex flex-wrap justify-start gap-10 mt-4">
          {icons.map(({ label, svg }) => (
            <div
              key={label}
              className="w-44 h-44 bg-[#232F3E]/80 rounded-md flex flex-col items-center justify-center transition hover:scale-105 shadow-lg"
              style={{ minWidth: 170 }}
            >
              <div>{svg}</div>
              <span className="mt-4 text-white text-center font-bold text-base tracking-wide">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Panel lateral derecho */}
      <div className="relative z-10 w-[370px] min-h-screen bg-[#101c36] bg-opacity-95 flex flex-col items-center justify-between py-8 px-6">
        <div className="w-full flex flex-col items-center">
          <div className="flex items-center gap-3 mb-8 mt-2">
            <img
              src="https://res.cloudinary.com/df6m46xxz/image/upload/v1759692970/descarga_poy9qy.png"
              alt="Logo UPeU"
              className="h-20"
            />
          </div>
        </div>

        <div className="flex flex-col items-center flex-1 justify-center">
          <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center mb-2">
            <img
              src={avatarUrl}
              alt="Avatar"
              className="rounded-full w-14 h-14 object-cover"
            />
          </div>
          <div className="text-white text-lg font-bold text-center">
            {user ? `${user.firstName ?? ''} ${user.lastName ?? ''}` : 'Usuario'}
          </div>
          <div className="text-white/70 text-sm text-center mb-4">
            {user?.email || 'Universidad x-sede x'}
          </div>

          {/* ✅ Botón cerrar sesión */}
          <button
            className="w-full bg-yellow-400 hover:bg-yellow-500 text-[#101c36] font-bold py-3 rounded-xl transition mb-2"
            onClick={handleLogout}
          >
            CERRAR SESIÓN
          </button>

          <button className="text-white/80 text-xs underline hover:text-white transition">
            (Cambiar contraseña..)
          </button>
        </div>

        <img
          src="https://upload.wikimedia.org/wikipedia/commons/9/98/Adventist_symbol.svg"
          alt="Logo Adventista"
          className="w-10 absolute bottom-6 right-6 opacity-90"
        />
      </div>
    </div>
  );
}