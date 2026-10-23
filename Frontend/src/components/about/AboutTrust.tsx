import { ShieldIcon } from "../common/Icons"
import { secondaryPhoto } from "../../data/properties"

export default function AboutTrust() {
  return (
    <section className="about-trust">
      <div className="about-trust-image">
        <img
          alt="Contemporary investment property with a pool"
          src={secondaryPhoto}
        />
      </div>
      <div className="about-trust-copy">
        <p className="section-kicker">Built around trust</p>
        <h2>Clear information. Zero hidden surprises.</h2>
        <p>
          Every part of ZEK is designed to help you understand what you’re
          Renting or buying.
        </p>
        <ul>
          <li>
            <ShieldIcon />
            <span>
              <strong>Team verified</strong>
              Every property is reviewed by our Agents
            </span>
          </li>
          <li>
            <ShieldIcon />
            <span>
              <strong>Transparent projections</strong>
              Clear assumptions and expected performance.
            </span>
          </li>
          <li>
            <ShieldIcon />
            <span>
              <strong>Ongoing visibility</strong>
              Follow up with your agent and get updates on the dashboard.
            </span>
          </li>
        </ul>
      </div>
    </section>
  )
}
