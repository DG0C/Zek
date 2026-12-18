import { useState } from "react"
import {
  AgentSidebar,
  AgentOverview,
  HousesManagement,
  MessagesManagement,
  UploadHouseModal,
} from "../components/agent-portal"
import DashboardTopbar from "../components/dashboard/DashboardTopbar"
import PerformanceCard from "../components/dashboard/PerformanceCard"
import AllocationCard from "../components/dashboard/AllocationCard"
import HoldingsCard from "../components/dashboard/HoldingsCard"
import { useProperties } from "../context/PropertyContext"
import { useRouter } from "../context/RouterContext"
import type { Agent } from "../types"
import {
  BackendHttpError,
  agentLoginRequest,
  clearAgentToken,
  getAgentToken,
  setAgentToken,
} from "../services/backendApi"

const AGENT_SESSION_KEY = "zek_agent_session_v1"

export default function AgentPortalPage() {
  const { navigate } = useRouter()
  const { unreadMessagesCount } = useProperties()

  // Authenticated Agent state
  const [currentAgent, setCurrentAgent] = useState<Agent | null>(() => {
    if (typeof window === "undefined") return null
    try {
      if (!getAgentToken()) return null
      const stored = localStorage.getItem(AGENT_SESSION_KEY)
      if (stored) return JSON.parse(stored)
    } catch {
      // ignore
    }
    return null
  })

  // Login form state
  const [agentIdInput, setAgentIdInput] = useState("")
  const [pinInput, setPinInput] = useState("")
  const [showPin, setShowPin] = useState(false)
  const [loginError, setLoginError] = useState("")
  const [isLoggingIn, setIsLoggingIn] = useState(false)
  const [activeTab, setActiveTab] = useState("Overview")
  const [uploadModalOpen, setUploadModalOpen] = useState(false)

  const handleLogin = async (e?: React.FormEvent) => {
    if (e) e.preventDefault()
    setLoginError("")

    const cleanId = agentIdInput.trim().toUpperCase()
    const cleanPin = pinInput.trim()

    if (!cleanId || !cleanPin) {
      setLoginError("Please enter both Agent ID Number and Security PIN.")
      return
    }

    setIsLoggingIn(true)
    try {
      const { token, agent } = await agentLoginRequest(cleanId, cleanPin)
      setAgentToken(token)
      setCurrentAgent(agent)
      try {
        localStorage.setItem(AGENT_SESSION_KEY, JSON.stringify(agent))
      } catch {
        // ignore
      }
    } catch (err) {
      if (
        err instanceof BackendHttpError &&
        (err.status === 401 || err.status === 403 || err.status === 400)
      ) {
        setLoginError(err.message)
      } else {
        setLoginError(
          "Authentication service is unavailable right now. Please try again shortly.",
        )
      }
    } finally {
      setIsLoggingIn(false)
    }
  }

  const handleSignOut = () => {
    setCurrentAgent(null)
    setPinInput("")
    clearAgentToken()
    try {
      localStorage.removeItem(AGENT_SESSION_KEY)
    } catch {
      // ignore
    }
  }

  // If not authenticated, show Agent Login Gate
  if (!currentAgent) {
    return (
      <div className="agent-login-page">
        <div className="agent-login-card">
          <div className="agent-login-brand">
            <div className="security-icon-circle">
              <svg
                fill="none"
                height="28"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                width="28"
              >
                <rect height="11" rx="2" ry="2" width="18" x="3" y="11" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
            </div>
            <span className="agent-restricted-pill">
              ZEK HOUSING &bull; Agent Portal
            </span>
            <h1>Agent Portal Sign In</h1>
            <p>
              Authorized ZEK Housing Field Agents &amp; Brokers Only. Enter your
              Agent ID Number and Security PIN to manage property listings and
              client leads.
            </p>
          </div>

          {loginError && (
            <div className="agent-login-error" role="alert">
              <span>⚠️ {loginError}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="agent-login-form">
            <div className="agent-field-group">
              <label htmlFor="agent-id">Agent ID Number</label>
              <div className="input-with-icon">
                <span className="input-icon">🆔</span>
                <input
                  id="agent-id"
                  type="text"
                  placeholder="e.g. AKR-101"
                  required
                  autoCapitalize="characters"
                  value={agentIdInput}
                  onChange={(e) => setAgentIdInput(e.target.value)}
                />
              </div>
              <small className="field-hint">
                Your assigned ZEK Agent ID issued by the Owner / Admin
              </small>
            </div>

            <div className="agent-field-group">
              <label htmlFor="agent-pin">Security PIN</label>
              <div className="input-with-icon">
                <span className="input-icon">🔒</span>
                <input
                  id="agent-pin"
                  type={showPin ? "text" : "password"}
                  placeholder="Enter your security PIN"
                  required
                  maxLength={8}
                  value={pinInput}
                  onChange={(e) => setPinInput(e.target.value)}
                />
                <button
                  type="button"
                  className="toggle-pin-btn"
                  onClick={() => setShowPin((v) => !v)}
                  title={showPin ? "Hide PIN" : "Show PIN"}
                >
                  {showPin ? "Hide" : "Show"}
                </button>
              </div>
              <small className="field-hint">
                Private authorization PIN provided on registration
              </small>
            </div>

            <button
              type="submit"
              className="agent-submit-btn"
              disabled={isLoggingIn}
            >
              <span>
                {isLoggingIn
                  ? "Verifying Credentials..."
                  : "Sign In to Agent Portal"}
              </span>
              <svg
                fill="none"
                height="16"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                width="16"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
          </form>

          <div className="agent-login-footer">
            <button
              type="button"
              className="back-to-site-btn"
              onClick={() => navigate("/")}
            >
              &larr; Back to Public ZEK Home
            </button>
            <button
              type="button"
              className="back-to-site-btn"
              style={{ marginLeft: "14px", color: "#34d399" }}
              onClick={() => navigate("/admin")}
            >
              Web App Owner / Admin Console &rarr;
            </button>
          </div>
        </div>
      </div>
    )
  }

  // Authenticated Agent Dashboard View
  return (
    <div className="investor-dashboard agent-dashboard-shell">
      <AgentSidebar
        active={activeTab}
        agent={currentAgent}
        onSelectTab={setActiveTab}
        onSignOut={handleSignOut}
      />

      <main className="dashboard-main">
        <DashboardTopbar
          userName={currentAgent.name}
          role={`${currentAgent.role} (ID: ${currentAgent.agentIdNumber})`}
          unreadCount={unreadMessagesCount}
          onOpenUploadModal={() => setUploadModalOpen(true)}
          onOpenMessages={() => setActiveTab("Messages")}
        />

        {activeTab === "Overview" && (
          <AgentOverview
            currentAgent={currentAgent}
            onOpenUploadModal={() => setUploadModalOpen(true)}
            onSelectTab={setActiveTab}
          />
        )}

        {activeTab === "Houses" && (
          <HousesManagement
            currentAgent={currentAgent}
            onOpenUploadModal={() => setUploadModalOpen(true)}
          />
        )}

        {activeTab === "Messages" && <MessagesManagement />}

        {activeTab === "Analytics" && (
          <div className="analytics-view-wrapper">
            <div className="section-toolbar">
              <div>
                <h2>Agent Analytics &amp; Pipeline</h2>
                <p>Conversion metrics across Akure property zones.</p>
              </div>
            </div>
            <div className="dashboard-grid">
              <PerformanceCard />
              <AllocationCard />
            </div>
            <HoldingsCard />
          </div>
        )}
      </main>

      <UploadHouseModal
        isOpen={uploadModalOpen}
        onClose={() => setUploadModalOpen(false)}
        onSuccess={() => {
          setActiveTab("Houses")
        }}
      />
    </div>
  )
}
