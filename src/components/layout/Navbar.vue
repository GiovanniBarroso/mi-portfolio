<template>
  <div class="pointer-events-none fixed inset-x-0 top-0 z-nav" data-print="hide">
    <!-- Telón del menú móvil: cierra al tocar fuera y aísla el contenido -->
    <Transition name="fade">
      <div
        v-if="open"
        class="pointer-events-auto fixed inset-0 -z-10 bg-bg/60 backdrop-blur-sm md:hidden"
        aria-hidden="true"
        @click="close"
      />
    </Transition>

    <nav
      ref="navRef"
      aria-label="Navegación principal"
      class="pointer-events-auto border-b transition-[background-color,border-color] duration-200"
      :class="[
        onHero ? 'on-accent' : 'bg-bg',
        elevated || open ? 'border-hair' : 'border-transparent',
      ]"
    >
      <div class="shell flex h-[var(--nav-h)] items-center justify-between gap-2">
        <!-- Marca -->
        <RouterLink
          to="/"
          class="py-2 text-lg font-bold text-fg [font-stretch:114%]"
          :aria-label="`${site.name}, inicio`"
          @click="close"
          >{{ site.name }}</RouterLink
        >

        <!-- Enlaces de escritorio. A partir de md: por debajo no caben
             cinco secciones + controles sin apretujarse. -->
        <ul class="hidden items-center gap-1 md:flex">
          <li v-for="link in navLinks" :key="link.to">
            <RouterLink
              :to="link.to"
              :aria-current="isActive(link.to) ? 'page' : undefined"
              class="relative block px-3 py-2 text-[15px] font-medium transition-colors duration-200"
              :class="isActive(link.to) ? 'text-fg' : 'text-fg-muted hover:text-fg'"
            >
              {{ link.label }}
              <span
                v-if="isActive(link.to)"
                aria-hidden="true"
                class="absolute inset-x-3 bottom-0.5 h-[3px] bg-accent"
              />
            </RouterLink>
          </li>
        </ul>

        <div class="-mr-3 flex items-center gap-1">
          <button
            type="button"
            class="grid h-11 w-11 place-items-center rounded-lg text-fg-muted transition-colors duration-200 hover:bg-surface-2 hover:text-fg"
            aria-label="Modo oscuro"
            :aria-pressed="isDark"
            :title="isDark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'"
            @click="onToggleTheme"
          >
            <Transition name="rotate-fade" mode="out-in">
              <AppIcon v-if="isDark" key="moon" name="moon" :size="5" />
              <AppIcon v-else key="sun" name="sun" :size="5" />
            </Transition>
          </button>

          <button
            ref="burgerRef"
            type="button"
            class="grid h-11 w-11 place-items-center rounded-lg text-fg-muted transition-colors duration-200 hover:bg-surface-2 hover:text-fg md:hidden"
            :aria-label="open ? 'Cerrar menú' : 'Abrir menú'"
            :aria-expanded="open"
            aria-controls="mobile-menu"
            @click="toggle"
          >
            <AppIcon :name="open ? 'close' : 'menu'" :size="5" :stroke-width="2" />
          </button>
        </div>
      </div>

      <!-- Menú móvil -->
      <Transition name="nav-drop">
        <div v-if="open" id="mobile-menu" class="border-t border-hair md:hidden">
          <ul class="shell flex flex-col gap-0.5 py-3">
            <li v-for="link in navLinks" :key="link.to">
              <RouterLink
                :to="link.to"
                :aria-current="isActive(link.to) ? 'page' : undefined"
                class="flex min-h-11 items-center justify-between text-lg font-medium transition-colors duration-200"
                :class="
                  isActive(link.to)
                    ? 'text-fg underline decoration-accent decoration-[3px] underline-offset-8'
                    : 'text-fg-muted hover:text-fg'
                "
                @click="close"
              >
                {{ link.label }}
              </RouterLink>
            </li>
          </ul>
        </div>
      </Transition>
    </nav>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, ref, watch, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import AppIcon from '@/components/common/AppIcon.vue'
