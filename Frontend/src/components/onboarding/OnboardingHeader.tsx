import Logo from "../common/Logo"
import NavLink from "../common/NavLink"
import { useRouter } from "../../context/RouterContext"

export default function OnboardingHeader() {
  const { navigate } = useRouter()

  return (
    <header className="onboarding-header">
      <Logo />
      <div>
        <span>Need help?</span>
        <button type="button" onClick={() => navigate("/contact")}>
          Contact Support
        </button>
        <NavLink href="/">Save & exit</NavLink>
      </div>
    </header>
  )
}
