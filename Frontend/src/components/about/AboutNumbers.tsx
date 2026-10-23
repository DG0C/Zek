import { metrics } from "../../data/metrics"

export default function AboutNumbers() {
  return (
    <section className="about-numbers" aria-label="ZEK platform statistics">
      {metrics.map((metric) => (
        <div key={metric.value}>
          <strong>{metric.value}</strong>
          <span>{metric.label.replace("\n", " ")}</span>
        </div>
      ))}
    </section>
  )
}
