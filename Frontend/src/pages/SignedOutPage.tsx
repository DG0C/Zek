import { useEffect } from "react"
import Logo from "../components/common/Logo"
import Arrow from "../components/common/Arrow"
import { ShieldIcon } from "../components/common/Icons"
import NavLink from "../components/common/NavLink"
import { propertyPhoto } from "../data/properties"
import { useProperties } from "../context/PropertyContext"

export default function SignedOutPage() {
  const { currentUser, logout } = useProperties()

  useEffect(() => {
    if (currentUser) {
      logout()
    }
  }, [currentUser, logout])

  return (
    <main className="signed-out-page">
      <section className="signed-out-panel">
        <div className="signed-out-logo">
          <Logo />
        </div>
        <div className="signed-out-content">
          <div className="signed-out-mark">
            <svg
              aria-hidden="true"
              fill="none"
              height="28"
              viewBox="0 0 24 24"
              width="28"
            >
              <path
                d="M8 12h12m-4-4 4 4-4 4M11 5H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h6"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
              />
            </svg>
          </div>
          <p className="section-kicker">Signed out securely</p>
          <h1>
            We’ll see you
            <br />
            again <em>soon.</em>
          </h1>
          <p>
            You’ve been safely signed out of your ZEK account. Your information
            are secure.
          </p>
          <div className="signed-out-actions">
            <NavLink className="signed-out-primary" href="/auth?mode=signin">
              Sign in again <Arrow />
            </NavLink>
            <NavLink className="signed-out-secondary" href="/">
              Return to home
            </NavLink>
          </div>
        </div>
        <p className="signed-out-help">
          Need help accessing your account?{" "}
          <a href="mailto:support@zek.com">Contact support</a>
        </p>
      </section>
      <section className="signed-out-visual">
        <img alt="A peaceful modern home at sunset" src={propertyPhoto} />
        <div className="signed-out-overlay">
          <div>
            <span>While you’re away</span>
            <strong>We keep searching for you.</strong>
            <p>We’ll keep searching and preparing your next notification.</p>
          </div>
          <div className="signed-out-security">
            <ShieldIcon />
            <span>
              <strong>Session protected</strong>
              Your account has been securely closed
            </span>
          </div>
        </div>
      </section>
    </main>
  )
}
