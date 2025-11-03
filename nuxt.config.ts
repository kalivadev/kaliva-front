// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
    devtools: { enabled: true },
    compatibilityDate: '2025-07-15',
    modules: ['@nuxt/image', '@nuxt/fonts', '@nuxtjs/tailwindcss', 'shadcn-nuxt', '@vueuse/nuxt', 'nuxt-svgo', 'v-gsap-nuxt'],
    css: ['~/assets/css/tailwind.css', '~/assets/css/style.scss'],
    runtimeConfig: {
        public: {
            apiBase: 'https://app.kaliva.ch',
            dashboardBase: 'https://app.kaliva.ch',
        },
    },
    devServer: {
    host: 'https://kaliva.ch',
    port: 3000,
    https: false, // (ou true si tu mets des certs locaux)
  },
    vite: {
        plugins: [tailwindcss(),],
    },
    shadcn: {
        prefix: '',
        componentDir: "./app/components/ui",
    },
    vgsap: {
        presets: [],
        breakpoint: 768,
        scroller: '',
        composable: true
    },
})
