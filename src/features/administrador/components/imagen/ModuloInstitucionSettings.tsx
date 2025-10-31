import { InstitucionColumn } from './InstitucionColumn';
import { EstructuraColumn } from './EstructuraColumn';
import { ConfiguracionColumn } from './ConfiguracionColumn';

export function ModuloInstitucionSettings() {
  return (
    <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-6 bg-gray-50/50 min-h-full">
      {/* Columna Izquierda */}
      <InstitucionColumn />

      {/* Columna Central */}
      <EstructuraColumn />

      {/* Columna Derecha */}
      <ConfiguracionColumn />
    </div>
  );
}