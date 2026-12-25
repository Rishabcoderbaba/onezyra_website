// /api/admin : the admin portal's API. Every call needs the ADMIN_PASSWORD.
// GET: all leads, newest first. PATCH { path, status, note }: update one. DELETE ?path=: remove one.
import { list, get, put, del } from '@vercel/blob'
import { PREFIX, STATUSES, json, isAdmin, adminReady, sleep } from './_leads.js'

async function guard(request) {
  if (!adminReady()) return json({ error: 'ADMIN_PASSWORD is not set in Vercel yet' }, 503)
  if (!isAdmin(request)) {
    await sleep(800)
    return json({ error: 'Wrong password' }, 401)
  }
  return null
}

const validPath = (p) => typeof p === 'string' && p.startsWith(PREFIX) && /^leads\/[\w-]+\.json$/.test(p)

async function readLead(pathname) {
  const r = await get(pathname, { access: 'private', useCache: false })
  if (!r) return null
  return new Response(r.stream).json()
}

export async function GET(request) {
  const denied = await guard(request)
  if (denied) return denied
  const blobs = []
  let cursor
  do {
    const page = await list({ prefix: PREFIX, cursor, limit: 1000 })
    blobs.push(...page.blobs)
    cursor = page.hasMore ? page.cursor : undefined
  } while (cursor && blobs.length < 5000)
  blobs.sort((a, b) => (a.pathname < b.pathname ? 1 : -1))
  console.log('admin: listed', blobs.length, 'leads')
  const leads = []
  for (let i = 0; i < blobs.length; i += 20) {
    const chunk = await Promise.all(
      blobs.slice(i, i + 20).map(async (b) => {
        try {
          const l = await readLead(b.url || b.pathname)
          return l && { ...l, path: b.pathname }
        } catch (e) {
          console.error('admin: could not read', b.pathname, e && e.message)
          return null
        }
      }),
    )
    leads.push(...chunk.filter(Boolean))
  }
  return json({ leads })
}

export async function PATCH(request) {
  const denied = await guard(request)
  if (denied) return denied
  let body
  try {
    body = await request.json()
  } catch {
    return json({ error: 'Invalid request' }, 400)
  }
  if (!validPath(body.path)) return json({ error: 'Invalid lead' }, 400)
  const lead = await readLead(body.path)
  if (!lead) return json({ error: 'Lead not found' }, 404)
  if (body.status !== undefined) {
    if (!STATUSES.includes(body.status)) return json({ error: 'Invalid status' }, 400)
    lead.status = body.status
  }
  if (typeof body.note === 'string') lead.note = body.note.slice(0, 500)
  await put(body.path, JSON.stringify(lead), { access: 'private', contentType: 'application/json', addRandomSuffix: false, allowOverwrite: true })
  return json({ ok: true, lead: { ...lead, path: body.path } })
}

export async function DELETE(request) {
  const denied = await guard(request)
  if (denied) return denied
  const path = new URL(request.url).searchParams.get('path')
  if (!validPath(path)) return json({ error: 'Invalid lead' }, 400)
  await del(path)
  return json({ ok: true })
}
