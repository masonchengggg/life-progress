const nameOfCache='lifeline-v1'
const files=['./','./index.html','./style.css','./art.js','./app.js','./widget.js','./icon.png','./app.webmanifest']
self.addEventListener('install',e=>e.waitUntil(caches.open(nameOfCache).then(c=>c.addAll(files)).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('lifeline-v')&&key!==nameOfCache)await caches.delete(key)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return
 e.respondWith(caches.open(nameOfCache).then(async cache=>(await cache.match(e.request,{ignoreSearch:true}))||fetch(e.request)))
})
