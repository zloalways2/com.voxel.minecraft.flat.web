const cacheName = "DefaultCompany-com.voxel.minecraft.flat-0.1.0";
const contentToCache = [
    "Build/5351e348d76d9ab321705733075b07db.loader.js",
    "Build/0bce1b3e540044c846f4eee96bbc9fff.framework.js",
    "Build/384d96964dc9353709325d824d912f8c.data",
    "Build/07c4af47bfd422570e74b80a437f3c0d.wasm",
    "TemplateData/style.css"

];

self.addEventListener('install', function (e) {
    console.log('[Service Worker] Install');
    
    e.waitUntil((async function () {
      const cache = await caches.open(cacheName);
      console.log('[Service Worker] Caching all: app shell and content');
      await cache.addAll(contentToCache);
    })());
});

self.addEventListener('fetch', function (e) {
    e.respondWith((async function () {
      let response = await caches.match(e.request);
      console.log(`[Service Worker] Fetching resource: ${e.request.url}`);
      if (response) { return response; }

      response = await fetch(e.request);
      const cache = await caches.open(cacheName);
      console.log(`[Service Worker] Caching new resource: ${e.request.url}`);
      cache.put(e.request, response.clone());
      return response;
    })());
});
