import { buildLiveMetrics } from "../../data/metrics"
import { useProperties } from "../../context/PropertyContext"

export default function AboutNumbers() {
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
    <section className="about-numbers" aria-label="ZEK platform statistics">
      {liveMetrics.map((metric) => (
        <div key={metric.label}>
          <strong>{metric.value}</strong>
          <span>{metric.label.replace("\n", " ")}</span>
        </div>
      ))}
    </section>
  )
}
