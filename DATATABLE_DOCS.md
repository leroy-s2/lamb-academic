# DataTable Component - Documentación

## Descripción
El componente `DataTable` es un componente reutilizable para mostrar datos en formato de tabla con funcionalidades avanzadas como búsqueda, ordenamiento, paginación y acciones CRUD.

## Características
- ✅ **Búsqueda**: Filtrado en tiempo real por cualquier columna
- ✅ **Ordenamiento**: Click en headers para ordenar ascendente/descendente
- ✅ **Paginación**: Control de elementos por página
- ✅ **Acciones CRUD**: Botones para agregar, editar y eliminar
- ✅ **Responsive**: Diseño adaptable a diferentes tamaños de pantalla
- ✅ **Personalizable**: Renderizado personalizado de celdas
- ✅ **TypeScript**: Completamente tipado

## Uso Básico

```tsx
import { DataTable, Column } from '../shared/components';

interface MyData {
  id: string;
  name: string;
  email: string;
  status: 'active' | 'inactive';
}

const columns: Column<MyData>[] = [
  {
    key: 'name',
    label: 'Nombre',
    sortable: true,
  },
  {
    key: 'email',
    label: 'Email',
    sortable: true,
  },
  {
    key: 'status',
    label: 'Estado',
    sortable: true,
    render: (value) => (
      <span className={value === 'active' ? 'text-green-600' : 'text-red-600'}>
        {value === 'active' ? 'Activo' : 'Inactivo'}
      </span>
    ),
  },
];

function MyComponent() {
  const [data, setData] = useState<MyData[]>([]);

  return (
    <DataTable
      data={data}
      columns={columns}
      title="Mi Tabla"
      onAdd={() => console.log('Agregar')}
      onEdit={(item) => console.log('Editar:', item)}
      onDelete={(item) => console.log('Eliminar:', item)}
    />
  );
}
```

## Props

### DataTableProps<T>

| Prop | Tipo | Requerido | Default | Descripción |
|------|------|-----------|---------|-------------|
| `data` | `T[]` | ✅ | - | Array de datos a mostrar |
| `columns` | `Column<T>[]` | ✅ | - | Configuración de columnas |
| `title` | `string` | ❌ | 'Tabla de Datos' | Título de la tabla |
| `searchable` | `boolean` | ❌ | `true` | Habilita/deshabilita búsqueda |
| `pagination` | `boolean` | ❌ | `true` | Habilita/deshabilita paginación |
| `itemsPerPage` | `number` | ❌ | `10` | Elementos por página |
| `onAdd` | `() => void` | ❌ | - | Callback para agregar elemento |
| `onEdit` | `(item: T) => void` | ❌ | - | Callback para editar elemento |
| `onDelete` | `(item: T) => void` | ❌ | - | Callback para eliminar elemento |
| `actions` | `boolean` | ❌ | `true` | Muestra/oculta columna de acciones |

### Column<T>

| Prop | Tipo | Requerido | Descripción |
|------|------|-----------|-------------|
| `key` | `keyof T` | ✅ | Clave del objeto para mostrar |
| `label` | `string` | ✅ | Texto del header de la columna |
| `sortable` | `boolean` | ❌ | Si la columna es ordenable |
| `render` | `(value: any, row: T) => ReactNode` | ❌ | Función para renderizado personalizado |

## Ejemplos Avanzados

### Renderizado Personalizado

```tsx
const columns: Column<User>[] = [
  {
    key: 'avatar',
    label: 'Avatar',
    render: (value, user) => (
      <img 
        src={value || '/default-avatar.png'} 
        alt={user.name}
        className="w-8 h-8 rounded-full"
      />
    ),
  },
  {
    key: 'createdAt',
    label: 'Fecha de Creación',
    sortable: true,
    render: (value) => new Date(value).toLocaleDateString('es-ES'),
  },
];
```

### Sin Acciones

```tsx
<DataTable
  data={data}
  columns={columns}
  actions={false}
  onAdd={undefined}
/>
```

### Solo Lectura

```tsx
<DataTable
  data={data}
  columns={columns}
  searchable={false}
  pagination={false}
  actions={false}
/>
```

## Implementación en el Proyecto

### Vista de Categorías
La implementación actual incluye:

1. **CategoriesTable.tsx**: Componente específico para categorías
2. **CategoriesPage.tsx**: Página completa con layout administrativo
3. **AdminLayout.tsx**: Layout reutilizable para vistas administrativas

### Estructura de Archivos
```
src/
├── shared/
│   ├── components/
│   │   └── DataTable/
│   │       ├── DataTable.tsx
│   │       └── index.ts
│   └── layouts/
│       └── AdminLayout.tsx
├── features/
│   └── Administrador/
│       └── categories/
│           ├── CategoriesTable.tsx
│           ├── CategoriesPage.tsx
│           └── index.ts
```

## Próximos Pasos

1. **Filtros Avanzados**: Añadir filtros por fecha, rango, etc.
2. **Exportación**: Funcionalidad para exportar a CSV/Excel
3. **Selección Múltiple**: Checkbox para seleccionar múltiples filas
4. **Drag & Drop**: Reordenamiento de filas
5. **Carga Lazy**: Paginación del lado del servidor
6. **Temas**: Soporte para temas personalizados

## Contribuir

Para añadir nuevas funcionalidades al DataTable:

1. Mantener la compatibilidad hacia atrás
2. Añadir tipos TypeScript apropiados
3. Documentar nuevas props y funcionalidades
4. Incluir ejemplos de uso