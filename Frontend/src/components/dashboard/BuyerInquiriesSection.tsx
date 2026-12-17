import { useState, useEffect } from "react"
import { useProperties } from "../../context/PropertyContext"
import { useRouter } from "../../context/RouterContext"
import type { InquiryMessage } from "../../types"

interface BuyerInquiriesSectionProps {
  initialPropertyId?: number
  onClearInitialProperty?: () => void
}

export default function BuyerInquiriesSection({
  initialPropertyId,
  onClearInitialProperty,
}: BuyerInquiriesSectionProps) {
  const { messages, properties, currentUser, addMessage, replyToMessage } =
    useProperties()
  const { navigate } = useRouter()
  const [activeThreadId, setActiveThreadId] = useState<string | null>(
    messages.length > 0 ? messages[0].id : null,
  )
  const [replyText, setReplyText] = useState("")

  // In-app new message composer state
  const [showComposer, setShowComposer] = useState(false)
  const [selectedPropertyId, setSelectedPropertyId] = useState<number>(
    initialPropertyId || properties[0]?.id || 1,
  )
  const [composerType, setComposerType] =
    useState<"buy" | "rent" | "inspection">("buy")
  const [composerText, setComposerText] = useState("")

  const activeMessage = messages.find((m) => m.id === activeThreadId)

  useEffect(() => {
    if (initialPropertyId) {
      const existing = messages.find((m) => m.propertyId === initialPropertyId)
      if (existing) {
        setActiveThreadId(existing.id)
        setShowComposer(false)
      } else {
        setSelectedPropertyId(initialPropertyId)
        setShowComposer(true)
      }
      onClearInitialProperty?.()
    }
  }, [initialPropertyId, messages, onClearInitialProperty])

  useEffect(() => {
    if (messages.length === 0) {
      if (activeThreadId !== null) setActiveThreadId(null)
      return
    }
    if (!activeThreadId || !messages.some((m) => m.id === activeThreadId)) {
      setActiveThreadId(messages[0].id)
    }
  }, [messages, activeThreadId])

  const handleSendReply = (e: React.FormEvent) => {
    e.preventDefault()
    if (!activeThreadId || !replyText.trim()) return

    replyToMessage(activeThreadId, replyText, "client")
    setReplyText("")
  }

  const handleStartNewThread = (e: React.FormEvent) => {
    e.preventDefault()
    if (!composerText.trim()) return
    const targetProp =
      properties.find((p) => p.id === selectedPropertyId) || properties[0]

    const created = addMessage({
      propertyId: targetProp?.id,
      propertyTitle: targetProp?.title || "Akure Property Inquiry",
      clientName: currentUser?.name || "Verified Member",
      clientPhone: "ZEK In-App Member",
      clientEmail: currentUser?.email,
      type: composerType,
      preferredZone: targetProp?.location,
      budget: targetProp?.price,
      message: composerText.trim(),
    })

    setComposerText("")
    setShowComposer(false)
    setActiveThreadId(created.id)
  }

  const composerProperty =
    properties.find((p) => p.id === selectedPropertyId) || properties[0]

  return (
    <section className="dashboard-section inquiries-section">
      <div className="dashboard-card-heading">
        <div>
          <h2>Agent Conversations &amp; Inquiries</h2>
          <p>
            Communicate exclusively inside the ZEK Web App with Admin-assigned
            property consultants regarding viewings, tenancy, and offers
          </p>
        </div>

        <button
          type="button"
          className="btn-primary-action"
          onClick={() => setShowComposer((curr) => !curr)}
        >
          {showComposer ? "Close Message Form" : "+ Message Property Agent"}
        </button>
      </div>

      {showComposer && (
        <form onSubmit={handleStartNewThread} className="inapp-new-thread-box">
          <div className="inapp-new-thread-head">
            <strong>New In-App Message to Assigned Agent</strong>
            <span>
              Assigned Agent:{" "}
              <b>
                {composerProperty?.agent?.name ||
                  "Pending Admin Assignment (Queued In-App)"}
              </b>
            </span>
          </div>

          <div className="form-row-two">
            <div className="form-group">
              <label htmlFor="inapp-prop-select">Select Property</label>
              <select
                id="inapp-prop-select"
                value={selectedPropertyId}
                onChange={(e) => setSelectedPropertyId(Number(e.target.value))}
              >
                {properties.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.title} ({p.location}) —{" "}
                    {p.agent ? `Agent: ${p.agent.name}` : "Unassigned"}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="inapp-type-select">Inquiry Topic</label>
              <select
                id="inapp-type-select"
                value={composerType}
                onChange={(e) =>
                  setComposerType(
                    e.target.value as "buy" | "rent" | "inspection",
                  )
                }
              >
                <option value="buy">Purchase Inquiry</option>
                <option value="rent">Tenancy / Rental Inquiry</option>
                <option value="inspection">Inspection Scheduling</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="inapp-msg-text">Message</label>
            <textarea
              id="inapp-msg-text"
              rows={2}
              required
              placeholder="Write your question or inspection note for the assigned agent..."
              value={composerText}
              onChange={(e) => setComposerText(e.target.value)}
            />
          </div>

          <div className="modal-actions">
            <button
              type="button"
              className="btn-cancel"
              onClick={() => setShowComposer(false)}
            >
              Cancel
            </button>
            <button type="submit" className="btn-submit">
              Send In-App Message &rarr;
            </button>
          </div>
        </form>
      )}

      {messages.length === 0 ? (
        <div className="dashboard-empty-state">
          <div className="empty-icon-box">
            <svg
              fill="none"
              height="32"
              stroke="currentColor"
              strokeWidth="1.5"
              viewBox="0 0 24 24"
              width="32"
            >
              <path d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
          </div>
          <h3>No inquiries sent yet</h3>
          <p>
            Have a question about a duplex in Alagbaka or a rental apartment in
            Ijapo? Ask an agent directly.
          </p>
          <button
            type="button"
            className="btn-empty-cta"
            onClick={() => navigate("/properties")}
          >
            Browse Properties &amp; Ask
          </button>
        </div>
      ) : (
        <div className="inquiries-layout-grid">
          {/* Threads List Sidebar */}
          <div className="inquiry-threads-list">
            {messages.map((msg: InquiryMessage) => {
              const isSelected = msg.id === activeThreadId
              return (
                <div
                  key={msg.id}
                  className={`inquiry-thread-item ${
                    isSelected ? "selected" : ""
                  }`}
                  onClick={() => setActiveThreadId(msg.id)}
                >
                  <div className="thread-top">
                    <span className="thread-type">{msg.type}</span>
                    <span className={`thread-status-tag status-${msg.status}`}>
                      {msg.status}
                    </span>
                  </div>
                  <strong className="thread-property-title">
                    {msg.propertyTitle || "General Property Inquiry"}
                  </strong>
                  <p className="thread-snippet">{msg.message}</p>
                  <div className="thread-bottom">
                    <small>
                      {new Date(msg.createdAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                      })}
                    </small>
                    {msg.replies && msg.replies.length > 0 && (
                      <span className="thread-replies-count">
                        {msg.replies.length}{" "}
                        {msg.replies.length === 1 ? "reply" : "replies"}
                      </span>
                    )}
                  </div>
                </div>
              )
            })}
          </div>

          {/* Active Conversation Pane */}
          {activeMessage ? (
            <div className="inquiry-convo-pane">
              <div className="convo-header">
                <div>
                  <span className="convo-kicker">Inquiry Details</span>
                  <h3>
                    {activeMessage.propertyTitle || "Akure Property Inquiry"}
                  </h3>
                  <p>
                    Category: <b>{activeMessage.type.toUpperCase()}</b> &bull;
                    Status: <b>{activeMessage.status}</b>
                  </p>
                </div>
                {activeMessage.propertyId && (
                  <button
                    type="button"
                    className="btn-convo-view"
                    onClick={() =>
                      navigate(`/property/${activeMessage.propertyId}`)
                    }
                  >
                    View Listing &rarr;
                  </button>
                )}
              </div>

              <div className="convo-messages-body">
                {/* Client original message */}
                <div className="convo-bubble client-bubble">
                  <div className="bubble-meta">
                    <strong>You ({activeMessage.clientName})</strong>
                    <span>
                      {new Date(activeMessage.createdAt).toLocaleString(
                        "en-US",
                        {
                          month: "short",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        },
                      )}
                    </span>
                  </div>
                  <p>{activeMessage.message}</p>
                  {activeMessage.preferredDate && (
                    <div className="bubble-details">
                      <span>Preferred Date: {activeMessage.preferredDate}</span>
                      {activeMessage.preferredTime && (
                        <span>Time: {activeMessage.preferredTime}</span>
                      )}
                      {activeMessage.budget && (
                        <span>Budget: {activeMessage.budget}</span>
                      )}
                    </div>
                  )}
                </div>

                {/* Replies list */}
                {activeMessage.replies?.map((rep) => {
                  const isAgent = rep.sender === "agent"
                  return (
                    <div
                      key={rep.id}
                      className={`convo-bubble ${
                        isAgent ? "agent-bubble" : "client-bubble"
                      }`}
                    >
                      <div className="bubble-meta">
                        <strong>
                          {isAgent ? "ZEK Real Estate Consultant" : "You"}
                        </strong>
                        <span>
                          {new Date(rep.timestamp).toLocaleString("en-US", {
                            month: "short",
                            day: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </span>
                      </div>
                      <p>{rep.text}</p>
                    </div>
                  )
                })}
              </div>

              {/* Reply Box */}
              <form onSubmit={handleSendReply} className="convo-reply-bar">
                <input
                  type="text"
                  placeholder="Type a follow-up reply to the agent..."
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                />
                <button type="submit" disabled={!replyText.trim()}>
                  Send Reply
                </button>
              </form>
            </div>
          ) : (
            <div className="inquiry-convo-empty">
              <p>
                Select a conversation from the left to view message history.
              </p>
            </div>
          )}
        </div>
      )}
    </section>
  )
}
