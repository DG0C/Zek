import Logo from "../common/Logo"
import { useProperties } from "../../context/PropertyContext"

export default function AuthVisual() {
  const { properties } = useProperties()
  const featured = properties[0]

  return (
    <section className="auth-visual">
      <div className="auth-logo">
        <Logo />
      </div>
      <div className="auth-visual-copy">
        <p className="eyebrow">
          <span />
          Buy/Rent with confidence
        </p>
        <h1>
          Properties,
          <br />
          on ZEK.
        </h1>
        <p>Verified housing access across Akure with zero extra agent fees.</p>
      </div>
      <article className="auth-property-card">
        <img
          alt={featured ? featured.title : "ZEK Real Estate"}
          src={featured?.image || "/zek-brand-logo.png"}
        />
        <div>
          <span>{featured ? "Featured property" : "ZEK Platform"}</span>
          <strong>{featured ? featured.title : "Verified Housing"}</strong>
          <p>{featured ? featured.price : "100% Zero Extra Agent Fee"}</p>
        </div>
      </article>
    </section>
  )
}
