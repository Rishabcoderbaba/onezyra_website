import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, ShieldCheck, Users, UserX } from 'lucide-react'
import BotPreview from './BotPreview'
import Button from './ui/Button'
import { ease } from './ui/Reveal'
import { PAYLOADS, TELEGRAM_SUBSCRIBERS } from '../config/site'
import { telegramLink } from '../lib/telegram'

const fade = (delay) => ({
  initial: { opacity: 0, y: 16, filter: 'blur(6px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
  transition: { duration: 0.9, delay, ease },
})

function Backdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* grid, masked to fade out */}
      <div
        className="bg-grid absolute inset-0"
        style={{
          maskImage: 'radial-gradient(ellipse 70% 55% at 50% 0%, #000 30%, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(ellipse 70% 55% at 50% 0%, #000 30%, transparent 75%)',
        }}
      />
      {/* main glow */}
      <motion.div
        className="absolute left-1/2 top-[-18rem] h-[38rem] w-[60rem] -translate-x-1/2 rounded-full"
        style={{ background: 'radial-gradient(closest-side, rgba(124,58,237,0.32), rgba(124,58,237,0.08) 55%, transparent)' }}
        animate={{ opacity: [0.75, 1, 0.75], scale: [1, 1.05, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      />
      {/* drifting accent */}
      <motion.div
        className="absolute top-40 h-72 w-72 rounded-full blur-3xl"
        style={{ background: 'rgba(167,139,250,0.10)' }}
        animate={{ x: ['-10vw', '55vw', '-10vw'] }}
        transition={{ duration: 28, repeat: Infinity, ease: 'easeInOut' }}
      />
      {/* orbit rings */}
      <div className="absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2">
        <motion.div
          className="relative h-[46rem] w-[46rem] rounded-full border border-white/[0.04]"
          animate={{ rotate: 360 }}
          transition={{ duration: 80, repeat: Infinity, ease: 'linear' }}
        >
          <span className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-300 shadow-[0_0_14px_3px_rgba(167,139,250,0.7)]" />
        </motion.div>
        <motion.div
          className="absolute inset-[7rem] rounded-full border border-white/[0.035]"
          animate={{ rotate: -360 }}
          transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
        >
          <span className="absolute bottom-0 left-1/2 h-1 w-1 -translate-x-1/2 translate-y-1/2 rounded-full bg-white/70 shadow-[0_0_10px_2px_rgba(255,255,255,0.4)]" />
        </motion.div>
      </div>
      <div className="noise absolute inset-0 opacity-[0.035] mix-blend-overlay" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink" />
    </div>
  )
}

const TRUST = [
  { icon: ShieldCheck, t: 'Official Telegram bot' },
  { icon: UserX, t: 'No sign-up needed' },
  { icon: Users, t: `${TELEGRAM_SUBSCRIBERS} Telegram subscribers` },
]

export default function Hero() {
  return (
    <section id="top" className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-28 pb-20 sm:pt-32">
      <Backdrop />

      <div className="container-x relative grid items-center gap-16 lg:grid-cols-[1.12fr_1fr] lg:gap-10">
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <motion.div {...fade(0.02)}>
            <span className="inline-flex items-center gap-2 rounded-full border border-violet-400/25 bg-violet-500/[0.08] py-1.5 pl-2 pr-3.5 text-xs font-medium text-violet-100 backdrop-blur">
              <span className="rounded-full bg-violet-500 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-white">New</span>
              One Platform. Endless Opportunities.
            </span>
          </motion.div>

          <motion.h1
            {...fade(0.1)}
            className="mt-7 max-w-3xl text-[2.6rem] font-semibold leading-[1.04] tracking-[-0.045em] sm:text-6xl md:text-7xl lg:text-[4.3rem] xl:text-[4.8rem]"
          >
            <span className="block text-white">Unlock Your<br />Potential with</span>
            <span className="text-gradient block pb-1">ONEZYRA.</span>
          </motion.h1>

          <motion.p {...fade(0.22)} className="mt-6 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
            35+ zero-investment earning apps, 25+ practical courses, 100+ unique career ideas and a safe loan guide. All in one place, on Telegram.
          </motion.p>

          <motion.div {...fade(0.34)} className="mt-10 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row">
            <Button href="#services" variant="ghost" size="lg" className="w-full sm:w-auto">
              Explore Services
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Button>
            <Button href={telegramLink(PAYLOADS.getStarted)} external variant="violet" size="lg" className="w-full sm:w-auto">
              Get Started
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Button>
          </motion.div>

          <motion.ul {...fade(0.46)} className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm text-muted lg:justify-start">
            {TRUST.map(({ icon: Icon, t }) => (
              <li key={t} className="flex items-center gap-2">
                <Icon className="h-4 w-4 text-violet-300/80" strokeWidth={1.75} />
                {t}
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30, rotateX: 10 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 1.1, delay: 0.4, ease }}
          style={{ transformPerspective: 1200 }}
          className="w-full"
        >
          <BotPreview />
        </motion.div>
      </div>
    </section>
  )
}
