# ZEK Common & Shared Styles

Global resets, foundational design tokens, site-wide navigation, and master responsive rules.

## File Catalog

### 1. `base.css`
- Global root CSS custom properties (`:root`)
- Typography imports and default font family (`"DM Sans", sans-serif`)
- Box model resets (`* { box-sizing: border-box; }`)
- Main container layout (`.site-card` centered with maximum boundary `1980px`)

### 2. `navigation.css`
- Primary header (`.site-header`) with sticky positioning and backdrop blur
- Brand logo mark (`.logo`, `.logo-mark-img`, `.logo-mark`)
- Nav links with active bottom border accents (`.site-header nav a.active`)
- Site actions cluster (`.header-actions`, `.login`, `.join-button`)
- Shared footer styles (`.site-footer`, copyright, social links)

### 3. `responsive.css`
- Master responsive breakpoints for the public site:
  - `@media (max-width: 800px)`: Collapses public headers into mobile hamburger menus (`.menu-toggle` and `.mobile-menu`)
  - `@media (max-width: 500px)`: Single-column adaptations for cards, search widgets, and footer
