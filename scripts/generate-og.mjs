// Genera las imágenes Open Graph (1200×630) de public/og/ a partir de los
// datos del portfolio: una general (default.jpg) y una por proyecto.
//
// Uso: pnpm og            (requiere Playwright: pnpm dlx playwright install chromium)
//
// Las imágenes se versionan en el repo, así que sólo hace falta ejecutarlo
// al añadir o cambiar un proyecto. Los tests avisan si falta alguna.
import { createServer } from 'vite'
import { readFileSync, mkdirSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
// La fuente va incrustada: una página creada con setContent no puede leer file://
const fontUrl =
  'data:font/woff2;base64,' +
  readFileSync(join(root, 'public/fonts/archivo/ArchivoVariable.woff2')).toString('base64')
const esc = (s) =>
  String(s).replace(
    /[&<>"]/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]
  )

const base = `
@font-face { font-family: Archivo; src: url('${fontUrl}') format('woff2'); font-weight: 100 900; font-stretch: 62% 125%; }
* { box-sizing: border-box; margin: 0; padding: 0; }
html, body { width: 1200px; height: 630px; }
body { font-family: Archivo, sans-serif; background: #151513; color: #f4f4ef; position: relative; overflow: hidden;
  border-bottom: 16px solid #f2b632; -webkit-font-smoothing: antialiased; }
h1 { font-stretch: 114%; font-weight: 700; letter-spacing: -0.015em; line-height: 1.05; text-wrap: balance; }
p { color: #b5b5ab; line-height: 1.4; }
.foot { position: absolute; left: 72px; bottom: 48px; font-size: 24px; font-weight: 600; color: #f4f4ef; }
`

const dataUri = (file, type) =>
  `data:image/${type};base64,` + readFileSync(join(root, 'public', file)).toString('base64')

const personHtml = (j) => `<!doctype html><html><head><style>${base}
  h1 { position: absolute; left: 72px; top: 72px; width: 700px; font-size: 68px; }
  p { position: absolute; left: 72px; bottom: 100px; font-size: 28px; }
  img { position: absolute; right: 72px; top: 72px; width: 320px; height: 320px; border-radius: 16px; }
  </style></head><body><h1>${esc(j.title)}</h1><p>${esc(j.summary)}</p>
  <img src="${dataUri('profile.jpg', 'jpeg')}"><div class="foot">giovannibarroso.dev</div></body></html>`

// Con captura: texto a la izquierda y la web real a la derecha. Sin ella, sólo texto.
const projectHtml = (j) => `<!doctype html><html><head><style>${base}
  .text { position: absolute; left: 72px; top: 72px; width: ${j.image ? 470 : 1000}px; }
  h1 { font-size: ${j.image ? 60 : 92}px; }
  p { margin-top: 24px; font-size: ${j.image ? 27 : 36}px; }
  img { position: absolute; left: 600px; top: 72px; width: 760px; border-radius: 14px; border: 1px solid #57574f; }
  </style></head><body><div class="text"><h1>${esc(j.title)}</h1><p>${esc(j.summary)}</p></div>
  ${j.image ? `<img src="${dataUri(`resources/${j.image}`, 'webp')}">` : ''}
  <div class="foot">Giovanni Barroso</div></body></html>`

// Los datos son TypeScript: se cargan con el propio Vite
const vite = await createServer({
  root,
  server: { middlewareMode: true },
  appType: 'custom',
  optimizeDeps: { noDiscovery: true, include: [] },
  logLevel: 'error',
})
const { projects } = await vite.ssrLoadModule('/src/data/projects.ts')
const { site } = await vite.ssrLoadModule('/src/data/site.ts')
await vite.close()

const jobs = [
  {
    kind: 'person',
    out: 'public/og/default.jpg',
    title: 'Hago productos web y móviles, de la base de datos a la pantalla.',
    summary: `${site.name}, ${site.role.toLowerCase()} en ${site.city}`,
  },
  ...projects.map((p) => ({
    kind: 'project',
    out: `public/og/${p.slug}.jpg`,
    image: p.image,
    title: p.title,
    summary: p.summary,
  })),
]

let chromium
try {
  ;({ chromium } = await import('playwright'))
} catch {
  try {
    // Instalación global (NODE_PATH): import() no la ve, require sí
    ;({ chromium } = createRequire(import.meta.url)('playwright'))
  } catch {
    console.error('Falta Playwright. Instálalo con: pnpm dlx playwright install chromium')
    process.exit(1)
  }
}

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 })
for (const job of jobs) {
  await page.setContent(job.kind === 'person' ? personHtml(job) : projectHtml(job), {
    waitUntil: 'load',
  })
  await page.evaluate(() => document.fonts.ready)
  const out = join(root, job.out)
  mkdirSync(dirname(out), { recursive: true })
  await page.screenshot({ path: out, type: 'jpeg', quality: 86 })
  console.log(`✓ ${job.out}`)
}
await browser.close()
