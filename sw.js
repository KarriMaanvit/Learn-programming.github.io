const CACHE_NAME = 'frontedge-v2';
const PRECACHE_URLS = [
  '/',
  'index.html',
  'about.html',
  'services.html',
  'login.html',
  'dashboard.html',
  'contact.html'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(PRECACHE_URLS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.map(k => { if (k !== CACHE_NAME) return caches.delete(k); return null; })
    ))
    .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(cached => {
      if (cached) return cached;
      return fetch(event.request).then(response => {
        // Cache opaque responses (e.g., cross-origin) cautiously
        const copy = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
        return response;
      }).catch(() => {
        // Fallback: return cached index.html for navigation requests
        if (event.request.mode === 'navigate') return caches.match('index.html');
      });
    })
  );
});
