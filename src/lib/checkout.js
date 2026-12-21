// Razorpay Checkout: create the order on our server, open Razorpay, then verify.
import { productName } from '../config/site'
import { url as supabaseUrl, anonKey } from './supabase'

let scriptPromise
function loadRazorpay() {
  if (window.Razorpay) return Promise.resolve()
  scriptPromise ??= new Promise((resolve, reject) => {
    const s = document.createElement('script')
    s.src = 'https://checkout.razorpay.com/v1/checkout.js'
    s.onload = resolve
    s.onerror = () => {
      scriptPromise = null
      reject(new Error('Could not load the payment window. Check your internet and try again.'))
    }
    document.head.appendChild(s)
  })
  return scriptPromise
}

// Payments run in the Supabase Edge Function "payments" (supabase/functions/payments).
async function api(route, token, body) {
  const res = await fetch(`${supabaseUrl}/functions/v1/payments/${route}`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${token}`, apikey: anonKey },
    body: JSON.stringify(body),
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw Object.assign(new Error(data.error || 'Something went wrong. Please try again.'), { status: res.status })
  return data
}

export class CheckoutCancelled extends Error {}

/** Resolves with the unlocked product id once the payment is verified. */
export async function checkout({ productId, session, profile }) {
  const token = session.access_token
  const [order] = await Promise.all([api('create-order', token, { productId }), loadRazorpay()])

  return new Promise((resolve, reject) => {
    const rzp = new window.Razorpay({
      key: order.keyId,
      order_id: order.orderId,
      amount: order.amount,
      currency: order.currency,
      name: 'ONEZYRA',
      description: order.productName || productName(productId),
      image: `${window.location.origin}/icons/icon-192.png`,
      prefill: {
        name: profile?.full_name || session.user?.user_metadata?.full_name || '',
        email: session.user?.email || '',
        contact: profile?.phone || '',
      },
      theme: { color: '#7c3aed' },
      modal: { ondismiss: () => reject(new CheckoutCancelled('Payment cancelled')) },
      handler: async (resp) => {
        try {
          await api('verify', token, resp)
          resolve(productId)
        } catch (e) {
          // The webhook still unlocks it if the payment went through.
          reject(new Error(`${e.message} If money was deducted, your access will appear within a few minutes.`))
        }
      },
    })
    rzp.on('payment.failed', (e) => reject(new Error(e?.error?.description || 'Payment failed. No money was taken.')))
    rzp.open()
  })
}
