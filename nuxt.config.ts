// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  ssr: true,
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  srcDir: 'src/',

  extends: [
    './src/layers/app1',
    './src/layers/app2'
  ],

  app: {
    head: {
      title: 'Nuxt Layers POC',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'My Container Application' }
      ]
    }
  },

  runtimeConfig: {
    // Private config (server-side only, not exposed to the client)
    backendServiceUrl: process.env.NUXT_BACKEND_SERVICE_URL,

    // Public config (exposed to client)
    public: {
      apiBaseUrl: process.env.NUXT_PUBLIC_API_BASE_URL,
      environment: process.env.NUXT_PUBLIC_ENVIRONMENT,
      enableDebug: process.env.NUXT_PUBLIC_ENABLE_DEBUG === 'true',
      features: {
        featureX: process.env.NUXT_PUBLIC_FEATURE_X_ENABLED === 'true',
        featureY: process.env.NUXT_PUBLIC_FEATURE_Y_ENABLED === 'true'
      }
    }
  }
});