interface CatalogToolbarProps {
  activeType: string
  onTypeChange: (type: string) => void
  sort: string
  onSortChange: (sort: string) => void
}

const PROPERTY_TYPES = ["All", "House", "Villa", "Apartment", "Bungalow"]

export default function CatalogToolbar({
  activeType,
  onTypeChange,
  sort,
  onSortChange,
}: CatalogToolbarProps) {
  return (
    <div className="catalog-toolbar">
      <div className="property-types" aria-label="Filter property type">
        {PROPERTY_TYPES.map((type) => (
          <button
            className={activeType === type ? "active" : ""}
            key={type}
            onClick={() => onTypeChange(type)}
            type="button"
          >
            {type}
          </button>
        ))}
      </div>
      <label className="sort-control">
        Sort by
        <select
          onChange={(event) => onSortChange(event.target.value)}
          value={sort}
        >
          <option>Featured</option>
          <option>Highest yield</option>
          <option>Lowest price</option>
        </select>
      </label>
    </div>
  )
}
