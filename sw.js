/* SERVICE WORKER — ALALAY (solo para el panel admin)
   - admin.html y sus archivos se guardan para abrir SIN internet (red primero, copia si no hay conexión).
   - Código de Firebase y fuentes: caché primero y se actualiza detrás.
   - Sitio público (index.html, catalogo.html) y Firestore: NO se tocan, siempre van a la red.
   Sube VERSION cuando cambies archivos. */
const VERSION = 'v4';
const CACHE = 'alalay-admin-' + VERSION;
const PRECACHE = ['./admin.html', './alalay.css', './logo.jpg', './firebase-config.js', './manifest-admin.json', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];
const EXTERNOS_OK = ['www.gstatic.com', 'fonts.googleapis.com', 'fonts.gstatic.com'];
const PUBLICAS = ['index.html', 'catalogo.html', 'sw.js', ''];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => Promise.allSettled(PRECACHE.map((u) => c.add(u)))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const mismo = url.origin === self.location.origin;
  if (!mismo && EXTERNOS_OK.indexOf(url.host) === -1) return;          // Firestore, Auth, WhatsApp...
  const archivo = (url.pathname.replace(/\/+$/, '') || '/').split('/').pop().toLowerCase();
  if (mismo && PUBLICAS.indexOf(archivo) !== -1) return;               // sitio público: siempre red
  if (req.mode === 'navigate' && archivo !== 'admin.html') return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    if (mismo) {                                                       // red primero (máx. 4 s), copia si falla
      try {
        const res = await Promise.race([fetch(req), new Promise((_, rej) => setTimeout(() => rej(new Error('lento')), 4000))]);
        if (res && res.ok) cache.put(req, res.clone());
        return res;
      } catch (err) {
        const copia = await cache.match(req, { ignoreSearch: true });
        return copia || new Response('Sin conexión y sin copia guardada. Abre el panel una vez con internet.', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
      }
    }
    const cached = await cache.match(req);                              // externos: caché primero
    const red = fetch(req).then((res) => { if (res && res.ok) cache.put(req, res.clone()); return res; }).catch(() => null);
    return cached || (await red) || new Response('', { status: 504 });
  })());
});
