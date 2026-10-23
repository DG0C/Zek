export type TourType = "Physical Walkthrough" | "Live Video Tour"
export type TourStatus = "Confirmed" | "Pending" | "Completed" | "Cancelled"

export interface TourBooking {
  id: string
  propertyId: number
  propertyTitle: string
  propertyLocation: string
  propertyPrice: string
  propertyImage: string
  purpose: "For Rent" | "For Sale"
  tourType: TourType
  date: string
  time: string
  agentName: string
  agentPhone: string
  agentAvatar: string
  status: TourStatus
  meetingPoint: string
  notes?: string
}

export type ApplicationType = "Tenancy Lease" | "Purchase Offer"
export type ApplicationStatus = "Submitted" | "Under Review" | "Documentation Approved" | "Lease Ready" | "Offer Accepted" | "Closed"

export interface RentalApplication {
  id: string
  propertyId: number
  propertyTitle: string
  propertyLocation: string
  propertyImage: string
  amount: string
  type: ApplicationType
  status: ApplicationStatus
  submittedDate: string
  currentStep: number // 1 to 4
  agentName: string
  agentPhone: string
  agentAvatar: string
  monthlyIncome?: string
  moveInDate?: string
  documentsSubmitted?: string[]
}

export interface BuyerRenterPreferences {
  role: "Buyer" | "Renter" | "Both"
  budgetMax: string
  preferredLocations: string[]
  preferredBedrooms: number
  moveInTimeline: string
  petsAllowed: boolean
  parkingNeeded: boolean
}

export interface UserAccount {
  name: string
  email: string
  role?: "Buyer" | "Renter" | "Both"
  avatar?: string
}
