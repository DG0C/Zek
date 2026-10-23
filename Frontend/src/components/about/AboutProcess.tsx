import { aboutSteps } from "../../data/content"

export default function AboutProcess() {
  return (
    <section className="about-process" id="how-it-works">
      <div className="about-process-heading">
        <p className="section-kicker">How ZEK works</p>
        <h2>From live market data to your next move.</h2>
        <p>
          We cut through the noise and handle the background complexity of real
          property. You get seamless discovery, free listings, and direct access
          so you can trade property on your own terms without paying steep agent
          commissions.
        </p>
      </div>
      <div className="about-steps">
        {aboutSteps.map((step) => (
          <article key={step.number}>
            <span>{step.number}</span>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
