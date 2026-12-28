<template>
  <a
    v-if="project.demoUrl"
    :href="project.demoUrl"
    target="_blank"
    rel="noopener noreferrer"
    :class="[primary ? 'btn' : 'btn-outline btn-sm', 'relative z-base']"
  >
    Abrir la web
    <AppIcon name="arrow-up-right" :size="4" :stroke-width="2" />
    <span class="sr-only">de {{ project.title }} (en una pestaña nueva)</span>
  </a>
  <a
    v-if="project.repoUrl"
    :href="project.repoUrl"
    target="_blank"
    rel="noopener noreferrer"
    :class="[primary ? 'btn-outline' : 'btn-outline btn-sm', 'relative z-base']"
  >
    <AppIcon name="github" :size="4" />
    Ver el código
    <span class="sr-only">de {{ project.title }} (en una pestaña nueva)</span>
  </a>
</template>

<script setup lang="ts">
import AppIcon from '@/components/common/AppIcon.vue'
import type { Project } from '@/types/portfolio'

withDefaults(defineProps<{ project: Project; primary?: boolean }>(), { primary: false })
</script>
