<template>
  <div class="page shell">
    <PageHeader
      title="Contacto"
      :subtitle="`¿Tienes un proyecto, una vacante o una duda técnica? Escríbeme y te respondo en ${site.responseTime}.`"
    />

    <div class="mt-14 grid items-start gap-x-16 gap-y-14 md:grid-cols-[1fr_1.6fr]">
      <!-- ══════════ Email directo ══════════ -->
      <section class="space-y-9" aria-labelledby="email-title">
        <div>
          <h2 id="email-title" class="label">Email directo</h2>
          <!-- La dirección se parte en vez de truncarse: un correo cortado
               con puntos suspensivos no se puede leer ni transcribir. -->
          <a :href="`mailto:${site.email}`" class="link mt-2 inline-block break-all text-lg">
            {{ site.email }}
          </a>
          <button
            type="button"
            class="btn-outline btn-sm mt-4 flex"
            :class="copied.email && '!border-ok !text-ok-text'"
            @click="copy(site.email, 'email')"
          >
            <AppIcon :name="copied.email ? 'check' : 'copy'" :size="3.5" :stroke-width="2" />
            {{ copied.email ? 'Copiado' : failed.email ? 'No se pudo copiar' : 'Copiar dirección' }}
          </button>
          <!-- El cambio de icono es visual; esto lo anuncia por voz -->
          <p class="sr-only" role="status" aria-live="polite">
            {{
              copied.email
                ? 'Correo copiado al portapapeles'
                : failed.email
                  ? 'No se pudo copiar el correo'
                  : ''
            }}
          </p>
        </div>

        <div v-if="site.availability.open">
          <h2 class="label">Disponibilidad</h2>
          <Availability detail class="mt-2" />
          <p class="text-fg-muted">{{ site.workMode }}, desde {{ site.city }}</p>
        </div>

        <div>
          <h2 class="label">También en</h2>
          <ul class="mt-2 flex gap-6">
            <li v-for="link in profiles" :key="link.label">
              <a
                :href="link.href"
                target="_blank"
                rel="noopener noreferrer"
                class="link inline-flex min-h-11 items-center"
                >{{ link.label }}<span class="sr-only"> (abre en una pestaña nueva)</span></a
              >
            </li>
          </ul>
        </div>
      </section>

      <!-- ══════════ Formulario ══════════ -->
      <div>
        <section class="card p-6 sm:p-8" aria-labelledby="form-title">
          <h2 id="form-title" class="text-lg font-bold text-fg">Escríbeme</h2>
          <p class="mt-1.5 text-sm text-fg-muted">
            Al enviarlo se abre tu programa de correo con el mensaje ya escrito. Esta web no guarda
            nada.
          </p>

          <form class="mt-6 space-y-5" novalidate @submit.prevent="submit">
            <div class="grid gap-5 sm:grid-cols-2">
              <div>
                <label for="c-name" class="text-sm font-medium text-fg">Nombre</label>
                <input
                  id="c-name"
                  v-model.trim="form.name"
                  type="text"
                  autocomplete="name"
                  class="input mt-1.5"
                  :aria-invalid="errors.name ? 'true' : undefined"
                  :aria-describedby="errors.name ? 'c-name-error' : undefined"
                />
                <p
                  v-if="errors.name"
                  id="c-name-error"
                  class="mt-1.5 text-[13px] text-red-600 dark:text-red-400"
                >
                  {{ errors.name }}
                </p>
              </div>

              <div>
                <label for="c-reason" class="text-sm font-medium text-fg">Motivo</label>
                <select id="c-reason" v-model="form.reason" class="input mt-1.5">
                  <option v-for="r in REASONS" :key="r" :value="r">{{ r }}</option>
                </select>
              </div>
            </div>

            <div>
              <label for="c-message" class="text-sm font-medium text-fg">Mensaje</label>
              <textarea
                id="c-message"
                v-model.trim="form.message"
                rows="6"
                class="input mt-1.5"
                placeholder="Cuéntame el contexto: qué necesitas, plazos y cualquier enlace útil."
                :aria-invalid="errors.message ? 'true' : undefined"
                :aria-describedby="errors.message ? 'c-message-error' : 'c-message-hint'"
              />
              <p
                v-if="errors.message"
                id="c-message-error"
                class="mt-1.5 text-[13px] text-red-600 dark:text-red-400"
              >
                {{ errors.message }}
              </p>
              <p v-else id="c-message-hint" class="mt-1.5 text-[13px] text-fg-subtle">
                Mínimo {{ MIN_MESSAGE }} caracteres.
              </p>
            </div>

            <div class="flex flex-col gap-3 sm:flex-row sm:items-center">
              <button type="submit" class="btn">
                <AppIcon name="send" :size="4" />
                Preparar email
              </button>
              <p class="text-[13px] text-fg-subtle">
                ¿Prefieres otro programa? Copia la dirección
                <span class="md:hidden">de arriba</span
                ><span class="hidden md:inline">de la izquierda</span>.
              </p>
            </div>
          </form>
        </section>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { nextTick, reactive } from 'vue'
import PageHeader from '@/components/common/PageHeader.vue'
import Availability from '@/components/common/Availability.vue'
import AppIcon from '@/components/common/AppIcon.vue'
import { useSeo } from '@/composables/useSeo'
import { useClipboard } from '@/composables/useClipboard'
import { site } from '@/data/site'
import { socialLinks } from '@/data/social'
import { PAGES } from '@/config/seo'

useSeo(PAGES.contact)

const profiles = socialLinks.filter((l) => l.external)

const REASONS = ['Oferta de empleo', 'Proyecto freelance', 'Colaboración', 'Otro'] as const
const MIN_MESSAGE = 20

const form = reactive({ name: '', reason: REASONS[0] as string, message: '' })
const errors = reactive<{ name?: string; message?: string }>({})

/**
 * Sin backend: el formulario compone un mailto con asunto y cuerpo y lo
 * abre en el cliente de correo. Valida antes para no abrir un email vacío.
 */
async function submit(e: Event) {
  errors.name = form.name ? undefined : 'Dime cómo te llamas.'
  errors.message =
    form.message.length >= MIN_MESSAGE
      ? undefined
      : `Cuéntame un poco más (mínimo ${MIN_MESSAGE} caracteres).`

  if (errors.name || errors.message) {
    await nextTick()
    const firstInvalid = (e.target as HTMLFormElement).querySelector<HTMLElement>(
      '[aria-invalid="true"]'
    )
    firstInvalid?.focus()
    return
  }

  const subject = `${form.reason} — ${form.name}`
  const body = `${form.message}\n\n— ${form.name}`
  window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

const { copied, failed, copy } = useClipboard()
</script>
