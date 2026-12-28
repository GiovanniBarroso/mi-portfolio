<template>
  <div>
    <div class="page shell grid items-start gap-x-16 gap-y-12 lg:grid-cols-[1fr_20rem]">
      <div>
        <PageHeader
          title="Sobre mí"
          subtitle="Soy Giovanni, desarrollador full-stack en Sevilla. Me gusta hacerme cargo de un producto entero, no sólo de una capa."
        />

        <div class="prose-body measure mt-10 space-y-5">
          <p>
            Trabajo sobre todo con TypeScript: React y Vue en la interfaz, NestJS o Supabase detrás.
            Cuando el producto pide una app de verdad, la escribo nativa, en Kotlin o en SwiftUI.
          </p>
          <p>
            Priorizo tres cosas, por este orden: que funcione, que cualquiera pueda usarlo y que la
            siguiente persona pueda tocar el código sin miedo. Por eso tipo estricto, pruebo lo que
            duele si falla y dejo que la integración continua revise cada cambio.
          </p>
        </div>

        <section class="mt-16" aria-labelledby="built-title">
          <h2 id="built-title" class="text-fluid-lg font-bold text-fg">Lo que he construido</h2>
          <ul class="measure mt-5 divide-y divide-hair border-y border-hair">
            <li v-for="a in about.achievements" :key="a" class="py-4 leading-relaxed text-fg-muted">
              {{ a }}
            </li>
          </ul>
          <p class="mt-6">
            <RouterLink to="/projects" class="link">Ver los proyectos</RouterLink>
          </p>
        </section>

        <section class="mt-16" aria-labelledby="process-title">
          <h2 id="process-title" class="text-fluid-lg font-bold text-fg">Cómo trabajo</h2>
          <ol class="measure mt-6 space-y-7">
            <li v-for="(step, i) in process" :key="step.title" class="grid grid-cols-[2.5rem_1fr]">
              <span class="text-lg font-bold tabular-nums text-accent-text" aria-hidden="true">{{
                i + 1
              }}</span>
              <div>
                <h3 class="text-lg font-semibold text-fg">{{ step.title }}</h3>
                <p class="mt-1.5 leading-relaxed text-fg-muted">{{ step.desc }}</p>
              </div>
            </li>
          </ol>
        </section>
      </div>

      <aside
        class="order-first lg:sticky lg:top-[calc(var(--nav-h)+2.5rem)] lg:order-none"
        aria-label="Datos"
      >
        <img
          :src="asset('profile.jpg')"
          alt="Giovanni Barroso sonriendo, al aire libre"
          width="512"
          height="512"
          decoding="async"
          fetchpriority="high"
          class="w-36 rounded-xl border-b-8 border-accent object-cover lg:w-full"
        />
        <div class="mt-6 hidden space-y-1 lg:block">
          <Availability detail />
          <p class="text-fg-muted">{{ site.workMode }}, desde {{ site.city }}</p>
        </div>
      </aside>
    </div>

    <CtaPanel />
  </div>
</template>

<script setup lang="ts">
import Availability from '@/components/common/Availability.vue'
import CtaPanel from '@/components/common/CtaPanel.vue'
import PageHeader from '@/components/common/PageHeader.vue'
import { useSeo } from '@/composables/useSeo'
import { aboutData as about } from '@/data/about'
import { site } from '@/data/site'
import { asset } from '@/utils/asset'
import { PAGES } from '@/config/seo'

useSeo(PAGES.about)

const process = [
  {
    title: 'Entender el problema',
    desc: 'Quién lo va a usar, para qué y con qué límites. Casi siempre el requisito escrito no es el problema real.',
  },
  {
    title: 'Diseñar la estructura',
    desc: 'Datos, rutas y estados con tipos estrictos desde el principio, para que el compilador atrape lo que yo no.',
  },
  {
    title: 'Construir en pasos pequeños',
    desc: 'Cambios cortos que se pueden revisar, con pruebas e integración continua desde el primer commit.',
  },
  {
    title: 'Desplegar y medir',
    desc: 'En producción pronto, con aviso de errores y analítica sin cookies. Lo que no se mide es una suposición.',
  },
]
</script>
