// POST /api/lead : saves one membership form submission.
import { put } from '@vercel/blob'
import { randomUUID } from 'node:crypto'
import { PREFIX, json, parseLead } from './_leads.js'

export async function POST(request) {
  const len = Number(request.headers.get('content-length') || 0)
  if (len > 4000) return json({ error: 'Form too large' }, 413)
  let body
  try {
    body = await request.json()
  } catch {
    return json({ error: 'Invalid form' }, 400)
  }
  // Honeypot: real people never fill the hidden "website" field.
  if (body && body.website) return json({ ok: true })
  const { lead, error } = parseLead(body)
  if (error) {
    console.log('lead: rejected', error)
    return json({ error }, 400)
  }
  const id = randomUUID()
  const createdAt = new Date().toISOString()
  const record = { id, createdAt, status: 'new', note: '', ...lead }
  try {
    await put(`${PREFIX}${createdAt.replace(/[:.]/g, '-')}_${id}.json`, JSON.stringify(record), {
    access: 'private',
    contentType: 'application/json',
    addRandomSuffix: false,
    })
  } catch (e) {
    console.error('lead: save failed', e && e.message)
    return json({ error: 'Could not save right now. Please try again in a minute.' }, 500)
  }
  console.log('lead: saved', id)
  return json({ ok: true })
}
