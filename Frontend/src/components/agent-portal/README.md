# ZEK Agent Portal Components

This folder contains components dedicated specifically to the **Agent Portal & Property Management System**, backing [`src/pages/AgentPortalPage.tsx`](file:///c:/Users/GOC/Downloads/real/src/pages/AgentPortalPage.tsx).

## Components Breakdown

- [`AgentSidebar.tsx`](./AgentSidebar.tsx): Sticky desktop sidebar and mobile navigation drawer (`Overview`, `Houses & Upload`, `Messages & Leads`, `Analytics`, `Sign Out`).
- [`AgentOverview.tsx`](./AgentOverview.tsx): Hero welcome banner, 4 KPI cards (Available Houses, Inquiries, Inspections, Yield), and dual recent leads/properties panels.
- [`HousesManagement.tsx`](./HousesManagement.tsx): Full inventory management screen with purpose and status filtering, search bar, admin cards, and inline status updates.
- [`MessagesManagement.tsx`](./MessagesManagement.tsx): Client leads stream, unread notifications badge, one-tap WhatsApp/calling actions, and inline reply composer.
- [`UploadHouseModal.tsx`](./UploadHouseModal.tsx): House publishing modal with purpose toggle, preset architectural photo picker, specs, amenities chips, and instant catalog publishing.

## Matching Stylesheet
Styled by [`src/styles/agent-portal/`](file:///c:/Users/GOC/Downloads/real/src/styles/agent-portal/).
