export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  modules: ['@nuxt/ui', '@nuxt/fonts'],
  css: ['~/assets/css/main.css'],
  ui: { colorMode: false }, // solo tema chiaro
  app: {
    head: {
      htmlAttrs: { lang: 'it' },
      title: 'Millesimo — gestione condominiale per amministratori'
    }
  },
  devtools: { enabled: false }
})
