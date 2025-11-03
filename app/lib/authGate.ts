let gateCache: null | { ok: boolean } = null

export async function requireInvestorSession(): Promise<boolean> {
  if (gateCache) return gateCache.ok

  // 1) prépare CSRF
  await fetch('http://kaliva.test/sanctum/csrf-cookie', { credentials: 'include' })

  // 2) interroge le statut
  const r = await fetch('http://kaliva.test/api/v1/auth/sessions/status', {
    credentials: 'include',
    headers: { 'X-Requested-With':'XMLHttpRequest' }
  })

  if (r.status === 200) {
    gateCache = { ok: true }
    return true
  }

  // 3) pas ok → décide quoi faire
  const j = await r.json().catch(()=>({}))
  if (r.status === 402 && j.checkout_url) {
    window.location.replace(j.checkout_url)
    return false
  }

  // 4) pas de session → on déclenche le SSO depuis le dashboard
  // Avec Wayfinder côté front, on as une fonction qui donne l’URL du forward sso
  // import { forward as ssoForward } from '@/routes/sso'
  // window.location.replace(ssoForward({ to: '/property' }).url)

  // Si tu n’as PAS Wayfinder côté front, mets l’URL directe du dashboard :
//   window.location.replace('https://app.kaliva.ch/sso/forward?to=/property')
  window.location.replace('http://kaliva.test/sso/forward?to=/property')
  return false
}
