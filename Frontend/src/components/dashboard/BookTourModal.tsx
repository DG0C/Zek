import { useState, useEffect, type FormEvent } from "react"
import { useProperties } from "../../context/PropertyContext"
import type { TourType } from "../../types/buyer-renter"

function getLocalDateOffset(daysFromToday: number): string {
  const date = new Date()
  date.setDate(date.getDate() + daysFromToday)
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, "0")
  const day = String(date.getDate()).padStart(2, "0")
  return `${year}-${month}-${day}`
}

interface BookTourModalProps {
  isOpen: boolean
  onClose: () => void
  initialPropertyId?: number
}

export default function BookTourModal({
  isOpen,
  onClose,
  initialPropertyId,
}: BookTourModalProps) {
  const { properties, bookTour } = useProperties()

  const defaultProp =
    properties.find((p) => p.id === initialPropertyId) || properties[0]

  const [selectedPropertyId, setSelectedPropertyId] = useState<number>(
    defaultProp?.id || 1,
  )
  const [tourType, setTourType] = useState<TourType>("Physical Walkthrough")
  const [tourDate, setTourDate] = useState(() => getLocalDateOffset(3))
  const [tourTime, setTourTime] = useState("11:00 AM")
  const [notes, setNotes] = useState("")
  const [isSuccess, setIsSuccess] = useState(false)

  useEffect(() => {
    if (isOpen) {
      const matched =
        properties.find((p) => p.id === initialPropertyId) || properties[0]
      if (matched) setSelectedPropertyId(matched.id)
    }
  }, [isOpen, initialPropertyId, properties])

  if (!isOpen) return null

  const targetProperty =
    properties.find((p) => p.id === selectedPropertyId) || properties[0]

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!targetProperty) return

    bookTour({
      propertyId: targetProperty.id,
      propertyTitle: targetProperty.title,
      propertyLocation: targetProperty.location,
      propertyPrice: targetProperty.price,
      propertyImage: targetProperty.image,
      purpose: targetProperty.purpose || "For Sale",
      tourType,
      date: new Date(`${tourDate}T12:00:00`).toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
      time: tourTime,
      agentName: targetProperty.agent?.name || "Pending Admin Assignment",
      agentAvatar: targetProperty.agent?.avatar || "/zek-brand-logo.png",
      meetingPoint:
        tourType === "Physical Walkthrough"
          ? `${targetProperty.location} (Front Security Gate)`
          : "ZEK Web App Live Video Session",
      notes: notes.trim() || undefined,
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
            <span className="modal-badge">Akure Property Inspection</span>
            <h2>Schedule a Home Tour</h2>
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

        {properties.length === 0 ? (
          <div style={{ padding: "24px 4px", textAlign: "center" }}>
            <p
              style={{ margin: "0 0 16px", color: "#5f655c", fontSize: "13px" }}
            >
              No properties are available to schedule an inspection yet.
            </p>
            <button type="button" className="btn-secondary" onClick={onClose}>
              Close
            </button>
          </div>
        ) : isSuccess ? (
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
            <h3>Inspection Scheduled!</h3>
            <p>
              Your tour for <strong>{targetProperty?.title}</strong> is
              confirmed. The assigned agent has been notified.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="tour-form">
            <div className="form-group">
              <label htmlFor="propertySelect">Select Property in Akure</label>
              <select
                id="propertySelect"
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
              <label>Tour Format</label>
              <div className="radio-pill-group">
                <button
                  type="button"
                  className={
                    tourType === "Physical Walkthrough" ? "active" : ""
                  }
                  onClick={() => setTourType("Physical Walkthrough")}
                >
                  <svg
                    fill="none"
                    height="16"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    width="16"
                  >
                    <path d="M12 2a8 8 0 0 0-8 8c0 5 8 12 8 12s8-7 8-12a8 8 0 0 0-8-8z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  Physical Walkthrough
                </button>
                <button
                  type="button"
                  className={tourType === "Live Video Tour" ? "active" : ""}
                  onClick={() => setTourType("Live Video Tour")}
                >
                  <svg
                    fill="none"
                    height="16"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    width="16"
                  >
                    <polygon points="23 7 16 12 23 17 23 7" />
                    <rect height="14" rx="2" ry="2" width="14" x="1" y="5" />
                  </svg>
                  Live Video Walkthrough
                </button>
              </div>
            </div>

            <div className="form-row-two">
              <div className="form-group">
                <label htmlFor="tourDate">Preferred Date</label>
                <input
                  id="tourDate"
                  type="date"
                  value={tourDate}
                  min={getLocalDateOffset(0)}
                  onChange={(e) => setTourDate(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="tourTime">Preferred Time</label>
                <select
                  id="tourTime"
                  value={tourTime}
                  onChange={(e) => setTourTime(e.target.value)}
                >
                  <option value="09:00 AM">09:00 AM - Morning</option>
                  <option value="11:00 AM">11:00 AM - Midday</option>
                  <option value="02:00 PM">02:00 PM - Afternoon</option>
                  <option value="04:30 PM">04:30 PM - Evening</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="tourNotes">Special Inquiries or Questions</label>
              <textarea
                id="tourNotes"
                rows={2}
                placeholder="e.g. Can we test water pressure, inspect inverter setup, verify title documents..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>

            {targetProperty &&
              (targetProperty.agent ? (
                <div className="modal-assigned-agent">
                  <img
                    src={targetProperty.agent.avatar}
                    alt={targetProperty.agent.name}
                    className="modal-agent-avatar"
                  />
                  <div>
                    <small>Assigned by ZEK Admin</small>
                    <strong>{targetProperty.agent.name}</strong>
                    <span>Contact via ZEK Web App Only</span>
                  </div>
                </div>
              ) : (
                <div className="modal-assigned-agent">
                  <img
                    src="/zek-brand-logo.png"
                    alt="ZEK Desk"
                    className="modal-agent-avatar"
                  />
                  <div>
                    <small>Agent Assignment</small>
                    <strong>Pending Admin Assignment</strong>
                    <span>
                      Agent will be assigned by ZEK Web App Owner / Admin
                    </span>
                  </div>
                </div>
              ))}

            <div className="modal-actions">
              <button type="button" className="btn-cancel" onClick={onClose}>
                Cancel
              </button>
              <button type="submit" className="btn-submit">
                Confirm Inspection Booking &rarr;
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
