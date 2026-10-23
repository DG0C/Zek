# ZEK Frontend Architecture & Codebase Guide

Welcome to the comprehensive documentation for the **ZEK Housing for Everyone** (Akure Real Estate & Investment Platform) frontend application.

This documentation suite serves as the complete technical reference for developers, maintainers, and backend engineers looking to understand, extend, or integrate with the frontend codebase.

---

## Quick Navigation

| Document | Description |
| :--- | :--- |
| **[Architecture Guide](file:///c:/Users/GOC/Downloads/real/frontend/architecture.md)** | Core system design, routing engine, portal isolation, and component hierarchy. |
| **[Component Catalog](file:///c:/Users/GOC/Downloads/real/frontend/components.md)** | Exhaustive reference of all 11 component subfolders, props, and behaviors. |
| **[Pages & Routing](file:///c:/Users/GOC/Downloads/real/frontend/pages-and-routing.md)** | Route registry, URL parameters, authentication gates, and navigation hooks. |
| **[Styles & Design System](file:///c:/Users/GOC/Downloads/real/frontend/styles-and-design-system.md)** | Page-oriented CSS structure, responsive breakpoints, color palette, and Tailwind v4. |
| **[State & Data Flow](file:///c:/Users/GOC/Downloads/real/frontend/data-and-state-flow.md)** | `PropertyContext`, state hooks, `localStorage` caching, and TypeScript types. |
| **[Backend Integration Guide](file:///c:/Users/GOC/Downloads/real/frontend/backend-integration-guide.md)** | REST API contract, endpoint blueprints, and step-by-step mock replacement. |

---

## Technology Stack

- **Runtime & UI Framework**: [React 19](https://react.dev/) (`react` 19.0.0, `react-dom` 19.0.0)
- **Language**: [TypeScript 5.7](https://www.typescriptlang.org/) with strict type checking
- **Bundler & Dev Server**: [Vite 8](https://vitejs.dev/) with `@vitejs/plugin-react`
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/vite`) + Modular Page CSS (`src/styles/`)
- **Iconography**: Inline SVG micro-components in `src/components/common/Icons.tsx`
- **State Management**: React Context (`PropertyContext`, `RouterContext`) with optimistic local storage fallback

---

## Directory Inventory

The frontend codebase is organized into cleanly separated domains:

```
real/
├── dist/                         # Production build artifacts
├── Frontend/                     # Complete frontend client application & docs
│   ├── index.html                # HTML5 shell entrypoint
│   ├── package.json              # Frontend dependencies and scripts
│   ├── tsconfig.json             # TypeScript configuration for Frontend
│   ├── vite.config.ts            # Vite configuration for Frontend
│   ├── public/                   # Static assets (images, icons, gifs)
│   ├── Rmd/                      # Architectural & technical documentation
│   │   ├── README.md             # Master documentation entrypoint (this file)
│   │   ├── architecture.md       # System architecture, routing, and portal isolation
│   │   ├── components.md         # In-depth component catalog for all 11 folders
│   │   ├── pages-and-routing.md  # Route registry, navigation flow, and auth gates
│   │   ├── styles-and-design-system.md # CSS architecture, breakpoints, design tokens
│   │   ├── data-and-state-flow.md # Contexts, reactive state, and TypeScript models
│   │   └── backend-integration-guide.md # REST API blueprints and migration instructions
│   └── src/                      # Application source code
│       ├── main.tsx              # React DOM mount point & global stylesheet import
│       ├── App.tsx               # Master app shell, context providers, and router switch
│       ├── index.css             # Global CSS entrypoint with Tailwind v4 imports
│       ├── components/           # Modular UI components (11 domains)
│       │   ├── about/            # About page presentation sections
│       │   ├── agent-portal/     # Agent workspace (upload, houses, messages, overview)
│       │   ├── auth/             # Sign-in/Sign-up forms and security visuals
│       │   ├── common/           # Atoms: Button, Logo, NavLink, Arrow, Icons
│       │   ├── contact/          # Contact page hero, cards, directory, form
│       │   ├── dashboard/        # Investor portfolio dashboard components
│       │   ├── home/             # Homepage hero, metrics, search, property cards
│       │   ├── layout/           # Header, Footer, PropertiesHeader
│       │   ├── onboarding/       # New investor multi-step onboarding wizard
│       │   ├── properties/       # Property catalog, filters, listings, empty state
│       │   └── property-detail/  # Property detail gallery, specs, amenities, inquiry
│       ├── context/              # Global reactive state (PropertyContext, RouterContext)
│       ├── data/                 # Seed fixtures & static datasets
│       ├── pages/                # Routed top-level page views (10 pages)
│       ├── styles/               # Page-oriented CSS stylesheets
│       └── types/                # TypeScript models and interfaces
├── package.json                  # Workspace orchestrator scripts
├── tsconfig.json                 # Workspace TypeScript configuration
└── vite.config.ts                # Workspace Vite configuration
```

---

## Development & Build Commands

All scripts are executed via Node.js / pnpm:

```bash
# 1. Start the Vite development server (default port 8443)
npm run dev

# 2. Type-check all TypeScript files without emitting output
npx tsc --noEmit

# 3. Create an optimized production bundle in dist/
npm run build

# 4. Preview the production build locally
npm run preview
```

---

## Key Core Workflows

1. **Dynamic Available Properties Counter**:
   - The homepage hero badge displays the exact count of available properties computed reactively via `properties.filter(p => p.status === 'Available').length` from [PropertyContext.tsx](file:///c:/Users/GOC/Downloads/real/src/context/PropertyContext.tsx).
2. **Dedicated Agent Portal**:
   - Agent workspace is completely separated from the public portal at route `/agent-portal`.
   - Access requires authentication via Agent ID (e.g., `AKR-101`) and security PIN (`1234`).
   - Logged-in agents can upload properties with instant photo previews, edit listing statuses, view incoming buyer inquiries, and send threaded replies.
3. **Property Inquiries & Communication**:
   - Interested buyers and renters can submit direct inquiries with inspection dates from [PropertyDetailPage.tsx](file:///c:/Users/GOC/Downloads/real/src/pages/PropertyDetailPage.tsx) or general inquiries from [ContactPage.tsx](file:///c:/Users/GOC/Downloads/real/src/pages/ContactPage.tsx).
   - Inquiries appear immediately in both the Investor Dashboard and Agent Portal with full reply capabilities.
