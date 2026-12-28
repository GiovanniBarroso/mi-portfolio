<template>
  <footer id="pie" class="mt-auto border-t border-hair bg-bg-subtle">
    <div class="shell flex flex-wrap items-center justify-between gap-x-10 gap-y-4 py-8 text-sm">
      <p class="text-fg-muted">© {{ year }} {{ site.name }}, {{ site.city }}</p>
      <ul class="flex flex-wrap items-center gap-x-6">
        <li v-for="link in links" :key="link.label">
          <a
            :href="link.href"
            :target="link.external ? '_blank' : undefined"
            :rel="link.external ? 'noopener noreferrer' : undefined"
            class="inline-flex min-h-11 items-center text-fg-muted decoration-accent decoration-2 underline-offset-4 hover:text-fg hover:underline"
          >
            {{ link.label }}
            <span v-if="link.external" class="sr-only">(abre en una pestaña nueva)</span>
          </a>
        </li>
      </ul>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { site } from '@/data/site'
import { socialLinks } from '@/data/social'

defineOptions({ name: 'AppFooter' })

const year = new Date().getFullYear()
const links = [...socialLinks, { label: 'Código de esta web', href: site.repoUrl, external: true }]
</script>
