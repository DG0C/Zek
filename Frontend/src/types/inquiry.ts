export type InquiryType = "buy" | "rent" | "inspection" | "general"
export type InquiryStatus = "new" | "contacted" | "scheduled" | "closed"
export type InquirySender = "agent" | "client"

export interface InquiryReply {
  id: string
  sender: InquirySender
  text: string
  timestamp: string
}

export interface InquiryMessage {
  id: string
  propertyId?: number
  propertyTitle?: string
  clientName: string
  clientPhone: string
  clientEmail?: string
  type: InquiryType
  message: string
  preferredDate?: string
  preferredTime?: string
  preferredZone?: string
  budget?: string
  status: InquiryStatus
  createdAt: string
  replies?: InquiryReply[]
}
