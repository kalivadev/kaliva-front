let gateInFlight = false
let gateCacheOk: boolean | null = null
let gateCacheTs = 0
const CACHE_TTL_MS = 15_000

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))

export default defineNuxtRouteMiddleware(async (to) => {
  // Client-only
  if (process.server) return

  // Ne jamais intercepter le flux SSO
  if (to.path.startsWith('/sso/')) return

  // Pages publiques
  const publicPages = new Set<string>(['/', '/login', '/signup'])
  if (publicPages.has(to.path)) return

  // Routes protégées
  const protectedPrefixes = ['/property', '/listings']
  if (!protectedPrefixes.some((p) => to.path.startsWith(p))) return

  // Petit cache pour éviter les rafales/HMR
  const now = Date.now()
  if (gateCacheOk !== null && now - gateCacheTs < CACHE_TTL_MS) {
    if (gateCacheOk) return
    return navigateTo(makeSsoForwardUrl(to), { external: true })
  }

  if (gateInFlight) return
  gateInFlight = true

  try {
    const { public: cfg } = useRuntimeConfig()
<<<<<<< HEAD
    const API = (cfg.apiBase || 'http://app.kaliva.ch').replace(/\/$/, '')
=======
    const API = (cfg.apiBase || 'http://kaliva.test').replace(/\/$/, '')
>>>>>>> d3cddab17a2f757ba3b2184e16c813c4751c0ff9

    const fromSso = to.query?.from === 'sso' || sessionStorage.getItem('just_sso') === '1'
    if (fromSso) {
      // consomme le flag (one-shot)
      sessionStorage.removeItem('just_sso')
      // pas de fast-redirect sur la première vérif après SSO
      // (on ne “trust” pas, on vérifie quand même)
      await sleep(50)
    }

    // 1) cookie CSRF
    await $fetch(`${API}/sanctum/csrf-cookie`, {
      credentials: 'include',
      retry: 0,
    })

    // 2) statut de session/sub
    // NOTE: tu as donné /auth/sessions/status
    const res: any = await $fetch(`${API}/api/v1/auth/sessions/status`, {
      credentials: 'include',
      headers: {
        'X-Requested-With': 'XMLHttpRequest',
      },
      retry: 0,
    })

    if (res?.authenticated === true) {
      gateCacheOk = true
      gateCacheTs = Date.now()
      return
    }

    // 200 sans authenticated=true → on force SSO
    gateCacheOk = false
    gateCacheTs = Date.now()
    return navigateTo(makeSsoForwardUrl(to), { external: true })
  } catch (err: any) {
    // ofetch jette les non-2xx
    const status =
      err?.response?.status ??
      err?.response?._data?.status ??
      err?.statusCode ??
      0

    if (status === 402) {
      const checkout =
        err?.response?._data?.checkout_url || '/pricing'
      gateCacheOk = false
      gateCacheTs = Date.now()
      return navigateTo(checkout, { external: true })
    }

    // 403 (email non vérifié) ou autres → SSO
    gateCacheOk = false
    gateCacheTs = Date.now()
    return navigateTo(makeSsoForwardUrl(to), { external: true })
  } finally {
    gateInFlight = false
  }
})

function makeSsoForwardUrl(to: ReturnType<typeof useRoute> | any): string {
  const { public: cfg } = useRuntimeConfig()
<<<<<<< HEAD
  const DASH = (cfg.dashboardBase || 'https://app.kaliva.ch').replace(/\/$/, '')
=======
  const DASH = (cfg.dashboardBase || 'http://kaliva.test').replace(/\/$/, '')
>>>>>>> d3cddab17a2f757ba3b2184e16c813c4751c0ff9
  const target = encodeURIComponent(to.fullPath || to.path)
  return `${DASH}/sso/forward?to=${target}`
}
