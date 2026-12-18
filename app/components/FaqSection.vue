<script setup lang="ts">
const items = [
  { label: 'Posso importare i dati che ho già?', content: 'Sì. Importi un file Excel o CSV con unità, anagrafica e millesimi. Prima di salvare, Millesimo controlla che ogni tabella sommi a 1000.' },
  { label: 'Come gestisce le spese diverse dalle generali?', content: 'Ogni spesa si collega a una tabella: scale, ascensore, riscaldamento o una tabella tua. Puoi anche escludere le unità che non ne usufruiscono.' },
  { label: 'Che cosa succede ai miei dati dopo la prova?', content: 'Restano tuoi. Alla fine dei 14 giorni scegli se continuare o esportare tutto in Excel.' },
  { label: 'I solleciti partono senza che li controlli?', content: 'Decidi tu. Puoi farli inviare in automatico oppure approvarli uno a uno prima dell’invio.' },
  { label: 'I dati sono al sicuro?', content: 'I dati sono cifrati, salvati in Europa e coperti da backup giornalieri. Il trattamento rispetta il GDPR.' }
]
</script>

<template>
  <section id="faq" class="scroll-mt-20 py-20 lg:py-28">
    <UContainer class="max-w-3xl">
      <h2 class="text-4xl font-extrabold sm:text-5xl">Domande frequenti</h2>
      <UAccordion :items="items" class="mt-10" :ui="{ label: 'text-lg font-semibold', trigger: 'py-5' }" />
    </UContainer>
  </section>
</template>
