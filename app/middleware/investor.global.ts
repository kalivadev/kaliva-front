let gateInFlight = false;
let gateCacheOk: boolean | null = null;
let gateCacheTs = 0;
const CACHE_TTL_MS = 15_000;
const SSO_RETRY_KEY = 'sso_retry';

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

// Déclare proprement le type du runtime public
type PublicRuntime = {
  apiBase?: string;       // ex: 'https://app.kaliva.ch'  (recommandé)
  dashboardBase?: string; // ex: 'https://app.kaliva.ch'
};

export default defineNuxtRouteMiddleware(async (to) => {
  // Client-only (évite process/import.meta)
  if (typeof window === 'undefined') return;

  // Laisse passer les pages SSO
  if (to.path.startsWith('/sso/')) return;

  // Pages publiques
  const publicPages = new Set<string>(['/', '/login', '/signup']);
  if (publicPages.has(to.path)) return;

  // Routes protégées
  const protectedPrefixes = ['/property', '/listings'];
  if (!protectedPrefixes.some((p) => to.path.startsWith(p))) return;

  // Petit cache anti-rafales
  const now = Date.now();
  if (gateCacheOk !== null && now - gateCacheTs < CACHE_TTL_MS) {
    if (gateCacheOk) return;
    return navigateTo(makeSsoForwardUrl(to), { external: true });
  }
  if (gateInFlight) return;
  gateInFlight = true;

  try {
    const cfg = useRuntimeConfig().public as PublicRuntime;

    // Base API (toujours une string “clean”)
    const RAW_API = String(cfg.apiBase ?? 'https://app.kaliva.ch').replace(/\/+$/, '');
    // Helper: s’assure qu’on a bien UNE seule fois “/api”
    const api = (path: string) => `${RAW_API}${RAW_API.endsWith('/api') ? '' : '/api'}${path}`;

    const fromSso = to.query?.from === 'sso' || sessionStorage.getItem('just_sso') === '1';
    if (fromSso) {
      sessionStorage.removeItem('just_sso'); // one-shot
      await sleep(50);
    }

    // 1) Cookie CSRF (obligatoire pour Sanctum + credentials)
    await $fetch(api('/sanctum/csrf-cookie').replace('/api/sanctum', '/sanctum'), {
      // ^ Nuxt ofetch normalise – ce replace garde compat si RAW_API inclut déjà /api
      credentials: 'include',
      retry: 0,
    });

    // 2) Statut de session / abonnement
    const res: any = await $fetch(api('/v1/auth/sessions/status'), {
      credentials: 'include',
      headers: { 'X-Requested-With': 'XMLHttpRequest' },
      retry: 0,
    });

    if (res?.authenticated === true) {
      gateCacheOk = true;
      gateCacheTs = Date.now();
      sessionStorage.removeItem(SSO_RETRY_KEY);
      return;
    }

    // Non authentifié → tente SSO mais limite les rebonds
    const tries = Number(sessionStorage.getItem(SSO_RETRY_KEY) || '0');
    if (fromSso && tries >= 1) {
      sessionStorage.removeItem(SSO_RETRY_KEY);
      return navigateTo('/login?err=session_cookie_blocked', { replace: true });
    }
    sessionStorage.setItem(SSO_RETRY_KEY, String(tries + 1));

    gateCacheOk = false;
    gateCacheTs = Date.now();
    return navigateTo(makeSsoForwardUrl(to), { external: true });
  } catch (err: any) {
    const status =
      err?.response?.status ??
      err?.response?._data?.status ??
      err?.statusCode ??
      0;

    if (status === 402) {
      const checkout = err?.response?._data?.checkout_url || '/pricing';
      gateCacheOk = false; gateCacheTs = Date.now();
      return navigateTo(checkout, { external: true });
    }

    if (status === 429) {
      // Ne pas reboucler sur SSO quand throttle frappe
      const ra = Number(err?.response?.headers?.get?.('retry-after') || 1);
      await sleep((isNaN(ra) ? 1 : ra) * 1000);
      gateCacheOk = false; gateCacheTs = Date.now();
      return;
    }

    if (status === 404) {
      // Mauvaise base API (ex: /api/api/v1...) → évite la boucle
      return navigateTo('/login?err=bad_api_base', { replace: true });
    }

    gateCacheOk = false; gateCacheTs = Date.now();
    return navigateTo(makeSsoForwardUrl(to), { external: true });
  } finally {
    gateInFlight = false;
  }
});

function makeSsoForwardUrl(to: any): string {
  const cfg = useRuntimeConfig().public as PublicRuntime;
  const DASH = String(cfg.dashboardBase ?? 'https://app.kaliva.ch').replace(/\/+$/, '');
  const target = encodeURIComponent(to?.fullPath || to?.path || '/');
  return `${DASH}/sso/forward?to=${target}`;
}
