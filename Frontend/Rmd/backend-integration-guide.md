# Backend Integration Guide

This guide provides the complete blueprint for transitioning the ZEK frontend from its current client-side state model to a production backend API (e.g., Node.js/Express, Python/Django/FastAPI, PHP/Laravel, Go, or Java/Spring Boot).

---

## 1. Current Architecture vs. Production Architecture

### Current Architecture (Frontend-Only Prototype)
- **Data Source**: Initial static fixtures in [src/data/](file:///c:/Users/GOC/Downloads/real/src/data).
- **State Store**: In-memory React Context in [PropertyContext.tsx](file:///c:/Users/GOC/Downloads/real/src/context/PropertyContext.tsx).
- **Persistence**: Browser `localStorage` under the key `zek_properties_v2`.
- **Authentication**: Client-side PIN verification matching against [agents.ts](file:///c:/Users/GOC/Downloads/real/src/data/agents.ts).

### Production Architecture (Full-Stack Setup)
- **Data Source**: Relational Database (PostgreSQL / MySQL) or Document Store (MongoDB).
- **API Protocol**: Standard JSON REST API (or GraphQL) over HTTPS.
- **Authentication**: JWT (JSON Web Tokens) or HTTP-only Secure Cookies.
- **Media Storage**: Cloud object storage (AWS S3, Cloudinary, or Google Cloud Storage) for property images.

---

## 2. Recommended REST API Endpoints Specification

All endpoints should follow standard REST conventions with a `/api/v1` prefix.

### 2.1 Agent Authentication

#### `POST /api/v1/auth/agent-login`
Verifies agent credentials and issues an authentication session token.

- **Request Body**:
  ```json
  {
    "agentId": "AKR-101",
    "pin": "1234"
  }
  ```
- **Response `200 OK`**:
  ```json
  {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "agent": {
      "id": "AKR-101",
      "name": "Oluwaseun Adeleke",
      "email": "o.adeleke@zekrealestate.ng",
      "phone": "+234 803 123 4567",
      "specialization": "Alagbaka & Ijapo Prime Residential",
      "avatarUrl": "https://images.unsplash.com/photo-1560250097-0b93528c311a"
    }
  }
  ```
- **Response `401 Unauthorized`**:
  ```json
  { "error": "Invalid Agent ID or PIN" }
  ```

---

### 2.2 Properties Management

#### `GET /api/v1/properties`
Fetches a paginated, filterable list of real estate properties.

- **Query Parameters**:
  - `status`: `Available` | `Pending` | `Sold`
  - `category`: `Duplex` | `Bungalow` | `Penthouse` | `Luxury Villa` | `Land` | `Commercial`
  - `search`: Keyword string (matches title or neighborhood)
  - `page`: Page index (default: `1`)
  - `limit`: Items per page (default: `12`)
- **Response `200 OK`**:
  ```json
  {
    "data": [
      {
        "id": "1",
        "title": "Contemporary 5-Bedroom Detached Duplex",
        "price": 145000000,
        "formattedPrice": "₦145,000,000",
        "location": "Alagbaka GRA, Akure",
        "neighborhood": "Alagbaka",
        "category": "Duplex",
        "bedrooms": 5,
        "bathrooms": 6,
        "areaSqFt": 4800,
        "imageUrl": "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
        "status": "Available",
        "description": "Exquisite luxury living in the heart of Alagbaka GRA...",
        "amenities": ["24/7 Security", "Solar System", "Swimming Pool"],
        "createdAt": "2025-01-15T10:00:00Z"
      }
    ],
    "pagination": {
      "total": 48,
      "page": 1,
      "limit": 12,
      "totalPages": 4
    }
  }
  ```

#### `POST /api/v1/properties`
Uploads a new property listing (Requires Agent Bearer Token).

- **Headers**: `Authorization: Bearer <token>`
- **Request Body**:
  ```json
  {
    "title": "Modern 4-Bedroom Semi-Detached Terrace",
    "price": 85000000,
    "location": "Ijapo Estate, Akure",
    "neighborhood": "Ijapo",
    "category": "Duplex",
    "bedrooms": 4,
    "bathrooms": 5,
    "areaSqFt": 3400,
    "imageUrl": "https://images.unsplash.com/...",
    "status": "Available",
    "description": "Brand new luxury duplex with contemporary finishes.",
    "amenities": ["Borehole Water", "Solar Inverter", "CCTV"]
  }
  ```
- **Response `201 Created`**: Returns newly created `Property` object with generated database `id`.

#### `PATCH /api/v1/properties/:id`
Updates property status or listing details (e.g., mark as `Sold` or `Pending`).

- **Request Body**:
  ```json
  {
    "status": "Sold"
  }
  ```
- **Response `200 OK`**: Returns updated `Property` object.

#### `DELETE /api/v1/properties/:id`
Deletes a property listing (Requires Agent Bearer Token).

- **Response `204 No Content`**

---

### 2.3 Buyer & Renter Inquiries

#### `POST /api/v1/inquiries`
Submitted by public visitors from the property detail or contact page.

- **Request Body**:
  ```json
  {
    "propertyId": "1",
    "propertyTitle": "Contemporary 5-Bedroom Detached Duplex",
    "clientName": "Dr. Adebayo Johnson",
    "clientEmail": "adebayo.johnson@example.com",
    "clientPhone": "+234 803 555 1234",
    "inquiryType": "Inspection",
    "inspectionDate": "2025-11-05",
    "message": "I would like to schedule a physical walkthrough this Saturday."
  }
  ```
- **Response `201 Created`**:
  ```json
  {
    "id": "inq-9821",
    "status": "New",
    "createdAt": "2025-10-22T19:30:00Z"
  }
  ```

#### `GET /api/v1/inquiries`
Retrieves all customer inquiries for the logged-in agent (Requires Agent Bearer Token).

- **Response `200 OK`**: Array of `InquiryMessage` objects including nested `replies` threads.

#### `POST /api/v1/inquiries/:id/replies`
Agent sends a reply to a buyer's inquiry.

- **Request Body**:
  ```json
  {
    "message": "Hello Dr. Adebayo, Saturday at 11:00 AM is confirmed. Our agent will meet you at the gate."
  }
  ```
- **Response `201 Created`**:
  ```json
  {
    "id": "rep-402",
    "inquiryId": "inq-9821",
    "agentName": "Oluwaseun Adeleke",
    "message": "Hello Dr. Adebayo, Saturday at 11:00 AM is confirmed...",
    "createdAt": "2025-10-22T20:15:00Z"
  }
  ```

---

## 3. Database Schema Blueprint (PostgreSQL / SQL)

```sql
-- Agents Table
CREATE TABLE agents (
    id VARCHAR(50) PRIMARY KEY, -- e.g. 'AKR-101'
    name VARCHAR(255) NOT NULL,
    pin_hash VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(50) NOT NULL,
    avatar_url TEXT,
    specialization VARCHAR(255),
    verified BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Properties Table
CREATE TABLE properties (
    id BIGSERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    price NUMERIC(15, 2) NOT NULL,
    location VARCHAR(255) NOT NULL,
    neighborhood VARCHAR(100) NOT NULL,
    category VARCHAR(50) NOT NULL,
    bedrooms INTEGER NOT NULL,
    bathrooms INTEGER NOT NULL,
    area_sq_ft INTEGER NOT NULL,
    image_url TEXT NOT NULL,
    status VARCHAR(50) DEFAULT 'Available', -- 'Available', 'Pending', 'Sold'
    description TEXT,
    amenities TEXT[], -- Array of amenity strings
    agent_id VARCHAR(50) REFERENCES agents(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Inquiries Table
CREATE TABLE inquiries (
    id BIGSERIAL PRIMARY KEY,
    property_id BIGINT REFERENCES properties(id) ON DELETE SET NULL,
    client_name VARCHAR(255) NOT NULL,
    client_email VARCHAR(255) NOT NULL,
    client_phone VARCHAR(50) NOT NULL,
    inquiry_type VARCHAR(50) NOT NULL,
    inspection_date DATE,
    message TEXT NOT NULL,
    status VARCHAR(50) DEFAULT 'New', -- 'New', 'In Review', 'Replied', 'Closed'
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Inquiry Replies Table
CREATE TABLE inquiry_replies (
    id BIGSERIAL PRIMARY KEY,
    inquiry_id BIGINT NOT NULL REFERENCES inquiries(id) ON DELETE CASCADE,
    agent_id VARCHAR(50) REFERENCES agents(id),
    message TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
```

---

## 4. Step-by-Step Frontend Migration

To switch `PropertyContext.tsx` from `localStorage` to real HTTP requests:

### Step 1: Create API Client Helper (`src/services/api.ts`)
```typescript
const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1';

export async function apiFetch<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const token = localStorage.getItem('zek_agent_token');
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const response = await fetch(`${BASE_URL}${endpoint}`, { ...options, headers });
  if (!response.ok) {
    const errorBody = await response.json().catch(() => ({}));
    throw new Error(errorBody.message || `API error: ${response.status}`);
  }
  return response.json();
}
```

### Step 2: Update `PropertyContext.tsx`
Replace the local state initializers with `useEffect` data fetching and async handlers:

```typescript
// Example async handler in PropertyContext.tsx
const addProperty = async (newProp: Omit<Property, 'id' | 'createdAt'>) => {
  try {
    const savedProperty = await apiFetch<Property>('/properties', {
      method: 'POST',
      body: JSON.stringify(newProp),
    });
    setProperties(prev => [savedProperty, ...prev]);
  } catch (err) {
    console.error('Failed to save property to backend:', err);
    throw err;
  }
};
```
