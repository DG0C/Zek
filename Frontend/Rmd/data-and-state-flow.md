# State Management & Data Flow Guide

This document describes how state is managed, cached, and dispatched throughout the ZEK platform, detailing `PropertyContext`, TypeScript type contracts, and local seed datasets.

---

## 1. Global State Management (`PropertyContext.tsx`)

The central reactive engine for the application is defined in [PropertyContext.tsx](file:///c:/Users/GOC/Downloads/real/src/context/PropertyContext.tsx). It handles all real-time property operations, buyer inquiries, threaded agent replies, and synchronization with browser local storage.

### 1.1 Context Type Contract
```typescript
interface PropertyContextType {
  // Properties state & actions
  properties: Property[];
  addProperty: (property: Omit<Property, 'id' | 'createdAt'>) => void;
  updatePropertyStatus: (id: string, status: Property['status']) => void;
  deleteProperty: (id: string) => void;

  // Inquiries / Messages state & actions
  messages: InquiryMessage[];
  agentMessages: InquiryMessage[];
  addInquiry: (inquiry: Omit<InquiryMessage, 'id' | 'createdAt' | 'status' | 'replies'>) => void;
  replyToInquiry: (inquiryId: string, replyText: string, agentName: string) => void;
  unreadCount: number;
}
```

### 1.2 State Initialization & Persistence
When the application mounts, `PropertyProvider` executes the following initialization sequence:

```
                  ┌────────────────────────────────────────┐
                  │          App Mounts in Browser         │
                  └───────────────────┬────────────────────┘
                                      │
                                      ▼
                  ┌────────────────────────────────────────┐
                  │ Check localStorage: 'zek_properties_v2'│
                  └───────────────────┬────────────────────┘
                                      │
                         ┌────────────┴────────────┐
                         │ Has valid cached data?  │
                         ├────────────┬────────────┤
                       No│            │Yes
                         ▼            ▼
       ┌───────────────────────────┐ ┌───────────────────────────┐
       │ Load Initial Mock Data    │ │ Parse JSON & Populate     │
       │ from 'src/data/properties'│ │ React 'properties' state  │
       └─────────────┬─────────────┘ └─────────────┬─────────────┘
                     │                             │
                     └──────────────┬──────────────┘
                                    ▼
       ┌─────────────────────────────────────────────────────────┐
       │ Any subsequent mutation (add, edit status, delete)      │
       │ automatically writes back to 'zek_properties_v2'        │
       └─────────────────────────────────────────────────────────┘
```

### 1.3 Reactive Available Properties Counter
A key feature of the platform is that the homepage hero badge dynamically calculates the exact number of houses currently marked as `Available`:

```tsx
// In src/components/home/Hero.tsx
const { properties } = useProperties();
const availableCount = properties.filter(p => p.status === 'Available').length;

// Rendered directly in the badge:
<div className="hero-stat-pill">
  <span className="stat-circle">{availableCount}</span>
  <span className="stat-label">Available Properties</span>
</div>
```

When an agent uploads a new listing or changes an existing house status from `Available` to `Sold` or `Pending`, this count updates instantaneously across the entire application without page reloads.

---

## 2. Inquiries & Messaging System

The messaging subsystem enables buyers and renters to contact agents about specific properties or general questions.

### 2.1 Inquiry Lifecycle
1. **Creation**:
   - A visitor fills out the [PropertyInquiryWidget.tsx](file:///c:/Users/GOC/Downloads/real/src/components/property-detail/PropertyInquiryWidget.tsx) or [ContactInquiryForm.tsx](file:///c:/Users/GOC/Downloads/real/src/components/contact/ContactInquiryForm.tsx).
   - `addInquiry(...)` generates a unique ID, timestamps the message, tags the associated property ID, and assigns `status: 'New'`.
2. **Inbox Notification**:
   - The unread badge counter increases automatically in [AgentSidebar.tsx](file:///c:/Users/GOC/Downloads/real/src/components/agent-portal/AgentSidebar.tsx).
3. **Agent Inspection**:
   - The agent opens `/agent-portal?tab=messages` and views the inquiry details and requested inspection date.
4. **Threaded Reply**:
   - The agent writes a reply using `replyToInquiry(inquiryId, replyText, agentName)`.
   - The reply is appended to the message thread, and the message status transitions from `'New'` to `'Replied'`.

---

## 3. TypeScript Domain Models (`src/types/`)

Type definitions are split into clean domain files in [src/types/](file:///c:/Users/GOC/Downloads/real/src/types):

### 3.1 Property Model ([src/types/property.ts](file:///c:/Users/GOC/Downloads/real/src/types/property.ts))
```typescript
export type PropertyCategory = 
  | 'Duplex' 
  | 'Bungalow' 
  | 'Penthouse' 
  | 'Luxury Villa' 
  | 'Land' 
  | 'Commercial';

export type PropertyStatus = 'Available' | 'Pending' | 'Sold';

export interface Property {
  id: string;
  title: string;
  price: number;
  formattedPrice?: string;
  location: string;
  neighborhood: string;
  category: PropertyCategory;
  bedrooms: number;
  bathrooms: number;
  areaSqFt: number;
  imageUrl: string;
  galleryImages?: string[];
  status: PropertyStatus;
  description: string;
  amenities: string[];
  agentId?: string;
  createdAt: string;
}
```

### 3.2 Inquiry Model ([src/types/inquiry.ts](file:///c:/Users/GOC/Downloads/real/src/types/inquiry.ts))
```typescript
export type InquiryStatus = 'New' | 'In Review' | 'Replied' | 'Closed';

export interface InquiryReply {
  id: string;
  agentName: string;
  message: string;
  createdAt: string;
}

export interface InquiryMessage {
  id: string;
  propertyId?: string;
  propertyTitle?: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  message: string;
  inspectionDate?: string;
  inquiryType: 'Buying' | 'Renting' | 'Inspection' | 'General';
  status: InquiryStatus;
  replies: InquiryReply[];
  createdAt: string;
}
```

### 3.3 Agent Model ([src/types/agent.ts](file:///c:/Users/GOC/Downloads/real/src/types/agent.ts))
```typescript
export interface AgentProfile {
  id: string;
  name: string;
  pin: string;
  title: string;
  email: string;
  phone: string;
  avatarUrl: string;
  specialization: string;
  activeListingsCount: number;
  verified: boolean;
}
```

---

## 4. Seed Datasets (`src/data/`)

Initial data is provided by realistic Akure real estate fixtures:

| Dataset File | File Link | Contents & Scope |
| :--- | :--- | :--- |
| `properties.ts` | [properties.ts](file:///c:/Users/GOC/Downloads/real/src/data/properties.ts) | Akure properties located across Alagbaka GRA, Ijapo Estate, Oba-Ile Housing Estate, and FUTA Road. Includes prices in Naira (₦), specs, and curated architectural photos. |
| `agents.ts` | [agents.ts](file:///c:/Users/GOC/Downloads/real/src/data/agents.ts) | Registered agent profiles with verified credentials, including Agent IDs (`AKR-101`, `AKR-102`, `AKR-103`) and security PINs. |
| `inquiries.ts` | [inquiries.ts](file:///c:/Users/GOC/Downloads/real/src/data/inquiries.ts) | Pre-seeded sample inquiries with inspection requests for immediate testing in the Agent Portal. |
| `metrics.ts` | [metrics.ts](file:///c:/Users/GOC/Downloads/real/src/data/metrics.ts) | High-level metrics (e.g., ₦1.8B+ assets under management, 1,200+ clients served). |
| `content.ts` | [content.ts](file:///c:/Users/GOC/Downloads/real/src/data/content.ts) | Mission statements, company values, and legal assurances for the About page. |
