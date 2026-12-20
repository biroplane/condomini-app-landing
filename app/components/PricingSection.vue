<script setup lang="ts">
// shortcut: listino copiato da condomini-app #32, ancora da confermare (#41); aggiornarlo a mano se cambia
const tiers = [
  { name: 'S', units: '1–12', price: '2 €' },
  { name: 'M', units: '13–40', price: '6 €' },
  { name: 'L', units: '41–120', price: '15 €' },
  { name: 'XL', units: 'oltre 120', price: '30 €' }
]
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
        <h2 class="text-4xl font-extrabold sm:text-5xl">Paghi per condominio, in base alla sua taglia.</h2>
        <p class="mt-4 max-w-md text-lg text-white/75">La taglia la calcola l'app dalle unità inserite. Un solo abbonamento annuale per lo studio, con un'unica data di rinnovo.</p>
        <ul class="mt-8 space-y-3">
          <li v-for="i in included" :key="i" class="flex items-center gap-3">
            <UIcon name="i-lucide-check" class="size-5 shrink-0 text-sun" />{{ i }}
          </li>
        </ul>
      </div>
      <div class="rounded-2xl bg-white p-7 text-ink">
        <table class="w-full text-left">
          <caption class="sr-only">Prezzo mensile per condominio secondo la taglia</caption>
          <thead class="text-sm text-muted">
            <tr><th scope="col" class="pb-2 font-medium">Taglia</th><th scope="col" class="pb-2 font-medium">Unità</th><th scope="col" class="pb-2 text-right font-medium">Al mese</th></tr>
          </thead>
          <tbody>
            <tr v-for="t in tiers" :key="t.name" class="border-t border-default">
              <th scope="row" class="py-3 font-display text-2xl font-extrabold">{{ t.name }}</th>
              <td class="py-3 tnum">{{ t.units }}</td>
              <td class="py-3 text-right text-lg font-bold tnum">{{ t.price }}</td>
            </tr>
          </tbody>
        </table>
        <p class="mt-4 text-sm text-muted">Prezzi per condominio, IVA esclusa, fatturati una volta l'anno.</p>
        <UButton to="#prova" label="Prova 14 giorni gratis" size="xl" block class="mt-6" />
      </div>
    </UContainer>
  </section>
</template>
