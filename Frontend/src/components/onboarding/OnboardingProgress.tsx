import { ShieldIcon } from "../common/Icons"

interface OnboardingProgressProps {
  step: number
  steps: string[]
}

export default function OnboardingProgress({
  step,
  steps,
}: OnboardingProgressProps) {
  const stepSubtitles = [
    "Define what matters to you",
    "Set your preferences",
    "Find your first opportunity",
  ]

  return (
    <aside className="onboarding-progress">
      <p>Account setup</p>
      <h1>Let’s build your investment plan.</h1>
      <span className="setup-time">Takes about 3 minutes</span>
      <ol>
        {steps.map((label, index) => (
          <li
            className={
              step === index + 1 ? "active" : step > index + 1 ? "complete" : ""
            }
            key={label}
          >
            <span>{step > index + 1 ? "Done" : index + 1}</span>
            <div>
              <strong>{label}</strong>
              <small>{stepSubtitles[index]}</small>
            </div>
          </li>
        ))}
      </ol>
      <div className="onboarding-assurance">
        <ShieldIcon />
        <span>
          <strong>Your information is secure</strong>
          We use bank-level encryption to protect your data.
        </span>
      </div>
    </aside>
  )
}
