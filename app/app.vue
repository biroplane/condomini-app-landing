<script setup lang="ts">
useSeoMeta({
  description: 'Millesimo ripartisce le spese al millesimo, invia solleciti e prepara il rendiconto. Meno fogli di calcolo, più tempo per i condomìni.',
  ogTitle: 'Millesimo — gestione condominiale per amministratori'
})
</script>

<template>
  <UApp>
    <a href="#contenuto" class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-white focus:px-3 focus:py-2">Vai al contenuto</a>
    <SiteHeader />
    <main id="contenuto">
      <HeroSection />
      <FeaturesSection />
      <StepsSection />
      <PricingSection />
      <FaqSection />
      <SignupSection />
    </main>
    <SiteFooter />
  </UApp>
</template>
