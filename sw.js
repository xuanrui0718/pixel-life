// 網路優先，離線時用快取
const C='pixel-life-v1',F=['./','index.html','manifest.webmanifest','icon.png']
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return
e.respondWith(fetch(r).then(s=>{if(s.ok){const k=s.clone();caches.open(C).then(c=>c.put(r,k))}return s}).catch(async()=>await caches.match(r,{ignoreSearch:true,ignoreVary:true})||caches.match('index.html')))})
