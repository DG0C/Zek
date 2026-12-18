# ZEK Backend API (`backend/`)

Node.js + TypeScript REST API service for the ZEK Real Estate & Housing platform.

## Architecture & Runtime Modes

A single request handler (`handleApiRequest` in `backend/src/app.ts`) powers all three environments:

1. **Standalone Node Server**: `pnpm run backend:build` then `pnpm run backend:start` (defaults to `http://localhost:5000`, configurable via `BACKEND_PORT` or `PORT`).
2. **Vite Dev Server Integration**: `vite.config.ts` mounts `/api/*` directly onto the Vite dev server (`port 8443`) so frontend and backend run on the same origin during local development.
3. **Vercel Serverless Functions**: `api/index.js` + `vercel.json` route `/api/(.*)` traffic to the compiled `backend/dist/app.js` handler on Vercel, with automatic frontend `localStorage` fallback if deployed static-only.

## Access Control & Business Rules

- **Web-App-Only Agent Contact**: Off-platform phone, WhatsApp, and personal email fields are stripped from agent records. Only ZEK corporate reception contacts are served on `GET /api/v1/office-contact`.
- **Owner / Admin-Only Agent Assignment**: Assigning/unassigning agents to properties (`PATCH /api/v1/properties/:id/assign-agent`) and registering new agents (`POST /api/v1/agents`) require an Admin Bearer token (`role: "admin"`).
- **Agent Property Uploads**: Agents can upload and manage listings (`POST /api/v1/properties`), but any client-supplied `agent` field is stripped unless the caller holds an Admin token.

## Key REST Endpoints (`/api/v1`)

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/v1/health` | Public | Health check & runtime storage path |
| `GET` | `/api/v1/bootstrap` | Public | Hydrates frontend state in one call |
| `GET` | `/api/v1/office-contact` | Public | Corporate headquarters & support info |
| `POST` | `/api/v1/auth/admin-login` | Public | Owner/Admin sign-in (`ADMIN-001`, passcode `2026`) |
| `POST` | `/api/v1/auth/agent-login` | Public | Registered agent sign-in (`AKR-101`, PIN `1234`) |
| `POST` | `/api/v1/auth/user-login` | Public | Buyer/renter session sign-in |
| `GET` | `/api/v1/properties` | Public | Filterable properties catalog |
| `POST` | `/api/v1/properties` | Agent / Admin | Create property listing |
| `PATCH` | `/api/v1/properties/:id` | Agent / Admin | Update property fields/status |
| `DELETE` | `/api/v1/properties/:id` | Agent / Admin | Delete property listing |
| `PATCH` | `/api/v1/properties/:id/assign-agent` | **Admin Only** | Assign or unassign agent on property |
| `GET` | `/api/v1/agents` | Public | List registered agents (public-safe fields) |
| `POST` | `/api/v1/agents` | **Admin Only** | Register a new in-app ZEK agent |
| `GET/POST` | `/api/v1/inquiries` | Public | List or create in-app inquiry threads |
| `PATCH` | `/api/v1/inquiries/:id/status` | Agent / Admin | Update inquiry workflow status |
| `POST` | `/api/v1/inquiries/:id/replies` | Public / Agent | Append reply message to thread |
| `DELETE` | `/api/v1/inquiries/:id` | Agent / Admin | Delete inquiry thread |
| `GET/POST` | `/api/v1/tours` | Public | List or book inspection tours |
| `PATCH` | `/api/v1/tours/:id/cancel` | Public | Cancel a tour booking |
| `GET/POST` | `/api/v1/applications` | Public | List or submit lease/purchase applications |
| `GET/PATCH` | `/api/v1/preferences` | Public | Read or update buyer/renter preferences |
| `GET/POST` | `/api/v1/saved-properties` | Public | List or toggle saved property IDs |
| `POST` | `/api/v1/reset` | Public | Reset demo store to initial seed data |
