# Comprehensive Component Catalog

This document is the exhaustive technical directory for all 11 component subfolders located in `src/components/`.

---

## Component Folder Index

- [1. Agent Portal Components (`src/components/agent-portal/`)](#1-agent-portal-components)
- [2. Property Detail Components (`src/components/property-detail/`)](#2-property-detail-components)
- [3. Contact Components (`src/components/contact/`)](#3-contact-components)
- [4. Investor Dashboard Components (`src/components/dashboard/`)](#4-investor-dashboard-components)
- [5. Home Page Components (`src/components/home/`)](#5-home-page-components)
- [6. Properties Catalog Components (`src/components/properties/`)](#6-properties-catalog-components)
- [7. About Page Components (`src/components/about/`)](#7-about-page-components)
- [8. Authentication Components (`src/components/auth/`)](#8-authentication-components)
- [9. Onboarding Components (`src/components/onboarding/`)](#9-onboarding-components)
- [10. Layout Components (`src/components/layout/`)](#10-layout-components)
- [11. Common / Atom Components (`src/components/common/`)](#11-common--atom-components)

---

## 1. Agent Portal Components

**Location**: [src/components/agent-portal/](file:///c:/Users/GOC/Downloads/real/src/components/agent-portal)  
**Styles**: [src/styles/agent-portal/](file:///c:/Users/GOC/Downloads/real/src/styles/agent-portal)

The agent portal components provide certified Akure real estate agents with a private workstation to manage listings, inspect inquiries, and send replies.

| Component | File Link | Purpose & Responsibilities |
| :--- | :--- | :--- |
| `AgentSidebar` | [AgentSidebar.tsx](file:///c:/Users/GOC/Downloads/real/src/components/agent-portal/AgentSidebar.tsx) | Navigation drawer displaying the agent avatar, verified badge, navigation tabs (`overview`, `houses`, `messages`), dynamic unread message count badge, and secure sign-out trigger. |
| `AgentOverview` | [AgentOverview.tsx](file:///c:/Users/GOC/Downloads/real/src/components/agent-portal/AgentOverview.tsx) | Dashboard analytics screen displaying 4 key metrics: Total Listings, Active/Available, Pending Buyer Inquiries, and Total Listing Valuation. Includes quick action shortcuts and recent activity feed. |
| `HousesManagement` | [HousesManagement.tsx](file:///c:/Users/GOC/Downloads/real/src/components/agent-portal/HousesManagement.tsx) | Full inventory control table. Enables agents to filter by status (`All`, `Available`, `Pending`, `Sold`), toggle property status on the fly, delete obsolete listings, or trigger the house upload modal. |
| `UploadHouseModal` | [UploadHouseModal.tsx](file:///c:/Users/GOC/Downloads/real/src/components/agent-portal/UploadHouseModal.tsx) | Form modal for adding new properties. Supports image URL or local photo file upload with real-time preview, title, price (₦), Akure neighborhood selection, bedrooms, bathrooms, square footage, property type, and dynamic amenities tagging. |
| `MessagesManagement` | [MessagesManagement.tsx](file:///c:/Users/GOC/Downloads/real/src/components/agent-portal/MessagesManagement.tsx) | Split-view inquiry messaging hub. Left panel lists buyer inquiries with search and status filters; right panel renders message threads, buyer contact details, requested inspection dates, and an interactive reply composer. |

---

## 2. Property Detail Components

**Location**: [src/components/property-detail/](file:///c:/Users/GOC/Downloads/real/src/components/property-detail)  
**Styles**: [src/styles/properties/property-detail.css](file:///c:/Users/GOC/Downloads/real/src/styles/properties/property-detail.css)

These components power the property inspection view at `/property-detail?id=:id`, decomposed from the previously monolithic `PropertyDetailPage`.

| Component | File Link | Purpose & Responsibilities |
| :--- | :--- | :--- |
| `PropertyGallery` | [PropertyGallery.tsx](file:///c:/Users/GOC/Downloads/real/Frontend/src/components/property-detail/PropertyGallery.tsx) | Interactive showcase gallery featuring high-res imagery, interactive full-screen Lightbox with thumbnail filmstrip and keyboard navigation, floating badges, and share/wishlist ribbon. |
| `PropertySpecs` | [PropertySpecs.tsx](file:///c:/Users/GOC/Downloads/real/Frontend/src/components/property-detail/PropertySpecs.tsx) | Breadcrumb navigation trail, reference ID, category badges, and modern 6-card specification grid (Beds, Baths, Sqft, Type, Year Built, Gated Parking). |
| `PropertyAmenities` | [PropertyAmenities.tsx](file:///c:/Users/GOC/Downloads/real/Frontend/src/components/property-detail/PropertyAmenities.tsx) | Tabbed section controller (Overview, Amenities, Akure Location, Title Verification, Financing Calculator) with 4K virtual tour card, layout specs, and real-time mortgage simulator. |
| `PropertyInquiryWidget` | [PropertyInquiryWidget.tsx](file:///c:/Users/GOC/Downloads/real/Frontend/src/components/property-detail/PropertyInquiryWidget.tsx) | Sticky booking card with pricing and yield tags, physical vs live video tour selector, logged-in user auto-fill, one-click WhatsApp chat pre-fill, and agent call button. |

---

## 3. Contact Components

**Location**: [src/components/contact/](file:///c:/Users/GOC/Downloads/real/src/components/contact)  
**Styles**: [src/styles/contact/contact.css](file:///c:/Users/GOC/Downloads/real/src/styles/contact/contact.css)

Components comprising the `/contact` route, decomposed into clean, modular presentation and form units.

| Component | File Link | Purpose & Responsibilities |
| :--- | :--- | :--- |
| `ContactHero` | [ContactHero.tsx](file:///c:/Users/GOC/Downloads/real/src/components/contact/ContactHero.tsx) | Hero header with title, subtitle, and trust badge for the contact portal. |
| `ContactInfoCards` | [ContactInfoCards.tsx](file:///c:/Users/GOC/Downloads/real/src/components/contact/ContactInfoCards.tsx) | Grid of 4 quick contact cards: Physical office in Alagbaka Akure, Direct phone support, Official email desk, and Business operating hours. |
| `AgentDirectory` | [AgentDirectory.tsx](file:///c:/Users/GOC/Downloads/real/src/components/contact/AgentDirectory.tsx) | Verified Akure real estate agent directory showcasing agent photos, license numbers, active listing counts, phone lines, and direct email buttons. |
| `ContactInquiryForm` | [ContactInquiryForm.tsx](file:///c:/Users/GOC/Downloads/real/src/components/contact/ContactInquiryForm.tsx) | Public inquiry submission form with full client validation, inquiry category selector (Purchase, Rental, Valuation, General), message textarea, and submission feedback. |

---

## 4. Investor Dashboard Components

**Location**: [src/components/dashboard/](file:///c:/Users/GOC/Downloads/real/src/components/dashboard)  
**Styles**: [src/styles/investor-dashboard/dashboard.css](file:///c:/Users/GOC/Downloads/real/src/styles/investor-dashboard/dashboard.css)

Components providing the portfolio overview for registered investors.

| Component | File Link | Purpose & Responsibilities |
| :--- | :--- | :--- |
| `DashboardSidebar` | [DashboardSidebar.tsx](file:///c:/Users/GOC/Downloads/real/src/components/dashboard/DashboardSidebar.tsx) | Left navigation sidebar with links to Portfolio, Analytics, Holdings, and Account Settings. |
| `DashboardTopbar` | [DashboardTopbar.tsx](file:///c:/Users/GOC/Downloads/real/src/components/dashboard/DashboardTopbar.tsx) | Top navigation bar with investor greeting, search input, notifications icon, and logout button. |
| `PortfolioSummary` | [PortfolioSummary.tsx](file:///c:/Users/GOC/Downloads/real/src/components/dashboard/PortfolioSummary.tsx) | Key performance cards displaying total portfolio value, cumulative dividends, and annualized yield. |
| `PerformanceCard` | [PerformanceCard.tsx](file:///c:/Users/GOC/Downloads/real/src/components/dashboard/PerformanceCard.tsx) | Visual chart showing portfolio growth and capital appreciation over 12 months. |
| `AllocationCard` | [AllocationCard.tsx](file:///c:/Users/GOC/Downloads/real/src/components/dashboard/AllocationCard.tsx) | Asset distribution breakdown across residential, commercial, and land investments in Ondo State. |
| `HoldingsCard` | [HoldingsCard.tsx](file:///c:/Users/GOC/Downloads/real/src/components/dashboard/HoldingsCard.tsx) | Tabular view of all active property shares owned by the investor, current yield, and investment status. |

---

## 5. Home Page Components

**Location**: [src/components/home/](file:///c:/Users/GOC/Downloads/real/src/components/home)  
**Styles**: [src/styles/home/home.css](file:///c:/Users/GOC/Downloads/real/src/styles/home/home.css)

Components powering the flagship landing page at `/`.

| Component | File Link | Purpose & Responsibilities |
| :--- | :--- | :--- |
| `Hero` | [Hero.tsx](file:///c:/Users/GOC/Downloads/real/src/components/home/Hero.tsx) | Primary hero banner featuring the dynamic available properties counter badge, headline, platform value propositions, and embedded search bar. |
| `MetricsSection` | [MetricsSection.tsx](file:///c:/Users/GOC/Downloads/real/src/components/home/MetricsSection.tsx) | Statistical proof section displaying verified metrics (Investors served, Assets under management, Customer satisfaction). |
| `SearchBar` | [SearchBar.tsx](file:///c:/Users/GOC/Downloads/real/src/components/home/SearchBar.tsx) | Multi-parameter search filter supporting location, budget range, and property category queries. |
| `SearchControl` | [SearchControl.tsx](file:///c:/Users/GOC/Downloads/real/src/components/home/SearchControl.tsx) | Toggle switch to switch search modes between "Buy Properties" and "Rent Properties". |
| `PropertyCard` | [PropertyCard.tsx](file:///c:/Users/GOC/Downloads/real/src/components/home/PropertyCard.tsx) | Card rendering property image, price, location, bedrooms/bathrooms count, status tag, and click-through link to property details. |
| `MapMarker` | [MapMarker.tsx](file:///c:/Users/GOC/Downloads/real/src/components/home/MapMarker.tsx) | Geographical pin indicator showing property density across key Akure neighborhoods (Alagbaka, Oba Ile, Ijapo). |
| `InsightSection` | [InsightSection.tsx](file:///c:/Users/GOC/Downloads/real/src/components/home/InsightSection.tsx) | Market trends, investment insights, and Akure real estate growth analysis. |

---

## 6. Properties Catalog Components

**Location**: [src/components/properties/](file:///c:/Users/GOC/Downloads/real/src/components/properties)  
**Styles**: [src/styles/properties/properties-catalog.css](file:///c:/Users/GOC/Downloads/real/src/styles/properties/properties-catalog.css)

Components powering the full property search and filter catalog at `/properties`.

| Component | File Link | Purpose & Responsibilities |
| :--- | :--- | :--- |
| `PropertiesHero` | [PropertiesHero.tsx](file:///c:/Users/GOC/Downloads/real/src/components/properties/PropertiesHero.tsx) | Catalog header banner with search input, active category pills, and results summary. |
| `CatalogToolbar` | [CatalogToolbar.tsx](file:///c:/Users/GOC/Downloads/real/src/components/properties/CatalogToolbar.tsx) | Controls for sorting results (Price Low-to-High, Price High-to-Low, Newest) and toggling layout (Grid vs List). |
| `ListingCard` | [ListingCard.tsx](file:///c:/Users/GOC/Downloads/real/src/components/properties/ListingCard.tsx) | Catalog card component with hover zoom effects, price badge, location subtitle, and spec summary. |
| `CatalogEmpty` | [CatalogEmpty.tsx](file:///c:/Users/GOC/Downloads/real/src/components/properties/CatalogEmpty.tsx) | Friendly empty state displayed when search queries return 0 results, including a one-click "Reset Filters" action. |

---

## 7. About Page Components

**Location**: [src/components/about/](file:///c:/Users/GOC/Downloads/real/src/components/about)  
**Styles**: [src/styles/about/about.css](file:///c:/Users/GOC/Downloads/real/src/styles/about/about.css)

Presentation components for the company story and mission at `/about`.

| Component | File Link | Purpose & Responsibilities |
| :--- | :--- | :--- |
| `AboutHero` | [AboutHero.tsx](file:///c:/Users/GOC/Downloads/real/src/components/about/AboutHero.tsx) | Brand mission header introducing the "Housing for Everyone" vision in Akure. |
| `AboutIntro` | [AboutIntro.tsx](file:///c:/Users/GOC/Downloads/real/src/components/about/AboutIntro.tsx) | Executive summary of ZEK's founding principles, transparency values, and community impact. |
| `AboutNumbers` | [AboutNumbers.tsx](file:///c:/Users/GOC/Downloads/real/src/components/about/AboutNumbers.tsx) | Milestone indicators (Years of service, verified transactions, properties delivered). |
| `AboutProcess` | [AboutProcess.tsx](file:///c:/Users/GOC/Downloads/real/src/components/about/AboutProcess.tsx) | 4-step acquisition guide: Search, Inspection, Legal Verification, and Key Handover. |
| `AboutTrust` | [AboutTrust.tsx](file:///c:/Users/GOC/Downloads/real/src/components/about/AboutTrust.tsx) | Legal assurances, Governor's Consent verification, and C-of-O title authenticity guarantees. |
| `AboutCta` | [AboutCta.tsx](file:///c:/Users/GOC/Downloads/real/src/components/about/AboutCta.tsx) | Bottom call to action banner driving visitors to explore available listings or speak with an agent. |

---

## 8. Authentication Components

**Location**: [src/components/auth/](file:///c:/Users/GOC/Downloads/real/src/components/auth)  
**Styles**: [src/styles/auth/auth.css](file:///c:/Users/GOC/Downloads/real/src/styles/auth/auth.css)

Components for investor sign-in and sign-up flows at `/auth`.

| Component | File Link | Purpose & Responsibilities |
| :--- | :--- | :--- |
| `AuthForm` | [AuthForm.tsx](file:///c:/Users/GOC/Downloads/real/src/components/auth/AuthForm.tsx) | Tabbed authentication form supporting Sign In and Sign Up with email, password, name fields, and form validation. |
| `AuthVisual` | [AuthVisual.tsx](file:///c:/Users/GOC/Downloads/real/src/components/auth/AuthVisual.tsx) | Brand visual panel showcasing platform trust badges, investor testimonials, and security highlights. |
| `AuthSuccess` | [AuthSuccess.tsx](file:///c:/Users/GOC/Downloads/real/src/components/auth/AuthSuccess.tsx) | Success confirmation dialog with automatic redirect to investor onboarding or dashboard. |

---

## 9. Onboarding Components

**Location**: [src/components/onboarding/](file:///c:/Users/GOC/Downloads/real/src/components/onboarding)  
**Styles**: [src/styles/auth/onboarding.css](file:///c:/Users/GOC/Downloads/real/src/styles/auth/onboarding.css)

Multi-step onboarding flow for newly registered investors at `/onboarding`.

| Component | File Link | Purpose & Responsibilities |
| :--- | :--- | :--- |
| `OnboardingHeader` | [OnboardingHeader.tsx](file:///c:/Users/GOC/Downloads/real/src/components/onboarding/OnboardingHeader.tsx) | Step header and descriptive subheading. |
| `OnboardingProgress` | [OnboardingProgress.tsx](file:///c:/Users/GOC/Downloads/real/src/components/onboarding/OnboardingProgress.tsx) | Step tracker bar showing progress through Step 1 (Profile), Step 2 (Goals), and Step 3 (Ready). |
| `ProfileStep` | [ProfileStep.tsx](file:///c:/Users/GOC/Downloads/real/src/components/onboarding/ProfileStep.tsx) | Step 1 form: Investor identity, phone number, and location preference. |
| `GoalsStep` | [GoalsStep.tsx](file:///c:/Users/GOC/Downloads/real/src/components/onboarding/GoalsStep.tsx) | Step 2 form: Investment budget, expected ROI horizon, and property type preference. |
| `ReadyStep` | [ReadyStep.tsx](file:///c:/Users/GOC/Downloads/real/src/components/onboarding/ReadyStep.tsx) | Step 3 completion screen summarizing choices with direct link to investor portfolio. |

---

## 10. Layout Components

**Location**: [src/components/layout/](file:///c:/Users/GOC/Downloads/real/src/components/layout)  
**Styles**: [src/styles/common/navigation.css](file:///c:/Users/GOC/Downloads/real/src/styles/common/navigation.css)

Platform-wide layout scaffolding.

| Component | File Link | Purpose & Responsibilities |
| :--- | :--- | :--- |
| `Header` | [Header.tsx](file:///c:/Users/GOC/Downloads/real/src/components/layout/Header.tsx) | Main top navigation bar. Includes the ZEK logo, navigation links (Home, Properties, About, Contact), and "Sign In" CTA. |
| `Footer` | [Footer.tsx](file:///c:/Users/GOC/Downloads/real/src/components/layout/Footer.tsx) | Global footer. Features centered, elegant brand attribution: `© 2025 ZEK • Akure Housing for Everyone`, quick links, and contact information. |
| `PropertiesHeader` | [PropertiesHeader.tsx](file:///c:/Users/GOC/Downloads/real/src/components/layout/PropertiesHeader.tsx) | Specialized header variation optimized for the properties catalog screen with condensed layout. |

---

## 11. Common / Atom Components

**Location**: [src/components/common/](file:///c:/Users/GOC/Downloads/real/src/components/common)  
**Styles**: [src/styles/common/base.css](file:///c:/Users/GOC/Downloads/real/src/styles/common/base.css)

Foundational design primitives used across all pages.

| Component | File Link | Purpose & Responsibilities |
| :--- | :--- | :--- |
| `Button` | [Button.tsx](file:///c:/Users/GOC/Downloads/real/src/components/common/Button.tsx) | Standard button with support for `primary`, `secondary`, `outline`, and `ghost` variants with loading states. |
| `Logo` | [Logo.tsx](file:///c:/Users/GOC/Downloads/real/src/components/common/Logo.tsx) | Vector brand icon and styled typographic mark for ZEK Real Estate. |
| `NavLink` | [NavLink.tsx](file:///c:/Users/GOC/Downloads/real/src/components/common/NavLink.tsx) | Client-routed navigation anchor that reads `currentRoute` and applies active pill indicators. |
| `Arrow` | [Arrow.tsx](file:///c:/Users/GOC/Downloads/real/src/components/common/Arrow.tsx) | Directional arrow micro-icon used in CTA links and buttons. |
| `Icons` | [Icons.tsx](file:///c:/Users/GOC/Downloads/real/src/components/common/Icons.tsx) | Scalable inline SVG icon suite including `BedIcon`, `BathIcon`, `AreaIcon`, `SearchIcon`, `HeartIcon`, `ShareIcon`, `PhoneIcon`, `MailIcon`, `PinIcon`, and `FilterIcon`. |
