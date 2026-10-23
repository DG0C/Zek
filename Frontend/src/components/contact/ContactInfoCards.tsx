import { PinIcon } from "../common/Icons"
import { zekOfficeContact } from "../../data/agents"

export default function ContactInfoCards() {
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

      {/* Channel 2: Phone & Hotlines */}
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
        <span className="channel-kicker">Call Our Representatives</span>
        <h3>Official Hotlines</h3>
        <div className="hotline-links">
          <a href={`tel:${zekOfficeContact.primaryPhone}`}>
            <strong>{zekOfficeContact.primaryPhone}</strong>
            <span>Primary Desk</span>
          </a>
          <a href={`tel:${zekOfficeContact.secondaryPhone}`}>
            <strong>{zekOfficeContact.secondaryPhone}</strong>
            <span>Support &amp; Inquiries</span>
          </a>
        </div>
        <p className="channel-note">
          Direct line to licensed agents on active Akure listings.
        </p>
      </div>

      {/* Channel 3: WhatsApp & Digital Desk */}
      <div className="channel-card highlight-channel">
        <div className="channel-icon-wrap whatsapp-icon">
          <svg fill="currentColor" height="18" viewBox="0 0 24 24" width="18">
            <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm5.79 14.05c-.24.67-1.39 1.29-1.93 1.37-.51.08-1.18.12-3.39-.77-2.63-1.07-4.32-3.77-4.45-3.95-.13-.18-1.07-1.42-1.07-2.71 0-1.29.68-1.92.92-2.18.24-.26.53-.33.7-.33.18 0 .35 0 .5.01.16.01.37-.06.58.44.22.52.74 1.8.8 1.93.07.13.11.29.02.46-.09.18-.13.29-.26.44-.13.15-.28.34-.4.46-.13.13-.26.27-.11.53.15.26.67 1.1 1.44 1.78.99.88 1.83 1.15 2.09 1.28.26.13.42.11.57-.07.15-.18.66-.77.84-1.03.18-.26.35-.22.59-.13.24.09 1.54.73 1.8.86.26.13.44.2.5.31.07.11.07.64-.17 1.31z" />
          </svg>
        </div>
        <span className="channel-kicker">Instant Digital Assistance</span>
        <h3>WhatsApp &amp; Email</h3>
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
        <a
          className="channel-whatsapp-btn"
          href="https://wa.me/2348032145590?text=Hello%20ZEK%2C%20I%20would%20like%20to%20make%20an%20inquiry%20about%20properties%20in%20Akure"
          rel="noreferrer"
          target="_blank"
        >
          <span>Chat on WhatsApp Now</span>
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
        </a>
      </div>
    </section>
  )
}
