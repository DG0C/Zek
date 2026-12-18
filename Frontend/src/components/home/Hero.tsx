import { useState } from "react"
import SearchBar from "./SearchBar"
import MapMarker from "./MapMarker"
import PropertyCard from "./PropertyCard"
import { mapProperties } from "../../data/properties"
import type { Property } from "../../types"
import { useRouter } from "../../context/RouterContext"
import { useProperties } from "../../context/PropertyContext"

export default function Hero() {
  const { properties } = useProperties()
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(
    null,
  )
  const { navigate } = useRouter()

  const handleLocationSelect = (locationName: string) => {
    if (
      locationName === "All Locations" ||
      locationName === "Akure (All Areas)"
    ) {
      setSelectedProperty(mapProperties[1]) // Highlight featured Alagbaka Villa
      return
    }

    const matched = mapProperties.find(
      (p) =>
        p.location.toLowerCase().includes(locationName.toLowerCase()) ||
        locationName.toLowerCase().includes(p.location.toLowerCase()),
    )
    if (matched) {
      setSelectedProperty(matched)
    }
  }

  const handleSearch = (location: string, type: string, price: string) => {
    const matchesPrice = (propPrice: string) => {
      const numeric = parseFloat(propPrice.replace(/[^\d.]/g, "")) || 0
      if (price === "Under ₦35,000,000") return numeric < 35_000_000
      if (price === "₦35M - ₦65M")
        return numeric >= 35_000_000 && numeric <= 65_000_000
      if (price === "₦65M - ₦100M")
        return numeric >= 65_000_000 && numeric <= 100_000_000
      if (price === "₦100M+") return numeric >= 100_000_000
      return true
    }

    const matchesLocation = (propLocation: string) =>
      location === "All Locations" ||
      location === "Akure (All Areas)" ||
      propLocation.toLowerCase().includes(location.toLowerCase()) ||
      location.toLowerCase().includes(propLocation.toLowerCase())

    const matchesType = (propType: string) =>
      type === "All Types" ||
      type.toLowerCase().includes(propType.toLowerCase())

    const exactMatch = mapProperties.find(
      (p) =>
        matchesLocation(p.location) &&
        matchesType(p.type) &&
        matchesPrice(p.price),
    )

    if (exactMatch) {
      setSelectedProperty(exactMatch)
      return
    }

    handleLocationSelect(location)
  }

  return (
    <section className="hero" id="home">
      <div className="hero-copy">
        <p className="eyebrow">
          <span />
          What is ZEK?
        </p>
        <h1>
          Live in a comfortable space <br className="desktop-break" />
          within <em>Akure</em> Ondo State
        </h1>
        <p className="hero-subtitle">
          Take control of your finances by choosing a place to live and making
          payments on it with ease.
        </p>
      </div>

      <SearchBar
        onSelectLocation={handleLocationSelect}
        onSearch={handleSearch}
      />

      <div
        className="map"
        aria-label="Live Property Map of Akure, Ondo State"
        onClick={() => setSelectedProperty(null)}
      >
        <div className="map-media" aria-hidden="true">
          <img
            src="/akure-live-map.gif"
            alt=""
            className="map-media-video"
            decoding="async"
            fetchPriority="high"
            onError={(e) => {
              e.currentTarget.style.display = "none"
            }}
          />
          <div className="map-media-overlay" />
        </div>

        {mapProperties.map((prop, index) => (
          <MapMarker
            index={index}
            key={prop.id}
            property={prop}
            isSelected={selectedProperty?.id === prop.id}
            onSelect={() =>
              setSelectedProperty((current) =>
                current?.id === prop.id ? null : prop,
              )
            }
          />
        ))}

        {selectedProperty && (
          <PropertyCard
            property={selectedProperty}
            onClose={() => setSelectedProperty(null)}
          />
        )}

        <button
          className="map-count"
          type="button"
          aria-label={`${properties.length} available properties in Akure`}
          title={`View all ${properties.length} available properties`}
          onClick={(e) => {
            e.stopPropagation()
            navigate("/properties")
          }}
        >
          {properties.length}
        </button>
      </div>
    </section>
  )
}
