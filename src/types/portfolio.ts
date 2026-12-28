/**
 * Tipos del contenido del portfolio. Todo lo que se pinta sale de
 * `src/data/` y se valida con estos tipos (y con los tests de
 * `src/data/__tests__`), así una errata en los datos rompe el build en
 * vez de romper la página en producción.
 */

/** Estado público de un proyecto. Se deriva de sus enlaces salvo excepción. */
export type ProjectStatus = 'production' | 'open-source' | 'private' | 'personal'

export interface Project {
  /** Identificador estable: forma la URL `/projects/<slug>` */
  slug: string
  title: string
  /** Qué es, en dos o tres palabras: "E-commerce", "Self-hosting"… */
  type: string
  /** Una frase (≤ 120 caracteres). Tarjetas, meta description y Open Graph. */
  summary: string
  /** Párrafo completo para la página de detalle */
  description: string
  /** Puntos concretos de lo que se construyó, para la página de detalle */
  highlights: string[]
  techs: string[]
  /** Captura de escritorio en public/resources (3:2, 1920×1280). Sin ella, sólo texto. */
  image?: string
  /** Captura de móvil (390×844 a 2x), si aporta algo enseñarla */
  mobileImage?: string
  demoUrl?: string | null
  repoUrl?: string | null
  /** Equipo, si no fue un trabajo individual: "Equipo de 3" */
  team?: string
  /** Dónde funciona y en qué punto está cada versión, si es más de una */
  platforms?: { name: string; status: string }[]
  /** Fuerza un estado que no se deduce de los enlaces */
  status?: ProjectStatus
}

export interface AboutData {
  achievements: string[]
}

export type SkillCategoryId = 'frontend' | 'backend' | 'mobile' | 'devops' | 'testing'

export interface SkillCategory {
  id: SkillCategoryId
  name: string
  items: string[]
}
