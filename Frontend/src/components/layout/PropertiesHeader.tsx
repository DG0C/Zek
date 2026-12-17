import { useState } from "react"
import Logo from "../common/Logo"
import Arrow from "../common/Arrow"
import NavLink from "../common/NavLink"
import { useProperties } from "../../context/PropertyContext"
import { useRouter } from "../../context/RouterContext"

interface PropertiesHeaderProps {
  activePage?: "home" | "properties" | "about" | "contact"
}

export default function PropertiesHeader({
  activePage = "properties",
}: PropertiesHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const { currentUser, logout } = useProperties()
  const { navigate } = useRouter()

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
    : "AM"

  return (
    <header
      className={menuOpen ? "properties-header menu-open" : "properties-header"}
    >
      <Logo />
      <nav aria-label="Page navigation">
        <NavLink className={activePage === "home" ? "active" : ""} href="/">
          Home
        </NavLink>
        <NavLink
          className={activePage === "properties" ? "active" : ""}
          href="/properties"
        >
          Properties
        </NavLink>
        <NavLink
          className={activePage === "about" ? "active" : ""}
          href="/about"
        >
          About
        </NavLink>
        <NavLink
          className={activePage === "contact" ? "active" : ""}
          href="/contact"
        >
          Contact
        </NavLink>
      </nav>
      <div className="properties-header-actions">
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
              title="Sign out"
            >
              Sign out
            </button>
          </div>
        ) : (
          <>
            <NavLink href="/auth?mode=signin">Sign in</NavLink>
            <NavLink className="properties-join" href="/auth">
              Join now <Arrow />
            </NavLink>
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
          <NavLink
            className={activePage === "home" ? "active" : ""}
            href="/"
            onClick={() => setMenuOpen(false)}
          >
            <span>01</span> Home
          </NavLink>
          <NavLink
            className={activePage === "properties" ? "active" : ""}
            href="/properties"
            onClick={() => setMenuOpen(false)}
          >
            <span>02</span> Properties
          </NavLink>
          <NavLink
            className={activePage === "about" ? "active" : ""}
            href="/about"
            onClick={() => setMenuOpen(false)}
          >
            <span>03</span> About
          </NavLink>
          <NavLink
            className={activePage === "contact" ? "active" : ""}
            href="/contact"
            onClick={() => setMenuOpen(false)}
          >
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
