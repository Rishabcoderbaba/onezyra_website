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
/** College demo build: these are SAMPLE reviews, shown with a visible label. */
export const REVIEWS_ARE_SAMPLES = true

export const REVIEWS = [
  { name: 'Aarav Sharma', note: 'Guide: Career & Jobs', rating: 5, text: 'Really useful platform. Everything is organised nicely!' },
  { name: 'Rahul Verma', note: 'Guide: Online Courses', rating: 5, text: 'Found the interface very simple and easy to use.' },
  { name: 'Ananya Singh', note: 'Guide: Skill Development', rating: 5, text: 'Good initiative for students looking for opportunities.' },
  { name: 'Aditya Patel', note: 'Guide: Career Guidance', rating: 5, text: 'Looking forward to exploring more features.' },
  { name: 'Priya Mishra', note: 'Guide: Online Learning', rating: 5, text: 'Clean design and easy navigation.' },
  { name: 'Rohan Gupta', note: 'Guide: Job Opportunities', rating: 5, text: 'Interesting concept with multiple useful sections.' },
  { name: 'Sneha Yadav', note: 'Guide: Digital Skills', rating: 5, text: 'Really like how everything is organised.' },
  { name: 'Karan Mehta', note: 'Guide: Student Resources', rating: 5, text: 'Excited to see more updates!' },
  { name: 'Ishita Joshi', note: 'Guide: Career & Jobs', rating: 5, text: 'Simple and beginner-friendly platform.' },
  { name: 'Arjun Kumar', note: 'Guide: Online Courses', rating: 5, text: 'Useful concept with great potential.' },
  { name: 'Neha Sharma', note: 'Guide: Skill Development', rating: 5, text: 'Looking forward to learning more through ONEZYRA.' },
  { name: 'Vivek Pandey', note: 'Guide: Student Guidance', rating: 5, text: 'Good platform with a lot of interesting features.' },
]

export const NAV_LINKS = [
  { label: 'Offerings', href: '#offerings' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'About', href: '#about' },
  { label: 'FAQ', href: '#faq' },
]
