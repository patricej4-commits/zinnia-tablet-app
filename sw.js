// Offline support: serve from cache, refresh in the background so updates arrive next launch.
const CACHE = 'zinnia-v72';
const FILES = [
  './', './index.html', './manifest.webmanifest', './css/style.css',
  './js/app.js', './js/fun.js', './js/chips.js', './js/games.js', './js/speech.js', './js/store.js', './js/util.js', './js/visuals.js', './js/worlds.js',
  './js/data/maths.js', './js/data/phonics.js', './js/data/grammar.js', './js/data/listening.js', './js/data/reading.js',
  './js/data/myworld.js', './js/data/bible.js', './js/data/spelling.js', './js/data/realwords.js', './js/data/workbook.js', './js/data/rules.js', './js/data/health.js', './js/data/isexam.js', './js/data/plantsmore.js', './js/data/bookplants.js', './js/data/bookmore.js', './js/data/teacher.js', './js/data/teacher2.js', './js/data/itguide.js', './js/data/primebook.js', './js/data/remember.js', './js/data/term2.js', './js/puzzles.js', './js/exam.js', './js/data/pictures.js',
  './icons/icon.svg', './icons/icon-192.png', './icons/icon-512.png',
];

// Install: save every file fresh from the internet. One file failing must not stop the update.
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.allSettled(FILES.map(f => fetch(f, { cache: 'reload' }).then(r => (r.ok ? c.put(f, r) : null))))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Internet first (so all the files are always the same version), the saved copy when there is no
// internet or it is too slow (after 4 seconds).
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return; // fonts etc.: the browser handles them
  e.respondWith(caches.open(CACHE).then(async cache => {
    const fromNet = fetch(e.request, { cache: 'no-cache' }).then(res => {
      if (res && res.ok) cache.put(e.request, res.clone());
      return res;
    });
    const timeout = new Promise(r => setTimeout(r, 4000, null));
    try {
      const res = await Promise.race([fromNet, timeout]);
      if (res) return res;
    } catch (err) { /* no internet */ }
    const cached = await cache.match(e.request, { ignoreSearch: true });
    return cached || fromNet;
  }));
});
