<template>
  <article class="page shell" aria-labelledby="project-title">
    <!-- Migas: de dónde viene la página y cómo volver -->
    <nav aria-label="Migas de pan" class="text-[13px]">
      <ol class="flex flex-wrap items-center gap-1.5 text-fg-subtle">
        <li>
          <RouterLink to="/" class="transition-colors duration-200 hover:text-accent-text"
            >Inicio</RouterLink
          >
        </li>
        <li aria-hidden="true">/</li>
        <li>
          <RouterLink to="/projects" class="transition-colors duration-200 hover:text-accent-text"
            >Proyectos</RouterLink
          >
        </li>
        <li aria-hidden="true">/</li>
        <li aria-current="page" class="font-medium text-fg-muted">{{ project.title }}</li>
      </ol>
    </nav>

    <header class="mt-8 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
      <div>
        <h1 id="project-title" class="text-fluid-2xl font-bold text-fg">{{ project.title }}</h1>
        <p class="measure mt-5 text-fluid-base leading-relaxed text-fg-muted">
          {{ project.summary }}
        </p>
      </div>
      <div v-if="project.demoUrl || project.repoUrl" class="flex flex-wrap gap-3">
        <ProjectLinks :project="project" primary />
      </div>
    </header>

    <ProjectShot
      v-if="project.image"
      :project="project"
      :alt="`Captura de ${project.title}`"
      eager
      with-mobile
      class="mt-12"
    />

    <div class="mt-16 grid items-start gap-x-16 gap-y-12 lg:grid-cols-[1fr_20rem]">
      <div class="space-y-14">
        <section aria-labelledby="about-project">
          <h2 id="about-project" class="text-fluid-lg font-bold text-fg">El proyecto</h2>
          <p class="prose-body measure mt-4">{{ project.description }}</p>
        </section>

        <section aria-labelledby="highlights">
          <h2 id="highlights" class="text-fluid-lg font-bold text-fg">
            {{ project.team ? 'Qué construimos' : 'Qué construí' }}
          </h2>
          <ul class="measure mt-5 divide-y divide-hair border-y border-hair">
            <li v-for="h in project.highlights" :key="h" class="py-4 leading-relaxed text-fg-muted">
              {{ h }}
            </li>
          </ul>
        </section>
      </div>

      <aside class="space-y-8 lg:sticky lg:top-[calc(var(--nav-h)+1.5rem)]" aria-label="Ficha">
        <div v-if="project.platforms">
          <h2 class="label mb-3">Dónde está cada versión</h2>
          <ProjectPlatforms :platforms="project.platforms" />
        </div>
        <dl class="space-y-3 text-sm">
          <div v-if="!project.platforms" class="flex justify-between gap-4">
            <dt class="text-fg-subtle">Estado</dt>
            <dd><ProjectStatus :project="project" /></dd>
          </div>
          <div class="flex justify-between gap-4">
            <dt class="text-fg-subtle">Tipo</dt>
            <dd class="text-right font-medium text-fg">{{ project.type }}</dd>
          </div>
          <div class="flex justify-between gap-4">
            <dt class="text-fg-subtle">Equipo</dt>
            <dd class="text-right font-medium text-fg">{{ project.team ?? 'Individual' }}</dd>
          </div>
          <div v-if="!project.repoUrl" class="flex justify-between gap-4">
            <dt class="text-fg-subtle">Código</dt>
            <dd class="text-right font-medium text-fg">Privado</dd>
          </div>
        </dl>
        <div>
          <h2 class="label">Hecho con</h2>
          <ul class="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm">
            <li v-for="t in project.techs" :key="t">
              <RouterLink
                v-if="filterable.has(techFamily(t))"
                :to="{ path: '/projects', query: { tech: techFamily(t) } }"
                class="link inline-flex min-h-8 items-center"
                :title="`Ver proyectos con ${techFamily(t)}`"
                >{{ t }}</RouterLink
              >
              <span v-else class="inline-flex min-h-8 items-center text-fg-muted">{{ t }}</span>
            </li>
          </ul>
        </div>
      </aside>
    </div>

    <nav
      v-if="neighbors"
      aria-label="Otros proyectos"
      class="mt-20 flex flex-wrap justify-between gap-x-10 gap-y-6 border-t border-hair pt-8"
    >
      <RouterLink :to="projectPath(neighbors.prev)" class="group">
        <span class="block text-sm text-fg-subtle">Anterior</span>
        <span class="link text-lg">{{ neighbors.prev.title }}</span>
      </RouterLink>
      <RouterLink :to="projectPath(neighbors.next)" class="group text-right">
        <span class="block text-sm text-fg-subtle">Siguiente</span>
        <span class="link text-lg">{{ neighbors.next.title }}</span>
      </RouterLink>
    </nav>
  </article>
</template>

<script setup lang="ts">
import ProjectLinks from '@/components/common/ProjectLinks.vue'
import ProjectPlatforms from '@/components/common/ProjectPlatforms.vue'
import ProjectShot from '@/components/common/ProjectShot.vue'
import ProjectStatus from '@/components/common/ProjectStatus.vue'
import type { Project } from '@/types/portfolio'
import { getProject, projectNeighbors, projectPath, techUsage } from '@/utils/project'
import { techFamily } from '@/utils/tech'
import { useSeo } from '@/composables/useSeo'
import { projectSeo } from '@/config/seo'

const props = defineProps<{ slug: string }>()

// El guard del router garantiza que el slug existe; la vista se vuelve a
// crear al cambiar de proyecto (la clave de RouterView es la ruta).
const project = getProject(props.slug) as Project
const neighbors = projectNeighbors(project.slug)

/** Sólo enlazan al filtro las tecnologías que comparten 2+ proyectos */
const filterable = new Set([...techUsage()].filter(([, n]) => n > 1).map(([t]) => t))

useSeo(projectSeo(project))
</script>
