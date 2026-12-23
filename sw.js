const CACHE = 'olrev-v202612230323';
const CORE = ['./', './index.html', './start.html', './manifest.webmanifest', './favicon.png', './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => { const old = ks.filter(k => k !== CACHE && /^olrev-v202612230323/.test(k)); return Promise.all(old.map(k => caches.delete(k))).then(() => self.clients.claim()).then(() => old.length ? self.clients.matchAll({type: 'window'}).then(cs => cs.forEach(c => { try { c.navigate(c.url); } catch (x) {} })) : 0); })); });
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.hostname.includes('openrouter.ai') || url.hostname.includes('anthropic.com') || url.hostname.includes('huggingface.co') || url.hostname.includes('hf.co') || url.hostname.includes('elevenlabs.io') || url.hostname.includes('googleapis.com')) return;
  if (req.mode === 'navigate' && url.origin === self.location.origin) { e.respondWith(fetch(req).then(res => { if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); } return res; }).catch(() => caches.match(req, {ignoreSearch: true}).then(h => h || caches.match('./index.html')))); return; }
  e.respondWith(caches.match(req, {ignoreSearch: true}).then(hit => {
    const net = fetch(req).then(res => { if (res && (res.ok || res.type === 'opaque')) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); } return res; }).catch(() => hit || caches.match('./index.html'));
    return hit || net;
  }));
});
