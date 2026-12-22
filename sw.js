const CACHE_VERSION = 'cabas-3.0.0';
const KEEP = ['cabas-photos', 'cabas-cdn'];
const CORE = ['./', './index.html', './manifest.json', './icons/icon-192.png', './icons/icon-512.png', './fonts/figtree.woff2'];
const CDN = ['cdnjs.cloudflare.com', 'cdn.jsdelivr.net'];
const SLOW = 3000; // réseau très lent : au-delà, on ouvre la copie enregistrée

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_VERSION).then(c => c.addAll(CORE.map(u => new Request(u, {cache:'reload'})))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const old = (await caches.keys()).filter(k => k.startsWith('cabas-') && k !== CACHE_VERSION && !KEEP.includes(k));
    // Le module de lecture d'étiquettes (quelques Mo) survit aux mises à jour
    const cdn = await caches.open('cabas-cdn');
    for (const k of old){
      const c = await caches.open(k);
      for (const r of await c.keys()) if (CDN.includes(new URL(r.url).host) && !(await cdn.match(r))) await cdn.put(r, await c.match(r));
      await caches.delete(k);
    }
    await self.clients.claim();
  })());
});

// Une page d'erreur (panne GitHub, portail Wi-Fi) n'est ni affichée ni enregistrée
async function goodPage(r){ return r.ok && (await r.clone().text()).includes('APP_VERSION'); }
async function page(e){
  const cached = await caches.match('./index.html');
  const net = fetch(e.request.url, {cache:'no-store'}).then(async r => {
    if (!(await goodPage(r))) return cached ? null : r;
    await (await caches.open(CACHE_VERSION)).put('./index.html', r.clone());
    return r;
  });
  e.waitUntil(net.catch(() => {}));
  if (!cached) return net;
  const first = await Promise.race([net.catch(() => null), new Promise(r => setTimeout(() => r(null), SLOW))]);
  return first || cached;
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (req.mode === 'navigate'){ e.respondWith(page(e)); return; }
  const local = url.origin === location.origin;
  if (local && (url.search || url.pathname.endsWith('/version.json'))) return; // vérification de version : réseau seul
  if (local || CDN.includes(url.host)){
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
      if (r.ok || (r.type === 'opaque' && !local)){ const copy = r.clone(); e.waitUntil(caches.open(local ? CACHE_VERSION : 'cabas-cdn').then(c => c.put(req, copy))); }
      return r;
    })));
  }
  // API externes (OpenStreetMap, Open Food Facts…) : réseau direct
});
// Ne supprime que ses propres caches : toutes les applis partagent chrissorbadere.github.io.
