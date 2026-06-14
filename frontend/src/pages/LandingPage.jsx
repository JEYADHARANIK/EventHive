import Navbar from '@/components/landing/Navbar'
import Hero from '@/components/landing/Hero'
import AboutSection from '@/components/landing/AboutSection'
import FeaturesSection from '@/components/landing/FeaturesSection'
import UserTypesSection from '@/components/landing/UserTypesSection'
import CTASection from '@/components/landing/CTASection'
import Footer from '@/components/landing/Footer'

function LandingPage() {
  return (
    <div className="min-h-screen text-slate-100">
      <Navbar />
      <main>
        <Hero />
        <AboutSection />
        <FeaturesSection />
        <UserTypesSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  )
}

export default LandingPage
