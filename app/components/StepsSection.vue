<script setup lang="ts">
const steps = [
  { title: 'Importa il condominio', text: 'Carica il foglio Excel con unità, proprietari e millesimi. Le tabelle vengono riconosciute e controllate: devono sommare a 1000.' },
  { title: 'Registra le spese', text: 'Inserisci la fattura o inoltrala per email. Scegli la tabella e Millesimo calcola la quota di ogni unità.' },
  { title: 'Lascia fare ai processi', text: 'Rate, solleciti, ricevute e rendiconto partono alle scadenze. Tu controlli e approvi.' }
]
</script>

<template>
  <section id="come-funziona" class="scroll-mt-20 bg-white py-20 lg:py-28">
    <UContainer>
      <h2 class="max-w-2xl text-4xl font-extrabold sm:text-5xl">Operativo in un pomeriggio.</h2>
      <ol class="mt-12 grid gap-10 md:grid-cols-3">
        <li v-for="(s, i) in steps" :key="s.title" class="border-t-4 border-petrol-600 pt-5">
          <span class="font-display text-5xl font-extrabold text-petrol-600 tnum">{{ i + 1 }}</span>
          <h3 class="mt-3 text-2xl font-bold">{{ s.title }}</h3>
          <p class="mt-2 text-muted">{{ s.text }}</p>
        </li>
      </ol>
    </UContainer>
  </section>
</template>
