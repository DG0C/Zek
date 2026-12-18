import { useRouter } from "../../context/RouterContext"

interface LogoProps {
  href?: string
  className?: string
}

export default function Logo({ href = "/", className = "logo" }: LogoProps) {
  const { navigate } = useRouter()

  return (
    <a
      className={className}
      href={href}
      aria-label="ZEK"
      onClick={(e) => {
        if (!e.metaKey && !e.ctrlKey) {
          e.preventDefault()
          navigate(href)
        }
      }}
    >
      <img
        src="/zek-brand-logo.png"
        alt=""
        aria-hidden="true"
        className="logo-mark-img"
      />
      <span>ZEK</span>
    </a>
  )
}
