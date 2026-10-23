interface GoalsStepProps {
  goal: string
  onGoalChange: (goal: string) => void
}

const GOALS = [
  {
    value: "Rent",
    title: "Rent a Home in Akure",
    text: "Find verified flats, apartments, and bungalows with 0% extra agent surcharge",
  },
  {
    value: "Buy",
    title: "Buy a Home or Land",
    text: "Acquire prime residential duplexes and titled land in Alagbaka, Ijapo, or Oda Road",
  },
  {
    value: "Both",
    title: "Both Renting & Buying",
    text: "Seeking immediate rental accommodation while exploring high-value property purchases",
  },
]

export default function GoalsStep({ goal, onGoalChange }: GoalsStepProps) {
  return (
    <div className="onboarding-form-panel">
      <p className="section-kicker">Home Hunter Profile</p>
      <h2>What kind of property are you looking for in Akure?</h2>
      <p>
        Select your primary housing intent so we can customize your portal and
        tour availability.
      </p>
      <div className="goal-options">
        {GOALS.map(({ value, title, text }) => (
          <button
            className={goal === value ? "active" : ""}
            key={value}
            onClick={() => onGoalChange(value)}
            type="button"
          >
            <span>{value.charAt(0)}</span>
            <div>
              <strong>{title}</strong>
              <small>{text}</small>
            </div>
            <i />
          </button>
        ))}
      </div>
    </div>
  )
}
