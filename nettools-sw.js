/* NetTools service worker — automatic updates + offline fallback.
   Must be served over HTTP(S) next to nettools.html (e.g. GitHub Pages).
   A service worker cannot run from file:// or from an in-app preview.
   HOW UPDATES REACH THE PHONE AUTOMATICALLY:
   - Page navigations are NETWORK-FIRST: every online visit fetches the newest
     nettools.html from the server and refreshes the cache, so a new publish
     applies on the very next visit — no manual cache clearing, no incognito tab.
   - If the network fails, the cached copy is served (offline still works).
   - skipWaiting + clients.claim make a new SW take over immediately.
   - The CACHE version is bumped by publish-prep.sh on EVERY publish.
   - data/salary-ladder-v1.json is precached so the salary tool works offline. */
var CACHE = 'nettools-v91'; /* Bump this version on EVERY publish (publish-prep.sh does it) — the SW only re-installs when this file's bytes change. */
var FILES = ['./', './index.html', './nettools.html', './job-hunt-hub.html', './hr-application.html', './cv-builder.html', './english-learn.html', './interview-bank.html', './english-path.html', './tool-subnet.html', './tool-eos.html', './tool-salary.html', './tool-ip-table.html', './tool-password.html', './data/salary-ladder-v1.json', './print.css',
  './fonts/inter-latin-400.woff2', './fonts/inter-latin-600.woff2', './fonts/inter-latin-700.woff2', './fonts/inter-latin-800.woff2',
  './fonts/cairo-latin-400.woff2', './fonts/cairo-latin-600.woff2', './fonts/cairo-latin-700.woff2', './fonts/cairo-latin-800.woff2',
  './fonts/ibmplex-arabic-400.woff2', './fonts/ibmplex-arabic-600.woff2', './fonts/ibmplex-arabic-700.woff2'];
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
  var isPage = e.request.mode === 'navigate' || e.request.destination === 'document';
  if (isPage) {
    /* Network-first for pages: always the newest published version when online. */
    e.respondWith(fetch(e.request).then(function (res) {
      if (res.ok || res.type === 'opaque') {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
      }
      return res;
    }).catch(function () {
      return caches.match(e.request).then(function (hit) { return hit || caches.match('./nettools.html'); });
    }));
    return;
  }
  /* Non-page requests (scripts, styles, fonts, …): a cached copy or the
     network — NEVER the HTML fallback. Returning nettools.html as a script
     body made the browser throw "SyntaxError: Unexpected token '<'" for
     every blocked/offline cross-origin script (e.g. the Firebase SDKs the
     portal loads on first click). Response.error() fails the load cleanly
     as a network error, exactly as if there were no service worker, and the
     apps' own onerror handlers treat it as offline. */
  e.respondWith(caches.match(e.request).then(function (hit) {
    return hit || fetch(e.request).then(function (res) {
      if (res.ok || res.type === 'opaque') {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
      }
      return res;
    }).catch(function () { return Response.error(); });
  }));
});
