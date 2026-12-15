import { requests } from './app/data/mock'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-02',
  devtools: { enabled: false },
  css: ['~/assets/css/main.css'],
  app: {
    baseURL: process.env.NUXT_APP_BASE_URL || '/',
    buildAssetsDir: '/assets/',
    head: {
      title: 'WorkFlow — система заявок',
      htmlAttrs: { lang: 'ru' },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'WorkFlow — система управления заявками: список, фильтры, детали, комментарии' }
      ]
    }
  },
  future: {
    compatibilityVersion: 4
  },
  experimental: {
    payloadExtraction: false
  },
  typescript: {
    strict: true
  },
  nitro: {
    prerender: {
      routes: ['/', '/login', '/dashboard', '/requests', '/profile', ...requests.map((r) => `/requests/${r.id}`)]
    }
  },
  hooks: {
    'prerender:routes'({ routes }) {
    }
  }
})