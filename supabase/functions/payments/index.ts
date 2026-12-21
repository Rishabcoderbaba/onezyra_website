// ONEZYRA payments (Supabase Edge Function "payments").
//   POST /functions/v1/payments/create-order   { productId }        (logged-in user)
//   POST /functions/v1/payments/verify          { razorpay_* }       (logged-in user)
//   POST /functions/v1/payments/webhook         Razorpay webhook     (signed by Razorpay)
// Secrets (Supabase → Edge Functions → Secrets): RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET, RAZORPAY_WEBHOOK_SECRET.
// SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are provided by Supabase automatically.
import { createClient } from 'npm:@supabase/supabase-js@2'

const ALLOWED_ORIGINS = [/^https:\/\/(www\.)?onezyra\.in$/, /^https:\/\/onezyra-website[\w-]*\.vercel\.app$/, /^http:\/\/localhost:\d+$/]

class HttpError extends Error {
  status: number
  constructor(status: number, message: string) {
    super(message)
    this.status = status
  }
}

const env = (name: string) => {
  const v = Deno.env.get(name)
  if (!v) throw new HttpError(500, `Payments are not configured yet (${name} missing)`)
  return v
}

function cors(req: Request) {
  const origin = req.headers.get('origin') || ''
  return {
    'access-control-allow-origin': ALLOWED_ORIGINS.some((r) => r.test(origin)) ? origin : 'https://www.onezyra.in',
    'access-control-allow-headers': 'authorization, apikey, content-type, x-client-info',
    'access-control-allow-methods': 'POST, OPTIONS',
    vary: 'origin',
  }
}

let admin: ReturnType<typeof createClient> | null = null
const db = () =>
  (admin ??= createClient(env('SUPABASE_URL'), env('SUPABASE_SERVICE_ROLE_KEY'), {
    auth: { persistSession: false, autoRefreshToken: false },
  }))

async function hmacHex(secret: string, payload: string) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'])
  const sig = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(payload))
  return [...new Uint8Array(sig)].map((b) => b.toString(16).padStart(2, '0')).join('')
}

function safeEqual(a: string, b: string) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false
  let diff = 0
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i)
  return diff === 0
}

async function requireUser(req: Request) {
  const token = (req.headers.get('authorization') || '').replace(/^Bearer\s+/i, '')
  if (!token) throw new HttpError(401, 'Please log in first')
  const { data, error } = await db().auth.getUser(token)
  if (error || !data?.user) throw new HttpError(401, 'Your session has expired. Please log in again')
  return data.user
}

/** Marks a Razorpay order paid and unlocks its product. Safe to run twice. */
async function fulfill(razorpayOrderId: string, razorpayPaymentId: string | null) {
  const { data: order, error } = await db()
    .from('orders')
    .select('id, user_id, product_id, status')
    .eq('razorpay_order_id', razorpayOrderId)
    .maybeSingle()
  if (error) throw error
  if (!order) throw new HttpError(404, 'Order not found')
  if (order.status !== 'paid') {
    const { error: upErr } = await db()
      .from('orders')
      .update({ status: 'paid', razorpay_payment_id: razorpayPaymentId, paid_at: new Date().toISOString() })
      .eq('id', order.id)
    if (upErr) throw upErr
  }
  const { error: entErr } = await db()
    .from('entitlements')
    .upsert({ user_id: order.user_id, product_id: order.product_id, order_id: order.id }, { onConflict: 'user_id,product_id', ignoreDuplicates: true })
  if (entErr) throw entErr
  return order
}

