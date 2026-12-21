import { useState } from 'react'
import { Coins, Landmark, GraduationCap, BriefcaseBusiness, ArrowRight, ArrowUpRight, Check, Mic, MapPinned, Drama, Flag, Ship, Theater, Tractor, Sparkle, ShoppingBag, Podcast, Scissors, Sparkles, Store, ShoppingCart, Orbit, Globe, Megaphone, Camera, Building2, Handshake, Bot, Hash, BookOpen, CreditCard, Smartphone, Wallet, ShieldCheck, PhoneCall } from 'lucide-react'
import SectionHeading from './ui/SectionHeading'
import Reveal from './ui/Reveal'
import Modal from './ui/Modal'
import Button from './ui/Button'
import { PAYLOADS } from '../config/site'
import { telegramLink } from '../lib/telegram'

// Each category carries its own accent (green, blue, purple, orange).
const CATEGORIES = [
  {
    id: 'earn',
    icon: Coins,
    title: 'Easy to Earn Money',
    text: 'Turn your free time into extra income. 35+ handpicked apps that pay you for reviews, games and simple tasks, with zero investment.',
    cta: 'Explore & Earn',
    ctaLong: 'Get the 35+ app list on Telegram',
    headline: 'Your phone can earn for you.',
    intro: "We've tested and listed 35+ apps where everyday people earn extra income from home. No experience and no investment needed.",
    badges: ['Zero investment', 'No gambling apps', 'Tried by us first'],
    provides: [
      ['Get paid for your opinion:', 'apps that reward you for reviews and surveys'],
      ['Play and earn:', 'free games that give real rewards for your time'],
      ['Simple app tasks:', 'install, try and complete tasks for cash rewards'],
      'How each app pays you: UPI, Paytm, bank or gift cards',
      'Step-by-step guides to start in minutes',
    ],
    story: "We earned with these apps ourselves. Now we're sharing them publicly, so you can do the same, without spending a single rupee to start.",
    accent: { ring: 'hover:border-emerald-400/40', icon: 'text-emerald-300', chip: 'bg-emerald-400/10 border-emerald-400/25', glow: 'rgba(52,211,153,0.14)', btn: 'text-emerald-300', bar: 'from-emerald-400/70' },
  },
  {
    id: 'courses',
    icon: GraduationCap,
    title: 'Courses & Skills',
    text: 'Learn a skill. Earn a better future. 25+ practical courses, from AI and Meta Ads to starting a business under ₹10,000.',
    cta: 'Start Learning',
    ctaLong: 'See all courses on Telegram',
    headline: 'Learn a skill. Earn a better future.',
    intro: 'Practical, beginner-friendly courses you can use from day one: at work, in your own business or for your personal growth.',
    badges: ['25+ courses', 'Beginner-friendly', 'Practical skills'],
    examplesTitle: 'Some of our courses',
    examples: [
      [Sparkles, 'AI for Everyday'],
      [Store, 'Start a Business under ₹10,000'],
      [ShoppingCart, 'Amazon & Flipkart Masterclass'],
      [Orbit, 'Kundli Reading'],
      [Globe, 'Build a Website using AI'],
      [Megaphone, 'Meta Ads for Business'],
      [Camera, 'Insta Growth'],
      [Building2, 'Real Estate Agent'],
      [Handshake, 'Interview Questions & Salary Negotiation'],
      [Bot, 'Building AI Agents'],
      [Hash, 'Numerology for Beginners'],
      [BookOpen, '& many more'],
    ],
    provides: [
      ['What you learn:', 'a clear syllabus for every course'],
      ['How long it takes:', 'duration and format, so you can plan your time'],
      ['Who it is for:', 'students, professionals, homemakers and business owners'],
      ['How to join:', 'simple enrollment through our official Telegram bot'],
    ],
    accent: { ring: 'hover:border-violet-400/40', icon: 'text-violet-300', chip: 'bg-violet-400/10 border-violet-400/25', glow: 'rgba(167,139,250,0.16)', btn: 'text-violet-300', bar: 'from-violet-400/70' },
  },
  {
    id: 'jobs',
    icon: BriefcaseBusiness,
    title: 'Unique Career Guides',
    text: 'Careers you never knew existed. Guides to 100+ unusual careers, from AI voice actor to yacht steward.',
    cta: 'Explore Careers',
    ctaLong: 'See all 100+ career guides on Telegram',
    headline: 'Careers you never knew existed.',
    intro: 'Why stick to the usual 9-to-5? Learn about 100+ unusual careers: what the work is like, the skills it needs and how people get started. ONEZYRA is not a recruitment or placement agency.',
    badges: ['100+ career guides', 'Remote & on-site careers', 'Beyond the 9-to-5'],
    examplesTitle: 'A few of the careers inside',
    moreWide: true,
    examples: [
      [Mic, 'Hindi voice actor for AI'],
      [MapPinned, 'Local guide for foreigners'],
      [Drama, 'Baseball mascot'],
      [Flag, 'Golf bag carrier'],
      [Ship, 'Yacht steward'],
      [Theater, 'Stage manager'],
      [Tractor, 'Farm manager'],
      [ShoppingBag, 'Mystery shopper'],
      [Podcast, 'Podcast editor'],
      [Scissors, 'Professional clipper'],
      [Sparkle, '+ 100 more'],
    ],
    provides: [
      ['What the work is:', 'a simple explanation of the role and a typical day'],
      ['Skills you need:', 'qualifications, skills and where the work is'],
      ['Typical earnings:', 'general pay ranges, wherever reliable data exists'],
      ['How to get started:', 'the first steps people take to enter the field'],
    ],
    accent: { ring: 'hover:border-orange-400/40', icon: 'text-orange-300', chip: 'bg-orange-400/10 border-orange-400/25', glow: 'rgba(251,146,60,0.14)', btn: 'text-orange-300', bar: 'from-orange-400/70' },
  },
]

