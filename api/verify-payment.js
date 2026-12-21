// POST /api/verify-payment  { razorpay_order_id, razorpay_payment_id, razorpay_signature }
import { env, fulfillOrder, handle, hmacHex, HttpError, json, requireUser, safeEqual } from './_lib/server.js'

export const POST = handle(async (request) => {
  const user = await requireUser(request)
  const body = await request.json().catch(() => ({}))
  const { razorpay_order_id: orderId, razorpay_payment_id: paymentId, razorpay_signature: signature } = body
  if (!orderId || !paymentId || !signature) throw new HttpError(400, 'Payment details missing')

  const expected = hmacHex(env('RAZORPAY_KEY_SECRET'), `${orderId}|${paymentId}`)
  if (!safeEqual(expected, signature)) throw new HttpError(400, 'Payment could not be verified')

  const order = await fulfillOrder(orderId, paymentId)
  if (order.user_id !== user.id) throw new HttpError(403, 'This payment belongs to another account')
  return json({ ok: true, productId: order.product_id })
})
