import { DashboardLayout } from '../../../shared/layouts';
import { UsersTable } from '../components/users/index';

export default function UsersPage() {
  return (
    <DashboardLayout title="Gestión de Usuarios">
      <div className="p-6">
        <UsersTable />
      </div>
    </DashboardLayout>
  );
}