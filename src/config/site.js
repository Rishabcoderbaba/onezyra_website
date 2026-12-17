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
 * false → every button opens the bot directly (https://t.me/Onezyra_OfficialBot).
 * true  → buttons add ?start=<payload> so the bot knows which option was picked.
 */
export const USE_START_PAYLOADS = false


/** Deep-link payloads the bot receives via /start <payload>. */
export const PAYLOADS = {
  getStarted: 'get_started',
  individualSection: 'individual_section',
  fullAccess: 'full_access',
  support: 'support',
}

export const NAV_LINKS = [
  { label: 'Offerings', href: '#offerings' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'About', href: '#about' },
  { label: 'FAQ', href: '#faq' },
]
