# Convención de Features

Cada feature puede contener múltiples componentes e implementaciones internas. Para facilitar localizar el "componente principal" de una feature (la página que se monta en las rutas), usamos la carpeta `pages/` con re-exports de los componentes principales.

Ejemplo:
- `src/features/landing/pages/LandingPage.tsx` -> re-exporta `components/LandingPage`
- `src/features/Administrador/pages/CategoriesPage.tsx` -> re-exporta `Components/categories/CategoriesPage`
- `src/features/auth/pages/LoginPage.tsx`, `RegisterPage.tsx`, `WelcomePage.tsx` -> re-exportan los componentes principales

Beneficios:
- `import { LandingPage } from '../features/landing'` apunta a la página principal.
- Mantiene `components/` para piezas reutilizables y `pages/` para el entrypoint de la feature.

Sugerencia: cuando agregues una nueva página principal, crea su archivo en `pages/` y añade la re-export en el `index.ts` de la feature.
