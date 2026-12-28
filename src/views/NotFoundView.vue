<template>
  <div class="page shell">
    <h1 class="text-fluid-2xl font-bold text-fg">Aquí no hay nada</h1>
    <p class="measure mt-5 text-fluid-base leading-relaxed text-fg-muted">
      La página que buscas no existe o ha cambiado de sitio.
      <span v-if="path" class="mt-2 block break-all font-mono text-sm text-fg-subtle">{{
        path
      }}</span>
    </p>
    <div class="mt-9 flex flex-wrap gap-3">
      <RouterLink to="/" class="btn btn-lg">Ir al inicio</RouterLink>
      <RouterLink to="/projects" class="btn-outline btn-lg">Ver proyectos</RouterLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useSeo } from '@/composables/useSeo'
import { PAGES } from '@/config/seo'

useSeo(PAGES.notFound)

const route = useRoute()
const path = computed(() => (route.path === '/404' ? '' : route.path))
</script>
