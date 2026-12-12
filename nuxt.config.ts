import tailwindcss from '@tailwindcss/vite'
import { defineNuxtConfig } from 'nuxt/config'

export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  modules: ['@nuxt/eslint', 'nuxt-auth-utils'],
  imports: { autoImport: false },
  components: { dirs: [] },
  css: ['~/assets/css/main.css'],
  runtimeConfig: {
    database: { url: 'file:local.db', authToken: '' },
    public: { siteUrl: '' },
  },
  app: {
    pageTransition: { name: 'page', mode: 'out-in' },
    head: {
      htmlAttrs: { lang: 'id' },
      title: 'Belajar algoritma langkah demi langkah',
      titleTemplate: '%s · Glyph',
      meta: [
        { name: 'description', content: 'Belajar BFS, DFS, Dijkstra, Prim, dan DFA lewat pelajaran, simulasi langkah demi langkah, latihan prediksi, studi kasus nyata, dan tantangan kode.' },
        { name: 'theme-color', content: '#1a161a' },
        { property: 'og:site_name', content: 'Glyph' },
        { property: 'og:type', content: 'website' },
        { property: 'og:locale', content: 'id_ID' },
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
  nitro: { imports: { autoImport: true } },
})
