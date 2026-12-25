import { useEffect, useMemo, useState } from 'react'
import { Download, Loader2, LogOut, RefreshCw, Search, Trash2, Lock } from 'lucide-react'

const KEY = 'onezyra_admin'
const STATUS = {
  new: ['New', 'bg-sky-400/15 text-sky-200 border-sky-400/30'],
  contacted: ['Contacted', 'bg-amber-400/15 text-amber-200 border-amber-400/30'],
  joined: ['Joined', 'bg-emerald-400/15 text-emerald-200 border-emerald-400/30'],
  not_interested: ['Not interested', 'bg-white/5 text-muted border-line-strong'],
}
const PLAN = { membership: 'Membership', one_time: 'One-time', undecided: 'Not sure' }
const INTEREST = { jobs: 'Jobs', earn: 'Earn', loans: 'Loans', courses: 'Courses' }

const fmt = (iso) => new Date(iso).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' })
const getPw = () => { try { return sessionStorage.getItem(KEY) || '' } catch { return '' } }
const setPw = (v) => { try { v ? sessionStorage.setItem(KEY, v) : sessionStorage.removeItem(KEY) } catch { /* ignore */ } }

async function api(pw, method = 'GET', body, query = '') {
  const r = await fetch(`/api/admin${query}`, {
    method,
    cache: 'no-store',
    headers: { authorization: `Bearer ${pw}`, ...(body ? { 'content-type': 'application/json' } : {}) },
    body: body ? JSON.stringify(body) : undefined,
  })
  const data = await r.json().catch(() => ({}))
  if (!r.ok) throw Object.assign(new Error(data.error || 'Request failed'), { status: r.status })
  return data
}

function csv(leads) {
  const cols = ['createdAt', 'name', 'phone', 'telegram', 'city', 'plan', 'interests', 'status', 'message', 'note']
  const esc = (v) => `"${String(Array.isArray(v) ? v.join(' ') : v ?? '').replace(/"/g, '""')}"`
  const text = [cols.join(','), ...leads.map((l) => cols.map((c) => esc(l[c])).join(','))].join('\n')
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob(['\ufeff' + text], { type: 'text/csv' }))
  a.download = `onezyra-leads-${new Date().toISOString().slice(0, 10)}.csv`
  a.click()
}

function Login({ onLogin }) {
  const [pw, setPwInput] = useState('')
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  async function submit(e) {
    e.preventDefault()
    setBusy(true)
    setErr('')
    try {
      const data = await api(pw)
      setPw(pw)
      onLogin(pw, data.leads)
    } catch (e2) {
      setErr(e2.message)
    } finally {
      setBusy(false)
    }
  }
  return (
    <form onSubmit={submit} className="mx-auto mt-10 max-w-sm rounded-3xl border border-line-strong bg-surface p-7">
      <Lock className="h-6 w-6 text-violet-300" />
      <h1 className="mt-4 text-2xl font-semibold tracking-[-0.03em] text-white">Admin login</h1>
      <p className="mt-1 text-sm text-muted">Only for the ONEZYRA team.</p>
      <input type="password" autoComplete="current-password" value={pw} onChange={(e) => setPwInput(e.target.value)} placeholder="Admin password" className="mt-6 w-full rounded-xl border border-line-strong bg-white/[0.03] px-4 py-3 text-white outline-none focus:border-violet-400/60" />
      {err && <p role="alert" className="mt-3 text-sm text-rose-300">{err}</p>}
      <button disabled={busy || !pw} className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-ink disabled:opacity-50">
        {busy && <Loader2 className="h-4 w-4 animate-spin" />} Log in
      </button>
    </form>
  )
}

function Stat({ label, value }) {
  return (
    <div className="rounded-2xl border border-line bg-surface px-5 py-4">
      <p className="text-xs uppercase tracking-[0.14em] text-muted">{label}</p>
      <p className="mt-1 text-3xl font-semibold tracking-[-0.03em] text-white">{value}</p>
    </div>
  )
}

