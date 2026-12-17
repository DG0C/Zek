import { useState } from "react"
import { ShieldIcon } from "../common/Icons"
import { useProperties } from "../../context/PropertyContext"

export default function ContactInquiryForm() {
  const { addMessage } = useProperties()

  const [inquirySent, setInquirySent] = useState(false)
  const [clientName, setClientName] = useState("")
  const [clientPhone, setClientPhone] = useState("")
  const [clientEmail, setClientEmail] = useState("")
  const [inquiryType, setInquiryType] = useState("Property Inspection")
  const [preferredZone, setPreferredZone] = useState("Alagbaka GRA")
  const [clientMessage, setClientMessage] = useState("")

  const handleSubmitInquiry = (e: React.FormEvent) => {
    e.preventDefault()
    if (!clientName || !clientPhone) return

    addMessage({
      clientName,
      clientPhone,
      clientEmail,
      type: inquiryType.toLowerCase().includes("rent")
        ? "rent"
        : inquiryType.toLowerCase().includes("buy")
          ? "buy"
          : inquiryType.toLowerCase().includes("inspection")
            ? "inspection"
            : "general",
      preferredZone,
      message:
        clientMessage ||
        `Consultation request for ${inquiryType} in ${preferredZone}.`,
    })

    setInquirySent(true)
  }

  return (
    <section className="contact-form-section">
      <div className="form-container-card">
        <div className="form-intro">
          <span className="form-kicker">Corporate Support Desk</span>
          <h2>Send an Inquiry to ZEK Corporate Support</h2>
          <p>
            Submit corporate, account, or legal verification enquiries to ZEK
            headquarters in Alagbaka. Responses are tracked inside your ZEK Web
            App Portal Inbox.
          </p>

          <div className="form-guarantees">
            <div className="guarantee-item">
              <ShieldIcon />
              <div>
                <strong>100% Free Inspection Service</strong>
                <p>No agent fees, no inspection charge, no surprises.</p>
              </div>
            </div>
            <div className="guarantee-item">
              <ShieldIcon />
              <div>
                <strong>Verified Legal Documentation</strong>
                <p>Every home reviewed by our legal team in Ondo State.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="form-wrapper">
          {inquirySent ? (
            <div className="form-success-box">
              <svg
                fill="none"
                height="32"
                stroke="#10b981"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2.2"
                viewBox="0 0 24 24"
                width="32"
              >
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
              <h3>Thank you, {clientName}!</h3>
              <p>
                Your corporate support request regarding <b>{inquiryType}</b> in{" "}
                <b>{preferredZone}</b> has been logged. All responses will
                appear directly inside your ZEK Web App Portal Inbox.
              </p>
              <button
                type="button"
                className="new-inquiry-btn"
                onClick={() => {
                  setInquirySent(false)
                  setClientMessage("")
                }}
              >
                Submit Another Inquiry
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmitInquiry}
              className="general-inquiry-form"
            >
              <div className="form-two-col">
                <div className="field-group">
                  <label htmlFor="user-name">Your Full Name *</label>
                  <input
                    id="user-name"
                    placeholder="e.g. Babatunde Adeleke"
                    required
                    type="text"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                  />
                </div>

                <div className="field-group">
                  <label htmlFor="user-phone">Contact Phone Number *</label>
                  <input
                    id="user-phone"
                    placeholder="e.g. 0803 214 5590"
                    required
                    type="tel"
                    value={clientPhone}
                    onChange={(e) => setClientPhone(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-two-col">
                <div className="field-group">
                  <label htmlFor="user-email">Email Address</label>
                  <input
                    id="user-email"
                    placeholder="e.g. name@example.com"
                    type="email"
                    value={clientEmail}
                    onChange={(e) => setClientEmail(e.target.value)}
                  />
                </div>

                <div className="field-group">
                  <label htmlFor="inquiry-type">Inquiry Purpose</label>
                  <select
                    id="inquiry-type"
                    value={inquiryType}
                    onChange={(e) => setInquiryType(e.target.value)}
                  >
                    <option>Property Inspection</option>
                    <option>Buying / Real Estate Investment</option>
                    <option>Renting a Residence</option>
                    <option>Listing My Akure Property on ZEK</option>
                    <option>Legal Title &amp; Deed Verification</option>
                  </select>
                </div>
              </div>

              <div className="field-group">
                <label htmlFor="pref-zone">Preferred Akure Neighborhood</label>
                <select
                  id="pref-zone"
                  value={preferredZone}
                  onChange={(e) => setPreferredZone(e.target.value)}
                >
                  <option>Alagbaka GRA</option>
                  <option>Ijapo Estate</option>
                  <option>Oda Road</option>
                  <option>Akure Central / Oba Adesida</option>
                  <option>Ijoka Axis</option>
                  <option>Ilesha Garage / Expressway</option>
                  <option>All Areas in Akure</option>
                </select>
              </div>

              <div className="field-group">
                <label htmlFor="user-message">
                  Your Message or Requirements
                </label>
                <textarea
                  id="user-message"
                  placeholder="Tell us what you're looking for (e.g., budget range, number of bedrooms, moving timeline)..."
                  rows={3}
                  value={clientMessage}
                  onChange={(e) => setClientMessage(e.target.value)}
                />
              </div>

              <button className="inquiry-submit-btn" type="submit">
                Send Inquiry to ZEK Desk
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
