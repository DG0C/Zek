import Arrow from "../common/Arrow"
import NavLink from "../common/NavLink"
import { useProperties } from "../../context/PropertyContext"
import { useRouter } from "../../context/RouterContext"

export default function HoldingsCard() {
  const { navigate } = useRouter()
  const { properties } = useProperties()
  const holdings = properties.slice(0, 3)

  return (
    <section className="holdings-card">
      <div className="dashboard-card-heading">
        <div>
          <h2>Active properties</h2>
          <p>Live listings in the ZEK catalog</p>
        </div>
        <NavLink href="/properties">
          View all <Arrow />
        </NavLink>
      </div>
      {holdings.length === 0 ? (
        <p style={{ color: "#767d72", fontSize: "12px", padding: "18px 0" }}>
          No properties listed yet.
        </p>
      ) : (
        <div className="holdings-table">
          {holdings.map((property) => (
            <article key={property.id}>
              <img alt={property.title} src={property.image} />
              <div className="holding-name">
                <strong>{property.title}</strong>
                <span>{property.location}</span>
              </div>
              <div>
                <span>Price</span>
                <strong>{property.price}</strong>
              </div>
              <div>
                <span>Est. yield</span>
                <strong className="positive">{property.yield || "—"}</strong>
              </div>
              <div>
                <span>Status</span>
                <strong>{property.status || "Available"}</strong>
              </div>
              <button
                aria-label={`View ${property.title}`}
                onClick={() => navigate(`/property/${property.id}`)}
                type="button"
              >
                <Arrow />
              </button>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}
