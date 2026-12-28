<template>
  <div class="page shell">
    <PageHeader
      title="Skills"
      subtitle="Las tecnologías con las que trabajo. Las subrayadas llevan a los proyectos de este portfolio donde las he usado."
    />

    <!-- ── Buscador ── -->
    <div class="mt-10 w-full max-w-md" role="search">
      <label for="skill-search" class="sr-only">Buscar entre las tecnologías</label>
      <div class="relative">
        <AppIcon
          name="search"
          :size="4"
          class="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-fg-subtle"
        />
        <input
          id="skill-search"
          v-model.trim="query"
          type="search"
          placeholder="Buscar: Supabase, Docker, Vue…"
          autocomplete="off"
          spellcheck="false"
          enterkeyhint="search"
          class="input px-12 [&::-webkit-search-cancel-button]:hidden"
          aria-describedby="skill-results"
          @keydown.esc="clear"
        />
        <button
          v-if="query"
          type="button"
          class="absolute right-1.5 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-lg text-fg-subtle transition-colors duration-200 hover:bg-surface-2 hover:text-fg"
          aria-label="Borrar la búsqueda"
          @click="clear"
        >
          <AppIcon name="close" :size="4" :stroke-width="2" />
        </button>
      </div>

      <p id="skill-results" class="mt-3 text-sm text-fg-muted" role="status" aria-live="polite">
        <template v-if="query">
          {{ matchCount }} {{ matchCount === 1 ? 'resultado' : 'resultados' }} para «{{ query }}»
        </template>
        <template v-else>
          {{ totalSkills }} tecnologías, {{ provenCount }} usadas en proyectos de este portfolio
        </template>
      </p>
    </div>

    <dl v-if="visibleCategories.length" class="mt-12 divide-y divide-hair border-y border-hair">
      <div
        v-for="cat in visibleCategories"
        :key="cat.id"
        class="grid gap-x-10 gap-y-4 py-8 md:grid-cols-[14rem_1fr]"
      >
        <dt class="text-lg font-semibold text-fg">{{ cat.name }}</dt>
        <dd>
          <ul class="flex flex-wrap gap-x-6 gap-y-1">
            <li v-for="s in cat.items" :key="s" class="inline-flex min-h-9 items-center">
              <RouterLink
                v-if="usage(s)"
                :to="{ path: '/projects', query: { tech: techFamily(s) } }"
                class="link"
                :title="`Ver ${usage(s)} ${usage(s) === 1 ? 'proyecto' : 'proyectos'} con ${techFamily(s)}`"
                >{{ s }}</RouterLink
              >
              <span v-else class="text-fg-muted">{{ s }}</span>
            </li>
          </ul>
        </dd>
      </div>
    </dl>

    <div v-else class="mt-12 border-y border-hair py-14">
      <p class="text-fluid-base font-semibold text-fg">No encuentro nada para «{{ query }}».</p>
      <button type="button" class="btn-outline mt-5" @click="clear">Ver todas las skills</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import PageHeader from '@/components/common/PageHeader.vue'
import AppIcon from '@/components/common/AppIcon.vue'
import { skillCategories } from '@/data/skills'
import { techUsage } from '@/utils/project'
import { techFamily } from '@/utils/tech'
import { useSeo } from '@/composables/useSeo'
import { PAGES } from '@/config/seo'

useSeo(PAGES.skills)

const query = ref('')
const clear = () => (query.value = '')

const usageMap = techUsage()
const usage = (skill: string) => usageMap.get(techFamily(skill)) ?? 0

const normalize = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
const isMatch = (skill: string) =>
  query.value.length > 0 && normalize(skill).includes(normalize(query.value))

/**
 * Al buscar se filtran los elementos dentro de cada área y se ocultan las
 * áreas que quedan vacías.
 */
const visibleCategories = computed(() => {
  if (!query.value) return skillCategories
  return skillCategories
    .map((c) => ({ ...c, items: c.items.filter(isMatch) }))
    .filter((c) => c.items.length > 0)
})

const matchCount = computed(() =>
  visibleCategories.value.reduce((acc, c) => acc + c.items.length, 0)
)
const allSkills = skillCategories.flatMap((c) => c.items)
const totalSkills = allSkills.length
const provenCount = allSkills.filter((s) => usage(s) > 0).length
</script>
