<template>
  <!-- Proyectos sin interfaz que enseñar: lista de texto, no maquetas -->
  <ul class="divide-y divide-hair border-y border-hair">
    <li
      v-for="p in items"
      :key="p.slug"
      class="group relative grid gap-x-10 gap-y-1 py-6 md:grid-cols-[1fr_1.6fr_auto] md:items-baseline"
    >
      <h3 class="text-lg font-semibold text-fg">
        <RouterLink
          :to="projectPath(p)"
          class="decoration-accent decoration-2 underline-offset-[0.25em] after:absolute after:inset-0 after:content-[''] group-hover:underline"
        >
          {{ p.title }}
        </RouterLink>
      </h3>
      <p class="text-fg-muted">{{ p.summary }}</p>
      <ProjectStatus :project="p" class="mt-2 md:mt-0" />
    </li>
  </ul>
</template>

<script setup lang="ts">
import ProjectStatus from '@/components/common/ProjectStatus.vue'
import type { Project } from '@/types/portfolio'
import { projectPath } from '@/utils/project'

defineProps<{ items: Project[] }>()
</script>
