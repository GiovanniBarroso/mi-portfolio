<template>
  <p v-if="site.availability.open" class="inline-flex items-center gap-2.5 text-fg-muted">
    <span class="h-2 w-2 shrink-0 rounded-full bg-ok" aria-hidden="true" />
    {{ detail ? site.availability.detail : site.availability.label }}
  </p>
</template>

<script setup lang="ts">
import { site } from '@/data/site'

/** Con `site.availability.open = false` desaparece de todas partes a la vez. */
withDefaults(defineProps<{ detail?: boolean }>(), { detail: false })
</script>
