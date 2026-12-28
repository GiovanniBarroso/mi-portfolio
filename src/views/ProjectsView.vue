<template>
  <div class="page shell">
    <PageHeader
      title="Proyectos"
      subtitle="Lo que he construido y lo que mantengo. Cada uno tiene su página con lo que hice y con qué."
    />

    <!-- ── Filtros ── -->
    <section class="mt-12" aria-labelledby="filter-heading">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 id="filter-heading" class="label">Filtrar por tecnología</h2>
        <p class="text-sm text-fg-muted" role="status" aria-live="polite">
          <template v-if="activeFilter">
            {{ filtered.length }} {{ filtered.length === 1 ? 'proyecto usa' : 'proyectos usan' }}
            <strong class="font-semibold text-fg">{{ activeFilter }}</strong>
          </template>
          <template v-else>{{ projects.length }} proyectos</template>
        </p>
      </div>

      <!-- En móvil los filtros se desplazan en horizontal en vez de romper
           en cinco filas de píldoras. -->
      <div
        class="-mx-5 mt-4 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:overflow-visible sm:px-0 sm:pb-0"
      >
        <div
          class="flex w-max gap-2 sm:w-auto sm:flex-wrap"
          role="group"
          aria-labelledby="filter-heading"
        >
          <button
            v-for="f in filters"
            :key="f.label"
            type="button"
            class="chip"
            :aria-pressed="(activeFilter ?? ALL) === f.label"
            @click="setFilter(f.label === ALL ? null : f.label)"
          >
            {{ f.label }}
            <span class="tabular-nums opacity-60" aria-hidden="true">{{ f.count }}</span>
            <span class="sr-only">({{ f.count }} proyectos)</span>
          </button>
        </div>
      </div>
    </section>

    <section v-if="withShot.length" class="mt-14" aria-labelledby="results-heading">
      <h2 id="results-heading" class="sr-only">
        {{ activeFilter ? `Proyectos con ${activeFilter}` : 'Todos los proyectos' }}
      </h2>
      <ul class="grid gap-x-10 gap-y-16 md:grid-cols-2">
        <li v-for="(p, i) in withShot" :key="p.slug" :class="isLarge(i) && 'md:col-span-2'">
          <ProjectCard :project="p" :large="isLarge(i)" :eager="i === 0" />
        </li>
      </ul>
    </section>

    <section v-if="textOnly.length" class="mt-20" aria-labelledby="infra-heading">
      <h2 id="infra-heading" class="mb-6 text-fluid-lg font-bold text-fg">
        Infraestructura propia
      </h2>
      <ProjectList :items="textOnly" />
    </section>

    <div v-if="!filtered.length" class="mt-14 border-y border-hair py-14">
      <p class="text-fluid-base font-semibold text-fg">
        Ningún proyecto publicado usa {{ activeFilter }}.
      </p>
      <button type="button" class="btn-outline mt-5" @click="setFilter(null)">
        Ver todos los proyectos
      </button>
    </div>

    <p class="mt-16 text-fg-muted">
      Más código, pruebas y experimentos en
      <a :href="GITHUB_URL" target="_blank" rel="noopener noreferrer" class="link"
        >mi perfil de GitHub<span class="sr-only"> (abre en una pestaña nueva)</span></a
      >.
    </p>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import ProjectCard from '@/components/common/ProjectCard.vue'
import ProjectList from '@/components/common/ProjectList.vue'
import PageHeader from '@/components/common/PageHeader.vue'
import { projects } from '@/data/projects'
import { GITHUB_URL } from '@/data/social'
import { projectsUsing, techUsage } from '@/utils/project'
import { useSeo } from '@/composables/useSeo'
import { PAGES } from '@/config/seo'

useSeo(PAGES.projects)

const ALL = 'Todos'
const route = useRoute()
const router = useRouter()

/**
 * El filtro vive en la URL (`/projects?tech=Supabase`): se puede compartir,
 * sobrevive a recargar y las skills enlazan directamente a él.
 */
const activeFilter = computed<string | null>(() => {
  const tech = route.query.tech
  return typeof tech === 'string' && tech ? tech : null
})

function setFilter(tech: string | null) {
  router.replace({ query: tech ? { tech } : {} })
}

/**
 * Sólo se ofrecen como filtro las tecnologías presentes en 2+ proyectos:
 * filtrar por una usada una sola vez equivale a mostrar ese proyecto suelto.
 * Se agrupan por familia ("Next.js 15" y "Next.js 16" cuentan como Next.js).
 */
const filters = (() => {
  const shared = [...techUsage().entries()]
    .filter(([, n]) => n > 1)
    .sort(([a, na], [b, nb]) => nb - na || a.localeCompare(b, 'es'))
    .map(([label, count]) => ({ label, count }))
  return [{ label: ALL, count: projects.length }, ...shared]
})()

const filtered = computed(() => (activeFilter.value ? projectsUsing(activeFilter.value) : projects))
const withShot = computed(() => filtered.value.filter((p) => p.image))
const textOnly = computed(() => filtered.value.filter((p) => !p.image))
/** El primero va a todo el ancho mientras no se filtre */
const isLarge = (i: number) => i === 0 && !activeFilter.value
</script>
