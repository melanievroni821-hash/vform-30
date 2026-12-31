// Only public static assets in this application's directory are cached.
const root=self.registration.scope
const prefix='vform30-'+new URL(root).pathname+'-'
const version=prefix+'001'
const resources=['index.html','athlete.jpg','app.webmanifest','icon-180.png','icon-192.png','icon-512.png'].map(n=>new URL(n,root).href)
self.addEventListener('install',event=>event.waitUntil((async()=>{
 let cache=await caches.open(version)
 await cache.addAll(resources.map(u=>new Request(u,{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 const names=await caches.keys()
 await Promise.all(names.filter(n=>n.startsWith(prefix)&&n!==version).map(n=>caches.delete(n)))
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const req=event.request
 if(req.method!=='GET')return
 const url=new URL(req.url);url.search='';url.hash=''
 const target=url.href===root?resources[0]:url.href
 if(!resources.includes(target))return
 event.respondWith((async()=>{
  const cache=await caches.open(version)
  const match=await cache.match(target)
  return match||fetch(req)
 })())
})
