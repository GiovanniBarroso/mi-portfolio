<template>
  <!-- El titular, hecho objeto: la app real se separa en sus tres capas y un
       mismo dato (la serie de press de banca) se sigue de una a otra. -->
  <div class="stack-wrap" @pointermove="onPointer" @pointerleave="resetTilt">
    <div class="scene" aria-hidden="true">
      <div ref="stageRef" class="stage" :class="`show-${active}`">
        <div class="slab slab-db">
          <p class="slab-name">series</p>
          <dl class="rows">
            <div v-for="row in rows" :key="row.name" :class="{ hit: row.hit }">
              <dt>{{ row.name }}</dt>
              <dd>{{ row.value }}</dd>
            </div>
          </dl>
        </div>

        <div class="slab slab-api" :class="{ 'is-off': active === 'db' }">
          <pre><code>{
  "dia": "Empuje",
  "ejercicio":
    "Press de banca",
  "ultima": "82,5 × 8",
  <mark>"hoy": "85 kg"</mark>
}</code></pre>
        </div>

        <div class="slab slab-ui" :class="{ 'is-off': active !== 'ui' }">
          <img
            :src="resource('mybalance-movil.webp')"
            alt=""
            width="780"
            height="1688"
            fetchpriority="high"
            decoding="async"
          />
          <span class="ring" />
        </div>
      </div>
    </div>

    <div role="group" aria-label="Capas de MyBalance" class="tabs">
      <button
        v-for="layer in layers"
        :key="layer.id"
        type="button"
        class="tab"
        :aria-pressed="active === layer.id"
        @click="active = layer.id"
      >
        {{ layer.label }}
      </button>
    </div>
    <p class="mt-3 text-center text-[15px] text-fg" aria-live="polite">{{ current.text }}</p>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { prefersReducedMotion } from '@/composables/motion'
import { resource } from '@/utils/project'

type LayerId = 'ui' | 'api' | 'db'

// Los datos son los que se ven en la captura; la tabla y el JSON son un
// esquema simplificado, no el modelo real de MyBalance.
const rows = [
  { name: 'Fondos', value: '12' },
  { name: 'Press militar', value: '40 × 6' },
  { name: 'Press de banca', value: '82,5 × 8', hit: true },
]

const layers: { id: LayerId; label: string; text: string }[] = [
  { id: 'ui', label: 'Pantalla', text: 'MyBalance en web, Android e iOS' },
  { id: 'api', label: 'API', text: 'Un contrato para las tres plataformas' },
  { id: 'db', label: 'Base de datos', text: 'PostgreSQL con seguridad por filas' },
]

const active = ref<LayerId>('ui')
const current = computed(() => layers.find((l) => l.id === active.value)!)

/** Con ratón, la pieza gira unos grados hacia el puntero. */
const stageRef = ref<HTMLElement | null>(null)
function setTilt(x: number, y: number) {
  stageRef.value?.style.setProperty('--tx', `${x}deg`)
  stageRef.value?.style.setProperty('--ty', `${y}deg`)
}
function onPointer(e: PointerEvent) {
  if (e.pointerType !== 'mouse' || prefersReducedMotion) return
  const r = (e.currentTarget as HTMLElement).getBoundingClientRect()
  setTilt(((e.clientY - r.top) / r.height - 0.5) * -10, ((e.clientX - r.left) / r.width - 0.5) * 16)
}
const resetTilt = () => setTilt(0, 0)
</script>

<style scoped>
/* Todo se mide desde --w (ancho de una lámina), así que la pieza escala
   entera entre móvil y escritorio sin reglas aparte. */
.stack-wrap {
  --w: clamp(9.75rem, 50vw, 13rem);
  --gap: calc(var(--w) * 0.44);
  --ink: #1c1503;
  --paper: #fffaf0;
}
@media (min-width: 1024px) {
  .stack-wrap {
    --w: clamp(13rem, 19vw, 16.5rem);
  }
}

.scene {
  position: relative;
  width: calc(var(--w) * 1.74);
  height: calc(var(--w) * 1.86);
  margin-inline: auto;
}
.stage {
  position: absolute;
  left: 50%;
  bottom: calc(var(--w) * -0.2);
  width: var(--w);
  height: calc(var(--w) * 1.5);
  margin-left: calc(var(--w) * -0.5);
  transform-style: preserve-3d;
  transform: rotateX(calc(54deg + var(--tx, 0deg))) rotateZ(calc(-38deg + var(--ty, 0deg)));
  transition: transform 0.35s var(--ease-out);
  animation: tilt 1.3s 0.35s cubic-bezier(0.65, 0, 0.2, 1) backwards;
}

