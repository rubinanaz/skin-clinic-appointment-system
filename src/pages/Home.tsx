import CtaSection from '../components/home/CtaSection'
import DoctorSection from '../components/home/DoctorSection'
import FaqSection from '../components/home/FaqSection'
import HeroSection from '../components/home/HeroSection'
import HowItWorksSection from '../components/home/HowItWorksSection'
import StatsSection from '../components/home/StatsSection'
import TestimonialsSection from '../components/home/TestimonialsSection'
import TreatmentsSection from '../components/home/TreatmentsSection'
import WhyChooseUsSection from '../components/home/WhyChooseUsSection'

function Home() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <TreatmentsSection />
      <HowItWorksSection />
      <DoctorSection />
      <WhyChooseUsSection />
      <TestimonialsSection />
      <FaqSection />
      <CtaSection />
    </>
  )
}

export default Home
