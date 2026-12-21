// Pre-renders the public pages so search engines see all text without JavaScript.
// Other routes (login, dashboard…) are served from dist/app.html, an empty shell.
import { readFile, writeFile, rm, mkdir } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import { resolve, dirname } from 'node:path'

const SITE = 'https://www.onezyra.in'
const PAGES = {
  '/': null,
  '/privacy': 'Privacy Policy',
  '/terms': 'Terms & Conditions',
  '/refund': 'Refund & Cancellation Policy',
  '/contact': 'Contact us',
}

const { render } = await import(pathToFileURL(resolve('dist-ssr/entry-server.js')).href)
const template = await readFile(resolve('dist/index.html'), 'utf8')
if (!template.includes('<div id="root"></div>')) throw new Error('#root placeholder not found')

// Empty shell for client-only pages (not indexed).
await writeFile(resolve('dist/app.html'), template.replace('<meta name="robots" content="index, follow, max-image-preview:large" />', '<meta name="robots" content="noindex" />'))

for (const [route, title] of Object.entries(PAGES)) {
  let html = template.replace('<div id="root"></div>', `<div id="root">${render(route)}</div>`)
  if (title) {
    html = html
      .replace(/<title>[^<]*<\/title>/, `<title>${title} · ONEZYRA</title>`)
      .replace(`<link rel="canonical" href="${SITE}/" />`, `<link rel="canonical" href="${SITE}${route}" />`)
      .replace(`<meta property="og:url" content="${SITE}/" />`, `<meta property="og:url" content="${SITE}${route}" />`)
  }
  const out = route === '/' ? resolve('dist/index.html') : resolve(`dist${route}/index.html`)
  await mkdir(dirname(out), { recursive: true })
  await writeFile(out, html)
}
await rm('dist-ssr', { recursive: true, force: true })
console.log('prerendered', Object.keys(PAGES).join(' '))
