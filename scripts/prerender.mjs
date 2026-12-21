// Puts the rendered page HTML into dist/index.html so search engines
// see all text without running JavaScript.
import { readFile, writeFile, rm } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'

const ssrEntry = resolve('dist-ssr/entry-server.js')
const { render } = await import(pathToFileURL(ssrEntry).href)
const file = resolve('dist/index.html')
const html = await readFile(file, 'utf8')
if (!html.includes('<div id="root"></div>')) throw new Error('#root placeholder not found')
await writeFile(file, html.replace('<div id="root"></div>', `<div id="root">${render()}</div>`))
await rm('dist-ssr', { recursive: true, force: true })
console.log('prerendered dist/index.html')
