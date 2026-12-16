import { definePlugin } from 'nitro'

// The `cache` route rule only turns on payload extraction, which `<NuxtLink>` prefetching needs.
// Pages depend on the locale cookie, so keep them out of shared caches: no-store for HTML, and a
// short browser-only cache for payloads so a prefetched payload is reused when navigating.
export default definePlugin((nitroApp) => {
  nitroApp.hooks.hook('response', (response, event) => {
    if (response.headers.get('content-type')?.startsWith('text/html')) {
      response.headers.set('cache-control', 'private, no-store')
    }
    else if (new URL(event.req.url).pathname.endsWith('/_payload.json')) {
      response.headers.set('cache-control', 'private, max-age=120')
    }
  })
})
