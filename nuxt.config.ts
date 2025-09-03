// nuxt.config.ts
import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  devtools: { enabled: false }, // Disable in production
  ssr: true, // Enable SSR for better SEO
  nitro: {
    preset: 'static' // For static hosting
  },
  app: {
    head: {
      title: '🌌 Mê Tu Tiên - Game Tu Tiên Online',
      meta: [
        { name: 'description', content: 'Game tu tiên với Nuxt.js - Trải nghiệm hành trình tu luyện và khám phá thế giới tu tiên' },
        { name: 'keywords', content: 'game tu tiên, nuxt.js, game online, tu luyện, khám phá' },
        { name: 'author', content: 'Mê Tu Tiên Team' },
        { property: 'og:title', content: '🌌 Mê Tu Tiên - Game Tu Tiên Online' },
        { property: 'og:description', content: 'Trải nghiệm hành trình tu luyện và khám phá thế giới tu tiên' },
        { property: 'og:type', content: 'website' }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }
      ]
    }
  },
  modules: [
    '@nuxt/ui',
    '@nuxt/eslint'
  ],
  css: ['~/assets/css/main.css'],
  vite: {
    plugins: [
      tailwindcss()
    ]
  },
  // Build optimization
  build: {
    analyze: false
  }
})