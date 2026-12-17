import { TELEGRAM_BOT_URL, USE_START_PAYLOADS } from '../config/site'

/**
 * Builds a Telegram deep link. Telegram passes `start` payloads to the bot
 * as `/start <payload>`; allowed chars are A-Z a-z 0-9 _ - (max 64).
 */
export function telegramLink(payload) {
  if (!payload || !USE_START_PAYLOADS) return TELEGRAM_BOT_URL
  const safe = String(payload).replace(/[^A-Za-z0-9_-]/g, '_').slice(0, 64)
  try {
    const url = new URL(TELEGRAM_BOT_URL)
    url.searchParams.set('start', safe)
    return url.toString()
  } catch {
    return TELEGRAM_BOT_URL
  }
}

