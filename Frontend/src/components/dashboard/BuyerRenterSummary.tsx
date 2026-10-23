import Button from "../common/Button"
import Arrow from "../common/Arrow"
import { useProperties } from "../../context/PropertyContext"
import { useRouter } from "../../context/RouterContext"

interface BuyerRenterSummaryProps {
  onOpenBookTour: () => void
  onSelectTab: (tab: string) => void
}

export default function BuyerRenterSummary({
  onOpenBookTour,
  onSelectTab,
}: BuyerRenterSummaryProps) {
  const { savedPropertyIds, tours, applications, messages } = useProperties()
  const { navigate } = useRouter()

  const activeToursCount = tours.filter((t) => t.status !== "Cancelled").length
  const activeAppsCount = applications.filter(
    (a) => a.status !== "Closed",
  ).length
  const nextTour = tours.find((t) => t.status === "Confirmed")

  return (
    <section className="portfolio-summary buyer-summary-grid">
      <div className="portfolio-value buyer-hero-stat">
        <div>
          <span className="summary-kicker">Home Hunter Workspace</span>
          <strong>{savedPropertyIds.length} Saved Homes</strong>
          <p>
            {activeToursCount > 0 ? (
              <>
                Next Inspection: <b>{nextTour?.date || "Upcoming"}</b> (
                {nextTour?.time || "10:30 AM"})
              </>
            ) : (
              <>No tours scheduled yet. Ready to book your first inspection?</>
            )}
          </p>
        </div>
        <div className="buyer-hero-actions">
          <Button onClick={onOpenBookTour} className="btn-tour-hero">
            Schedule Inspection <Arrow />
          </Button>
          <button
            type="button"
            className="btn-browse-hero"
            onClick={() => navigate("/properties")}
          >
            Explore Akure &rarr;
          </button>
        </div>
      </div>

      <div
        className="summary-stat clickable-stat"
        onClick={() => onSelectTab("Saved Homes")}
        title="View bookmarked properties"
      >
        <span>Wishlist &amp; Favorites</span>
        <strong>{savedPropertyIds.length}</strong>
        <small className="stat-link-label">View saved homes &rarr;</small>
      </div>

      <div
        className="summary-stat clickable-stat"
        onClick={() => onSelectTab("Inspections & Tours")}
        title="View scheduled inspections"
      >
        <span>Scheduled Inspections</span>
        <strong className="positive">{activeToursCount}</strong>
        <small>
          {nextTour ? `Next: ${nextTour.tourType}` : "Click to view calendar"}
        </small>
      </div>

      <div
        className="summary-stat clickable-stat"
        onClick={() => onSelectTab("Applications")}
        title="View active lease and offer applications"
      >
        <span>Active Applications</span>
        <strong>{activeAppsCount}</strong>
        <small>Tenancy review &amp; purchase offers</small>
      </div>
    </section>
  )
}