import { setHeroBar, useTheme } from '@/plugins/theme'
import { navLinks } from '@/data/navLinks'
import { site } from '@/data/site'

defineOptions({ name: 'AppNavbar' })

const route = useRoute()
const { theme, toggleTheme } = useTheme()
const navRef = ref<HTMLElement | null>(null)
const burgerRef = ref<HTMLButtonElement | null>(null)
const open = ref(false)
const elevated = ref(false)
/** El navbar está sobre la portada: se tiñe de albero con ella. */
const overHero = ref(route.path === '/')
const onHero = computed(() => overHero.value && !open.value)
const isDark = computed(() => theme.value === 'dark')

const isActive = (path: string) =>
  path === '/' ? route.path === '/' : route.path === path || route.path.startsWith(`${path}/`)

const close = () => (open.value = false)
const toggle = () => (open.value = !open.value)

const onToggleTheme = (e: MouseEvent) => {
  // Con teclado no hay coordenadas: la transición sale del propio botón
  const btn = e.currentTarget as HTMLElement
  const r = btn.getBoundingClientRect()
  const fromPointer = e.detail > 0
  toggleTheme({
    x: fromPointer ? e.clientX : r.left + r.width / 2,
    y: fromPointer ? e.clientY : r.top + r.height / 2,
  })
}

const onScroll = () => {
  elevated.value = window.scrollY > 12
  const hero = document.querySelector<HTMLElement>('[data-hero]')
  const navHeight = navRef.value?.offsetHeight ?? 0
  // Sin portada en el DOM todavía (página entrando) manda la ruta
  overHero.value =
    route.path === '/' && (!hero || hero.getBoundingClientRect().bottom > navHeight / 2)
}

const onKeydown = (e: KeyboardEvent) => {
  if (!open.value) return
  if (e.key === 'Escape') {
    close()
    burgerRef.value?.focus()
    return
  }
  // Foco atrapado en el navbar mientras el menú cubre la pantalla
  if (e.key === 'Tab' && navRef.value) {
    const focusables = navRef.value.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')
    const visible = [...focusables].filter((el) => el.offsetParent !== null)
    const first = visible[0]
    const last = visible[visible.length - 1]
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault()
      last?.focus()
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault()
      first?.focus()
    }
  }
}

/** El resto de la página queda inerte mientras el menú móvil está abierto. */
function setBackgroundInert(value: boolean) {
  for (const id of ['contenido', 'pie']) {
    const el = document.getElementById(id)
    if (el) el.inert = value
  }
}

// Cerrar al navegar (por ejemplo, con el botón atrás del navegador)
watch(() => route.fullPath, close)
watch(() => route.path, onScroll, { flush: 'post' })

// La barra del navegador móvil continúa el color del navbar
watch(onHero, setHeroBar, { immediate: true })

watch(open, async (isOpen) => {
  document.body.style.overflow = isOpen ? 'hidden' : ''
  setBackgroundInert(isOpen)
  if (isOpen) {
    await nextTick()
    navRef.value?.querySelector<HTMLElement>('#mobile-menu a')?.focus()
  }
})

// Al pasar a escritorio con el menú abierto, se cierra solo
const desktop = window.matchMedia('(min-width: 768px)')
const onBreakpoint = (e: MediaQueryListEvent) => e.matches && close()

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKeydown)
  desktop.addEventListener('change', onBreakpoint)
  onScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKeydown)
  desktop.removeEventListener('change', onBreakpoint)
  document.body.style.overflow = ''
  setBackgroundInert(false)
})
</script>

<style scoped>
.rotate-fade-enter-active,
.rotate-fade-leave-active {
  transition:
    opacity 0.2s ease,
    transform 0.2s ease;
}
.rotate-fade-enter-from {
  opacity: 0;
  transform: rotate(-90deg) scale(0.8);
}
.rotate-fade-leave-to {
  opacity: 0;
  transform: rotate(90deg) scale(0.8);
}

.nav-drop-enter-active,
.nav-drop-leave-active {
  transition:
    opacity 0.2s ease,
    transform 0.2s ease;
}
.nav-drop-enter-from,
.nav-drop-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
