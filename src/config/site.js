/**
 * ─────────────────────────────────────────────────────────────
 *  ONEZYRA — site configuration
 * ─────────────────────────────────────────────────────────────
 *  [INSERT YOUR TELEGRAM BOT LINK HERE]
 *  Either set VITE_TELEGRAM_BOT_URL in a .env file, or replace the
 *  fallback string below. Format: https://t.me/YourBotUsername
 */
export const TELEGRAM_BOT_URL =
  import.meta.env.VITE_TELEGRAM_BOT_URL || 'https://t.me/Onezyra_OfficialBot'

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

export const NAV_LINKS = [
  { label: 'About', href: '/#about' },
  { label: 'Membership', href: '/#membership' },
  { label: 'Services', href: '/#services' },
  { label: 'How it works', href: '/#how-it-works' },
  { label: 'Tour', href: '/#tour' },
  { label: 'FAQ', href: '/#faq' },
]

// Business details shown on the Contact, Terms and Privacy pages.
export const BUSINESS = {
  name: 'ONEZYRA',
  legalName: '', // your name or registered business name
  email: '', // e.g. support@onezyra.in
  phone: '', // e.g. +91 98xxxxxxxx
  address: '', // full postal address
  city: '', // used for "courts of …" in the Terms
}
