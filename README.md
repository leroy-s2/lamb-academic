# React Lamb - Sistema de Gestión Educativa

## 📁 Estructura del Proyecto

El proyecto sigue la metodología **Feature-Sliced Design** para una arquitectura escalable y mantenible.

```
/frontend
├── public/                   # Archivos estáticos (favicon, index.html, assets públicos)
├── src/
│   ├── assets/               # Imágenes, fuentes, íconos, estilos globales
│   ├── components/           # Componentes reutilizables (botones, inputs, tablas, etc.)
│   ├── features/             # Módulos funcionales agrupados por dominio
│   │   ├── auth/             # Login, registro, recuperación de contraseña
│   │   ├── students/         # Vistas y lógica para estudiantes
│   │   ├── teachers/         # Vistas y lógica para docentes
│   │   ├── academic/         # Gestión académica (cursos, grupos, planes, etc.)
│   │   ├── finance/          # Finanzas, pagos, becas, descuentos
│   │   ├── support/          # Soporte, mensajes, tickets
│   │   └── ...               # Otros módulos (biblioteca, encuestas, personalización, etc.)
│   ├── hooks/                # Custom React hooks
│   ├── layouts/              # Layouts principales (Dashboard, Auth, Público, etc.)
│   ├── pages/                # Páginas principales (enrutadas)
│   │   ├── loading/          # Páginas de carga
│   │   └── log/              # Páginas de logs
│   ├── routes/               # Definición de rutas
│   │   └── AppRoutes.tsx     # Configuración principal de rutas
│   ├── services/             # Servicios para consumir APIs (axios, fetch, etc.)
│   ├── redux/                # Estado global con Redux Toolkit
│   │   ├── store.ts          # Configuración del store
│   │   ├── hooks.ts          # Hooks tipados para Redux
│   │   └── slices/           # Slices de Redux
│   │       ├── authSlice.ts  # Estado de autenticación
│   │       └── userSlice.ts  # Estado del usuario
│   ├── store/                # Componentes y hooks relacionados con estado
│   ├── types/                # Tipos y modelos TypeScript compartidos
│   ├── utils/                # Utilidades, helpers, validaciones, formateos
│   ├── App.tsx               # Componente raíz
│   └── index.tsx             # Punto de entrada principal
├── .env                      # Variables de entorno
├── .gitignore
├── package.json
├── tsconfig.json             # Configuración de TypeScript
└── README.md
```

## 🛠️ Tecnologías

### Frontend
- **React** - Biblioteca para interfaces de usuario
- **TypeScript** - Tipado estático para JavaScript
- **React Router** - Enrutamiento del lado del cliente

### Gestión de Estado
- **Redux Toolkit** - Estado global escalable y predecible
- **React-Redux** - Integración de Redux con React

### Herramientas de Desarrollo
- **Vite/Create React App** - Bundler y herramientas de desarrollo
- **ESLint & Prettier** - Linting y formateo de código

## 📋 Estado Actual del Proyecto

### ✅ Implementado
- Estructura base del proyecto
- Configuración de TypeScript
- Arquitectura Feature-Sliced Design
- Sistema de rutas básico

### 🚧 En Desarrollo
- Módulos de features (auth, students, teachers, etc.)
- Servicios de API
- Gestión de estado global
- Layouts principales

### 📝 Por Implementar
- Componentes UI reutilizables
- Sistema de autenticación completo
- Módulos específicos por dominio
- Testing y documentación

## 🚀 Instalación y Uso

```bash
# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev

# Construir para producción
npm run build
```

## 📝 Convenciones

- **Componentes**: PascalCase (ej: `UserCard.tsx`)
- **Hooks**: Prefijo `use` (ej: `useAuth.ts`)
- **Tipos**: PascalCase con sufijo `Type` (ej: `UserType`)
- **Archivos de feature**: Agrupados por dominio en carpetas específicas