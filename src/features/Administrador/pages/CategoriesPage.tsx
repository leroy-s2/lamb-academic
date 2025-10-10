import { DashboardLayout } from '../../../shared/layouts';
import CategoriesTable from '../Components/categories/CategoriesTable';

export default function CategoriesPage() {
	return (
		<DashboardLayout title="Gestión de Categorías">
			<div className="p-6">
				<CategoriesTable />
			</div>
		</DashboardLayout>
	);
}
