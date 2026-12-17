import RouterProvider, { useRouter } from "./context/RouterContext"
import { PropertyProvider } from "./context/PropertyContext"
import HomePage from "./pages/HomePage"
import PropertiesPage from "./pages/PropertiesPage"
import PropertyDetailPage from "./pages/PropertyDetailPage"
import AboutPage from "./pages/AboutPage"
import ContactPage from "./pages/ContactPage"
import BuyerRenterDashboard from "./pages/BuyerRenterDashboard"
import AgentPortalPage from "./pages/AgentPortalPage"
import OwnerAdminPortalPage from "./pages/OwnerAdminPortalPage"
import OnboardingDashboard from "./pages/OnboardingDashboard"
import AuthPage from "./pages/AuthPage"
import SignedOutPage from "./pages/SignedOutPage"

function AppRoutes() {
  const { path } = useRouter()

  if (path === "/signed-out") {
    return <SignedOutPage />
  }

  if (
    path === "/admin" ||
    path === "/admin-portal" ||
    path === "/owner" ||
    path === "/owner-portal"
  ) {
    return <OwnerAdminPortalPage />
  }

  if (
    path === "/agent-portal" ||
    path === "/agent-login" ||
    path === "/agent-dashboard"
  ) {
    return <AgentPortalPage />
  }

  if (
    path === "/dashboard" ||
    path === "/buyer-portal" ||
    path === "/renter-portal" ||
    path === "/portal"
  ) {
    return <BuyerRenterDashboard />
  }

  if (path === "/getting-started") {
    return <OnboardingDashboard />
  }

  if (path === "/auth") {
    return <AuthPage />
  }

  if (path.startsWith("/property/") || path.startsWith("/properties/")) {
    const parts = path.split("/")
    const id = parseInt(parts[parts.length - 1], 10) || 1
    return <PropertyDetailPage propertyId={id} />
  }

  if (path === "/properties") {
    return <PropertiesPage />
  }

  if (path === "/about") {
    return <AboutPage />
  }

  if (path === "/contact") {
    return <ContactPage />
  }

  return <HomePage />
}

export default function App() {
  return (
    <RouterProvider>
      <PropertyProvider>
        <AppRoutes />
      </PropertyProvider>
    </RouterProvider>
  )
}
