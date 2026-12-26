const CACHE = 'blundr-shell-v5';
const CORE = [
  './assets/sounds/game_start.wav', './assets/sounds/game_end.wav', './assets/sounds/chess_move.wav',
  './', './index.html', './style.css', './app.js', './config.js',
  './manifest.webmanifest', './pwa.js', './licenses.html',
  './assets/chessground.base.css', './assets/chessground.cburnett.css',
  './icons/blundr-apple.png', './icons/blundr-192.png', './icons/blundr-512.png', './icons/blundr-maskable-512.png'
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(CORE.map(path => new URL(path, self.registration.scope)));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith('blundr-shell-') && key !== CACHE).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(request);
    const file = url.pathname.split('/').pop();
    const refresh = request.mode === 'navigate' || ['index.html', 'app.js', 'style.css', 'config.js', 'manifest.webmanifest', 'pwa.js'].includes(file);
    if (!refresh && cached) return cached;
    try {
      const response = await fetch(request);
      if (response.ok) await cache.put(request, response.clone());
      return response;
    } catch (error) {
      if (cached) return cached;
      if (request.mode === 'navigate') return await cache.match(new URL('./index.html', self.registration.scope)) || Response.error();
      throw error;
    }
  })());
});