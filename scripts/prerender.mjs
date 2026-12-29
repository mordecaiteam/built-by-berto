// Renders every route to full HTML after `vite build`, then writes sitemap.xml, robots.txt and llms.txt.
// Pages are written as dist/<route>.html so /services is served without a trailing slash on common static hosts.
import { readFile, rm, writeFile } from 'node:fs/promises'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const dist = root + 'dist/'
const { render, pageFor, business: b, reviewsAreSamples } = await import(pathToFileURL(root + 'dist-ssr/entry-server.js').href)
if (reviewsAreSamples && !b.noindex) throw new Error('src/data/reviews.js still holds sample reviews. Replace them before turning noindex off.')
const template = await readFile(dist + 'index.html', 'utf8')

const escape = (value) => String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'AutoWash',
  name: b.fullName,
  url: b.siteUrl + '/',
  image: b.siteUrl + '/og-image.jpg',
  logo: b.siteUrl + '/apple-touch-icon.png',
  telephone: b.phoneE164,
  address: { '@type': 'PostalAddress', addressLocality: b.city, addressRegion: b.region, addressCountry: 'US' },
  areaServed: b.boroughs,
  makesOffer: b.packages.map((entry) => ({ '@type': 'Offer', name: entry.name + ' detail', priceSpecification: { '@type': 'PriceSpecification', minPrice: Math.min(...Object.values(entry.prices)), priceCurrency: 'USD' } })),
  sameAs: [b.instagram, b.tiktok],
}

function head(page) {
  const url = page.path ? b.siteUrl + page.path : null
  return [
    `<title>${escape(page.title)}</title>`,
    `<meta name="description" content="${escape(page.description)}">`,
    b.noindex && '<meta name="robots" content="noindex">',
    url && `<link rel="canonical" href="${url}">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:site_name" content="${escape(b.name)}">`,
    `<meta property="og:title" content="${escape(page.title)}">`,
    `<meta property="og:description" content="${escape(page.description)}">`,
    url && `<meta property="og:url" content="${url}">`,
    `<meta property="og:image" content="${b.siteUrl}/og-image.jpg">`,
    `<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<script type="application/ld+json">${JSON.stringify(structuredData).replace(/</g, '\\u003c')}</script>`,
  ].filter(Boolean).join('\n')
}

function page(url) {
  return template.replace('<!--head-->', head(pageFor(url))).replace('<!--app-->', render(url))
}

for (const { path } of b.pages) {
  await writeFile(dist + (path === '/' ? 'index' : path.slice(1)) + '.html', page(path))
}
await writeFile(dist + '404.html', page('/404'))

await writeFile(dist + 'sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${b.pages.map(({ path }) => `  <url><loc>${b.siteUrl}${path}</loc></url>`).join('\n')}
</urlset>
`)

// Crawling stays allowed while noindex is on, so search engines can read the noindex tag.
await writeFile(dist + 'robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${b.siteUrl}/sitemap.xml\n`)

await writeFile(dist + 'llms.txt', `# ${b.fullName}

> ${b.tagline}. Berto travels to the customer and brings power and water.

- Phone and text: ${b.phone}
- Service area: ${b.boroughs.join(', ')}. ${b.outsideNote}
- Pricing: ${b.priceNote}

## Packages
${b.packages.map((entry) => `- ${entry.name}: ${b.vehicles.map(({ id, label }) => `${label} ${entry.from ? 'from ' : ''}$${entry.prices[id]}`).join(', ')}. ${entry.includes.join(', ')}.`).join('\n')}

## Services
${b.services.map((item) => `- ${item}`).join('\n')}

## Pages
${b.pages.map(({ path, title, description }) => `- [${title}](${b.siteUrl}${path}): ${description}`).join('\n')}
`)

await rm(root + 'dist-ssr', { recursive: true, force: true })
console.log(`Prerendered ${b.pages.length} pages and 404.html`)
