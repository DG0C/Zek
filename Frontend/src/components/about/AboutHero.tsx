import Arrow from "../common/Arrow"
import { ShieldIcon } from "../common/Icons"
import NavLink from "../common/NavLink"
import { propertyPhoto } from "../../data/properties"

export default function AboutHero() {
  return (
    <section className="about-hero">
      <div className="about-hero-copy">
        <p className="section-kicker">Our purpose</p>
        <h1>
          Live in a comfortable space
          <br />
          within <em>Akure</em>
        </h1>
        <p>
          ZEK gives everyone free access to own or rent a property with no extra
          agent charge, clear communication, face-to-face interaction with
          Agents, without stress.
        </p>
        <div className="about-hero-actions">
          <NavLink className="about-primary-action" href="/properties">
            Explore properties <Arrow />
          </NavLink>
          <a className="about-text-action" href="#how-it-works">
            See how it works
          </a>
        </div>
      </div>
      <div className="about-hero-visual">
        <img alt="Modern residence selected by ZEK" src={propertyPhoto} />
        <div className="about-floating-stat">
          <span>Available properties</span>
          <strong>99%</strong>
          <small>Guarantee</small>
        </div>
        <div className="about-image-label">
          <ShieldIcon />
          <span>
            <strong>Team reviewed</strong>
            Research-backed listings
          </span>
        </div>
      </div>
    </section>
  )
}
