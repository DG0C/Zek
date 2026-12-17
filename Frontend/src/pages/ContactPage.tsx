import PropertiesHeader from "../components/layout/PropertiesHeader"
import Footer from "../components/layout/Footer"
import {
  ContactHero,
  ContactInfoCards,
  ContactInquiryForm,
} from "../components/contact"

export default function ContactPage() {
  return (
    <div className="contact-page">
      <PropertiesHeader activePage="contact" />

      <main className="contact-main">
        <ContactHero />
        <ContactInfoCards />
        <ContactInquiryForm />
      </main>

      <Footer
        className="properties-footer"
        tagline="ZEK, housing for everyone."
      />
    </div>
  )
}
