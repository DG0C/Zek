import { PinIcon } from "../common/Icons"
import NavLink from "../common/NavLink"
import type { Property } from "../../types"

interface PropertySpecsProps {
  property: Property
}

export default function PropertySpecs({ property }: PropertySpecsProps) {
  return (
    <>
      {/* Breadcrumb Navigation Trail */}
      <nav className="detail-breadcrumb" aria-label="Breadcrumb">
        <NavLink href="/" className="crumb-link">
          Home
        </NavLink>
        <span className="crumb-sep">&rsaquo;</span>
        <NavLink href="/properties" className="crumb-link">
          Properties
        </NavLink>
        <span className="crumb-sep">&rsaquo;</span>
        <span className="crumb-link">{property.location.split(",")[0]}</span>
        <span className="crumb-sep">&rsaquo;</span>
        <span className="crumb-current">{property.title}</span>
      </nav>

      {/* Main Property Title & Location Header */}
      <div className="detail-header-block">
        <div className="detail-title-row">
          <div>
            <div className="title-top-meta">
              <span className="property-id-badge">
                REF: ZEK-{100 + property.id}
              </span>
              <span className="property-purpose-badge">
                {property.purpose === "For Rent"
                  ? "Rental Property"
                  : "Outright Purchase"}
              </span>
            </div>
            <h1>{property.title}</h1>
          </div>

          <div className="detail-mobile-price">
            <span className="mobile-price-label">Price</span>
            <strong>{property.price}</strong>
            <span className="mobile-yield-tag">
              {property.yield} Est. Annual Return
            </span>
          </div>
        </div>

        <p className="detail-address">
          <PinIcon />
          <span>{property.location}</span>
          {property.landmark && (
            <span className="detail-landmark">&bull; {property.landmark}</span>
          )}
        </p>
      </div>

      {/* Modern 6-Grid Quick Specifications Bar */}
      <div
        className="detail-specs-bar"
        role="region"
        aria-label="Key property specifications"
      >
        <div className="spec-card">
          <div className="spec-icon-box">
            <svg
              fill="none"
              height="18"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
              width="18"
            >
              <path d="M3 7v11a2 2 0 002 2h14a2 2 0 002-2V7M3 11h18M7 7v4" />
            </svg>
          </div>
          <div className="spec-info">
            <span className="spec-label">Bedrooms</span>
            <strong>{property.beds} En-suite Beds</strong>
          </div>
        </div>

        <div className="spec-card">
          <div className="spec-icon-box">
            <svg
              fill="none"
              height="18"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
              width="18"
            >
              <path d="M4 12v7a2 2 0 002 2h12a2 2 0 002-2v-7M6 12V5a2 2 0 012-2h3v9M14 7h4a2 2 0 012 2v3" />
            </svg>
          </div>
          <div className="spec-info">
            <span className="spec-label">Bathrooms</span>
            <strong>{property.baths || property.beds} Modern Baths</strong>
          </div>
        </div>

        <div className="spec-card">
          <div className="spec-icon-box">
            <svg
              fill="none"
              height="18"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
              width="18"
            >
              <rect height="18" rx="2" width="18" x="3" y="3" />
              <path d="M3 9h18M9 21V9" />
            </svg>
          </div>
          <div className="spec-info">
            <span className="spec-label">Floor Space</span>
            <strong>{property.area}</strong>
          </div>
        </div>

        <div className="spec-card">
          <div className="spec-icon-box">
            <svg
              fill="none"
              height="18"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
              width="18"
            >
              <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
          </div>
          <div className="spec-info">
            <span className="spec-label">Category</span>
            <strong>{property.type}</strong>
          </div>
        </div>

        <div className="spec-card">
          <div className="spec-icon-box">
            <svg
              fill="none"
              height="18"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
              width="18"
            >
              <rect height="18" rx="2" width="18" x="3" y="4" />
              <line x1="16" x2="16" y1="2" y2="6" />
              <line x1="8" x2="8" y1="2" y2="6" />
              <line x1="3" x2="21" y1="10" y2="10" />
            </svg>
          </div>
          <div className="spec-info">
            <span className="spec-label">Year Built</span>
            <strong>{property.yearBuilt || 2024} (New)</strong>
          </div>
        </div>

        <div className="spec-card">
          <div className="spec-icon-box">
            <svg
              fill="none"
              height="18"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
              width="18"
            >
              <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9C2.1 11.1 2 11.5 2 12v4c0 .6.4 1 1 1h2" />
              <circle cx="7" cy="17" r="2" />
              <circle cx="17" cy="17" r="2" />
            </svg>
          </div>
          <div className="spec-info">
            <span className="spec-label">Gated Parking</span>
            <strong>{property.parking || 3} Vehicles</strong>
          </div>
        </div>
      </div>
    </>
  )
}
