import { lazy, Suspense, useEffect } from 'react'
import { MotionConfig } from 'framer-motion'
import { Routes, Route, Outlet, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Toast from './components/Toast'
import { AuthProvider } from './lib/auth'
import Home from './pages/Home'

// Client-only pages load on demand, keeping the home page light.
const Login = lazy(() => import('./pages/Login'))
const Signup = lazy(() => import('./pages/Signup'))
const ForgotPassword = lazy(() => import('./pages/ForgotPassword'))
const ResetPassword = lazy(() => import('./pages/ResetPassword'))
const Dashboard = lazy(() => import('./pages/Dashboard'))
const SectionPage = lazy(() => import('./pages/SectionPage'))
const Spinner = () => (
  <div className="flex min-h-[70svh] items-center justify-center pt-24">
    <span className="h-5 w-5 animate-spin rounded-full border-2 border-violet-400 border-t-transparent" aria-label="Loading" />
  </div>
)
import { Contact, Privacy, Terms, Refund, NotFound } from './pages/Legal'

const TITLES = {
  '/login': 'Log in',
  '/signup': 'Create account',
  '/forgot-password': 'Reset password',
  '/reset-password': 'New password',
  '/dashboard': 'My ONEZYRA',
  '/privacy': 'Privacy Policy',
  '/terms': 'Terms & Conditions',
  '/refund': 'Refund Policy',
  '/contact': 'Contact us',
}

function Layout() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (!hash) window.scrollTo({ top: 0, behavior: 'instant' })
    const t = TITLES[pathname] || (pathname.startsWith('/dashboard/') ? 'My ONEZYRA' : null)
    if (t) document.title = `${t} · ONEZYRA`
  }, [pathname, hash])
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:text-ink">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Suspense fallback={<Spinner />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <Toast />
    </>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AuthProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="login" element={<Login />} />
            <Route path="signup" element={<Signup />} />
            <Route path="forgot-password" element={<ForgotPassword />} />
            <Route path="reset-password" element={<ResetPassword />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="dashboard/:section" element={<SectionPage />} />
            <Route path="privacy" element={<Privacy />} />
            <Route path="terms" element={<Terms />} />
            <Route path="refund" element={<Refund />} />
            <Route path="contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </AuthProvider>
    </MotionConfig>
  )
}
