export type PropertyPurpose = "For Sale" | "For Rent";
export type PropertyStatus = "Available" | "Under Offer" | "Sold" | "Rented";
export interface PropertyAgent {
    id: number;
    agentIdNumber: string;
    name: string;
    role: string;
    avatar: string;
}
export interface Property {
    id: number;
    title: string;
    location: string;
    price: string;
    yield: string;
    type: string;
    beds: number;
    area: string;
    image: string;
    tag: string;
    purpose?: PropertyPurpose;
    status?: PropertyStatus;
    dateAdded?: string;
    baths?: number;
    description?: string;
    amenities?: string[];
    gallery?: string[];
    landmark?: string;
    yearBuilt?: number;
    parking?: number;
    titleDocument?: string;
    agent?: PropertyAgent;
}
export type InquiryType = "buy" | "rent" | "inspection" | "general";
export type InquiryStatus = "new" | "contacted" | "scheduled" | "closed";
export type InquirySender = "agent" | "client";
export interface InquiryReply {
    id: string;
    sender: InquirySender;
    text: string;
    timestamp: string;
}
export interface InquiryMessage {
    id: string;
    propertyId?: number;
    propertyTitle?: string;
    clientName: string;
    clientPhone: string;
    clientEmail?: string;
    type: InquiryType;
    message: string;
    preferredDate?: string;
    preferredTime?: string;
    preferredZone?: string;
    budget?: string;
    status: InquiryStatus;
    createdAt: string;
    replies?: InquiryReply[];
}
export interface Agent {
    id: number;
    agentIdNumber: string;
    pin: string;
    name: string;
    role: string;
    avatar: string;
    focus: string;
    zones: string[];
    rating: number;
    reviewsCount: number;
    activeListingsCount: number;
    experience: string;
    bio?: string;
}
export type PublicAgent = Omit<Agent, "pin">;
export interface OfficeContact {
    company: string;
    tagline: string;
    address: string;
    city: string;
    state: string;
    country: string;
    email: string;
    supportEmail: string;
    primaryPhone: string;
    secondaryPhone: string;
    workingHoursWeekday: string;
    workingHoursWeekend: string;
}
export type TourType = "Physical Walkthrough" | "Live Video Tour";
export type TourStatus = "Confirmed" | "Pending" | "Completed" | "Cancelled";
export interface TourBooking {
    id: string;
    propertyId: number;
    propertyTitle: string;
    propertyLocation: string;
    propertyPrice: string;
    propertyImage: string;
    purpose: "For Rent" | "For Sale";
    tourType: TourType;
    date: string;
    time: string;
    agentName: string;
    agentAvatar: string;
    status: TourStatus;
    meetingPoint: string;
    notes?: string;
}
export type ApplicationType = "Tenancy Lease" | "Purchase Offer";
export type ApplicationStatus = "Submitted" | "Under Review" | "Documentation Approved" | "Lease Ready" | "Offer Accepted" | "Closed";
export interface RentalApplication {
    id: string;
    propertyId: number;
    propertyTitle: string;
    propertyLocation: string;
    propertyImage: string;
    amount: string;
    type: ApplicationType;
    status: ApplicationStatus;
    submittedDate: string;
    currentStep: number;
    agentName: string;
    agentAvatar: string;
    monthlyIncome?: string;
    moveInDate?: string;
    documentsSubmitted?: string[];
}
export interface BuyerRenterPreferences {
    role: "Buyer" | "Renter" | "Both";
    budgetMax: string;
    preferredLocations: string[];
    preferredBedrooms: number;
    moveInTimeline: string;
    petsAllowed: boolean;
    parkingNeeded: boolean;
}
export interface UserAccount {
    name: string;
    email: string;
    role?: "Buyer" | "Renter" | "Both";
    avatar?: string;
}
export interface StoredUserAccount extends UserAccount {
    passwordHash?: string;
    createdAt?: string;
}
export interface AdminAccount {
    id: string;
    name: string;
    role: string;
}
export type AuthRole = "admin" | "agent" | "user";
export interface AuthTokenPayload {
    sub: string;
    role: AuthRole;
    name: string;
    agentNumericId?: number;
    iat: number;
    exp: number;
}
export interface DatabaseSchema {
    properties: Property[];
    agents: Agent[];
    inquiries: InquiryMessage[];
    tours: TourBooking[];
    applications: RentalApplication[];
    preferences: BuyerRenterPreferences;
    savedPropertyIds: number[];
    users: StoredUserAccount[];
    officeContact: OfficeContact;
}
export interface BootstrapPayload {
    properties: Property[];
    agents: PublicAgent[];
    messages: InquiryMessage[];
    tours: TourBooking[];
    applications: RentalApplication[];
    preferences: BuyerRenterPreferences;
    savedPropertyIds: number[];
    officeContact: OfficeContact;
}
export interface NewAgentPayload {
    name: string;
    role: string;
    focus: string;
    zones: string[];
    pin: string;
    avatar?: string;
}