async function createOrder(req: Request) {
  const user = await requireUser(req)
  const { productId } = await req.json().catch(() => ({}))
  if (typeof productId !== 'string') throw new HttpError(400, 'Choose what you want to unlock')

  const { data: product, error } = await db()
    .from('products')
    .select('id, name, kind, price_paise, active')
    .eq('id', productId)
    .maybeSingle()
  if (error) throw error
  if (!product || !product.active) throw new HttpError(404, 'This option is not available')

  const { data: owned } = await db()
    .from('entitlements')
    .select('product_id')
    .eq('user_id', user.id)
    .in('product_id', product.kind === 'bundle' ? ['all'] : [product.id, 'all'])
  if (owned?.length) throw new HttpError(409, 'You already have access to this')

  const keyId = env('RAZORPAY_KEY_ID')
  const res = await fetch('https://api.razorpay.com/v1/orders', {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: 'Basic ' + btoa(`${keyId}:${env('RAZORPAY_KEY_SECRET')}`) },
    body: JSON.stringify({
      amount: product.price_paise, // price always comes from the database
      currency: 'INR',
      receipt: `oz_${Date.now().toString(36)}`,
      notes: { user_id: user.id, product_id: product.id },
    }),
  })
  const rzp = await res.json().catch(() => ({}))
  if (!res.ok || !rzp.id) {
    console.error('Razorpay order failed', res.status, JSON.stringify(rzp?.error || {}))
    throw new HttpError(502, 'Could not start the payment. Please try again')
  }
  const { error: insErr } = await db().from('orders').insert({
    user_id: user.id,
    product_id: product.id,
    amount_paise: product.price_paise,
    razorpay_order_id: rzp.id,
  })
  if (insErr) throw insErr
  return { orderId: rzp.id, amount: rzp.amount, currency: rzp.currency, keyId, productName: product.name }
}

async function verify(req: Request) {
  const user = await requireUser(req)
  const b = await req.json().catch(() => ({}))
  const { razorpay_order_id: orderId, razorpay_payment_id: paymentId, razorpay_signature: signature } = b
  if (!orderId || !paymentId || !signature) throw new HttpError(400, 'Payment details missing')
  const expected = await hmacHex(env('RAZORPAY_KEY_SECRET'), `${orderId}|${paymentId}`)
  if (!safeEqual(expected, signature)) throw new HttpError(400, 'Payment could not be verified')
  const order = await fulfill(orderId, paymentId)
  if (order.user_id !== user.id) throw new HttpError(403, 'This payment belongs to another account')
  return { ok: true, productId: order.product_id }
}

async function webhook(req: Request) {
  const raw = await req.text()
  const expected = await hmacHex(env('RAZORPAY_WEBHOOK_SECRET'), raw)
  if (!safeEqual(expected, req.headers.get('x-razorpay-signature') || '')) throw new HttpError(400, 'Invalid signature')
  const event = JSON.parse(raw)
  const payment = event?.payload?.payment?.entity
  const orderId = payment?.order_id || event?.payload?.order?.entity?.id
  if ((event.event === 'payment.captured' || event.event === 'order.paid') && orderId) {
    try {
      await fulfill(orderId, payment?.id || null)
    } catch (e) {
      if (!(e instanceof HttpError && e.status === 404)) throw e
    }
  }
  return { ok: true }
}

const ROUTES: Record<string, (req: Request) => Promise<unknown>> = { 'create-order': createOrder, verify, webhook }

export async function handler(req: Request) {
  const headers = { ...cors(req), 'content-type': 'application/json', 'cache-control': 'no-store' }
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers })
  try {
    if (req.method !== 'POST') throw new HttpError(405, 'Method not allowed')
    const route = new URL(req.url).pathname.split('/').filter(Boolean).pop() || ''
    const fn = ROUTES[route]
    if (!fn) throw new HttpError(404, 'Not found')
    return new Response(JSON.stringify(await fn(req)), { status: 200, headers })
  } catch (e) {
    const status = e instanceof HttpError ? e.status : 500
    if (status >= 500) console.error(e)
    return new Response(JSON.stringify({ error: e instanceof HttpError ? e.message : 'Something went wrong' }), { status, headers })
  }
}

Deno.serve(handler)
