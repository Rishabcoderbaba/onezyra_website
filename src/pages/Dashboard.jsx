import { useEffect, useRef, useState } from 'react'
import { Link, Navigate, useSearchParams } from 'react-router-dom'
import { Coins, Landmark, GraduationCap, BriefcaseBusiness, Lock, ArrowRight, LogOut, Infinity as InfinityIcon } from 'lucide-react'
import { useAuth } from '../lib/auth'
import { loadSupabase } from '../lib/supabase'
import { PRODUCTS, ALL_ACCESS, productName } from '../config/site'
import { BuyButton } from '../components/Pricing'

export const SECTION_ICONS = { earn: Coins, loan: Landmark, courses: GraduationCap, jobs: BriefcaseBusiness }
export const SECTION_ACCENT = {
  emerald: 'text-emerald-300 bg-emerald-400/10 border-emerald-400/25',
  sky: 'text-sky-300 bg-sky-400/10 border-sky-400/25',
  violet: 'text-violet-300 bg-violet-400/10 border-violet-400/25',
  orange: 'text-orange-300 bg-orange-400/10 border-orange-400/25',
}

export function Loading() {
  return (
    <div className="flex min-h-[60svh] items-center justify-center pt-24 text-sm text-muted">
      <span className="h-5 w-5 animate-spin rounded-full border-2 border-violet-400 border-t-transparent" aria-label="Loading" />
    </div>
  )
}

export default function Dashboard() {
  const { user, profile, loading, hasAccess, owned, buy, signOut } = useAuth()
  const [params, setParams] = useSearchParams()
  const [orders, setOrders] = useState([])
  const started = useRef(false)
  const pendingBuy = params.get('buy')

  useEffect(() => {
    if (!user) return
    loadSupabase().then((supabase) => supabase
      ?.from('orders')
      .select('id, product_id, amount_paise, paid_at')
      .eq('status', 'paid')
      .order('paid_at', { ascending: false })
      .then(({ data }) => setOrders(data || [])))
  }, [user, owned])

  // Came here from "Unlock" while logged out: continue to payment once.
  useEffect(() => {
    if (!user || !pendingBuy || started.current) return
    started.current = true
    setParams({}, { replace: true })
    buy(pendingBuy)
  }, [user, pendingBuy, buy, setParams])

  if (loading) return <Loading />
  if (!user) return <Navigate to={`/login?next=${encodeURIComponent('/dashboard')}`} replace />

  const first = (profile?.full_name || user.user_metadata?.full_name || '').split(' ')[0]
  const all = hasAccess('all')

  return (
    <section className="relative min-h-[100svh] pb-24 pt-28 sm:pt-32">
      <div aria-hidden="true" className="absolute left-1/2 top-[-16rem] h-[30rem] w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(124,58,237,0.22),transparent)]" />
      <div className="container-x relative">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm text-muted">My ONEZYRA</p>
            <h1 className="mt-1 text-3xl font-semibold tracking-[-0.035em] text-white sm:text-4xl">
              {first ? `Hi ${first} 👋` : 'Welcome 👋'}
            </h1>
            <p className="mt-2 text-[15px] text-muted">{user.email}</p>
          </div>
          <button type="button" onClick={signOut} className="inline-flex h-10 items-center gap-2 rounded-full border border-line-strong px-4 text-sm text-soft hover:border-white/25 hover:text-white">
            <LogOut className="h-4 w-4" /> Log out
          </button>
        </div>

        {all && (
          <p className="mt-8 inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-4 py-2 text-sm font-medium text-violet-100">
            <InfinityIcon className="h-4 w-4" /> You have All Access
          </p>
        )}

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {PRODUCTS.map((p) => {
            const Icon = SECTION_ICONS[p.id]
            const open = hasAccess(p.id)
            return (
              <div key={p.id} className={`relative flex flex-col rounded-2xl border bg-surface p-6 sm:p-7 ${open ? 'border-line-strong' : 'border-line'}`}>
                <div className="flex items-start justify-between">
                  <span className={`flex h-12 w-12 items-center justify-center rounded-xl border ${SECTION_ACCENT[p.accent]}`}>
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  {!open && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-line px-2.5 py-1 text-xs text-muted">
                      <Lock className="h-3 w-3" /> Locked
                    </span>
                  )}
                </div>
                <h2 className="mt-5 text-xl font-semibold tracking-[-0.02em] text-white">{p.name}</h2>
                <div className="mt-auto pt-6">
                  {open ? (
                    <Link to={`/dashboard/${p.id}`} className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-white text-sm font-medium text-ink hover:bg-violet-50">
                      Open section <ArrowRight className="h-4 w-4" />
                    </Link>
                  ) : (
                    <BuyButton productId={p.id} className="w-full">Unlock for ₹{p.price}</BuyButton>
                  )}
                </div>
              </div>
            )
          })}
        </div>

        {!all && (
          <div className="mt-4 flex flex-col items-start justify-between gap-4 rounded-2xl border border-violet-400/30 bg-violet-500/[0.06] p-6 sm:flex-row sm:items-center">
            <div>
              <p className="font-semibold text-white">Get all 4 sections for ₹{ALL_ACCESS.price}</p>
              <p className="mt-1 text-sm text-muted">Pay once and unlock everything.</p>
            </div>
            <BuyButton productId="all" variant="violet" className="w-full sm:w-auto">Get All Access</BuyButton>
          </div>
        )}

        {orders.length > 0 && (
          <div className="mt-14">
            <h2 className="text-sm font-medium uppercase tracking-[0.14em] text-muted">Your purchases</h2>
            <ul className="mt-4 divide-y divide-line rounded-2xl border border-line bg-surface">
              {orders.map((o) => (
                <li key={o.id} className="flex items-center justify-between gap-4 px-5 py-4 text-sm">
                  <span className="text-white">{productName(o.product_id)}</span>
                  <span className="text-muted">
                    ₹{(o.amount_paise / 100).toLocaleString('en-IN')} · {new Date(o.paid_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  )
}
