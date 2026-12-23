import { readFile, writeFile, rm } from 'node:fs/promises'
import { renderHomepage } from '../.prerender/prerender.js'

// Generate the static homepage from the same React tree used at runtime.
// No duplicated project/experience content and no server needed in production.
const index = new URL('../dist/index.html', import.meta.url)
const html = await readFile(index, 'utf8')
const marker = '<div id="root"></div>'
if (!html.includes(marker)) throw new Error('Prerender: root marker not found')
await writeFile(index, html.replace(marker, () => '<div id="root">' + renderHomepage() + '</div>'))
await rm(new URL('../.prerender/', import.meta.url), { recursive: true, force: true })
console.log('Prerendered homepage with project and experience content.')
