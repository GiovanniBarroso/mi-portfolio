// Saca las capturas reales de los proyectos que tienen `demoUrl` y las deja
// en public/resources: escritorio (1920×1280) y, si el proyecto declara
// `mobileImage`, móvil (780×1688).
//
// Uso: pnpm capture                 todos
//      pnpm capture mybalance       sólo ése
//      CAPTURE_URL=http://localhost:4173 pnpm capture mi-portfolio
//
// Requiere Playwright (pnpm dlx playwright install chromium). Después,
// `pnpm og` para que las imágenes de Open Graph usen las capturas nuevas.
import { createServer } from 'vite'
import sharp from 'sharp'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const only = process.argv.slice(2)

const vite = await createServer({
  root,
  server: { middlewareMode: true },
  appType: 'custom',
  optimizeDeps: { noDiscovery: true, include: [] },
  logLevel: 'error',
})
const { projects } = await vite.ssrLoadModule('/src/data/projects.ts')
await vite.close()

let chromium
try {
  ;({ chromium } = await import('playwright'))
} catch {
  // Instalación global (NODE_PATH): import() no la ve, require sí
  ;({ chromium } = createRequire(import.meta.url)('playwright'))
}

const targets = projects.filter(
  (p) => p.demoUrl && p.image && (!only.length || only.includes(p.slug))
)
if (!targets.length) {
  console.error('Ningún proyecto con demoUrl e image coincide.')
  process.exit(1)
}

const DESKTOP = { viewport: { width: 1440, height: 960 }, deviceScaleFactor: 4 / 3 }
const MOBILE = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true }

const browser = await chromium.launch()
let failed = 0

async function shoot(p, file, options) {
  const context = await browser.newContext({
    ...options,
    locale: 'es-ES',
    colorScheme: 'dark',
    reducedMotion: 'reduce',
  })
  const page = await context.newPage()
  try {
    const res = await page.goto(process.env.CAPTURE_URL ?? p.demoUrl, {
      waitUntil: 'load',
      timeout: 30_000,
    })
    // Un 404 o una página de error no debe acabar publicada como captura
    if (!res?.ok()) throw new Error(`respondió ${res?.status()}`)
    await page.evaluate('document.fonts.ready')
    await page.waitForTimeout(1500)
    // El aviso de cookies taparía media captura
    const notice = page.getByRole('button', { name: /^(entendido|aceptar|rechazar)$/i }).first()
    if (await notice.isVisible()) await notice.click()
    await page.waitForTimeout(800)
    const png = await page.screenshot()
    await sharp(png)
      .webp({ quality: 82 })
      .toFile(join(root, 'public/resources', file))
    console.log(`✓ ${file}`)
  } catch (e) {
    failed++
    console.error(`✗ ${p.slug}: ${e.message.split('\n')[0]}. Se conserva la captura anterior.`)
  } finally {
    await context.close()
  }
}

await Promise.all(
  targets.flatMap((p) => [
    shoot(p, p.image, DESKTOP),
    ...(p.mobileImage ? [shoot(p, p.mobileImage, MOBILE)] : []),
  ])
)
await browser.close()
process.exit(failed ? 1 : 0)
