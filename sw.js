const C='fm-1798150756071',F=["./","./icon-180.png","./icon-192.png","./icon-512.png","./index-BHxGS2sO.js","./index-CZuTxwB2.css","./index.html","./manifest.webmanifest"]
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('fm-')&&n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())))
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request,{ignoreSearch:true,ignoreVary:true}).then(r=>r||fetch(e.request))))