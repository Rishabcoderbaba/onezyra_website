import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Guides from './components/Guides'
import Inside from './components/Inside'
import Membership from './components/Membership'
import Admin from './pages/Admin'
import HowItWorks from './components/HowItWorks'
import About from './components/About'
import Mission from './components/Mission'
import Tour from './components/Tour'
import FAQ from './components/FAQ'
import Reviews from './components/Reviews'
import CTA from './components/CTA'
import Footer from './components/Footer'
import { Contact, Privacy, Terms, Refund, Delivery, NotFound } from './pages/Legal'

const PAGES = { '/contact': Contact, '/privacy': Privacy, '/terms': Terms, '/refund': Refund, '/delivery': Delivery }

export default function App({ path = '/' }) {
  const p = path.replace(/\/+$/, '') || '/'
  const Page = p === '/' ? null : PAGES[p] || NotFound
  if (p === '/admin') return <main><Admin /></main>
  return (
    <MotionConfig reducedMotion="user">
      <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:text-ink">
        Skip to content
      </a>
      <Navbar />
      <main>
        {Page ? (
          <Page />
        ) : (
          <>
            <Hero />
            <About />
            <Membership />
            <Inside />
            <Guides />
            <HowItWorks />
            <Tour />
            <Mission />
            <Reviews />
            <FAQ />
            <CTA />
          </>
        )}
      </main>
      <Footer />
    </MotionConfig>
  )
}
