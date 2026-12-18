import { useProperties } from "../../context/PropertyContext"

export default function AllocationCard() {
  const { properties } = useProperties()
  const total = properties.length

  const forSaleCount = properties.filter(
    (p) => (p.purpose || "For Sale") === "For Sale",
  ).length
  const forRentCount = properties.filter((p) => p.purpose === "For Rent").length
  const assignedCount = properties.filter((p) => Boolean(p.agent)).length

  const pct = (count: number) =>
    total > 0 ? `${Math.round((count / total) * 100)}%` : "0%"

  return (
    <section className="allocation-card">
      <div className="dashboard-card-heading">
        <div>
          <h2>Catalog breakdown</h2>
          <p>Live listing distribution</p>
        </div>
      </div>
      <div className="allocation-ring">
        <span>
          <strong>{total}</strong>
          {total === 1 ? "property" : "properties"}
        </span>
      </div>
      <ul>
        <li>
          <i className="allocation-one" />
          <span>For Sale</span>
          <strong>{pct(forSaleCount)}</strong>
        </li>
        <li>
          <i className="allocation-two" />
          <span>For Rent</span>
          <strong>{pct(forRentCount)}</strong>
        </li>
        <li>
          <i className="allocation-three" />
          <span>Agent Assigned</span>
          <strong>{pct(assignedCount)}</strong>
        </li>
      </ul>
    </section>
  )
}