function Card({ c, onOpen }) {
  const { icon: Icon, title, text, cta, accent } = c
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`)
  }
  return (
    <button
      type="button"
      onClick={onOpen}
      onMouseMove={onMove}
      aria-haspopup="dialog"
      className={`group relative flex h-full w-full flex-col overflow-hidden rounded-2xl border border-line bg-surface p-6 text-left transition-[border-color,transform] duration-500 hover:-translate-y-1 sm:p-7 ${accent.ring}`}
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
      <span className={`relative mt-auto inline-flex items-center gap-1.5 pt-7 text-sm font-medium ${accent.btn}`}>
        {cta}
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
      </span>
    </button>
  )
}

function Detail({ c }) {
  const { icon: Icon, title, headline, intro, badges, examples, examplesTitle, moreWide, highlight, provides, guide, story, accent, cta, ctaLong, id } = c
  return (
    <div>
      <div className={`h-1 w-full bg-gradient-to-r ${accent.bar} to-transparent`} />
      <div className="p-6 sm:p-9">
        <span className={`flex h-12 w-12 items-center justify-center rounded-xl border ${accent.chip}`}>
          <Icon className={`h-5 w-5 ${accent.icon}`} strokeWidth={1.75} />
        </span>
        <p className={`mt-5 text-xs font-medium uppercase tracking-[0.16em] ${accent.icon}`}>{title}</p>
        <h3 id={`cat-${id}-title`} className="mt-2 pr-10 text-2xl font-semibold tracking-[-0.03em] text-white sm:text-3xl">{headline || title}</h3>
        <p className="mt-3 text-[15px] leading-relaxed text-soft sm:text-base">{intro}</p>
        {badges && (
          <div className="mt-5 flex flex-wrap gap-2">
            {badges.map((b) => (
              <span key={b} className={`rounded-full border px-3 py-1 text-xs font-medium text-white ${accent.chip}`}>{b}</span>
            ))}
          </div>
        )}

        {examples && (
          <>
            <p className="mt-8 text-xs font-medium uppercase tracking-[0.16em] text-muted">{examplesTitle}</p>
            <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {examples.map(([ExIcon, label], k) => (
                <li
                  key={label}
                  className={`flex flex-col gap-2.5 rounded-xl border p-3 text-[13px] font-medium leading-snug ${
                    k === examples.length - 1 ? `${moreWide ? 'col-span-2 ' : ''}border-dashed border-line-strong text-muted` : 'border-line bg-white/[0.03] text-white'
                  }`}
                >
                  <ExIcon className={`h-4 w-4 ${accent.icon}`} strokeWidth={1.75} />
                  {label}
                </li>
              ))}
            </ul>
          </>
        )}

        {highlight && (
          <div className={`mt-7 flex gap-4 rounded-2xl border p-5 ${accent.chip}`}>
            <highlight.icon className={`mt-0.5 h-5 w-5 shrink-0 ${accent.icon}`} strokeWidth={1.75} />
            <div>
              <p className="text-[15px] font-semibold text-white">{highlight.title}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-soft">{highlight.text}</p>
            </div>
          </div>
        )}

        <p className="mt-8 text-xs font-medium uppercase tracking-[0.16em] text-muted">{examples ? ({ jobs: 'Every career guide covers', courses: 'For every course, you get' }[id]) : id === 'loan' ? "What you'll learn" : badges ? "Inside, you'll find" : 'What ONEZYRA provides'}</p>
        <ul className="mt-4 space-y-3">
          {provides.map((p) => (
            <li key={Array.isArray(p) ? p[0] : p} className="flex gap-3 text-[15px] leading-snug text-soft">
              <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${accent.chip}`}>
                <Check className={`h-3 w-3 ${accent.icon}`} strokeWidth={3} />
              </span>
              {Array.isArray(p) ? (
                <span>
                  <strong className="font-semibold text-white">{p[0]}</strong> {p[1]}
                </span>
              ) : (
                p
              )}
            </li>
          ))}
        </ul>

        {guide && (
          <div className="mt-7 rounded-2xl border border-line bg-white/[0.03] p-5">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted">{guide.title}</p>
            <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {guide.items.map((g) => (
                <li key={g} className="flex gap-2.5 text-sm leading-snug text-soft">
                  <ShieldCheck className={`mt-0.5 h-4 w-4 shrink-0 ${accent.icon}`} strokeWidth={1.75} />
                  {g}
                </li>
              ))}
            </ul>
          </div>
        )}

        {story && (
          <blockquote className="mt-7 rounded-2xl border border-line bg-white/[0.03] px-5 py-4 text-[15px] leading-relaxed text-soft">
            <span className="mb-1 block text-xs font-medium uppercase tracking-[0.16em] text-muted">Why we do this</span>
            {story}
          </blockquote>
        )}


        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button href={telegramLink(PAYLOADS.getStarted)} external variant="violet" size="lg" className="w-full sm:w-auto">
            {ctaLong || `${cta} on Telegram`} <ArrowUpRight className="h-4 w-4" />
          </Button>
          <span className="text-center text-xs text-muted sm:text-left">Opens our official Telegram bot</span>
        </div>
      </div>
    </div>
  )
}

export default function Guides() {
  const [open, setOpen] = useState(null)
  const active = CATEGORIES.find((c) => c.id === open)
  return (
    <section id="services" aria-labelledby="services-title" className="relative py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          id="services-title"
          eyebrow="What we offer"
          title="Three ways ONEZYRA opens doors"
          description="Earning, learning and careers. Tap a category to see everything we provide."
        />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((c, i) => (
            <Reveal key={c.id} delay={i * 0.06} className="h-full">
              <Card c={c} onOpen={() => setOpen(c.id)} />
            </Reveal>
          ))}
        </div>
      </div>
      <Modal open={!!active} onClose={() => setOpen(null)} labelledBy={active ? `cat-${active.id}-title` : undefined}>
        {active && <Detail c={active} />}
      </Modal>
    </section>
  )
}
