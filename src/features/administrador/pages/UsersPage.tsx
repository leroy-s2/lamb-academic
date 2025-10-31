import { DashboardLayout } from '../../../shared/layouts';
import { UsersTable } from '../components/users/index';

export default function UsersPage() {
  return (
    <DashboardLayout>
      <div className="p-6">
        <UsersTable />
      </div>
    </DashboardLayout>
  );
}