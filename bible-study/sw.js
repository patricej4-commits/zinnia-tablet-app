// Saves the whole app on the phone at install so it opens with no connection.
// Raise VERSION whenever any file changes; phones then download the new copy.
const VERSION = "kjv-1";
importScripts("books.js");
const SHELL = ["index.html", "books.js", "oldwords.js", "app.js", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", ...BOOKS.map(b => `data/kjv/${b[0]}.json`)];
const EXTRA = ["data/words/H.json", "data/words/G.json", ...BOOKS.flatMap(b => [`data/refs/${b[0]}.json`, `data/notes/${b[0]}.json`, `data/explain/${b[0]}.txt`])];
self.addEventListener("install", e => e.waitUntil((async () => {
  const c = await caches.open(VERSION);
  await c.addAll(SHELL.map(u => new Request(u, { cache: "reload" })));
  await Promise.all(EXTRA.map(u => fetch(u, { cache: "reload" }).then(r => r.ok && c.put(u, r)).catch(() => {})));
  await self.skipWaiting();
})()));
self.addEventListener("activate", e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith("kjv-") && k !== VERSION) await caches.delete(k);
  await clients.claim();
})()));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const u = new URL(e.request.url), font = /^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if (u.origin !== location.origin && !font) return;
  e.respondWith((async () => {
    const c = await caches.open(VERSION);
    const hit = await c.match(u.pathname.endsWith("/") && !font ? "index.html" : e.request, { ignoreSearch: !font });
    if (hit) return hit;
    const r = await fetch(e.request);
    if (r.ok || (font && r.type === "opaque")) c.put(e.request, r.clone());
    return r;
  })());
});
