import Logo from "../common/Logo"
import NavLink from "../common/NavLink"

interface FooterProps {
  className?: string
  tagline?: string
  id?: string
}

export default function Footer({
  className,
  tagline: _tagline,
  id,
}: FooterProps) {
  return (
    <footer className={className} id={id}>
      <div className="footer-left">
        <Logo />
      </div>

      <div className="footer-center">
        <span className="footer-copyright">
          &copy; {new Date().getFullYear()} ZEK &bull; Housing for everyone
        </span>
      </div>

      <div className="footer-right" style={{ gap: "12px" }}>
        <span className="footer-meta-note">
          Akure Metro &bull; Verified Housing
        </span>
        <NavLink className="footer-agent-access-link" href="/admin">
          Owner / Admin
        </NavLink>
      </div>
    </footer>
  )
}
