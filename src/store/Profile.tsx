import { useAtomValue } from 'jotai';
import { userAtom } from '../utils/atoms/authuser';

    export function Profile() {
  const user = useAtomValue(userAtom);
  if (!user) return <div>No logueado</div>;
  return (
    <div>
      <p>Nombre: {user.firstName} {user.lastName}</p>
      <p>Rol: {user.role}</p>
    </div>
  );
}