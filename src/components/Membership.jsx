import { useEffect, useState } from 'react'
import { CalendarClock, Check, CheckCircle2, Loader2, Sparkles } from 'lucide-react'
import SectionHeading from './ui/SectionHeading'
import { TELEGRAM_BOT_URL } from '../config/site'
import Reveal from './ui/Reveal'

const UPDATES = [
  { t: 'New loan apps', d: 'safe options, with what to check first' },
  { t: 'New jobs', d: 'what the work is, the pay and where to apply' },
  { t: 'New easy-to-earn money apps', d: 'with a step-by-step guide' },
  { t: 'New courses', d: 'with the full syllabus' },
]

const INTERESTS = [
  ['jobs', 'Unique Jobs'],
  ['earn', 'Easy to Earn'],
  ['loans', 'Loans'],
  ['courses', 'Courses'],
]

const PLANS = [
  ['membership', 'Monthly membership'],
  ['one_time', 'One-time access'],
  ['undecided', 'Not sure yet'],
]

const input =
  'w-full rounded-xl border border-line-strong bg-white/[0.03] px-4 py-3 text-[15px] text-white placeholder:text-muted/70 outline-none transition-colors focus:border-violet-400/60 focus:bg-white/[0.05]'

// Where the bot should open after the form: one section → that section,
// several or All → all four (one-time) or the membership.
const BOT_KEY = { jobs: 'jobs', earn: 'earn', loans: 'loan', courses: 'courses' }
function botStart(f) {
  if (f.interests.length === 1) return BOT_KEY[f.interests[0]]
  if (f.plan === 'one_time' && f.interests.length > 1) return 'all'
  return 'membership'
}
function botLink(f) {
  const u = new URL(TELEGRAM_BOT_URL)
  u.searchParams.set('start', botStart(f))
  return u.toString()
}

function Field({ label, optional, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-soft">
        {label} {optional && <span className="font-normal text-muted">(optional)</span>}
      </span>
      {children}
    </label>
  )
}

