// Always take the newest files from the internet; the saved copy is only used when offline.
const CACHE = 'alfajar-app-1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const request = e.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return;
  e.respondWith(fetch(request, {cache:'no-cache'}).then(response => {
    if (response.ok){ const copy = response.clone(); caches.open(CACHE).then(c => c.put(request, copy)); }
    return response;
  }).catch(() => caches.match(request, {ignoreSearch:true})));
});
