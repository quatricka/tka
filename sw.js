// Ambil versi terbaru dari jaringan; pakai simpanan bila tidak ada sinyal.
const C='tka-v2',F=['./','index.html','soal.js','variasi.js','cerita.js','seru.js','tambahan.js','mtk100.js','belajar.js','orangtua.js','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const s=r.clone();caches.open(C).then(c=>c.put(e.request,s))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
