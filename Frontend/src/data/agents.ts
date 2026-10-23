export interface Agent {
  id: number
  agentIdNumber: string
  pin: string
  name: string
  role: string
  focus: string
  zones: string[]
  phone: string
  whatsapp: string
  email: string
  avatar: string
  rating: number
  reviewsCount: number
  activeListingsCount: number
  experience: string
}

export interface OfficeContact {
  company: string
  tagline: string
  address: string
  city: string
  state: string
  country: string
  primaryPhone: string
  secondaryPhone: string
  whatsapp: string
  email: string
  supportEmail: string
  workingHoursWeekday: string
  workingHoursWeekend: string
}

export const zekOfficeContact: OfficeContact = {
  company: "ZEK Real Estate & Housing",
  tagline: "Free, transparent housing access across Akure and Ondo State.",
  address: "Suite 4B, Heritage Plaza, Beside State High Court, Alagbaka GRA",
  city: "Akure",
  state: "Ondo State",
  country: "Nigeria",
  primaryPhone: "+234 803 214 5590",
  secondaryPhone: "+234 814 556 2200",
  whatsapp: "+2348032145590",
  email: "contact@zek.ng",
  supportEmail: "support@zek.ng",
  workingHoursWeekday: "Monday – Friday: 8:00 AM – 6:00 PM",
  workingHoursWeekend: "Saturday: 9:00 AM – 4:00 PM (Sundays on appointment)",
}

export const zekAgents: Agent[] = [
  {
    id: 1,
    agentIdNumber: "AKR-101",
    pin: "1234",
    name: "Engr. Damilola Alabi",
    role: "Senior Real Estate Consultant — Akure Metro",
    focus: "Luxury Villas, Penthouses & Prime Residential",
    zones: ["Alagbaka GRA", "Oba Adesida", "Akure Central"],
    phone: "+234 803 214 5590",
    whatsapp: "+2348032145590",
    email: "damilola.alabi@zek.ng",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=80&w=300",
    rating: 4.9,
    reviewsCount: 42,
    activeListingsCount: 14,
    experience: "8+ Years in Akure",
  },
  {
    id: 2,
    agentIdNumber: "AKR-202",
    pin: "1234",
    name: "Mrs. Folashade Adeyemi",
    role: "Residential Portfolio Lead — Ijapo & GRA",
    focus: "Gated Estate Duplexes & High-Yield Rentals",
    zones: ["Ijapo Estate", "Alagbaka Extension", "Ondo Road"],
    phone: "+234 802 889 1234",
    whatsapp: "+2348028891234",
    email: "folashade.adeyemi@zek.ng",
    avatar:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=80&w=300",
    rating: 4.95,
    reviewsCount: 56,
    activeListingsCount: 12,
    experience: "7+ Years in Akure",
  },
  {
    id: 3,
    agentIdNumber: "AKR-303",
    pin: "1234",
    name: "Tunde Ojo",
    role: "Suburban & Family Homes Lead — Oda & Ijoka",
    focus: "Detached Family Duplexes & Garden Bungalows",
    zones: ["Oda Road", "Ijoka", "FUTA Axis"],
    phone: "+234 814 556 2200",
    whatsapp: "+2348145562200",
    email: "tunde.ojo@zek.ng",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=80&w=300",
    rating: 4.85,
    reviewsCount: 38,
    activeListingsCount: 10,
    experience: "5+ Years in Akure",
  },
  {
    id: 4,
    agentIdNumber: "AKR-404",
    pin: "1234",
    name: "Barr. Kemi Balogun",
    role: "Legal & Land Title Acquisition Specialist",
    focus: "C of O Verification, Survey Approvals & Commercial Land",
    zones: ["Akure Metro", "Ondo State Region"],
    phone: "+234 805 112 9988",
    whatsapp: "+2348051129988",
    email: "kemi.balogun@zek.ng",
    avatar:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=80&w=300",
    rating: 5.0,
    reviewsCount: 64,
    activeListingsCount: 8,
    experience: "9+ Years in Land Law",
  },
  {
    id: 5,
    agentIdNumber: "AKR-505",
    pin: "1234",
    name: "Ayodele Famoroti",
    role: "Commercial & Industrial Asset Advisor",
    focus: "Commercial Spaces, Warehouses & Roadside Complexes",
    zones: ["Ilesha Garage Corridor", "Oyemekun Road", "Shagari Village"],
    phone: "+234 807 334 6611",
    whatsapp: "+2348073346611",
    email: "ayodele.famoroti@zek.ng",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=80&w=300",
    rating: 4.8,
    reviewsCount: 29,
    activeListingsCount: 9,
    experience: "6+ Years in Akure",
  },
]
