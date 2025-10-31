import { DashboardLayout } from '../../../shared/layouts';
import { ModuloInstitucionSettings } from '../components/imagen/ModuloInstitucionSettings';

export default function ImagenInstitucionalPage() {
  return (
    <DashboardLayout>
      {/* El p-6 se moverá al componente principal para tener control total del padding */}
      <ModuloInstitucionSettings />
    </DashboardLayout>
  );
}