export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },
  css: [
    "~/assets/css/index.css",
    "~/assets/css/CareServiceModal.css",
    "~/assets/css/CreditInfoModal.css",
    "~/assets/css/LanguageModal.css",
    "~/assets/css/PaymentModal.css",
    "~/assets/css/SocialNetworkModal.css",
    "~/assets/css/nutrition.css",
    "~/assets/css/premium-done.css",
    "~/assets/css/profile.css",
    "~/assets/css/exercises-category.css",
    "~/assets/css/exercises-detail.css",
    "~/assets/css/exercises-type.css",
    "~/assets/css/premium.css",
    "~/assets/css/programs.css",
  ],
  app: {
    head: {
      htmlAttrs: {
        lang: 'ru'
      },
      link: [
        {
          rel: 'preload',
          href: '/fonts/Gropled-Bold.otf',
          as: 'font',
          type: 'font/otf',
          crossorigin: 'anonymous',
        },
      ],
    }
  },
  modules: ['@nuxt/image'],
  image: {
    presets: {
      desktop: {
        modifiers: {
          format: 'webp',
          quality: 80,
        },
      },
    },
  },
})