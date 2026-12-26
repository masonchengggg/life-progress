const nameOfCache='lifeline-v5'
const files=['./','./index.html','./style.css?v=5','./art.js','./ticks.js?v=5','./app.js?v=5','./widget.js?v=5','./apple-touch-icon.png','./mark-192.png','./mark-512.png','./app.webmanifest?v=2']
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(nameOfCache)
 await cache.addAll(files.map(file=>new Request(new URL(file,self.registration.scope),{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('lifeline-v')&&key!==nameOfCache)await caches.delete(key)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 const req=e.request
 if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return
 e.respondWith((async()=>{
  const cache=await caches.open(nameOfCache)
  if(req.mode==='navigate'){
   try{return await fetch(req,{cache:'no-cache'})}
   catch{return cache.match('./')}
  }
  return (await cache.match(req))||fetch(req)
 })())
})
