const C='sc2',F=['./','index.html','logo.webp','lexend.woff2','manifest.json'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x))))));
self.addEventListener('fetch',e=>{if(e.request.url.endsWith('.mp3'))return;e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)))});
