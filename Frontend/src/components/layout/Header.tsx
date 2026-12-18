import { useState } from "react"
import Logo from "../common/Logo"
import Button from "../common/Button"
import Arrow from "../common/Arrow"
import NavLink from "../common/NavLink"
import { useRouter } from "../../context/RouterContext"
import { useProperties } from "../../context/PropertyContext"

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { path, navigate } = useRouter()
  const { currentUser, logout } = useProperties()

  const handleSignOut = () => {
    logout()
    navigate("/signed-out")
  }

  const initials = currentUser?.name
    ? currentUser.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .slice(0, 2)
    : "ZK"

  return (
    <header className={menuOpen ? "site-header menu-open" : "site-header"}>
      <Logo />
      <nav aria-label="Main navigation">
        <NavLink className={path === "/" ? "active" : ""} href="/">
          Home
        </NavLink>
        <NavLink href="/properties">Properties</NavLink>
        <NavLink href="/about">About</NavLink>
        <NavLink href="/contact">Contact</NavLink>
      </nav>
      <div className="header-actions">
        {currentUser ? (
          <div className="header-user-session">
            <button
              type="button"
              className="btn-header-portal"
              onClick={() => navigate("/dashboard")}
              title="Open your Buyer & Renter Portal"
            >
              <span className="header-avatar-circle">{initials}</span>
              <span>My Portal</span>
            </button>
            <button
              type="button"
              className="btn-header-logout"
              onClick={handleSignOut}
              title="Sign out of your account"
            >
              Sign out
            </button>
          </div>
        ) : (
          <>
            <button
              className="login"
              onClick={() => navigate("/auth?mode=signin")}
              type="button"
            >
              Login
            </button>
            <Button className="join-button" onClick={() => navigate("/auth")}>
              Join Now <Arrow direction="down" />
            </Button>
          </>
        )}
      </div>
      <button
        aria-expanded={menuOpen}
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        className="menu-toggle"
        onClick={() => setMenuOpen((value) => !value)}
        type="button"
      >
        <span />
        <span />
      </button>
      <div className="mobile-menu">
        <nav aria-label="Mobile navigation">
          <NavLink href="/" onClick={() => setMenuOpen(false)}>
            <span>01</span> Home
          </NavLink>
          <NavLink href="/properties" onClick={() => setMenuOpen(false)}>
            <span>02</span> Properties
          </NavLink>
          <NavLink href="/about" onClick={() => setMenuOpen(false)}>
            <span>03</span> About
          </NavLink>
          <NavLink href="/contact" onClick={() => setMenuOpen(false)}>
            <span>04</span> Contact
          </NavLink>
        </nav>
        <div className="mobile-menu-actions">
          {currentUser ? (
            <>
              <button
                type="button"
                className="btn-header-portal mobile-portal-btn"
                onClick={() => {
                  setMenuOpen(false)
                  navigate("/dashboard")
                }}
              >
                <span className="header-avatar-circle">{initials}</span>
                <span>My Buyer/Renter Portal</span>
              </button>
              <button
                type="button"
                className="btn-header-logout"
                onClick={() => {
                  setMenuOpen(false)
                  handleSignOut()
                }}
              >
                Sign out
              </button>
            </>
          ) : (
            <>
              <NavLink
                href="/auth?mode=signin"
                onClick={() => setMenuOpen(false)}
              >
                Login
              </NavLink>
              <NavLink
                className="mobile-join"
                href="/auth"
                onClick={() => setMenuOpen(false)}
              >
                Join Now <Arrow />
              </NavLink>
            </>
          )}
        </div>
        <p>Smart real estate investing, made accessible.</p>
      </div>
    </header>
  )
}
