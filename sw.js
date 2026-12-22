const C='ice17-v1';
const L='https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.';
const FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png',L+'js',L+'css'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('fetch',e=>{
 const u=e.request.url;
 if(e.request.method!=='GET'||!(u.startsWith(self.registration.scope)||u.startsWith(L)))return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();caches.open(C).then(c=>c.put(e.request,copy))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
