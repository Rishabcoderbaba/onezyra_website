import { useState } from 'react'
import { ArrowRight, Check, X } from 'lucide-react'
import SectionHeading from './ui/SectionHeading'
import Reveal from './ui/Reveal'
import { TELEGRAM_BOT_URL } from '../config/site'

// "What's inside" previews: a sample of what each category gives you.
const TABS = [
  {
    id: 'earn',
    label: 'Easy to Earn',
    accent: { text: 'text-emerald-300', chip: 'bg-emerald-400/10 border-emerald-400/30', solid: 'bg-emerald-400 text-[#062a1d]', tag: 'bg-emerald-300 text-[#062a1d]' },
    title: '35+ apps, each with a step-by-step guide.',
    intro: 'Four kinds of apps. One real example of each:',
    cards: [
      { kicker: 'Type 1', title: 'Survey & review apps', tag: 'Google Opinion Rewards', rows: [['Work', 'answer short surveys'], ['Payment', 'Google Play credit (Android)']] },
      { kicker: 'Type 2', title: 'Reselling', tag: 'Meesho', rows: [['Work', 'share products on WhatsApp, add your margin'], ['Investment', 'none, no stock to keep']] },
      { kicker: 'Type 3', title: 'Simple app tasks', tag: 'Roz Dhan', rows: [['Work', 'read news, do small tasks'], ['Payment', 'withdraw to Paytm or UPI']] },
      { kicker: 'Type 4', title: 'Cashback & referral', tag: 'CashKaro · EarnKaro', rows: [['Work', 'cashback on shopping, commission on shared deals'], ['Payment', 'bank transfer or gift card']] },
    ],
    extras: [
      { title: 'Every app guide includes', good: true, items: ['Download and sign-up steps', 'What to do, with screenshots', 'How to withdraw, and the minimum'] },
      { title: '3 rules for safe earning', good: false, items: ['Asked for a joining fee? Walk away', 'Never share your OTP or UPI PIN', 'No "invest and double it" apps'] },
    ],
    cta: 'Unlock the full 35+ app list',
    note: 'Earnings depend on each app and your effort. No guaranteed income.',
  },
  {
    id: 'loans',
    label: 'Loans',
    accent: { text: 'text-sky-300', chip: 'bg-sky-400/10 border-sky-400/30', solid: 'bg-sky-400 text-[#04283a]', tag: 'bg-sky-300 text-[#04283a]' },
    title: 'The full picture, before you borrow.',
    intro: 'A clear card for every loan option, plus a free Safe Loan Guide.',
    cards: [
      { kicker: 'Every loan card shows', title: 'All the details', rows: [['Loan type', 'personal, gold, student, business, salary advance'], ['Amount & tenure', 'how much, for how long'], ['Real cost', 'interest, processing fee and APR'], ['Apply', "the lender's official link"]] },
      { kicker: 'One form, many lenders', title: 'No separate form in every app', list: ['One simple form on our partner link', 'With your consent, details reach lenders', 'Matching lenders call with offers', 'Free to say no to any offer'] },
    ],
    extras: [
      { title: 'Free Safe Loan Guide: 6 checks', good: true, wide: true, items: ['Is the lender a bank or RBI-registered NBFC?', 'Read the Key Fact Statement: all fees and APR', 'Never pay an "advance fee" for a loan', 'Money only into your own account', "Don't give apps access to contacts or photos", 'Complain to the lender, then the RBI portal'] },
    ],
    cta: 'See loan options and the guide',
    note: 'ONEZYRA is not a lender. Only the lender decides and approves a loan. No guarantee.',
  },
  {
    id: 'courses',
    label: 'Courses',
    accent: { text: 'text-violet-300', chip: 'bg-violet-400/10 border-violet-400/30', solid: 'bg-violet-400 text-[#1e1240]', tag: 'bg-violet-300 text-[#1e1240]' },
    title: 'Every course, with a step-by-step syllabus.',
    intro: 'Each course lists its syllabus, duration, format and who it is for. Two samples:',
    cards: [
      { kicker: 'Sample course', title: 'Meta Ads for Business', sub: 'For shop and online business owners', steps: ['Business account and page setup', 'Choosing the right audience', 'Ad photo, video and text', 'Budget, and starting small', 'Tracking leads and sales', 'Reading results, improving ads'] },
      { kicker: 'Sample course', title: 'AI for Everyday', sub: 'For students, professionals and homemakers', steps: ['What AI chat tools are', 'Writing a good prompt', 'Emails, resumes and messages', 'AI for study and notes', 'Making photos and posters', 'Spotting AI mistakes, safe use'] },
    ],
    more: ['Kundli Reading', 'Business under ₹10,000', 'Amazon & Flipkart', 'Insta Growth', 'Website with AI', 'Building AI Agents', 'Interview & Salary'],
    cta: 'See all 25+ courses',
    note: 'Sample syllabus. Exact details for each course are on Telegram.',
  },
  {
    id: 'jobs',
    label: 'Unique Jobs',
    accent: { text: 'text-orange-300', chip: 'bg-orange-400/10 border-orange-400/30', solid: 'bg-orange-400 text-[#3a1a04]', tag: 'border border-orange-400/50 text-orange-200' },
    title: 'Every job, explained on one card.',
    intro: '100+ profiles, each with the same four details. Four samples:',
    cards: [
      { title: 'Hindi voice actor for AI', badge: 'Remote', rows: [['Work', 'record Hindi lines for AI apps'], ['Who', 'clear voice, good mic, quiet room'], ['Pay', 'per project or per hour'], ['Apply', "the platform's official link"]] },
      { title: 'Mystery shopper', badge: 'In your city', rows: [['Work', 'visit shops as a customer, write a report'], ['Who', '18+, smartphone, an eye for detail'], ['Pay', 'a fee per visit, purchases often refunded'], ['Apply', "the agency's official site"]] },
      { title: 'Podcast editor', badge: 'Remote', rows: [['Work', 'clean audio, cut mistakes, add music'], ['Who', 'laptop, headphones, basic editing'], ['Pay', 'per episode'], ['Apply', 'freelance platforms and creators']] },
      { title: 'Local guide for foreigners', badge: 'On-site', rows: [['Work', 'show tourists around your city'], ['Who', 'good English, know your city'], ['Pay', 'a fee per tour, plus tips'], ['Apply', 'list yourself on tour platforms']] },
    ],
    more: ['Yacht steward', 'Professional clipper', 'Stage manager', 'Farm manager', 'Golf bag carrier', '+ 90 more'],
    cta: 'Unlock all 100+ profiles',
    note: 'ONEZYRA is not a recruitment agency. You apply directly with the employer or platform.',
  },
]

