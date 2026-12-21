import { Check, Infinity as InfinityIcon, Loader2, ShieldCheck, Coins, Landmark, GraduationCap, BriefcaseBusiness } from 'lucide-react'
import SectionHeading from './ui/SectionHeading'
import Reveal from './ui/Reveal'
import { PRODUCTS, ALL_ACCESS } from '../config/site'
import { useAuth } from '../lib/auth'

const ICONS = { earn: Coins, loan: Landmark, courses: GraduationCap, jobs: BriefcaseBusiness }
const ACCENT = {
  emerald: 'text-emerald-300 bg-emerald-400/10 border-emerald-400/25',
  sky: 'text-sky-300 bg-sky-400/10 border-sky-400/25',
  violet: 'text-violet-300 bg-violet-400/10 border-violet-400/25',
  orange: 'text-orange-300 bg-orange-400/10 border-orange-400/25',
}
const SAVE = PRODUCTS.reduce((s, p) => s + p.price, 0) - ALL_ACCESS.price

export function BuyButton({ productId, className = '', children, variant = 'ghost' }) {
  const { buy, busy, hasAccess } = useAuth()
  const owned = productId === 'all' ? hasAccess('all') : hasAccess(productId)
  const styles = {
    ghost: 'border border-line-strong bg-white/[0.03] text-white hover:border-white/25 hover:bg-white/[0.07]',
    violet: 'bg-violet-600 text-white hover:bg-violet-500 shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_8px_30px_-10px_rgba(139,92,246,0.9)]',
  }
  return (
    <button
      type="button"
      onClick={() => buy(productId)}
      disabled={!!busy}
      className={`inline-flex h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-medium transition-all duration-300 disabled:opacity-60 ${styles[variant]} ${className}`}
    >
      {busy === productId && <Loader2 className="h-4 w-4 animate-spin" />}
      {owned ? 'Open' : children}
    </button>
  )
}

export default function Pricing() {
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="relative py-24 sm:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-1/3 mx-auto h-96 max-w-3xl rounded-full bg-violet-700/10 blur-[120px]" />
      <div className="container-x relative">
        <SectionHeading
          id="pricing-title"
          eyebrow="Pricing"
          title="Simple pricing. Pay once."
          description="Unlock one section, or get everything for less. One-time payment, no subscription."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCTS.map((p, i) => {
            const Icon = ICONS[p.id]
            return (
              <Reveal key={p.id} delay={i * 0.05} className="h-full">
                <div className="flex h-full flex-col rounded-2xl border border-line bg-surface p-6">
                  <span className={`flex h-11 w-11 items-center justify-center rounded-xl border ${ACCENT[p.accent]}`}>
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <h3 className="mt-5 text-base font-semibold text-white">{p.name}</h3>
                  <p className="mt-4 flex items-baseline gap-1.5">
                    <span className="text-4xl font-semibold tracking-[-0.04em] text-white">₹{p.price}</span>
                    <span className="text-sm text-muted">one-time</span>
                  </p>
                  <BuyButton productId={p.id} className="mt-6 w-full">
                    Unlock for ₹{p.price}
                  </BuyButton>
                </div>
              </Reveal>
            )
          })}
        </div>

        <Reveal delay={0.15}>
          <div className="relative mt-4 overflow-hidden rounded-3xl border border-violet-400/35 bg-surface p-7 shadow-[0_30px_120px_-40px_rgba(124,58,237,0.7)] sm:p-10">
            <div aria-hidden="true" className="absolute -top-24 left-1/2 h-56 w-[36rem] -translate-x-1/2 rounded-full bg-violet-600/25 blur-3xl" />
            <div aria-hidden="true" className="hairline-top absolute inset-x-16 top-0 h-px" />
            <div className="relative grid items-center gap-8 md:grid-cols-[1.2fr_1fr]">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-violet-400/30 bg-violet-500/15">
                    <InfinityIcon className="h-5 w-5 text-violet-200" />
                  </span>
                  <h3 className="text-2xl font-semibold tracking-[-0.03em] text-white">{ALL_ACCESS.name}</h3>
                  <span className="rounded-full bg-violet-500 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-white">
                    Save ₹{SAVE}
                  </span>
                </div>
                <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                  {['All 4 sections unlocked', 'Full member area access', 'Private Telegram groups', 'One-time payment'].map((t) => (
                    <li key={t} className="flex items-center gap-2.5 text-[15px] text-soft">
                      <Check className="h-4 w-4 shrink-0 text-violet-300" strokeWidth={2.5} />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="md:text-right">
                <p className="flex items-baseline gap-2 md:justify-end">
                  <span className="text-lg text-muted line-through">₹{ALL_ACCESS.price + SAVE}</span>
                  <span className="text-5xl font-semibold tracking-[-0.04em] text-white">₹{ALL_ACCESS.price}</span>
                </p>
                <BuyButton productId="all" variant="violet" className="mt-5 h-12 w-full px-8 md:w-auto">
                  Get All Access
                </BuyButton>
              </div>
            </div>
          </div>
        </Reveal>

        <p className="mt-6 flex items-center justify-center gap-2 text-center text-sm text-muted">
          <ShieldCheck className="h-4 w-4 text-violet-300/80" />
          Secure payments by Razorpay · UPI, cards, net banking and wallets
        </p>
      </div>
    </section>
  )
}
