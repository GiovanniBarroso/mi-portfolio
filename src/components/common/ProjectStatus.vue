<template>
  <span class="inline-flex items-center gap-2 text-sm text-fg-muted">
    <span class="h-2 w-2 shrink-0 rounded-full" :class="meta.dot" aria-hidden="true" />
    {{ meta.label }}
  </span>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Project } from '@/types/portfolio'
import { projectStatus, STATUS_META } from '@/utils/project'

const props = defineProps<{ project: Project }>()
const meta = computed(() => STATUS_META[projectStatus(props.project)])
</script>
