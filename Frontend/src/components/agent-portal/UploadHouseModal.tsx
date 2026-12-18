import { useRef, useState } from "react"
import { useProperties } from "../../context/PropertyContext"
import type { Property } from "../../types"
import {
  MAX_PROPERTY_IMAGES,
  processDeviceImageFile,
} from "../../utils/imageUpload"

interface UploadHouseModalProps {
  isOpen: boolean
  allowAgentAssignment?: boolean
  onClose: () => void
  onSuccess?: (newProp: Property) => void
}

const PRESET_PHOTOS = [
  {
    title: "Modern White Villa",
    url: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=1200",
  },
  {
    title: "Contemporary Geometric Court",
    url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=1200",
  },
  {
    title: "Luxury Duplex with Balcony",
    url: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=1200",
  },
  {
    title: "Architectural Haven with Pool",
    url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=1200",
  },
]

const DEFAULT_AMENITIES_LIST = [
  "24/7 Solar & Inverter Power",
  "Estate Gated Security & CCTV",
  "Treated Borehole Water",
  "Private Swimming Pool",
  "Fitted Designer Kitchen",
  "All Bedrooms En-suite",
  "Ample Paved Parking",
  "High-speed Fiber Ready",
  "Modern POP Ceilings",
  "Spacious Balconies",
]

const AKURE_LOCATIONS = [
  "Alagbaka GRA, Akure",
  "Ijapo Estate, Akure",
  "Oda Road, Akure",
  "Akure Central, Akure",
  "Ijoka, Akure",
  "Oba Ile, Akure",
  "FUTA South Gate Area, Akure",
  "Shagari Village, Akure",
]

