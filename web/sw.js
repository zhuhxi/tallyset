// 断网也能打开：有网用最新的（最多等 3 秒），没网用上次存下的那份。只存网页文件，不碰训练记录。
const C = 'tallyset-1', F = ['./', 'index.html', 'shell.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(F)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  const old = () => caches.open(C).then(c => c.match(e.request, { ignoreSearch: true }));
  const net = fetch(e.request, { cache: 'no-cache' }).then(async r => { if (r.ok) await (await caches.open(C)).put(e.request, r.clone()); return r; });
  e.waitUntil(net.catch(() => {}));
  const wait = new Promise(r => setTimeout(r, 3000)).then(old).then(r => r || net);
  e.respondWith(Promise.race([net, wait]).catch(async () => await old() || Response.error()));
});
