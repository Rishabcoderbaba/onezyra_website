import { useEffect, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import AuthLayout, { FormError, SubmitButton, authMessage } from './AuthLayout'
import { loadSupabase } from '../lib/supabase'
import { useAuth } from '../lib/auth'

export default function Login() {
  const [params] = useSearchParams()
  const buy = params.get('buy')
  const next = buy ? `/dashboard?buy=${encodeURIComponent(buy)}` : params.get('next')?.startsWith('/') ? params.get('next') : '/dashboard'
  const navigate = useNavigate()
  const { user } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (user) navigate(next, { replace: true })
  }, [user, next, navigate])

  async function onSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    const supabase = await loadSupabase()
    const { error: err } = await supabase.auth.signInWithPassword({ email: email.trim(), password })
    setLoading(false)
    if (err) setError(authMessage(err))
  }

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Log in to open your sections."
      footer={
        <>
          New to ONEZYRA?{' '}
          <Link to={`/signup${buy ? `?buy=${encodeURIComponent(buy)}` : ''}`} className="text-violet-300 hover:text-violet-200">
            Create an account
          </Link>
        </>
      }
    >
      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <label className="label" htmlFor="li-email">Email</label>
          <input id="li-email" className="field" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div>
          <div className="flex items-center justify-between">
            <label className="label" htmlFor="li-pass">Password</label>
            <Link to="/forgot-password" className="mb-2 text-xs text-violet-300 hover:text-violet-200">Forgot password?</Link>
          </div>
          <input id="li-pass" className="field" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        <FormError>{error}</FormError>
        <SubmitButton loading={loading}>Log in</SubmitButton>
      </form>
    </AuthLayout>
  )
}
