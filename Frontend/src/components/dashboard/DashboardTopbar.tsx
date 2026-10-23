interface DashboardTopbarProps {
  userName?: string
  role?: string
  date?: string
  unreadCount?: number
  onOpenUploadModal?: () => void
  onOpenBookTour?: () => void
  onOpenMessages?: () => void
  selectedMode?: "All" | "To Buy" | "To Rent"
  onModeChange?: (mode: "All" | "To Buy" | "To Rent") => void
}

export default function DashboardTopbar({
  userName = "Alex Morgan",
  role = "Verified Home Buyer & Renter",
  date,
  unreadCount = 0,
  onOpenUploadModal,
  onOpenBookTour,
  onOpenMessages,
  selectedMode,
  onModeChange,
}: DashboardTopbarProps) {
  const currentDate =
    date ||
    new Date().toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
    })

  const initials = userName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)

  return (
    <header className="dashboard-topbar">
      <div>
        <p>{currentDate}</p>
        <h1>Welcome back, {userName.split(" ")[0] || userName}.</h1>
      </div>

      <div className="dashboard-topbar-actions">
        {selectedMode && onModeChange && (
          <div className="topbar-mode-selector">
            {(["All", "To Buy", "To Rent"] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                className={selectedMode === mode ? "active" : ""}
                onClick={() => onModeChange(mode)}
              >
                {mode}
              </button>
            ))}
          </div>
        )}

        {onOpenBookTour && (
          <button
            type="button"
            className="topbar-upload-btn topbar-tour-btn"
            onClick={onOpenBookTour}
          >
            <svg
              fill="none"
              height="16"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              width="16"
            >
              <rect height="18" rx="2" ry="2" width="18" x="3" y="4" />
              <line x1="16" x2="16" y1="2" y2="6" />
              <line x1="8" x2="8" y1="2" y2="6" />
              <line x1="3" x2="21" y1="10" y2="10" />
            </svg>
            <span>+ Book Inspection</span>
          </button>
        )}

        {onOpenUploadModal && (
          <button
            type="button"
            className="topbar-upload-btn"
            onClick={onOpenUploadModal}
          >
            <svg
              fill="none"
              height="16"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              width="16"
            >
              <line x1="12" x2="12" y1="5" y2="19" />
              <line x1="5" x2="19" y1="12" y2="12" />
            </svg>
            <span>+ Upload House</span>
          </button>
        )}

        <div className="dashboard-user">
          <button
            aria-label="View notifications and agent communications"
            type="button"
            className="notifications-btn"
            onClick={onOpenMessages}
            title={`${unreadCount} notifications`}
          >
            {unreadCount > 0 && <span className="notification-dot" />}
            <svg
              aria-hidden="true"
              fill="none"
              height="18"
              viewBox="0 0 24 24"
              width="18"
            >
              <path
                d="M6 17h12l-1.5-2v-4a4.5 4.5 0 0 0-9 0v4L6 17Zm4 3h4"
                stroke="currentColor"
                strokeWidth="1.5"
              />
            </svg>
          </button>

          <div className="user-avatar">{initials}</div>
          <span>
            <strong>{userName}</strong>
            {role}
          </span>
        </div>
      </div>
    </header>
  )
}
