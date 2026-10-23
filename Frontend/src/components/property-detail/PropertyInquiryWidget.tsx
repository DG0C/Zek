import { useState, useEffect } from "react"
import { ShieldIcon } from "../common/Icons"
import { useProperties } from "../../context/PropertyContext"
import type { Property } from "../../types"

interface PropertyInquiryWidgetProps {
  property: Property
}

export default function PropertyInquiryWidget({
  property,
}: PropertyInquiryWidgetProps) {
  const { addMessage, bookTour, currentUser } = useProperties()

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
      agentName: property.agent?.name || "Engr. Damilola Alabi",
      agentPhone: property.agent?.phone || "+234 803 214 5590",
      agentAvatar:
        property.agent?.avatar ||
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=80&w=200",
      meetingPoint:
        tourType === "Live Video Tour"
          ? "WhatsApp / Google Meet Live Video"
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

  const agentPhone = property.agent?.phone || "+234 803 214 5590"
  const cleanPhone = agentPhone.replace(/\D/g, "")
  const whatsappUrl = `https://wa.me/${cleanPhone || "2348032145590"}?text=Hello%20ZEK%2C%20I%20am%20interested%20in%20inspecting%20${encodeURIComponent(
    property.title,
  )}%20(${encodeURIComponent(property.location)})%20listed%20at%20${encodeURIComponent(
    property.price,
  )}.`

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

        {/* Assigned Agent Box */}
        {property.agent && (
          <div className="sidebar-agent-card">
            <img
              alt={property.agent.name}
              className="agent-avatar"
              src={property.agent.avatar}
            />
            <div className="agent-text-wrap">
              <span className="agent-badge">Assigned Verified Agent</span>
              <h4>{property.agent.name}</h4>
              <p>{property.agent.role}</p>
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
                  Choose physical walkthrough at the property or a live WhatsApp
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
                    been booked and synchronized with your Buyer/Renter Portal.
                    Our Akure agent will call you at <b>{clientPhone}</b> to
                    finalize details.
                  </p>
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
                      Phone / WhatsApp Number *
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
                    been delivered to {property.agent?.name || "our agent"}.
                  </p>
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
                    <label htmlFor="msg-phone">Phone / WhatsApp Number *</label>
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

        {/* Direct Instant Actions: WhatsApp & Call */}
        <div className="sidebar-quick-actions">
          <a
            className="whatsapp-btn"
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            title="Chat directly on WhatsApp"
          >
            <svg fill="currentColor" height="17" viewBox="0 0 24 24" width="17">
              <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm5.79 14.05c-.24.67-1.39 1.29-1.93 1.37-.51.08-1.18.12-3.39-.77-2.63-1.07-4.32-3.77-4.45-3.95-.13-.18-1.07-1.42-1.07-2.71 0-1.29.68-1.92.92-2.18.24-.26.53-.33.7-.33.18 0 .35 0 .5.01.16.01.37-.06.58.44.22.52.74 1.8.8 1.93.07.13.11.29.02.46-.09.18-.13.29-.26.44-.13.15-.28.34-.4.46-.13.13-.26.27-.11.53.15.26.67 1.1 1.44 1.78.99.88 1.83 1.15 2.09 1.28.26.13.42.11.57-.07.15-.18.66-.77.84-1.03.18-.26.35-.22.59-.13.24.09 1.54.73 1.8.86.26.13.44.2.5.31.07.11.07.64-.17 1.31z" />
            </svg>
            <span>Chat on WhatsApp</span>
          </a>

          <a
            className="call-btn"
            href={`tel:${cleanPhone || "+2348032145590"}`}
            title="Call assigned agent directly"
          >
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
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            <span>Call Agent</span>
          </a>
        </div>

        {/* Protection & Free Service Guarantee */}
        <div className="sidebar-guarantee-note">
          <ShieldIcon />
          <span>
            <strong>ZEK Direct Guarantee &bull; 0% Extra Commission</strong>
            Deal directly with certified Akure agents with zero agency fee
            surprises.
          </span>
        </div>
      </div>
    </aside>
  )
}
