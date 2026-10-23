import { useState, type FormEvent } from "react"
import { useProperties } from "../../context/PropertyContext"

export default function PreferencesSection() {
  const { preferences, updatePreferences } = useProperties()

  const [role, setRole] = useState(preferences.role)
  const [budgetMax, setBudgetMax] = useState(preferences.budgetMax)
  const [locations, setLocations] = useState<string[]>(
    preferences.preferredLocations,
  )
  const [bedrooms, setBedrooms] = useState(preferences.preferredBedrooms)
  const [timeline, setTimeline] = useState(preferences.moveInTimeline)
  const [parking, setParking] = useState(preferences.parkingNeeded)
  const [pets, setPets] = useState(preferences.petsAllowed)
  const [savedSuccess, setSavedSuccess] = useState(false)

  const akureLocations = [
    "Alagbaka GRA",
    "Ijapo Estate",
    "Oda Road",
    "Oba-Ile Housing Estate",
    "FUTA South Gate / Ilesha Garage",
    "Akure Central Metro",
  ]

  const handleToggleLocation = (loc: string) => {
    setLocations((prev) =>
      prev.includes(loc) ? prev.filter((item) => item !== loc) : [...prev, loc],
    )
  }

  const handleSave = (e: FormEvent) => {
    e.preventDefault()
    updatePreferences({
      role,
      budgetMax,
      preferredLocations: locations,
      preferredBedrooms: bedrooms,
      moveInTimeline: timeline,
      parkingNeeded: parking,
      petsAllowed: pets,
    })
    setSavedSuccess(true)
    setTimeout(() => setSavedSuccess(false), 2500)
  }

  return (
    <section className="dashboard-section preferences-section">
      <div className="dashboard-card-heading">
        <div>
          <h2>Search Criteria &amp; Match Alerts</h2>
          <p>
            Customize your Akure property search preferences to get notified
            about relevant new listings
          </p>
        </div>
      </div>

      <form onSubmit={handleSave} className="preferences-form">
        {savedSuccess && (
          <div className="pref-success-alert">
            <svg
              fill="none"
              height="18"
              stroke="currentColor"
              strokeWidth="2.5"
              viewBox="0 0 24 24"
              width="18"
            >
              <path
                d="M20 6L9 17l-5-5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Preferences updated successfully! Your match feed is refreshed.
          </div>
        )}

        <div className="pref-group">
          <label>I am primarily looking to:</label>
          <div className="radio-pill-group">
            {(["Buyer", "Renter", "Both"] as const).map((r) => (
              <button
                key={r}
                type="button"
                className={role === r ? "active" : ""}
                onClick={() => setRole(r)}
              >
                {r === "Both"
                  ? "Both (Rent & Buy)"
                  : r === "Buyer"
                    ? "Buy a Property"
                    : "Rent a Home"}
              </button>
            ))}
          </div>
        </div>

        <div className="form-row-two">
          <div className="pref-group">
            <label htmlFor="prefBudget">Maximum Budget (₦ Naira)</label>
            <input
              id="prefBudget"
              type="text"
              value={budgetMax}
              onChange={(e) => setBudgetMax(e.target.value)}
              placeholder="e.g. ₦3,500,000 / yr or ₦65,000,000"
            />
          </div>

          <div className="pref-group">
            <label htmlFor="prefBedrooms">Minimum Bedrooms</label>
            <select
              id="prefBedrooms"
              value={bedrooms}
              onChange={(e) => setBedrooms(Number(e.target.value))}
            >
              <option value={1}>1 Bedroom (Self-contain / Mini flat)</option>
              <option value={2}>2 Bedrooms (Flat / Apartment)</option>
              <option value={3}>3 Bedrooms (Standard Family flat)</option>
              <option value={4}>4 Bedrooms (Semi-detached / Duplex)</option>
              <option value={5}>5+ Bedrooms (Detached Mansion / Villa)</option>
            </select>
          </div>
        </div>

        <div className="pref-group">
          <label>Target Neighborhoods in Akure</label>
          <div className="locations-checkbox-grid">
            {akureLocations.map((loc) => {
              const isChecked = locations.includes(loc)
              return (
                <label
                  key={loc}
                  className={`location-checkbox-item ${
                    isChecked ? "checked" : ""
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => handleToggleLocation(loc)}
                  />
                  <span>{loc}</span>
                </label>
              )
            })}
          </div>
        </div>

        <div className="form-row-two">
          <div className="pref-group">
            <label htmlFor="prefTimeline">Move-in / Purchase Timeline</label>
            <select
              id="prefTimeline"
              value={timeline}
              onChange={(e) => setTimeline(e.target.value)}
            >
              <option value="Immediate">Immediate (Within 7-14 Days)</option>
              <option value="Within 30 Days">Within 30 Days</option>
              <option value="1-3 Months">1 - 3 Months</option>
              <option value="Just Researching">
                Just Researching / Planning
              </option>
            </select>
          </div>

          <div className="pref-group checkboxes-row">
            <label className="toggle-label">
              <input
                type="checkbox"
                checked={parking}
                onChange={(e) => setParking(e.target.checked)}
              />
              <span>Dedicated Car Parking Required</span>
            </label>

            <label className="toggle-label">
              <input
                type="checkbox"
                checked={pets}
                onChange={(e) => setPets(e.target.checked)}
              />
              <span>Pets Allowed Property Only</span>
            </label>
          </div>
        </div>

        <div className="preferences-actions">
          <button type="submit" className="btn-save-prefs">
            Save Search Criteria &amp; Match Alerts &rarr;
          </button>
        </div>
      </form>
    </section>
  )
}
