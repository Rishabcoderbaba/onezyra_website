import { useEffect, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import AuthLayout, { FormError, SubmitButton, authMessage } from './AuthLayout'
import { loadSupabase } from '../lib/supabase'
import { useAuth } from '../lib/auth'
import { productName } from '../config/site'
import { MailCheck } from 'lucide-react'

export default function Signup() {
  const [params] = useSearchParams()
  const buy = params.get('buy')
  const next = buy ? `/dashboard?buy=${encodeURIComponent(buy)}` : '/dashboard'
  const navigate = useNavigate()
  const { user } = useAuth()
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)

  useEffect(() => {
    if (user) navigate(next, { replace: true })
  }, [user, next, navigate])

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  async function onSubmit(e) {
    e.preventDefault()
    setError('')
    if (form.password.length < 8) return setError('Password must be at least 8 characters.')
    setLoading(true)
    const supabase = await loadSupabase()
    const { data, error: err } = await supabase.auth.signUp({
      email: form.email.trim(),
      password: form.password,
      options: {
        data: { full_name: form.name.trim(), phone: form.phone.trim() },
        emailRedirectTo: `${window.location.origin}${next}`,
      },
    })
    setLoading(false)
    if (err) return setError(authMessage(err))
    if (data.session) navigate(next, { replace: true })
    else setSent(true)
  }

  if (sent)
    return (
      <AuthLayout title="Check your email" subtitle={`We sent a confirmation link to ${form.email}.`}>
        <div className="flex gap-4 rounded-2xl border border-line bg-white/[0.03] p-5 text-[15px] leading-relaxed text-soft">
          <MailCheck className="mt-0.5 h-5 w-5 shrink-0 text-violet-300" />
          Open the link to activate your account. You will come straight back here{buy ? ` to unlock ${productName(buy)}` : ''}.
        </div>
      </AuthLayout>
    )

  return (
    <AuthLayout
      title="Create your account"
      subtitle={buy ? `One quick step, then unlock ${productName(buy)}.` : 'Takes less than a minute.'}
      footer={
        <>
          Already have an account?{' '}
          <Link to={`/login${buy ? `?buy=${encodeURIComponent(buy)}` : ''}`} className="text-violet-300 hover:text-violet-200">
            Log in
          </Link>
        </>
      }
    >
      <form onSubmit={onSubmit} className="space-y-4" noValidate>
        <div>
          <label className="label" htmlFor="su-name">Full name</label>
          <input id="su-name" className="field" autoComplete="name" required value={form.name} onChange={set('name')} />
        </div>
        <div>
          <label className="label" htmlFor="su-email">Email</label>
          <input id="su-email" className="field" type="email" autoComplete="email" required value={form.email} onChange={set('email')} />
        </div>
        <div>
          <label className="label" htmlFor="su-phone">
            Mobile number <span className="font-normal text-muted">(optional)</span>
          </label>
          <input id="su-phone" className="field" type="tel" inputMode="tel" autoComplete="tel" placeholder="+91" value={form.phone} onChange={set('phone')} />
        </div>
        <div>
          <label className="label" htmlFor="su-pass">Password</label>
          <input id="su-pass" className="field" type="password" autoComplete="new-password" minLength={8} required value={form.password} onChange={set('password')} />
          <p className="mt-1.5 text-xs text-muted">At least 8 characters.</p>
        </div>
        <FormError>{error}</FormError>
        <SubmitButton loading={loading}>Create account</SubmitButton>
        <p className="text-center text-xs leading-relaxed text-muted">
          By signing up you agree to our <Link to="/terms" className="underline hover:text-white">Terms</Link> and{' '}
          <Link to="/privacy" className="underline hover:text-white">Privacy Policy</Link>.
        </p>
      </form>
    </AuthLayout>
  )
}
