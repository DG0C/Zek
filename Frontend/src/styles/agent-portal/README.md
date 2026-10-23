# ZEK Agent Portal Styles

This directory contains modular stylesheets for the **ZEK Agent Portal & Management Dashboard**, backing [`src/pages/AgentPortalPage.tsx`](file:///c:/Users/GOC/Downloads/real/src/pages/AgentPortalPage.tsx).

## Architectural Structure

```
src/styles/agent-portal/
├── agent-auth.css         # Agent ID & Security PIN login gate, demo agent panel
├── agent-overview.css     # Agent banner, KPI metrics grid, dual overview list panels
├── agent-houses.css       # Available property listings, filter bar, admin cards, status selector
├── agent-messages.css     # Buyer/renter inquiries, WhatsApp/call outreach, reply composer
├── agent-upload-modal.css # Upload house modal dialog, photo selector, amenities chips
├── agent-responsive.css   # Responsive design system & mobile drawer navigation
└── README.md              # Documentation for Agent Portal styles
```

---

## File Documentation

### 1. `agent-auth.css`
- **Page / State:** `/agent-portal` (Unauthenticated state)
- **Primary Component:** `AgentPortalPage.tsx`
- **Key Classes:**
  - `.agent-login-page`: Fullscreen dark emerald radial gradient container
  - `.agent-login-card`: Frosted glassmorphism card with border glow and backdrop filter
  - `.security-icon-circle`: Emerald circular badge with shield lock icon
  - `.agent-login-form`: ID & PIN form with toggleable password visibility
  - `.demo-credentials-box`: Quick-test credentials selector for registered Akure agents
  - `.demo-agent-btn`: Touch-friendly agent card with avatar, ID, and PIN
  - `.auth-agent-redirect`: Discrete link on user auth page pointing to Agent Portal

### 2. `agent-overview.css`
- **Page / State:** `/agent-portal` (Tab: `Overview`)
- **Primary Component:** `AgentOverview.tsx`, `AgentSidebar.tsx`, `DashboardTopbar.tsx`
- **Key Classes:**
  - `.sidebar-brand-row`: Brand header with `.sidebar-agent-pill`
  - `.agent-badge-chip`: Live status chip with assigned Agent ID (e.g. `AKR-101`)
  - `.dashboard-topbar-actions`: Actions cluster with `.topbar-upload-btn` and `.notifications-btn`
  - `.agent-welcome-banner`: Linear emerald gradient hero banner with quick CTA buttons
  - `.agent-kpi-grid`: 4-column statistical card grid (Available Houses, Client Inquiries, Inspections, Portfolio Yield)
  - `.agent-dual-grid`: 2-column panel layout showing recent incoming inquiries and recently uploaded houses

### 3. `agent-houses.css`
- **Page / State:** `/agent-portal` (Tab: `Houses`)
- **Primary Component:** `HousesManagement.tsx`
- **Key Classes:**
  - `.section-toolbar`: Management title, description, and primary `Upload Available House` button
  - `.houses-quick-metrics`: Summary counters for total houses, available inventory, and for-sale/rent counts
  - `.houses-filters-bar`: Filter pills (`All`, `For Sale`, `For Rent`) and controls (`Status`, Search input)
  - `.houses-grid`: Auto-filling grid of property admin cards
  - `.house-admin-card`: Admin listing card with media tags (`tag-sale`, `tag-rent`, `status-badge`), specs row, price, and actions row
  - `.house-actions-row`: In-card live status selector (`Available`, `Under Offer`, `Sold`, `Rented`) and `View Live` / `Delete` buttons

### 4. `agent-messages.css`
- **Page / State:** `/agent-portal` (Tab: `Messages`) & Property Detail Inquiry Widget
- **Primary Component:** `MessagesManagement.tsx`, `PropertyDetailPage.tsx`
- **Key Classes:**
  - `.messages-stream`: Vertical list of inquiry cards with unread green left-border accents
  - `.inquiry-card`: Client lead container with avatar initials, contact metadata, and inquiry type badge
  - `.direct-outreach-btns`: Direct communication actions (`.btn-whatsapp-direct` and `.btn-call-direct`)
  - `.reply-composer-box`: Inline agent reply drawer with quick snippet chips (`"Inspection confirmed"`, `"Price negotiable"`, etc.)
  - `.sidebar-tab-toggle` & `.inquiry-intent-pills`: Property detail inquiry widget for buyer interest vs rental application

### 5. `agent-upload-modal.css`
- **Component:** `UploadHouseModal.tsx`
- **Key Classes:**
  - `.upload-modal-overlay`: Frosted backdrop with centering grid and vertical scroll management
  - `.upload-modal-content`: Modern modal container with sticky header and footer
  - `.purpose-selector`: Large toggle buttons for `For Sale` vs `For Rent`
  - `.preset-photos-grid`: 4-column curated image picker for Akure architectural styles
  - `.amenities-chips-wrap`: Interactive multi-select chips for estate amenities

### 6. `agent-responsive.css`
- **Breakpoints Covered:**
  - `1100px`: 2-column KPI grid, compact dual panels
  - `900px`: 1-column dual grid, stacked welcome banner
  - `840px`: Dashboard shell collapses into 1-column layout; sidebar becomes a sticky 64px header; animated hamburger toggle button activates slide-down drawer menu (`.dashboard-mobile-menu`)
  - `640px`: Fluid cards, full-width touch buttons, horizontal scrolling filter pills, 2-column mobile KPI cards, 42px touch-friendly inputs
  - `420px`: Extra compact mobile layout with 1-column KPI cards and thumb-friendly outreach buttons
