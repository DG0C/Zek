import Button from "../common/Button"
import { PinIcon } from "../common/Icons"

interface CatalogEmptyProps {
  onClearFilters: () => void
  isCatalogEmpty?: boolean
}

export default function CatalogEmpty({
  onClearFilters,
  isCatalogEmpty = false,
}: CatalogEmptyProps) {
  return (
    <div className="catalog-empty">
      <PinIcon />
      <h3>
        {isCatalogEmpty ? "No properties listed yet" : "No matching properties"}
      </h3>
      <p>
        {isCatalogEmpty
          ? "Verified properties uploaded by ZEK agents and the Owner / Admin will appear here."
          : "Try another location or clear your current filters."}
      </p>
      {!isCatalogEmpty && (
        <Button onClick={onClearFilters}>Clear filters</Button>
      )}
    </div>
  )
}
