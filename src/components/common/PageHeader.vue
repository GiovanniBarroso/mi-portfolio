<template>
  <!-- No se anima: es lo primero que se ve y retrasarla empeora el LCP. -->
  <header>
    <h1 class="text-fluid-2xl font-bold text-fg">{{ title }}</h1>
    <p v-if="subtitle" class="measure mt-5 text-fluid-base leading-relaxed text-fg-muted">
      {{ subtitle }}
    </p>
  </header>
</template>

<script setup lang="ts">
defineProps<{ title: string; subtitle?: string }>()
</script>
