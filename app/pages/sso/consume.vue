<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { LoaderCircle, ShieldCheck, AlertTriangle, Lock } from 'lucide-vue-next'

// (Optionnel) GSAP si tu veux garder tes anims
let gsap: any = null
try { gsap = (await import('gsap')).gsap ?? null } catch {}

const statusText = ref('Connexion sécurisée…')
const percent = ref(8)
const isSuccess = ref(false)
const isError = ref(false)
const errorMsg = ref<string | null>(null)

const prefersReduced =
  typeof window !== 'undefined'
    ? window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches === true
    : false

function animateIn() {
  if (!gsap || prefersReduced) return
  gsap.set('#card', { y: 16, opacity: 0 })
  gsap.to('#card', { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' })
  gsap.to('#progressBar', { scaleX: 1, transformOrigin: '0 50%', duration: 1.2, ease: 'power2.out' })
}
function animateSuccess() {
  if (!gsap || prefersReduced) return
  const tl = gsap.timeline()
  tl.to('#progressWrap', { opacity: 0, duration: 0.25 }).fromTo(
    '#successIcon',
    { scale: 0.8, opacity: 0 },
    { scale: 1, opacity: 1, duration: 0.35, ease: 'back.out(2)' }
  )
}
function animateError() {
  if (!gsap || prefersReduced) return
  gsap.fromTo('#card', { x: -6 }, { x: 0, duration: 0.35, ease: 'elastic.out(1,0.4)' })
}
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))

async function fetchWithTimeout(input: RequestInfo, init: RequestInit = {}, ms = 12000) {
  const ctrl = new AbortController()
  const id = setTimeout(() => ctrl.abort(), ms)
  try {
    const res = await fetch(input, { ...init, signal: ctrl.signal })
    return res
  } finally {
    clearTimeout(id)
  }
}

function getCookie(name: string): string | undefined {
  return document.cookie.split('; ').find((row) => row.startsWith(name + '='))?.split('=')[1]
}

onMounted(async () => {
  const token = new URLSearchParams(location.search).get('token')
  if (!token) return location.replace('/login?err=missing_token')

  animateIn()

  // base API depuis nuxt.config (public.apiBase)
  const { public: cfg } = useRuntimeConfig()
  const API = (cfg.apiBase || 'https://app.kaliva.ch').replace(/\/$/, '')

  try {
    statusText.value = 'Initialisation de la session…'
    percent.value = 20

    // 1) Place le cookie XSRF-TOKEN
    await fetchWithTimeout(`${API}/sanctum/csrf-cookie`, { credentials: 'include' }, 10000)

    statusText.value = 'Échange du lien SSO…'
    percent.value = 55

    // 2) POST exchange AVEC X-XSRF-TOKEN (indispensable en Sanctum)
    const rawXsrf = getCookie('XSRF-TOKEN') // encodé URL
    const xsrf = rawXsrf ? decodeURIComponent(rawXsrf) : ''

    const r = await fetchWithTimeout(
      `${API}/api/v1/auth/sso/exchange`,
      {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          'X-Requested-With': 'XMLHttpRequest',
          'X-XSRF-TOKEN': xsrf,
        },
        body: JSON.stringify({ token }),
      },
      12000
    )

    // 402 → abonnement requis
    if (r.status === 402) {
      const j = await r.json().catch(() => ({} as any))
      statusText.value = 'Abonnement requis, redirection…'
      percent.value = 90
      await sleep(350)
      location.replace(j.checkout_url || '/pricing')
      return
    }

    if (!r.ok) {
      isError.value = true
      errorMsg.value = `Erreur SSO (${r.status})`
      statusText.value = 'Échec de la connexion SSO'
      percent.value = 100
      animateError()
      await sleep(600)
      location.replace('/login?err=sso_failed')
      return
    }

    // 3) Succès → pose le flag et redirige vers la cible
    const j = await r.json().catch(() => ({} as any))
    statusText.value = 'Connexion réussie, préparation…'
    percent.value = 100
    isSuccess.value = true
    animateSuccess()

    // Flag anti-rebouclage (le garde lira ceci une seule fois)
    sessionStorage.setItem('just_sso', '1')

    const target = new URL(j.redirect_to || '/property', location.origin)
    target.searchParams.set('from', 'sso')
    await sleep(350) // micro souffle d’UX
    location.replace(target.toString())
  } catch (e: any) {
    isError.value = true
    statusText.value = e?.name === 'AbortError' ? 'Temps de réponse dépassé' : 'Impossible de terminer la connexion'
    errorMsg.value = 'Erreur réseau'
    percent.value = 100
    animateError()
    await sleep(500)
    location.replace('/login?err=sso_failed')
  }
})
</script>

