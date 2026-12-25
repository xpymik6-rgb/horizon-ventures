// Работа без интернета: сначала берём свежую версию из сети, без сети отдаём сохранённую
const V = 'poker-v25';
const FILES = ['/poker/', '/poker/play/', '/poker/play/pf/index.json', '/poker/install.js', '/poker/manifest.webmanifest',
  '/poker/icons/icon-192.png', '/poker/icons/icon-512.png', '/poker/icons/favicon-48.png',
  '/poker/fonts/cg-cyrillic-4f4a82.woff2', '/poker/fonts/cg-latin-2fed1d.woff2', '/poker/fonts/fonts.css', '/poker/fonts/in-cyrillic-f03262.woff2', '/poker/fonts/in-latin-8143a9.woff2'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(FILES)));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('poker-') && k !== V).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  const own = u.origin === location.origin && u.pathname.startsWith('/poker/');
  if (!own || u.pathname.endsWith('.apk')) return;
  e.respondWith(
    fetch(e.request).then(r => {
      if (r.ok || r.type === 'opaque') { const cp = r.clone(); caches.open(V).then(c => c.put(e.request, cp)); }
      return r;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
