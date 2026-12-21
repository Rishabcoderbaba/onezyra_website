// POST /api/create-order  { productId }  → { orderId, amount, currency, keyId, productName }
import { env, handle, HttpError, json, requireUser, supabaseAdmin } from './_lib/server.js'

export const POST = handle(async (request) => {
  const user = await requireUser(request)
  const { productId } = await request.json().catch(() => ({}))
  if (typeof productId !== 'string') throw new HttpError(400, 'Choose what you want to unlock')

  const db = supabaseAdmin()
  const { data: product, error } = await db
    .from('products')
    .select('id, name, kind, price_paise, active')
    .eq('id', productId)
    .maybeSingle()
  if (error) throw error
  if (!product || !product.active) throw new HttpError(404, 'This option is not available')

  // Already unlocked (this section, or All Access)? Don't take money twice.
  const { data: owned } = await db
    .from('entitlements')
    .select('product_id')
    .eq('user_id', user.id)
    .in('product_id', product.kind === 'bundle' ? ['all'] : [product.id, 'all'])
  if (owned?.length) throw new HttpError(409, 'You already have access to this')

  const keyId = env('RAZORPAY_KEY_ID')
  const keySecret = env('RAZORPAY_KEY_SECRET')
  const res = await fetch('https://api.razorpay.com/v1/orders', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      authorization: 'Basic ' + Buffer.from(`${keyId}:${keySecret}`).toString('base64'),
    },
    body: JSON.stringify({
      amount: product.price_paise, // price always comes from the database, never the browser
      currency: 'INR',
      receipt: `oz_${Date.now().toString(36)}`,
      notes: { user_id: user.id, product_id: product.id },
    }),
  })
  const rzp = await res.json().catch(() => ({}))
  if (!res.ok || !rzp.id) {
    console.error('Razorpay order failed', res.status, rzp?.error)
    throw new HttpError(502, 'Could not start the payment. Please try again')
  }

  const { error: insErr } = await db.from('orders').insert({
    user_id: user.id,
    product_id: product.id,
    amount_paise: product.price_paise,
    razorpay_order_id: rzp.id,
  })
  if (insErr) throw insErr

  return json({ orderId: rzp.id, amount: rzp.amount, currency: rzp.currency, keyId, productName: product.name })
})
