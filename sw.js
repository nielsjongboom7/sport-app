/* Bewaart alleen de app zelf, zodat hij ook zonder internet opent. Gegevens van intervals.icu komen hier niet in. */
const C = "wielrennen-1.1.0", F = ["./", "index.html", "app.css", "app.js", "dashboard.js", "manifest.webmanifest", "icoon.svg", "icoon-180.png", "icoon-192.png"];
self.addEventListener("install", (e) => { self.skipWaiting(); e.waitUntil(caches.open(C).then((c) => c.addAll(F))); });
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith("wielrennen-") && x !== C).map((x) => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then((r) => { if (r.ok) { const k = r.clone(); caches.open(C).then((c) => c.put(e.request, k)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
