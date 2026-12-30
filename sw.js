const C = 'overlap-19';
const F = [
  './',
  'index.html',
  'style.css',
  'engine.js',
  'art.js',
  'themes.js',
  'motion.js',
  'pictures.js',
  'levels.js',
  'map.js',
  'game.js',
  'manifest.webmanifest',
  'icon-192.png',
  'pop.mp3',
  'wrong.mp3',
];
self.addEventListener('install', (e) =>
  e.waitUntil(
    caches
      .open(C)
      .then((c) => c.addAll(F.map((f) => new Request(f, { cache: 'reload' }))))
      .then(() => self.skipWaiting()),
  ),
);
self.addEventListener('activate', (e) =>
  e.waitUntil(
    caches
      .keys()
      .then((k) =>
        Promise.all(
          k.filter((n) => n.startsWith('overlap-') && n !== C).map((n) => caches.delete(n)),
        ),
      )
      .then(() => self.clients.claim()),
  ),
);
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request)
      .then((r) => {
        if (r.ok) {
          const copy = r.clone();
          e.waitUntil(caches.open(C).then((c) => c.put(e.request, copy)));
        }
        return r;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true })),
  );
});
