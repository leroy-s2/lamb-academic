import { useState } from 'react';
import { DataTable } from '../../../shared/components';
import type { Column } from '../../../shared/components';

// Tipos para las categorías
export interface Category {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive';
  createdAt: string;
  updatedAt: string;
}

// Datos de ejemplo (en una app real, estos vendrían de un API)
const mockCategories: Category[] = [
  {
    id: '1',
    name: 'Académico',
    description: 'Categoría para actividades académicas',
    status: 'active',
    createdAt: '2024-01-15T10:30:00Z',
    updatedAt: '2024-01-15T10:30:00Z',
  },
  {
    id: '2',
    name: 'Administrativo',
    description: 'Categoría para procesos administrativos',
    status: 'active',
    createdAt: '2024-01-16T14:20:00Z',
    updatedAt: '2024-01-16T14:20:00Z',
  },
  {
    id: '3',
    name: 'Financiero',
    description: 'Categoría para gestión financiera',
    status: 'inactive',
    createdAt: '2024-01-17T09:15:00Z',
    updatedAt: '2024-01-20T16:45:00Z',
  },
  {
    id: '4',
    name: 'Recursos Humanos',
    description: 'Categoría para gestión de personal',
    status: 'active',
    createdAt: '2024-01-18T11:00:00Z',
    updatedAt: '2024-01-18T11:00:00Z',
  },
  {
    id: '5',
    name: 'Soporte Técnico',
    description: 'Categoría para asistencia técnica',
    status: 'active',
    createdAt: '2024-01-19T13:30:00Z',
    updatedAt: '2024-01-22T08:20:00Z',
  },
];

export default function CategoriesTable() {
  const [categories, setCategories] = useState<Category[]>(mockCategories);

  // Definir las columnas de la tabla
  const columns: Column<Category>[] = [
    {
      key: 'name',
      label: 'Nombre',
      sortable: true,
    },
    {
      key: 'description',
      label: 'Descripción',
      sortable: true,
    },
    {
      key: 'status',
      label: 'Estado',
      sortable: true,
      render: (value: 'active' | 'inactive') => (
        <span
          className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
            value === 'active'
              ? 'bg-green-100 text-green-800'
              : 'bg-red-100 text-red-800'
          }`}
        >
          {value === 'active' ? 'Activo' : 'Inactivo'}
        </span>
      ),
    },
    {
      key: 'createdAt',
      label: 'Fecha Creación',
      sortable: true,
      render: (value: string) => new Date(value).toLocaleDateString('es-ES'),
    },
    {
      key: 'updatedAt',
      label: 'Última Actualización',
      sortable: true,
      render: (value: string) => new Date(value).toLocaleDateString('es-ES'),
    },
  ];

  const handleAdd = () => {
    console.log('Agregar nueva categoría');
    // Aquí implementarías la lógica para abrir un modal o navegar a un formulario
  };

  const handleEdit = (category: Category) => {
    console.log('Editar categoría:', category);
    // Aquí implementarías la lógica para editar
  };

  const handleDelete = (category: Category) => {
    if (window.confirm(`¿Estás seguro de que deseas eliminar la categoría "${category.name}"?`)) {
      setCategories(categories.filter(c => c.id !== category.id));
      console.log('Categoría eliminada:', category);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Categorías del Sistema</h2>
        <p className="mt-2 text-gray-600">
          Administra las categorías del sistema para organizar la información
        </p>
      </div>

      {/* Tabla */}
      <DataTable
        data={categories}
        columns={columns}
        title="TABLA Categorías"
        searchable={true}
        pagination={true}
        itemsPerPage={10}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
        actions={true}
      />
    </div>
  );
}