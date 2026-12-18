import { useProperties } from "../../context/PropertyContext"

export default function PerformanceCard() {
  const { properties, messages, tours } = useProperties()

  const available = properties.filter(
    (p) => !p.status || p.status === "Available",
  ).length
  const assigned = properties.filter((p) => Boolean(p.agent)).length

  return (
    <section className="performance-card">
      <div className="dashboard-card-heading">
        <div>
          <h2>Live platform activity</h2>
          <p>Real-time summary of listings, leads, and tours</p>
        </div>
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
          gap: "12px",
          padding: "16px 0",
        }}
      >
        <div>
          <span style={{ color: "#767d72", fontSize: "11px" }}>Available</span>
          <strong style={{ display: "block", fontSize: "24px" }}>
            {available}
          </strong>
        </div>
        <div>
          <span style={{ color: "#767d72", fontSize: "11px" }}>Assigned</span>
          <strong style={{ display: "block", fontSize: "24px" }}>
            {assigned}
          </strong>
        </div>
        <div>
          <span style={{ color: "#767d72", fontSize: "11px" }}>Inquiries</span>
          <strong style={{ display: "block", fontSize: "24px" }}>
            {messages.length}
          </strong>
        </div>
        <div>
          <span style={{ color: "#767d72", fontSize: "11px" }}>Tours</span>
          <strong style={{ display: "block", fontSize: "24px" }}>
            {tours.length}
          </strong>
        </div>
      </div>
    </section>
  )
}
