import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Building2, Calendar, Settings2 } from 'lucide-react';

type StructureType = {
  code: string;
  name: string;
  levels: string[];
};

const structureTypes: StructureType[] = [
  {
    code: 'CT: A001',
    name: 'Facultades y Programas',
    levels: ['Facultad', 'Programa Académico', 'Cursos']
  },
  {
    code: 'CT: A002',
    name: 'Departamentos',
    levels: ['Departamento', 'Área', 'Asignaturas']
  },
  {
    code: 'CT: A003',
    name: 'Escuelas',
    levels: ['Escuela', 'Carrera', 'Materias']
  }
];

const StructureItem = ({ name, onConfigure }: { name: string; onConfigure?: () => void }) => (
  <div className="flex justify-between items-center bg-white border border-gray-300 rounded-md px-4 py-3 shadow-sm hover:shadow-md transition-shadow">
    <span className="text-sm font-medium text-gray-700">{name}</span>
    {onConfigure && (
      <button 
        onClick={onConfigure}
        className="text-gray-400 hover:text-blue-600 transition-colors"
      >
        <Settings2 className="w-4 h-4" />
      </button>
    )}
  </div>
);

export function EstructuraColumn() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const currentStructure = structureTypes[currentIndex];

  const navigate = (direction: 'prev' | 'next') => {
    if (direction === 'prev') {
      setCurrentIndex((prev) => (prev > 0 ? prev - 1 : structureTypes.length - 1));
    } else {
      setCurrentIndex((prev) => (prev < structureTypes.length - 1 ? prev + 1 : 0));
    }
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Card Estructura Académica */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-semibold text-gray-800">Estructura Académica</h2>
            <p className="text-sm text-gray-600 mt-1">Configura la organización institucional</p>
          </div>
          <Building2 className="w-6 h-6 text-blue-600" />
        </div>

        {/* Selector de Tipo de Estructura */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">Tipo de Estructura</label>
          <div className="flex justify-between items-center bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg px-4 py-3">
            <button 
              onClick={() => navigate('prev')}
              className="text-blue-600 hover:text-blue-800 transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="text-center">
              <span className="text-sm font-bold text-blue-700 block">{currentStructure.code}</span>
              <span className="text-xs text-gray-600">{currentStructure.name}</span>
            </div>
            <button 
              onClick={() => navigate('next')}
              className="text-blue-600 hover:text-blue-800 transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Niveles de Jerarquía */}
        <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 mb-4">
          <p className="text-xs font-semibold text-gray-600 uppercase mb-3">Niveles de Jerarquía</p>
          <div className="flex items-center gap-2">
            {currentStructure.levels.map((level, idx) => (
              <React.Fragment key={idx}>
                <div className="bg-white border border-blue-200 rounded px-3 py-1.5">
                  <span className="text-xs font-medium text-gray-700">{level}</span>
                </div>
                {idx < currentStructure.levels.length - 1 && (
                  <ChevronRight className="w-4 h-4 text-gray-400" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Vista previa de estructura */}
        <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0">
              <StructureItem name="Nivel Superior" />
            </div>
            <div className="flex-1 space-y-2 mt-10">
              <div className="h-px bg-gray-300 w-8"></div>
              <div className="space-y-2 ml-8">
                <StructureItem name="Facultad de Ingeniería y Arquitectura" onConfigure={() => alert('Configurar')} />
                <StructureItem name="Facultad de la Salud" onConfigure={() => alert('Configurar')} />
                <StructureItem name="Facultad de Ciencias Sociales" onConfigure={() => alert('Configurar')} />
              </div>
            </div>
          </div>
        </div>

        <div className="text-center mt-4">
          <button className="text-sm text-blue-600 hover:text-blue-700 font-medium hover:underline">
            Ver estructura completa →
          </button>
        </div>
      </div>

      {/* Card Periodo Académico */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <Calendar className="w-6 h-6 text-purple-600" />
            <div>
              <h2 className="text-xl font-semibold text-gray-800">Periodo Académico</h2>
              <p className="text-sm text-gray-600">Gestiona los periodos lectivos</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-indigo-50 border border-purple-200 rounded-lg p-4 mb-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-purple-900">Periodo Actual</p>
              <p className="text-lg font-bold text-purple-700">2024-I</p>
              <p className="text-xs text-gray-600 mt-1">15 Feb - 30 Jun 2024</p>
            </div>
            <div className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">
              Activo
            </div>
          </div>
        </div>

        <button className="w-full bg-purple-600 text-white px-4 py-3 rounded-md font-semibold hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 transition-colors">
          Gestionar Periodos
        </button>
      </div>
    </div>
  );
}