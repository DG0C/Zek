import Arrow from "../common/Arrow"
import NavLink from "../common/NavLink"
import { availableProperties } from "../../data/properties"
import { useRouter } from "../../context/RouterContext"

interface HoldingItem {
  id: number
  title: string
  location: string
  image: string
  yield: string
  invested: string
  ownership: string
}

export default function HoldingsCard() {
  const { navigate } = useRouter()
  const holdings: HoldingItem[] = availableProperties
    .slice(0, 3)
    .map((property, index) => ({
      id: property.id,
      title: property.title,
      location: property.location,
      image: property.image,
      yield: property.yield,
      invested: ["$72,500", "$58,000", "$46,250"][index],
      ownership: ["18.5%", "14.2%", "11.8%"][index],
    }))

  return (
    <section className="holdings-card">
      <div className="dashboard-card-heading">
        <div>
          <h2>Your properties</h2>
          <p>Current active investments</p>
        </div>
        <NavLink href="/properties">
          View all <Arrow />
        </NavLink>
      </div>
      <div className="holdings-table">
        {holdings.map((property) => (
          <article key={property.id}>
            <img alt="" src={property.image} />
            <div className="holding-name">
              <strong>{property.title}</strong>
              <span>{property.location}</span>
            </div>
            <div>
              <span>Invested</span>
              <strong>{property.invested}</strong>
            </div>
            <div>
              <span>Annual yield</span>
              <strong className="positive">{property.yield}</strong>
            </div>
            <div>
              <span>Ownership</span>
              <strong>{property.ownership}</strong>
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
    </section>
  )
}
