// Change VERSION whenever you update any file, so phones fetch the new copy.
const PREFIX = 'lantern-house-';
const VERSION = PREFIX + 'v1';
const FILES = ["./", "./figtree-latin-400-normal.woff2", "./figtree-latin-500-normal.woff2", "./figtree-latin-600-normal.woff2", "./icon-192.png", "./icon-512.png", "./icon-maskable-512.png", "./index.html", "./manifest.webmanifest", "./shippori-mincho-latin-500-normal.woff2", "./shippori-mincho-latin-700-normal.woff2"];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))));
});

self.addEventListener('activate', e => {
  // Only remove this app's old caches. Other apps on the same github.io address keep theirs.
  e.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(k => k.startsWith(PREFIX) && k !== VERSION).map(k => caches.delete(k))
  )).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.open(VERSION).then(c => c.match(e.request, { ignoreSearch: true })).then(hit => hit || fetch(e.request)));
});
