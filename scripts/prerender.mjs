import { readFile, writeFile, mkdir } from 'node:fs/promises'
import path from 'node:path'
import { render, routes, metadata, artworks, artworkUrl } from '../.server/entry-server.js'

const template = await readFile('dist/index.html', 'utf8')
const escape = (value) => value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const siteUrl = (process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : '')).replace(/\/$/, '')
for (const route of routes) {
  const { title, description } = metadata(route)
  const art = artworks.find(item => artworkUrl(item) === route)
  const structuredData = art ? [{ '@context': 'https://schema.org', '@type': 'Person', name: 'Marcos A. DeJesus', jobTitle: 'Artist', affiliation: { '@type': 'CollegeOrUniversity', name: 'Monmouth University' }, sameAs: ['https://www.instagram.com/magicmarcos.art/' ] }, { '@context': 'https://schema.org', '@type': 'VisualArtwork', name: art.title, artist: { '@type': 'Person', name: 'Marcos A. DeJesus' }, artform: art.medium, description: art.description, ...(art.year ? { dateCreated: art.year } : {}), ...(art.materials ? { artMedium: art.materials } : {}) }] : null
  const html = template
    .replace(/<title>[^<]*<\/title>/, `<title>${escape(title)}</title>`)
    .replace('</head>', `<meta name="description" content="${escape(description)}" />${siteUrl ? `<link rel="canonical" href="${siteUrl}${route}" />` : ''}${structuredData ? `<script type="application/ld+json">${JSON.stringify(structuredData).replaceAll('<', '\\u003c')}</script>` : ''}${route === '/work/ceramics/' ? '<meta name="robots" content="noindex, follow" />' : ''}<meta property="og:type" content="website" /><meta property="og:title" content="${escape(title)}" /><meta property="og:description" content="${escape(description)}" /></head>`)
    .replace('<div id="root"></div>', `<div id="root">${render(route)}</div>`)
  const dir = path.join('dist', route)
  await mkdir(dir, { recursive: true })
  await writeFile(path.join(dir, 'index.html'), html)
}
await writeFile('dist/404.html', template.replace(/<title>[^<]*<\/title>/, '<title>Page not found — Marcos A. DeJesus</title>').replace('</head>', '<meta name="robots" content="noindex" /></head>').replace('<div id="root"></div>', `<div id="root">${render('/missing/')}</div>`))
console.log(`Pre-rendered ${routes.length} pages.`)
if (siteUrl) {
  const urls = routes.filter(route => route !== '/work/ceramics/').map(route => `  <url><loc>${siteUrl}${route}</loc></url>`).join('\n')
  await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
  await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\n`)
  console.log(`Wrote canonical URLs and sitemap for ${siteUrl}.`)
}
