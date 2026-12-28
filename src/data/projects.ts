import type { Project } from '../types/portfolio'

/**
 * Proyectos, en el orden en que se muestran. Para añadir uno:
 * 1. Entrada aquí. El slug forma la URL `/projects/<slug>`.
 * 2. `pnpm capture <slug>` saca las capturas reales de su `demoUrl`. Si no
 *    tiene interfaz que enseñar, se deja sin `image` y sale en la lista
 *    de texto: mejor eso que una maqueta inventada.
 * 3. `pnpm og` genera su imagen de Open Graph.
 * 4. `pnpm test` comprueba que no falta nada.
 */
export const projects: Project[] = [
  {
    slug: 'mybalance',
    title: 'MyBalance',
    type: 'Producto propio',
    summary:
      'App de entreno con una meta y una fecha: web en producción, Android en prueba cerrada e iOS en TestFlight.',
    description:
      'MyBalance le pone fecha a tu meta, te dice qué peso poner cada día y mide cada entreno contra ella. Montas tus rutinas o eliges un plan, entrenas con la sesión en vivo —también sin cobertura— y la app detecta qué se ha estancado y si llegas a tiempo. La web, en Next.js y Supabase, es la fuente de verdad: publica una API versionada y un contrato (OpenAPI, colores y vectores de prueba) del que salen las apps nativas de Android, en Kotlin y Jetpack Compose, y de iOS, en SwiftUI.',
    highlights: [
      'Sesión en vivo con descansos, superseries y dropsets que se empieza, se sigue y se termina sin conexión.',
      'Chascas, un asistente sin IA: prepara la sesión del día con el peso de cada ejercicio calculado sobre tu historial y avisa de los estancamientos.',
      'Comprobar técnica: análisis de vídeo con MediaPipe en el propio dispositivo; el vídeo nunca se sube.',
      'Un contrato compartido por las tres plataformas: de él se generan el cliente de la API y los colores, y los mismos vectores de prueba validan las reglas en TypeScript, Kotlin y Swift.',
      'Android con widgets, Health Connect y app para Wear OS; iOS con widgets, Live Activity y HealthKit.',
      'Amigos con ranking semanal, feed con fotos y rutinas compartidas, con control de lo que ve cada uno.',
      'Supabase con seguridad por filas (RLS), notificaciones push, Sentry y pruebas automáticas de responsive, contraste y accesibilidad.',
    ],
    techs: [
      'Next.js 16',
      'React 19',
      'TypeScript',
      'Supabase',
      'Kotlin',
      'SwiftUI',
      'PostgreSQL',
      'Tailwind CSS v4',
      'Jetpack Compose',
      'Wear OS',
      'MediaPipe',
      'shadcn/ui',
      'PWA',
      'Sentry',
      'Vitest',
    ],
    platforms: [
      { name: 'Web (PWA)', status: 'En producción' },
      { name: 'Android y Wear OS', status: 'Prueba cerrada en Google Play' },
      { name: 'iOS', status: 'En TestFlight' },
    ],
    image: 'mybalance.webp',
    mobileImage: 'mybalance-movil.webp',
    demoUrl: 'https://www.my-balance.co',
    repoUrl: null,
  },
  {
    slug: 'cosas-d-casa',
    title: 'Cosas D Casa',
    type: 'E-commerce',
    summary:
      'Tienda online en producción con cobros reales: Stripe, reembolsos, facturación y panel de gestión.',
    description:
      'E-commerce en producción con cobros reales. Checkout con Stripe y webhooks idempotentes que controlan el stock, reembolsos totales y parciales desde el panel, facturación en PDF y emails transaccionales con Resend. Panel de administración con Magic Link, métricas de ventas, avisos de stock, tareas cron y suite de tests con Vitest sobre las rutas críticas de pago.',
    highlights: [
      'Checkout con Stripe y webhooks idempotentes que controlan el stock.',
      'Compra sin crear cuenta y seguimiento del pedido con un enlace firmado que llega por email.',
      'Reembolsos totales y parciales lanzados desde el propio panel.',
      'Facturas en PDF y emails transaccionales con Resend.',
      'Panel de administración con Magic Link, métricas de ventas, avisos de stock y tareas cron.',
      'Unos 320 tests con Vitest, con especial atención a las rutas de pago.',
    ],
    techs: [
      'Next.js 15',
      'React 19',
      'TypeScript',
      'Stripe',
      'Supabase',
      'Resend',
      'Tailwind CSS v4',
      'Vitest',
      'PWA',
    ],
    image: 'cosas-d-casa.webp',
    demoUrl: 'https://cosas-d-casa.com',
    repoUrl: null,
  },
  {
    slug: 'mi-portfolio',
    title: 'Mi Portfolio',
    type: 'Sitio personal',
    summary:
      'Este mismo sitio: Vue 3, TypeScript y Tailwind CSS 4, con SEO por página, PWA y CI/CD.',
    description:
      'Portfolio personal desarrollado con Vue 3, TypeScript y Tailwind CSS 4. Cada ruta se publica con su propio HTML, metadatos Open Graph y datos estructurados, así que los buscadores y las redes sociales ven el contenido correcto sin ejecutar JavaScript. Incluye modo oscuro sin parpadeo, PWA instalable y un pipeline de CI/CD en GitHub Actions con lint, tests y despliegue en GitHub Pages.',
    highlights: [
      'HTML, Open Graph y datos estructurados generados por ruta durante el build.',
      'Modo oscuro sin parpadeo y animaciones que respetan prefers-reduced-motion.',
      'PWA instalable con caché offline de la interfaz.',
      'CI/CD en GitHub Actions: lint, formato, tests, typecheck y despliegue en GitHub Pages.',
    ],
    techs: ['Vue 3', 'TypeScript', 'Tailwind CSS v4', 'Vite 7', 'Vitest', 'PWA', 'Unhead'],
    image: 'mi-portfolio.webp',
    demoUrl: 'https://giovannibarroso.com',
    repoUrl: 'https://github.com/GiovanniBarroso/mi-portfolio',
  },
  {
    slug: 'analytics-umami',
    title: 'Analytics Umami',
    type: 'Self-hosting',
    summary: 'Analítica web autoalojada y sin cookies para mis proyectos, desplegada en Vercel.',
    description:
      'Instancia autoalojada de Umami Analytics desplegada en Vercel para medir el tráfico de proyectos propios como Cosas D Casa. Analítica sin cookies y respetuosa con el RGPD, con eventos personalizados y consulta de métricas vía API.',
    highlights: [
      'Instancia propia de Umami desplegada en Vercel sobre PostgreSQL.',
      'Mide el tráfico de proyectos propios como Cosas D Casa.',
      'Analítica sin cookies y respetuosa con el RGPD, con eventos personalizados y consulta por API.',
    ],
    techs: ['Umami', 'Next.js', 'PostgreSQL', 'Vercel', 'Self-hosting', 'RGPD'],
    demoUrl: null,
    repoUrl: 'https://github.com/GiovanniBarroso/analytics-umami',
    status: 'personal',
  },
  {
    slug: 'pi-hole',
    title: 'Pi-hole en Raspberry Pi',
    type: 'Infraestructura',
    summary:
      'Bloqueador de publicidad para toda la red con Pi-hole y DNS local en una Raspberry Pi.',
    description:
      'Implementación de Pi-hole en una Raspberry Pi 3B v2.0 como bloqueador de publicidad a nivel de red. Configuración de DNS local, ajuste de rendimiento y mantenimiento del sistema.',
    highlights: [
      'Pi-hole sobre una Raspberry Pi 3B v2.0 como bloqueador de publicidad para toda la red.',
      'Configuración de DNS local.',
      'Ajuste de rendimiento y mantenimiento del sistema.',
    ],
    techs: ['Raspberry Pi', 'Pi-hole', 'Linux', 'Redes LAN', 'DNS'],
    demoUrl: null,
    repoUrl: null,
    status: 'personal',
  },
]

/** Proyectos que abren la portada, en este orden. Necesitan captura. */
export const FEATURED_SLUGS = ['mybalance', 'cosas-d-casa'] as const
