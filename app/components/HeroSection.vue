<script setup lang="ts">
type Tab = { label: string, value: string, millesimi: number[] }
const units = [
  { u: 'Int. 1', n: 'Rossi' }, { u: 'Int. 2', n: 'Bianchi' }, { u: 'Int. 3', n: 'Esposito' },
  { u: 'Int. 4', n: 'Ferrari' }, { u: 'Int. 5', n: 'Romano' }, { u: 'Int. 6', n: 'Conti' }, { u: 'Int. 7', n: 'Negozio Greco' }
]
// ogni tabella millesimale somma a 1000
const tabs: Tab[] = [
  { label: 'Generale', value: 'gen', millesimi: [142, 118, 165, 130, 95, 120, 230] },
  { label: 'Scale', value: 'scale', millesimi: [90, 90, 200, 200, 150, 150, 120] },
  { label: 'Ascensore', value: 'asc', millesimi: [60, 100, 150, 180, 150, 170, 190] }
]
const tab = ref('gen')
const total = ref(8400)

const rows = computed(() => {
  const m = tabs.find(t => t.value === tab.value)!.millesimi
  const cents = Math.round(total.value * 100)
  let left = cents
  const max = Math.max(...m)
  return units.map((x, i) => {
    // l'ultima unità assorbe i centesimi di arrotondamento: il totale quadra sempre
    const c = i === units.length - 1 ? left : Math.round(cents * m[i]! / 1000)
    left -= c
    return { ...x, m: m[i]!, c, w: m[i]! / max }
  })
})
const eur = (c: number) => (c / 100).toLocaleString('it-IT', { style: 'currency', currency: 'EUR' })
</script>

<template>
  <section class="bg-petrol-700 text-white">
    <UContainer class="grid gap-12 py-16 lg:grid-cols-12 lg:items-center lg:py-24">
      <div class="lg:col-span-5">
        <h1 class="text-5xl font-extrabold leading-[0.95] sm:text-6xl xl:text-7xl">
          Ogni euro al suo millesimo.
        </h1>
        <p class="mt-6 max-w-md text-lg text-white/85">
          Millesimo ripartisce le spese tra le unità, manda i solleciti e prepara il rendiconto.
          Tu gestisci i condomìni, non i fogli di calcolo.
        </p>
        <div class="mt-8 flex flex-wrap gap-3">
          <UButton to="#prova" size="xl" label="Prova 14 giorni gratis" color="neutral" class="bg-sun text-ink hover:bg-sun/90 font-semibold focus-visible:outline-white" />
          <UButton to="#come-funziona" size="xl" label="Guarda come funziona" variant="outline" color="neutral" class="bg-transparent text-white ring-white/60 hover:bg-white/10 focus-visible:outline-white" />
        </div>
        <p class="mt-4 text-sm text-white/70">Nessuna carta di credito richiesta.</p>
      </div>

      <div class="lg:col-span-7">
        <div class="rounded-2xl bg-white p-5 text-ink shadow-2xl shadow-ink/30 sm:p-7">
          <div class="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p class="text-sm font-medium text-muted">Spesa da ripartire</p>
              <p class="font-display text-4xl font-extrabold tnum" aria-live="polite">{{ eur(total * 100) }}</p>
            </div>
            <UTabs v-model="tab" :items="tabs" :content="false" size="sm" :ui="{ root: 'w-auto' }" aria-label="Tabella millesimale" />
          </div>
          <USlider v-model="total" :min="1000" :max="30000" :step="100" class="mt-5" aria-label="Importo della spesa" />

          <ul class="mt-6 divide-y divide-default">
            <li v-for="r in rows" :key="r.u" class="grid grid-cols-[4.5rem_1fr_auto] items-center gap-x-3 py-2.5 sm:grid-cols-[5.5rem_9rem_1fr_6.5rem]">
              <span class="text-sm font-semibold">{{ r.u }}</span>
              <span class="hidden truncate text-sm text-muted sm:block">{{ r.n }}</span>
              <div class="flex items-center gap-2">
                <div class="h-2.5 flex-1 rounded-full bg-petrol-100">
                  <div class="h-full origin-left rounded-full bg-petrol-600 transition-transform duration-300 ease-out motion-reduce:transition-none" :style="{ transform: `scaleX(${r.w})` }" />
                </div>
                <span class="w-14 text-right text-xs text-muted tnum">{{ r.m }}‰</span>
              </div>
              <span class="text-right font-semibold tnum">{{ eur(r.c) }}</span>
            </li>
          </ul>
          <p class="mt-4 flex items-center gap-2 text-sm text-muted">
            <UIcon name="i-lucide-check-circle-2" class="size-4 text-petrol-600" />
            Il totale quadra al centesimo, anche con gli arrotondamenti.
          </p>
        </div>
      </div>
    </UContainer>
  </section>
</template>
