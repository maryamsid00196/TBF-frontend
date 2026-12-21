// Writes a static HTML file for every public route so crawlers that don't run
// JavaScript (GPTBot, ClaudeBot, PerplexityBot, Bing) see the full page content,
// its own title, description, canonical URL and JSON-LD. Also writes 404.html,
// an empty app shell for client-only routes (/admin) and sitemap.xml.
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const ssrDir = join(root, 'dist-ssr')

const { render, getPageMeta, PRERENDER_PATHS, SITE_URL } = await import(
  pathToFileURL(join(ssrDir, 'entry-server.js')).href
)

// Each pre-rendered page needs a rewrite in vercel.json (/about -> /about.html).
// Unknown paths have none, so Vercel serves 404.html with a real 404 status.
const vercel = JSON.parse(await readFile(join(root, 'vercel.json'), 'utf8'))
const rewritten = new Set((vercel.rewrites ?? []).map((r) => r.source))
const missing = PRERENDER_PATHS.filter((p) => p !== '/' && !rewritten.has(p))
if (missing.length) throw new Error(`Add these routes to "rewrites" in vercel.json: ${missing.join(', ')}`)

const template = await readFile(join(dist, 'index.html'), 'utf8')
if (!template.includes('<!--app-html-->')) throw new Error('index.html is missing the <!--app-html--> marker')

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
// Keep "</script>" sequences inside JSON from closing the tag early.
const ldJson = (data) => JSON.stringify(data).replace(/</g, '\\u003c')

function page(meta, appHtml) {
  const url = `${SITE_URL}${meta.path === '/' ? '/' : meta.path}`
  const head = [
    `<meta name="robots" content="${meta.noindex ? 'noindex, follow' : 'index, follow'}" />`,
    meta.noindex ? '' : `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Time Business Group" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta name="twitter:card" content="summary" />`,
    meta.jsonLd.length ? `<script type="application/ld+json" id="page-ld">${ldJson(meta.jsonLd)}</script>` : '',
  ]
    .filter(Boolean)
    .map((l) => `    ${l}`)
    .join('\n')

  return template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(meta.title)}</title>`)
    .replace(/<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${esc(meta.description)}" />`)
    .replace('</head>', `${head}\n  </head>`)
    .replace('<!--app-html-->', appHtml)
}

async function write(file, html) {
  const out = join(dist, file)
  await mkdir(dirname(out), { recursive: true })
  await writeFile(out, html)
  console.log(`prerendered ${file}`)
}

// Empty shell for client-only routes such as /admin (rewritten to /app-shell in vercel.json).
await write(
  'app-shell.html',
  template.replace('<!--app-html-->', '').replace('</head>', '    <meta name="robots" content="noindex, nofollow" />\n  </head>'),
)

for (const path of PRERENDER_PATHS) {
  const html = page(getPageMeta(path), render(path))
  await write(path === '/' ? 'index.html' : `${path.slice(1)}.html`, html)
}

await write('404.html', page(getPageMeta('/404'), render('/404')))

const today = new Date().toISOString().slice(0, 10)
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${PRERENDER_PATHS.map((p) => `  <url><loc>${SITE_URL}${p === '/' ? '/' : p}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`
await write('sitemap.xml', sitemap)

await rm(ssrDir, { recursive: true, force: true })
