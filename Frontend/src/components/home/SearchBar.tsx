import { useState, useEffect } from "react"
import Button from "../common/Button"
import { PinIcon } from "../common/Icons"
import SearchControl from "./SearchControl"
import { useProperties } from "../../context/PropertyContext"

const locationOptions = [
  "Akure (All Areas)",
  "Akure Central",
  "Alagbaka GRA",
  "Oda Road",
  "Ijapo Estate",
  "Ijoka",
]

const typeOptions = [
  "All Types",
  "Villa",
  "House / Duplex",
  "Apartment",
  "Bungalow",
]

const priceOptions = [
  "₦25M - ₦150M",
  "Under ₦35,000,000",
  "₦35M - ₦65M",
  "₦65M - ₦100M",
  "₦100M+",
]

interface SearchBarProps {
  onSelectLocation?: (location: string) => void
  onSearch?: (location: string, type: string, price: string) => void
}

export default function SearchBar({
  onSelectLocation,
  onSearch,
}: SearchBarProps) {
  const { properties } = useProperties()
  const [location, setLocation] = useState("Akure (All Areas)")
  const [propertyType, setPropertyType] = useState("All Types")
  const [priceRange, setPriceRange] = useState("₦25M - ₦150M")
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const [searched, setSearched] = useState(false)

  useEffect(() => {
    const handleGlobalClick = () => setActiveDropdown(null)
    window.addEventListener("click", handleGlobalClick)
    return () => window.removeEventListener("click", handleGlobalClick)
  }, [])

  const handleLocationChange = (val: string) => {
    setLocation(val)
    setActiveDropdown(null)
    onSelectLocation?.(val)
  }

  const handleTypeChange = (val: string) => {
    setPropertyType(val)
    setActiveDropdown(null)
  }

  const handlePriceChange = (val: string) => {
    setPriceRange(val)
    setActiveDropdown(null)
  }

  const handleSubmit = () => {
    setSearched(true)
    onSearch?.(location, propertyType, priceRange)
  }

  return (
    <div className="search-wrap" onClick={(e) => e.stopPropagation()}>
      <div className="search-bar" aria-label="Property filters">
        <SearchControl
          eyebrow="Location"
          value={location}
          isOpen={activeDropdown === "location"}
          onClick={() =>
            setActiveDropdown((curr) =>
              curr === "location" ? null : "location",
            )
          }
          options={locationOptions}
          onSelectOption={handleLocationChange}
        >
          <PinIcon />
        </SearchControl>

        <SearchControl
          eyebrow="Property Type"
          value={propertyType}
          isOpen={activeDropdown === "type"}
          onClick={() =>
            setActiveDropdown((curr) => (curr === "type" ? null : "type"))
          }
          options={typeOptions}
          onSelectOption={handleTypeChange}
        />

        <SearchControl
          eyebrow="Price Range"
          value={priceRange}
          isOpen={activeDropdown === "price"}
          onClick={() =>
            setActiveDropdown((curr) => (curr === "price" ? null : "price"))
          }
          options={priceOptions}
          onSelectOption={handlePriceChange}
        />

        <Button
          className={searched ? "search-submit searched" : "search-submit"}
          onClick={handleSubmit}
        >
          <svg
            aria-hidden="true"
            fill="none"
            height="18"
            viewBox="0 0 24 24"
            width="18"
          >
            <circle
              cx="11"
              cy="11"
              r="6.5"
              stroke="currentColor"
              strokeWidth="1.8"
            />
            <path
              d="m16 16 4 4"
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth="1.8"
            />
          </svg>
          <span className="sr-only">Search properties</span>
        </Button>
      </div>

      {searched && (
        <div className="search-note">
          {properties.length} verified properties in Akure &bull; Showing
          results on map
        </div>
      )}
    </div>
  )
}
