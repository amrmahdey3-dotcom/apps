/* NetTools service worker — cache-first app shell for offline use.
   Must be served over HTTP(S) next to nettools.html (e.g. GitHub Pages).
   A service worker cannot run from file:// or from an in-app preview. */
var CACHE = 'nettools-v4'; /* Bump this version on EVERY publish, or browsers keep serving the old cached HTML (cache-first). The SW only re-installs when this file's bytes change. */
var FILES = ['./', './nettools.html'];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request).then(function (hit) {
    return hit || fetch(e.request).then(function (res) {
      var copy = res.clone();
      caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
      return res;
    }).catch(function () { return caches.match('./nettools.html'); });
  }));
});
