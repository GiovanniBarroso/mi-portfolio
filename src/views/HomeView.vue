<template>
  <div>
    <section
      class="shell grid items-end gap-x-14 gap-y-10 pb-16 pt-14 md:grid-cols-[1fr_auto] lg:pb-20 lg:pt-20"
    >
      <div>
        <h1 class="max-w-[17ch] text-fluid-3xl font-bold leading-[1.04] text-fg">
          Hago productos web y móviles, de la base de datos a la pantalla.
        </h1>
        <p class="measure mt-7 text-fluid-base leading-relaxed text-fg-muted">
          Soy {{ site.name }}, desarrollador <span class="whitespace-nowrap">full-stack</span> en
          {{ site.city }}. Ahora construyo MyBalance, una app de entreno para web, Android e iOS.
        </p>
        <div class="mt-9 flex flex-wrap gap-3">
          <RouterLink to="/projects" class="btn btn-lg">Ver proyectos</RouterLink>
          <RouterLink to="/contact" class="btn-outline btn-lg">Escríbeme</RouterLink>
        </div>
        <Availability detail class="mt-7" />
      </div>
      <img
        :src="asset('profile.jpg')"
        alt="Giovanni Barroso sonriendo, al aire libre"
        width="512"
        height="512"
        decoding="async"
        class="order-first w-28 rounded-xl border-b-8 border-accent object-cover md:order-none md:w-56 lg:w-72"
      />
    </section>

    <section class="shell pb-[clamp(4rem,8vw,7rem)]" aria-labelledby="work-title">
      <h2 id="work-title" class="sr-only">Proyectos destacados</h2>
      <ul class="space-y-[clamp(4rem,9vw,7rem)]">
        <li v-for="(p, i) in featuredProjects" :key="p.slug">
          <ProjectCard :project="p" large :eager="i === 0" />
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
