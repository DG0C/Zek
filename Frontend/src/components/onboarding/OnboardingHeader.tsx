import Logo from "../common/Logo"
import NavLink from "../common/NavLink"

export default function OnboardingHeader() {
  return (
    <header className="onboarding-header">
      <Logo />
      <div>
        <span>Need help?</span>
        <button type="button">Talk to an agent</button>
        <NavLink href="/">Save & exit</NavLink>
      </div>
    </header>
  )
}
