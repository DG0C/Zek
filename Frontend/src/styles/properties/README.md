# ZEK Properties & Listings Styles

Styles for the property catalog and individual property details, backing [`src/pages/PropertiesPage.tsx`](file:///c:/Users/GOC/Downloads/real/src/pages/PropertiesPage.tsx) and [`src/pages/PropertyDetailPage.tsx`](file:///c:/Users/GOC/Downloads/real/src/pages/PropertyDetailPage.tsx).

## File Catalog

### 1. `properties-catalog.css`
- **Page:** `/properties`
- **Key Classes:**
  - `.properties-header`: Fixed secondary header with catalog navigation and saved count
  - `.properties-title-row`: Catalog heading with active available property counters
  - `.filters-bar`: Filter chips by property type (All, Villas, Apartments, Commercial) and price range
  - `.listing-grid`: Auto-responsive grid rendering property cards
  - `.property-card`: High-definition property card with image carousel, badge ribbons, and amenities summary

### 2. `property-detail.css`
- **Page:** `/property/:id`
- **Key Classes:**
  - `.property-hero-gallery`: Architectural photo gallery with main showcase and thumbnail strip
  - `.property-headline`: Title, location pin, price tag, and verification badges
  - `.property-specs-grid`: Bedrooms, bathrooms, square footage, parking spaces, and year built
  - `.property-amenities`: Grid of feature tags (Solar inverter, borehole, 24/7 security, etc.)
  - `.property-sidebar`: Contact card, inspection scheduling form, mortgage/ROI calculator, and agent direct connect widget

## Associated Components
- [`src/pages/PropertiesPage.tsx`](file:///c:/Users/GOC/Downloads/real/src/pages/PropertiesPage.tsx)
- [`src/pages/PropertyDetailPage.tsx`](file:///c:/Users/GOC/Downloads/real/src/pages/PropertyDetailPage.tsx)
- [`src/components/properties/ListingCard.tsx`](file:///c:/Users/GOC/Downloads/real/src/components/properties/ListingCard.tsx)
- [`src/components/properties/PropertiesHeader.tsx`](file:///c:/Users/GOC/Downloads/real/src/components/properties/PropertiesHeader.tsx)
