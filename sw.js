const name5 = "iron-sector-5-" + self.registration.scope;
const assets = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "logo.svg",
  "engine.js",
  "game.js",
  "relief.js",
  "0.glb",
  "1.glb",
  "atlas.png",
  "trees.png",
  "cover.png",
  "2.wav",
  "3.wav",
  "8.wav",
];
self.addEventListener("install", (e) =>
  e.waitUntil(
    caches
      .open(name5)
      .then((c) => c.addAll(assets))
      .then(() => self.skipWaiting()),
  ),
);
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", (e) => {
  if (
    e.request.method === "GET" &&
    assets.some(
      (v) => new URL(v, self.registration.scope).href === e.request.url,
    )
  )
    e.respondWith(
      caches.open(name5).then(async (c) => {
        try {
          let r = await fetch(e.request);
          if (r.ok) {
            c.put(e.request, r.clone()).catch(() => {});
            return r;
          }
        } catch {}
        return (await c.match(e.request)) || Response.error();
      }),
    );
});
