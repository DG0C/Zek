import Button from "../common/Button"
import { PinIcon } from "../common/Icons"

interface CatalogEmptyProps {
  onClearFilters: () => void
}

export default function CatalogEmpty({ onClearFilters }: CatalogEmptyProps) {
  return (
    <div className="catalog-empty">
      <PinIcon />
      <h3>No matching properties</h3>
      <p>Try another location or clear your current filters.</p>
      <Button onClick={onClearFilters}>Clear filters</Button>
    </div>
  )
}
