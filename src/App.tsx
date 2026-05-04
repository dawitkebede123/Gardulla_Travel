import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { TrustStrip } from './components/TrustStrip'
import { FeaturedDestinations } from './components/FeaturedDestinations'
import { CuratedExperiences } from './components/CuratedExperiences'
import { WhyGardulla } from './components/WhyGardulla'
import { HowItWorks } from './components/HowItWorks'
import { StatsRibbon } from './components/StatsRibbon'
import { Testimonials } from './components/Testimonials'
import { JournalTeaser } from './components/JournalTeaser'
import { FinalCTA } from './components/FinalCTA'
import { Footer } from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-cream text-charcoal">
      <Navbar />
      <main>
        <Hero />
        <TrustStrip />
        <FeaturedDestinations />
        <CuratedExperiences />
        <WhyGardulla />
        <HowItWorks />
        <StatsRibbon />
        <Testimonials />
        <JournalTeaser />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  )
}

export default App
