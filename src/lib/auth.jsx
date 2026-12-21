import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { loadSupabase, backendReady } from './supabase'
import { checkout, CheckoutCancelled } from './checkout'
import { productName } from '../config/site'
import { telegramLink } from './telegram'
import { PAYLOADS } from '../config/site'

const AuthCtx = createContext(null)
export const useAuth = () => useContext(AuthCtx)

export function AuthProvider({ children }) {
  const navigate = useNavigate()
  const [session, setSession] = useState(null)
  const [profile, setProfile] = useState(null)
  const [owned, setOwned] = useState([]) // product ids the user has unlocked
  const [loading, setLoading] = useState(backendReady)
  const [busy, setBusy] = useState(null) // product id being bought
  const [toast, setToast] = useState(null)

  const notify = useCallback((message, tone = 'info') => {
    setToast({ message, tone, id: Date.now() })
  }, [])

  const seq = useRef(0)
  const refresh = useCallback(async (s) => {
    const mine = ++seq.current // only the newest refresh may update state
    const supabase = await loadSupabase()
    if (!supabase || !s?.user) {
      if (mine === seq.current) {
        setProfile(null)
        setOwned([])
      }
      return
    }
    const [{ data: p }, { data: ents }] = await Promise.all([
      supabase.from('profiles').select('full_name, phone').eq('id', s.user.id).maybeSingle(),
      supabase.from('entitlements').select('product_id').eq('user_id', s.user.id),
    ])
    if (mine !== seq.current) return
    setProfile(p || null)
    setOwned((ents || []).map((e) => e.product_id))
  }, [])

  useEffect(() => {
    let sub
    let alive = true
    loadSupabase().then((supabase) => {
      if (!supabase || !alive) return
      supabase.auth.getSession().then(({ data }) => {
        setSession(data.session)
        refresh(data.session).finally(() => setLoading(false))
      })
      sub = supabase.auth.onAuthStateChange((_event, s) => {
        setSession(s)
        setTimeout(() => refresh(s), 0)
      }).data.subscription
    })
    return () => {
      alive = false
      sub?.unsubscribe()
    }
  }, [refresh])

  const hasAccess = useCallback((id) => owned.includes(id) || owned.includes('all'), [owned])

  const buy = useCallback(
    async (productId) => {
      if (!backendReady) {
        window.open(telegramLink(PAYLOADS.getStarted), '_blank', 'noopener')
        return
      }
      if (!session) {
        navigate(`/signup?buy=${encodeURIComponent(productId)}`)
        return
      }
      if (productId !== 'all' && hasAccess(productId)) {
        navigate(`/dashboard/${productId}`)
        return
      }
      setBusy(productId)
      try {
        await checkout({ productId, session, profile })
        await refresh(session)
        notify(`${productName(productId)} unlocked. Welcome in!`, 'success')
        navigate(productId === 'all' ? '/dashboard' : `/dashboard/${productId}`)
      } catch (e) {
        if (!(e instanceof CheckoutCancelled)) notify(e.message, 'error')
        if (e.status === 409) {
          await refresh(session)
          navigate('/dashboard')
        }
      } finally {
        setBusy(null)
      }
    },
    [session, profile, hasAccess, navigate, refresh, notify],
  )

  const signOut = useCallback(async () => {
    await (await loadSupabase())?.auth.signOut()
    setOwned([])
    navigate('/')
  }, [navigate])

  const value = useMemo(
    () => ({ session, user: session?.user || null, profile, owned, hasAccess, loading, busy, buy, signOut, refresh: () => refresh(session), notify, toast, setToast }),
    [session, profile, owned, hasAccess, loading, busy, buy, signOut, refresh, notify, toast],
  )
  return <AuthCtx.Provider value={value}>{children}</AuthCtx.Provider>
}
