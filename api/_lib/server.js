// Shared helpers for the /api functions (server only, never shipped to the browser).
import crypto from 'node:crypto'
import { createClient } from '@supabase/supabase-js'

export function env(name) {
  const v = process.env[name]
  if (!v) throw new HttpError(500, `Server is not configured (${name} missing)`)
  return v
}

export class HttpError extends Error {
  constructor(status, message) {
    super(message)
    this.status = status
  }
}

export const json = (data, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } })

export function handle(fn) {
  return async (request) => {
    try {
      return await fn(request)
    } catch (e) {
      const status = e instanceof HttpError ? e.status : 500
      if (status >= 500) console.error(e)
      return json({ error: e instanceof HttpError ? e.message : 'Something went wrong' }, status)
    }
  }
}

let admin
export function supabaseAdmin() {
  admin ??= createClient(env('SUPABASE_URL'), env('SUPABASE_SERVICE_ROLE_KEY'), {
    auth: { persistSession: false, autoRefreshToken: false },
  })
  return admin
}

/** Returns the signed-in user from the request's Bearer token, or throws 401. */
export async function requireUser(request) {
  const token = (request.headers.get('authorization') || '').replace(/^Bearer\s+/i, '')
  if (!token) throw new HttpError(401, 'Please log in first')
  const { data, error } = await supabaseAdmin().auth.getUser(token)
  if (error || !data?.user) throw new HttpError(401, 'Your session has expired. Please log in again')
  return data.user
}

export function hmacHex(secret, payload) {
  return crypto.createHmac('sha256', secret).update(payload).digest('hex')
}

export function safeEqual(a, b) {
  const x = Buffer.from(String(a))
  const y = Buffer.from(String(b))
  return x.length === y.length && crypto.timingSafeEqual(x, y)
}

/**
 * Marks a Razorpay order paid and unlocks its product. Safe to call more than once
 * (from the browser callback and from the webhook): the second call changes nothing.
 */
export async function fulfillOrder(razorpayOrderId, razorpayPaymentId) {
  const db = supabaseAdmin()
  const { data: order, error } = await db
    .from('orders')
    .select('id, user_id, product_id, status')
    .eq('razorpay_order_id', razorpayOrderId)
    .maybeSingle()
  if (error) throw error
  if (!order) throw new HttpError(404, 'Order not found')

  if (order.status !== 'paid') {
    const { error: upErr } = await db
      .from('orders')
      .update({ status: 'paid', razorpay_payment_id: razorpayPaymentId, paid_at: new Date().toISOString() })
      .eq('id', order.id)
    if (upErr) throw upErr
  }

  const { error: entErr } = await db
    .from('entitlements')
    .upsert({ user_id: order.user_id, product_id: order.product_id, order_id: order.id }, { onConflict: 'user_id,product_id', ignoreDuplicates: true })
  if (entErr) throw entErr

  return order
}
