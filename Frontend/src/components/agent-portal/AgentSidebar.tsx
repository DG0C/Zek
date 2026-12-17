import { useState } from "react"
import Logo from "../common/Logo"
import Arrow from "../common/Arrow"
import { DashboardIcon } from "../common/Icons"
import NavLink from "../common/NavLink"
import { useProperties } from "../../context/PropertyContext"
import type { Agent } from "../../data/agents"
import type { DashboardIconName } from "../../types"

interface AgentSidebarProps {
  active: string
  agent: Agent
  onSelectTab: (tab: string) => void
  onSignOut: () => void
}

interface SidebarItem {
  id: string
  label: string
  icon: DashboardIconName
  badge?: number
}

export default function AgentSidebar({
  active,
  agent,
  onSelectTab,
  onSignOut,
}: AgentSidebarProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const { unreadMessagesCount } = useProperties()

  const items: SidebarItem[] = [
    { id: "Overview", label: "Overview", icon: "grid" },
    { id: "Houses", label: "Houses & Upload", icon: "home" },
    {
      id: "Messages",
      label: "Messages & Leads",
      icon: "message",
      badge: unreadMessagesCount,
    },
    { id: "Analytics", label: "Analytics", icon: "chart" },
  ]

  const handleTabClick = (tabId: string) => {
    setMenuOpen(false)
    onSelectTab(tabId)
  }

  const initials = agent.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)

  return (
    <aside
      className={
        menuOpen ? "dashboard-sidebar dashboard-menu-open" : "dashboard-sidebar"
      }
    >
      <div className="sidebar-brand-row">
        <Logo />
        <span className="sidebar-agent-pill">Agent Portal</span>
      </div>

      <div className="agent-badge-chip">
        <span className="live-dot" />
        <span>ID: {agent.agentIdNumber}</span>
      </div>

      <nav aria-label="Agent dashboard navigation">
        {items.map((item) => {
          const isActive = active === item.id
          return (
            <button
              className={isActive ? "active" : ""}
              key={item.id}
              onClick={() => handleTabClick(item.id)}
              type="button"
            >
              <DashboardIcon name={item.icon} />
              <span className="nav-label">{item.label}</span>
              {Boolean(item.badge && item.badge > 0) && (
                <span className="sidebar-badge">{item.badge}</span>
              )}
            </button>
          )
        })}
      </nav>

      {/* Agent Profile Box */}
      <div className="sidebar-agent-profile">
        {agent.avatar ? (
          <img
            src={agent.avatar}
            alt={agent.name}
            className="agent-avatar-img"
          />
        ) : (
          <div className="agent-avatar-circle">{initials}</div>
        )}
        <div className="agent-profile-text">
          <strong>{agent.name}</strong>
          <small>{agent.role}</small>
        </div>
      </div>

      <div className="sidebar-bottom">
        <NavLink href="/properties">
          <span>&larr; View Public Catalog</span>
        </NavLink>
        <button type="button" onClick={onSignOut} className="agent-signout-btn">
          <svg
            fill="none"
            height="14"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.8"
            viewBox="0 0 24 24"
            width="14"
          >
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" />
          </svg>
          Lock &amp; Sign Out
        </button>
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

      {/* Mobile Menu */}
      <div className="dashboard-mobile-menu">
        <p>Agent Navigation</p>
        <nav aria-label="Mobile agent navigation">
          {items.map((item) => (
            <button
              className={active === item.id ? "active" : ""}
              key={item.id}
              onClick={() => handleTabClick(item.id)}
              type="button"
            >
              <DashboardIcon name={item.icon} />
              <span>{item.label}</span>
              {Boolean(item.badge && item.badge > 0) && (
                <span className="sidebar-badge">{item.badge}</span>
              )}
              <Arrow />
            </button>
          ))}
        </nav>
        <div className="dashboard-mobile-actions">
          <NavLink href="/properties" onClick={() => setMenuOpen(false)}>
            View Public Catalog
          </NavLink>
          <button
            type="button"
            onClick={onSignOut}
            className="mobile-signout-btn"
          >
            Lock &amp; Sign Out
          </button>
        </div>
      </div>
    </aside>
  )
}
