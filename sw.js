const CACHE = 'brainscore-v1';
const urls = ['index.html', 'manifest.json', './'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(urls)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.url.startsWith(self.location.origin) && e.request.mode === 'navigate')
    e.respondWith(fetch(e.request).catch(() => caches.match('index.html')));
});
