import Logo from "../common/Logo"
import NavLink from "../common/NavLink"
import { propertyPhoto } from "../../data/properties"

export default function AuthVisual() {
  return (
    <section className="auth-visual">
      <NavLink className="auth-logo" href="/" aria-label="Return to ZEK home">
        <Logo />
      </NavLink>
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
        <p>Join thousands of owners accessing real properties.</p>
      </div>
      <article className="auth-property-card">
        <img alt="Contemporary luxury property" src={propertyPhoto} />
        <div>
          <span>Featured property</span>
          <strong>GRA Residence</strong>
          <p>100% Trusted</p>
        </div>
      </article>
    </section>
  )
}
