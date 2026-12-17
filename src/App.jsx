import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Offerings from './components/Offerings'
import HowItWorks from './components/HowItWorks'
import About from './components/About'
import FAQ from './components/FAQ'
import Footer from './components/Footer'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a href="#offerings" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:text-ink">
        Skip to content
      </a>
      <Navbar />
      <main>
        <Hero />
        <Offerings />
        <HowItWorks />
        <About />
        <FAQ />
      </main>
      <Footer />
    </MotionConfig>
  )
}
