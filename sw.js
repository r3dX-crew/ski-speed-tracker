// Ski/speed offline mode.
// Keeps a copy of the page and its fonts on the phone so the app opens with no signal.
// The page itself is fetched fresh when the network answers within 2.5 s, so updates still arrive;
// otherwise the saved copy is used. GPS never needed the network in the first place.
const CACHE = 'skispeed-v10';

self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});

const late = ms => new Promise((_, no) => setTimeout(() => no(new Error('slow network')), ms));

async function saved(req) {
  const hit = await caches.match(req, { ignoreSearch: true, ignoreVary: true });
  if (hit) return hit;
  // Opened under a different address (for example with or without the file name): any saved page will do.
  if (req.mode === 'navigate') {
    const c = await caches.open(CACHE);
    for (const k of await c.keys()) if (/\.html?$|\/$/.test(new URL(k.url).pathname)) return c.match(k);
  }
  return Response.error();
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return; // the network check uses HEAD and must reach the real network
  const url = new URL(req.url);

  // Fonts never change: use the saved copy first.
  if (/^fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    e.respondWith((async () => {
      const hit = await caches.match(req, { ignoreVary: true });
      if (hit) return hit;
      const res = await fetch(req);
      if (res.ok || res.type === 'opaque') (await caches.open(CACHE)).put(req, res.clone());
      return res;
    })());
    return;
  }

  if (url.origin !== self.location.origin) return;

  // The page and its files: fresh from the network when it answers quickly, else the saved copy.
  e.respondWith((async () => {
    try {
      const res = await Promise.race([fetch(req), late(2500)]);
      if (res.ok) (await caches.open(CACHE)).put(req, res.clone());
      return res;
    } catch (err) {
      return saved(req);
    }
  })());
});
