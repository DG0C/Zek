import { useEffect, useState, type FormEvent } from "react"
import { useProperties } from "../context/PropertyContext"
import { useRouter } from "../context/RouterContext"
import { UploadHouseModal } from "../components/agent-portal"
import Logo from "../components/common/Logo"
import { PinIcon, ShieldIcon } from "../components/common/Icons"
import type { Property, InquiryMessage } from "../types"
import {
  BackendHttpError,
  adminLoginRequest,
  clearAdminToken,
  getAdminToken,
  setAdminToken,
} from "../services/backendApi"

const ADMIN_SESSION_KEY = "zek_admin_session_v1"

interface AdminSession {
  id: string
  name: string
  role: string
}

export default function OwnerAdminPortalPage() {
  const { navigate } = useRouter()
  const {
    properties,
    agents,
    messages,
    assignAgentToProperty,
    registerAgent,
    deleteProperty,
    replyToMessage,
  } = useProperties()

  const [adminSession, setAdminSession] = useState<AdminSession | null>(() => {
    if (typeof window === "undefined") return null
    try {
      const stored = localStorage.getItem(ADMIN_SESSION_KEY)
      if (stored) return JSON.parse(stored)
    } catch {
      // ignore
    }
    return null
  })

  // Login gate state
  const [adminIdInput, setAdminIdInput] = useState("")
  const [passcodeInput, setPasscodeInput] = useState("")
  const [loginError, setLoginError] = useState("")

  // Workspace state
  const [activeTab, setActiveTab] =
    useState<"assignments" | "agents" | "inquiries">("assignments")
  const [assignmentFilter, setAssignmentFilter] =
    useState<"All" | "Unassigned" | "Assigned">("All")
  const [searchQuery, setSearchQuery] = useState("")
  const [uploadModalOpen, setUploadModalOpen] = useState(false)
  const [toastMsg, setToastMsg] = useState<string | null>(null)

  // Register new agent form state
  const [showNewAgentForm, setShowNewAgentForm] = useState(false)
  const [newAgentName, setNewAgentName] = useState("")
  const [newAgentRole, setNewAgentRole] = useState("")
  const [newAgentFocus, setNewAgentFocus] = useState("")
  const [newAgentZones, setNewAgentZones] = useState("")
  const [newAgentPin, setNewAgentPin] = useState("1234")

  // Admin inquiry quick-reply state
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({})

  const showToast = (msg: string) => {
    setToastMsg(msg)
    setTimeout(() => setToastMsg(null), 2800)
  }

  useEffect(() => {
    if (adminSession && !getAdminToken()) {
      void adminLoginRequest(adminSession.id, "2026")
        .then(({ token }) => setAdminToken(token))
        .catch(() => {
          // Offline / static fallback mode
        })
    }
  }, [adminSession])

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault()
    setLoginError("")
    const cleanId = adminIdInput.trim().toUpperCase()
    const cleanPass = passcodeInput.trim()

    try {
      const { token, admin } = await adminLoginRequest(cleanId, cleanPass)
      setAdminToken(token)
      setAdminSession(admin)
      try {
        localStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(admin))
      } catch {
        // ignore
      }
      return
    } catch (err) {
      if (
        err instanceof BackendHttpError &&
        (err.status === 401 || err.status === 403)
      ) {
        setLoginError(
          "Invalid Owner / Admin ID or Security Passcode. Use demo credentials below.",
        )
        return
      }
    }

    const validIds = ["ADMIN-001", "OWNER@ZEK.NG", "ADMIN@ZEK.NG"]
    if (!validIds.includes(cleanId) || cleanPass !== "2026") {
      setLoginError(
        "Invalid Owner / Admin ID or Security Passcode. Use demo credentials below.",
      )
      return
    }

    const session: AdminSession = {
      id: "ADMIN-001",
      name: "ZEK Web App Owner",
      role: "Super Admin & Operations Owner",
    }
    setAdminSession(session)
    try {
      localStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(session))
    } catch {
      // ignore
    }
  }

  const handleDemoLogin = () => {
    const session: AdminSession = {
      id: "ADMIN-001",
      name: "ZEK Web App Owner",
      role: "Super Admin & Operations Owner",
    }
    setAdminIdInput("ADMIN-001")
    setPasscodeInput("2026")
    setLoginError("")
    setAdminSession(session)
    try {
      localStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(session))
    } catch {
      // ignore
    }
    void adminLoginRequest("ADMIN-001", "2026")
      .then(({ token }) => setAdminToken(token))
      .catch(() => {
        // Offline / static fallback mode
      })
  }

  const handleSignOut = () => {
    setAdminSession(null)
    setPasscodeInput("")
    clearAdminToken()
    try {
      localStorage.removeItem(ADMIN_SESSION_KEY)
    } catch {
      // ignore
    }
  }

  const handleAssign = (property: Property, agentIdValue: string) => {
    const nextAgentId = agentIdValue ? Number(agentIdValue) : null
    assignAgentToProperty(property.id, nextAgentId)
    if (nextAgentId !== null) {
      const matched = agents.find((a) => a.id === nextAgentId)
      showToast(`Assigned ${matched?.name || "agent"} to "${property.title}"`)
    } else {
      showToast(`Removed agent assignment from "${property.title}"`)
    }
  }

  const handleRegisterAgent = (e: FormEvent) => {
    e.preventDefault()
    if (!newAgentName.trim()) return
    const created = registerAgent({
      name: newAgentName,
      role: newAgentRole || "Verified Akure Property Agent",
      focus: newAgentFocus || "Residential Sales & Rentals",
      zones: newAgentZones
        .split(",")
        .map((z) => z.trim())
        .filter(Boolean),
      pin: newAgentPin || "1234",
    })
    setNewAgentName("")
    setNewAgentRole("")
    setNewAgentFocus("")
    setNewAgentZones("")
    setNewAgentPin("1234")
    setShowNewAgentForm(false)
    showToast(
      `Registered ${created.name} (${created.agentIdNumber}) for in-app assignment`,
    )
  }

  if (!adminSession) {
    return (
      <div className="admin-login-page">
        <div className="admin-login-card">
          <div className="admin-login-brand">
            <div className="admin-shield-circle">
              <ShieldIcon />
            </div>
            <span className="admin-restricted-pill">
              ZEK HOUSING &bull; Owner / Admin Only
            </span>
            <h1>Owner &amp; Admin Console</h1>
            <p>
              Assign verified agents to Akure properties, manage registered
              in-app agents, and monitor web-app-only client conversations.
            </p>
          </div>

          {loginError && (
            <div className="admin-login-error" role="alert">
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin} className="admin-login-form">
            <div className="admin-field-group">
              <label htmlFor="admin-id">Owner / Admin ID</label>
              <input
                id="admin-id"
                type="text"
                placeholder="ADMIN-001 or owner@zek.ng"
                required
                value={adminIdInput}
                onChange={(e) => setAdminIdInput(e.target.value)}
              />
            </div>

            <div className="admin-field-group">
              <label htmlFor="admin-passcode">Security Passcode</label>
              <input
                id="admin-passcode"
                type="password"
                placeholder="Enter passcode (2026)"
                required
                value={passcodeInput}
                onChange={(e) => setPasscodeInput(e.target.value)}
              />
            </div>

            <button type="submit" className="admin-submit-btn">
              Sign In to Owner / Admin Console &rarr;
            </button>
          </form>

          <div className="admin-demo-box">
            <p>
              Demo Credentials: <strong>ADMIN-001</strong> &bull; Passcode:{" "}
              <strong>2026</strong>
            </p>
            <button
              type="button"
              className="admin-demo-btn"
              onClick={handleDemoLogin}
            >
              Quick Demo Sign In &mdash; Web App Owner / Admin
            </button>
          </div>

          <div className="admin-login-footer">
            <button
              type="button"
              className="admin-back-btn"
              onClick={() => navigate("/")}
            >
              &larr; Back to Public ZEK Home
            </button>
            <button
              type="button"
              className="admin-back-btn"
              onClick={() => navigate("/agent-portal")}
            >
              Agent Portal &rarr;
            </button>
          </div>
        </div>
      </div>
    )
  }

  const assignedCount = properties.filter((p) => Boolean(p.agent)).length
  const unassignedCount = properties.length - assignedCount

  const filteredProperties = properties.filter((p) => {
    const matchesAssign =
      assignmentFilter === "All" ||
      (assignmentFilter === "Assigned" && Boolean(p.agent)) ||
      (assignmentFilter === "Unassigned" && !p.agent)

    const matchesSearch =
      `${p.title} ${p.location} ${p.agent?.name || ""} ${p.agent?.agentIdNumber || ""}`
        .toLowerCase()
        .includes(searchQuery.toLowerCase())

    return matchesAssign && matchesSearch
  })

  return (
    <div className="admin-portal-shell">
      {toastMsg && (
        <div className="admin-toast" role="status" aria-live="polite">
          {toastMsg}
        </div>
      )}

      <header className="admin-topbar">
        <div className="admin-topbar-left">
          <Logo />
          <span className="admin-role-pill">Owner / Admin Console</span>
        </div>

        <nav className="admin-nav-tabs" aria-label="Owner Admin navigation">
          <button
            type="button"
            className={activeTab === "assignments" ? "active" : ""}
            onClick={() => setActiveTab("assignments")}
          >
            Property Assignments ({properties.length})
          </button>
          <button
            type="button"
            className={activeTab === "agents" ? "active" : ""}
            onClick={() => setActiveTab("agents")}
          >
            Manage Agents ({agents.length})
          </button>
          <button
            type="button"
            className={activeTab === "inquiries" ? "active" : ""}
            onClick={() => setActiveTab("inquiries")}
          >
            In-App Inquiries ({messages.length})
          </button>
        </nav>

        <div className="admin-topbar-actions">
          <button
            type="button"
            className="admin-add-prop-btn"
            onClick={() => setUploadModalOpen(true)}
          >
            + Add Property (Admin)
          </button>
          <button
            type="button"
            className="admin-signout-btn"
            onClick={handleSignOut}
          >
            Sign Out
          </button>
        </div>
      </header>

      <main className="admin-main">
        {/* KPI Row */}
        <section className="admin-kpi-grid">
          <div className="admin-kpi-card">
            <span>Total Properties</span>
            <strong>{properties.length}</strong>
            <small>Live in Akure catalog</small>
          </div>
          <div className="admin-kpi-card">
            <span>Assigned Properties</span>
            <strong className="kpi-green">{assignedCount}</strong>
            <small>Handled in-app by assigned agents</small>
          </div>
          <div className="admin-kpi-card">
            <span>Awaiting Assignment</span>
            <strong className="kpi-amber">{unassignedCount}</strong>
            <small>Requires Owner / Admin assignment</small>
          </div>
          <div className="admin-kpi-card">
            <span>Registered In-App Agents</span>
            <strong>{agents.length}</strong>
            <small>Web-app-only communication enforced</small>
          </div>
        </section>

        {activeTab === "assignments" && (
          <section className="admin-section">
            <div className="admin-section-toolbar">
              <div>
                <h1>Owner / Admin Property Agent Assignment</h1>
                <p>
                  Only the Web App Owner or Admin can assign or reassign agents
                  to properties. Buyers and renters contact the assigned agent
                  exclusively inside the ZEK Web App.
                </p>
              </div>

              <div className="admin-filter-row">
                <div className="admin-filter-pills">
                  {(["All", "Unassigned", "Assigned"] as const).map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      className={assignmentFilter === tab ? "active" : ""}
                      onClick={() => setAssignmentFilter(tab)}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
                <input
                  type="search"
                  className="admin-search-input"
                  placeholder="Search property or agent..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            <div className="admin-assignment-grid">
              {filteredProperties.map((property) => (
                <article key={property.id} className="admin-property-card">
                  <div className="admin-card-media">
                    <img src={property.image} alt={property.title} />
                    <span
                      className={`admin-assign-status ${
                        property.agent ? "assigned" : "unassigned"
                      }`}
                    >
                      {property.agent
                        ? `Assigned: ${property.agent.agentIdNumber}`
                        : "Unassigned"}
                    </span>
                  </div>

                  <div className="admin-card-body">
                    <div className="admin-prop-loc">
                      <PinIcon />
                      <span>{property.location}</span>
                    </div>
                    <h3>{property.title}</h3>
                    <div className="admin-prop-meta">
                      <strong>{property.price}</strong>
                      <span>{property.purpose || "For Sale"}</span>
                      <span>{property.status || "Available"}</span>
                    </div>

                    <div className="admin-assign-box">
                      <label htmlFor={`assign-select-${property.id}`}>
                        Assigned Agent (Admin Control)
                      </label>
                      <select
                        id={`assign-select-${property.id}`}
                        value={property.agent?.id?.toString() || ""}
                        onChange={(e) => handleAssign(property, e.target.value)}
                      >
                        <option value="">
                          — Unassigned (Pending Admin Assignment) —
                        </option>
                        {agents.map((ag) => (
                          <option key={ag.id} value={ag.id}>
                            {ag.name} ({ag.agentIdNumber}) — {ag.role}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="admin-card-actions">
                      <button
                        type="button"
                        className="admin-btn-view"
                        onClick={() => navigate(`/property/${property.id}`)}
                      >
                        View Live &rarr;
                      </button>
                      <button
                        type="button"
                        className="admin-btn-remove"
                        onClick={() => {
                          if (
                            window.confirm(
                              `Remove "${property.title}" from the platform?`,
                            )
                          ) {
                            deleteProperty(property.id)
                            showToast(`Removed "${property.title}"`)
                          }
                        }}
                      >
                        Remove Listing
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {activeTab === "agents" && (
          <section className="admin-section">
            <div className="admin-section-toolbar">
              <div>
                <h1>Registered In-App Agents</h1>
                <p>
                  Agents operate strictly inside the ZEK Web App. Register new
                  agents here and assign them to properties on the Property
                  Assignments tab.
                </p>
              </div>
              <button
                type="button"
                className="admin-add-prop-btn"
                onClick={() => setShowNewAgentForm((v) => !v)}
              >
                {showNewAgentForm
                  ? "Close Form"
                  : "+ Register New In-App Agent"}
              </button>
            </div>

            {showNewAgentForm && (
              <form
                onSubmit={handleRegisterAgent}
                className="admin-new-agent-form"
              >
                <h3>Register New Verified In-App Agent</h3>
                <div className="admin-form-grid">
                  <div className="admin-field-group">
                    <label htmlFor="new-agent-name">Full Name *</label>
                    <input
                      id="new-agent-name"
                      type="text"
                      required
                      placeholder="e.g. Engr. Sola Akintunde"
                      value={newAgentName}
                      onChange={(e) => setNewAgentName(e.target.value)}
                    />
                  </div>
                  <div className="admin-field-group">
                    <label htmlFor="new-agent-role">Role / Title</label>
                    <input
                      id="new-agent-role"
                      type="text"
                      placeholder="e.g. Akure Residential Specialist"
                      value={newAgentRole}
                      onChange={(e) => setNewAgentRole(e.target.value)}
                    />
                  </div>
                  <div className="admin-field-group">
                    <label htmlFor="new-agent-focus">Specialty Focus</label>
                    <input
                      id="new-agent-focus"
                      type="text"
                      placeholder="e.g. Luxury Duplexes & Rentals"
                      value={newAgentFocus}
                      onChange={(e) => setNewAgentFocus(e.target.value)}
                    />
                  </div>
                  <div className="admin-field-group">
                    <label htmlFor="new-agent-zones">
                      Zones (comma-separated)
                    </label>
                    <input
                      id="new-agent-zones"
                      type="text"
                      placeholder="e.g. Alagbaka GRA, Ijapo Estate"
                      value={newAgentZones}
                      onChange={(e) => setNewAgentZones(e.target.value)}
                    />
                  </div>
                  <div className="admin-field-group">
                    <label htmlFor="new-agent-pin">Portal Security PIN</label>
                    <input
                      id="new-agent-pin"
                      type="text"
                      maxLength={8}
                      value={newAgentPin}
                      onChange={(e) => setNewAgentPin(e.target.value)}
                    />
                  </div>
                </div>
                <div className="admin-form-actions">
                  <button type="submit" className="admin-submit-btn">
                    Register In-App Agent &rarr;
                  </button>
                </div>
              </form>
            )}

            <div className="admin-agents-grid">
              {agents.map((ag) => {
                const assignedProps = properties.filter(
                  (p) =>
                    p.agent &&
                    (p.agent.id === ag.id ||
                      p.agent.agentIdNumber === ag.agentIdNumber),
                )
                return (
                  <article key={ag.id} className="admin-agent-card">
                    <div className="admin-agent-top">
                      <img src={ag.avatar} alt={ag.name} />
                      <div>
                        <span className="admin-agent-id">
                          ID: {ag.agentIdNumber} &bull; PIN: {ag.pin}
                        </span>
                        <h3>{ag.name}</h3>
                        <p>{ag.role}</p>
                      </div>
                    </div>

                    <div className="admin-agent-meta">
                      <span>
                        <strong>Focus:</strong> {ag.focus}
                      </span>
                      <span>
                        <strong>Zones:</strong> {ag.zones.join(", ")}
                      </span>
                      <span>
                        <strong>Assigned Properties:</strong>{" "}
                        {assignedProps.length}
                      </span>
                    </div>

                    {assignedProps.length > 0 && (
                      <div className="admin-assigned-chips">
                        {assignedProps.map((prop) => (
                          <div key={prop.id} className="admin-assigned-chip">
                            <span>{prop.title}</span>
                            <button
                              type="button"
                              title="Unassign agent from this property"
                              onClick={() => {
                                assignAgentToProperty(prop.id, null)
                                showToast(
                                  `Unassigned ${ag.name} from "${prop.title}"`,
                                )
                              }}
                            >
                              Unassign
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </article>
                )
              })}
            </div>
          </section>
        )}

        {activeTab === "inquiries" && (
          <section className="admin-section">
            <div className="admin-section-toolbar">
              <div>
                <h1>In-App Client Inquiries</h1>
                <p>
                  Monitor all web-app-only client conversations, assign an agent
                  to unassigned property threads, or reply directly in-app.
                </p>
              </div>
            </div>

            <div className="admin-inquiries-list">
              {messages.map((msg: InquiryMessage) => {
                const linkedProp = msg.propertyId
                  ? properties.find((p) => p.id === msg.propertyId)
                  : undefined
                return (
                  <article key={msg.id} className="admin-inquiry-card">
                    <div className="admin-inq-head">
                      <div>
                        <strong>{msg.clientName}</strong>
                        <span className="admin-inq-badge">{msg.type}</span>
                        <span className="admin-inq-status">{msg.status}</span>
                      </div>
                      <small>
                        Property:{" "}
                        <b>{msg.propertyTitle || "General Inquiry"}</b>
                      </small>
                    </div>

                    <p className="admin-inq-body">{msg.message}</p>

                    <div className="admin-inq-assign-row">
                      <span>
                        Assigned Agent:{" "}
                        <strong>
                          {linkedProp?.agent
                            ? `${linkedProp.agent.name} (${linkedProp.agent.agentIdNumber})`
                            : "Unassigned"}
                        </strong>
                      </span>

                      {linkedProp && (
                        <select
                          aria-label={`Assign agent for ${linkedProp.title}`}
                          value={linkedProp.agent?.id?.toString() || ""}
                          onChange={(e) =>
                            handleAssign(linkedProp, e.target.value)
                          }
                        >
                          <option value="">— Unassigned —</option>
                          {agents.map((ag) => (
                            <option key={ag.id} value={ag.id}>
                              {ag.name} ({ag.agentIdNumber})
                            </option>
                          ))}
                        </select>
                      )}
                    </div>

                    {msg.replies && msg.replies.length > 0 && (
                      <div className="admin-inq-replies">
                        {msg.replies.map((rep) => (
                          <div key={rep.id} className="admin-inq-reply-item">
                            <strong>
                              {rep.sender === "client"
                                ? msg.clientName
                                : "Agent"}
                              :
                            </strong>{" "}
                            <span>{rep.text}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="admin-inq-reply-bar">
                      <input
                        type="text"
                        placeholder="Send an in-app response..."
                        value={replyDrafts[msg.id] || ""}
                        onChange={(e) =>
                          setReplyDrafts((prev) => ({
                            ...prev,
                            [msg.id]: e.target.value,
                          }))
                        }
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const txt = replyDrafts[msg.id] || ""
                          if (!txt.trim()) return
                          replyToMessage(msg.id, txt.trim(), "agent")
                          setReplyDrafts((prev) => ({ ...prev, [msg.id]: "" }))
                          showToast("In-app reply sent")
                        }}
                      >
                        Send In-App Reply
                      </button>
                    </div>
                  </article>
                )
              })}
            </div>
          </section>
        )}
      </main>

      <UploadHouseModal
        isOpen={uploadModalOpen}
        allowAgentAssignment={true}
        onClose={() => setUploadModalOpen(false)}
        onSuccess={(created) => {
          showToast(`Added "${created.title}"`)
        }}
      />
    </div>
  )
}
