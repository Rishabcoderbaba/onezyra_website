/**
 * ─────────────────────────────────────────────────────────────
 *  ONEZYRA — site configuration
 * ─────────────────────────────────────────────────────────────
 *  [INSERT YOUR TELEGRAM BOT LINK HERE]
 *  Either set VITE_TELEGRAM_BOT_URL in a .env file, or replace the
 *  fallback string below. Format: https://t.me/YourBotUsername
 */
export const TELEGRAM_BOT_URL =
  import.meta.env.VITE_TELEGRAM_BOT_URL || 'https://t.me/onezyra1010'

/** Support link (defaults to the same bot). */
export const TELEGRAM_SUPPORT_URL =
  import.meta.env.VITE_TELEGRAM_SUPPORT_URL || TELEGRAM_BOT_URL

/**
 * false → every button opens the bot directly (https://t.me/onezyra1010).
 * true  → buttons add ?start=<payload> so the bot knows which option was picked.
 */
export const USE_START_PAYLOADS = false


/** Deep-link payloads the bot receives via /start <payload>. */
export const PAYLOADS = {
  getStarted: 'get_started',
  individualSection: 'individual_section',
  fullAccess: 'full_access',
  support: 'support',
  feedback: 'feedback',
}

/**
 * Real customer reviews only. The Reviews section stays hidden while this is empty.
 * Add feedback your clients actually sent you (ask their permission first):
 *   { name: 'Aman', note: 'Full Access member', text: 'What they wrote…' },
 */
export const REVIEWS = []

/** Real subscriber count of t.me/onezyra1010 (2,774 on 20 Dec 2026). Update as it grows. */
export const TELEGRAM_SUBSCRIBERS = '2,700+'

/**
 * What can be bought on the website. Prices here are only for display:
 * the real price is read on the server from the database (supabase/schema.sql).
 */
export const PRODUCTS = [
  { id: 'earn', name: 'Easy to Earn Money', price: 149, accent: 'emerald' },
  { id: 'loan', name: 'Loan Services', price: 149, accent: 'sky' },
  { id: 'courses', name: 'Courses & Skills', price: 149, accent: 'violet' },
  { id: 'jobs', name: 'Unique Job Opportunities', price: 149, accent: 'orange' },
]
export const ALL_ACCESS = { id: 'all', name: 'All Access', price: 399 }
export const productName = (id) => (id === 'all' ? ALL_ACCESS.name : PRODUCTS.find((p) => p.id === id)?.name || id)

/**
 * Business details for the Contact, Privacy, Terms and Refund pages.
 * Razorpay checks these during KYC: fill them in before going live.
 * Empty fields are simply not shown.
 */
export const BUSINESS = {
  name: 'ONEZYRA',
  legalName: '', // e.g. your name or registered business name
  email: '', // e.g. support@onezyra.in
  phone: '', // e.g. +91 98xxxxxx
  address: '', // full postal address
  city: '', // used for "courts of …" in the Terms
}

export const NAV_LINKS = [
  { label: 'About', href: '/#about' },
  { label: 'Services', href: '/#services' },
  { label: 'Pricing', href: '/#pricing' },
  { label: 'How it works', href: '/#how-it-works' },
  { label: 'Tour', href: '/#tour' },
  { label: 'FAQ', href: '/#faq' },
]
