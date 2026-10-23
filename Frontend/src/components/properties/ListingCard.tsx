import type { Property } from "../../types"
import { PinIcon } from "../common/Icons"
import { useRouter } from "../../context/RouterContext"
import { useProperties } from "../../context/PropertyContext"

interface ListingCardProps {
  property: Property
}

export default function ListingCard({ property }: ListingCardProps) {
  const { isPropertySaved, toggleSaveProperty } = useProperties()
  const saved = isPropertySaved(property.id)
  const { navigate } = useRouter()

  const handleCardClick = () => {
    navigate(`/property/${property.id}`)
  }

  return (
    <article
      className="listing-card clickable"
      onClick={handleCardClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault()
          handleCardClick()
        }
      }}
      aria-label={`View details for ${property.title}`}
    >
      <div className="listing-image">
        <img
          alt={`${property.title} in ${property.location}`}
          src={property.image}
        />
        <span>
          {property.purpose === "For Rent" ? "For Rent" : property.tag}
        </span>
        <button
          aria-label={
            saved
              ? `Remove ${property.title} from saved`
              : `Save ${property.title}`
          }
          className={saved ? "listing-save saved" : "listing-save"}
          onClick={(e) => {
            e.stopPropagation()
            toggleSaveProperty(property.id)
          }}
          type="button"
        >
          <svg
            aria-hidden="true"
            fill={saved ? "currentColor" : "none"}
            height="17"
            viewBox="0 0 24 24"
            width="17"
          >
            <path
              d="M20.8 5.8a5.5 5.5 0 0 0-7.8 0L12 6.9l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 22l8.8-8.4a5.5 5.5 0 0 0 0-7.8Z"
              stroke="currentColor"
              strokeWidth="1.7"
            />
          </svg>
        </button>
      </div>
      <div className="listing-body">
        <div className="listing-location">
          <PinIcon />
          {property.location}
        </div>
        <h3>{property.title}</h3>
        <div className="listing-specs">
          <span>{property.beds} beds</span>
          <span>{property.type}</span>
          <span>{property.area}</span>
        </div>
        <div className="listing-bottom">
          <div>
            <span>
              {property.purpose === "For Rent" ? "Rental Fee" : "Starting from"}
            </span>
            <strong>{property.price}</strong>
          </div>
          <div className="listing-yield">
            <span>Annual yield</span>
            <strong>{property.yield}</strong>
          </div>
        </div>

        <div className="listing-cta-row">
          <span className="listing-explore-link">
            View Property Details &rarr;
          </span>
        </div>
      </div>
    </article>
  )
}
