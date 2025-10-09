# 📋 Sugerencias de Reorganización de Arquitectura

## 🎯 Estructura Ideal Sugerida

```
src/
├── app/                    # Configuración de la aplicación
│   ├── App.tsx
│   ├── main.tsx
│   └── providers/         # Context providers, Theme providers
├── shared/                # Código compartido entre features
│   ├── components/        # UI components reutilizables
│   │   ├── Button/
│   │   ├── Input/
│   │   ├── Modal/
│   │   └── index.ts
│   ├── hooks/            # Hooks reutilizables
│   ├── utils/            # Utilidades generales
│   ├── types/            # Tipos TypeScript globales
│   ├── constants/        # Constantes globales
│   └── services/         # Servicios compartidos (HTTP client, etc.)
├── features/             # Features organizadas por dominio
│   ├── auth/
│   │   ├── components/   # LoginForm, RegisterForm, etc.
│   │   ├── hooks/        # useAuth, useLogin, etc.
│   │   ├── services/     # authService.ts
│   │   ├── types/        # LoginRequest, User, etc.
│   │   └── index.ts      # Exportaciones públicas
│   ├── landing/          # Nueva feature para landing page
│   │   ├── components/   # LandingPage, HeroSection, etc.
│   │   ├── hooks/        # useSlideshow, etc.
│   │   └── index.ts
│   ├── dashboard/
│   ├── students/
│   ├── teachers/
│   └── academic/
├── pages/                # Páginas principales (routing)
│   ├── LandingPage.tsx   # Mover aquí desde features
│   ├── LoginPage.tsx
│   └── DashboardPage.tsx
├── layouts/              # Layouts reutilizables
│   ├── AuthLayout.tsx
│   ├── DashboardLayout.tsx
│   └── PublicLayout.tsx
└── routes/               # Configuración de rutas
    ├── AppRoutes.tsx
    └── ProtectedRoute.tsx
```

## 🔄 Movimientos Recomendados

### 1. Crear feature `landing`
```bash
# Mover LandingPage a su propia feature
src/features/landing/
├── components/
│   ├── LandingPage.tsx      # Desde pages/Loading/
│   ├── HeroSection.tsx      # Extraer del LandingPage
│   ├── ExploreSection.tsx   # Extraer del LandingPage
│   └── CampusSection.tsx    # Extraer del LandingPage
├── hooks/
│   └── useSlideshow.ts      # Lógica del slideshow
└── index.ts
```

### 2. Organizar cada feature internamente
```bash
src/features/auth/
├── components/
│   ├── LoginForm.tsx        # ✅ Ya está
│   ├── RegisterForm.tsx     # ✅ Ya está  
│   └── WelcomePage.tsx      # Renombrar bienbenida.tsx
├── hooks/
│   ├── useAuth.tsx          # ✅ Ya está en hooks/
│   ├── useLogin.ts          # Extraer de LoginForm
│   └── useRegister.ts       # Extraer de RegisterForm
├── services/
│   └── authService.ts       # Mover desde services/
├── types/
│   └── auth.types.ts        # Tipos específicos de auth
└── index.ts                 # Exportar componentes públicos
```

### 3. Poblar carpetas vacías
```bash
src/shared/components/
├── Button/
│   ├── Button.tsx
│   ├── Button.types.ts
│   └── index.ts
├── Input/
├── Modal/
└── index.ts                 # Exportar todos los componentes

src/layouts/
├── AuthLayout.tsx           # Layout para login/register
├── DashboardLayout.tsx      # Layout para panel admin
└── PublicLayout.tsx         # Layout para landing

src/shared/types/
├── api.types.ts             # Tipos para APIs
├── user.types.ts            # Tipos de usuario
└── index.ts
```

## 🏗️ Pasos de Implementación

### Paso 1: Crear estructura shared
1. Crear componentes UI reutilizables en `shared/components/`
2. Mover utilidades generales a `shared/utils/`
3. Crear tipos globales en `shared/types/`

### Paso 2: Reorganizar features
1. Crear feature `landing` 
2. Reorganizar `auth` internamente
3. Aplicar misma estructura a otras features

### Paso 3: Crear layouts
1. `AuthLayout` para login/register
2. `DashboardLayout` para panel principal
3. `PublicLayout` para landing

### Paso 4: Limpiar imports
1. Actualizar imports en todos los archivos
2. Crear archivos `index.ts` para exportaciones limpias
3. Usar imports relativos dentro de features

## 📝 Reglas de la Arquitectura

### ✅ Permitido
- Features pueden importar de `shared/`
- Features pueden importar de otras features (con cuidado)
- `shared/` NO puede importar de `features/`
- Cada feature tiene su propia lógica interna

### ❌ Evitar
- Imports circulares entre features
- Lógica de negocio en `shared/`
- Componentes muy específicos en `shared/`

## 🎯 Beneficios de esta reorganización

1. **Escalabilidad**: Fácil agregar nuevas features
2. **Mantenibilidad**: Código relacionado está junto
3. **Reutilización**: Componentes shared bien definidos
4. **Testing**: Fácil testear features independientemente
5. **Colaboración**: Equipos pueden trabajar en features separadas