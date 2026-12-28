<template>
  <dl class="divide-y divide-hair border-y border-hair text-sm">
    <div
      v-for="p in platforms"
      :key="p.name"
      class="flex flex-wrap justify-between gap-x-6 gap-y-0.5 py-2.5"
    >
      <dt class="font-semibold text-fg">{{ p.name }}</dt>
      <dd class="text-fg-muted">{{ p.status }}</dd>
    </div>
  </dl>
</template>

<script setup lang="ts">
import type { Project } from '@/types/portfolio'

/** En qué punto está cada versión de un producto con varias. */
defineProps<{ platforms: NonNullable<Project['platforms']> }>()
</script>
