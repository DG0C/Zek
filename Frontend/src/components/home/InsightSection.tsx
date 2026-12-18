import Button from "../common/Button"
import Arrow from "../common/Arrow"
import { ShieldIcon } from "../common/Icons"
import { useRouter } from "../../context/RouterContext"
import { useProperties } from "../../context/PropertyContext"

export default function InsightSection() {
  const { navigate } = useRouter()
  const { properties } = useProperties()
  const spotlight = properties[0]

  return (
    <section className="insights" id="about">
      <div className="insight-intro">
        <p className="section-kicker">Research that moves you</p>
        <h2>
          Discover the value
          <br />
          behind smart property
          <br />
          investments
        </h2>
        <div className="intro-bottom">
          <p>
            We handle the heavy lifting by conducting in-depth research,
            analyzing the numbers, and finding high-performing properties for
            you.
          </p>
          <Button className="dark-cta" onClick={() => navigate("/properties")}>
            Find the best for you <Arrow />
          </Button>
        </div>
      </div>
      <div className="insight-dashboard">
        <div className="dashboard-top">
          <div className="mini-search">
            <svg
              aria-hidden="true"
              fill="none"
              height="14"
              viewBox="0 0 24 24"
              width="14"
            >
              <circle
                cx="11"
                cy="11"
                r="6"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <path
                d="m16 16 4 4"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="1.5"
              />
            </svg>
            Search active agent
          </div>
          <div className="trust-icon">
            <ShieldIcon />
          </div>
        </div>
        <div className="dashboard-copy">
          <div>
            <h3>Smart Suggestions</h3>
            <p>ZEK makes listings fit both your deal and property.</p>
          </div>
          <div>
            <h3>99% Trusted landlords</h3>
            <p>Landlords & buyers trust ZEK and return for more deals.</p>
          </div>
        </div>
        <div className="dashboard-feature">
          <div className="feature-map">
            <span className="route route-one" />
            <span className="route route-two" />
            <span className="hotspot">HOT</span>
          </div>
          <div className="feature-copy">
            <h3>Location That Matters</h3>
            <p>
              We Spotlights high-demand, high-grow areas backed by verified
              Agents.
            </p>
          </div>
          <article className="mini-property">
            <img
              alt={spotlight ? spotlight.title : "ZEK Verified Housing"}
              src={spotlight?.image || "/zek-brand-logo.png"}
            />
            <div>
              <strong>
                {spotlight ? spotlight.title : "Verified Akure Listings"}
              </strong>
              <span>{spotlight ? spotlight.price : "Zero Agent Fee"}</span>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