<template>
  <div
    class="min-h-screen relative grid place-items-center p-6 text-neutral-900 dark:text-neutral-100
           bg-gradient-to-b from-neutral-50 to-white dark:from-neutral-950 dark:to-neutral-900">

    <!-- Dégradé décoratif -->
    <div aria-hidden="true"
         class="pointer-events-none absolute inset-0 overflow-hidden">
      <div class="absolute -top-40 -left-32 h-72 w-72 rounded-full bg-indigo-400/15 blur-3xl dark:bg-indigo-500/10"></div>
      <div class="absolute -bottom-40 -right-32 h-80 w-80 rounded-full bg-violet-400/15 blur-3xl dark:bg-violet-500/10"></div>
    </div>

    <div id="card"
         class="relative w-full max-w-md rounded-2xl border border-neutral-200/60 bg-white/80 backdrop-blur
                shadow-[0_10px_40px_-10px_rgba(0,0,0,0.25)] p-6
                dark:bg-neutral-900/70 dark:border-neutral-800/80">

      <!-- En-tête -->
      <div class="flex items-center gap-3">
        <div class="floaty inline-flex h-10 w-10 items-center justify-center rounded-xl
                    bg-indigo-50 text-indigo-600 ring-1 ring-indigo-200 dark:bg-indigo-900/40 dark:text-indigo-200 dark:ring-indigo-800/60">
          <Lock class="h-5 w-5" aria-hidden="true" />
        </div>
        <div class="text-left">
          <p class="text-xs uppercase tracking-wider text-neutral-500 dark:text-neutral-400">SSO sécurisé</p>
          <h1 class="text-lg font-semibold">Redirection vers les listings</h1>
        </div>
      </div>

      <!-- Corps -->
      <div class="mt-6 space-y-4">
        <p class="text-sm text-neutral-600 dark:text-neutral-300" aria-live="polite">
          {{ statusText }}
        </p>

        <!-- Barre de progression -->
        <div id="progressWrap" class="mt-2">
          <div class="h-2 w-full overflow-hidden rounded-full bg-neutral-200/80 dark:bg-neutral-800">
            <div id="progressBar"
                 class="h-full origin-left rounded-full bg-gradient-to-r from-indigo-500 to-violet-500
                        transition-[width] duration-500 ease-out"
                 :style="{ width: Math.min(percent, 100) + '%' }" />
          </div>
          <div class="mt-2 flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-400">
            <span>Initialisation</span>
            <span>{{ Math.min(percent, 100) }}%</span>
          </div>
        </div>

        <!-- Succès -->
        <div v-if="isSuccess" id="successIcon" class="mt-4 inline-flex items-center gap-2 rounded-md
                    bg-emerald-50 px-3 py-2 text-emerald-700 ring-1 ring-emerald-200
                    dark:bg-emerald-900/20 dark:text-emerald-200 dark:ring-emerald-900/40">
          <ShieldCheck class="h-4 w-4" aria-hidden="true" />
          <span class="text-xs">Authentifié — redirection en cours…</span>
        </div>

        <!-- Erreur -->
        <div v-if="isError" id="errorWrap" class="mt-4 inline-flex items-center gap-2 rounded-md
                    bg-rose-50 px-3 py-2 text-rose-700 ring-1 ring-rose-200
                    dark:bg-rose-900/20 dark:text-rose-200 dark:ring-rose-900/40">
          <AlertTriangle class="h-4 w-4" aria-hidden="true" />
          <span class="text-xs">Une erreur s’est produite{{ errorMsg ? ` : ${errorMsg}` : '' }}</span>
        </div>

        <!-- Subtle loader (fallback si pas de GSAP) -->
        <div class="mt-2 inline-flex items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400">
          <LoaderCircle class="h-4 w-4 animate-spin" aria-hidden="true" />
          <span>Ne fermez pas cette fenêtre…</span>
        </div>
      </div>

      <!-- Footer: petites garanties -->
      <div class="mt-6 grid grid-cols-2 gap-2 text-[11px] text-neutral-500 dark:text-neutral-400">
        <div class="rounded-md border border-neutral-200/60 p-2 dark:border-neutral-800">
          Cookies de session • Sanctum
        </div>
        <div class="rounded-md border border-neutral-200/60 p-2 dark:border-neutral-800">
          Transport chiffré • HTTPS
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Fallback micro-anim si GSAP absent */
#progressBar {
  transform: scaleX(1);
}
</style>