.slab {
  position: absolute;
  inset: 0;
  overflow: hidden;
  border-radius: calc(var(--w) * 0.09);
  font-size: calc(var(--w) * 0.074);
  line-height: 1.4;
  transition:
    opacity 0.35s ease,
    transform 0.5s var(--ease-out);
}
.slab-db {
  background: var(--paper);
  color: var(--ink);
  transform: translateZ(0);
  /* El canto de la lámina: sombras de 1px hacia el lado que se ve */
  box-shadow:
    -1px 1px 0 #d9c79a,
    -2px 2px 0 #d9c79a,
    -3px 3px 0 #d9c79a,
    -4px 4px 0 #d9c79a,
    -18px 22px 40px rgb(90 55 0 / 0.45);
}
.slab-api {
  background: #2a2108;
  color: #f7e9c4;
  transform: translateZ(var(--gap));
  box-shadow:
    -1px 1px 0 #0e0a01,
    -2px 2px 0 #0e0a01,
    -3px 3px 0 #0e0a01,
    -4px 4px 0 #0e0a01;
  animation: lift-1 1.3s 0.35s cubic-bezier(0.65, 0, 0.2, 1) backwards;
}
.slab-ui {
  background: #0a0a0a;
  transform: translateZ(calc(var(--gap) * 2));
  box-shadow:
    -1px 1px 0 #3a3a36,
    -2px 2px 0 #3a3a36,
    -3px 3px 0 #3a3a36,
    -4px 4px 0 #3a3a36;
  animation: lift-2 1.3s 0.35s cubic-bezier(0.65, 0, 0.2, 1) backwards;
}
.slab.is-off {
  opacity: 0;
}
/* La capa elegida sube al hueco que dejan las de encima */
.show-api .slab-db {
  transform: translateZ(calc(var(--gap) * 0.6));
}
.show-api .slab-api {
  transform: translateZ(calc(var(--gap) * 1.6));
}
.show-db .slab {
  transform: translateZ(var(--gap));
}

/* ── Contenido: pegado al borde inferior, lo que asoma entre láminas ── */
.slab-db {
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
}
.slab-name {
  position: absolute;
  top: 0;
  inset-inline: 0;
  padding: 0.8em 1.1em;
  background: rgb(28 21 3 / 0.08);
  font-weight: 700;
}
.rows > div {
  display: flex;
  justify-content: space-between;
  gap: 0.5em;
  padding: 1.35em 1em;
  border-top: 1px solid rgb(28 21 3 / 0.18);
  font-size: 0.94em;
  font-weight: 500;
}
.rows dt,
.rows dd {
  text-wrap: nowrap;
}
.rows > .hit {
  background: var(--accent-field);
  font-weight: 800;
}
.slab-api pre {
  position: absolute;
  inset-inline: 1em;
  bottom: 1em;
  font-family: ui-monospace, 'Cascadia Code', 'SF Mono', Menlo, monospace;
  font-size: 0.92em;
  line-height: 1.95;
}
.slab-api mark {
  padding: 0.25em 0.4em;
  margin-left: -0.4em;
  border-radius: 0.3em;
  background: var(--accent-field);
  color: var(--ink);
  font-weight: 700;
}
.slab-ui img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: bottom;
}
/* Rodea «85 kg» en la captura (558–686 × 1486–1534 de 780×1688) */
.ring {
  position: absolute;
  left: 70%;
  top: 81.2%;
  width: 19.6%;
  height: 6.4%;
  border: calc(var(--w) * 0.014) solid var(--accent-field);
  border-radius: 999px;
  animation: ring 0.5s 1.6s var(--ease-out) backwards;
}

/* ── Selector de capa ── */
.tabs {
  display: flex;
  width: fit-content;
  margin: 1rem auto 0;
  border: 1.5px solid var(--ink);
  border-radius: 0.5rem;
  overflow: hidden;
}
.tab {
  min-height: 2.75rem;
  padding-inline: 1rem;
  color: var(--ink);
  font-size: 0.9375rem;
  font-weight: 600;
  white-space: nowrap;
  transition: background-color 0.2s ease;
}
.tab + .tab {
  border-left: 1.5px solid var(--ink);
}
.tab:hover {
  background: rgb(28 21 3 / 0.1);
}
.tab[aria-pressed='true'] {
  background: var(--ink);
  color: var(--paper);
}
.tab:focus-visible {
  outline-offset: -5px;
}
.tab[aria-pressed='true']:focus-visible {
  outline-color: var(--paper);
}

/* Entrada: un móvil de frente que se tumba y se abre en capas */
@keyframes tilt {
  from {
    transform: translateY(-12%) rotateX(0) rotateZ(0);
  }
}
@keyframes lift-1 {
  from {
    transform: translateZ(1px);
  }
}
@keyframes lift-2 {
  from {
    transform: translateZ(2px);
  }
}
@keyframes ring {
  from {
    opacity: 0;
    scale: 2;
  }
}
</style>
