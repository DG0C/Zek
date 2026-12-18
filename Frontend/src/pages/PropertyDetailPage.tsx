import { useState } from "react"
import PropertiesHeader from "../components/layout/PropertiesHeader"
import Footer from "../components/layout/Footer"
import { useRouter } from "../context/RouterContext"
import { useProperties } from "../context/PropertyContext"
import ListingCard from "../components/properties/ListingCard"
import {
  PropertyGallery,
  PropertySpecs,
  PropertyAmenities,
  PropertyInquiryWidget,
} from "../components/property-detail"
import type { Property } from "../types"

interface PropertyDetailPageProps {
  propertyId: number
}

export default function PropertyDetailPage({
  propertyId,
}: PropertyDetailPageProps) {
  const { navigate } = useRouter()
  const { properties, isPropertySaved, toggleSaveProperty } = useProperties()
  const [copied, setCopied] = useState(false)
  const [toastMessage, setToastMessage] = useState<string | null>(null)
  const [requestedWidgetTab, setRequestedWidgetTab] = useState<{
    tab: "inspection" | "message"
    seq: number
  } | null>(null)

  // Find property by id
  const property: Property | undefined = properties.find(
    (p) => p.id === propertyId,
  )

  if (!property) {
    return (
      <div className="page-shell">
        <main className="site-card">
          <PropertiesHeader activePage="properties" />
          <section
            style={{
              padding: "96px 24px",
              textAlign: "center",
              maxWidth: "520px",
              margin: "0 auto",
            }}
          >
            <h1 style={{ margin: "0 0 12px" }}>Property Not Found</h1>
            <p style={{ margin: "0 0 24px", color: "#6b7067" }}>
              The property listing you requested could not be found or has been
              removed.
            </p>
            <button
              type="button"
              className="btn-hero-primary"
              onClick={() => navigate("/properties")}
            >
              Browse Available Homes
            </button>
          </section>
          <Footer />
        </main>
      </div>
    )
  }

  const saved = isPropertySaved(property.id)

  const showToast = (msg: string) => {
    setToastMessage(msg)
    setTimeout(() => setToastMessage(null), 3000)
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator
        .share({
          title: `${property.title} in Akure - ZEK Real Estate`,
          text: `Check out ${property.title} located at ${property.location} listed for ${property.price}.`,
          url: window.location.href,
        })
        .catch(() => {
          // Fallback if user cancels or error
        })
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      showToast("Property link copied to clipboard!")
      setTimeout(() => setCopied(false), 2400)
    }
  }

  const handleToggleSave = () => {
    toggleSaveProperty(property.id)
    if (!saved) {
      showToast("Saved to your personal Wishlist in Buyer/Renter Portal!")
    } else {
      showToast("Removed from your Wishlist.")
    }
  }

  const handleScrollToBooking = () => {
    setRequestedWidgetTab((prev) => ({
      tab: "inspection",
      seq: (prev?.seq ?? 0) + 1,
    }))
    const el = document.getElementById("booking-widget")
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }

  const handleScrollToMessage = () => {
    setRequestedWidgetTab((prev) => ({
      tab: "message",
      seq: (prev?.seq ?? 0) + 1,
    }))
    const el = document.getElementById("booking-widget")
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }

  const otherProperties = properties
    .filter((p) => p.id !== property.id)
    .slice(0, 3)

  return (
    <div className="property-detail-page">
      <PropertiesHeader activePage="properties" />

      {/* Floating Global Toast Notification */}
      {toastMessage && (
        <div
          className="detail-toast-notification"
          role="status"
          aria-live="polite"
        >
          <svg
            fill="none"
            height="16"
            stroke="currentColor"
            strokeWidth="2.4"
            viewBox="0 0 24 24"
            width="16"
          >
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </svg>
          <span>{toastMessage}</span>
        </div>
      )}

      <main className="detail-main">
        {/* Navigation Bar / Quick Return */}
        <div className="detail-top-nav">
          <button
            type="button"
            className="detail-back-btn"
            onClick={() => navigate("/properties")}
          >
            <svg
              fill="none"
              height="15"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2.2"
              viewBox="0 0 24 24"
              width="15"
            >
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            <span>Back to Akure Properties</span>
          </button>

          <PropertyGallery
            property={property}
            onShare={handleShare}
            onToggleSave={handleToggleSave}
            isSaved={saved}
            isCopied={copied}
          />
        </div>

        {/* Main 2-Column Details Grid */}
        <div className="detail-content-grid">
          {/* Left Column: Specifications, Amenities & Neighborhood Radar */}
          <div className="detail-primary-col">
            <PropertySpecs property={property} />
            <PropertyAmenities
              property={property}
              onOpenBookTour={handleScrollToBooking}
            />
          </div>

          {/* Right Column: Sticky Booking & In-App Agent Action Box */}
          <PropertyInquiryWidget
            property={property}
            requestedTab={requestedWidgetTab}
          />
        </div>

        {/* Similar Available Properties Section */}
        {otherProperties.length > 0 && (
          <section className="detail-similar-section">
            <div className="similar-heading">
              <div>
                <span className="section-kicker">
                  Explore Akure Neighborhoods
                </span>
                <h2>Similar Spaces You Might Like</h2>
                <p>More verified residential properties within Ondo State</p>
              </div>
              <button
                type="button"
                className="view-all-similar-btn"
                onClick={() => navigate("/properties")}
              >
                Browse All {properties.length} Properties &rarr;
              </button>
            </div>

            <div className="listing-grid">
              {otherProperties.map((p) => (
                <ListingCard key={p.id} property={p} />
              ))}
            </div>
          </section>
        )}
      </main>

      {/* Mobile Sticky Bottom Floating Action Bar */}
      <aside
        className="mobile-bottom-action-bar"
        aria-label="Mobile quick actions"
      >
        <div className="mobile-bar-price">
          <span className="m-price-label">
            {property.purpose || "For Sale"}
          </span>
          <strong>{property.price}</strong>
        </div>
        <div className="mobile-bar-actions">
          <button
            type="button"
            className="mobile-btn-whatsapp"
            onClick={handleScrollToMessage}
            aria-label="Message agent in web app"
            title="Message agent in web app"
          >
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
          </button>
          <button
            type="button"
            className="mobile-btn-book"
            onClick={handleScrollToBooking}
          >
            <span>Book Tour</span>
            <svg
              fill="none"
              height="13"
              stroke="currentColor"
              strokeWidth="2.2"
              viewBox="0 0 24 24"
              width="13"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </aside>

      <Footer
        className="properties-footer"
        tagline="ZEK, housing for everyone."
      />
    </div>
  )
}
