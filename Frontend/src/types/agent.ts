export interface Agent {
  id: number
  agentIdNumber: string
  pin: string
  name: string
  role: string
  avatar: string
  phone: string
  whatsapp: string
  email: string
  focus: string
  zones: string[]
  rating: number
  reviewsCount: number
  activeListingsCount: number
  experience?: string
  bio?: string
}

export interface OfficeContact {
  company: string
  tagline: string
  address: string
  city: string
  state: string
  country: string
  email: string
  supportEmail: string
  primaryPhone: string
  secondaryPhone: string
  whatsapp: string
  workingHoursWeekday: string
  workingHoursWeekend: string
}
