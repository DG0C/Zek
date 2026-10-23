import { useState } from "react"
import { zekAgents, type Agent } from "../../data/agents"

export default function AgentDirectory() {
  const [selectedZone, setSelectedZone] = useState<string>("All")

  const filteredAgents = zekAgents.filter((agent) => {
    if (selectedZone === "All") return true
    if (selectedZone === "Alagbaka")
      return agent.zones.some((z) => z.toLowerCase().includes("alagbaka"))
    if (selectedZone === "Ijapo")
      return agent.zones.some((z) => z.toLowerCase().includes("ijapo"))
    if (selectedZone === "Oda & Ijoka")
      return agent.zones.some(
        (z) =>
          z.toLowerCase().includes("oda") || z.toLowerCase().includes("ijoka"),
      )
    if (selectedZone === "Legal & Commercial")
      return (
        agent.focus.toLowerCase().includes("legal") ||
        agent.focus.toLowerCase().includes("commercial")
      )
    return true
  })

  return (
    <section className="agents-directory-section" id="agents">
      <div className="directory-header">
        <div>
          <p className="section-kicker">Our Field Specialists</p>
          <h2>Meet Our Verified Akure Agents</h2>
          <p>
            Every ZEK agent is reviewed, certified, and operates directly in
            designated Akure neighborhoods for safe face-to-face inspections.
          </p>
        </div>

        {/* Filter buttons */}
        <div className="agent-zone-filters">
          {[
            "All",
            "Alagbaka",
            "Ijapo",
            "Oda & Ijoka",
            "Legal & Commercial",
          ].map((zone) => (
            <button
              key={zone}
              className={`zone-filter-btn ${
                selectedZone === zone ? "active" : ""
              }`}
              onClick={() => setSelectedZone(zone)}
              type="button"
            >
              {zone}
            </button>
          ))}
        </div>
      </div>

      {/* Agents Grid */}
      <div className="agents-grid">
        {filteredAgents.map((agent: Agent) => (
          <article key={agent.id} className="agent-card">
            <div className="agent-card-top">
              <div className="agent-avatar-wrap">
                <img alt={agent.name} src={agent.avatar} />
                <span className="agent-verified-icon" title="ZEK Certified">
                  ✓
                </span>
              </div>
              <div className="agent-primary-meta">
                <span className="agent-badge">ZEK Certified Agent</span>
                <h3>{agent.name}</h3>
                <p className="agent-role">{agent.role}</p>
                <div className="agent-stats">
                  <span className="rating-pill">
                    ★ {agent.rating} ({agent.reviewsCount} reviews)
                  </span>
                  <span className="listings-pill">
                    {agent.activeListingsCount} Active Listings
                  </span>
                </div>
              </div>
            </div>

            <div className="agent-card-body">
              <div className="agent-specialty">
                <strong>Focus:</strong>
                <span>{agent.focus}</span>
              </div>

              <div className="agent-zones">
                <strong>Neighborhoods:</strong>
                <div className="zone-tags">
                  {agent.zones.map((z, idx) => (
                    <span key={idx} className="zone-tag">
                      {z}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="agent-card-actions">
              <a
                className="agent-whatsapp-btn"
                href={`https://wa.me/${agent.whatsapp}?text=Hello%20${encodeURIComponent(
                  agent.name,
                )}%2C%20I%20saw%20your%20profile%20on%20ZEK%20and%20would%20like%20to%20inquire%20about%20properties%20in%20Akure.`}
                rel="noreferrer"
                target="_blank"
              >
                <span>WhatsApp</span>
              </a>

              <a className="agent-call-btn" href={`tel:${agent.phone}`}>
                <span>Call Agent</span>
              </a>

              <a
                className="agent-email-btn"
                href={`mailto:${agent.email}?subject=Property%20Inquiry%20via%20ZEK`}
              >
                <span>Email</span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
