<template>
  <div>
    <!-- Portada: el albero a sangre, por debajo del navbar (que se tiñe igual) -->
    <section
      data-hero
      class="on-accent -mt-[var(--nav-h)] overflow-hidden pb-14 pt-[calc(var(--nav-h)+1.5rem)] lg:pb-20 lg:pt-[calc(var(--nav-h)+3rem)]"
    >
      <div class="shell grid items-center gap-x-10 gap-y-5 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <h1 class="hero-title text-fg">De la base <br />de datos a <br />la pantalla.</h1>
          <div class="mt-6 flex items-center gap-4 lg:mt-9 lg:gap-6">
            <img
              :src="asset('profile.jpg')"
              alt="Giovanni Barroso sonriendo, al aire libre"
              width="512"
              height="512"
              decoding="async"
              class="h-20 w-20 shrink-0 rounded-full object-cover object-top lg:h-28 lg:w-28"
            />
            <p class="max-w-[34ch] text-fluid-base leading-snug text-fg lg:leading-normal">
              Soy {{ site.firstName }}, desarrollador
              <span class="whitespace-nowrap">full-stack</span> en {{ site.city }}. Hago productos
              web y móviles enteros.
            </p>
          </div>
          <div class="mt-6 grid grid-cols-2 gap-3 sm:flex lg:mt-9">
            <RouterLink to="/projects" class="btn btn-lg max-sm:px-3">Ver proyectos</RouterLink>
            <RouterLink to="/contact" class="btn-outline btn-lg max-sm:px-3">Escríbeme</RouterLink>
          </div>
          <Availability detail class="mt-5" />
        </div>
        <LayerStack />
      </div>
    </section>

    <section class="shell py-[clamp(3.5rem,8vw,7rem)]" aria-labelledby="work-title">
      <h2 id="work-title" class="sr-only">Proyectos destacados</h2>
      <ul class="space-y-[clamp(4rem,9vw,7rem)]">
        <li v-for="p in featuredProjects" :key="p.slug">
          <ProjectCard :project="p" large />
        </li>
      </ul>
      <p class="mt-16">
        <RouterLink to="/projects" class="link">Ver todos los proyectos</RouterLink>
      </p>
    </section>

    <section class="border-t border-hair bg-bg-subtle" aria-labelledby="stack-title">
      <div class="shell section grid gap-10 lg:grid-cols-[1fr_2fr]">
        <div>
          <h2 id="stack-title" class="text-fluid-xl font-bold text-fg">Con qué trabajo</h2>
          <p class="mt-4 text-fg-muted">
            Lo que uso a diario.
            <RouterLink to="/skills" class="link">Aquí está la lista entera</RouterLink>, con los
            proyectos donde he usado cada cosa.
          </p>
        </div>
        <dl class="divide-y divide-hair border-y border-hair">
          <div
            v-for="s in stack"
            :key="s.area"
            class="grid gap-x-8 gap-y-1 py-5 sm:grid-cols-[9rem_1fr]"
          >
            <dt class="font-semibold text-fg">{{ s.area }}</dt>
            <dd class="text-fg-muted">{{ s.text }}</dd>
          </div>
        </dl>
      </div>
    </section>

    <CtaPanel />
  </div>
</template>

<script setup lang="ts">
import Availability from '@/components/common/Availability.vue'
import CtaPanel from '@/components/common/CtaPanel.vue'
import ProjectCard from '@/components/common/ProjectCard.vue'
import LayerStack from '@/components/home/LayerStack.vue'
import { site } from '@/data/site'
import { featuredProjects } from '@/utils/project'
import { asset } from '@/utils/asset'
import { useSeo } from '@/composables/useSeo'
import { PAGES } from '@/config/seo'

useSeo(PAGES.home)

const stack = [
  { area: 'Interfaz', text: 'TypeScript, React y Next.js, Vue 3, Tailwind CSS' },
  { area: 'Servidor y datos', text: 'Supabase, PostgreSQL, NestJS, Prisma, Stripe' },
  { area: 'Móvil', text: 'Kotlin y Jetpack Compose, Wear OS, SwiftUI, PWA' },
  { area: 'Entrega', text: 'Vitest, GitHub Actions, Docker, Vercel, Sentry' },
]
</script>

<style scoped>
/* Tres líneas fijas: el tamaño sale del ancho para que llenen la pantalla
   en cualquier móvil sin partir palabras */
.hero-title {
  font-size: clamp(2.5rem, 15.8vw, 5.5rem);
  font-weight: 800;
  font-stretch: 108%;
  letter-spacing: -0.035em;
  line-height: 0.98;
  text-wrap: nowrap;
}
@media (min-width: 1024px) {
  .hero-title {
    font-size: clamp(4.5rem, 7.4vw, 6.5rem);
  }
}
</style>
