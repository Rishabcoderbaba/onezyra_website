import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AuthLayout, { FormError, SubmitButton, authMessage } from './AuthLayout'
import { loadSupabase } from '../lib/supabase'
import { useAuth } from '../lib/auth'

export default function ResetPassword() {
  const navigate = useNavigate()
  const { user, loading: authLoading, notify } = useAuth()
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function onSubmit(e) {
    e.preventDefault()
    setError('')
    if (password.length < 8) return setError('Password must be at least 8 characters.')
    setLoading(true)
    const supabase = await loadSupabase()
    const { error: err } = await supabase.auth.updateUser({ password })
    setLoading(false)
    if (err) return setError(authMessage(err))
    notify('Password updated.', 'success')
    navigate('/dashboard', { replace: true })
  }

  return (
    <AuthLayout title="Choose a new password">
      {!authLoading && !user ? (
        <FormError>This reset link has expired or was already used. Request a new one from the log-in page.</FormError>
      ) : (
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="label" htmlFor="rp-pass">New password</label>
            <input id="rp-pass" className="field" type="password" autoComplete="new-password" minLength={8} required value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>
          <FormError>{error}</FormError>
          <SubmitButton loading={loading}>Save password</SubmitButton>
        </form>
      )}
    </AuthLayout>
  )
}