export default function UploadHouseModal({
  isOpen,
  allowAgentAssignment = false,
  onClose,
  onSuccess,
}: UploadHouseModalProps) {
  const { addProperty, agents } = useProperties()

  const [title, setTitle] = useState("")
  const [selectedAgentId, setSelectedAgentId] = useState<string>("")
  const [purpose, setPurpose] = useState<"For Sale" | "For Rent">("For Sale")
  const [propertyType, setPropertyType] = useState("Villa")
  const [price, setPrice] = useState("")
  const [yieldRate, setYieldRate] = useState("13.5%")
  const [location, setLocation] = useState("")
  const [beds, setBeds] = useState(4)
  const [baths, setBaths] = useState(4)
  const [area, setArea] = useState("2,850 sq ft")
  const [parking, setParking] = useState(3)
  const [landmark, setLandmark] = useState(
    "Near State Secretariat & High Court",
  )
  const [titleDoc, setTitleDoc] = useState("Governor's Consent & C of O")
  const [photos, setPhotos] = useState<string[]>([PRESET_PHOTOS[0].url])
  const [coverIndex, setCoverIndex] = useState(0)
  const [urlInput, setUrlInput] = useState("")
  const [isDragging, setIsDragging] = useState(false)
  const [isProcessingImages, setIsProcessingImages] = useState(false)
  const [description, setDescription] = useState("")
  const fileInputRef = useRef<HTMLInputElement | null>(null)
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([
    "24/7 Solar & Inverter Power",
    "Estate Gated Security & CCTV",
    "Treated Borehole Water",
    "All Bedrooms En-suite",
  ])

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState("")

  if (!isOpen) return null

  const toggleAmenity = (item: string) => {
    setSelectedAmenities((prev) =>
      prev.includes(item) ? prev.filter((a) => a !== item) : [...prev, item],
    )
  }

  const handleFilesSelected = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return
    setError("")

    const files = Array.from(fileList)
    const hasOnlyDefaultPreset =
      photos.length === 1 && photos[0] === PRESET_PHOTOS[0].url
    const availableSlots = hasOnlyDefaultPreset
      ? MAX_PROPERTY_IMAGES
      : MAX_PROPERTY_IMAGES - photos.length

    if (availableSlots <= 0) {
      setError(
        `You can attach up to ${MAX_PROPERTY_IMAGES} photos per listing. Remove one first to add another.`,
      )
      return
    }

    const batch = files.slice(0, availableSlots)
    setIsProcessingImages(true)

    try {
      const processedUrls: string[] = []
      const errors: string[] = []

      for (const file of batch) {
        try {
          const result = await processDeviceImageFile(file)
          processedUrls.push(result.dataUrl)
        } catch (err) {
          errors.push(
            err instanceof Error
              ? err.message
              : `Could not process "${file.name}".`,
          )
        }
      }

      if (processedUrls.length > 0) {
        setPhotos((prev) => {
          const shouldReplaceDefault =
            prev.length === 1 && prev[0] === PRESET_PHOTOS[0].url
          const base = shouldReplaceDefault ? [] : prev
          return [...base, ...processedUrls].slice(0, MAX_PROPERTY_IMAGES)
        })
        if (hasOnlyDefaultPreset) {
          setCoverIndex(0)
        }
      }

      if (files.length > availableSlots) {
        errors.push(
          `Only the first ${availableSlots} photo(s) were added (maximum ${MAX_PROPERTY_IMAGES} photos per listing).`,
        )
      }

      if (errors.length > 0) {
        setError(errors[0])
      }
    } finally {
      setIsProcessingImages(false)
      if (fileInputRef.current) {
        fileInputRef.current.value = ""
      }
    }
  }

  const handleAddUrl = () => {
    setError("")
    const trimmed = urlInput.trim()
    if (!trimmed) return

    if (!/^https?:\/\//i.test(trimmed) && !trimmed.startsWith("data:image/")) {
      setError(
        "Please enter a valid image URL starting with http:// or https://",
      )
      return
    }

    const hasOnlyDefaultPreset =
      photos.length === 1 && photos[0] === PRESET_PHOTOS[0].url

    if (!hasOnlyDefaultPreset && photos.length >= MAX_PROPERTY_IMAGES) {
      setError(`Maximum ${MAX_PROPERTY_IMAGES} photos allowed per property.`)
      return
    }

    setPhotos((prev) => {
      const base =
        prev.length === 1 && prev[0] === PRESET_PHOTOS[0].url ? [] : prev
      if (base.includes(trimmed)) return base
      return [...base, trimmed].slice(0, MAX_PROPERTY_IMAGES)
    })
    if (hasOnlyDefaultPreset) setCoverIndex(0)
    setUrlInput("")
  }

  const handleTogglePreset = (presetUrl: string) => {
    setError("")
    setPhotos((prev) => {
      const existingIdx = prev.indexOf(presetUrl)
      if (existingIdx !== -1) {
        if (prev.length === 1) return prev
        const next = prev.filter((url) => url !== presetUrl)
        setCoverIndex((curr) =>
          curr === existingIdx ? 0 : curr > existingIdx ? curr - 1 : curr,
        )
        return next
      }

      if (prev.length >= MAX_PROPERTY_IMAGES) {
        setError(`Maximum ${MAX_PROPERTY_IMAGES} photos allowed per property.`)
        return prev
      }
      return [...prev, presetUrl]
    })
  }

  const handleRemovePhoto = (indexToRemove: number) => {
    setPhotos((prev) => {
      const next = prev.filter((_, idx) => idx !== indexToRemove)
      setCoverIndex((curr) => {
        if (next.length === 0) return 0
        if (curr === indexToRemove) return 0
        if (curr > indexToRemove) return curr - 1
        return curr
      })
      return next
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!title.trim()) {
      setError("Please provide a house title")
      return
    }

    if (!price.trim()) {
      setError("Please provide a valid price")
      return
    }

    if (!location.trim()) {
      setError("Please enter the property location")
      return
    }

    if (isProcessingImages) {
      setError(
        "Please wait for your selected device photos to finish processing.",
      )
      return
    }

    const coverPhoto = photos[coverIndex] || photos[0] || PRESET_PHOTOS[0].url
    const gallery = [
      coverPhoto,
      ...photos.filter((url, idx) => idx !== coverIndex && url !== coverPhoto),
    ]
    const cleanLocation = location.trim()

    setIsSubmitting(true)

    // Format price if user just entered numbers
    let formattedPrice = price.trim()
    if (!formattedPrice.startsWith("₦")) {
      formattedPrice = `₦${formattedPrice}`
    }
    if (purpose === "For Rent" && !formattedPrice.includes("/")) {
      formattedPrice = `${formattedPrice} / year`
    }

    const chosenAgent =
      allowAgentAssignment && selectedAgentId
        ? agents.find((a) => a.id === Number(selectedAgentId))
        : undefined

    const assignedAgent: Property["agent"] = chosenAgent
      ? {
          id: chosenAgent.id,
          agentIdNumber: chosenAgent.agentIdNumber,
          name: chosenAgent.name,
          role: chosenAgent.role,
          avatar: chosenAgent.avatar,
        }
      : undefined

    const newHouse: Omit<Property, "id"> = {
      title: title.trim(),
      purpose,
      type: propertyType,
      price: formattedPrice,
      yield: yieldRate.includes("%") ? yieldRate : `${yieldRate}%`,
      location: cleanLocation,
      beds: Number(beds) || 3,
      baths: Number(baths) || 3,
      area: area.trim() || "2,500 sq ft",
      parking: Number(parking) || 2,
      landmark: landmark.trim(),
      titleDocument: titleDoc.trim(),
      image: coverPhoto,
      tag: purpose === "For Rent" ? "For Rent" : "Featured",
      status: "Available",
      amenities: selectedAmenities,
      description:
        description.trim() ||
        `Exquisite luxury ${propertyType.toLowerCase()} situated in ${cleanLocation}. Features high-end interior finishes, steady utilities, modern architecture, and tranquil surroundings. Verified and represented by ZEK Real Estate Agents.`,
      gallery,
      agent: assignedAgent,
    }

    try {
      const created = addProperty(newHouse)
      setIsSubmitting(false)
      setTitle("")
      setPrice("")
      setLocation("")
      setDescription("")
      setSelectedAgentId("")
      setPhotos([PRESET_PHOTOS[0].url])
      setCoverIndex(0)
      setUrlInput("")
      onSuccess?.(created)
      onClose()
    } catch {
      setIsSubmitting(false)
      setError("Failed to upload house. Please try again.")
    }
  }

  return (
    <div className="upload-modal-overlay" onClick={onClose}>
      <div
        className="upload-modal-content"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="upload-modal-title"
      >
        <div className="upload-modal-header">
          <div>
            <span className="upload-modal-kicker">
              {allowAgentAssignment
                ? "Owner / Admin Listing Console"
                : "Agent Listing Portal"}
            </span>
            <h2 id="upload-modal-title">Upload Available House</h2>
            <p>
              Add a new property to the ZEK catalog. It will immediately be
              searchable and visible across Akure map and catalog.
            </p>
          </div>
          <button
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close modal"
            type="button"
          >
            &times;
          </button>
        </div>

        {error && <div className="upload-form-error">{error}</div>}

        <form onSubmit={handleSubmit} className="upload-house-form">
          {/* Purpose Toggle */}
          <div className="form-section">
            <label className="form-label">Listing Intent / Purpose *</label>
            <div className="purpose-selector">
              <button
                type="button"
                className={`purpose-btn ${
                  purpose === "For Sale" ? "active" : ""
                }`}
                onClick={() => setPurpose("For Sale")}
              >
                <strong>For Sale (Outright Purchase)</strong>
                <small>For interested buyers looking to purchase</small>
              </button>
              <button
                type="button"
                className={`purpose-btn ${
                  purpose === "For Rent" ? "active" : ""
                }`}
                onClick={() => setPurpose("For Rent")}
              >
                <strong>For Rent (Annual Lease)</strong>
                <small>For interested tenants seeking rentals</small>
              </button>
            </div>
          </div>

          {/* Basic House Details */}
          <div className="form-section">
            <h3 className="section-title">Property Details</h3>
            <div className="form-grid-2">
              <div className="form-field">
                <label htmlFor="house-title">Property Title *</label>
                <input
                  id="house-title"
                  type="text"
                  placeholder="e.g. Modern 4-Bedroom Duplex with Pool"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>

              <div className="form-field">
                <label htmlFor="property-type">Property Type *</label>
                <select
                  id="property-type"
                  value={propertyType}
                  onChange={(e) => setPropertyType(e.target.value)}
                >
                  <option value="Villa">Luxury Villa</option>
                  <option value="Duplex">Detached Duplex</option>
                  <option value="Apartment">Serviced Apartment</option>
                  <option value="Bungalow">Executive Bungalow</option>
                  <option value="Terrace">Terrace House</option>
                  <option value="Penthouse">Penthouse</option>
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="house-price">
                  {purpose === "For Sale"
                    ? "Sale Price *"
                    : "Annual Rental Price *"}
                </label>
                <input
                  id="house-price"
                  type="text"
                  placeholder={
                    purpose === "For Sale"
                      ? "e.g. ₦75,000,000"
                      : "e.g. ₦4,500,000 / year"
                  }
                  required
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                />
              </div>

              <div className="form-field">
                <label htmlFor="yield-rate">
                  {purpose === "For Sale"
                    ? "Estimated ROI / Yield"
                    : "Expected Yield"}
                </label>
                <input
                  id="yield-rate"
                  type="text"
                  placeholder="e.g. 13.8%"
                  value={yieldRate}
                  onChange={(e) => setYieldRate(e.target.value)}
                />
              </div>

              <div className="form-field form-full">
                <label htmlFor="house-location">Property Location *</label>
                <input
                  id="house-location"
                  type="text"
                  list="akure-location-suggestions"
                  placeholder="e.g. Alagbaka GRA, Akure or type any street / area"
                  required
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
                <datalist id="akure-location-suggestions">
                  {AKURE_LOCATIONS.map((loc) => (
                    <option key={loc} value={loc} />
                  ))}
                </datalist>
              </div>

              {allowAgentAssignment ? (
                <div className="form-field form-full">
                  <label htmlFor="admin-assign-agent">
                    Assign Agent (Owner / Admin Only)
                  </label>
                  <select
                    id="admin-assign-agent"
                    value={selectedAgentId}
                    onChange={(e) => setSelectedAgentId(e.target.value)}
                  >
                    <option value="">
                      — Unassigned (Assign Later in Admin Console) —
                    </option>
                    {agents.map((ag) => (
                      <option key={ag.id} value={ag.id}>
                        {ag.name} ({ag.agentIdNumber}) — {ag.role}
                      </option>
                    ))}
                  </select>
                </div>
              ) : (
                <div
                  className="form-field form-full"
                  style={{
                    padding: "10px 12px",
                    background: "#f3f7f1",
                    border: "1px solid #cfe0cb",
                    borderRadius: "8px",
                    fontSize: "10.5px",
                    color: "#1b4d1b",
                  }}
                >
                  <strong>Admin-Only Assignment:</strong> Newly uploaded
                  properties remain <b>Unassigned</b> until the ZEK Web App
                  Owner / Admin assigns an agent.
                </div>
              )}
            </div>
          </div>

          {/* Specifications */}
          <div className="form-section">
            <h3 className="section-title">Specifications &amp; Landmark</h3>
            <div className="form-grid-3">
              <div className="form-field">
                <label htmlFor="beds-count">Bedrooms</label>
                <input
                  id="beds-count"
                  type="number"
                  min="1"
                  max="12"
                  value={beds}
                  onChange={(e) => setBeds(Number(e.target.value))}
                />
              </div>

              <div className="form-field">
                <label htmlFor="baths-count">Bathrooms</label>
                <input
                  id="baths-count"
                  type="number"
                  min="1"
                  max="12"
                  value={baths}
                  onChange={(e) => setBaths(Number(e.target.value))}
                />
              </div>

              <div className="form-field">
                <label htmlFor="parking-count">Parking Spaces</label>
                <input
                  id="parking-count"
                  type="number"
                  min="1"
                  max="10"
                  value={parking}
                  onChange={(e) => setParking(Number(e.target.value))}
                />
              </div>

              <div className="form-field">
                <label htmlFor="area-size">Total Area</label>
                <input
                  id="area-size"
                  type="text"
                  placeholder="e.g. 3,200 sq ft"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                />
              </div>

              <div className="form-field form-span-2">
                <label htmlFor="landmark-info">Landmark / Proximity</label>
                <input
                  id="landmark-info"
                  type="text"
                  placeholder="e.g. 3 mins from Government House &amp; High Court"
                  value={landmark}
                  onChange={(e) => setLandmark(e.target.value)}
                />
              </div>

              <div className="form-field form-full">
                <label htmlFor="title-doc">Title / Legal Documentation</label>
                <input
                  id="title-doc"
                  type="text"
                  placeholder="e.g. Governor's Consent, Registered Survey &amp; C of O"
                  value={titleDoc}
                  onChange={(e) => setTitleDoc(e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Photos */}
          <div className="form-section">
            <h3 className="section-title">
              Property Photos ({photos.length}/{MAX_PROPERTY_IMAGES})
            </h3>

            <div
              className={`photo-dropzone ${isDragging ? "dragging" : ""}`}
              role="button"
              tabIndex={0}
              onClick={() => fileInputRef.current?.click()}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault()
                  fileInputRef.current?.click()
                }
              }}
              onDragOver={(e) => {
                e.preventDefault()
                setIsDragging(true)
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(e) => {
                e.preventDefault()
                setIsDragging(false)
                void handleFilesSelected(e.dataTransfer.files)
              }}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                multiple
                hidden
                onChange={(e) => void handleFilesSelected(e.target.files)}
              />
              <span className="photo-dropzone-icon" aria-hidden="true">
                📷
              </span>
              <span className="photo-dropzone-title">
                {isProcessingImages
                  ? "Optimizing selected photos..."
                  : "Upload photos from your phone or computer"}
              </span>
              <span className="photo-dropzone-hint">
                Click to browse device gallery / camera or drag &amp; drop (JPG,
                PNG, WebP &bull; up to {MAX_PROPERTY_IMAGES} photos)
              </span>
            </div>

            {photos.length > 0 && (
              <div className="uploaded-photos-grid">
                {photos.map((photoSrc, idx) => {
                  const isCover = idx === coverIndex
                  return (
                    <div
                      key={`${idx}-${photoSrc.slice(0, 32)}`}
                      className={`uploaded-photo-item ${
                        isCover ? "is-cover" : ""
                      }`}
                    >
                      <img
                        src={photoSrc}
                        alt={`Property upload preview ${idx + 1}`}
                      />
                      {isCover && (
                        <span className="uploaded-photo-badge">Cover</span>
                      )}
                      <div className="uploaded-photo-actions">
                        {!isCover && (
                          <button
                            type="button"
                            className="btn-set-cover"
                            onClick={() => setCoverIndex(idx)}
                          >
                            Set Cover
                          </button>
                        )}
                        <button
                          type="button"
                          className="btn-remove-photo"
                          aria-label={`Remove photo ${idx + 1}`}
                          onClick={() => handleRemovePhoto(idx)}
                        >
                          &times;
                        </button>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}

            <div className="form-field">
              <label htmlFor="photo-url">
                Or Add Photo from URL (Optional)
              </label>
              <div className="photo-url-row">
                <input
                  id="photo-url"
                  type="url"
                  placeholder="https://example.com/house-photo.jpg"
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                />
                <button
                  type="button"
                  className="btn-add-url"
                  onClick={handleAddUrl}
                >
                  + Add URL
                </button>
              </div>
            </div>

            <p className="sub-helper">
              Or pick / toggle from verified architectural photos:
            </p>
            <div className="preset-photos-grid">
              {PRESET_PHOTOS.map((preset, index) => (
                <button
                  key={index}
                  type="button"
                  className={`preset-photo-card ${
                    photos.includes(preset.url) ? "selected" : ""
                  }`}
                  onClick={() => handleTogglePreset(preset.url)}
                >
                  <img src={preset.url} alt={preset.title} />
                  <span>{preset.title}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Amenities */}
          <div className="form-section">
            <h3 className="section-title">Amenities &amp; Features</h3>
            <div className="amenities-chips-wrap">
              {DEFAULT_AMENITIES_LIST.map((amenity) => {
                const isSelected = selectedAmenities.includes(amenity)
                return (
                  <button
                    key={amenity}
                    type="button"
                    className={`amenity-chip ${isSelected ? "active" : ""}`}
                    onClick={() => toggleAmenity(amenity)}
                  >
                    <span>{isSelected ? "✓" : "+"}</span>
                    {amenity}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Description */}
          <div className="form-section">
            <div className="form-field">
              <label htmlFor="house-desc">Comprehensive Description</label>
              <textarea
                id="house-desc"
                rows={3}
                placeholder="Describe key selling points, neighborhood security, finishings, and payment guidelines..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>
          </div>

          {/* Footer Actions */}
          <div className="upload-modal-footer">
            <button
              type="button"
              className="btn-cancel"
              onClick={onClose}
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-publish"
              disabled={isSubmitting}
            >
              {isSubmitting
                ? "Uploading House..."
                : "Publish Available House →"}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
