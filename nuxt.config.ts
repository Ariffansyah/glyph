import tailwindcss from '@tailwindcss/vite'
import { defineNuxtConfig } from 'nuxt/config'

export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  ssr: false,
  modules: ['@nuxt/eslint'],
  imports: { autoImport: false },
  components: { dirs: [] },
  css: ['~/assets/css/main.css'],
  app: {
    head: {
      htmlAttrs: { lang: 'id' },
      title: 'Glyph: simulasi BFS, Dijkstra, dan DFA langkah demi langkah',
      meta: [
        { name: 'description', content: 'Simulasikan BFS, Dijkstra, dan DFA dengan graf atau automaton buatanmu sendiri, langkah demi langkah.' },
        { name: 'theme-color', content: '#14102e' },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'icon', href: '/favicon.ico', sizes: '48x48' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;600&family=IBM+Plex+Sans:wght@400;600&family=Silkscreen&display=swap' },
      ],
    },
  },
  vite: { plugins: [tailwindcss()] },
})
