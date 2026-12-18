<script setup lang="ts">
// Prezzi segnaposto: da sostituire con quelli reali
const PRICE_PER_UNIT = 0.9
const units = ref(120)
const monthly = computed(() => (units.value * PRICE_PER_UNIT).toLocaleString('it-IT', { style: 'currency', currency: 'EUR' }))
const included = [
  'Condomìni illimitati',
  'Tabelle millesimali illimitate',
  'Solleciti e ricevute automatici',
  'Preventivo, consuntivo e verbali',
  'Assistenza via email e telefono'
]
</script>

<template>
  <section id="prezzo" class="scroll-mt-20 bg-ink py-20 text-white lg:py-28">
    <UContainer class="grid gap-12 lg:grid-cols-2 lg:items-center">
      <div>
        <h2 class="text-4xl font-extrabold sm:text-5xl">Paghi per unità, non per condominio.</h2>
        <p class="mt-4 max-w-md text-lg text-white/75">Un solo prezzo. Se un condominio cresce o ne acquisisci un altro, il costo segue le unità che gestisci.</p>
        <ul class="mt-8 space-y-3">
          <li v-for="i in included" :key="i" class="flex items-center gap-3">
            <UIcon name="i-lucide-check" class="size-5 shrink-0 text-sun" />{{ i }}
          </li>
        </ul>
      </div>
      <div class="rounded-2xl bg-white p-7 text-ink">
        <p class="font-display text-6xl font-extrabold tnum">0,90&nbsp;€</p>
        <p class="text-muted">per unità immobiliare, al mese</p>
        <label for="unita" class="mt-8 block text-sm font-medium">Unità che gestisci: <span class="tnum font-bold">{{ units }}</span></label>
        <USlider id="unita" v-model="units" :min="10" :max="1000" :step="10" class="mt-3" aria-label="Numero di unità" />
        <p class="mt-6 text-lg">Stima: <strong class="tnum">{{ monthly }}</strong> al mese</p>
        <UButton to="#prova" label="Prova 14 giorni gratis" size="xl" block class="mt-6" />
      </div>
    </UContainer>
  </section>
</template>
