import type {
  TourBooking,
  RentalApplication,
  BuyerRenterPreferences,
} from "../types/buyer-renter"

export const initialTours: TourBooking[] = []

export const initialApplications: RentalApplication[] = []

export const initialPreferences: BuyerRenterPreferences = {
  role: "Both",
  budgetMax: "",
  preferredLocations: [],
  preferredBedrooms: 0,
  moveInTimeline: "",
  petsAllowed: false,
  parkingNeeded: false,
}

export const defaultSavedPropertyIds: number[] = []
