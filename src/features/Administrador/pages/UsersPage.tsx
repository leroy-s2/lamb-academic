import { DashboardLayout } from '../../../shared/layouts';
import UsersTable from '../Components/users/UsersTable';

export default function UsersPage() {
	return (
		<DashboardLayout title="Gestión de Usuarios">
			<div className="p-6">
				<UsersTable />
			</div>
		</DashboardLayout>
	);
}
