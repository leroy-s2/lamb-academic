Feature-Sliced Design 

/frontend
├── public/                   # Archivos estáticos (favicon, index.html, assets públicos)
├── src/
│   ├── assets/               # Imágenes, fuentes, íconos, estilos globales
│   ├── components/           # Componentes reutilizables (botones, inputs, tablas, etc.)
│   ├── features/             # Módulos funcionales agrupados por dominio (ej: usuarios, matrícula, finanzas)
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
|   ├──       ├──loading/
|   ├──       ├──  
|   ├──       ├──log/
|   ├──       ├──    
│   ├── routes/               # Definición de rutas (React Router, etc.)
|   ├──       ├──AppRoutes.tsx
│   ├── services/             # Servicios para consumir APIs (axios, fetch, etc.)
|   ├── state/
|   ├──      ├── atoms.ts
│   ├── store/                # Estado global (Redux, Zustand, Context API, etc.)
│   ├── types/                # Tipos y modelos TypeScript compartidos
│   ├── utils/                # Utilidades, helpers, validaciones, formateos
│   ├── App.tsx               # Componente raíz
│   ├── index.tsx             # Punto de entrada principal
├── .env                      # Variables de entorno
├── .gitignore
├── package.json
├── tsconfig.json             # Configuración de TypeScript
└── README.md