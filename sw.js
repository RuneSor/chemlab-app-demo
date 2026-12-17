// Bump the version on every change to the app shell, so users get the new version.
// All caches share the prefix "kjemilab-": CacheStorage is shared by every app on runesor.github.io,
// so we only ever delete our own caches.
const PREFIX = "kjemilab-";
const CACHE = `${PREFIX}v4`;
const APP_SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./data/elements.json",
  "./icons/apple-touch-icon.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
];

// Hosts that are always fetched from the network (API lookups). Step 3/4 adds a separate API cache.
const NETWORK_ONLY_HOSTS = ["pubchem.ncbi.nlm.nih.gov", "wikipedia.org"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      await cache.addAll(APP_SHELL.map((url) => new Request(url, { cache: "reload" })));
      await self.skipWaiting();
    })()
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys()) {
        if (key.startsWith(PREFIX) && key !== CACHE) await caches.delete(key);
      }
      await self.clients.claim();
    })()
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (NETWORK_ONLY_HOSTS.some((h) => url.hostname === h || url.hostname.endsWith("." + h))) return;
  if (url.origin !== self.location.origin) return;

  // Stale-while-revalidate for the app shell. Never throws.
  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE);
      const cached = await cache.match(req, { ignoreSearch: true });
      const network = fetch(req)
        .then((res) => {
          if (res.ok) cache.put(req, res.clone());
          return res;
        })
        .catch(() => cached || Response.error());
      return cached || network;
    })()
  );
});
