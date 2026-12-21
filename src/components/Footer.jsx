import { Send, ArrowUpRight } from 'lucide-react'
import Logo from './ui/Logo'
import { TELEGRAM_SUPPORT_URL, PAYLOADS } from '../config/site'
import { telegramLink } from '../lib/telegram'

const LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/#services' },
  { label: 'Pricing', href: '/#pricing' },
  { label: 'About', href: '/#about' },
  { label: 'FAQ', href: '/#faq' },
]
const LEGAL = [
  { label: 'Contact us', href: '/contact' },
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms & Conditions', href: '/terms' },
  { label: 'Refund Policy', href: '/refund' },
]

export default function Footer() {
  const supportHref = TELEGRAM_SUPPORT_URL === telegramLink() ? telegramLink(PAYLOADS.support) : TELEGRAM_SUPPORT_URL
  return (
    <footer className="relative overflow-hidden border-t border-line">
      <div aria-hidden="true" className="hairline-top absolute inset-x-0 top-0 h-px opacity-60" />
      <div className="container-x py-14">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-xs">
            <Logo />
            <p className="mt-4 text-sm leading-relaxed text-muted">ONEZYRA (One Zyra) · One Platform. Endless Opportunities.</p>
          </div>

          <nav aria-label="Footer" className="flex flex-col gap-10 sm:flex-row sm:gap-16">
            <ul className="grid grid-cols-2 gap-x-10 gap-y-3 sm:grid-cols-1">
              {LEGAL.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-sm text-soft transition-colors hover:text-white">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <ul className="order-first grid grid-cols-2 gap-x-10 gap-y-3 sm:grid-cols-1">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-sm text-soft transition-colors hover:text-white">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <div>
              <a
                href={supportHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 rounded-xl border border-line-strong bg-white/[0.02] px-4 py-3 transition-colors hover:border-violet-400/40 hover:bg-white/[0.04]"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-500/15">
                  <Send className="h-4 w-4 text-violet-200" />
                </span>
                <span className="text-sm font-medium text-white">Telegram Support</span>
                <ArrowUpRight className="h-4 w-4 text-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
              </a>
            </div>
          </nav>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 ONEZYRA. All rights reserved. ONEZYRA is a service provider and opportunity discovery platform, not a direct lender or recruitment company. Earnings and loan approvals are never guaranteed.</p>
          <a href="#main" className="transition-colors hover:text-white">Back to top ↑</a>
        </div>
      </div>

      <div aria-hidden="true" className="pointer-events-none select-none overflow-hidden">
        <p className="container-x -mb-[0.18em] text-center text-[19vw] font-semibold leading-none tracking-[-0.06em] text-transparent md:text-[13rem]"
           style={{ WebkitTextStroke: '1px rgba(255,255,255,0.06)', background: 'linear-gradient(180deg, rgba(139,92,246,0.10), transparent 80%)', WebkitBackgroundClip: 'text', backgroundClip: 'text' }}>
          ONEZYRA
        </p>
      </div>
      <p className="relative border-t border-line py-5 text-center text-xs text-muted">
        Developed by <span className="font-medium text-soft">Rishab Shukla</span>
      </p>
    </footer>
  )
}
