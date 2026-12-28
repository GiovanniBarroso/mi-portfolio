<template>
  <article class="group relative flex h-full flex-col">
    <ProjectShot
      :project="project"
      :eager="eager"
      :with-mobile="large"
      class="transition-opacity duration-200 group-hover:opacity-90"
    />

    <div
      class="mt-6 flex flex-1 flex-col"
      :class="large && 'lg:grid lg:grid-cols-[1.4fr_1fr] lg:gap-x-16'"
    >
      <div>
        <component
          :is="headingTag"
          class="font-bold text-fg [font-stretch:114%]"
          :class="large ? 'text-fluid-xl' : 'text-fluid-lg'"
        >
          <!-- Enlace extendido: toda la tarjeta lleva al detalle -->
          <RouterLink
            :to="projectPath(project)"
            class="decoration-accent decoration-2 underline-offset-[0.2em] after:absolute after:inset-0 after:content-[''] group-hover:underline"
          >
            {{ project.title }}
          </RouterLink>
        </component>
        <p class="measure mt-3 leading-relaxed text-fg-muted" :class="large && 'text-fluid-base'">
          {{ project.summary }}
        </p>
        <p class="mt-3 text-sm text-fg-subtle">{{ project.techs.slice(0, 5).join(', ') }}</p>
      </div>

      <div class="mt-5" :class="large && 'lg:mt-1'">
        <ProjectPlatforms v-if="project.platforms" :platforms="project.platforms" />
        <ProjectStatus v-else :project="project" />
      </div>
    </div>
  </article>
</template>

<script setup lang="ts">
import ProjectPlatforms from '@/components/common/ProjectPlatforms.vue'
import ProjectShot from '@/components/common/ProjectShot.vue'
import ProjectStatus from '@/components/common/ProjectStatus.vue'
import type { Project } from '@/types/portfolio'
import { projectPath } from '@/utils/project'

withDefaults(
  defineProps<{
    project: Project
    /** A todo el ancho, con la captura de móvil y el texto en dos columnas */
    large?: boolean
    eager?: boolean
    headingTag?: 'h2' | 'h3'
  }>(),
  { large: false, eager: false, headingTag: 'h3' }
)
</script>
