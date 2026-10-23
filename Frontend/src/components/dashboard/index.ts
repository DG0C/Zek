// Buyer and Renter Dashboard Components
export { default as DashboardSidebar } from "./DashboardSidebar"
export { default as DashboardTopbar } from "./DashboardTopbar"
export { default as BuyerRenterSummary } from "./BuyerRenterSummary"
export { default as SavedHomesSection } from "./SavedHomesSection"
export { default as ScheduledToursSection } from "./ScheduledToursSection"
export { default as ApplicationsSection } from "./ApplicationsSection"
export { default as BuyerInquiriesSection } from "./BuyerInquiriesSection"
export { default as PreferencesSection } from "./PreferencesSection"
export { default as BookTourModal } from "./BookTourModal"
export { default as SubmitApplicationModal } from "./SubmitApplicationModal"

// Legacy exports for backwards compatibility
export { default as AllocationCard } from "./AllocationCard"
export { default as HoldingsCard } from "./HoldingsCard"
export { default as PerformanceCard } from "./PerformanceCard"
export { default as PortfolioSummary } from "./PortfolioSummary"

// Re-exports from Agent Portal for backwards compatibility
export {
  AgentSidebar,
  AgentOverview,
  HousesManagement,
  MessagesManagement,
  UploadHouseModal,
} from "../agent-portal"
