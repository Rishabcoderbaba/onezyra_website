import { Coins, Landmark, GraduationCap, BriefcaseBusiness, ArrowUpRight } from 'lucide-react'
import SectionHeading from './ui/SectionHeading'
import Reveal from './ui/Reveal'
import { PAYLOADS } from '../config/site'
import { telegramLink } from '../lib/telegram'

// Each category carries its own accent (green, blue, purple, orange).
const CATEGORIES = [
  {
    icon: Coins,
    title: 'Easy to Earn Money',
    text: 'Discover earning apps, games, reward-based platforms and other ways to build an additional income.',
    cta: 'Explore & Earn',
    accent: { ring: 'hover:border-emerald-400/40', icon: 'text-emerald-300', chip: 'bg-emerald-400/10 border-emerald-400/25', glow: 'rgba(52,211,153,0.14)', btn: 'text-emerald-300' },
  },
  {
    icon: Landmark,
    title: 'Loan Services',
    text: 'Explore financial services from banks and loan providers, and apply directly with the provider you choose.',
    cta: 'Explore Loan Options',
    note: 'ONEZYRA does not provide or approve loans.',
    accent: { ring: 'hover:border-sky-400/40', icon: 'text-sky-300', chip: 'bg-sky-400/10 border-sky-400/25', glow: 'rgba(56,189,248,0.14)', btn: 'text-sky-300' },
  },
  {
    icon: GraduationCap,
    title: 'Courses & Skills',
    text: 'Premium digital courses on practical skills, from AI for Business and Excel to salary negotiation.',
    cta: 'Start Learning',
    accent: { ring: 'hover:border-violet-400/40', icon: 'text-violet-300', chip: 'bg-violet-400/10 border-violet-400/25', glow: 'rgba(167,139,250,0.16)', btn: 'text-violet-300' },
  },
  {
    icon: BriefcaseBusiness,
    title: 'Unique Job Opportunities',
    text: 'Find traditional and unconventional professions, flexible jobs and freelance work you may not have heard of.',
    cta: 'Explore Jobs',
    accent: { ring: 'hover:border-orange-400/40', icon: 'text-orange-300', chip: 'bg-orange-400/10 border-orange-400/25', glow: 'rgba(251,146,60,0.14)', btn: 'text-orange-300' },
  },
]

function Card({ icon: Icon, title, text, cta, note, accent }) {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`)
  }
  return (
    <a
      href={telegramLink(PAYLOADS.getStarted)}
      target="_blank"
      rel="noopener noreferrer"
      onMouseMove={onMove}
      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface p-6 transition-[border-color,transform] duration-500 hover:-translate-y-1 sm:p-7 ${accent.ring}`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: `radial-gradient(380px circle at var(--x,50%) var(--y,0%), ${accent.glow}, transparent 50%)` }}
      />
      <span className={`relative flex h-12 w-12 items-center justify-center rounded-xl border ${accent.chip}`}>
        <Icon className={`h-5 w-5 ${accent.icon}`} strokeWidth={1.75} />
      </span>
      <h3 className="relative mt-6 text-xl font-semibold tracking-[-0.02em] text-white">{title}</h3>
      <p className="relative mt-2.5 text-[15px] leading-relaxed text-muted">{text}</p>
      {note && <p className="relative mt-3 text-xs text-soft/80">{note}</p>}
      <span className={`relative mt-auto inline-flex items-center gap-1.5 pt-7 text-sm font-medium ${accent.btn}`}>
        {cta}
        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </span>
    </a>
  )
}

export default function Guides() {
  return (
    <section id="services" aria-labelledby="services-title" className="relative py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          id="services-title"
          eyebrow="What we offer"
          title="Four ways ONEZYRA opens doors"
          description="Earning, money, learning and work. One platform to discover them all."
        />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.06} className="h-full">
              <Card {...c} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
