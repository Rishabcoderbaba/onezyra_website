// POST /api/razorpay-webhook — Razorpay calls this after a payment, even if the
// buyer closed the page before the browser could confirm it.
// Razorpay Dashboard → Webhooks → URL https://www.onezyra.in/api/razorpay-webhook,
// events: payment.captured and order.paid, secret = RAZORPAY_WEBHOOK_SECRET.
import { env, fulfillOrder, handle, hmacHex, HttpError, json, safeEqual } from './_lib/server.js'

export const POST = handle(async (request) => {
  const raw = await request.text()
  const signature = request.headers.get('x-razorpay-signature') || ''
  const expected = hmacHex(env('RAZORPAY_WEBHOOK_SECRET'), raw)
  if (!safeEqual(expected, signature)) throw new HttpError(400, 'Invalid signature')

  const event = JSON.parse(raw)
  const payment = event?.payload?.payment?.entity
  const order = event?.payload?.order?.entity
  const orderId = payment?.order_id || order?.id
  if ((event.event === 'payment.captured' || event.event === 'order.paid') && orderId) {
    try {
      await fulfillOrder(orderId, payment?.id || null)
    } catch (e) {
      if (!(e instanceof HttpError && e.status === 404)) throw e // unknown orders: not ours, ignore
    }
  }
  return json({ ok: true })
})
