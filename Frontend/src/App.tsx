import { Component, type ErrorInfo, type ReactNode } from "react"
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

interface ErrorBoundaryState {
  hasError: boolean
}

class ErrorBoundary extends Component<{
  children: ReactNode
}, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("ZEK application error:", error, info)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            minHeight: "100vh",
            display: "grid",
            placeItems: "center",
            padding: "24px",
            background: "#f8faf8",
            textAlign: "center",
          }}
        >
          <div style={{ maxWidth: "440px" }}>
            <h1 style={{ margin: "0 0 12px", fontSize: "24px" }}>
              Something went wrong
            </h1>
            <p
              style={{
                margin: "0 0 20px",
                color: "#5f655c",
                fontSize: "14px",
                lineHeight: 1.5,
              }}
            >
              We encountered an unexpected display error. Reloading usually
              resolves this immediately.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              style={{
                padding: "10px 20px",
                borderRadius: "999px",
                border: "0",
                background: "#103210",
                color: "#fff",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Reload Page
            </button>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}

function NotFoundPage() {
  const { navigate } = useRouter()

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        padding: "24px",
        background: "#fbfcfa",
        textAlign: "center",
      }}
    >
      <div style={{ maxWidth: "460px" }}>
        <p
          style={{
            margin: "0 0 8px",
            color: "#103210",
            fontSize: "12px",
            fontWeight: 700,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          404 &bull; Page Not Found
        </p>
        <h1 style={{ margin: "0 0 12px", fontSize: "28px" }}>
          We couldn&apos;t find that page
        </h1>
        <p
          style={{
            margin: "0 0 24px",
            color: "#6b7067",
            fontSize: "14px",
            lineHeight: 1.6,
          }}
        >
          The ZEK Housing route you requested does not exist or may have moved.
        </p>
        <div
          style={{
            display: "flex",
            gap: "12px",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <button
            type="button"
            onClick={() => navigate("/")}
            style={{
              padding: "10px 20px",
              borderRadius: "999px",
              border: "0",
              background: "#103210",
              color: "#fff",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Back to Home
          </button>
          <button
            type="button"
            onClick={() => navigate("/properties")}
            style={{
              padding: "10px 20px",
              borderRadius: "999px",
              border: "1px solid #d5dad1",
              background: "#fff",
              color: "#1c1f1a",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Browse Properties
          </button>
        </div>
      </div>
    </main>
  )
}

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
    const parsedId = parseInt(parts[parts.length - 1], 10)
    if (!Number.isInteger(parsedId) || parsedId <= 0) {
      return <NotFoundPage />
    }
    return <PropertyDetailPage propertyId={parsedId} />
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

  if (path === "/" || path === "") {
    return <HomePage />
  }

  return <NotFoundPage />
}

export default function App() {
  return (
    <ErrorBoundary>
      <RouterProvider>
        <PropertyProvider>
          <AppRoutes />
        </PropertyProvider>
      </RouterProvider>
    </ErrorBoundary>
  )
}
