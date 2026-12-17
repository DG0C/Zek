import { useState } from "react"
import Logo from "../common/Logo"
import Arrow from "../common/Arrow"
import { DashboardIcon } from "../common/Icons"
import NavLink from "../common/NavLink"
import type { DashboardIconName } from "../../types"

interface DashboardSidebarProps {
  active: string
  onSelectTab?: (tab: string) => void
  savedCount?: number
  toursCount?: number
  appsCount?: number
}

interface SidebarItem {
  label: string
  icon: DashboardIconName
  badge?: number
}

export default function DashboardSidebar({
  active,
  onSelectTab,
  savedCount = 0,
  toursCount = 0,
  appsCount = 0,
}: DashboardSidebarProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  const items: SidebarItem[] = [
    { label: "Overview", icon: "grid" },
    { label: "Saved Homes", icon: "home", badge: savedCount },
    { label: "Inspections & Tours", icon: "wallet", badge: toursCount },
    { label: "Applications", icon: "chart", badge: appsCount },
    { label: "Inquiries", icon: "grid" },
    { label: "Preferences", icon: "settings" },
  ]

  const handleTabClick = (label: string) => {
    setMenuOpen(false)
    if (onSelectTab) {
      onSelectTab(label)
    }
  }

  return (
    <aside
      className={
        menuOpen ? "dashboard-sidebar dashboard-menu-open" : "dashboard-sidebar"
      }
    >
      <div className="sidebar-brand-box">
        <Logo />
        <span className="sidebar-portal-badge">Buyer &amp; Renter</span>
      </div>

      <nav aria-label="Buyer &amp; Renter Dashboard navigation">
        {items.map((item) => (
          <button
            className={active === item.label ? "active" : ""}
            key={item.label}
            onClick={() => handleTabClick(item.label)}
            type="button"
          >
            <DashboardIcon name={item.icon} />
            <span className="sidebar-label">{item.label}</span>
            {typeof item.badge === "number" && item.badge > 0 && (
              <span className="sidebar-item-badge">{item.badge}</span>
            )}
          </button>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <NavLink href="/properties">
          <DashboardIcon name="home" />
          <span>Browse All Listings</span>
        </NavLink>
        <NavLink href="/signed-out">
          <span>Sign out</span>
        </NavLink>
      </div>

      <button
        aria-expanded={menuOpen}
        aria-label={
          menuOpen ? "Close dashboard navigation" : "Open dashboard navigation"
        }
        className="dashboard-menu-toggle"
        onClick={() => setMenuOpen((value) => !value)}
        type="button"
      >
        <span />
        <span />
      </button>

      <div className="dashboard-mobile-menu">
        <p>Buyer &amp; Renter Portal</p>
        <nav aria-label="Mobile dashboard navigation">
          {items.map((item) => (
            <button
              className={active === item.label ? "active" : ""}
              key={item.label}
              onClick={() => handleTabClick(item.label)}
              type="button"
            >
              <DashboardIcon name={item.icon} />
              <span>{item.label}</span>
              {typeof item.badge === "number" && item.badge > 0 && (
                <span className="sidebar-item-badge">{item.badge}</span>
              )}
              <Arrow />
            </button>
          ))}
        </nav>
        <div className="dashboard-mobile-actions">
          <NavLink href="/properties" onClick={() => setMenuOpen(false)}>
            Browse Properties
          </NavLink>
          <NavLink href="/signed-out" onClick={() => setMenuOpen(false)}>
            Sign out
          </NavLink>
        </div>
      </div>
    </aside>
  )
}
