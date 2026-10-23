export default function ProfileStep() {
  return (
    <div className="onboarding-form-panel">
      <p className="section-kicker">Neighborhood &amp; Budget Criteria</p>
      <h2>Specify your Akure location &amp; living requirements.</h2>
      <p>
        These preferences tune your personalized dashboard feed and tour booking
        options.
      </p>
      <div className="profile-fields">
        <label>
          Preferred Akure Neighborhood
          <select defaultValue="Alagbaka GRA, Akure">
            <option>Alagbaka GRA, Akure</option>
            <option>Ijapo Estate, Akure</option>
            <option>Oda Road Corridor</option>
            <option>Oba-Ile Housing Estate</option>
            <option>FUTA South Gate &amp; Ilesha Garage</option>
            <option>Akure Central Metro</option>
          </select>
        </label>
        <label>
          Budget Range (₦ Naira)
          <select defaultValue="₦2,000,000 – ₦5,000,000 / yr">
            <option>₦800,000 – ₦1,500,000 / yr (Standard Rent)</option>
            <option>₦2,000,000 – ₦5,000,000 / yr (Executive Rent)</option>
            <option>₦25,000,000 – ₦50,000,000 (Home Purchase)</option>
            <option>₦50,000,000 – ₦100,000,000+ (Luxury Estate)</option>
          </select>
        </label>
        <label>
          Bedrooms &amp; Home Size
          <select defaultValue="3 Bedrooms">
            <option>1 Bedroom (Mini-flat / Self-contain)</option>
            <option>2 Bedrooms (Standard flat)</option>
            <option>3 Bedrooms (Family flat / Terrace)</option>
            <option>4+ Bedrooms (Detached Duplex / Villa)</option>
          </select>
        </label>
        <label>
          Move-in / Handover Urgency
          <select defaultValue="Within 30 days">
            <option>Immediate (Within 7–14 days)</option>
            <option>Within 30 days</option>
            <option>1–3 months</option>
            <option>Flexible / Scouting only</option>
          </select>
        </label>
      </div>
    </div>
  )
}
