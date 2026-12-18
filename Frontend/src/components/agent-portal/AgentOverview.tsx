import { useProperties } from "../../context/PropertyContext"
import { useRouter } from "../../context/RouterContext"
import { PinIcon } from "../common/Icons"
import type { Agent, Property, InquiryMessage } from "../../types"

interface AgentOverviewProps {
  currentAgent?: Agent
  onOpenUploadModal: () => void
  onSelectTab: (tab: string) => void
}

export default function AgentOverview({
  currentAgent: _currentAgent,
  onOpenUploadModal,
  onSelectTab,
}: AgentOverviewProps) {
  const { properties, messages, unreadMessagesCount } = useProperties()
  const { navigate } = useRouter()

  const availableCount = properties.filter(
    (p) => !p.status || p.status === "Available",
  ).length

  const scheduledInspections = messages.filter(
    (m) => m.status === "scheduled" || m.type === "inspection",
  ).length

  const recentMessages = messages.slice(0, 3)
  const recentHouses = properties.slice(0, 3)
  const totalPortfolioNaira = properties.reduce((sum, p) => {
    const raw = p.price.replace(/[^\d.]/g, "")
    const parsed = parseFloat(raw)
    return Number.isFinite(parsed) ? sum + parsed : sum
  }, 0)
  const formattedVolume =
    totalPortfolioNaira >= 1_000_000_000
      ? `₦${(totalPortfolioNaira / 1_000_000_000).toFixed(1)}B`
      : totalPortfolioNaira >= 1_000_000
        ? `₦${(totalPortfolioNaira / 1_000_000).toFixed(1)}M`
        : `₦${totalPortfolioNaira.toLocaleString("en-NG")}`

  return (
    <div className="agent-overview-content">
      {/* Agent Banner */}
      <section className="agent-welcome-banner">
        <div className="banner-copy">
          <span className="banner-badge">
            <span className="live-dot" /> Akure Metro Agent Portal
          </span>
          <h2>Manage Your Properties &amp; Client Inquiries</h2>
          <p>
            Upload newly verified houses, review incoming messages from buyers
            and tenants, and coordinate site inspection appointments.
          </p>
        </div>

        <div className="banner-actions">
          <button
            type="button"
            className="btn-primary-upload"
            onClick={onOpenUploadModal}
          >
            <svg
              fill="none"
              height="18"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              width="18"
            >
              <line x1="12" x2="12" y1="5" y2="19" />
              <line x1="5" x2="19" y1="12" y2="12" />
            </svg>
            <span>Upload House</span>
          </button>

          <button
            type="button"
            className="btn-secondary-inquiries"
            onClick={() => onSelectTab("Messages")}
          >
            <span>View Inquiries</span>
            {unreadMessagesCount > 0 && (
              <span className="banner-unread-pill">{unreadMessagesCount}</span>
            )}
          </button>
        </div>
      </section>

      {/* KPI Stats Cards */}
      <section className="agent-kpi-grid">
        <div
          className="agent-kpi-card clickable"
          onClick={() => onSelectTab("Houses")}
          role="button"
          tabIndex={0}
        >
          <div className="kpi-icon-wrap icon-green">
            <svg
              fill="none"
              height="20"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.8"
              viewBox="0 0 24 24"
              width="20"
            >
              <path d="m3 11 9-8 9 8v9h-6v-6H9v6H3v-9Z" />
            </svg>
          </div>
          <div>
            <span className="kpi-label">Available Houses</span>
            <strong className="kpi-value">{availableCount}</strong>
            <small className="kpi-meta">{properties.length} total listed</small>
          </div>
        </div>

        <div
          className="agent-kpi-card clickable"
          onClick={() => onSelectTab("Messages")}
          role="button"
          tabIndex={0}
        >
          <div className="kpi-icon-wrap icon-blue">
            <svg
              fill="none"
              height="20"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.8"
              viewBox="0 0 24 24"
              width="20"
            >
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" />
            </svg>
          </div>
          <div>
            <span className="kpi-label">Client Inquiries</span>
            <strong className="kpi-value">{messages.length}</strong>
            <small className="kpi-meta">
              {unreadMessagesCount > 0 ? (
                <span className="text-emerald">
                  {unreadMessagesCount} new unread leads
                </span>
              ) : (
                "All leads addressed"
              )}
            </small>
          </div>
        </div>

        <div
          className="agent-kpi-card clickable"
          onClick={() => onSelectTab("Messages")}
          role="button"
          tabIndex={0}
        >
          <div className="kpi-icon-wrap icon-amber">
            <svg
              fill="none"
              height="20"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.8"
              viewBox="0 0 24 24"
              width="20"
            >
              <rect height="18" rx="2" ry="2" width="18" x="3" y="4" />
              <line x1="16" x2="16" y1="2" y2="6" />
              <line x1="8" x2="8" y1="2" y2="6" />
              <line x1="3" x2="21" y1="10" y2="10" />
            </svg>
          </div>
          <div>
            <span className="kpi-label">Site Inspections</span>
            <strong className="kpi-value">{scheduledInspections}</strong>
            <small className="kpi-meta">Physical site appointments</small>
          </div>
        </div>

        <div className="agent-kpi-card">
          <div className="kpi-icon-wrap icon-purple">
            <svg
              fill="none"
              height="20"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.8"
              viewBox="0 0 24 24"
              width="20"
            >
              <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
            </svg>
          </div>
          <div>
            <span className="kpi-label">Portfolio Volume</span>
            <strong className="kpi-value">{formattedVolume}</strong>
            <small className="kpi-meta">Active Akure listings</small>
          </div>
        </div>
      </section>

      {/* Two Column Split: Recent Inquiries & Recent Houses */}
      <div className="agent-dual-grid">
        {/* Left Column: Recent Messages */}
        <section className="dashboard-panel">
          <div className="panel-header">
            <div>
              <h3>Recent Buyer &amp; Renter Messages</h3>
              <p>Latest inquiries received from prospective clients</p>
            </div>
            <button
              type="button"
              className="panel-cta-link"
              onClick={() => onSelectTab("Messages")}
            >
              View All ({messages.length}) &rarr;
            </button>
          </div>

          <div className="overview-messages-list">
            {recentMessages.length === 0 ? (
              <p
                style={{
                  color: "#767d72",
                  fontSize: "12px",
                  padding: "12px 0",
                }}
              >
                No client inquiries yet.
              </p>
            ) : (
              recentMessages.map((msg: InquiryMessage) => {
                const isUnread = msg.status === "new"

                return (
                  <article
                    key={msg.id}
                    className={`overview-inquiry-item ${
                      isUnread ? "unread" : ""
                    }`}
                  >
                    <div className="item-top">
                      <div>
                        <strong>{msg.clientName}</strong>
                        <span className={`pill-type type-${msg.type}`}>
                          {msg.type === "buy"
                            ? "Buyer"
                            : msg.type === "rent"
                              ? "Rental"
                              : "Inspection"}
                        </span>
                        {isUnread && <span className="pill-new">NEW</span>}
                      </div>
                      <small>In-App Lead</small>
                    </div>

                    {msg.propertyTitle && (
                      <div className="item-property">
                        <span>House:</span> <strong>{msg.propertyTitle}</strong>
                      </div>
                    )}

                    <p className="item-snippet">{msg.message}</p>

                    <div className="item-footer">
                      <button
                        type="button"
                        className="btn-mini-view"
                        onClick={() => onSelectTab("Messages")}
                      >
                        Reply in Web App &rarr;
                      </button>
                    </div>
                  </article>
                )
              })
            )}
          </div>
        </section>

        {/* Right Column: Uploaded Houses */}
        <section className="dashboard-panel">
          <div className="panel-header">
            <div>
              <h3>Active Available Houses</h3>
              <p>Properties currently live on Akure map &amp; catalog</p>
            </div>
            <button
              type="button"
              className="panel-cta-link"
              onClick={() => onSelectTab("Houses")}
            >
              Manage ({properties.length}) &rarr;
            </button>
          </div>

          <div className="overview-houses-list">
            {recentHouses.length === 0 ? (
              <p
                style={{
                  color: "#767d72",
                  fontSize: "12px",
                  padding: "12px 0",
                }}
              >
                No properties uploaded yet.
              </p>
            ) : (
              recentHouses.map((house: Property) => (
                <article key={house.id} className="overview-house-item">
                  <img src={house.image} alt={house.title} />
                  <div className="house-meta">
                    <div className="house-headline">
                      <strong>{house.title}</strong>
                      <span className="price-tag">{house.price}</span>
                    </div>
                    <div className="loc-text">
                      <PinIcon />
                      <span>{house.location}</span>
                    </div>
                    <div className="house-specs-mini">
                      <span>{house.beds} Beds</span>
                      <span>&bull;</span>
                      <span>{house.type}</span>
                      <span>&bull;</span>
                      <span className="status-live">
                        {house.status || "Available"}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn-view-house-detail"
                    onClick={() => navigate(`/property/${house.id}`)}
                    title="View house page"
                  >
                    &rarr;
                  </button>
                </article>
              ))
            )}
          </div>

          <div className="panel-footer-action">
            <button
              type="button"
              className="btn-block-upload"
              onClick={onOpenUploadModal}
            >
              + Upload Another House
            </button>
          </div>
        </section>
      </div>
    </div>
  )
}
