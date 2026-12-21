import { useState } from 'react'
import { Link } from 'react-router-dom'
import AuthLayout, { FormError, SubmitButton, authMessage } from './AuthLayout'
import { loadSupabase } from '../lib/supabase'

export default function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)

  async function onSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    const supabase = await loadSupabase()
    const { error: err } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo: `${window.location.origin}/reset-password`,
    })
    setLoading(false)
    if (err) setError(authMessage(err))
    else setSent(true)
  }

  return (
    <AuthLayout
      title="Reset your password"
      subtitle={sent ? `If an account exists for ${email}, a reset link is on its way.` : "Enter your email and we'll send you a reset link."}
      footer={<Link to="/login" className="text-violet-300 hover:text-violet-200">Back to log in</Link>}
    >
      {!sent && (
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="label" htmlFor="fp-email">Email</label>
            <input id="fp-email" className="field" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <FormError>{error}</FormError>
          <SubmitButton loading={loading}>Send reset link</SubmitButton>
        </form>
      )}
    </AuthLayout>
  )
}
