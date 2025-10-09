import { useAppSelector } from '../redux/hooks';

export function Profile() {
  const user = useAppSelector((state) => state.user.currentUser);
  
  if (!user) return <div>No logueado</div>;
  
  return (
    <div>
      <p>Nombre: {user.firstName} {user.lastName}</p>
      <p>Rol: {user.role}</p>
    </div>
  );
}