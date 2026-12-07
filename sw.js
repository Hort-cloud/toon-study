const C='study-3746f1f581';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.add(new Request('./',{cache:'reload'}))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('study-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const h=new URL(e.request.url).hostname;if(e.request.destination==='image'&&/docswell|invenglobal|cn2005/.test(h)){e.respondWith(caches.open('photos').then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(n=>{c.put(e.request,n.clone());return n}))));return}if(e.request.mode!=='navigate')return;e.respondWith(caches.match('./',{cacheName:C}).then(r=>r||fetch(e.request)))});
