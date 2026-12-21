// Public project settings. The URL and the publishable (anon) key are meant to be
// public: what each user can read is enforced by row level security in the database.
// Env vars override them (e.g. for local testing).
const PROJECT_URL = 'https://zcfgqovrbspbokgkgfkl.supabase.co'
const PUBLISHABLE_KEY = 'sb_publishable_HZbNh7I35f71naNrfm5JoQ_iXP4lUAe'

export const url = import.meta.env.VITE_SUPABASE_URL || PROJECT_URL
export const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || (PUBLISHABLE_KEY.startsWith('__') ? '' : PUBLISHABLE_KEY)

/** True once the Supabase URL and publishable key are known. */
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
