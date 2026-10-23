import type {
  TourBooking,
  RentalApplication,
  BuyerRenterPreferences,
} from "../types/buyer-renter"

export const initialTours: TourBooking[] = [
  {
    id: "tour-101",
    propertyId: 2,
    propertyTitle: "Ijapo Royal Court",
    propertyLocation: "Ijapo Estate, Akure",
    propertyPrice: "₦3,500,000 / yr",
    propertyImage:
      "https://images.unsplash.com/photo-1670589953882-b94c9cb380f5?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=900",
    purpose: "For Rent",
    tourType: "Physical Walkthrough",
    date: "Saturday, Oct 25, 2026",
    time: "10:30 AM",
    agentName: "Mrs. Folashade Adeyemi",
    agentPhone: "+234 802 889 1234",
    agentAvatar:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=80&w=200",
    status: "Confirmed",
    meetingPoint: "Main Estate Security Gate, Ijapo Avenue",
    notes:
      "Agent will arrive 10 minutes early. Please bring valid identification.",
  },
  {
    id: "tour-102",
    propertyId: 1,
    propertyTitle: "Luxury Alagbaka Villa",
    propertyLocation: "Alagbaka GRA, Akure",
    propertyPrice: "₦85,000,000",
    propertyImage:
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=1200",
    purpose: "For Sale",
    tourType: "Live Video Tour",
    date: "Tuesday, Oct 28, 2026",
    time: "02:00 PM",
    agentName: "Engr. Damilola Alabi",
    agentPhone: "+234 803 214 5590",
    agentAvatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=80&w=200",
    status: "Confirmed",
    meetingPoint: "WhatsApp / Google Meet Live Video",
    notes:
      "Video inspection covering solar inverter room, compound, and master bedroom.",
  },
]

export const initialApplications: RentalApplication[] = [
  {
    id: "app-201",
    propertyId: 4,
    propertyTitle: "Executive Central Penthouse",
    propertyLocation: "Akure Central, Ondo",
    propertyImage:
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=1000",
    amount: "₦2,800,000 / yr",
    type: "Tenancy Lease",
    status: "Under Review",
    submittedDate: "Oct 19, 2026",
    currentStep: 2, // 1: Submitted, 2: Verification, 3: Lease Ready, 4: Handover
    agentName: "Engr. Damilola Alabi",
    agentPhone: "+234 803 214 5590",
    agentAvatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=80&w=200",
    monthlyIncome: "₦1,200,000",
    moveInDate: "Nov 15, 2026",
    documentsSubmitted: [
      "Government Issued ID (NIN)",
      "Proof of Employment / Business Reg",
      "Utility Bill Reference",
    ],
  },
  {
    id: "app-202",
    propertyId: 3,
    propertyTitle: "Modern Family Duplex",
    propertyLocation: "Oda Road, Akure",
    propertyImage:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=1000",
    amount: "₦48,000,000 (Purchase Offer)",
    type: "Purchase Offer",
    status: "Offer Accepted",
    submittedDate: "Oct 12, 2026",
    currentStep: 3, // 1: Offer Made, 2: Legal Search, 3: Deed Preparation, 4: Keys & Title Handover
    agentName: "Tunde Ojo",
    agentPhone: "+234 814 556 2200",
    agentAvatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=80&w=200",
    moveInDate: "Dec 01, 2026",
    documentsSubmitted: [
      "Purchase Intent Form",
      "Lawyer Search Approval",
      "Deed of Transfer Draft",
    ],
  },
]

export const initialPreferences: BuyerRenterPreferences = {
  role: "Both",
  budgetMax: "₦50,000,000",
  preferredLocations: ["Alagbaka GRA", "Ijapo Estate", "Oda Road"],
  preferredBedrooms: 3,
  moveInTimeline: "Within 30 Days",
  petsAllowed: false,
  parkingNeeded: true,
}

export const defaultSavedPropertyIds = [1, 2, 4]
