import { useState, useEffect } from "react"
import { useProperties } from "../../context/PropertyContext"
import { useRouter } from "../../context/RouterContext"
import Arrow from "../common/Arrow"

interface SavedHomesSectionProps {
  modeFilter?: "All" | "To Buy" | "To Rent"
  onBookTourForProperty: (propertyId: number) => void
  onApplyForProperty: (propertyId: number) => void
}

export default function SavedHomesSection({
  modeFilter = "All",
  onBookTourForProperty,
  onApplyForProperty,
}: SavedHomesSectionProps) {
  const { properties, savedPropertyIds, toggleSaveProperty } = useProperties()
  const { navigate } = useRouter()
  const [filterPurpose, setFilterPurpose] =
    useState<"All" | "For Rent" | "For Sale">(() =>
      modeFilter === "To Buy"
        ? "For Sale"
        : modeFilter === "To Rent"
          ? "For Rent"
          : "All",
    )

  useEffect(() => {
    setFilterPurpose(
      modeFilter === "To Buy"
        ? "For Sale"
        : modeFilter === "To Rent"
          ? "For Rent"
          : "All",
    )
  }, [modeFilter])

  const savedList = properties.filter((p) => savedPropertyIds.includes(p.id))

  const filteredList = savedList.filter((p) => {
    if (filterPurpose === "All") return true
    return (p.purpose || "For Sale") === filterPurpose
  })

  return (
    <section className="dashboard-section saved-homes-section">
      <div className="dashboard-card-heading">
        <div>
          <h2>Saved Homes &amp; Wishlist</h2>
          <p>
            {savedList.length}{" "}
            {savedList.length === 1 ? "property" : "properties"} saved for
            purchase or tenancy in Akure
          </p>
        </div>

        <div className="saved-filter-tabs">
          {(["All", "For Rent", "For Sale"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              className={filterPurpose === tab ? "active" : ""}
              onClick={() => setFilterPurpose(tab)}
            >
              {tab}
            </button>
          ))}
          <button
            type="button"
            className="btn-link-action"
            onClick={() => navigate("/properties")}
          >
            + Browse more <Arrow />
          </button>
        </div>
      </div>

      {filteredList.length === 0 ? (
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
              <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </div>
          <h3>
            No {filterPurpose !== "All" ? filterPurpose.toLowerCase() : ""}{" "}
            properties saved yet
          </h3>
          <p>
            Browse our verified Akure homes across Alagbaka, Ijapo, Oda Road,
            and Central Metro and click the heart icon to save them here.
          </p>
          <button
            type="button"
            className="btn-empty-cta"
            onClick={() => navigate("/properties")}
          >
            Explore Akure Properties
          </button>
        </div>
      ) : (
        <div className="saved-homes-grid">
          {filteredList.map((property) => (
            <article key={property.id} className="saved-home-card">
              <div className="saved-card-media">
                <img src={property.image} alt={property.title} />
                <span
                  className={`saved-badge ${
                    (property.purpose || "For Sale") === "For Rent"
                      ? "badge-rent"
                      : "badge-sale"
                  }`}
                >
                  {property.purpose || "For Sale"}
                </span>
                <button
                  type="button"
                  className="saved-heart-btn active"
                  title="Remove from saved"
                  onClick={() => toggleSaveProperty(property.id)}
                >
                  <svg
                    fill="currentColor"
                    height="18"
                    viewBox="0 0 24 24"
                    width="18"
                  >
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                  </svg>
                </button>
              </div>

              <div className="saved-card-body">
                <div className="saved-price-row">
                  <strong className="saved-price">{property.price}</strong>
                  <span className="saved-tag">
                    {property.tag || "Verified"}
                  </span>
                </div>

                <h3
                  className="saved-title"
                  onClick={() => navigate(`/property/${property.id}`)}
                >
                  {property.title}
                </h3>
                <p className="saved-location">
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
                  {property.location}
                </p>

                <div className="saved-specs">
                  <span>{property.beds} Beds</span>
                  <span>&bull;</span>
                  <span>{property.baths || property.beds} Baths</span>
                  <span>&bull;</span>
                  <span>{property.area}</span>
                </div>

                {property.agent ? (
                  <div className="saved-agent-micro">
                    <img
                      src={property.agent.avatar}
                      alt={property.agent.name}
                    />
                    <div>
                      <small>Assigned Agent &bull; In-App Only</small>
                      <span>{property.agent.name}</span>
                    </div>
                  </div>
                ) : (
                  <div className="saved-agent-micro">
                    <img src="/zek-brand-logo.png" alt="ZEK Desk" />
                    <div>
                      <small>Agent Assignment</small>
                      <span>Pending Admin Assignment</span>
                    </div>
                  </div>
                )}

                <div className="saved-card-actions">
                  <button
                    type="button"
                    className="btn-tour-action"
                    onClick={() => onBookTourForProperty(property.id)}
                  >
                    Schedule Tour
                  </button>
                  <button
                    type="button"
                    className="btn-apply-action"
                    onClick={() => onApplyForProperty(property.id)}
                  >
                    {(property.purpose || "For Sale") === "For Rent"
                      ? "Apply to Rent"
                      : "Make Offer"}
                  </button>
                  <button
                    type="button"
                    className="btn-details-action"
                    onClick={() => navigate(`/property/${property.id}`)}
                    title="View complete property details"
                  >
                    Details &rarr;
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}
