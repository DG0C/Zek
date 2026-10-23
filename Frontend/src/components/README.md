# ZEK Component Architecture

All React components are categorized by page feature and domain for easy debugging, reusability, and maintenance.

```
src/components/
├── common/             # Reusable UI atoms (Icons, Logo, NavLink, Arrow)
├── layout/             # Master shell layouts (Header, Footer, PropertiesHeader)
├── home/               # Hero, SearchBar, MetricsSection, InsightSection, MapMarker
├── properties/         # Catalog toolbar, listing card, empty state
├── property-detail/    # Photo gallery, specs, amenities, inquiry widget
├── contact/            # Hero, office info cards, agent directory, inquiry form
├── about/              # AboutHero, AboutIntro, AboutNumbers, AboutProcess, AboutTrust, AboutCta
├── auth/               # AuthForm, credential fields, tabs
├── onboarding/         # Onboarding wizard cards, investment preferences
├── dashboard/          # Investor portfolio: Sidebar, Topbar, NAV, Performance, Allocation, Holdings
└── agent-portal/       # Agent portal: Sidebar, Overview, Houses, Messages, Upload Modal
```
