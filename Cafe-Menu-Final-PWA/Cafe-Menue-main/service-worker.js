const CACHE_NAME = 'cafe-owner-shell-v1';
const APP_SHELL = ['./owner-manifest.json', './owner-icon.svg'];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)));
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))));
  self.clients.claim();
});

// Always fetch HTML from the live site first so owner changes/deployments are not hidden by stale cache.
self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  if (request.mode === 'navigate' || request.destination === 'document') {
    event.respondWith(fetch(request).catch(() => caches.match('./owner.html')));
    return;
  }
  if (['owner-manifest.json', 'owner-icon.svg'].some((file) => new URL(request.url).pathname.endsWith(file))) {
    event.respondWith(caches.match(request).then((cached) => cached || fetch(request)));
  }
});
