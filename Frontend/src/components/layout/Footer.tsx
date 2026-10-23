import Logo from "../common/Logo"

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
          &copy; 2025 ZEK &bull; Housing for everyone
        </span>
      </div>

      <div className="footer-right">
        <span className="footer-meta-note">
          Akure Metro &bull; Verified Housing
        </span>
      </div>
    </footer>
  )
}
