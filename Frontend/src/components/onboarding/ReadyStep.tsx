import { ShieldIcon } from "../common/Icons"
import { availableProperties } from "../../data/properties"

interface ReadyStepProps {
  goal: string
}

export default function ReadyStep({ goal }: ReadyStepProps) {
  return (
    <div className="onboarding-form-panel onboarding-complete">
      <span className="complete-shield">
        <ShieldIcon />
      </span>
      <p className="section-kicker">Your Home Search Workspace is Ready</p>
      <h2>We matched verified Akure properties to your preferences.</h2>
      <p>
        Your portal is configured for{" "}
        <strong>{goal === "Both" ? "Buying & Renting" : `${goal}ing`}</strong>{" "}
        with 0% extra agent fees, direct physical inspections, and instant
        tenancy applications.
      </p>
      <div className="recommendation-preview">
        {availableProperties.slice(0, 2).map((property) => (
          <article key={property.id}>
            <img alt={property.title} src={property.image} />
            <div>
              <span>{property.location}</span>
              <strong>{property.title}</strong>
              <small>
                {property.price} &bull; {property.beds} Bedrooms
              </small>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
