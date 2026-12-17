export type PropertyPurpose = "For Sale" | "For Rent"
export type PropertyStatus = "Available" | "Under Offer" | "Sold" | "Rented"

export interface PropertyAgent {
  id: number
  agentIdNumber: string
  name: string
  role: string
  avatar: string
}

export interface Property {
  id: number
  title: string
  location: string
  price: string
  yield: string
  type: string
  beds: number
  area: string
  image: string
  tag: string
  purpose?: PropertyPurpose
  status?: PropertyStatus
  dateAdded?: string
  baths?: number
  description?: string
  amenities?: string[]
  gallery?: string[]
  landmark?: string
  yearBuilt?: number
  parking?: number
  titleDocument?: string
  agent?: PropertyAgent
}
