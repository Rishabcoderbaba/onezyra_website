const url = import.meta.env.VITE_SUPABASE_URL
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

/** True once VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY are set (in Vercel → Settings → Environment Variables). */
export const backendReady = Boolean(url && anonKey)

let client = null
let loading = null

/** Loads the Supabase client on demand, so the home page stays light. */
export function loadSupabase() {
  if (!backendReady || typeof window === 'undefined') return Promise.resolve(null)
  if (client) return Promise.resolve(client)
  loading ??= import('@supabase/supabase-js').then(({ createClient }) => {
    client = createClient(url, anonKey, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } })
    return client
  })
  return loading
}
