# ZEK Investor Dashboard Styles

Styles for the client and investor portfolio management portal, backing [`src/pages/InvestorDashboard.tsx`](file:///c:/Users/GOC/Downloads/real/src/pages/InvestorDashboard.tsx).

## File Catalog

- `dashboard.css`: Core layout and components for user investors:
  - `.investor-dashboard`: Two-column grid layout (225px sidebar + responsive content area)
  - `.dashboard-sidebar`: Sticky dark emerald navigation bar with brand logo and link items
  - `.dashboard-topbar`: User greeting, date display, notification bell, and user avatar initials
  - `.portfolio-summary`: Net asset value (NAV) metric ribbon with investment metrics
  - `.dashboard-grid`: Two-column card container for performance graphs and asset allocations
  - `.performance-card`: Yield charts and historical growth statistics
  - `.allocation-card`: Akure property type breakdown with custom circular SVG ring diagram
  - `.holdings-card`: Property holdings table with thumbnails, purchase values, and rental cash flows

## Associated Components
- [`src/pages/InvestorDashboard.tsx`](file:///c:/Users/GOC/Downloads/real/src/pages/InvestorDashboard.tsx)
- [`src/components/dashboard/DashboardSidebar.tsx`](file:///c:/Users/GOC/Downloads/real/src/components/dashboard/DashboardSidebar.tsx)
- [`src/components/dashboard/DashboardTopbar.tsx`](file:///c:/Users/GOC/Downloads/real/src/components/dashboard/DashboardTopbar.tsx)
- [`src/components/dashboard/PerformanceCard.tsx`](file:///c:/Users/GOC/Downloads/real/src/components/dashboard/PerformanceCard.tsx)
- [`src/components/dashboard/AllocationCard.tsx`](file:///c:/Users/GOC/Downloads/real/src/components/dashboard/AllocationCard.tsx)
- [`src/components/dashboard/HoldingsCard.tsx`](file:///c:/Users/GOC/Downloads/real/src/components/dashboard/HoldingsCard.tsx)
