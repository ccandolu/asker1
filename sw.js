const name6 = "iron-sector-9-" + self.registration.scope;
const assets = [
  "./",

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
  "touch.css",
  "engine.js",
  "game.js",
  "relief7.js",
  "sector.js",
  "effects7.js",
  "air.js",
  "v8.css",
  "atlas8.js",
  "fleet8.js",
  "live8.js",
  "v8.js","nine.js","nine.css",
  "sector.css",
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
self.addEventListener("activate", (e) =>
  e.waitUntil(
    Promise.all([
      self.clients.claim(),
      caches.delete("iron-sector-8-" + self.registration.scope),
      caches.delete("iron-sector-7-" + self.registration.scope),
      caches.delete("iron-sector-6-mobile1-" + self.registration.scope),
    ]),
  ),
);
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