function LeadForm() {
  const [f, setF] = useState({ name: '', phone: '', telegram: '', city: '', message: '', plan: 'membership', interests: [], consent: false, website: '' })
  const [state, setState] = useState('idle') // idle | sending | done | error
  const [error, setError] = useState('')
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }))
  const toggle = (id) => setF((s) => ({ ...s, interests: s.interests.includes(id) ? s.interests.filter((x) => x !== id) : [...s.interests, id] }))
  const allOn = f.interests.length === INTERESTS.length
  const toggleAll = () => setF((s) => ({ ...s, interests: allOn ? [] : INTERESTS.map(([id]) => id) }))

  async function submit(e) {
    e.preventDefault()
    setError('')
    if (f.name.trim().length < 2) return setError('Please enter your name')
    if (!/^\+?\d{10,13}$/.test(f.phone.replace(/[\s-]/g, ''))) return setError('Please enter a valid WhatsApp number')
    if (!/^@?[A-Za-z0-9_]{4,32}$/.test(f.telegram.trim())) return setError('Please enter your Telegram username')
    if (f.city.trim().length < 2) return setError('Please enter your city')
    if (!f.consent) return setError('Please tick the consent box')
    setState('sending')
    try {
      const r = await fetch('/api/lead', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(f) })
      const data = await r.json().catch(() => ({}))
      if (!r.ok) throw new Error(data.error || 'Something went wrong. Please try again.')
      setState('done')
    } catch (err) {
      setError(err.message)
      setState('error')
    }
  }

  // After a successful submit, send the visitor on to the Telegram bot.
  useEffect(() => {
    if (state !== 'done') return
    const t = setTimeout(() => window.location.assign(botLink(f)), 2500)
    return () => clearTimeout(t)
  }, [state]) // eslint-disable-line react-hooks/exhaustive-deps

  if (state === 'done') {
    return (
      <div className="flex min-h-[420px] flex-col items-center justify-center rounded-3xl border border-emerald-400/30 bg-emerald-400/[0.06] p-8 text-center">
        <CheckCircle2 className="h-12 w-12 text-emerald-300" />
        <p className="mt-5 text-2xl font-semibold tracking-[-0.02em] text-white">Thank you, {f.name.split(' ')[0]}!</p>
        <p className="mt-2 max-w-sm text-soft">We got your details. Taking you to our Telegram bot to complete your access…</p>
        <a href={botLink(f)} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-[15px] font-semibold text-ink hover:opacity-90">Open Telegram bot</a>
      </div>
    )
  }

  return (
    <form onSubmit={submit} noValidate className="rounded-3xl border border-line-strong bg-surface p-6 sm:p-8">
      <p className="text-lg font-semibold tracking-[-0.02em] text-white">Join the membership list</p>
      <p className="mt-1 text-sm text-muted">Fill this in and we will contact you with the details.</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <Field label="Your name">
          <input className={input} value={f.name} onChange={set('name')} autoComplete="name" maxLength={80} required placeholder="e.g. Rahul Sharma" />
        </Field>
        <Field label="WhatsApp number">
          <input className={input} value={f.phone} onChange={set('phone')} autoComplete="tel" inputMode="tel" maxLength={16} required placeholder="10-digit number" />
        </Field>
        <Field label="Telegram username">
          <input className={input} value={f.telegram} onChange={set('telegram')} maxLength={33} required placeholder="@username" />
        </Field>
        <Field label="City">
          <input className={input} value={f.city} onChange={set('city')} autoComplete="address-level2" maxLength={60} required placeholder="e.g. Lucknow" />
        </Field>
      </div>

      <fieldset className="mt-5">
        <legend className="mb-2 text-sm font-medium text-soft">What are you interested in?</legend>
        <div className="flex flex-wrap gap-2">
          <button type="button" aria-pressed={allOn} onClick={toggleAll} className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm transition-colors ${allOn ? 'border-violet-400/60 bg-violet-500/20 text-white' : 'border-line-strong text-soft hover:text-white'}`}>
            {allOn && <Check className="h-3.5 w-3.5" />}
            All
          </button>
          {INTERESTS.map(([id, label]) => {
            const on = f.interests.includes(id)
            return (
              <button key={id} type="button" aria-pressed={on} onClick={() => toggle(id)} className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm transition-colors ${on ? 'border-violet-400/60 bg-violet-500/20 text-white' : 'border-line-strong text-soft hover:text-white'}`}>
                {on && <Check className="h-3.5 w-3.5" />}
                {label}
              </button>
            )
          })}
        </div>
      </fieldset>

      <fieldset className="mt-5">
        <legend className="mb-2 text-sm font-medium text-soft">Which plan?</legend>
        <div className="grid gap-2 sm:grid-cols-3">
          {PLANS.map(([id, label]) => (
            <label key={id} className={`flex cursor-pointer items-center gap-2 rounded-xl border px-3.5 py-2.5 text-sm transition-colors ${f.plan === id ? 'border-violet-400/60 bg-violet-500/15 text-white' : 'border-line-strong text-soft'}`}>
              <input type="radio" name="plan" value={id} checked={f.plan === id} onChange={set('plan')} className="accent-violet-400" />
              {label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-5">
        <Field label="Anything you want to ask?" optional>
          <textarea className={`${input} min-h-[84px] resize-y`} value={f.message} onChange={set('message')} maxLength={500} />
        </Field>
      </div>

      {/* Hidden from people; bots fill it in. */}
      <input type="text" name="website" value={f.website} onChange={set('website')} tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />

      <label className="mt-5 flex items-start gap-3 text-sm text-soft">
        <input type="checkbox" checked={f.consent} onChange={set('consent')} className="mt-0.5 h-4 w-4 accent-violet-400" />
        <span>I agree that ONEZYRA may contact me on WhatsApp or Telegram about the membership. See our <a href="/privacy" className="text-white underline">Privacy Policy</a>.</span>
      </label>

      {error && <p role="alert" className="mt-4 rounded-xl border border-rose-400/30 bg-rose-500/10 px-4 py-2.5 text-sm text-rose-200">{error}</p>}

      <button type="submit" disabled={state === 'sending'} className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-[15px] font-semibold text-ink transition-opacity hover:opacity-90 disabled:opacity-60">
        {state === 'sending' ? <><Loader2 className="h-4 w-4 animate-spin" /> Sending…</> : 'Send my details'}
      </button>
    </form>
  )
}

export default function Membership() {
  return (
    <section id="membership" aria-labelledby="membership-title" className="relative py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          id="membership-title"
          eyebrow="Membership"
          title="New every week, straight to you"
          description="Every week you get new loan apps, new jobs, new easy-to-earn money apps and new courses, right on Telegram."
        />

        <div className="mt-14 grid items-start gap-8 lg:grid-cols-[1fr_1.15fr]">
          <Reveal>
            <div className="space-y-5">
              <div className="rounded-3xl border border-violet-400/30 bg-gradient-to-b from-violet-500/[0.12] to-transparent p-6 sm:p-7">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-semibold uppercase tracking-[0.14em] text-violet-300">Monthly membership</p>
                  <span className="inline-flex items-center gap-1 rounded-full bg-violet-400 px-2.5 py-0.5 text-xs font-semibold text-[#1e1240]"><Sparkles className="h-3 w-3" /> Launch offer</span>
                </div>
                <p className="mt-4 flex items-baseline gap-3">
                  <span className="text-5xl font-semibold tracking-[-0.04em] text-white">⭐ 899</span>
                  <span className="text-lg text-muted line-through">999</span>
                  <span className="text-muted">Stars / month</span>
                </p>
                <p className="mt-2 text-sm text-muted">Launch offer, open to everyone. The regular price is 999 Stars a month. You pay with Telegram Stars.</p>
                <div className="mt-6 flex items-center gap-2 text-sm font-medium text-white"><CalendarClock className="h-4 w-4 text-violet-300" /> Every week you get:</div>
                <ul className="mt-3 space-y-2.5">
                  {UPDATES.map((u) => (
                    <li key={u.t} className="flex gap-2.5 text-[15px] leading-snug">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-violet-300" />
                      <span><span className="font-semibold text-white">{u.t}</span> <span className="text-soft">· {u.d}</span></span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl border border-line bg-surface p-6">
                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-muted">Want to try first?</p>
                <p className="mt-2 text-lg font-semibold tracking-[-0.02em] text-white">One-time access</p>
                <p className="mt-1 text-[15px] text-soft">Pay once on Telegram and unlock a section. Join the membership later if you like it.</p>
              </div>
              <p className="px-1 text-xs leading-relaxed text-muted">Updates are guides and information. Earnings, jobs and loan approvals are never guaranteed.</p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <LeadForm />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
