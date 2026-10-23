# Styles & Design System Guide

This document explains the styling architecture, page-oriented CSS organization, design tokens, and responsive breakpoint rules across the ZEK frontend.

---

## 1. Modular CSS Architecture

To maintain high visual fidelity, performance, and clear debugging boundaries, all styles are organized into page-oriented folders within `src/styles/`.

```
src/styles/
├── about/
│   └── about.css                   # Story, mission, numbers, and process styles
├── agent-portal/
│   ├── agent-auth.css              # Agent ID & PIN login gateway styling
│   ├── agent-houses.css            # Inventory table, status tags, and action buttons
│   ├── agent-messages.css          # Inquiries inbox, chat threads, and reply composer
│   ├── agent-overview.css          # Analytics grid, stat cards, and activity feed
│   ├── agent-responsive.css        # Breakpoints (1100px, 900px, 840px, 640px, 420px)
│   └── agent-upload-modal.css      # Upload modal, drag-and-drop preview, and form fields
├── auth/
│   ├── auth.css                    # Investor sign-in / sign-up split panel styling
│   └── onboarding.css              # Onboarding progress bar and multi-step wizard
├── common/
│   ├── base.css                    # CSS resets, root variables, and body defaults
│   ├── navigation.css              # Top header, mobile drawer, and footer styles
│   └── responsive.css              # Platform-wide global media queries
├── contact/
│   └── contact.css                 # Hero, 4 info cards, agent directory, and form styling
├── home/
│   └── home.css                    # Hero section, stats, search bar, and property cards
├── investor-dashboard/
│   └── dashboard.css               # Portfolio metrics, chart containers, and tables
└── properties/
    ├── properties-catalog.css      # Catalog toolbar, grid layouts, and empty state
    └── property-detail.css         # Gallery carousel, specs strip, and booking widget
```

Each page imports only its own dedicated stylesheet at the top of the file, avoiding cross-page style leaks and ensuring instant hot-reloading in Vite.

---

## 2. Design Tokens & Color Palette

The platform uses a curated visual theme inspired by modern architectural aesthetics and Akure's natural tropical landscape.

### 2.1 Core Palette

```
  ┌─────────────┐   ┌─────────────┐   ┌─────────────┐   ┌─────────────┐
  │ Primary     │   │ Accent Mint │   │ Dark Slate  │   │ Slate Gray  │
  │ #1B4332     │   │ #D8F3DC     │   │ #0F172A     │   │ #475569     │
  │ Forest Deep │   │ Soft Badge  │   │ Body Text   │   │ Subtitles   │
  └─────────────┘   └─────────────┘   └─────────────┘   └─────────────┘

  ┌─────────────┐   ┌─────────────┐   ┌─────────────┐   ┌─────────────┐
  │ Emerald CTA │   │ Surface     │   │ Border Line │   │ Warning     │
  │ #2D6A4F     │   │ #F8FAFC     │   │ #E2E8F0     │   │ #D97706     │
  │ Primary Btn │   │ Page Canvas │   │ Dividers    │   │ Pending Tag │
  └─────────────┘   └─────────────┘   └─────────────┘   └─────────────┘
```

| Token Name | Hex Code | Primary Usage |
| :--- | :--- | :--- |
| **Forest Deep** | `#1B4332` | Primary brand headers, hero gradients, active agent indicators |
| **Emerald Action** | `#2D6A4F` | Primary action buttons, interactive focus rings, verified checks |
| **Mint Soft** | `#D8F3DC` | Badge backgrounds, "Available" status pill, light highlights |
| **Dark Slate** | `#0F172A` | Main page headings (`h1`, `h2`), card titles, critical text |
| **Slate Gray** | `#475569` | Subheadings, descriptive copy, property specifications |
| **Muted Slate** | `#94A3B8` | Placeholder text, timestamp captions, subtle borders |
| **Light Canvas** | `#F8FAFC` | Page body background, card hover backgrounds |
| **Surface White**| `#FFFFFF` | Card containers, modal surfaces, inputs, navigation header |
| **Border Neutral**| `#E2E8F0` | Dividers, card boundaries, table grid lines |
| **Pending Amber**| `#D97706` | "Pending Inspection" tags, action warnings |
| **Sold Crimson** | `#DC2626` | "Sold / Unavailable" tags, delete buttons |

