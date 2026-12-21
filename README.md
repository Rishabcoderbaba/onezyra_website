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

## Accounts, payments and member area

Stack: **Supabase** (login + database + private files) and **Razorpay** (payments). Prices: each section ₹149, All Access ₹399, set in `supabase/schema.sql` (the server reads them from the database; `src/config/site.js` is only for display).

### One-time setup
1. **Supabase → SQL Editor**: paste and run `supabase/schema.sql`.
2. **Supabase → Authentication → URL Configuration**: Site URL `https://www.onezyra.in`, and add `https://www.onezyra.in/**` and your Vercel preview URL to Redirect URLs.
3. **Vercel → Project → Settings → Environment Variables** (Production + Preview). See `.env.example`:
   - `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` (public)
   - `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` (secret)
   - `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET` (secret; use `rzp_test_…` keys first)
   - `RAZORPAY_WEBHOOK_SECRET` (secret)
4. **Razorpay → Webhooks**: URL `https://www.onezyra.in/api/razorpay-webhook`, events `payment.captured` and `order.paid`, and the same secret as `RAZORPAY_WEBHOOK_SECRET`.
5. Redeploy on Vercel.
6. Fill in `BUSINESS` in `src/config/site.js` (email, phone, address). Razorpay checks the Contact, Terms, Privacy and Refund pages.

### Adding content for buyers
- **Supabase → Table Editor → content**: one row per item (`section_id` = earn / loan / courses / jobs; `kind` = link, text or file).
- Files: **Storage → content** bucket, inside a folder named after the section (e.g. `loan/safe-loan-guide.pdf`), then a `file` row with that `file_path`.
- Private Telegram group per section: **Table Editor → products → telegram_link**.

### API (Vercel functions in `/api`)
- `POST /api/create-order` creates a Razorpay order. The price always comes from the database.
- `POST /api/verify-payment` checks Razorpay's signature, then unlocks the section.
- `POST /api/razorpay-webhook` unlocks even if the buyer closed the page. It is safe to call twice.

Until the Supabase variables are set, the site works as before and the Unlock buttons open Telegram.
