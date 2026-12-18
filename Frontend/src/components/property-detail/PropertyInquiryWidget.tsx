import { useState, useEffect } from "react"
import { ShieldIcon } from "../common/Icons"
import { useProperties } from "../../context/PropertyContext"
import { useRouter } from "../../context/RouterContext"
import type { Property } from "../../types"

interface RequestedWidgetTab {
  tab: "inspection" | "message"
  seq: number
}

interface PropertyInquiryWidgetProps {
  property: Property
  requestedTab?: RequestedWidgetTab | null
}

export default function PropertyInquiryWidget({
  property,
  requestedTab,
}: PropertyInquiryWidgetProps) {
  const { addMessage, bookTour, currentUser } = useProperties()
  const { navigate } = useRouter()

  const [sidebarTab, setSidebarTab] = useState<"inspection" | "message">(
    "inspection",
  )
  const [tourType, setTourType] =
    useState<"Physical Walkthrough" | "Live Video Tour">("Physical Walkthrough")
  const [inspectionDate, setInspectionDate] = useState("")
  const [inspectionTime, setInspectionTime] = useState("Morning (10:00 AM)")
  const [clientName, setClientName] = useState("")
  const [clientPhone, setClientPhone] = useState("")
  const [clientEmail, setClientEmail] = useState("")
  const [clientMessage, setClientMessage] = useState("")
  const [inquiryType, setInquiryType] = useState<"buy" | "rent">(
    property.purpose === "For Rent" ? "rent" : "buy",
  )
  const [inspectionBooked, setInspectionBooked] = useState(false)
  const [messageSent, setMessageSent] = useState(false)

  // Autofill with logged in user if available
  useEffect(() => {
    if (currentUser) {
      if (!clientName && currentUser.name) setClientName(currentUser.name)
      if (!clientEmail && currentUser.email) setClientEmail(currentUser.email)
    }
  }, [currentUser])

  useEffect(() => {
    if (requestedTab) {
      setSidebarTab(requestedTab.tab)
    }
  }, [requestedTab])

  const handleBookInspection = (e: React.FormEvent) => {
    e.preventDefault()
    if (!clientName || !clientPhone) return

    addMessage({
      propertyId: property.id,
      propertyTitle: property.title,
      clientName,
      clientPhone,
      clientEmail,
      type: "inspection",
      preferredDate: inspectionDate,
      preferredTime: inspectionTime,
      preferredZone: property.location,
      budget: property.price,
      message: `Inspection request for ${property.title} scheduled for ${
        inspectionDate || "earliest date"
      } (${inspectionTime}). Type: ${tourType}.`,
    })

    bookTour({
      propertyId: property.id,
      propertyTitle: property.title,
      propertyLocation: property.location,
      propertyPrice: property.price,
      propertyImage: property.image,
      purpose: property.purpose || "For Sale",
      tourType,
      date: inspectionDate || "Upcoming Weekday",
      time: inspectionTime,
      agentName: property.agent?.name || "Pending Admin Assignment",
      agentAvatar: property.agent?.avatar || "/zek-brand-logo.png",
      meetingPoint:
        tourType === "Live Video Tour"
          ? "ZEK Web App Live Video Session"
          : `${property.location} (Main Entrance Gate)`,
      notes: `Booked by ${clientName} (${clientPhone}) - ${tourType}`,
    })

    setInspectionBooked(true)
  }

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault()
    if (!clientName || !clientPhone) return

    addMessage({
      propertyId: property.id,
      propertyTitle: property.title,
      clientName,
      clientPhone,
      clientEmail,
      type: inquiryType,
      preferredZone: property.location,
      budget: property.price,
      message:
        clientMessage ||
        `Prospective client interested in ${
          inquiryType === "rent" ? "renting" : "purchasing"
        } ${property.title}.`,
    })

    setMessageSent(true)
  }

  return (
    <aside className="detail-sidebar-col" id="booking-widget">
      <div className="detail-sticky-card">
        {/* Price & Annual Yield Header */}
        <div className="sidebar-price-header">
          <div>
            <div className="sidebar-purpose-tag">
              <span className="live-dot" />
              {property.purpose === "For Rent"
                ? "Available for Rent"
                : "Available for Sale"}
            </div>
            <div className="sidebar-price">{property.price}</div>
          </div>
          <div className="sidebar-yield-pill">
            <span>Est. Return</span>
            <strong>{property.yield}</strong>
          </div>
        </div>

        {/* Assigned Agent Box (Assigned by Owner/Admin Only, In-App Contact Only) */}
        {property.agent ? (
          <div className="sidebar-agent-card">
            <img
              alt={property.agent.name}
              className="agent-avatar"
              src={property.agent.avatar}
            />
            <div className="agent-text-wrap">
              <span className="agent-badge">
                Assigned by ZEK Admin &bull; In-App Only
              </span>
              <h4>{property.agent.name}</h4>
              <p>{property.agent.role}</p>
            </div>
          </div>
        ) : (
          <div className="sidebar-agent-card">
            <img
              alt="ZEK Desk"
              className="agent-avatar"
              src="/zek-brand-logo.png"
            />
            <div className="agent-text-wrap">
              <span className="agent-badge">Awaiting Admin Assignment</span>
              <h4>ZEK Property Desk</h4>
              <p>
                An agent will be assigned by the Web App Owner/Admin. Inquiries
                are queued in-app.
              </p>
            </div>
          </div>
        )}

        {/* Inspection or Direct Message Form */}
        <div className="inspection-booking-box">
          <div className="sidebar-tab-toggle" role="tablist">
            <button
              type="button"
              className={`sidebar-tab-btn ${
                sidebarTab === "inspection" ? "active" : ""
              }`}
              onClick={() => setSidebarTab("inspection")}
              role="tab"
              aria-selected={sidebarTab === "inspection"}
            >
              Schedule Inspection
            </button>
            <button
              type="button"
              className={`sidebar-tab-btn ${
                sidebarTab === "message" ? "active" : ""
              }`}
              onClick={() => setSidebarTab("message")}
              role="tab"
              aria-selected={sidebarTab === "message"}
            >
              Message Agent
            </button>
          </div>

          {sidebarTab === "inspection" ? (
            <>
              <div className="inspection-intro">
                <h3>Schedule a Free Property Tour</h3>
                <p>
                  Choose a physical walkthrough at the property or a live in-app
                  video inspection.
                </p>
              </div>

              {inspectionBooked ? (
                <div className="inspection-success-card">
                  <div className="success-icon-wrap">
                    <svg
                      fill="none"
                      height="24"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2.4"
                      viewBox="0 0 24 24"
                      width="24"
                    >
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                  </div>
                  <h4>Inspection Confirmed &amp; Logged!</h4>
                  <p>
                    Thank you, {clientName}. Your {tourType.toLowerCase()} has
                    been booked in your Buyer/Renter Portal. Your assigned agent
                    will respond exclusively inside your ZEK Web App Inbox.
                  </p>
                  <button
                    type="button"
                    className="booking-submit-btn"
                    style={{ width: "100%", marginBottom: "10px" }}
                    onClick={() => navigate("/dashboard?tab=Inquiries")}
                  >
                    Open Web App Inbox &rarr;
                  </button>
                  <button
                    type="button"
                    className="reset-booking-btn"
                    onClick={() => setInspectionBooked(false)}
                  >
                    Schedule Another Time
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleBookInspection}
                  className="inspection-form"
                >
                  {/* Tour Type Selector */}
                  <div className="form-group">
                    <label>Inspection Mode</label>
                    <div className="tour-type-toggle">
                      <button
                        type="button"
                        className={`type-btn ${
                          tourType === "Physical Walkthrough" ? "active" : ""
                        }`}
                        onClick={() => setTourType("Physical Walkthrough")}
                      >
                        🚗 In-Person Walkthrough
                      </button>
                      <button
                        type="button"
                        className={`type-btn ${
                          tourType === "Live Video Tour" ? "active" : ""
                        }`}
                        onClick={() => setTourType("Live Video Tour")}
                      >
                        📱 Live Video Tour
                      </button>
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="client-name">Your Full Name *</label>
                    <input
                      id="client-name"
                      type="text"
                      placeholder="e.g. Babatunde Adeleke"
                      required
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="client-phone">
                      Account Contact Number *
                    </label>
                    <input
                      id="client-phone"
                      type="tel"
                      placeholder="e.g. 0803 214 5590"
                      required
                      value={clientPhone}
                      onChange={(e) => setClientPhone(e.target.value)}
                    />
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="insp-date">Preferred Date</label>
                      <input
                        id="insp-date"
                        type="date"
                        value={inspectionDate}
                        onChange={(e) => setInspectionDate(e.target.value)}
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="insp-time">Time Slot</label>
                      <select
                        id="insp-time"
                        value={inspectionTime}
                        onChange={(e) => setInspectionTime(e.target.value)}
                      >
                        <option>Morning (10:00 AM)</option>
                        <option>Mid-Day (12:30 PM)</option>
                        <option>Afternoon (2:30 PM)</option>
                        <option>Late Afternoon (4:30 PM)</option>
                        <option>Saturday (11:00 AM)</option>
                      </select>
                    </div>
                  </div>

                  <button type="submit" className="booking-submit-btn">
                    <span>Confirm Inspection Booking</span>
                    <svg
                      fill="none"
                      height="14"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                      width="14"
                    >
                      <line x1="5" x2="19" y1="12" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </button>
                </form>
              )}
            </>
          ) : (
            <>
              <div className="inspection-intro">
                <h3>Direct Message to Agent</h3>
                <p>
                  Send a message about buying or renting this house. The agent
                  will receive it in their dashboard immediately.
                </p>
              </div>

              {messageSent ? (
                <div className="inspection-success-card">
                  <div className="success-icon-wrap">
                    <svg
                      fill="none"
                      height="24"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2.4"
                      viewBox="0 0 24 24"
                      width="24"
                    >
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                  </div>
                  <h4>Message Delivered to Agent!</h4>
                  <p>
                    Your inquiry regarding{" "}
                    <b>{inquiryType === "rent" ? "Rentals" : "Purchase"}</b> has
                    been delivered to{" "}
                    {property.agent?.name || "the assigned agent queue"} inside
                    the ZEK Web App.
                  </p>
                  <button
                    type="button"
                    className="booking-submit-btn"
                    style={{ width: "100%", marginBottom: "10px" }}
                    onClick={() => navigate("/dashboard?tab=Inquiries")}
                  >
                    View Conversation in Portal &rarr;
                  </button>
                  <button
                    type="button"
                    className="reset-booking-btn"
                    onClick={() => setMessageSent(false)}
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSendMessage} className="inspection-form">
                  <div className="form-group">
                    <label>Inquiry Intent</label>
                    <div className="inquiry-intent-pills">
                      <button
                        type="button"
                        className={`intent-pill ${
                          inquiryType === "buy" ? "active" : ""
                        }`}
                        onClick={() => setInquiryType("buy")}
                      >
                        Interested in Buying
                      </button>
                      <button
                        type="button"
                        className={`intent-pill ${
                          inquiryType === "rent" ? "active" : ""
                        }`}
                        onClick={() => setInquiryType("rent")}
                      >
                        Interested in Renting
                      </button>
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="msg-name">Your Full Name *</label>
                    <input
                      id="msg-name"
                      type="text"
                      placeholder="e.g. Babatunde Adeleke"
                      required
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="msg-phone">Account Contact Number *</label>
                    <input
                      id="msg-phone"
                      type="tel"
                      placeholder="e.g. 0803 214 5590"
                      required
                      value={clientPhone}
                      onChange={(e) => setClientPhone(e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="msg-email">Email Address (Optional)</label>
                    <input
                      id="msg-email"
                      type="email"
                      placeholder="e.g. client@gmail.com"
                      value={clientEmail}
                      onChange={(e) => setClientEmail(e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="msg-text">Your Inquiry Message</label>
                    <textarea
                      id="msg-text"
                      rows={3}
                      placeholder="Tell the agent what you are looking for (payment milestones, lease period, move-in date)..."
                      value={clientMessage}
                      onChange={(e) => setClientMessage(e.target.value)}
                    />
                  </div>

                  <button type="submit" className="booking-submit-btn">
                    <span>Send Inquiry to Agent</span>
                    <svg
                      fill="none"
                      height="14"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                      width="14"
                    >
                      <line x1="5" x2="19" y1="12" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </button>
                </form>
              )}
            </>
          )}
        </div>

        {/* In-App Only Quick Actions */}
        <div className="sidebar-quick-actions">
          <button
            type="button"
            className="call-btn"
            onClick={() => setSidebarTab("message")}
            title="Message assigned agent inside the ZEK Web App"
          >
            <span>Message in Web App</span>
          </button>

          <button
            type="button"
            className="call-btn"
            onClick={() => navigate("/dashboard?tab=Inquiries")}
            title="Open your Buyer & Renter Portal inbox"
          >
            <span>Open Portal Inbox</span>
          </button>
        </div>

        {/* Protection & Web-App-Only Contact Guarantee */}
        <div className="sidebar-guarantee-note">
          <ShieldIcon />
          <span>
            <strong>In-App Agent Protection &bull; Web App Contact Only</strong>
            Agents are assigned by ZEK Admin and contacted exclusively through
            the ZEK Web App.
          </span>
        </div>
      </div>
    </aside>
  )
}
