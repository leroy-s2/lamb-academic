import { useEffect, useState } from 'react';
import { DataTable } from '../../../../shared/components';
import type { Column } from '../../../../shared/components';
import { categoriesService } from './services/categoriesService';

// Tipos para las categorías
export interface Category {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive';
  createdAt: string;
  updatedAt: string;
}

// La lista se carga desde la API

export default function CategoriesTable() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [editRowId, setEditRowId] = useState<string | number | null>(null);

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
    // Insertar una fila vacía con id temporal y activar edición en esa fila
    const tempId = `temp-${Date.now()}`;
    const empty: Category = {
      id: tempId,
      name: '',
      description: '',
      status: 'active',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setCategories((prev) => [empty, ...prev]);
    setEditRowId(tempId);
  };

  const handleEdit = (category: Category) => {
    // Iniciar edición en la fila existente
    setEditRowId(category.id);
  };

  const handleDelete = async (category: Category) => {
    if (!window.confirm(`¿Estás seguro de que deseas eliminar la categoría "${category.name}"?`)) return;

    try {
      setDeletingId(category.id);
      await categoriesService.remove(category.id);
      setCategories(prev => prev.filter(c => c.id !== category.id));
      setDeletingId(null);
    } catch (err: any) {
      setDeletingId(null);
      const message = err?.message || 'Error eliminando categoría';
      setError(message);
      // Opcional: mostrar alerta al usuario
      window.alert(message);
    }
  };

  // Normaliza la respuesta del backend al tipo local Category
  const normalize = (c: any): Category => ({
    id: String(c.id ?? c._id ?? c.uuid ?? ''),
    name: c.name ?? '',
    description: c.description ?? '',
    status:
      typeof c.active === 'boolean' ? (c.active ? 'active' : 'inactive') : (c.status === 'active' ? 'active' : 'inactive'),
    createdAt: c.createdAt ?? c.created_at ?? new Date().toISOString(),
    updatedAt: c.updatedAt ?? c.updated_at ?? new Date().toISOString(),
  });

  const loadCategories = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await categoriesService.getAll();
      // asumir que data puede venir como { data: [...] } o como array directamente
      const list = Array.isArray(data) ? data : (data?.data ?? data?.items ?? []);
      setCategories(list.map(normalize));
    } catch (err: any) {
      setError(err?.message ?? 'Error al cargar categorías');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  // Guardar (crear o actualizar) una fila editada
  const handleSave = async (item: any) => {
    try {
      setLoading(true);
      // Si es id temporal -> crear
      if (String(item.id).startsWith('temp-')) {
        const payload = {
          name: item.name || '',
          description: item.description || '',
          active: item.status === 'active' || item.active === true,
        };
        const created = await categoriesService.create(payload);
        // reemplazar la fila temporal por la creada (normalizar respuesta)
        setCategories((prev) => {
          const rest = prev.filter((c) => !String(c.id).startsWith('temp-'));
          const newCat = normalize(created);
          return [newCat, ...rest];
        });
      } else {
        // actualizar existente
        const payload = {
          name: item.name,
          description: item.description,
          active: item.status === 'active' || item.active === true,
        };
        const updated = await categoriesService.update(item.id, payload);
        setCategories((prev) => prev.map((c) => (String(c.id) === String(item.id) ? normalize(updated) : c)));
      }
      setEditRowId(null);
    } catch (err: any) {
      const message = err?.message ?? 'Error guardando categoría';
      setError(message);
      window.alert(message);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = (item: Category) => {
    // Si era temporal, eliminarla de la lista; si no, sólo salir de edición
    if (String(item.id).startsWith('temp-')) {
      setCategories((prev) => prev.filter((c) => String(c.id) !== String(item.id)));
    }
    setEditRowId(null);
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

      {/* Mensajes de estado */}
  {loading && <div>Cargando categorías...</div>}
  {error && <div className="text-red-600">{error}</div>}
  {deletingId && <div className="text-yellow-600">Eliminando categoría...</div>}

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
        editable={true}
        editRowId={editRowId}
        onStartEdit={(item) => setEditRowId(item.id)}
        onSave={handleSave}
        onCancel={handleCancel}
      />
    </div>
  );
}