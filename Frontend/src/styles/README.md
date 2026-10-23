# ZEK Housing - Modular Stylesheet Architecture

All CSS stylesheets are structured into dedicated, page-oriented directories for maintainability, encapsulation, and clear debugging.

```
src/styles/
├── common/                  # Global foundations & shared components
│   ├── base.css             # Typography, reset, root variables
│   ├── navigation.css       # Header, brand logo, public nav, footer
│   ├── responsive.css       # Global responsive breakpoints (<800px, <500px)
│   └── README.md
│
├── home/                    # Landing page styles (/)
│   ├── home.css             # Hero, search widget, metrics, featured listings
│   └── README.md
│
├── properties/              # Property catalog & details (/properties, /property/:id)
│   ├── properties-catalog.css # Listing filters, property grid, card ribbons
│   ├── property-detail.css    # Hero gallery, specs, amenities, inspection scheduler
│   └── README.md
│
├── about/                   # Corporate story & credentials (/about)
│   ├── about.css            # Narrative hero, milestone counters, trust metrics
│   └── README.md
│
├── contact/                 # Client advisory & office directory (/contact)
│   ├── contact.css          # Inquiries form, office cards, regional coverage
│   └── README.md
│
├── auth/                    # Authentication & investor onboarding (/auth, /onboarding)
│   ├── auth.css             # Sign in / sign up split view, credential fields
│   ├── onboarding.css       # Multi-step investor onboarding wizard
│   └── README.md
│
├── investor-dashboard/      # Investor portfolio portal (/dashboard)
│   ├── dashboard.css        # Portfolio NAV, asset allocation ring, holdings table
│   └── README.md
│
└── agent-portal/            # Authorized Agent Portal & Management (/agent-portal)
    ├── agent-auth.css       # Agent ID & PIN security gate, demo agent pills
    ├── agent-overview.css   # Welcome banner, KPI metric cards, dual overview panels
    ├── agent-houses.css     # Houses inventory, filters, admin cards, status selector
    ├── agent-messages.css   # Inquiries stream, direct WhatsApp/call actions, reply composer
    ├── agent-upload-modal.css # Upload house modal, preset photos, amenities selector
    ├── agent-responsive.css # Dedicated agent responsive design & mobile drawer
    └── README.md
```

## Primary Import Flow

[`src/index.css`](file:///c:/Users/GOC/Downloads/real/src/index.css) imports Tailwind CSS followed by these modular stylesheets in dependency order:

1. **Common Foundation** (`common/base.css`, `common/navigation.css`)
2. **Page Stylesheets** (`home/`, `properties/`, `about/`, `contact/`, `auth/`, `investor-dashboard/`)
3. **Agent Portal Modules** (`agent-portal/agent-auth.css`, `agent-overview.css`, `agent-houses.css`, `agent-messages.css`, `agent-upload-modal.css`, `agent-responsive.css`)
4. **Global Responsive Overrides** (`common/responsive.css`)
