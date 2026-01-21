# 🕐 Chronos Showroom - Relojes de Lujo


![React](https://img.shields.io/badge/React-18.3-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.5-3178C6?logo=typescript)
![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?logo=vite)
![Vitest](https://img.shields.io/badge/Vitest-2.0-6E9F18?logo=vitest)
![Storybook](https://img.shields.io/badge/Storybook-8.3-FF4785?logo=storybook)

## 📋 Descripción del Proyecto

Showroom de relojes de lujo implementado como una aplicación React que simula la integración con AEM. El proyecto está estructurado como un monorepo con frontend y backend separados.

### Dominio Elegido

**Relojes de Lujo**: Se eligió este dominio por ser visualmente atractivo y permitir modelar contenido rico (especificaciones técnicas, categorías, precios).

### Requisitos Previos

- Node.js >= 18.0.0
- npm >= 9.0.0

### Instalación

```bash

# Instalar dependencias
npm install
```

### Ejecutar en Desarrollo

```bash
# Iniciar backend y frontend simultáneamente
npm run dev

# O ejecutarlos por separado:
npm run dev:backend  # Puerto 4000
npm run dev:frontend # Puerto 3000
```

La aplicación estará disponible en:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:4000/api

### Scripts Disponibles

| Script | Descripción |
|--------|-------------|
| `npm run dev` | Inicia frontend y backend en modo desarrollo |
| `npm run dev:frontend` | Solo frontend (Vite) |
| `npm run dev:backend` | Solo backend (Express) |
| `npm run build` | Compila el frontend para producción |
| `npm run test` | Ejecuta los tests unitarios |
| `npm run test:coverage` | Tests con reporte de cobertura |
| `npm run storybook` | Inicia Storybook en puerto 6006 |
| `npm run build-storybook` | Compila Storybook para despliegue |

## 📁 Estructura del Proyecto

```
showroom/
├── frontend/                    # Aplicación React
│   ├── .storybook/             # Configuración de Storybook
│   ├── src/
│   │   ├── components/         # Componentes React
│   │   │   ├── WatchCard/      # Tarjeta de producto
│   │   │   ├── WatchGrid/      # Grid de productos
│   │   │   ├── WatchModal/     # Modal de detalle
│   │   │   ├── Header/         # Cabecera
│   │   │   └── Filters/        # Filtros
│   │   ├── hooks/              # Custom hooks
│   │   ├── services/           # Servicios (API)
│   │   ├── styles/             # Estilos globales
│   │   ├── test/               # Configuración de tests
│   │   └── types/              # Tipos TypeScript
│   ├── package.json
│   └── vite.config.ts
│
├── backend/                     # API Express (simula AEM)
│   └── src/
│       ├── data/               # Datos mock
│       └── index.js            # Servidor Express
│
├── package.json                # Raíz del monorepo
└── README.md
```

### US-001: Configuración Base del Proyecto 

- Monorepo con workspaces de npm
- Frontend: React 18 + TypeScript + Vite
- Backend: Express.js
- Scripts documentados para desarrollo y producción

### US-002: Modelo de Contenido (Backend Ligero) 

**Modelo de datos:**

```typescript
interface Watch {
  id: string;
  title: string;
  brand: string;
  description: string;
  image: string;
  price: number;
  category: 'diving' | 'dress' | 'sport' | 'pilot' | 'chronograph';
  specs: {
    caseDiameter: number;
    caseMaterial: string;
    movement: 'automatic' | 'manual' | 'quartz';
    waterResistance: number;
    strapMaterial: string;
    powerReserve?: number;
  };
  inStock: boolean;
  releaseDate?: string;
}
```

**Endpoints (simulan Sling Models/Servlets de AEM):**

| Endpoint | Descripción | Equivalente AEM |
|----------|-------------|-----------------|
| `GET /api/watches` | Lista de relojes con filtros | `/content/showroom/watches.model.json` |
| `GET /api/watches/:id` | Detalle de un reloj | `/content/showroom/watches/:id.model.json` |
| `GET /api/categories` | Categorías disponibles | Servlet custom |
| `GET /api/brands` | Marcas disponibles | Servlet custom |

### US-003: Desarrollo de Componentes React ✅

| Componente | Descripción |
|------------|-------------|
| `WatchCard` | Tarjeta individual con imagen, info básica y precio |
| `WatchGrid` | Grid responsivo con estados de carga, error y vacío |
| `WatchModal` | Modal de detalle con especificaciones completas |
| `Header` | Cabecera con branding y navegación |
| `Filters` | Filtros por categoría, marca y disponibilidad |

**Decisiones técnicas:**
- Estado con `useReducer` para manejo predecible
- Custom hook `useWatches` para encapsular lógica de datos
- Componentes funcionales con TypeScript
- CSS modules con variables CSS para diseño consistente
- Accesibilidad: roles ARIA, navegación por teclado, focus visible

### US-004: Integración React + AEM 

**Estrategia de integración (documentada para ambiente real):**

1. **Desarrollo local**: Vite proxy redirige `/api/*` al backend Express
2. **En AEM real**:
   - Build de Vite genera bundles en `dist/assets/`
   - Estos se copiarían a una clientlib de AEM: `/apps/showroom/clientlibs/`
   - El HTL del componente incluye el div raíz y la clientlib
   - El API_BASE_URL se cambiaría a `''` para usar paths relativos de AEM

**Estructura de clientlib (referencia):**

```
/apps/showroom/clientlibs/
├── clientlib-react/
│   ├── js/
│   │   └── showroom-[hash].js
│   ├── css/
│   │   └── showroom-[hash].css
│   └── js.txt, css.txt
```

**HTL de componente AEM (ejemplo):**

```html
<div id="root" 
     data-sly-use.model="com.showroom.core.models.WatchListModel"
     data-api-endpoint="${model.apiEndpoint}">
</div>
<sly data-sly-call="${clientlib.js @ categories='showroom.react'}"/>
```

### US-005: Pruebas Automatizadas 

**Configuración:**
- Vitest + Testing Library + jsdom
- Cobertura con v8

**Tests implementados:**

| Archivo | Tests |
|---------|-------|
| `WatchCard.test.tsx` | 8 tests: renderizado, interacción, accesibilidad |
| `WatchGrid.test.tsx` | 6 tests: estados de carga, error, vacío |
| `WatchModal.test.tsx` | 8 tests: detalle, especificaciones, CTA |
| `api.test.ts` | 8 tests: fetch, errores, utilidades |

```bash
# Ejecutar tests
npm run test

# Con cobertura
npm run test:coverage
```

### US-006: Storybook y Documentación 

**Historias implementadas:**

- `WatchCard`: Default, OutOfStock, HighEnd, Chronograph
- `WatchGrid`: Default, Loading, Error, Empty, SingleWatch
- `WatchModal`: Default, OutOfStock, HighEndWatch, Interactive

```bash
# Iniciar Storybook
npm run storybook
```

### Estética

- **Tema oscuro de lujo** con acentos dorados (champagne gold)
- **Tipografía**: Cormorant Garamond (display) + Outfit (body)
- **Animaciones suaves** con `cubic-bezier` para sensación premium
- **Responsive design** con breakpoints en 480px, 768px, 900px

### Arquitectura Frontend

1. **Componentes atómicos**: Cada componente tiene su carpeta con `.tsx`, `.css`, `.test.tsx`, `.stories.tsx`, `index.ts`
2. **Separación de responsabilidades**: Hooks para lógica, servicios para API, componentes para UI
3. **Type safety**: TypeScript estricto con tipos centralizados

### Simulación de AEM

El backend Express replica el comportamiento de:
- **Sling Model Exporter**: Respuestas JSON con metadatos `:type`, `:items`
- **Servlets**: Endpoints para datos auxiliares
- **Query parameters**: Filtros como los soportaría un servlet con `@RequestParam`

## Configuración para AEM Real

### Requisitos

1. AEM 6.5 SP o AEM as a Cloud Service
2. AEM Project Archetype como base

### Pasos de integración

1. Crear módulo `ui.frontend` basado en este proyecto
2. Configurar Maven frontend-maven-plugin para build de npm
3. Crear clientlib que referencie los assets compilados
4. Implementar Sling Models que exporten JSON con la estructura definida
5. Crear componentes AEM (cq:Component) que usen los componentes React

### Sling Model ejemplo (Java)

```java
@Model(adaptables = Resource.class,
       defaultInjectionStrategy = OPTIONAL,
       resourceType = "showroom/components/watchlist")
@Exporter(name = "jackson", extensions = "json")
public class WatchListModel {
    
    @Inject
    private List<WatchModel> watches;
    
    public List<WatchModel> getItems() {
        return watches;
    }
}
```

### Limitaciones

1. **Sin AEM real**: El backend Express es una simulación; en producción se reemplazaría
2. **Imágenes externas**: Se usan URLs de Unsplash; en AEM vendrían del DAM
3. **Sin autenticación**: El API es pública; en producción requeriría auth
4. **Sin i18n**: Textos hardcodeados en español, AEM manejaría traducciones

### Supuestos

1. Los datos de relojes existirían como fragmentos de contenido en AEM
2. Las imágenes estarían en `/content/dam/showroom/watches/`
3. La configuración de endpoints vendría del OSGi config de AEM
4. El build se ejecutaría como parte del pipeline de CI/CD de AEM

##  Tecnologías Utilizadas

| Categoría | Tecnología |
|-----------|------------|
| Framework | React 18.3 |
| Lenguaje | TypeScript 5.5 |
| Build | Vite 5.4 |
| Backend | Express 4.18 |
| Tests | Vitest + Testing Library |
| Documentación | Storybook 8.3 |
| Estilizado | CSS Variables + CSS Modules |

---


