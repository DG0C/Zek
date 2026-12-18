import { useState } from "react"
import PropertiesHeader from "../components/layout/PropertiesHeader"
import PropertiesHero from "../components/properties/PropertiesHero"
import CatalogToolbar from "../components/properties/CatalogToolbar"
import CatalogEmpty from "../components/properties/CatalogEmpty"
import ListingCard from "../components/properties/ListingCard"
import Footer from "../components/layout/Footer"
import { ShieldIcon } from "../components/common/Icons"
import { useProperties } from "../context/PropertyContext"

export default function PropertiesPage() {
  const { properties } = useProperties()
  const [query, setQuery] = useState("")
  const [activeType, setActiveType] = useState("All")
  const [sort, setSort] = useState("Featured")

  const matchesType = (type: string) => {
    if (activeType === "All") return true
    if (activeType === "House") {
      return type === "House" || type === "Duplex" || type === "Terrace"
    }
    if (activeType === "Apartment") {
      return type === "Apartment" || type === "Penthouse"
    }
    return type === activeType
  }

  const filteredProperties = properties
    .filter(
      (property) =>
        matchesType(property.type) &&
        `${property.title} ${property.location}`
          .toLowerCase()
          .includes(query.toLowerCase()),
    )
    .sort((a, b) => {
      if (sort === "Highest yield")
        return parseFloat(b.yield) - parseFloat(a.yield)
      if (sort === "Lowest price")
        return (
          parseFloat(a.price.replace(/\D/g, "")) -
          parseFloat(b.price.replace(/\D/g, ""))
        )
      return a.id - b.id
    })

  return (
    <div className="properties-page">
      <PropertiesHeader activePage="properties" />

      <main>
        <PropertiesHero onQueryChange={setQuery} query={query} />

        <section className="catalog">
          <CatalogToolbar
            activeType={activeType}
            onSortChange={setSort}
            onTypeChange={setActiveType}
            sort={sort}
          />

          <div className="catalog-heading">
            <div>
              <h2>Available properties</h2>
              <p>{filteredProperties.length} available properties</p>
            </div>
            <div className="verified-note">
              <ShieldIcon />
              <span>
                <strong>Team verified</strong>
                Every property is reviewed by our Agents
              </span>
            </div>
          </div>

          {filteredProperties.length > 0 ? (
            <div className="listing-grid">
              {filteredProperties.map((property) => (
                <ListingCard key={property.id} property={property} />
              ))}
            </div>
          ) : (
            <CatalogEmpty
              isCatalogEmpty={properties.length === 0}
              onClearFilters={() => {
                setQuery("")
                setActiveType("All")
              }}
            />
          )}
        </section>
      </main>

      <Footer
        className="properties-footer"
        tagline="ZEK, housing for everyone."
      />
    </div>
  )
}
