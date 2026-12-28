<template>
  <section class="border-t border-hair" :aria-labelledby="titleId">
    <div class="shell grid gap-8 py-[clamp(4rem,9vw,7.5rem)] lg:grid-cols-[1.4fr_1fr] lg:items-end">
      <div>
        <h2 :id="titleId" class="text-fluid-2xl font-bold text-fg">{{ title }}</h2>
        <p class="measure mt-5 text-fluid-base leading-relaxed text-fg-muted">
          <slot>
            Busco equipo o proyecto donde encargarme de un producto entero. Respondo en
            {{ site.responseTime }}.
          </slot>
        </p>
      </div>
      <div class="flex flex-col items-start gap-4 lg:items-end">
        <RouterLink to="/contact" class="btn btn-lg">Escríbeme</RouterLink>
        <a :href="`mailto:${site.email}`" class="link break-all">{{ site.email }}</a>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { site } from '@/data/site'

/** Llamada a la acción que cierra la portada, Sobre mí y cada proyecto. */
withDefaults(defineProps<{ title?: string; titleId?: string }>(), {
  title: '¿Hablamos?',
  titleId: 'cta-title',
})
</script>
