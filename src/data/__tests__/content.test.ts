import { existsSync, readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import { describe, expect, it } from 'vitest'
import { FEATURED_SLUGS, projects } from '@/data/projects'
import { skillCategories } from '@/data/skills'
import { featuredProjects, projectNeighbors, projectStatus, techUsage } from '@/utils/project'
import { techFamily } from '@/utils/tech'

const publicDir = fileURLToPath(new URL('../../../public/', import.meta.url))

describe('proyectos', () => {
  it('tienen slugs únicos y aptos para URL', () => {
    const slugs = projects.map((p) => p.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
    for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/)
  })

  it.each(projects.map((p) => [p.slug, p] as const))('%s: campos completos', (_slug, p) => {
    expect(p.title.trim()).not.toBe('')
    expect(p.type.trim()).not.toBe('')
    expect(p.summary.length).toBeGreaterThan(30)
    expect(p.summary.length).toBeLessThanOrEqual(120)
    expect(p.description.length).toBeGreaterThan(p.summary.length)
    expect(p.highlights.length).toBeGreaterThanOrEqual(2)
    expect(p.techs.length).toBeGreaterThanOrEqual(3)
    expect(new Set(p.techs).size).toBe(p.techs.length)
    for (const url of [p.demoUrl, p.repoUrl]) if (url) expect(url).toMatch(/^https:\/\//)
  })

  const images = projects.flatMap((p) => [
    ...(p.image ? [[p.image, 1920, 1280] as const] : []),
    ...(p.mobileImage ? [[p.mobileImage, 780, 1688] as const] : []),
  ])
  it.each(images)('%s: existe, es WebP y mide %i×%i', async (image, w, h) => {
    // Si falla: `pnpm capture` la vuelve a sacar de la web del proyecto
    const file = `${publicDir}resources/${image}`
    expect(existsSync(file), file).toBe(true)
    const { width, height, format } = await sharp(file).metadata()
    expect([format, width, height]).toEqual(['webp', w, h])
  })

  it('no quedan capturas huérfanas en public/resources', () => {
    expect(readdirSync(`${publicDir}resources`).sort()).toEqual(images.map(([f]) => f).sort())
  })

  it.each(projects.map((p) => [p.slug] as const))('%s: tiene imagen Open Graph', (slug) => {
    // Si falla: `pnpm og` regenera las imágenes de public/og/
    expect(existsSync(`${publicDir}og/${slug}.jpg`)).toBe(true)
  })

  it('los destacados existen y no se repiten', () => {
    expect(new Set(FEATURED_SLUGS).size).toBe(FEATURED_SLUGS.length)
    expect(featuredProjects.map((p) => p.slug)).toEqual([...FEATURED_SLUGS])
    for (const p of featuredProjects) expect(p.image, `${p.slug} necesita captura`).toBeTruthy()
  })

  it('el estado se deduce de los enlaces salvo excepción explícita', () => {
    const p = { ...projects[0], status: undefined, demoUrl: null, repoUrl: null }
    expect(projectStatus(p)).toBe('private')
    expect(projectStatus({ ...p, repoUrl: 'https://x.dev' })).toBe('open-source')
    expect(projectStatus({ ...p, repoUrl: 'https://x.dev', demoUrl: 'https://x.dev' })).toBe(
      'production'
    )
    expect(projectStatus({ ...p, repoUrl: 'https://x.dev', status: 'personal' })).toBe('personal')
  })

  it('anterior/siguiente da la vuelta a la lista', () => {
    const first = projects[0].slug
    const last = projects[projects.length - 1]
    expect(projectNeighbors(first)?.prev.slug).toBe(last.slug)
    expect(projectNeighbors(last.slug)?.next.slug).toBe(first)
    expect(projectNeighbors('no-existe')).toBeNull()
  })
})

describe('tecnologías', () => {
  it.each([
    ['Next.js 16', 'Next.js'],
    ['Next.js 15', 'Next.js'],
    ['Tailwind CSS v4', 'Tailwind CSS'],
    ['Tailwind', 'Tailwind CSS'],
    ['Vue 3', 'Vue'],
    ['Node.js (Express)', 'Node.js'],
    ['Laravel 10', 'Laravel'],
    ['HTML5', 'HTML5'],
    ['Raspberry Pi', 'Raspberry Pi'],
  ])('%s → %s', (input, family) => {
    expect(techFamily(input)).toBe(family)
  })

  it('agrupa versiones distintas en una misma familia', () => {
    const usage = techUsage()
    expect(usage.get('Next.js')).toBeGreaterThanOrEqual(3)
    expect(usage.has('Next.js 15')).toBe(false)
  })
})

describe('skills', () => {
  it('no repiten tecnologías entre áreas ni dentro de un área', () => {
    const all = skillCategories.flatMap((c) => c.items.map(techFamily))
    expect(new Set(all).size).toBe(all.length)
  })

  it('las que aparecen en proyectos se escriben igual que en ellos', () => {
    // Al menos las principales deben cruzarse; si no, el enlace a proyectos desaparece
    const usage = techUsage()
    for (const s of ['TypeScript', 'Next.js', 'Supabase', 'Vue 3', 'Tailwind CSS', 'PWA']) {
      expect(usage.get(techFamily(s)), s).toBeGreaterThan(0)
    }
  })
})
