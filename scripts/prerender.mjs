import { mkdir, readFile, writeFile, rm } from 'node:fs/promises'
import { basePath, pageRoutes, renderPage } from '../.prerender/prerender.js'

const dist = new URL('../dist/', import.meta.url)
const template = await readFile(new URL('index.html', dist), 'utf8')
const marker = '<div id="root"></div>'
if (!template.includes(marker)) throw new Error('Prerender: root marker not found')

// SITE_URL is optional for future domain migrations. The confirmed canonical
// host is deliberately independent of ephemeral Vercel preview URLs.
const site = new URL(process.env.SITE_URL || 'https://www.pritamahanta.com')
if (site.protocol !== 'https:' || site.username || site.password || site.search || site.hash || site.pathname !== basePath) {
  throw new Error('SITE_URL must be an HTTPS site URL matching the application base path')
}
const preview = process.env.VERCEL_ENV === 'preview'
const escape = value => value.replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[character])
const absolute = path => new URL(path, site).href
const image = absolute(basePath + 'social-preview.jpg')
const urls = []

for (const route of pageRoutes) {
  const page = renderPage(route)
  const notFound = route === 'not-found'
  const canonical = absolute(page.path)
  const meta = [
    '<title>' + escape(page.title) + '</title>',
    '<meta name="description" content="' + escape(page.description) + '" />',
    '<meta property="og:type" content="' + page.type + '" />',
    '<meta property="og:title" content="' + escape(page.title) + '" />',
    '<meta property="og:description" content="' + escape(page.description) + '" />',
    ...(notFound ? [] : [
      '<link rel="canonical" href="' + escape(canonical) + '" />',
      '<meta property="og:url" content="' + escape(canonical) + '" />',
      '<meta property="og:image" content="' + escape(image) + '" />',
      '<meta property="og:image:width" content="1200" />',
      '<meta property="og:image:height" content="630" />',
      '<meta property="og:image:alt" content="Pritam Mahanta — software engineer, with a sculptural metallic form." />',
      '<meta name="twitter:card" content="summary_large_image" />',
      '<meta name="twitter:title" content="' + escape(page.title) + '" />',
      '<meta name="twitter:description" content="' + escape(page.description) + '" />',
      '<meta name="twitter:image" content="' + escape(image) + '" />',
    ]),
    ...(preview || notFound ? ['<meta name="robots" content="noindex, follow" />'] : []),
  ].join('\n    ')

  // Keep metadata single-valued. Structured Person data belongs on the home page.
  let html = template
    .replace(/<title>[^<]*<\/title>/, '')
    .replace(/\s*<meta (?:name="(?:description|twitter:card)"|property="og:(?:type|title|description)")[^>]*>/g, '')
    .replace('</head>', () => '    ' + meta + '\n  </head>')
    .replace(marker, () => '<div id="root" data-route="' + route + '">' + page.markup + '</div>')
  if (route !== 'home') html = html.replace(/\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/, '')

  const relative = page.path.slice(basePath.length)
  const filename = relative.endsWith('.html') ? relative : relative + 'index.html'
  const target = new URL(filename, dist)
  await mkdir(new URL('./', target), { recursive: true })
  await writeFile(target, html)
  if (!notFound) urls.push(canonical)
}

const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  urls.map(url => '  <url><loc>' + escape(url) + '</loc></url>').join('\n') + '\n</urlset>\n'
await writeFile(new URL('sitemap.xml', dist), sitemap)
await writeFile(new URL('robots.txt', dist), preview
  ? 'User-agent: *\nDisallow: /\n'
  : 'User-agent: *\nAllow: /\nSitemap: ' + absolute(basePath + 'sitemap.xml') + '\n')
await rm(new URL('../.prerender/', import.meta.url), { recursive: true, force: true })
console.log('Prerendered ' + pageRoutes.length + ' pages, sitemap and robots.txt for ' + site.href)
