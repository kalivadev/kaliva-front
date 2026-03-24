import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
    devtools: {enabled: true},
    compatibilityDate: '2025-07-15',
    modules: ['@nuxt/image', '@nuxt/fonts', '@nuxtjs/tailwindcss', 'shadcn-nuxt', '@vueuse/nuxt', 'nuxt-svgo', 'v-gsap-nuxt', 
      'motion-v/nuxt'],
    css: ['~/assets/css/tailwind.css', '~/assets/css/style.scss'],
    components: {
        dirs: [
            '~/components',
            '~/components/homepage',
        ]
    },
    nitro: {
    debug: true,
    devProxy: {
      '/kaliva-api/': { target: 'http://kaliva.test/', changeOrigin: true },
    },
  },
  runtimeConfig: {
    public: {
      apiBase: process.env.NUXT_PUBLIC_API_BASE
        ?? (process.dev ? '/kaliva-api/api/v1' : 'https://app.kaliva.ch/api/v1'),
    },
  },
    vite: {
        plugins: [tailwindcss(),],
        server: {
            allowedHosts: ['georgianna-lowerable-laurene.ngrok-free.dev'],
        },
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
    }
})
