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
**https://t.me/onezyra1010** directly.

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

## SEO

- `npm run build` pre-renders the page into `dist/index.html`, so Google sees all the text without running JavaScript.
- Title, description, keywords, canonical URL, Open Graph image (`public/og-image.png`) and JSON-LD (Organization, WebSite, FAQPage) are in `index.html`.
- `public/sitemap.xml` and `public/robots.txt` point to https://www.onezyra.in/. If you add a custom domain, update both files plus the URLs in `index.html`.
- To get indexed faster, add the site in Google Search Console. Paste the verification meta tag where `index.html` shows the comment, then submit `sitemap.xml`.

## Security

- HTTPS/SSL is automatic on Vercel.
- `vercel.json` sets the security headers: HSTS, Content-Security-Policy, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy and COOP/CORP. It also long-caches the hashed assets.
- If you later add outside scripts (analytics, chat widgets), allow their domains in the CSP in `vercel.json`.

## App (PWA)

The site can be installed as an app on Android, iPhone and desktop:
- `public/manifest.webmanifest` sets the app name, colours and icons (`public/icons/`).
- `public/sw.js` is the service worker. It caches the app so it opens fast and works offline. Bump `CACHE` in it after big changes.
- The **Install app** button (menu bar and mobile menu) opens the browser's install prompt. Where the browser has no prompt (iPhone Safari), it shows the steps instead.
- For the Play Store: enter https://www.onezyra.in at https://www.pwabuilder.com to package it as an Android app.
