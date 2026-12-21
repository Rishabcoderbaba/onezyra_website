import { Link } from 'react-router-dom'
import { LogoMark } from '../components/ui/Logo'
import { backendReady } from '../lib/supabase'

export default function AuthLayout({ title, subtitle, children, footer }) {
  return (
    <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-5 pb-16 pt-28">
      <div aria-hidden="true" className="absolute left-1/2 top-[-14rem] h-[32rem] w-[50rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(124,58,237,0.28),transparent)]" />
      <div className="relative w-full max-w-md">
        <div className="rounded-3xl border border-line-strong bg-surface/90 p-7 shadow-[0_40px_120px_-40px_rgba(124,58,237,0.5)] backdrop-blur sm:p-9">
          <Link to="/" aria-label="ONEZYRA home">
            <LogoMark className="h-11 w-11" />
          </Link>
          <h1 className="mt-6 text-2xl font-semibold tracking-[-0.03em] text-white sm:text-3xl">{title}</h1>
          {subtitle && <p className="mt-2 text-[15px] text-muted">{subtitle}</p>}
          {backendReady ? (
            <div className="mt-8">{children}</div>
          ) : (
            <p className="mt-8 rounded-2xl border border-amber-300/20 bg-amber-300/[0.05] p-4 text-sm leading-relaxed text-amber-50/90">
              Accounts are being set up. Please check back soon.
            </p>
          )}
        </div>
        {footer && <p className="mt-6 text-center text-sm text-muted">{footer}</p>}
      </div>
    </section>
  )
}

export function FormError({ children }) {
  if (!children) return null
  return <p role="alert" className="rounded-xl border border-rose-400/25 bg-rose-400/[0.07] px-4 py-3 text-sm text-rose-100">{children}</p>
}

export function SubmitButton({ loading, children }) {
  return (
    <button
      type="submit"
      disabled={loading}
      className="inline-flex h-12 w-full items-center justify-center rounded-full bg-violet-600 text-[15px] font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_8px_30px_-10px_rgba(139,92,246,0.9)] transition-colors hover:bg-violet-500 disabled:opacity-60"
    >
      {loading ? 'Please wait…' : children}
    </button>
  )
}

/** Friendlier wording for Supabase auth errors. */
export function authMessage(error) {
  const m = error?.message || ''
  if (/invalid login/i.test(m)) return 'Wrong email or password.'
  if (/email not confirmed/i.test(m)) return 'Please confirm your email first. Check your inbox for the link.'
  if (/already registered/i.test(m)) return 'An account with this email already exists. Try logging in.'
  if (/password should be/i.test(m)) return 'Password must be at least 8 characters.'
  if (/rate limit|too many/i.test(m)) return 'Too many tries. Please wait a minute and try again.'
  return m || 'Something went wrong. Please try again.'
}
