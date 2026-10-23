import PropertiesHeader from "../components/layout/PropertiesHeader"
import AboutHero from "../components/about/AboutHero"
import AboutIntro from "../components/about/AboutIntro"
import AboutNumbers from "../components/about/AboutNumbers"
import AboutProcess from "../components/about/AboutProcess"
import AboutTrust from "../components/about/AboutTrust"
import AboutCta from "../components/about/AboutCta"
import Footer from "../components/layout/Footer"

export default function AboutPage() {
  return (
    <div className="about-page">
      <PropertiesHeader activePage="about" />
      <main>
        <AboutHero />
        <AboutIntro />
        <AboutNumbers />
        <AboutProcess />
        <AboutTrust />
        <AboutCta />
      </main>
      <Footer
        className="properties-footer"
        tagline="ZEK, housing for everyone."
      />
    </div>
  )
}
