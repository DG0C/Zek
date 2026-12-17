import { PinIcon } from "../common/Icons"
import { zekOfficeContact } from "../../data/agents"
import { useRouter } from "../../context/RouterContext"

export default function ContactInfoCards() {
  const { navigate } = useRouter()

  return (
    <section className="office-channels-grid">
      {/* Channel 1: Headquarters */}
      <div className="channel-card">
        <div className="channel-icon-wrap">
          <PinIcon />
        </div>
        <span className="channel-kicker">Head Office &amp; Reception</span>
        <h3>Akure Headquarters</h3>
        <p className="channel-detail">{zekOfficeContact.address}</p>
        <p className="channel-city">
          {zekOfficeContact.city}, {zekOfficeContact.state}, Nigeria
        </p>
        <div className="channel-hours">
          <span>{zekOfficeContact.workingHoursWeekday}</span>
          <small>{zekOfficeContact.workingHoursWeekend}</small>
        </div>
      </div>

      {/* Channel 2: Corporate Reception & Hotlines */}
      <div className="channel-card">
        <div className="channel-icon-wrap phone-icon">
          <svg
            fill="none"
            height="18"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            width="18"
          >
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
        </div>
        <span className="channel-kicker">Company Desk Only</span>
        <h3>Corporate Reception</h3>
        <div className="hotline-links">
          <a href={`tel:${zekOfficeContact.primaryPhone}`}>
            <strong>{zekOfficeContact.primaryPhone}</strong>
            <span>Company Desk</span>
          </a>
          <a href={`tel:${zekOfficeContact.secondaryPhone}`}>
            <strong>{zekOfficeContact.secondaryPhone}</strong>
            <span>Support Desk</span>
          </a>
        </div>
        <p className="channel-note">
          Corporate headquarters &amp; platform support reception only. Assigned
          property agents are contacted exclusively inside the ZEK Web App.
        </p>
      </div>

      {/* Channel 3: Corporate Email & In-App Messaging */}
      <div className="channel-card highlight-channel">
        <div className="channel-icon-wrap">
          <svg
            fill="none"
            height="18"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            width="18"
          >
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
        </div>
        <span className="channel-kicker">Corporate &amp; Platform Desk</span>
        <h3>Corporate Email &amp; Web App</h3>
        <p className="channel-detail">
          Email:{" "}
          <a href={`mailto:${zekOfficeContact.email}`}>
            {zekOfficeContact.email}
          </a>
        </p>
        <p className="channel-detail">
          Support:{" "}
          <a href={`mailto:${zekOfficeContact.supportEmail}`}>
            {zekOfficeContact.supportEmail}
          </a>
        </p>
        <button
          type="button"
          className="channel-whatsapp-btn"
          onClick={() => navigate("/properties")}
        >
          <span>Browse Homes &amp; Message in App</span>
          <svg
            fill="none"
            height="12"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2.5"
            viewBox="0 0 24 24"
            width="12"
          >
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </section>
  )
}
