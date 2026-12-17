import { useState } from "react"
import { useProperties } from "../../context/PropertyContext"
import { useRouter } from "../../context/RouterContext"
import type { TourBooking } from "../../types/buyer-renter"

interface ScheduledToursSectionProps {
  onOpenBookTour: () => void
  onMessageAgent?: (propertyId: number) => void
}

export default function ScheduledToursSection({
  onOpenBookTour,
  onMessageAgent,
}: ScheduledToursSectionProps) {
  const { tours, cancelTour } = useProperties()
  const { navigate } = useRouter()
  const [filter, setFilter] = useState<"All" | "Upcoming" | "Past">("All")
  const [cancellingId, setCancellingId] = useState<string | null>(null)

  const filteredTours = tours.filter((t) => {
    if (filter === "Upcoming")
      return t.status === "Confirmed" || t.status === "Pending"
    if (filter === "Past")
      return t.status === "Completed" || t.status === "Cancelled"
    return true
  })

  const handleCancelClick = (id: string) => {
    if (cancellingId === id) {
      cancelTour(id)
      setCancellingId(null)
    } else {
      setCancellingId(id)
      setTimeout(() => {
        setCancellingId(null)
      }, 4000)
    }
  }

  return (
    <section className="dashboard-section tours-section">
      <div className="dashboard-card-heading">
        <div>
          <h2>Home Inspections &amp; Tours</h2>
          <p>
            Track your confirmed physical walkthroughs and live video
            inspections in Akure
          </p>
        </div>

        <div className="tours-heading-actions">
          <div className="saved-filter-tabs">
            {(["All", "Upcoming", "Past"] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                className={filter === tab ? "active" : ""}
                onClick={() => setFilter(tab)}
              >
                {tab}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="btn-primary-action"
            onClick={onOpenBookTour}
          >
            + Book New Inspection
          </button>
        </div>
      </div>

      {filteredTours.length === 0 ? (
        <div className="dashboard-empty-state">
          <div className="empty-icon-box">
            <svg
              fill="none"
              height="32"
              stroke="currentColor"
              strokeWidth="1.5"
              viewBox="0 0 24 24"
              width="32"
            >
              <rect height="18" rx="2" ry="2" width="18" x="3" y="4" />
              <line x1="16" x2="16" y1="2" y2="6" />
              <line x1="8" x2="8" y1="2" y2="6" />
              <line x1="3" x2="21" y1="10" y2="10" />
            </svg>
          </div>
          <h3>No {filter.toLowerCase()} inspection tours found</h3>
          <p>
            Pick any property in Akure and schedule an in-person or live video
            tour with our accredited neighborhood agents.
          </p>
          <button
            type="button"
            className="btn-empty-cta"
            onClick={onOpenBookTour}
          >
            Schedule a Tour Now
          </button>
        </div>
      ) : (
        <div className="tours-timeline-list">
          {filteredTours.map((tour: TourBooking) => {
            const isConfirmed = tour.status === "Confirmed"
            const isCancelled = tour.status === "Cancelled"

            return (
              <article
                key={tour.id}
                className={`tour-card ${isCancelled ? "tour-cancelled" : ""}`}
              >
                <div className="tour-badge-strip">
                  <div className="tour-datetime">
                    <span className="tour-date-pill">
                      <svg
                        fill="none"
                        height="13"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                        width="13"
                      >
                        <rect
                          height="18"
                          rx="2"
                          ry="2"
                          width="18"
                          x="3"
                          y="4"
                        />
                        <line x1="16" x2="16" y1="2" y2="6" />
                        <line x1="8" x2="8" y1="2" y2="6" />
                        <line x1="3" x2="21" y1="10" y2="10" />
                      </svg>
                      {tour.date}
                    </span>
                    <span className="tour-time-pill">
                      <svg
                        fill="none"
                        height="13"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                        width="13"
                      >
                        <circle cx="12" cy="12" r="10" />
                        <polyline points="12 6 12 12 16 14" />
                      </svg>
                      {tour.time}
                    </span>
                  </div>

                  <div className="tour-status-group">
                    <span
                      className={`tour-type-tag ${
                        tour.tourType === "Physical Walkthrough"
                          ? "tag-physical"
                          : "tag-video"
                      }`}
                    >
                      {tour.tourType}
                    </span>
                    <span
                      className={`tour-status-tag ${
                        isConfirmed
                          ? "status-confirmed"
                          : isCancelled
                            ? "status-cancelled"
                            : "status-pending"
                      }`}
                    >
                      {tour.status}
                    </span>
                  </div>
                </div>

                <div className="tour-content-body">
                  <img
                    src={tour.propertyImage}
                    alt={tour.propertyTitle}
                    className="tour-property-thumb"
                  />

                  <div className="tour-property-details">
                    <div className="tour-title-row">
                      <h3
                        onClick={() => navigate(`/property/${tour.propertyId}`)}
                      >
                        {tour.propertyTitle}
                      </h3>
                      <span className="tour-price">{tour.propertyPrice}</span>
                    </div>

                    <p className="tour-location">
                      <svg
                        fill="none"
                        height="14"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                        width="14"
                      >
                        <path d="M12 2a8 8 0 0 0-8 8c0 5 8 12 8 12s8-7 8-12a8 8 0 0 0-8-8z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                      {tour.propertyLocation}
                    </p>

                    <div className="tour-meeting-box">
                      <strong>Meeting Point / Instructions:</strong>
                      <span>{tour.meetingPoint}</span>
                      {tour.notes && (
                        <p className="tour-notes">&ldquo;{tour.notes}&rdquo;</p>
                      )}
                    </div>
                  </div>

                  <div className="tour-agent-card">
                    <div className="tour-agent-info">
                      <img src={tour.agentAvatar} alt={tour.agentName} />
                      <div>
                        <small>Assigned Consultant</small>
                        <strong>{tour.agentName}</strong>
                        <span>Web App Messaging Only</span>
                      </div>
                    </div>

                    <div className="tour-agent-actions">
                      <button
                        type="button"
                        className="btn-agent-call"
                        style={{ gridColumn: "1 / -1" }}
                        onClick={() => onMessageAgent?.(tour.propertyId)}
                        title="Message assigned agent inside the ZEK Web App"
                      >
                        Message Agent in Web App
                      </button>
                    </div>
                  </div>
                </div>

                {!isCancelled && (
                  <div className="tour-footer-actions">
                    <button
                      type="button"
                      className="btn-view-prop"
                      onClick={() => navigate(`/property/${tour.propertyId}`)}
                    >
                      View Property &rarr;
                    </button>
                    <button
                      type="button"
                      className={`btn-cancel-tour ${
                        cancellingId === tour.id ? "btn-confirm-cancel" : ""
                      }`}
                      onClick={() => handleCancelClick(tour.id)}
                    >
                      {cancellingId === tour.id
                        ? "Click again to confirm cancellation"
                        : "Cancel Inspection"}
                    </button>
                  </div>
                )}
              </article>
            )
          })}
        </div>
      )}
    </section>
  )
}
