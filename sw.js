const V='jm-mxrthjzk',A=["./","fonts/cormorant-500.woff2","fonts/cormorant-500i.woff2","fonts/cormorant-600.woff2","fonts/pinyon.woff2","img/familia-sm.webp","img/familia.jpg","img/familia.webp","img/hija-sm.webp","img/hija.jpg","img/hija.webp","img/iglesia.jpg","img/iglesia.webp","img/novios-sm.webp","img/novios.jpg","img/novios.webp","img/plaza.jpg","img/plaza.webp","js/chunk-WVAHRDJL.js","js/cielo-DQTXTWG4.js","js/flores3d-32UNA5LX.js","js/main-OG45442I.js"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(A)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin||r.url.endsWith('.m4a'))return;
if(r.mode==='navigate'){e.respondWith(fetch(r).then(x=>{const y=x.clone();caches.open(V).then(c=>c.put('./',y));return x}).catch(()=>caches.match('./')));return}
e.respondWith(caches.match(r).then(m=>m||fetch(r).then(x=>{const y=x.clone();caches.open(V).then(c=>c.put(r,y));return x})))});
