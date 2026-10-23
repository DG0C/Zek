import { useState, type FormEvent } from "react"
import { useProperties } from "../../context/PropertyContext"
import type { ApplicationType } from "../../types/buyer-renter"

interface SubmitApplicationModalProps {
  isOpen: boolean
  onClose: () => void
  initialPropertyId?: number
}

export default function SubmitApplicationModal({
  isOpen,
  onClose,
  initialPropertyId,
}: SubmitApplicationModalProps) {
  const { properties, submitApplication } = useProperties()

  const defaultProp =
    properties.find((p) => p.id === initialPropertyId) || properties[0]

  const [selectedPropertyId, setSelectedPropertyId] = useState<number>(
    defaultProp?.id || 1,
  )
  const [appType, setAppType] = useState<ApplicationType>(
    defaultProp?.purpose === "For Rent" ? "Tenancy Lease" : "Purchase Offer",
  )
  const [monthlyIncome, setMonthlyIncome] = useState("₦850,000")
  const [moveInDate, setMoveInDate] = useState("2026-11-15")
  const [proposedOffer, setProposedOffer] = useState("")
  const [notes, setNotes] = useState("")
  const [isSuccess, setIsSuccess] = useState(false)

  if (!isOpen) return null

  const targetProperty =
    properties.find((p) => p.id === selectedPropertyId) || properties[0]

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!targetProperty) return

    submitApplication({
      propertyId: targetProperty.id,
      propertyTitle: targetProperty.title,
      propertyLocation: targetProperty.location,
      propertyImage: targetProperty.image,
      amount:
        proposedOffer.trim() ||
        (appType === "Tenancy Lease"
          ? targetProperty.price
          : `${targetProperty.price} (Full Offer)`),
      type: appType,
      submittedDate: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
      agentName: targetProperty.agent?.name || "Engr. Damilola Alabi",
      agentPhone: targetProperty.agent?.phone || "+234 803 214 5590",
      agentAvatar:
        targetProperty.agent?.avatar ||
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=80&w=200",
      monthlyIncome: monthlyIncome.trim() || undefined,
      moveInDate: moveInDate || undefined,
      documentsSubmitted: [
        "Government ID (NIN / Voter's Card)",
        "Proof of Income / Bank Statement",
        "ZEK Tenant KYC Verification",
      ],
    })

    setIsSuccess(true)
    setTimeout(() => {
      setIsSuccess(false)
      onClose()
    }, 1400)
  }

  return (
    <div
      className="modal-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div className="tour-modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <span className="modal-badge">Application Center</span>
            <h2>Submit Application / Offer</h2>
          </div>
          <button
            aria-label="Close modal"
            className="modal-close-btn"
            onClick={onClose}
            type="button"
          >
            &times;
          </button>
        </div>

        {isSuccess ? (
          <div className="modal-success-state">
            <div className="success-icon-bubble">
              <svg
                fill="none"
                height="28"
                stroke="currentColor"
                strokeWidth="2.5"
                viewBox="0 0 24 24"
                width="28"
              >
                <path
                  d="M20 6L9 17l-5-5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <h3>Application Received!</h3>
            <p>
              Your {appType.toLowerCase()} for{" "}
              <strong>{targetProperty?.title}</strong> is now Under Review. The
              agent will contact you within 24 hours.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="tour-form">
            <div className="form-group">
              <label htmlFor="appPropertySelect">Target Property</label>
              <select
                id="appPropertySelect"
                value={selectedPropertyId}
                onChange={(e) => setSelectedPropertyId(Number(e.target.value))}
              >
                {properties.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.title} ({p.location}) — {p.price} [
                    {p.purpose || "For Sale"}]
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Application Type</label>
              <div className="radio-pill-group">
                <button
                  type="button"
                  className={appType === "Tenancy Lease" ? "active" : ""}
                  onClick={() => setAppType("Tenancy Lease")}
                >
                  Tenancy Lease (Rent)
                </button>
                <button
                  type="button"
                  className={appType === "Purchase Offer" ? "active" : ""}
                  onClick={() => setAppType("Purchase Offer")}
                >
                  Purchase Offer (Buy)
                </button>
              </div>
            </div>

            <div className="form-row-two">
              <div className="form-group">
                <label htmlFor="appAmount">Proposed Price / Rent</label>
                <input
                  id="appAmount"
                  type="text"
                  placeholder={
                    targetProperty
                      ? `e.g. ${targetProperty.price}`
                      : "e.g. ₦3,000,000 / yr"
                  }
                  value={proposedOffer}
                  onChange={(e) => setProposedOffer(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label htmlFor="appDate">Target Move-in / Closing Date</label>
                <input
                  id="appDate"
                  type="date"
                  value={moveInDate}
                  min={new Date().toISOString().split("T")[0]}
                  onChange={(e) => setMoveInDate(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="appIncome">
                Estimated Monthly Income / Budget
              </label>
              <input
                id="appIncome"
                type="text"
                placeholder="e.g. ₦1,200,000 / month"
                value={monthlyIncome}
                onChange={(e) => setMonthlyIncome(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="appNotes">Additional Terms / Notes</label>
              <textarea
                id="appNotes"
                rows={2}
                placeholder="Specify preferred lease term (1 or 2 years), payment schedule, or purchase conditions..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>

            <div className="modal-actions">
              <button type="button" className="btn-cancel" onClick={onClose}>
                Cancel
              </button>
              <button type="submit" className="btn-submit">
                Submit Application &rarr;
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
