import { useState, useEffect } from "react"
import type { Property } from "../../types"

interface PropertyGalleryProps {
  property: Property
  onShare: () => void
  onToggleSave: () => void
  isSaved: boolean
  isCopied: boolean
}

export default function PropertyGallery({
  property,
  onShare,
  onToggleSave,
  isSaved,
  isCopied,
}: PropertyGalleryProps) {
  const galleryImages =
    property.gallery && property.gallery.length > 0
      ? property.gallery
      : [property.image]

  const [activePhoto, setActivePhoto] = useState(galleryImages[0])
  const [isLightboxOpen, setIsLightboxOpen] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(0)

  // Keep active photo in sync if property changes
  useEffect(() => {
    setActivePhoto(galleryImages[0])
    setLightboxIndex(0)
  }, [property.id])

  const openLightbox = (index: number) => {
    setLightboxIndex(index)
    setIsLightboxOpen(true)
  }

  const nextPhoto = () => {
    setLightboxIndex((prev) => (prev + 1) % galleryImages.length)
  }

  const prevPhoto = () => {
    setLightboxIndex((prev) =>
      prev === 0 ? galleryImages.length - 1 : prev - 1,
    )
  }

  // Keyboard navigation for lightbox
  useEffect(() => {
    if (!isLightboxOpen) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsLightboxOpen(false)
      if (e.key === "ArrowRight") nextPhoto()
      if (e.key === "ArrowLeft") prevPhoto()
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [isLightboxOpen, galleryImages.length])

  return (
    <>
      {/* Top Action Ribbon: Share, Save, and Property Status */}
      <div className="detail-actions-ribbon">
        <div className="ribbon-left-tags">
          <span className="ribbon-status-pill">
            <span className="pulse-indicator" />
            {property.purpose || "For Sale"}
          </span>
          <span className="ribbon-tag-pill">
            {property.tag || "Verified Space"}
          </span>
          <span className="ribbon-location-pill">
            <svg
              fill="none"
              height="12"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
              width="12"
            >
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
              <circle cx="12" cy="9" r="2.5" />
            </svg>
            Akure, Ondo State
          </span>
        </div>

        <div className="ribbon-actions">
          <button
            type="button"
            className="detail-action-btn share-btn"
            onClick={onShare}
            aria-label="Share property link"
            title="Share property link"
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
              <circle cx="18" cy="5" r="3" />
              <circle cx="6" cy="12" r="3" />
              <circle cx="18" cy="19" r="3" />
              <line x1="8.59" x2="15.42" y1="13.51" y2="17.49" />
              <line x1="15.41" x2="8.59" y1="6.51" y2="10.49" />
            </svg>
            <span>{isCopied ? "Link Copied!" : "Share"}</span>
          </button>

          <button
            type="button"
            className={`detail-action-btn save-btn ${isSaved ? "saved" : ""}`}
            onClick={onToggleSave}
            aria-label={
              isSaved
                ? "Remove from saved wishlist"
                : "Save property to wishlist"
            }
            title={isSaved ? "Remove from saved" : "Save to wishlist"}
          >
            <svg
              fill={isSaved ? "currentColor" : "none"}
              height="15"
              stroke="currentColor"
              strokeWidth="1.8"
              viewBox="0 0 24 24"
              width="15"
            >
              <path d="M20.8 5.8a5.5 5.5 0 0 0-7.8 0L12 6.9l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 22l8.8-8.4a5.5 5.5 0 0 0 0-7.8Z" />
            </svg>
            <span>{isSaved ? "Saved to Wishlist" : "Save"}</span>
          </button>
        </div>
      </div>

      {/* Hero Showcase Gallery */}
      <section
        className="detail-showcase"
        aria-label="Property visual showcase"
      >
        <div
          className="detail-hero-image"
          onClick={() => {
            const idx = galleryImages.indexOf(activePhoto)
            openLightbox(idx >= 0 ? idx : 0)
          }}
          role="button"
          tabIndex={0}
          aria-label="Click to open full photo lightbox"
        >
          <img
            alt={`${property.title} - Main View`}
            src={activePhoto}
            className="hero-main-img"
          />

          {/* Floating Badges on Hero */}
          <div className="hero-floating-badges">
            <span className="badge-featured">
              <svg
                fill="currentColor"
                height="11"
                viewBox="0 0 24 24"
                width="11"
              >
                <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
              </svg>
              ZEK Verified
            </span>
            <span className="badge-photos-count">
              <svg
                fill="none"
                height="12"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
                width="12"
              >
                <rect height="18" rx="2" ry="2" width="18" x="3" y="3" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <polyline points="21 15 16 10 5 21" />
              </svg>
              {galleryImages.length} High-Res Photos
            </span>
          </div>

          {/* View Fullscreen Prompt Button */}
          <button
            type="button"
            className="btn-open-lightbox"
            onClick={(e) => {
              e.stopPropagation()
              const idx = galleryImages.indexOf(activePhoto)
              openLightbox(idx >= 0 ? idx : 0)
            }}
          >
            <svg
              fill="none"
              height="14"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              width="14"
            >
              <polyline points="15 3 21 3 21 9" />
              <polyline points="9 21 3 21 3 15" />
              <line x1="21" x2="14" y1="3" y2="10" />
              <line x1="3" x2="10" y1="21" y2="14" />
            </svg>
            <span>View All Photos</span>
          </button>
        </div>

        {/* Thumbnail Filmstrip */}
        {galleryImages.length > 1 && (
          <div
            className="detail-gallery-strip"
            aria-label="Photo gallery navigation"
          >
            {galleryImages.map((photo, i) => (
              <button
                key={i}
                type="button"
                className={`gallery-thumb ${
                  activePhoto === photo ? "active" : ""
                }`}
                onClick={() => setActivePhoto(photo)}
                aria-label={`View photo ${i + 1} of ${galleryImages.length}`}
              >
                <img alt={`Angle ${i + 1} of ${property.title}`} src={photo} />
                <span className="thumb-idx">{i + 1}</span>
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Fullscreen Lightbox Modal */}
      {isLightboxOpen && (
        <div
          className="lightbox-overlay"
          onClick={() => setIsLightboxOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Image lightbox"
        >
          <div
            className="lightbox-container"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="lightbox-topbar">
              <div className="lightbox-title-info">
                <h3>{property.title}</h3>
                <span>
                  Photo {lightboxIndex + 1} of {galleryImages.length}
                </span>
              </div>
              <button
                type="button"
                className="lightbox-close-btn"
                onClick={() => setIsLightboxOpen(false)}
                aria-label="Close photo lightbox"
              >
                &times;
              </button>
            </div>

            <div className="lightbox-main-view">
              <button
                type="button"
                className="lightbox-nav-btn prev"
                onClick={prevPhoto}
                aria-label="Previous photo"
              >
                &#8249;
              </button>

              <div className="lightbox-image-wrapper">
                <img
                  alt={`${property.title} - Photo ${lightboxIndex + 1}`}
                  src={galleryImages[lightboxIndex]}
                />
              </div>

              <button
                type="button"
                className="lightbox-nav-btn next"
                onClick={nextPhoto}
                aria-label="Next photo"
              >
                &#8250;
              </button>
            </div>

            <div className="lightbox-thumbnails">
              {galleryImages.map((photo, idx) => (
                <button
                  key={idx}
                  type="button"
                  className={`lightbox-thumb ${
                    idx === lightboxIndex ? "active" : ""
                  }`}
                  onClick={() => setLightboxIndex(idx)}
                >
                  <img alt={`Thumb ${idx + 1}`} src={photo} />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
