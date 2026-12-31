// Medhavyoma service worker — offline-first for low-connectivity homes.
// Bump CACHE_VERSION whenever core assets change.
const CACHE_VERSION = 'medhavyoma-v4-practice-garden';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './css/design-system.css',
  './css/layout.css',
  './css/labs.css',
  './css/cinematic-3d.css',
  './css/journey.css',
  './js/app.js',
  './js/journey.js',
  './js/practice.js',
  './js/state.js',
  './js/audio.js',
  './js/confetti.js',
  './js/cinematic-3d.js',
  './js/data/syllabus.js',
  './js/data/telugu.js',
  './js/data/english.js',
  './js/data/maths.js',
  './js/labs/telugu-lab.js',
  './js/labs/english-lab.js',
  './js/labs/maths-lab.js',
  './js/labs/maths-games.js',
  './assets/images/mascot-owl.jpg',
  './assets/images/hero-sky-world.jpg',
  './assets/images/subject-telugu.jpg',
  './assets/images/subject-english.jpg',
  './assets/images/subject-maths.jpg',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION)
      .then((cache) => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return; // fonts etc: network, browser cache

  if (request.mode === 'navigate') {
    // Fresh page when online, cached shell when offline.
    event.respondWith(
      fetch(request)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE_VERSION).then((cache) => cache.put('./index.html', copy));
          return res;
        })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }

  // Stale-while-revalidate for same-origin assets (images, css, js).
  event.respondWith(
    caches.match(request).then((cached) => {
      const network = fetch(request)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE_VERSION).then((cache) => cache.put(request, copy));
          }
          return res;
        })
        .catch(() => cached);
      return cached || network;
    })
  );
});
