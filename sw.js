/* Offline app shell. Only active when served over http(s) (file:// cannot register a SW). */
const CACHE = 'trello-personal-v4';
const ASSETS = [
  './trello.html',
  './app.js',
  './styles.css',
  './tailwind.css',
  './fonts.css',
  './vendor/sortable.min.js',
  './manifest.webmanifest',
  './icon.svg',
  /* self-hosted fonts, so a cold offline start still has the right type */
  './vendor/fonts/google-sans-italic-400-700-latin-ext.woff2',
  './vendor/fonts/google-sans-italic-400-700-latin.woff2',
  './vendor/fonts/google-sans-normal-400-700-latin-ext.woff2',
  './vendor/fonts/google-sans-normal-400-700-latin.woff2',
  './vendor/fonts/inter-italic-100-900-latin-ext.woff2',
  './vendor/fonts/inter-italic-100-900-latin.woff2',
  './vendor/fonts/inter-normal-100-900-latin-ext.woff2',
  './vendor/fonts/inter-normal-100-900-latin.woff2',
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  /* never cache Google Fonts requests in the app cache - stale fonts are worse than a re-fetch */
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(req).then((hit) => {
      if (hit) return hit;
      return fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
          return res;
        })
        .catch(() => caches.match('./trello.html'));
    })
  );
});
