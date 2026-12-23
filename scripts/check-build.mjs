import assert from 'node:assert/strict'
import { readFile, stat } from 'node:fs/promises'

const dist = new URL('../dist/', import.meta.url)
const read = file => readFile(new URL(file, dist), 'utf8')
const sitemap = await read('sitemap.xml')
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => new URL(match[1]))
assert.ok(urls.length >= 2, 'Sitemap must list homepage and project pages')
assert.equal(new Set(urls.map(String)).size, urls.length, 'No duplicate sitemap URLs')
const home = urls[0]
assert.equal(home.pathname, '/')
for (const url of urls) {
  assert.equal(url.origin, home.origin)
  assert.ok(url.pathname.endsWith('/'))
  assert.ok(!url.hash)
  const html = await read(url.pathname.slice(1) + 'index.html')
  assert.equal((html.match(/<h1\b/g) || []).length, 1, 'Single static H1: ' + url.pathname)
  assert.equal((html.match(/<title>/g) || []).length, 1)
  assert.equal((html.match(/name="description"/g) || []).length, 1)
  assert.ok(html.includes('rel="canonical" href="' + url.href + '"'))
  assert.ok(html.includes('property="og:url" content="' + url.href + '"'))
  assert.ok(html.includes('property="og:image" content="' + new URL('/social-preview.jpg', home).href + '"'))
  // Ensure each internal HTML asset/link has a corresponding static file and
  // clean URLs can be opened by a browser without client-side routing.
  const paths = [...html.matchAll(/(?:href|src)="(\/(?!\/)[^"#?]*)/g)].map(match => match[1])
  for (const path of new Set(paths)) {
    const file = path.endsWith('/') ? path.slice(1) + 'index.html' : path.slice(1)
    assert.ok((await stat(new URL(file, dist))).isFile(), 'Missing built asset: ' + path)
  }
  if (process.env.VERCEL_ENV === 'preview') assert.ok(html.includes('content="noindex, follow"'))
}

const missing = await read('404.html')
assert.ok(missing.includes('content="noindex, follow"'))
assert.ok(!missing.includes('rel="canonical"'))
assert.ok(!sitemap.includes('404.html'))
const robots = await read('robots.txt')
if (process.env.VERCEL_ENV === 'preview') assert.ok(robots.includes('Disallow: /'))
else assert.ok(robots.includes('Sitemap: ' + new URL('/sitemap.xml', home).href))
assert.ok((await stat(new URL('social-preview.jpg', dist))).size > 0)
console.log('Verified static HTML, canonical/social metadata, links, sitemap, robots and 404 for ' + urls.length + ' indexable pages.')
