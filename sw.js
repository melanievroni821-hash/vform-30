// Only the public application shell is cached. Logs remain in localStorage.
const root=self.registration.scope
const prefix='vform30-'+new URL(root).pathname+'-'
const release='3.0.0',version=prefix+release
const resources=["index.html","covers.webp","app.webmanifest","icon-180.png","icon-192.png","icon-512.png","still/b-seat.webp","still/m-press.webp","still/r-side.webp","still/b-cable.webp","still/b-face.webp","still/m-fly.webp","still/b-rear.webp","still/m-core.webp","still/r-pull.webp","still/r-row.webp","still/r-lat.webp","still/r-straight.webp","still/r-curl.webp","still/r-hammer.webp","still/r-bench.webp","still/r-incline.webp","still/r-machine.webp","still/r-dip.webp","still/r-tri.webp","still/r-leg.webp","still/b-hip.webp","still/r-flex.webp","still/r-calf.webp","still/shoulder.webp"].map(n=>new URL(n,root).href)
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(version)
 await Promise.all(resources.map(async url=>{
   const res=await fetch(url+'?v='+release,{cache:'reload',credentials:'same-origin'})
   if(!res.ok||res.redirected)throw Error('Unable to cache the requested asset')
   if(url===resources[0]&&!(await res.clone().text()).includes("const release='"+release+"'"))throw Error('Waiting for matching HTML')
   await cache.put(url,res)
 }))
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 const names=await caches.keys()
 await Promise.all(names.filter(n=>n.startsWith(prefix)&&n!==version).map(n=>caches.delete(n)))
 await self.clients.claim()
})()))
self.addEventListener('message',event=>{
 if(event.data==='vf30-version'&&event.source)event.source.postMessage({app:'vf30',version:release})
})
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
