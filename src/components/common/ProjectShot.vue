<template>
  <!-- La captura del proyecto. Si hay versión de móvil, va encima a la
       derecha y sobresale por debajo: el hueco lo reserva el padding. -->
  <div class="relative" :class="mobile && 'pb-[6%] pr-[4%]'">
    <img
      :src="resource(project.image!)"
      :alt="alt"
      width="1920"
      height="1280"
      :loading="eager ? 'eager' : 'lazy'"
      :fetchpriority="eager ? 'high' : undefined"
      decoding="async"
      class="shot"
    />
    <img
      v-if="mobile"
      :src="resource(project.mobileImage!)"
      alt=""
      width="780"
      height="1688"
      :loading="eager ? 'eager' : 'lazy'"
      decoding="async"
      class="absolute bottom-0 right-0 h-auto w-[21%] rounded-[clamp(0.5rem,1.6vw,1.5rem)] border-[clamp(2px,0.45vw,6px)] border-[#2b2b27] bg-[#2b2b27] shadow-lg"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Project } from '@/types/portfolio'
import { resource } from '@/utils/project'

const props = withDefaults(
  defineProps<{ project: Project; alt?: string; eager?: boolean; withMobile?: boolean }>(),
  { alt: '', eager: false, withMobile: false }
)
const mobile = computed(() => props.withMobile && Boolean(props.project.mobileImage))
</script>
