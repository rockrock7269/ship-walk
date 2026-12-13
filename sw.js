/* Offline copy: once opened, the app works with no internet. */
const VERSION = 'shipwalk-single-v2';
const CORE = ['./', 'index.html', 'upload-e7fc868dad48a404.html', 'manifest.webmanifest', 'upload-9aee5bd4930d1d9c.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
const u = new URL(e.request.url);
if (e.request.method !== 'GET' || u.origin !== location.origin) return;
e.respondWith(fetch(e.request).then(res => {
if (res.ok) { const c = res.clone(); caches.open(VERSION).then(k => k.put(e.request, c)); }
return res;
}).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('index.html'))));
});
