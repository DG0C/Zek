# Pages & Routing Guide

This document covers all routed pages, URL parameters, navigation hooks, and security authentication gates in the ZEK application.

---

## 1. Route Registry & Access Matrix

All application routing is handled by the internal routing engine in [RouterContext.tsx](file:///c:/Users/GOC/Downloads/real/src/context/RouterContext.tsx) and resolved in [App.tsx](file:///c:/Users/GOC/Downloads/real/src/App.tsx).

| Route Path | Page Component | Access Level | Query Parameters Supported | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| `/` | [HomePage.tsx](file:///c:/Users/GOC/Downloads/real/src/pages/HomePage.tsx) | **Public** | None | Flagship landing page with real-time dynamic available properties counter. |
| `/properties` | [PropertiesPage.tsx](file:///c:/Users/GOC/Downloads/real/src/pages/PropertiesPage.tsx) | **Public** | `category`, `search`, `type`, `sort` | Filterable catalog of all Akure real estate listings with search and sort. |
| `/property-detail` | [PropertyDetailPage.tsx](file:///c:/Users/GOC/Downloads/real/src/pages/PropertyDetailPage.tsx) | **Public** | `id` (required, e.g. `?id=1`) | Deep property inspection with gallery, specs, amenities, and inspection booking. |
| `/about` | [AboutPage.tsx](file:///c:/Users/GOC/Downloads/real/src/pages/AboutPage.tsx) | **Public** | None | Company history, mission, "Housing for Everyone" vision, and trust standards. |
| `/contact` | [ContactPage.tsx](file:///c:/Users/GOC/Downloads/real/src/pages/ContactPage.tsx) | **Public** | None | Office details, verified agent directory, and public inquiry submission form. |
| `/auth` | [AuthPage.tsx](file:///c:/Users/GOC/Downloads/real/Frontend/src/pages/AuthPage.tsx) | **Public** | `mode` (`signin` or `signup`) | Buyer & Renter account sign-in and registration portal. |
| `/getting-started` | [OnboardingDashboard.tsx](file:///c:/Users/GOC/Downloads/real/Frontend/src/pages/OnboardingDashboard.tsx) | **Buyer & Renter** | `step` (`1`, `2`, `3`) | Multi-step housing intent, Akure zone preferences, and budget questionnaire. |
| `/dashboard` | [BuyerRenterDashboard.tsx](file:///c:/Users/GOC/Downloads/real/Frontend/src/pages/BuyerRenterDashboard.tsx) | **Buyer & Renter** | `tab` (`Overview`, `Saved Homes`, `Inspections & Tours`, `Applications`, `Inquiries`, `Preferences`) | Buyer & Renter Portal for wishlists, tour bookings, tenancy applications, and agent inquiries. |
| `/agent-portal` | [AgentPortalPage.tsx](file:///c:/Users/GOC/Downloads/real/Frontend/src/pages/AgentPortalPage.tsx) | **Agent (ID + PIN Gate)** | `tab` (`overview`, `houses`, `messages`) | Isolated agent workstation for house uploads, inventory edits, and inquiry replies. |
| `/signed-out` | [SignedOutPage.tsx](file:///c:/Users/GOC/Downloads/real/Frontend/src/pages/SignedOutPage.tsx) | **Public** | None | Confirmation screen displayed after client or agent sign-out. |

---

## 2. Navigation Hook (`useRouter`)

To navigate programmatically between routes, components import the `useRouter` hook from `@/context/RouterContext`:

```tsx
import { useRouter } from '@/context/RouterContext';

export function ExampleComponent() {
  const { currentRoute, params, navigate, goBack } = useRouter();

  const handleInspectProperty = (propertyId: string) => {
    // Navigate with query parameters
    navigate('/property-detail', { id: propertyId });
  };

  return (
    <button onClick={() => handleInspectProperty('2')}>
      View Property #2
    </button>
  );
}
```

### Router Capabilities
- **History Stack Synchronization**: Calls `window.history.pushState` with matching URL path and query string.
- **Scroll Reset**: Automatically scrolls window to top `(0, 0)` upon route transition.
- **Hardware/Browser Back Button**: Intercepts `popstate` events to update React state smoothly.

---

## 3. Deep Dive into Routed Pages

### 3.1 HomePage (`/`)
- **File**: [src/pages/HomePage.tsx](file:///c:/Users/GOC/Downloads/real/src/pages/HomePage.tsx)
- **Role**: Serves as the primary public entrypoint.
- **Key Feature**: Dynamically counts available listings via `PropertyContext`. When agents add or modify properties, the hero badge updates immediately.

### 3.2 PropertiesPage (`/properties`)
- **File**: [src/pages/PropertiesPage.tsx](file:///c:/Users/GOC/Downloads/real/src/pages/PropertiesPage.tsx)
- **Role**: Full property search and catalog browsing.
- **Filtering Capabilities**:
  - Filter by Category (All, Duplex, Bungalow, Penthouse, Luxury Villa, Land, Commercial).
  - Search by keyword (title or neighborhood).
  - Sort by Price (Low to High, High to Low) or Date Added.
  - Quick transition to [PropertyDetailPage.tsx](file:///c:/Users/GOC/Downloads/real/src/pages/PropertyDetailPage.tsx).

### 3.3 PropertyDetailPage (`/property-detail?id=:id`)
- **File**: [src/pages/PropertyDetailPage.tsx](file:///c:/Users/GOC/Downloads/real/src/pages/PropertyDetailPage.tsx)
- **Role**: High-fidelity property inspection.
- **Decomposed Sub-components**:
  - `PropertyGallery`: Visual photo carousel and thumbnail selector.
  - `PropertySpecs`: Key figures (bedrooms, bathrooms, area, legal title).
  - `PropertyAmenities`: Verified features and amenities.
  - `PropertyInquiryWidget`: Direct inspection booking and message submission to agents.

### 3.4 ContactPage (`/contact`)
- **File**: [src/pages/ContactPage.tsx](file:///c:/Users/GOC/Downloads/real/src/pages/ContactPage.tsx)
- **Role**: Public contact channels and verified agent lookup.
- **Sub-components**: `ContactHero`, `ContactInfoCards`, `AgentDirectory`, and `ContactInquiryForm`.

### 3.5 AgentPortalPage (`/agent-portal`)
- **File**: [src/pages/AgentPortalPage.tsx](file:///c:/Users/GOC/Downloads/real/src/pages/AgentPortalPage.tsx)
- **Role**: Dedicated, isolated workspace for certified Akure agents.
- **Authentication**: Gated behind an Agent ID and PIN security challenge.

---

## 4. Agent Portal Security Gate & Credentials

The Agent Portal is strictly isolated from the public interface. Unauthenticated users visiting `/agent-portal` are greeted with a secure login modal.

```
       ┌────────────────────────┐
       │ Visit /agent-portal    │
       └───────────┬────────────┘
                   │
                   ▼
       ┌────────────────────────┐
       │ Check localStorage for │
       │ "zek_agent_auth"       │
       └───────────┬────────────┘
                   │
         ┌─────────┴─────────┐
         │ Valid Session?    │
         ├─────────┬─────────┤
       No│         │Yes
         ▼         ▼
┌──────────────────┐  ┌───────────────────────────────────┐
│ Show ID/PIN Form │  │ Render Agent Workspace:           │
│ Agent ID + PIN   │  │ • Overview Analytics              │
└────────┬─────────┘  │ • Houses Management & Upload Form │
         │ Verify     │ • Inquiries Inbox & Reply Threads │
         ▼            └───────────────────────────────────┘
┌──────────────────┐
│ Check registered │
│ agents in data   │
└──────────────────┘
```

### Pre-Configured Test Credentials

The agent registry is defined in [src/data/agents.ts](file:///c:/Users/GOC/Downloads/real/src/data/agents.ts). The following agent accounts are active for testing and verification:

| Agent ID | Security PIN | Agent Name | Title / Specialization | Contact Phone |
| :--- | :--- | :--- | :--- | :--- |
| `AKR-101` | `1234` | Oluwaseun Adeleke | Senior Real Estate Advisor (Alagbaka & Ijapo) | +234 803 123 4567 |
| `AKR-102` | `5678` | Funmilayo Ogundipe | Residential Property Specialist (Oba Ile & FUTA) | +234 802 987 6543 |
| `AKR-103` | `9012` | Babajide Fashola | Commercial & Land Acquisition Manager (Akure South) | +234 805 456 7890 |

### Session Persistence & Sign Out
- **Persistence**: Upon successful PIN verification, the session payload `{ agentId: string, loggedInAt: string }` is saved to `localStorage` under `zek_agent_auth`.
- **Sign Out**: Clicking the "Sign Out" button in `AgentSidebar` deletes `zek_agent_auth` from `localStorage` and redirects the user to `/signed-out`.

---

## 5. Buyer & Renter Portal Gating & Account Allocation

The **Buyer & Renter Portal** (`/dashboard`) is allocated strictly to users who sign up and log in:

1. **Public Home Page Isolation**:
   - Visitors who have not signed in see only `Home`, `Properties`, `About`, `Contact`, `Login`, and `Join Now`.
   - The portal navigation link and button are completely omitted from the public landing page and headers.
   - The footer contains clean metadata and zero portal links.

2. **Account Sign Up & Allocation**:
   - Registering an account on `/auth?mode=signup` or signing in via `/auth?mode=signin` immediately allocates the personal Buyer & Renter Portal.
   - The user session is persisted under `zek_user_session_v1`.
   - The user is greeted by an allocated account banner verifying their active dashboard status.

3. **Gated Access**:
   - Attempting to access `/dashboard` or `/portal` without an active session displays the **Member Only Area Access Gate**, prompting the visitor to sign in or register to unlock their portal.

