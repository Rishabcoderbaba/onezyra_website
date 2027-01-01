// Pre-renders the public pages so search engines see all text without JavaScript.
import { readFile, writeFile, rm, mkdir } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import { resolve, dirname } from 'node:path'

const SITE = 'https://www.onezyra.in'
const PAGES = {
  '/': null,
  '/privacy': 'Privacy Policy',
  '/terms': 'Terms & Conditions',
  '/refund': 'Refund & Cancellation Policy',
  '/delivery': 'Shipping & Delivery Policy',
  '/404': 'Page not found',
  '/contact': 'Contact us',
  '/admin': 'Admin',
}

const { render } = await import(pathToFileURL(resolve('dist-ssr/entry-server.js')).href)
const template = await readFile(resolve('dist/index.html'), 'utf8')
if (!template.includes('<div id="root"></div>')) throw new Error('#root placeholder not found')


for (const [route, title] of Object.entries(PAGES)) {
  // /admin is rendered in the browser only (it depends on the login state).
  let html = route === '/admin' ? template : template.replace('<div id="root"></div>', `<div id="root">${render(route)}</div>`)
  if (title) {
    html = html
      .replace(/<title>[^<]*<\/title>/, `<title>${title} · ONEZYRA</title>`)
      .replace(`<link rel="canonical" href="${SITE}/" />`, `<link rel="canonical" href="${SITE}${route}" />`)
      .replace(`<meta property="og:url" content="${SITE}/" />`, `<meta property="og:url" content="${SITE}${route}" />`)
    if (route === '/admin') html = html.replace(/<meta name="robots" content="[^"]*" \/>/, '<meta name="robots" content="noindex, nofollow" />')
  }
  const out = route === '/' ? resolve('dist/index.html') : route === '/404' ? resolve('dist/404.html') : resolve(`dist${route}/index.html`)
  await mkdir(dirname(out), { recursive: true })
  await writeFile(out, html)
}
await rm('dist-ssr', { recursive: true, force: true })
console.log('prerendered', Object.keys(PAGES).join(' '))
