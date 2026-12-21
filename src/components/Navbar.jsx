import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, ArrowUpRight, UserRound } from 'lucide-react'
import { Link } from 'react-router-dom'
import Logo from './ui/Logo'
import Button from './ui/Button'
import InstallApp from './InstallApp'
import { NAV_LINKS } from '../config/site'
import { useAuth } from '../lib/auth'
import { backendReady } from '../lib/supabase'

function Account({ mobile = false, onDone }) {
  const { user } = useAuth()
  if (!backendReady) {
    return (
      <Button href="/#pricing" size={mobile ? 'lg' : 'sm'} className={mobile ? 'w-full' : ''} onClick={onDone}>
        Get Started <ArrowUpRight className="h-3.5 w-3.5" />
      </Button>
    )
  }
  if (user) {
    return (
      <Link
        to="/dashboard"
        onClick={onDone}
        className={`inline-flex items-center justify-center gap-2 rounded-full bg-white font-medium text-ink transition-colors hover:bg-violet-50 ${mobile ? 'h-12 w-full text-[15px]' : 'h-9 px-4 text-sm'}`}
      >
        <UserRound className="h-4 w-4" /> My ONEZYRA
      </Link>
    )
  }
  return (
    <div className={mobile ? 'grid grid-cols-2 gap-3' : 'flex items-center gap-2'}>
      <Link
        to="/login"
        onClick={onDone}
        className={`inline-flex items-center justify-center rounded-full text-soft transition-colors hover:text-white ${mobile ? 'h-12 border border-line-strong text-[15px] text-white' : 'h-9 px-3 text-sm'}`}
      >
        Log in
      </Link>
      <Link
        to="/signup"
        onClick={onDone}
        className={`inline-flex items-center justify-center rounded-full bg-white font-medium text-ink transition-colors hover:bg-violet-50 ${mobile ? 'h-12 text-[15px]' : 'h-9 px-4 text-sm'}`}
      >
        Sign up
      </Link>
    </div>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`transition-all duration-500 ${
          scrolled || open
            ? 'border-b border-line bg-ink/75 backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <nav className="container-x flex h-16 items-center justify-between" aria-label="Primary">
          <Logo />

          <ul className="hidden items-center gap-0.5 lg:flex">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="rounded-full px-3 py-2 text-sm text-soft transition-colors duration-200 hover:bg-white/[0.05] hover:text-white"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-2 lg:flex">
            <InstallApp className="hidden xl:inline-flex" />
            <Account />
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="-mr-2 inline-flex h-10 w-10 items-center justify-center rounded-full text-white hover:bg-white/5 lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-0 top-16 bottom-0 overflow-y-auto bg-ink/95 backdrop-blur-xl lg:hidden"
          >
            <ul className="container-x flex flex-col pt-4">
              {NAV_LINKS.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i }}
                >
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between border-b border-line py-4 text-lg tracking-tight text-white"
                  >
                    {l.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="container-x mt-8 space-y-3">
              <Account mobile onDone={() => setOpen(false)} />
              <InstallApp full />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
