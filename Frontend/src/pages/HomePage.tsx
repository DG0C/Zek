import Header from "../components/layout/Header"
import Hero from "../components/home/Hero"
import MetricsSection from "../components/home/MetricsSection"
import InsightSection from "../components/home/InsightSection"
import Footer from "../components/layout/Footer"

export default function HomePage() {
  return (
    <div className="page-shell">
      <main className="site-card">
        <Header />
        <Hero />
        <MetricsSection />
        <InsightSection />
        <Footer />
      </main>
    </div>
  )
}
