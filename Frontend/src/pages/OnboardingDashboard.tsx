import { useState } from "react"
import Button from "../components/common/Button"
import Arrow from "../components/common/Arrow"
import OnboardingHeader from "../components/onboarding/OnboardingHeader"
import OnboardingProgress from "../components/onboarding/OnboardingProgress"
import GoalsStep from "../components/onboarding/GoalsStep"
import ProfileStep from "../components/onboarding/ProfileStep"
import ReadyStep from "../components/onboarding/ReadyStep"
import { useRouter } from "../context/RouterContext"

export default function OnboardingDashboard() {
  const [step, setStep] = useState(1)
  const [goal, setGoal] = useState("Rent")
  const { navigate } = useRouter()

  const steps = ["Housing Intent", "Neighborhood & Budget", "Ready to Tour"]

  return (
    <div className="onboarding-dashboard">
      <OnboardingHeader />
      <main>
        <OnboardingProgress step={step} steps={steps} />

        <section className="onboarding-content">
          <div className="onboarding-step-count">Step {step} of 3</div>

          {step === 1 && <GoalsStep goal={goal} onGoalChange={setGoal} />}
          {step === 2 && <ProfileStep />}
          {step === 3 && <ReadyStep goal={goal} />}

          <div className="onboarding-controls">
            <button
              disabled={step === 1}
              onClick={() => setStep((value) => value - 1)}
              type="button"
            >
              Back
            </button>
            <button
              type="button"
              className="onboarding-skip-btn"
              onClick={() => navigate("/dashboard")}
              style={{
                background: "none",
                border: "0",
                color: "#546051",
                fontSize: "12px",
                fontWeight: "600",
                cursor: "pointer",
                textDecoration: "underline",
              }}
            >
              Skip to My Portal &rarr;
            </button>
            {step < 3 ? (
              <Button onClick={() => setStep((value) => value + 1)}>
                Continue <Arrow />
              </Button>
            ) : (
              <Button onClick={() => navigate("/dashboard")}>
                Go to Buyer &amp; Renter Portal <Arrow />
              </Button>
            )}
          </div>
        </section>
      </main>
    </div>
  )
}
