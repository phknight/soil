const CACHE_NAME = 'soil-calc-v1';
const URLS_TO_CACHE = ['/soil/', '/soil/index.html', '/soil/manifest.json', '/soil/icon.png.jpg'];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(URLS_TO_CACHE)));
});

self.addEventListener('fetch', event => {
  event.respondWith(caches.match(event.request).then(response => response || fetch(event.request)));
});
