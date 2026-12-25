// Shared helpers for the membership form API. Leads are stored as private JSON files in Vercel Blob.
import { createHash, timingSafeEqual } from 'node:crypto'

export const PREFIX = 'leads/'
export const INTERESTS = ['jobs', 'earn', 'loans', 'courses']
export const PLANS = ['membership', 'one_time', 'undecided']
export const STATUSES = ['new', 'contacted', 'joined', 'not_interested']

export const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  })

const clean = (v, max) => (typeof v === 'string' ? v.replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, max) : '')

// Validates a form submission. Returns { lead } or { error }.
export function parseLead(body) {
  if (!body || typeof body !== 'object') return { error: 'Invalid form' }
  const name = clean(body.name, 80)
  const phone = clean(body.phone, 20).replace(/[\s-]/g, '')
  const telegram = clean(body.telegram, 40).replace(/^@/, '')
  const city = clean(body.city, 60)
  const message = clean(body.message, 500)
  const plan = PLANS.includes(body.plan) ? body.plan : 'undecided'
  const interests = Array.isArray(body.interests) ? [...new Set(body.interests.filter((i) => INTERESTS.includes(i)))] : []
  if (name.length < 2) return { error: 'Please enter your name' }
  if (!/^\+?\d{10,13}$/.test(phone)) return { error: 'Please enter a valid WhatsApp number' }
  if (!/^[A-Za-z0-9_]{4,32}$/.test(telegram)) return { error: 'Please enter your Telegram username' }
  if (city.length < 2) return { error: 'Please enter your city' }
  if (body.consent !== true) return { error: 'Please tick the consent box' }
  return { lead: { name, phone, telegram, city, message, plan, interests } }
}

// Checks "Authorization: Bearer <password>" against the ADMIN_PASSWORD env var.
export function isAdmin(request) {
  const secret = process.env.ADMIN_PASSWORD || ''
  if (secret.length < 8) return false
  const given = (request.headers.get('authorization') || '').replace(/^Bearer\s+/i, '')
  const a = createHash('sha256').update(given).digest()
  const b = createHash('sha256').update(secret).digest()
  return timingSafeEqual(a, b)
}

export const adminReady = () => (process.env.ADMIN_PASSWORD || '').length >= 8
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
