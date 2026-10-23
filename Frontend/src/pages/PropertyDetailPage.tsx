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

  // Find property by id (default to first if not found)
  const property: Property =
    properties.find((p) => p.id === propertyId) || properties[0]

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
    const el = document.getElementById("booking-widget")
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }

  const otherProperties = properties
    .filter((p) => p.id !== property.id)
    .slice(0, 3)

  const agentPhone = property.agent?.phone || "+234 803 214 5590"
  const cleanPhone = agentPhone.replace(/\D/g, "")
  const whatsappUrl = `https://wa.me/${cleanPhone || "2348032145590"}?text=Hello%20ZEK%2C%20I%20am%20interested%20in%20inspecting%20${encodeURIComponent(
    property.title,
  )}%20(${encodeURIComponent(property.location)})%20listed%20at%20${encodeURIComponent(
    property.price,
  )}.`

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

          {/* Right Column: Sticky Booking & Direct Agent Action Box */}
          <PropertyInquiryWidget property={property} />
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
          <a
            className="mobile-btn-whatsapp"
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="WhatsApp agent"
          >
            <svg fill="currentColor" height="18" viewBox="0 0 24 24" width="18">
              <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm5.79 14.05c-.24.67-1.39 1.29-1.93 1.37-.51.08-1.18.12-3.39-.77-2.63-1.07-4.32-3.77-4.45-3.95-.13-.18-1.07-1.42-1.07-2.71 0-1.29.68-1.92.92-2.18.24-.26.53-.33.7-.33.18 0 .35 0 .5.01.16.01.37-.06.58.44.22.52.74 1.8.8 1.93.07.13.11.29.02.46-.09.18-.13.29-.26.44-.13.15-.28.34-.4.46-.13.13-.26.27-.11.53.15.26.67 1.1 1.44 1.78.99.88 1.83 1.15 2.09 1.28.26.13.42.11.57-.07.15-.18.66-.77.84-1.03.18-.26.35-.22.59-.13.24.09 1.54.73 1.8.86.26.13.44.2.5.31.07.11.07.64-.17 1.31z" />
            </svg>
          </a>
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
