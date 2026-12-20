// Stride offline cache v21.
// Essential shell is cached on install; exercise photos are cached as you view
// them, so one missing/slow image can never block the whole app updating.
// Map tiles always come from the network.
const CACHE = "stride-v21fix";
const SHELL = ["./", "./index.html", "./manifest.webmanifest", "./leaflet/leaflet.js", "./leaflet/leaflet.css", "./lib/fflate.js", "./ex9.js", "./icon-180.png", "./icon-192.png", "./icon-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL))); self.skipWaiting(); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const u = new URL(req.url);
  if (u.origin !== location.origin) return;
  if (req.headers.has("range")) return;
  const isPage = req.mode === "navigate" || u.pathname.endsWith("/") || u.pathname.endsWith("/index.html");
  if (isPage) {
    e.respondWith(fetch(req).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put("./index.html", copy)); return r; })
      .catch(() => caches.match("./index.html")));
    return;
  }
  e.respondWith(caches.match(req).then(hit => {
    const network = fetch(req).then(r => {
      if (r && r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return r;
    }).catch(() => hit);
    return hit || network;
  }));
});
