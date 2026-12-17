import { useState } from "react"
import { useProperties } from "../../context/PropertyContext"
import { useRouter } from "../../context/RouterContext"
import type { RentalApplication } from "../../types/buyer-renter"

interface ApplicationsSectionProps {
  onOpenSubmitApp: () => void
  onMessageAgent?: (propertyId: number) => void
}

export default function ApplicationsSection({
  onOpenSubmitApp,
  onMessageAgent,
}: ApplicationsSectionProps) {
  const { applications } = useProperties()
  const { navigate } = useRouter()
  const [filterType, setFilterType] =
    useState<"All" | "Tenancy Lease" | "Purchase Offer">("All")

  const filteredApps = applications.filter((app) => {
    if (filterType === "All") return true
    return app.type === filterType
  })

  const steps = [
    { num: 1, label: "Submitted" },
    { num: 2, label: "Verification" },
    { num: 3, label: "Agreement / Approval" },
    { num: 4, label: "Keys & Move-in" },
  ]

  return (
    <section className="dashboard-section applications-section">
      <div className="dashboard-card-heading">
        <div>
          <h2>Tenancy Applications &amp; Purchase Offers</h2>
          <p>
            Track legal review, landlord approval, and handover progress for
            your Akure properties
          </p>
        </div>

        <div className="tours-heading-actions">
          <div className="saved-filter-tabs">
            {(["All", "Tenancy Lease", "Purchase Offer"] as const).map(
              (tab) => (
                <button
                  key={tab}
                  type="button"
                  className={filterType === tab ? "active" : ""}
                  onClick={() => setFilterType(tab)}
                >
                  {tab}
                </button>
              ),
            )}
          </div>

          <button
            type="button"
            className="btn-primary-action"
            onClick={onOpenSubmitApp}
          >
            + Start Application
          </button>
        </div>
      </div>

      {filteredApps.length === 0 ? (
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
              <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <h3>No applications submitted yet</h3>
          <p>
            Ready to secure a home? Submit a tenancy application or purchase
            offer directly with zero agent surcharge.
          </p>
          <button
            type="button"
            className="btn-empty-cta"
            onClick={onOpenSubmitApp}
          >
            Start an Application
          </button>
        </div>
      ) : (
        <div className="applications-card-list">
          {filteredApps.map((app: RentalApplication) => (
            <article key={app.id} className="application-card">
              <div className="app-card-top">
                <div className="app-main-meta">
                  <span
                    className={`app-type-badge ${
                      app.type === "Tenancy Lease"
                        ? "badge-lease"
                        : "badge-offer"
                    }`}
                  >
                    {app.type}
                  </span>
                  <span className="app-status-badge">{app.status}</span>
                  <span className="app-date">
                    Submitted {app.submittedDate}
                  </span>
                </div>

                <div className="app-amount-box">
                  <small>Agreed / Proposed Amount</small>
                  <strong>{app.amount}</strong>
                </div>
              </div>

              {/* Step Progress Tracker */}
              <div className="app-stepper">
                <div className="stepper-track">
                  <div
                    className="stepper-fill"
                    style={{
                      width: `${((app.currentStep - 1) / (steps.length - 1)) * 100}%`,
                    }}
                  />
                </div>
                <div className="stepper-nodes">
                  {steps.map((st) => {
                    const isDone = app.currentStep > st.num
                    const isCurrent = app.currentStep === st.num
                    return (
                      <div
                        key={st.num}
                        className={`step-node ${
                          isDone ? "step-done" : isCurrent ? "step-current" : ""
                        }`}
                      >
                        <div className="step-circle">
                          {isDone ? (
                            <svg
                              fill="none"
                              height="12"
                              stroke="currentColor"
                              strokeWidth="3"
                              viewBox="0 0 24 24"
                              width="12"
                            >
                              <polyline points="20 6 9 17 4 12" />
                            </svg>
                          ) : (
                            st.num
                          )}
                        </div>
                        <span className="step-label">{st.label}</span>
                      </div>
                    )
                  })}
                </div>
              </div>

              <div className="app-card-body">
                <img
                  src={app.propertyImage}
                  alt={app.propertyTitle}
                  className="app-property-thumb"
                />

                <div className="app-property-details">
                  <h3 onClick={() => navigate(`/property/${app.propertyId}`)}>
                    {app.propertyTitle}
                  </h3>
                  <p className="app-location">
                    <svg
                      fill="none"
                      height="13"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                      width="13"
                    >
                      <path d="M12 2a8 8 0 0 0-8 8c0 5 8 12 8 12s8-7 8-12a8 8 0 0 0-8-8z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    {app.propertyLocation}
                  </p>

                  <div className="app-meta-grid">
                    {app.moveInDate && (
                      <div>
                        <span>Target Move-in / Closing:</span>
                        <strong>{app.moveInDate}</strong>
                      </div>
                    )}
                    {app.monthlyIncome && (
                      <div>
                        <span>Verified Income:</span>
                        <strong>{app.monthlyIncome}</strong>
                      </div>
                    )}
                  </div>

                  {app.documentsSubmitted &&
                    app.documentsSubmitted.length > 0 && (
                      <div className="app-docs-checklist">
                        <strong>Submitted KYC Credentials:</strong>
                        <ul>
                          {app.documentsSubmitted.map((doc, idx) => (
                            <li key={idx}>
                              <svg
                                fill="none"
                                height="12"
                                stroke="#2e7d32"
                                strokeWidth="3"
                                viewBox="0 0 24 24"
                                width="12"
                              >
                                <polyline points="20 6 9 17 4 12" />
                              </svg>
                              {doc}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                </div>

                <div className="app-agent-sidebar">
                  <img src={app.agentAvatar} alt={app.agentName} />
                  <div>
                    <small>Reviewing Agent</small>
                    <strong>{app.agentName}</strong>
                    <span>Web App Messaging Only</span>
                  </div>

                  <button
                    type="button"
                    className="btn-agent-call-app"
                    style={{ border: 0, cursor: "pointer" }}
                    onClick={() => onMessageAgent?.(app.propertyId)}
                  >
                    Message Agent in Web App
                  </button>
                </div>
              </div>

              <div className="app-card-footer">
                <span className="app-note">
                  Status: <b>{app.status}</b> — Next milestone:{" "}
                  {steps[Math.min(app.currentStep, steps.length - 1)].label}.
                </span>
                <button
                  type="button"
                  className="btn-view-app-prop"
                  onClick={() => navigate(`/property/${app.propertyId}`)}
                >
                  View Property Listing &rarr;
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}
