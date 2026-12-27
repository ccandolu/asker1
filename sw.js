const name6 = "iron-sector-6-" + self.registration.scope;
const assets = [
  "./",
  ".nojekyll",
  "0.glb",
  "1.glb",
  "2.wav",
  "3.wav",
  "8.wav",
  "atlas.png",
  "barlow-condensed-latin-700-normal.woff2",
  "barlow-condensed-latin-ext-700-normal.woff2",
  "cover.png",
  "design.css",
  "engine.js",
  "game.js",
  "ibm-plex-mono-latin-500-normal.woff2",
  "ibm-plex-mono-latin-ext-500-normal.woff2",
  "index.html",
  "inter-latin-500-normal.woff2",
  "inter-latin-ext-500-normal.woff2",
  "logo.svg",
  "manifest.webmanifest",
  "relief.js",
  "six.js",
  "trees.png",
];
self.addEventListener("install", (e) =>
  e.waitUntil(
    caches
      .open(name6)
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
      caches.open(name6).then(async (c) => {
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
