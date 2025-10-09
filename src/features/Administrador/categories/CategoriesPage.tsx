import { DashboardLayout } from '../../../shared/layouts';
import { CategoriesTable } from './index';

export default function CategoriesPage() {
  return (
    <DashboardLayout title="Gestión de Categorías">
      <div className="p-6">
        <CategoriesTable />
      </div>
    </DashboardLayout>
  );
}