---

## 3. Typography & Micro-Interactions

- **Primary Font**: `DM Sans`, system-ui, -apple-system, sans-serif.
- **Display / Heading Font**: `Outfit`, `DM Sans`, sans-serif for high-impact numbers and headings.
- **Font Sizes**:
  - `h1`: 36px - 44px (Hero headlines)
  - `h2`: 24px - 32px (Section headings, dashboard titles)
  - `h3`: 18px - 22px (Card titles, modal headings)
  - `body`: 14px - 16px (Paragraph text, specifications)
  - `caption`: 11px - 13px (Badges, timestamps, small tags)
- **Transitions**: Smooth hardware-accelerated transitions:
  ```css
  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
  ```

---

## 4. Responsive Breakpoint Matrix

The application provides adaptive, mobile-first responsiveness across 5 distinct screen size tiers:

| Breakpoint Tier | Width Range | Layout Adaptation Behaviors |
| :--- | :--- | :--- |
| **Desktop** | `> 1100px` | Full multi-column layout. Sidebar visible (260px fixed width). 3-column or 4-column property grids. Split-view 2-panel messaging center. |
| **Small Desktop / Laptop** | `900px - 1100px` | 3-column property grid switches to 2-column. Sidebar reduces slightly to 220px. Stats cards adjust to 2x2 grid. |
| **Tablet** | `641px - 899px` | Navigation menu converts to mobile toggle. Sidebars stack or become collapsible drawers. Messaging center provides full-width tab switching between list and detail. |
| **Mobile** | `421px - 640px` | Single-column linear layout. Property cards span 100% width. Modal forms fill 95% of viewport width. Full touch-target padding (minimum 44px). |
| **Small Mobile** | `<= 420px` | Hero headline sizes scale down smoothly. Compact badges. Horizontal scroll containers for category pills and photo thumbnail strips. |

### Responsive Implementation Example in Agent Portal
The stylesheet [agent-responsive.css](file:///c:/Users/GOC/Downloads/real/src/styles/agent-portal/agent-responsive.css) encapsulates targeted overrides:
```css
/* Tablet and Mobile Sidebar Collapse */
@media (max-width: 840px) {
  .agent-portal-layout {
    flex-direction: column;
  }
  .agent-sidebar {
    width: 100%;
    position: static;
    border-right: none;
    border-bottom: 1px solid #e2e8f0;
  }
}

/* Mobile Messaging Stack */
@media (max-width: 640px) {
  .agent-messages-container {
    grid-template-columns: 1fr;
  }
  .agent-messages-thread-panel {
    display: none; /* Displayed as full screen when message is active */
  }
}
```

---

## 5. Tailwind CSS v4 & Global Base Integration

The application leverages Tailwind CSS v4 configured via the official `@tailwindcss/vite` plugin in [vite.config.ts](file:///c:/Users/GOC/Downloads/real/vite.config.ts).

The global entrypoint [src/index.css](file:///c:/Users/GOC/Downloads/real/src/index.css) loads Tailwind:
```css
@import "tailwindcss";

@layer base {
  html, body {
    margin: 0;
    padding: 0;
    font-family: 'DM Sans', system-ui, sans-serif;
    background-color: #f8fafc;
    color: #0f172a;
    -webkit-font-smoothing: antialiased;
  }

  * {
    box-sizing: border-box;
  }
}
```

### Best Practices:
1. **Utility vs Component CSS**: Use Tailwind utility classes for quick inline spacing, flex alignment, and standard layouts.
2. **Complex Component Styling**: Use dedicated stylesheets in `src/styles/` for intricate animations, multi-state forms, and modal overlays.
3. **Typography**: Global font variables and resets remain centralized in `src/index.css` and `src/styles/common/base.css`.
