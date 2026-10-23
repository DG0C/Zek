import { useState } from "react"
import { useProperties } from "../../context/PropertyContext"
import { useRouter } from "../../context/RouterContext"
import type { InquiryMessage } from "../../types"

export default function MessagesManagement() {
  const {
    messages,
    unreadMessagesCount,
    updateMessageStatus,
    replyToMessage,
    deleteMessage,
  } = useProperties()

  const { navigate } = useRouter()

  const [activeFilter, setActiveFilter] =
    useState<"all" | "buy" | "rent" | "inspection" | "unread">("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [replyTextMap, setReplyTextMap] = useState<Record<string, string>>({})
  const [expandedReplyId, setExpandedReplyId] = useState<string | null>(null)

  const filteredMessages = messages.filter((m) => {
    const matchesFilter =
      activeFilter === "all"
        ? true
        : activeFilter === "unread"
          ? m.status === "new"
          : m.type === activeFilter

    const matchesSearch =
      `${m.clientName} ${m.clientPhone} ${m.propertyTitle || ""} ${m.message} ${
        m.clientEmail || ""
      }`
        .toLowerCase()
        .includes(searchQuery.toLowerCase())

    return matchesFilter && matchesSearch
  })

  const buyCount = messages.filter((m) => m.type === "buy").length
  const rentCount = messages.filter((m) => m.type === "rent").length
  const inspectionCount = messages.filter((m) => m.type === "inspection").length

  const handleSendReply = (messageId: string) => {
    const text = replyTextMap[messageId]
    if (!text || !text.trim()) return

    replyToMessage(messageId, text.trim())
    setReplyTextMap((prev) => ({ ...prev, [messageId]: "" }))
    setExpandedReplyId(null)
  }

  const cleanPhoneForWhatsApp = (phone: string) => {
    return phone.replace(/\D/g, "")
  }

  const formatTimestamp = (isoString: string) => {
    try {
      const date = new Date(isoString)
      return date.toLocaleDateString("en-NG", {
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    } catch {
      return isoString
    }
  }

  return (
    <section className="messages-management-section">
      <div className="section-toolbar">
        <div>
          <div className="title-with-badge">
            <h2>Buyer &amp; Renter Inquiries</h2>
            {unreadMessagesCount > 0 && (
              <span className="unread-counter-badge">
                {unreadMessagesCount} New
              </span>
            )}
          </div>
          <p>
            Respond to prospective property buyers, rental applicants, and
            scheduled inspection requests across your listings.
          </p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="messages-filters-bar">
        <div className="filter-pills">
          <button
            type="button"
            className={activeFilter === "all" ? "active" : ""}
            onClick={() => setActiveFilter("all")}
          >
            All Messages ({messages.length})
          </button>
          <button
            type="button"
            className={activeFilter === "buy" ? "active" : ""}
            onClick={() => setActiveFilter("buy")}
          >
            Buyers ({buyCount})
          </button>
          <button
            type="button"
            className={activeFilter === "rent" ? "active" : ""}
            onClick={() => setActiveFilter("rent")}
          >
            Rentals ({rentCount})
          </button>
          <button
            type="button"
            className={activeFilter === "inspection" ? "active" : ""}
            onClick={() => setActiveFilter("inspection")}
          >
            Inspections ({inspectionCount})
          </button>
          <button
            type="button"
            className={activeFilter === "unread" ? "active" : ""}
            onClick={() => setActiveFilter("unread")}
          >
            Unread ({unreadMessagesCount})
          </button>
        </div>

        <div className="search-input-wrap">
          <input
            type="text"
            placeholder="Search by client name, property, or phone..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button
              type="button"
              className="clear-search-btn"
              onClick={() => setSearchQuery("")}
            >
              &times;
            </button>
          )}
        </div>
      </div>

      {/* Messages List */}
      {filteredMessages.length > 0 ? (
        <div className="messages-stream">
          {filteredMessages.map((msg: InquiryMessage) => {
            const isUnread = msg.status === "new"
            const waNumber = cleanPhoneForWhatsApp(msg.clientPhone)
            const initials = msg.clientName
              .split(" ")
              .map((n) => n[0])
              .join("")
              .slice(0, 2)
              .toUpperCase()

            const whatsappMessage = encodeURIComponent(
              `Hello ${msg.clientName}, this is Engr. Damilola from ZEK Real Estate regarding your inquiry about ${
                msg.propertyTitle || "properties in Akure"
              }. How can I assist you with your inspection / purchase today?`,
            )

            const typeLabel =
              msg.type === "buy"
                ? "Buyer Inquiry"
                : msg.type === "rent"
                  ? "Rental Request"
                  : msg.type === "inspection"
                    ? "Inspection Booking"
                    : "General Inquiry"

            return (
              <article
                key={msg.id}
                className={`inquiry-card ${isUnread ? "unread-card" : ""}`}
              >
                <div className="inquiry-card-header">
                  <div className="client-info-group">
                    <div className="client-avatar-badge">{initials}</div>
                    <div>
                      <div className="client-name-row">
                        <h4>{msg.clientName}</h4>
                        <span className={`inquiry-type-tag tag-${msg.type}`}>
                          {typeLabel}
                        </span>
                        {isUnread && <span className="new-pill">NEW LEAD</span>}
                      </div>
                      <div className="client-contact-meta">
                        <span>📞 {msg.clientPhone}</span>
                        {msg.clientEmail && <span>✉️ {msg.clientEmail}</span>}
                        {msg.preferredZone && (
                          <span>📍 Zone: {msg.preferredZone}</span>
                        )}
                        <span className="time-ago">
                          {formatTimestamp(msg.createdAt)}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="inquiry-status-group">
                    <label htmlFor={`status-${msg.id}`}>Status:</label>
                    <select
                      id={`status-${msg.id}`}
                      className={`status-select status-${msg.status}`}
                      value={msg.status}
                      onChange={(e) =>
                        updateMessageStatus(
                          msg.id,
                          e.target.value as InquiryMessage["status"],
                        )
                      }
                    >
                      <option value="new">New Lead</option>
                      <option value="contacted">Contacted</option>
                      <option value="scheduled">Inspection Scheduled</option>
                      <option value="closed">Closed / Dealt</option>
                    </select>
                  </div>
                </div>

                {/* Property Context Box (if linked to a specific house) */}
                {msg.propertyTitle && (
                  <div className="inquiry-property-ref">
                    <span className="ref-icon">🏠</span>
                    <span>
                      Interested in: <strong>{msg.propertyTitle}</strong>
                    </span>
                    {msg.propertyId && (
                      <button
                        type="button"
                        className="btn-link-property"
                        onClick={() => navigate(`/property/${msg.propertyId}`)}
                      >
                        View House Details &rarr;
                      </button>
                    )}
                  </div>
                )}

                {/* Inspection Appointment Details */}
                {(msg.preferredDate || msg.preferredTime) && (
                  <div className="inspection-slot-box">
                    <span>
                      📅 <strong>Requested Visit:</strong>{" "}
                      {msg.preferredDate || "Any Day"} &bull;{" "}
                      {msg.preferredTime || "Flexible"}
                    </span>
                  </div>
                )}

                {/* Budget */}
                {msg.budget && (
                  <div className="budget-box">
                    <span>
                      💰 <strong>Budget:</strong> {msg.budget}
                    </span>
                  </div>
                )}

                {/* Message Body */}
                <div className="inquiry-message-text">
                  <p>{msg.message}</p>
                </div>

                {/* Existing Replies Thread */}
                {msg.replies && msg.replies.length > 0 && (
                  <div className="replies-thread">
                    <h5>
                      Conversation Notes &amp; Agent Responses (
                      {msg.replies.length})
                    </h5>
                    {msg.replies.map((reply) => (
                      <div key={reply.id} className="reply-bubble">
                        <div className="reply-header">
                          <strong>Agent (You)</strong>
                          <small>{formatTimestamp(reply.timestamp)}</small>
                        </div>
                        <p>{reply.text}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Quick Action Buttons */}
                <div className="inquiry-actions-row">
                  <div className="direct-outreach-btns">
                    {/* WhatsApp Direct */}
                    <a
                      className="btn-whatsapp-direct"
                      href={`https://wa.me/${waNumber}?text=${whatsappMessage}`}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => {
                        if (msg.status === "new") {
                          updateMessageStatus(msg.id, "contacted")
                        }
                      }}
                    >
                      <svg
                        fill="currentColor"
                        height="16"
                        viewBox="0 0 24 24"
                        width="16"
                      >
                        <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm5.79 14.05c-.24.67-1.39 1.29-1.93 1.37-.51.08-1.18.12-3.39-.77-2.63-1.07-4.32-3.77-4.45-3.95-.13-.18-1.07-1.42-1.07-2.71 0-1.29.68-1.92.92-2.18.24-.26.53-.33.7-.33.18 0 .35 0 .5.01.16.01.37-.06.58.44.22.52.74 1.8.8 1.93.07.13.11.29.02.46-.09.18-.13.29-.26.44-.13.15-.28.34-.4.46-.13.13-.26.27-.11.53.15.26.67 1.1 1.44 1.78.99.88 1.83 1.15 2.09 1.28.26.13.42.11.57-.07.15-.18.66-.77.84-1.03.18-.26.35-.22.59-.13.24.09 1.54.73 1.8.86.26.13.44.2.5.31.07.11.07.64-.17 1.31z" />
                      </svg>
                      <span>Chat on WhatsApp</span>
                    </a>

                    {/* Phone Call */}
                    <a
                      className="btn-call-direct"
                      href={`tel:${msg.clientPhone}`}
                      onClick={() => {
                        if (msg.status === "new") {
                          updateMessageStatus(msg.id, "contacted")
                        }
                      }}
                    >
                      <svg
                        fill="none"
                        height="15"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.8"
                        viewBox="0 0 24 24"
                        width="15"
                      >
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                      </svg>
                      <span>Call Buyer</span>
                    </a>

                    {/* Toggle Reply Box */}
                    <button
                      type="button"
                      className="btn-reply-toggle"
                      onClick={() =>
                        setExpandedReplyId((curr) =>
                          curr === msg.id ? null : msg.id,
                        )
                      }
                    >
                      <span>✏️ Add Note / Send Reply</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    className="btn-delete-msg"
                    onClick={() => {
                      if (window.confirm("Delete this inquiry message?")) {
                        deleteMessage(msg.id)
                      }
                    }}
                    title="Delete inquiry"
                  >
                    Delete
                  </button>
                </div>

                {/* Inline Reply Composer */}
                {expandedReplyId === msg.id && (
                  <div className="reply-composer-box">
                    <label htmlFor={`reply-input-${msg.id}`}>
                      Reply to {msg.clientName} or log interaction:
                    </label>
                    <textarea
                      id={`reply-input-${msg.id}`}
                      rows={3}
                      placeholder="Type your response or update notes here..."
                      value={replyTextMap[msg.id] || ""}
                      onChange={(e) =>
                        setReplyTextMap((prev) => ({
                          ...prev,
                          [msg.id]: e.target.value,
                        }))
                      }
                    />
                    <div className="composer-actions">
                      <div className="quick-snippets">
                        <span>Quick insert:</span>
                        <button
                          type="button"
                          onClick={() =>
                            setReplyTextMap((prev) => ({
                              ...prev,
                              [msg.id]:
                                "Inspection confirmed! Our senior agent will receive you on site.",
                            }))
                          }
                        >
                          Confirm Inspection
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setReplyTextMap((prev) => ({
                              ...prev,
                              [msg.id]:
                                "Property is available. Title documentation (C of O) is ready for your legal review.",
                            }))
                          }
                        >
                          C of O Ready
                        </button>
                      </div>

                      <div className="composer-buttons">
                        <button
                          type="button"
                          className="btn-cancel-reply"
                          onClick={() => setExpandedReplyId(null)}
                        >
                          Cancel
                        </button>
                        <button
                          type="button"
                          className="btn-submit-reply"
                          onClick={() => handleSendReply(msg.id)}
                        >
                          Save Reply &rarr;
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </article>
            )
          })}
        </div>
      ) : (
        <div className="empty-messages-box">
          <svg
            fill="none"
            height="40"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.5"
            viewBox="0 0 24 24"
            width="40"
          >
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" />
          </svg>
          <h3>No inquiries found</h3>
          <p>
            {searchQuery
              ? "No messages match your search keyword."
              : "You have no inquiries in this filter category yet."}
          </p>
        </div>
      )}
    </section>
  )
}
