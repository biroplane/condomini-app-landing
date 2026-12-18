<script setup lang="ts">
const features = [
  { icon: 'i-lucide-percent', title: 'Ripartizione per tabella millesimale', text: 'Generale, scale, ascensore, riscaldamento: ogni spesa usa la sua tabella. Consumi e quote fisse nella stessa ripartizione.', big: true },
  { icon: 'i-lucide-bell-ring', title: 'Solleciti automatici', text: 'Promemoria e solleciti partono da soli alla scadenza delle rate, con il tono che scegli tu.' },
  { icon: 'i-lucide-file-text', title: 'Preventivo e consuntivo', text: 'Il rendiconto si compila dalle spese registrate, con lo stato patrimoniale e il riparto per unità.' },
  { icon: 'i-lucide-users', title: 'Anagrafica di proprietari e inquilini', text: 'Subentri, usufruttuari e quote di spesa tra proprietario e conduttore, sempre aggiornati.' },
  { icon: 'i-lucide-calendar-check', title: 'Assemblee senza rincorse', text: 'Convocazioni, deleghe e verbali: l’ordine del giorno si prepara dai dati del condominio.', big: true },
  { icon: 'i-lucide-landmark', title: 'Scadenze fiscali', text: 'Ritenute d’acconto e F24 con scadenze in calendario e importi già calcolati.' }
]
</script>

<template>
  <section id="funzioni" class="scroll-mt-20 py-20 lg:py-28">
    <UContainer>
      <h2 class="max-w-2xl text-4xl font-extrabold sm:text-5xl">Il lavoro ripetitivo lo fa Millesimo.</h2>
      <p class="mt-4 max-w-xl text-lg text-muted">Dalla prima fattura al rendiconto di fine anno, ogni passaggio parte dagli stessi dati.</p>
      <div class="mt-12 grid gap-4 md:grid-cols-3">
        <UPageCard
          v-for="f in features"
          :key="f.title"
          :icon="f.icon"
          :title="f.title"
          :description="f.text"
          variant="outline"
          :class="f.big ? 'md:col-span-2' : ''"
          :ui="{ leadingIcon: 'text-petrol-600', title: 'font-display text-2xl font-bold' }"
        />
      </div>
    </UContainer>
  </section>
</template>
