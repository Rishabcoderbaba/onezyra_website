import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Offerings from './components/Offerings'
import Guides from './components/Guides'
import HowItWorks from './components/HowItWorks'
import About from './components/About'
import Mission from './components/Mission'
import FAQ from './components/FAQ'
import Reviews from './components/Reviews'
import CTA from './components/CTA'
import Footer from './components/Footer'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:text-ink">
        Skip to content
      </a>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Guides />
        <Offerings />
        <HowItWorks />
        <Mission />
        <Reviews />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </MotionConfig>
  )
}
