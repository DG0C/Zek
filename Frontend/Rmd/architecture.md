# Frontend Architecture & System Design

This document details the architectural foundation, routing mechanisms, portal isolation model, and data flow of the ZEK Real Estate frontend.

---

## 1. High-Level Architecture Overview

The ZEK frontend is a modern Single Page Application (SPA) built with React 19, TypeScript 5.7, Vite 8, and Tailwind CSS v4.

```
                  ┌────────────────────────────────────────────────────────┐
                  │                 Vite HTML Shell (index.html)           │
                  └───────────────────────────┬────────────────────────────┘
                                              │ mounts
                                              ▼
                  ┌────────────────────────────────────────────────────────┐
                  │                 main.tsx & index.css                   │
                  └───────────────────────────┬────────────────────────────┘
                                              │ renders
                                              ▼
                  ┌────────────────────────────────────────────────────────┐
                  │                 App.tsx (Root Component)               │
                  ├────────────────────────────────────────────────────────┤
                  │  <RouterProvider>                                      │
                  │    <PropertyProvider>                                  │
                  │      {renderRoute(currentRoute)}                       │
                  │    </PropertyProvider>                                 │
                  │  </RouterProvider>                                     │
                  └───────────────────────────┬────────────────────────────┘
                                              │
              ┌───────────────────────────────┼───────────────────────────────┐
              ▼                               ▼                               ▼
    ┌────────────────────┐          ┌────────────────────┐          ┌────────────────────┐
    │   PUBLIC PORTAL    │          │BUYER/RENTER PORTAL │          │    AGENT PORTAL    │
    ├────────────────────┤          ├────────────────────┤          ├────────────────────┤
    │ • HomePage         │          │ • AuthPage         │          │ • AgentPortalPage  │
    │ • PropertiesPage   │          │ • OnboardingDash   │          │ • AgentOverview    │
    │ • PropertyDetail   │          │ • BuyerRenterDash  │          │ • HousesManagement │
    │ • AboutPage        │          │ • SignedOutPage    │          │ • MessagesManage   │
    │ • ContactPage      │          │                    │          │ • UploadHouseModal │
    └────────────────────┘          └────────────────────┘          └────────────────────┘
```

---

## 2. Client-Side Routing Architecture

