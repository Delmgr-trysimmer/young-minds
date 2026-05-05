import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import StatisticsCards from '@/components/StatisticsCards'
import About from '@/components/About'
import WhyProfessionals from '@/components/WhyProfessionals'
import WhyBusinesses from '@/components/WhyBusinesses'
import FocusAreas from '@/components/FocusAreas'
import FinalCTA from '@/components/FinalCTA'
import ContactSection from '@/components/ContactSection'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <StatisticsCards />
      <About />
      <WhyProfessionals />
      <WhyBusinesses />
      <FocusAreas />
      <FinalCTA />
      <ContactSection />
      <Footer />
    </main>
  )
}