function Card({ c, a }) {
  return (
    <div className="rounded-2xl border border-line bg-surface p-5 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          {c.kicker && <p className={`text-[11px] font-semibold uppercase tracking-[0.14em] ${a.text}`}>{c.kicker}</p>}
          <p className="mt-1 text-lg font-semibold tracking-[-0.02em] text-white">{c.title}</p>
          {c.sub && <p className="mt-1 text-sm text-muted">{c.sub}</p>}
        </div>
        {c.badge && <span className={`shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-medium ${a.chip} ${a.text}`}>{c.badge}</span>}
      </div>
      {c.tag && <span className={`mt-3 inline-block rounded-lg px-2.5 py-1 text-sm font-semibold ${a.tag}`}>App: {c.tag}</span>}
      {c.rows && (
        <dl className="mt-4 space-y-2 text-[15px] leading-snug">
          {c.rows.map(([k, v]) => (
            <div key={k}>
              <dt className="inline font-semibold text-white">{k}: </dt>
              <dd className="inline text-soft">{v}</dd>
            </div>
          ))}
        </dl>
      )}
      {c.list && (
        <ul className="mt-4 space-y-2 text-[15px] leading-snug text-soft">
          {c.list.map((t) => (
            <li key={t} className="flex gap-2"><Check className={`mt-0.5 h-4 w-4 shrink-0 ${a.text}`} />{t}</li>
          ))}
        </ul>
      )}
      {c.steps && (
        <ol className="mt-4 space-y-2 text-[15px] leading-snug text-soft">
          {c.steps.map((t, i) => (
            <li key={t} className="flex gap-2"><span className={`w-4 shrink-0 font-semibold ${a.text}`}>{i + 1}</span>{t}</li>
          ))}
        </ol>
      )}
    </div>
  )
}

