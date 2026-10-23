import type { Property } from "../../types"

interface MapMarkerProps {
  index: number
  property: Property
  isSelected?: boolean
  onSelect?: () => void
}

export default function MapMarker({
  index,
  property,
  isSelected = false,
  onSelect,
}: MapMarkerProps) {
  return (
    <div
      className={`map-location-tag tag-${index + 1} ${
        isSelected ? "selected" : ""
      }`}
      onClick={(e) => {
        e.stopPropagation()
        onSelect?.()
      }}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault()
          e.stopPropagation()
          onSelect?.()
        }
      }}
      aria-label={`View available property in ${property.location}: ${property.title}`}
    >
      <button
        className={`map-marker-avatar ${isSelected ? "active" : ""}`}
        type="button"
        aria-label={`View property in ${property.location}`}
        onClick={(e) => {
          e.stopPropagation()
          onSelect?.()
        }}
      >
        <img alt={property.title} src={property.image} />
      </button>
      <span className="map-marker-name">
        <span className="marker-live-dot" />
        {property.location}
      </span>
    </div>
  )
}