export default function Admin() {
  const [pw, setPwState] = useState('')
  const [leads, setLeads] = useState(null)
  const [loading, setLoading] = useState(false)
  const [err, setErr] = useState('')
  const [q, setQ] = useState('')
  const [filter, setFilter] = useState('all')

  async function load(p = pw) {
    setLoading(true)
    setErr('')
    try {
      setLeads((await api(p)).leads)
    } catch (e) {
      if (e.status === 401) logout()
      setErr(e.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const saved = getPw()
    if (saved) { setPwState(saved); load(saved) }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  function logout() { setPw(''); setPwState(''); setLeads(null) }

  async function update(l, patch) {
    const prev = leads
    setLeads((ls) => ls.map((x) => (x.path === l.path ? { ...x, ...patch } : x)))
    try { await api(pw, 'PATCH', { path: l.path, ...patch }) } catch (e) { setLeads(prev); setErr(e.message) }
  }

  async function remove(l) {
    if (!window.confirm(`Delete ${l.name}'s details permanently? This cannot be undone.`)) return
    try { await api(pw, 'DELETE', null, `?path=${encodeURIComponent(l.path)}`); setLeads((ls) => ls.filter((x) => x.path !== l.path)) } catch (e) { setErr(e.message) }
  }

  const shown = useMemo(() => {
    if (!leads) return []
    const s = q.trim().toLowerCase()
    return leads.filter((l) => (filter === 'all' || l.status === filter) && (!s || [l.name, l.phone, l.telegram, l.city, l.message].join(' ').toLowerCase().includes(s)))
  }, [leads, q, filter])

  const count = (st) => (leads || []).filter((l) => l.status === st).length
  const today = (leads || []).filter((l) => new Date(l.createdAt).toDateString() === new Date().toDateString()).length

  return (
    <section className="pb-24 pt-24 sm:pt-28">
      <div className="container-x">
        {!leads ? (
          loading ? <div className="mt-24 flex justify-center"><Loader2 className="h-6 w-6 animate-spin text-muted" /></div> : <Login onLogin={(p, ls) => { setPwState(p); setLeads(ls) }} />
        ) : (
          <>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h1 className="text-3xl font-semibold tracking-[-0.035em] text-white">Membership leads</h1>
              <div className="flex gap-2">
                <button onClick={() => load()} className="inline-flex items-center gap-2 rounded-full border border-line-strong px-4 py-2 text-sm text-soft hover:text-white"><RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} /> Refresh</button>
                <button onClick={() => csv(shown)} className="inline-flex items-center gap-2 rounded-full border border-line-strong px-4 py-2 text-sm text-soft hover:text-white"><Download className="h-4 w-4" /> CSV</button>
                <button onClick={logout} className="inline-flex items-center gap-2 rounded-full border border-line-strong px-4 py-2 text-sm text-soft hover:text-white"><LogOut className="h-4 w-4" /> Log out</button>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <Stat label="Total" value={leads.length} />
              <Stat label="Today" value={today} />
              <Stat label="New" value={count('new')} />
              <Stat label="Joined" value={count('joined')} />
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              <label className="relative min-w-[220px] flex-1">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name, number, city…" className="w-full rounded-full border border-line-strong bg-white/[0.03] py-2.5 pl-10 pr-4 text-sm text-white outline-none focus:border-violet-400/60" />
              </label>
              {['all', ...Object.keys(STATUS)].map((s) => (
                <button key={s} onClick={() => setFilter(s)} className={`rounded-full border px-4 py-2 text-sm ${filter === s ? 'border-violet-400/60 bg-violet-500/20 text-white' : 'border-line-strong text-soft'}`}>
                  {s === 'all' ? 'All' : STATUS[s][0]}
                </button>
              ))}
            </div>

            {err && <p role="alert" className="mt-4 text-sm text-rose-300">{err}</p>}

            {shown.length === 0 ? (
              <p className="mt-16 text-center text-muted">{leads.length ? 'No leads match.' : 'No form submissions yet.'}</p>
            ) : (
              <ul className="mt-6 space-y-3">
                {shown.map((l) => (
                  <li key={l.path} className="rounded-2xl border border-line bg-surface p-5">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <p className="text-lg font-semibold text-white">{l.name}</p>
                        <p className="mt-0.5 text-sm text-muted">{fmt(l.createdAt)}{l.city && ` · ${l.city}`}</p>
                      </div>
                      <select value={l.status} onChange={(e) => update(l, { status: e.target.value })} className={`rounded-full border px-3 py-1.5 text-sm outline-none ${STATUS[l.status]?.[1]}`}>
                        {Object.entries(STATUS).map(([k, [label]]) => <option key={k} value={k} className="bg-[#0b0b12] text-white">{label}</option>)}
                      </select>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2 text-sm">
                      <a href={`https://wa.me/${l.phone.replace(/\D/g, '').replace(/^(\d{10})$/, '91$1')}`} target="_blank" rel="noopener noreferrer" className="rounded-full bg-emerald-500/15 px-3 py-1 text-emerald-200 hover:bg-emerald-500/25">WhatsApp {l.phone}</a>
                      {l.telegram && <a href={`https://t.me/${l.telegram}`} target="_blank" rel="noopener noreferrer" className="rounded-full bg-sky-500/15 px-3 py-1 text-sky-200 hover:bg-sky-500/25">@{l.telegram}</a>}
                      <span className="rounded-full bg-violet-500/15 px-3 py-1 text-violet-200">{PLAN[l.plan] || l.plan}</span>
                      {(l.interests || []).map((i) => <span key={i} className="rounded-full border border-line-strong px-3 py-1 text-soft">{INTEREST[i] || i}</span>)}
                    </div>
                    {l.message && <p className="mt-3 rounded-xl bg-white/[0.03] px-4 py-2.5 text-[15px] text-soft">“{l.message}”</p>}
                    <div className="mt-3 flex items-center gap-2">
                      <input defaultValue={l.note} onBlur={(e) => e.target.value !== (l.note || '') && update(l, { note: e.target.value })} placeholder="Add a private note…" maxLength={500} className="flex-1 rounded-xl border border-line bg-transparent px-3 py-2 text-sm text-white outline-none focus:border-violet-400/60" />
                      <button onClick={() => remove(l)} aria-label={`Delete ${l.name}`} className="rounded-xl border border-line p-2 text-muted hover:border-rose-400/40 hover:text-rose-300"><Trash2 className="h-4 w-4" /></button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </div>
    </section>
  )
}
