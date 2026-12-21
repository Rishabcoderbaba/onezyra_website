import Hero from '../components/Hero'
import Guides from '../components/Guides'
import Pricing from '../components/Pricing'
import HowItWorks from '../components/HowItWorks'
import About from '../components/About'
import Mission from '../components/Mission'
import Tour from '../components/Tour'
import FAQ from '../components/FAQ'
import Reviews from '../components/Reviews'
import CTA from '../components/CTA'

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Guides />
      <Pricing />
      <HowItWorks />
      <Tour />
      <Mission />
      <Reviews />
      <FAQ />
      <CTA />
    </>
  )
}
