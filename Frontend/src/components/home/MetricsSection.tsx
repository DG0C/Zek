import { buildLiveMetrics } from "../../data/metrics"
import { useProperties } from "../../context/PropertyContext"

export default function MetricsSection() {
  const { agents, properties } = useProperties()
  const closedCount = properties.filter(
    (p) => p.status === "Sold" || p.status === "Rented",
  ).length
  const liveMetrics = buildLiveMetrics(
    agents.length,
    properties.length,
    closedCount,
  )

  return (
    <section className="metrics" aria-label="ZEK statistics">
      {liveMetrics.map((metric) => (
        <div className="metric" key={metric.label}>
          <strong>{metric.value}</strong>
          <span>{metric.label}</span>
        </div>
      ))}
    </section>
  )
}
