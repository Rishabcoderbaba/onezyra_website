import { useEffect, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, FileText, Lock, Send, Lightbulb } from 'lucide-react'
import { useAuth } from '../lib/auth'
import { loadSupabase } from '../lib/supabase'
import { PRODUCTS, PAYLOADS } from '../config/site'
import { telegramLink } from '../lib/telegram'
import { BuyButton } from '../components/Pricing'
import { Loading, SECTION_ICONS, SECTION_ACCENT } from './Dashboard'

export default function SectionPage() {
  const { section } = useParams()
  const product = PRODUCTS.find((p) => p.id === section)
  const { user, loading, hasAccess, notify } = useAuth()
  const open = product && hasAccess(product.id)
  const [items, setItems] = useState(null)
  const [tg, setTg] = useState(null)

  useEffect(() => {
    if (!open) return
    let alive = true
    loadSupabase().then((supabase) => supabase && Promise.all([
      supabase.from('content').select('id, kind, title, description, url, file_path').eq('section_id', section).order('sort').order('id'),
      supabase.rpc('section_telegram_link', { section }),
    ]).then(([c, t]) => {
      if (!alive) return
      setItems(c.data || [])
      setTg(t.data || null)
    }))
    return () => {
      alive = false
    }
  }, [open, section])

  async function openFile(path) {
    const supabase = await loadSupabase()
    const { data, error } = await supabase.storage.from('content').createSignedUrl(path, 60 * 10)
    if (error || !data?.signedUrl) return notify('Could not open this file. Please try again.', 'error')
    window.open(data.signedUrl, '_blank', 'noopener')
  }

  if (!product) return <Navigate to="/dashboard" replace />
  if (loading) return <Loading />
  if (!user) return <Navigate to={`/login?next=${encodeURIComponent(`/dashboard/${section}`)}`} replace />

  const Icon = SECTION_ICONS[product.id]
  const accent = SECTION_ACCENT[product.accent]

  return (
    <section className="relative min-h-[100svh] pb-24 pt-28 sm:pt-32">
      <div className="container-x relative max-w-3xl">
        <Link to="/dashboard" className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-white">
          <ArrowLeft className="h-4 w-4" /> My ONEZYRA
        </Link>
        <div className="mt-6 flex items-center gap-4">
          <span className={`flex h-12 w-12 items-center justify-center rounded-xl border ${accent}`}>
            <Icon className="h-5 w-5" strokeWidth={1.75} />
          </span>
          <h1 className="text-3xl font-semibold tracking-[-0.035em] text-white sm:text-4xl">{product.name}</h1>
        </div>

        {!open ? (
          <div className="mt-10 rounded-3xl border border-line bg-surface p-8 text-center">
            <Lock className="mx-auto h-6 w-6 text-muted" />
            <p className="mt-4 text-lg font-semibold text-white">This section is locked</p>
            <p className="mt-1 text-sm text-muted">Unlock it once and open it any time from your account.</p>
            <BuyButton productId={product.id} variant="violet" className="mt-6">Unlock for ₹{product.price}</BuyButton>
          </div>
        ) : (
          <>
            {tg && (
              <a href={tg} target="_blank" rel="noopener noreferrer" className="mt-8 flex items-center gap-4 rounded-2xl border border-sky-400/25 bg-sky-400/[0.06] p-5 transition-colors hover:border-sky-400/45">
                <Send className="h-5 w-5 shrink-0 text-sky-300" />
                <span className="flex-1">
                  <span className="block font-semibold text-white">Join the private Telegram group</span>
                  <span className="block text-sm text-muted">Updates and support for {product.name}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-muted" />
              </a>
            )}

            {items === null ? (
              <Loading />
            ) : items.length === 0 ? (
              <div className="mt-8 rounded-2xl border border-line bg-surface p-7 text-center">
                <p className="font-semibold text-white">Content is being added</p>
                <p className="mt-1 text-sm text-muted">Your access is active. New items will appear here automatically.</p>
                <a href={telegramLink(PAYLOADS.support)} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-1.5 text-sm text-violet-300 hover:text-violet-200">
                  Message us on Telegram <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            ) : (
              <ul className="mt-8 space-y-3">
                {items.map((it, i) => (
                  <li key={it.id} className="rounded-2xl border border-line bg-surface p-5 sm:p-6">
                    <div className="flex items-start gap-4">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line-strong font-mono text-xs text-muted">
                        {it.kind === 'file' ? <FileText className="h-4 w-4" /> : it.kind === 'text' ? <Lightbulb className="h-4 w-4" /> : String(i + 1).padStart(2, '0')}
                      </span>
                      <div className="min-w-0 flex-1">
                        <h2 className="text-base font-semibold text-white">{it.title}</h2>
                        {it.description && <p className="mt-1.5 whitespace-pre-line text-[15px] leading-relaxed text-soft">{it.description}</p>}
                        {it.kind === 'link' && it.url && (
                          <a href={it.url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex h-10 items-center gap-1.5 rounded-full bg-white px-4 text-sm font-medium text-ink hover:bg-violet-50">
                            Open official link <ArrowUpRight className="h-4 w-4" />
                          </a>
                        )}
                        {it.kind === 'file' && it.file_path && (
                          <button type="button" onClick={() => openFile(it.file_path)} className="mt-4 inline-flex h-10 items-center gap-1.5 rounded-full bg-white px-4 text-sm font-medium text-ink hover:bg-violet-50">
                            <FileText className="h-4 w-4" /> Open file
                          </button>
                        )}
                      </div>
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
