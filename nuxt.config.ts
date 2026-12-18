export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  modules: ['@nuxt/ui', '@nuxt/fonts'],
  css: ['~/assets/css/main.css'],
  ui: { colorMode: false }, // solo tema chiaro
  app: {
    head: {
      htmlAttrs: { lang: 'it' },
      title: 'Millesimo — gestione condominiale per amministratori',
      meta: [{ name: 'robots', content: 'index, follow, noai, noimageai' }]
    }
  },
  devtools: { enabled: false },
  // Sito statico: l'HTML viene generato in build, nessun server a runtime
  routeRules: { '/**': { prerender: true } },
  nitro: { preset: 'netlify-static', compressPublicAssets: true, prerender: { routes: ['/'] } }
})