export default function Inside() {
  const [active, setActive] = useState('earn')
  const t = TABS.find((x) => x.id === active)
  const a = t.accent
  return (
    <section id="inside" aria-labelledby="inside-title" className="relative py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          id="inside-title"
          eyebrow="Sample"
          title="What's inside each section"
          description="A preview of what you get after you unlock a section."
        />

        <Reveal delay={0.1}>
          <div role="tablist" aria-label="Sections" className="mx-auto mt-10 flex max-w-2xl flex-wrap justify-center gap-2">
            {TABS.map((x) => {
              const on = x.id === active
              return (
                <button
                  key={x.id}
                  type="button"
                  role="tab"
                  id={`tab-${x.id}`}
                  aria-selected={on}
                  aria-controls={`panel-${x.id}`}
                  onClick={() => setActive(x.id)}
                  className={`min-h-11 rounded-full border px-5 text-sm font-medium transition-colors ${on ? `${x.accent.solid} border-transparent` : 'border-line-strong bg-white/[0.03] text-soft hover:text-white'}`}
                >
                  {x.label}
                </button>
              )
            })}
          </div>
        </Reveal>

        <div
          role="tabpanel"
          id={`panel-${t.id}`}
          aria-labelledby={`tab-${t.id}`}
          className="mx-auto mt-8 max-w-5xl rounded-[2rem] border border-line-strong bg-[#101013] p-5 sm:p-9"
        >
          <p className={`text-xs font-semibold uppercase tracking-[0.16em] ${a.text}`}>{t.label}</p>
          <h3 className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-white sm:text-3xl">{t.title}</h3>
          <p className="mt-2 text-[15px] text-muted sm:text-base">{t.intro}</p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {t.cards.map((c) => <Card key={c.title} c={c} a={a} />)}
          </div>

          {t.extras && (
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {t.extras.map((e) => (
                <div key={e.title} className={`rounded-2xl border p-5 sm:p-6 ${e.wide ? 'sm:col-span-2' : ''} ${e.good ? a.chip : 'border-line bg-surface'}`}>
                  <p className="text-base font-semibold text-white">{e.title}</p>
                  <ul className={`mt-3 grid gap-2 text-[15px] leading-snug text-soft ${e.wide ? 'sm:grid-cols-2' : ''}`}>
                    {e.items.map((it) => (
                      <li key={it} className="flex gap-2">
                        {e.good ? <Check className={`mt-0.5 h-4 w-4 shrink-0 ${a.text}`} /> : <X className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" />}
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {t.more && (
            <ul className="mt-5 flex flex-wrap gap-2">
              {t.more.map((m) => (
                <li key={m} className="rounded-full border border-line bg-surface px-3 py-1.5 text-sm text-soft">{m}</li>
              ))}
            </ul>
          )}

          <a
            href={TELEGRAM_BOT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`mt-7 flex min-h-14 items-center justify-between gap-4 rounded-2xl px-6 py-4 text-base font-semibold ${a.solid}`}
          >
            {t.cta}
            <span className="flex items-center gap-1.5 text-sm">Telegram <ArrowRight className="h-4 w-4" /></span>
          </a>
          <p className="mt-3 text-xs leading-relaxed text-muted">{t.note}</p>
        </div>
      </div>
    </section>
  )
}
