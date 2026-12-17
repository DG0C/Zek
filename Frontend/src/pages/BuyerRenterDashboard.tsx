import { useState, useEffect } from "react"
import DashboardSidebar from "../components/dashboard/DashboardSidebar"
import DashboardTopbar from "../components/dashboard/DashboardTopbar"
import BuyerRenterSummary from "../components/dashboard/BuyerRenterSummary"
import SavedHomesSection from "../components/dashboard/SavedHomesSection"
import ScheduledToursSection from "../components/dashboard/ScheduledToursSection"
import ApplicationsSection from "../components/dashboard/ApplicationsSection"
import BuyerInquiriesSection from "../components/dashboard/BuyerInquiriesSection"
import PreferencesSection from "../components/dashboard/PreferencesSection"
import BookTourModal from "../components/dashboard/BookTourModal"
import SubmitApplicationModal from "../components/dashboard/SubmitApplicationModal"
import { useProperties } from "../context/PropertyContext"
import { useRouter } from "../context/RouterContext"

export default function BuyerRenterDashboard() {
  const [activeTab, setActiveTab] = useState("Overview")
  const [isBookTourOpen, setIsBookTourOpen] = useState(false)
  const [isSubmitAppOpen, setIsSubmitAppOpen] = useState(false)
  const [targetPropertyId, setTargetPropertyId] = useState<number | undefined>(
    undefined,
  )
  const [inquiryTargetPropertyId, setInquiryTargetPropertyId] =
    useState<number | undefined>(undefined)
  const [modeFilter, setModeFilter] = useState<"All" | "To Buy" | "To Rent">(
    "All",
  )

  const {
    currentUser,
    savedPropertyIds,
    tours,
    applications,
    properties,
    unreadMessagesCount,
  } = useProperties()
  const { navigate, search } = useRouter()

  useEffect(() => {
    const requestedTab = new URLSearchParams(search).get("tab")
    const validTabs = [
      "Overview",
      "Saved Homes",
      "Inspections & Tours",
      "Applications",
      "Inquiries",
      "Preferences",
    ]
    if (requestedTab && validTabs.includes(requestedTab)) {
      setActiveTab(requestedTab)
    }
  }, [search])

  const handleOpenBookTour = (propId?: number) => {
    setTargetPropertyId(propId)
    setIsBookTourOpen(true)
  }

  const handleOpenSubmitApp = (propId?: number) => {
    setTargetPropertyId(propId)
    setIsSubmitAppOpen(true)
  }

  const handleMessageAgentInApp = (propId?: number) => {
    setInquiryTargetPropertyId(propId)
    setActiveTab("Inquiries")
  }

  const recommendedHomes = properties
    .filter((p) => {
      if (savedPropertyIds.includes(p.id)) return false
      if (modeFilter === "To Buy")
        return (p.purpose || "For Sale") === "For Sale"
      if (modeFilter === "To Rent") return p.purpose === "For Rent"
      return true
    })
    .slice(0, 3)

  // Gated Portal: Only accessible to users who sign up or log in
  if (!currentUser) {
    return (
      <div className="portal-gate-wrapper">
        <div className="portal-gate-card">
          <div className="gate-shield-icon">
            <svg
              fill="none"
              height="36"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
              width="36"
            >
              <rect height="11" rx="2" ry="2" width="18" x="3" y="11" />
              <path d="M7 11V7a5 5 0 0110 0v4" />
            </svg>
          </div>
          <span className="gate-kicker">Member Only Area</span>
          <h2>Buyer &amp; Renter Portal</h2>
          <p>
            This portal is allocated only to registered users who sign up and
            log in. Sign in or create an account to view your saved homes,
            schedule property tours, and manage your tenancy and purchase
            applications.
          </p>
          <div className="gate-actions">
            <button
              type="button"
              className="btn-gate-primary"
              onClick={() => navigate("/auth?mode=signin")}
            >
              Sign In to Access Portal &rarr;
            </button>
            <button
              type="button"
              className="btn-gate-secondary"
              onClick={() => navigate("/auth?mode=signup")}
            >
              Create Account
            </button>
          </div>
          <button
            type="button"
            className="btn-gate-home"
            onClick={() => navigate("/")}
          >
            &larr; Return to Home Page
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="investor-dashboard buyer-renter-dashboard">
      <DashboardSidebar
        active={activeTab}
        onSelectTab={setActiveTab}
        savedCount={savedPropertyIds.length}
        toursCount={tours.filter((t) => t.status !== "Cancelled").length}
        appsCount={applications.filter((a) => a.status !== "Closed").length}
      />

      <main className="dashboard-main">
        <DashboardTopbar
          userName={currentUser.name}
          role={`${currentUser.role || "Verified"} Account`}
          unreadCount={unreadMessagesCount}
          onOpenBookTour={() => handleOpenBookTour()}
          onOpenMessages={() => setActiveTab("Inquiries")}
          selectedMode={modeFilter}
          onModeChange={setModeFilter}
        />

        {activeTab === "Overview" && (
          <div className="overview-tab-content">
            {/* Account Allocation & Welcome Banner */}
            <div className="portal-allocated-banner">
              <div className="allocated-banner-content">
                <div className="allocated-icon">
                  <svg
                    fill="none"
                    height="20"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    width="20"
                  >
                    <path
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div>
                  <strong>Your Buyer &amp; Renter Portal is Active</strong>
                  <p>
                    Welcome, {currentUser.name}! This personal dashboard is
                    allocated exclusively to your registered account (
                    {currentUser.email}).
                  </p>
                </div>
              </div>
              <button
                type="button"
                className="btn-allocated-browse"
                onClick={() => navigate("/properties")}
              >
                Browse Akure Listings &rarr;
              </button>
            </div>

            <BuyerRenterSummary
              onOpenBookTour={() => handleOpenBookTour()}
              onSelectTab={setActiveTab}
            />

            {/* Quick Two-Column Activity Grid */}
            <div className="dashboard-grid buyer-overview-grid">
              {/* Upcoming Tour or Next Action Box */}
              <section className="overview-card upcoming-tour-card">
                <div className="dashboard-card-heading">
                  <div>
                    <h2>Next Scheduled Inspection</h2>
                    <p>Physical walkthrough or video inspection</p>
                  </div>
                  <button
                    type="button"
                    className="card-heading-link"
                    onClick={() => setActiveTab("Inspections & Tours")}
                  >
                    View calendar &rarr;
                  </button>
                </div>

                {tours.filter((t) => t.status === "Confirmed").length > 0 ? (
                  (() => {
                    const next = tours.find((t) => t.status === "Confirmed")!
                    return (
                      <div className="next-tour-highlight">
                        <img
                          src={next.propertyImage}
                          alt={next.propertyTitle}
                          className="next-tour-img"
                        />
                        <div className="next-tour-info">
                          <div className="next-tour-time">
                            <span className="tour-badge-date">{next.date}</span>
                            <span className="tour-badge-hour">{next.time}</span>
                            <span className="tour-badge-fmt">
                              {next.tourType}
                            </span>
                          </div>
                          <h3
                            onClick={() =>
                              navigate(`/property/${next.propertyId}`)
                            }
                          >
                            {next.propertyTitle}
                          </h3>
                          <p className="next-tour-loc">
                            {next.propertyLocation}
                          </p>
                          <div className="next-tour-agent-row">
                            <img src={next.agentAvatar} alt={next.agentName} />
                            <span>
                              Agent: <strong>{next.agentName}</strong> &bull;{" "}
                              <button
                                type="button"
                                className="card-heading-link"
                                onClick={() =>
                                  handleMessageAgentInApp(next.propertyId)
                                }
                              >
                                Message in App &rarr;
                              </button>
                            </span>
                          </div>
                        </div>
                      </div>
                    )
                  })()
                ) : (
                  <div className="no-tour-prompt">
                    <p>No upcoming inspections scheduled right now.</p>
                    <button
                      type="button"
                      className="btn-prompt-tour"
                      onClick={() => handleOpenBookTour()}
                    >
                      + Schedule an Inspection in Akure
                    </button>
                  </div>
                )}
              </section>

              {/* Active Applications Status */}
              <section className="overview-card applications-snapshot-card">
                <div className="dashboard-card-heading">
                  <div>
                    <h2>Application Status Tracker</h2>
                    <p>Recent tenancy and purchase progress</p>
                  </div>
                  <button
                    type="button"
                    className="card-heading-link"
                    onClick={() => setActiveTab("Applications")}
                  >
                    Manage &rarr;
                  </button>
                </div>

                {applications.length > 0 ? (
                  <div className="app-snapshot-list">
                    {applications.slice(0, 2).map((app) => (
                      <div key={app.id} className="app-snapshot-item">
                        <div className="snapshot-left">
                          <span className="snapshot-type">{app.type}</span>
                          <strong
                            className="snapshot-title"
                            onClick={() =>
                              navigate(`/property/${app.propertyId}`)
                            }
                          >
                            {app.propertyTitle}
                          </strong>
                          <span className="snapshot-loc">
                            {app.propertyLocation}
                          </span>
                        </div>
                        <div className="snapshot-right">
                          <span className="snapshot-status-pill">
                            {app.status}
                          </span>
                          <span className="snapshot-step">
                            Step {app.currentStep} of 4
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="no-tour-prompt">
                    <p>No applications under review.</p>
                    <button
                      type="button"
                      className="btn-prompt-tour"
                      onClick={() => handleOpenSubmitApp()}
                    >
                      + Start Tenancy Application
                    </button>
                  </div>
                )}
              </section>
            </div>

            {/* Saved Homes Spotlight */}
            <div className="overview-saved-preview">
              <SavedHomesSection
                modeFilter={modeFilter}
                onBookTourForProperty={handleOpenBookTour}
                onApplyForProperty={handleOpenSubmitApp}
              />
            </div>

            {/* Recommended Akure Homes for You */}
            <section className="dashboard-section recommended-section">
              <div className="dashboard-card-heading">
                <div>
                  <h2>Recommended Akure Homes for You</h2>
                  <p>
                    Curated based on your search criteria and verified listings
                  </p>
                </div>
                <button
                  type="button"
                  className="card-heading-link"
                  onClick={() => navigate("/properties")}
                >
                  View full catalog &rarr;
                </button>
              </div>

              <div className="recommended-grid">
                {recommendedHomes.map((item) => (
                  <article key={item.id} className="recommended-card">
                    <div className="recommended-thumb-box">
                      <img src={item.image} alt={item.title} />
                      <span className="rec-badge">
                        {item.purpose || "For Sale"}
                      </span>
                    </div>
                    <div className="recommended-info">
                      <strong className="rec-price">{item.price}</strong>
                      <h4 onClick={() => navigate(`/property/${item.id}`)}>
                        {item.title}
                      </h4>
                      <p>{item.location}</p>
                      <div className="rec-footer">
                        <span>
                          {item.beds} Beds &bull; {item.area}
                        </span>
                        <button
                          type="button"
                          className="btn-rec-tour"
                          onClick={() => handleOpenBookTour(item.id)}
                        >
                          Book Tour
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </div>
        )}

        {activeTab === "Saved Homes" && (
          <SavedHomesSection
            modeFilter={modeFilter}
            onBookTourForProperty={handleOpenBookTour}
            onApplyForProperty={handleOpenSubmitApp}
          />
        )}

        {activeTab === "Inspections & Tours" && (
          <ScheduledToursSection
            onOpenBookTour={() => handleOpenBookTour()}
            onMessageAgent={handleMessageAgentInApp}
          />
        )}

        {activeTab === "Applications" && (
          <ApplicationsSection
            onOpenSubmitApp={() => handleOpenSubmitApp()}
            onMessageAgent={handleMessageAgentInApp}
          />
        )}

        {activeTab === "Inquiries" && (
          <BuyerInquiriesSection
            initialPropertyId={inquiryTargetPropertyId}
            onClearInitialProperty={() => setInquiryTargetPropertyId(undefined)}
          />
        )}

        {activeTab === "Preferences" && <PreferencesSection />}
      </main>

      {/* Tour Booking Modal */}
      <BookTourModal
        isOpen={isBookTourOpen}
        onClose={() => setIsBookTourOpen(false)}
        initialPropertyId={targetPropertyId}
      />

      {/* Tenancy / Offer Application Modal */}
      <SubmitApplicationModal
        isOpen={isSubmitAppOpen}
        onClose={() => setIsSubmitAppOpen(false)}
        initialPropertyId={targetPropertyId}
      />
    </div>
  )
}
