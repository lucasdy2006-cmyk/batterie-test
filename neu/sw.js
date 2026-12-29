// Hält die App auch ohne Internet am Laufen. Mit Internet kommt immer die neueste Version.
const C='lowkeyneu-e34003f8',D=['./','manifest.webmanifest','icon-192.png','icon-180.png','figtree-latin-wght-normal.woff2','inter-latin-wght-normal.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(D.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('lowkeyneu-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope)||e.request.url.startsWith(self.registration.scope+'neu/'))return;
 if(e.request.mode==='navigate')e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put('./',k))}return r}).catch(()=>caches.match('./')));
 else e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
