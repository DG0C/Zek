import Arrow from "../common/Arrow"
import NavLink from "../common/NavLink"

export default function AboutCta() {
  return (
    <section className="about-cta">
      <p className="section-kicker">Start living comfortable</p>
      <h2>Make your next house a nice one.</h2>
      <p>Explore current properties or create your account to get started.</p>
      <div>
        <NavLink className="about-primary-action" href="/properties">
          View properties <Arrow />
        </NavLink>
        <NavLink className="about-secondary-action" href="/auth">
          Join ZEK
        </NavLink>
      </div>
    </section>
  )
}
