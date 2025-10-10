import { useState } from 'react';
import { DataTable } from '../../../../shared/components';
import type { Column } from '../../../../shared/components';

// Tipos para los usuarios
export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: 'admin' | 'teacher' | 'student';
  status: 'active' | 'inactive';
  createdAt: string;
  lastLogin: string;
}

// Datos de ejemplo
const mockUsers: User[] = [
  {
    id: '1',
    firstName: 'Juan',
    lastName: 'Pérez',
    email: 'juan.perez@upeu.edu.pe',
    role: 'admin',
    status: 'active',
    createdAt: '2024-01-15T10:30:00Z',
    lastLogin: '2024-10-08T14:20:00Z',
  },
  {
    id: '2',
    firstName: 'María',
    lastName: 'García',
    email: 'maria.garcia@upeu.edu.pe',
    role: 'teacher',
    status: 'active',
    createdAt: '2024-01-16T14:20:00Z',
    lastLogin: '2024-10-07T16:45:00Z',
  },
  {
    id: '3',
    firstName: 'Carlos',
    lastName: 'López',
    email: 'carlos.lopez@upeu.edu.pe',
    role: 'student',
    status: 'inactive',
    createdAt: '2024-01-17T09:15:00Z',
    lastLogin: '2024-10-01T10:30:00Z',
  },
];

export default function UsersTable() {
  const [users, setUsers] = useState<User[]>(mockUsers);

  const columns: Column<User>[] = [
    {
      key: 'firstName',
      label: 'Nombre',
      sortable: true,
      render: (_, user) => `${user.firstName} ${user.lastName}`,
    },
    {
      key: 'email',
      label: 'Email',
      sortable: true,
    },
    {
      key: 'role',
      label: 'Rol',
      sortable: true,
      render: (value: 'admin' | 'teacher' | 'student') => {
        const roleColors = {
          admin: 'bg-purple-100 text-purple-800',
          teacher: 'bg-blue-100 text-blue-800',
          student: 'bg-green-100 text-green-800',
        };
        const roleLabels = {
          admin: 'Administrador',
          teacher: 'Docente',
          student: 'Estudiante',
        };
        return (
          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${roleColors[value]}`}>
            {roleLabels[value]}
          </span>
        );
      },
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
      key: 'lastLogin',
      label: 'Último Acceso',
      sortable: true,
      render: (value: string) => new Date(value).toLocaleDateString('es-ES'),
    },
  ];

  const handleAdd = () => {
    console.log('Agregar nuevo usuario');
  };

  const handleEdit = (user: User) => {
    console.log('Editar usuario:', user);
  };

  const handleDelete = (user: User) => {
    if (window.confirm(`¿Estás seguro de que deseas eliminar al usuario "${user.firstName} ${user.lastName}"?`)) {
      setUsers(users.filter(u => u.id !== user.id));
      console.log('Usuario eliminado:', user);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Usuarios del Sistema</h2>
        <p className="mt-2 text-gray-600">
          Administra los usuarios del sistema, sus roles y permisos
        </p>
      </div>

      {/* Tabla */}
      <DataTable
        data={users}
        columns={columns}
        title="TABLA Usuarios"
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