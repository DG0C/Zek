import { PinIcon } from "../common/Icons"
import { useRouter } from "../../context/RouterContext"
import { useProperties } from "../../context/PropertyContext"
import type { Property } from "../../types"

interface PropertyCardProps {
  property: Property
  onClose?: () => void
}

export default function PropertyCard({ property, onClose }: PropertyCardProps) {
  const { isPropertySaved, toggleSaveProperty } = useProperties()
  const saved = isPropertySaved(property.id)
  const { navigate } = useRouter()

  return (
    <article
      className="property-card"
      onClick={(e) => e.stopPropagation()}
      role="region"
      aria-label={`Property details: ${property.title}`}
    >
      <div className="property-image">
        <img alt={property.title} src={property.image} />
        <span>{property.tag || "Available"}</span>

        {onClose && (
          <button
            aria-label="Close property details"
            className="property-close-btn"
            onClick={(e) => {
              e.stopPropagation()
              onClose()
            }}
            type="button"
          >
            <svg
              fill="none"
              height="14"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2.2"
              viewBox="0 0 24 24"
              width="14"
            >
              <line x1="18" x2="6" y1="6" y2="18" />
              <line x1="6" x2="18" y1="6" y2="18" />
            </svg>
          </button>
        )}

        <button
          aria-label={saved ? "Remove from saved properties" : "Save property"}
          className={saved ? "heart saved" : "heart"}
          onClick={(e) => {
            e.stopPropagation()
            toggleSaveProperty(property.id)
          }}
          type="button"
        >
          <svg
            aria-hidden="true"
            fill={saved ? "currentColor" : "none"}
            height="16"
            viewBox="0 0 24 24"
            width="16"
          >
            <path
              d="M20.8 5.8a5.5 5.5 0 0 0-7.8 0L12 6.9l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 22l8.8-8.4a5.5 5.5 0 0 0 0-7.8Z"
              stroke="currentColor"
              strokeWidth="1.7"
            />
          </svg>
        </button>
      </div>

      <div className="property-body">
        <div className="property-title">
          <div>
            <h3>{property.title}</h3>
            <p>
              <PinIcon /> {property.location}
            </p>
          </div>
          <span className="rating">4.9</span>
        </div>

        <div className="property-specs">
          <span>{property.beds} bedrooms</span>
          <span>{property.type}</span>
          <span>{property.area}</span>
        </div>

        <div className="property-price">
          <strong>{property.price}</strong>
          <span>Est. annual return</span>
          <b>{property.yield}</b>
        </div>

        <div className="property-card-actions">
          <a
            className="property-explore-btn"
            href={`/property/${property.id}`}
            onClick={(e) => {
              if (!e.metaKey && !e.ctrlKey) {
                e.preventDefault()
                navigate(`/property/${property.id}`)
              }
            }}
          >
            <span>Explore Property Details</span>
            <svg
              fill="none"
              height="12"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              width="12"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </article>
  )
}
