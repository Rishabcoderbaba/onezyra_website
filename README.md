# ONEZYRA — Unlock Your Potential.

A showcase website for ONEZYRA. Every Apply Now and Get Started button opens your Telegram bot.
There are no logins, forms or payments on the site.

**Stack:** React 19 · Vite · Tailwind CSS v4 · Framer Motion · Lucide React · self-hosted Inter

## Quick start

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build → dist/
npm run preview    # preview the production build
```

## Telegram bot

Every button (Get Started, all Apply Now buttons and Telegram Support) opens
**https://t.me/Onezyra_OfficialBot** directly.

To change it, set `VITE_TELEGRAM_BOT_URL` in a `.env` file or edit `src/config/site.js`.

Optional: set `USE_START_PAYLOADS = true` in `src/config/site.js` to tell the bot which button was clicked.
The bot then receives `/start get_started`, `/start individual_section`, `/start full_access` or `/start support`.

## Project structure

```
src/
  config/site.js         ← bot URL, nav links
  lib/telegram.js        ← Telegram link builder
  components/
    Navbar, Hero, Offerings, HowItWorks, About, FAQ, Footer
    ui/  Button, Logo, Reveal, SectionHeading, SpotlightCard
```

## Deploying

`npm run build` creates a static `dist/` folder. You can deploy it on Vercel, Netlify, Cloudflare Pages or any static host.
For better link previews, add an `og:image` (1200×630) and `og:url` in `index.html` once you have a domain.

`SINGLE=1 npm run build` creates one self-contained `dist-single/index.html`. It's handy for quick previews.

## Notes

- Animations respect the user's "reduce motion" setting.
- Pages use semantic sections, labelled headings and FAQ items you can use with a keyboard. Meta and Open Graph tags are included.
