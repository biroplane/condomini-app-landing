<script setup lang="ts">
const items = [
  { label: 'Funzioni', to: '#funzioni' },
  { label: 'Come funziona', to: '#come-funziona' },
  { label: 'Prezzo', to: '#prezzo' },
  { label: 'Domande', to: '#faq' }
]
</script>

<template>
  <UHeader :ui="{ root: 'bg-petrol-700 border-white/15 text-white', title: 'text-white' }" mode="slideover">
    <template #title>
      <span class="font-display text-2xl font-extrabold tracking-tight">Millesimo.</span>
    </template>
    <UNavigationMenu :items="items" variant="link" :ui="{ link: 'text-white/80 hover:text-white', linkLabel: 'font-medium' }" />
    <template #right>
      <UButton to="#prova" label="Prova gratis" color="neutral" class="bg-sun text-ink hover:bg-sun/90 font-semibold focus-visible:outline-white" />
    </template>
    <template #body>
      <UNavigationMenu :items="items" orientation="vertical" class="-mx-2.5" />
    </template>
  </UHeader>
</template>
