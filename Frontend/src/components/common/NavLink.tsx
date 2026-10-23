import type { ReactNode, MouseEvent } from "react"
import { useRouter } from "../../context/RouterContext"

interface NavLinkProps {
  href: string
  className?: string
  children: ReactNode
  onClick?: () => void
  "aria-label"?: string
  role?: string
}

export default function NavLink({
  href,
  className = "",
  children,
  onClick,
  "aria-label": ariaLabel,
  role,
}: NavLinkProps) {
  const { navigate } = useRouter()

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (onClick) {
      onClick()
    }
    if (
      !e.defaultPrevented &&
      e.button === 0 &&
      !e.metaKey &&
      !e.altKey &&
      !e.ctrlKey &&
      !e.shiftKey
    ) {
      e.preventDefault()
      navigate(href)
    }
  }

  return (
    <a
      aria-label={ariaLabel}
      className={className}
      href={href}
      onClick={handleClick}
      role={role}
    >
      {children}
    </a>
  )
}
