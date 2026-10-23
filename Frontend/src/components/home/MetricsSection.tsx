import { metrics } from "../../data/metrics"

export default function MetricsSection() {
  return (
    <section className="metrics" aria-label="ZEK statistics">
      {metrics.map((metric) => (
        <div className="metric" key={metric.value}>
          <strong>{metric.value}</strong>
          <span>{metric.label}</span>
        </div>
      ))}
    </section>
  )
}