The application uses an internal, dependency-free router implemented in [RouterContext.tsx](file:///c:/Users/GOC/Downloads/real/Frontend/src/context/RouterContext.tsx). This provides complete SPA routing without external router dependencies, ensuring zero bundling overhead and instant transitions.

### Routing Mechanism
- **History API**: Uses `window.history.pushState` and `window.history.replaceState` for clean URL manipulation.
- **Back/Forward Navigation**: Listens to the window `popstate` event to handle browser navigation buttons seamlessly.
- **Query Parameter Serialization**: Automatically converts query parameters in URLs (e.g., `/properties?category=Duplex&status=Available`) into a typed key-value `params` dictionary.

### Router Interface
```typescript
interface RouterContextType {
  currentRoute: string;                                // e.g. '/', '/properties', '/agent-portal'
  params: Record<string, string>;                     // e.g. { id: '3', tab: 'messages' }
  navigate: (route: string, params?: Record<string, string>) => void;
  goBack: () => void;
}
```

### Route Resolution in App.tsx
[App.tsx](file:///c:/Users/GOC/Downloads/real/Frontend/src/App.tsx) reads `path` and dynamically mounts the corresponding page:
```typescript
if (path === '/signed-out') return <SignedOutPage />;
if (path === '/agent-portal' || path === '/agent-login' || path === '/agent-dashboard') return <AgentPortalPage />;
if (path === '/dashboard' || path === '/buyer-portal' || path === '/renter-portal') return <BuyerRenterDashboard />;
if (path === '/getting-started') return <OnboardingDashboard />;
if (path === '/auth') return <AuthPage />;
if (path.startsWith('/property/')) return <PropertyDetailPage propertyId={id} />;
if (path === '/properties') return <PropertiesPage />;
if (path === '/about') return <AboutPage />;
if (path === '/contact') return <ContactPage />;
return <HomePage />;
```

---

## 3. The Three Distinct Portals

The platform separates user personas into three distinct portals to ensure security, workflow efficiency, and role clarity:

### 3.1 Public User Portal
- **Target Audience**: Prospective home buyers, tenants, and visitors exploring Akure real estate.
- **Accessible Pages**: [HomePage.tsx](file:///c:/Users/GOC/Downloads/real/Frontend/src/pages/HomePage.tsx), [PropertiesPage.tsx](file:///c:/Users/GOC/Downloads/real/Frontend/src/pages/PropertiesPage.tsx), [PropertyDetailPage.tsx](file:///c:/Users/GOC/Downloads/real/Frontend/src/pages/PropertyDetailPage.tsx), [AboutPage.tsx](file:///c:/Users/GOC/Downloads/real/Frontend/src/pages/AboutPage.tsx), [ContactPage.tsx](file:///c:/Users/GOC/Downloads/real/Frontend/src/pages/ContactPage.tsx).
- **Navigation**: Uses the global [Header.tsx](file:///c:/Users/GOC/Downloads/real/Frontend/src/components/layout/Header.tsx) and [Footer.tsx](file:///c:/Users/GOC/Downloads/real/Frontend/src/components/layout/Footer.tsx).
- **Interactive Capabilities**: Search by location/budget, filter by house type, inspect high-res photos and property specifications, book inspections, and send inquiries directly to agents.

### 3.2 Buyer & Renter Dashboard Portal
- **Target Audience**: Home buyers and residential/commercial renters in Akure.
- **Accessible Pages**: [AuthPage.tsx](file:///c:/Users/GOC/Downloads/real/Frontend/src/pages/AuthPage.tsx), [OnboardingDashboard.tsx](file:///c:/Users/GOC/Downloads/real/Frontend/src/pages/OnboardingDashboard.tsx), [BuyerRenterDashboard.tsx](file:///c:/Users/GOC/Downloads/real/Frontend/src/pages/BuyerRenterDashboard.tsx).
- **Navigation**: Managed via [DashboardSidebar.tsx](file:///c:/Users/GOC/Downloads/real/Frontend/src/components/dashboard/DashboardSidebar.tsx) and [DashboardTopbar.tsx](file:///c:/Users/GOC/Downloads/real/Frontend/src/components/dashboard/DashboardTopbar.tsx).
- **Interactive Capabilities**:
  - **Saved Homes & Wishlist**: Bookmark properties for rent or purchase, filter by purpose, inspect amenities, remove or book tours.
  - **Inspection & Tour Scheduler**: View confirmed physical walkthroughs and live video tours, contact assigned Akure agents via direct Call or WhatsApp, cancel bookings.
  - **Tenancy & Purchase Applications**: 4-step progress tracker for lease applications and purchase offers (Submitted -> Verification -> Agreement -> Handover).
  - **Direct Agent Messaging**: View question history, read agent replies, and send follow-ups.
  - **Search Criteria & Match Alerts**: Tune target Akure zones (Alagbaka, Ijapo, Oda Road, etc.), Naira budget ceiling, bedroom minimums, and move-in urgency.

### 3.3 Agent Management Portal
- **Target Audience**: Certified Akure real estate agents.
- **Isolated Route**: `/agent-portal` via [AgentPortalPage.tsx](file:///c:/Users/GOC/Downloads/real/src/pages/AgentPortalPage.tsx).
- **Security Gateway**: Strict Agent ID and PIN authentication gate. Access is blocked until a valid agent credential is confirmed against the agent registry in [agents.ts](file:///c:/Users/GOC/Downloads/real/src/data/agents.ts).
- **Navigation**: Isolated [AgentSidebar.tsx](file:///c:/Users/GOC/Downloads/real/src/components/agent-portal/AgentSidebar.tsx) that does not share public layout or clutter public navigation menus.
- **Interactive Capabilities**:
  - **Overview**: Real-time stats on total listings, active listings, pending inquiries, and gross listing value.
  - **Houses Management**: View all listed properties, filter by status, update availability, or delete properties.
  - **Upload House**: Modal form supporting image uploads with live preview, location, price, bedroom/bathroom counts, size, and amenities.
  - **Messages Management**: Real-time buyer/renter inquiry inbox with full reply threading and unread badge counters.

---

## 4. Unidirectional Data Flow

The application enforces a predictable unidirectional data flow using React Context:

```
                            ┌────────────────────────┐
                            │    User Interaction    │
                            │  (Submit House/Inquiry)│
                            └───────────┬────────────┘
                                        │ calls
                                        ▼
                            ┌────────────────────────┐
                            │  PropertyContext Hook  │
                            │ (addProperty / reply)  │
                            └───────────┬────────────┘
                                        │ updates
                                        ▼
                            ┌────────────────────────┐
                            │      React State       │
                            │ (useState in Provider) │
                            └───────────┬────────────┘
                                        │ syncs to
                                        ▼
                            ┌────────────────────────┐
                            │  localStorage Cache    │
                            │  ("zek_properties_v2") │
                            └───────────┬────────────┘
                                        │ triggers
                                        ▼
                            ┌────────────────────────┐
                            │   Re-render Consumers  │
                            │ (Header, Home, Portal) │
                            └────────────────────────┘
```

1. **State Mutation**: Components call action methods exposed by `useProperties()` (e.g. `addProperty`, `updatePropertyStatus`, `replyToInquiry`).
2. **State Storage**: The `PropertyProvider` updates its internal state and writes updates synchronously to `localStorage` under `zek_properties_v2`.
3. **Consumer Updates**:
   - The **Home Hero** re-computes available listings count automatically.
   - The **Properties Catalog** displays the newly added house immediately.
   - The **Agent Portal** reflects updated inventory and response metrics instantly.

---

## 5. Component Decomposition Principles

To prevent oversized, unmaintainable monolithic files, the codebase follows strict modular decomposition:

1. **Page Orchestration Only**: Files in `src/pages/` handle route lifecycle, retrieve context, and orchestrate child components. Pages contain minimal layout markup and delegate view logic to dedicated components.
2. **Dedicated Component Directories**: Each page domain has a corresponding subfolder inside `src/components/` (e.g., `src/components/property-detail/`, `src/components/contact/`, `src/components/agent-portal/`).
3. **Index Barrels**: Component folders provide an `index.ts` file to allow clean, named imports.
4. **Style Co-location by Domain**: Modular CSS stylesheets in `src/styles/` match the page structure (e.g., `src/styles/agent-portal/`, `src/styles/properties/`).
