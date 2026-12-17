import { useState } from "react"
import { ShieldIcon } from "../common/Icons"
import type { Property } from "../../types"

interface PropertyAmenitiesProps {
  property: Property
  onOpenBookTour?: () => void
}

export default function PropertyAmenities({
  property,
  onOpenBookTour,
}: PropertyAmenitiesProps) {
  const [activeSection, setActiveSection] =
    useState<"overview" | "amenities" | "location" | "title" | "calculator">(
      "overview",
    )

  // Mortgage & Payment Calculator state
  const numericPrice =
    parseFloat(property.price.replace(/[^\d.]/g, "")) || 50000000
  const [downPaymentPercent, setDownPaymentPercent] = useState<number>(20)
  const [loanTermYears, setLoanTermYears] = useState<number>(15)
  const interestRate = 0.16 // 16% standard Nigerian commercial mortgage rate

  const downPaymentAmount = (numericPrice * downPaymentPercent) / 100
  const principal = numericPrice - downPaymentAmount
  const monthlyRate = interestRate / 12
  const totalMonths = loanTermYears * 12
  const monthlyPayment =
    monthlyRate > 0
      ? (principal * (monthlyRate * Math.pow(1 + monthlyRate, totalMonths))) /
        (Math.pow(1 + monthlyRate, totalMonths) - 1)
      : principal / totalMonths

  const formatNaira = (num: number) => {
    return "₦" + Math.round(num).toLocaleString()
  }

  const defaultAmenities = [
    "24/7 Security & CCTV Surveillance",
    "Treated High-Pressure Water Supply",
    "Solar Inverter & Renewable Backup Ready",
    "Asphalt Tarred Access Road",
    "All Bedrooms Fully En-Suite",
    "Modern Fitted Kitchen with Gas Hub",
    "Private Automated Security Gate",
    "Electric Perimeter Fencing",
    "Dedicated Prepaid Electricity Meter",
    "POP Ceilings with LED Downlights",
  ]

  const amenities =
    property.amenities && property.amenities.length > 0
      ? property.amenities
      : defaultAmenities

  return (
    <div className="property-details-body">
      {/* Content Section Tab Bar */}
      <div
        className="detail-section-nav"
        role="tablist"
        aria-label="Property sections"
      >
        <button
          type="button"
          className={`sec-nav-btn ${
            activeSection === "overview" ? "active" : ""
          }`}
          onClick={() => setActiveSection("overview")}
          role="tab"
          aria-selected={activeSection === "overview"}
        >
          Overview &amp; Story
        </button>
        <button
          type="button"
          className={`sec-nav-btn ${
            activeSection === "amenities" ? "active" : ""
          }`}
          onClick={() => setActiveSection("amenities")}
          role="tab"
          aria-selected={activeSection === "amenities"}
        >
          Amenities &amp; Features ({amenities.length})
        </button>
        <button
          type="button"
          className={`sec-nav-btn ${
            activeSection === "location" ? "active" : ""
          }`}
          onClick={() => setActiveSection("location")}
          role="tab"
          aria-selected={activeSection === "location"}
        >
          Akure Location &amp; Proximity
        </button>
        <button
          type="button"
          className={`sec-nav-btn ${activeSection === "title" ? "active" : ""}`}
          onClick={() => setActiveSection("title")}
          role="tab"
          aria-selected={activeSection === "title"}
        >
          Legal &amp; Title Verification
        </button>
        <button
          type="button"
          className={`sec-nav-btn ${
            activeSection === "calculator" ? "active" : ""
          }`}
          onClick={() => setActiveSection("calculator")}
          role="tab"
          aria-selected={activeSection === "calculator"}
        >
          Financing Calculator
        </button>
      </div>

      {/* SECTION 1: Narrative Story & Overview */}
      {(activeSection === "overview" || activeSection === "amenities") && (
        <section className="detail-section" id="detail-overview">
          <div className="section-title-wrap">
            <h2>About this property in {property.location.split(",")[0]}</h2>
            <span className="section-verified-chip">
              Verified by ZEK Real Estate
            </span>
          </div>

          <p className="detail-description-text">
            {property.description ||
              "A contemporary residence designed for comfort, luxury, and tranquility within Akure, Ondo State. Built to modern standards with high ceilings, quality fittings, and reliable infrastructure."}
          </p>

          {/* Virtual Walkthrough Banner */}
          <div className="virtual-tour-card">
            <div className="tour-card-visual">
              <img alt="Virtual tour preview" src={property.image} />
              <div className="tour-play-overlay">
                <div className="play-circle">
                  <svg
                    fill="currentColor"
                    height="20"
                    viewBox="0 0 24 24"
                    width="20"
                  >
                    <polygon points="5 3 19 12 5 21 5 3" />
                  </svg>
                </div>
                <span>Watch 4K Video Walkthrough</span>
              </div>
            </div>
            <div className="tour-card-copy">
              <span className="tour-kicker">Digital Inspection Available</span>
              <h3>Can't visit in person right now?</h3>
              <p>
                Take a live remote walkthrough with our verified Akure agent.
                Inspect the rooms, solar inverter backup, and neighborhood via
                ZEK Web App live video.
              </p>
              {onOpenBookTour && (
                <button
                  type="button"
                  className="btn-tour-request"
                  onClick={onOpenBookTour}
                >
                  Schedule Video Inspection &rarr;
                </button>
              )}
            </div>
          </div>
        </section>
      )}

      {/* SECTION 2: Key Amenities & Highlights Grid */}
      {(activeSection === "overview" || activeSection === "amenities") && (
        <section className="detail-section" id="detail-amenities">
          <div className="section-title-wrap">
            <h2>Key Highlights &amp; Verified Amenities</h2>
            <span className="amenities-count-badge">
              {amenities.length} Verified Items
            </span>
          </div>

          <div className="detail-amenities-grid">
            {amenities.map((amenity, idx) => (
              <div key={idx} className="amenity-chip">
                <div className="amenity-check">
                  <svg
                    fill="none"
                    height="14"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.4"
                    viewBox="0 0 24 24"
                    width="14"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <span>{amenity}</span>
              </div>
            ))}
          </div>

          {/* Architectural Layout Breakdown */}
          <div className="layout-specs-box">
            <h3>Architectural Layout Breakdown</h3>
            <div className="layout-grid">
              <div className="layout-item">
                <span className="layout-room">Living &amp; Dining Hall</span>
                <strong>48 m&sup2; (Double Volume Ceiling)</strong>
              </div>
              <div className="layout-item">
                <span className="layout-room">Master Suite</span>
                <strong>36 m&sup2; + Walk-in Closet &amp; Balcony</strong>
              </div>
              <div className="layout-item">
                <span className="layout-room">Fitted Kitchen &amp; Store</span>
                <strong>22 m&sup2; (Island &amp; Pantry)</strong>
              </div>
              <div className="layout-item">
                <span className="layout-room">Compound &amp; Carport</span>
                <strong>Space for {property.parking || 3} Gated Cars</strong>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* SECTION 3: Akure Neighborhood & Proximity */}
      {(activeSection === "overview" || activeSection === "location") && (
        <section className="detail-section" id="detail-location">
          <div className="section-title-wrap">
            <h2>Akure Neighborhood &amp; Strategic Proximity</h2>
            <span className="location-zone-chip">{property.location}</span>
          </div>
          <p className="section-subtext">
            Situated in prime Ondo State territory with seamless access to key
            arterial roads, business hubs, premium leisure centers, and academic
            districts.
          </p>

          <div className="neighborhood-guide-grid">
            <div className="neighborhood-card">
              <div className="n-icon-box">✈️</div>
              <div className="n-info">
                <strong>Akure Domestic Airport</strong>
                <p>
                  Approx. 18 mins drive via Airport Road with daily Abuja/Lagos
                  connections.
                </p>
              </div>
            </div>

            <div className="neighborhood-card">
              <div className="n-icon-box">🏛️</div>
              <div className="n-info">
                <strong>Government Secretariat &amp; Alagbaka CBD</strong>
                <p>
                  Approx. 4 mins drive. Close to Central Banks, High Court, and
                  Ministries.
                </p>
              </div>
            </div>

            <div className="neighborhood-card">
              <div className="n-icon-box">🛍️</div>
              <div className="n-info">
                <strong>Akure Mall &amp; Supermarkets</strong>
                <p>
                  8 mins to Shoprite, A-Z Supermarket, fine dining, and local
                  artisanal markets.
                </p>
              </div>
            </div>

            <div className="neighborhood-card">
              <div className="n-icon-box">🎓</div>
              <div className="n-info">
                <strong>Top Academic Institutions</strong>
                <p>
                  Convenient access to FUTA (Federal Univ of Technology), top
                  international academies.
                </p>
              </div>
            </div>

            <div className="neighborhood-card">
              <div className="n-icon-box">🏥</div>
              <div className="n-info">
                <strong>Healthcare Centers</strong>
                <p>
                  6 mins to State Specialist Hospital, Trauma Centre, and
                  certified private clinics.
                </p>
              </div>
            </div>

            <div className="neighborhood-card">
              <div className="n-icon-box">🛣️</div>
              <div className="n-info">
                <strong>Road Network &amp; Drainage</strong>
                <p>
                  100% Tarred asphalt access road with standard concrete estate
                  storm drainage.
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* SECTION 4: Legal Documents & Title Verification */}
      {(activeSection === "overview" || activeSection === "title") && (
        <section className="detail-section" id="detail-title">
          <div className="section-title-wrap">
            <h2>Title Documents &amp; Due Diligence Verification</h2>
            <span className="badge-legal-guarantee">
              100% Free of Encumbrance
            </span>
          </div>

          <div className="detail-verification-box">
            <div className="v-box-left">
              <div className="shield-icon-badge">
                <ShieldIcon />
              </div>
              <div>
                <strong>ZEK Legal &amp; Survey Verified Listing</strong>
                <p>
                  Official Registered Title:{" "}
                  <b>
                    {property.titleDocument || "Governor's Consent & C of O"}
                  </b>
                </p>
                <span className="v-box-sub">
                  Title search conducted at Ondo State Ministry of Physical
                  Planning &amp; Lands Bureau.
                </span>
              </div>
            </div>
            <div className="v-box-checklist">
              <div className="v-check-item">
                <span className="check-bullet">&#10003;</span> Registered Survey
                Plan Available
              </div>
              <div className="v-check-item">
                <span className="check-bullet">&#10003;</span> Free of Family
                Dispute (Omo-Onile Free)
              </div>
              <div className="v-check-item">
                <span className="check-bullet">&#10003;</span> Approved Building
                Architectural Drawing
              </div>
            </div>
          </div>
        </section>
      )}

      {/* SECTION 5: Real-time Mortgage & Payment Calculator */}
      {(activeSection === "overview" || activeSection === "calculator") && (
        <section className="detail-section" id="detail-calculator">
          <div className="section-title-wrap">
            <h2>Payment &amp; Financing Estimator</h2>
            <span className="calc-kicker">Interactive Repayment Simulator</span>
          </div>
          <p className="section-subtext">
            Estimate your monthly repayment schedule for this property with
            standard mortgage or installment options.
          </p>

          <div className="calc-card">
            <div className="calc-inputs-col">
              <div className="calc-input-group">
                <div className="input-header-row">
                  <label htmlFor="down-payment-slider">
                    Down Payment ({downPaymentPercent}%)
                  </label>
                  <strong>{formatNaira(downPaymentAmount)}</strong>
                </div>
                <input
                  id="down-payment-slider"
                  type="range"
                  min="10"
                  max="50"
                  step="5"
                  value={downPaymentPercent}
                  onChange={(e) =>
                    setDownPaymentPercent(Number(e.target.value))
                  }
                  className="calc-range-slider"
                />
                <div className="slider-ticks">
                  <span>10%</span>
                  <span>20%</span>
                  <span>30%</span>
                  <span>40%</span>
                  <span>50%</span>
                </div>
              </div>

              <div className="calc-input-group">
                <div className="input-header-row">
                  <label htmlFor="loan-term-slider">
                    Loan Term ({loanTermYears} Years)
                  </label>
                  <strong>{loanTermYears * 12} Monthly Payments</strong>
                </div>
                <input
                  id="loan-term-slider"
                  type="range"
                  min="5"
                  max="25"
                  step="5"
                  value={loanTermYears}
                  onChange={(e) => setLoanTermYears(Number(e.target.value))}
                  className="calc-range-slider"
                />
                <div className="slider-ticks">
                  <span>5 Yrs</span>
                  <span>10 Yrs</span>
                  <span>15 Yrs</span>
                  <span>20 Yrs</span>
                  <span>25 Yrs</span>
                </div>
              </div>

              <div className="calc-meta-pill">
                <span>
                  Estimated Mortgage Rate: <b>16% p.a.</b> (Nigerian Commercial
                  Benchmark)
                </span>
              </div>
            </div>

            <div className="calc-result-col">
              <span className="result-kicker">Estimated Monthly Repayment</span>
              <div className="result-amount-display">
                {formatNaira(monthlyPayment)}
                <span className="per-month">/ month</span>
              </div>

              <div className="calc-breakdown-list">
                <div className="breakdown-row">
                  <span>Property Price</span>
                  <b>{property.price}</b>
                </div>
                <div className="breakdown-row">
                  <span>Down Payment Required</span>
                  <b>{formatNaira(downPaymentAmount)}</b>
                </div>
                <div className="breakdown-row">
                  <span>Loan Principal Balance</span>
                  <b>{formatNaira(principal)}</b>
                </div>
                <div className="breakdown-row highlight">
                  <span>Est. Annual Rental Yield</span>
                  <b className="green-yield">{property.yield}</b>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
