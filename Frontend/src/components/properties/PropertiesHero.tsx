import Button from "../common/Button"

interface PropertiesHeroProps {
  query: string
  onQueryChange: (query: string) => void
  onSearchSubmit?: () => void
}

export default function PropertiesHero({
  query,
  onQueryChange,
  onSearchSubmit,
}: PropertiesHeroProps) {
  return (
    <section className="properties-hero">
      <p className="section-kicker">Properties in Akure</p>
      <div className="properties-title-row">
        <h1>
          Search Available <br />
          Properties <em>in Akure.</em>
        </h1>
        <p>
          Explore available properties in Akure. Every properties is backed by
          detailed research.
        </p>
      </div>
      <div className="catalog-search">
        <svg
          aria-hidden="true"
          fill="none"
          height="20"
          viewBox="0 0 24 24"
          width="20"
        >
          <circle
            cx="11"
            cy="11"
            r="6.5"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="m16 16 4 4"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="1.6"
          />
        </svg>
        <input
          aria-label="Search available properties"
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="Search by city, state, or property"
          type="search"
          value={query}
        />
        <Button onClick={onSearchSubmit}>Search properties</Button>
      </div>
    </section>
  )
}
