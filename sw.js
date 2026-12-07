/* رحلة مع ونس — يخلي الموقع يشتغل كتطبيق ويفتح من غير نت بعد أول زيارة */
const CACHE = 'wones-v1';
const CORE = ['./', './index.html', './alaab.html', './sibaq.html', './manifest.webmanifest', './pwa.js', './icons/icon-192.png', './icons/icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.hostname.endsWith('goatcounter.com') || url.hostname === 'gc.zgo.at' || url.hostname.endsWith('supabase.co')) return;
  const isPage = req.mode === 'navigate' || (url.origin === location.origin && url.pathname.endsWith('.html'));
  if (isPage) {
    // الصفحات: من النت الأول عشان أي تحديث يظهر، ولو مفيش نت من النسخة المحفوظة
    e.respondWith(fetch(req).then(r => { const cp = r.clone(); caches.open(CACHE).then(c => c.put(req, cp)); return r; })
      .catch(() => caches.match(req, {ignoreSearch: true}).then(r => r || caches.match('./index.html'))));
    return;
  }
  // باقي الملفات (خطوط، صور، سكربتات): من المحفوظ الأول وتتحدث في الخلفية
  e.respondWith(caches.match(req).then(hit => {
    const net = fetch(req).then(r => { if (r.ok || r.type === 'opaque') { const cp = r.clone(); caches.open(CACHE).then(c => c.put(req, cp)); } return r; }).catch(() => hit);
    return hit || net;
  }));
});
