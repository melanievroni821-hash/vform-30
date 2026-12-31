// Only the public application shell is cached. Logs remain in localStorage.
const root=self.registration.scope
const prefix='vform30-'+new URL(root).pathname+'-'
const release='3.0.1',version=prefix+release
const resources=["index.html","covers.webp","app.webmanifest","icon-180.png","icon-192.png","icon-512.png"].map(n=>new URL(n,root).href)
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(version)
 // All 24 preview images travel with the document. An unavailable app icon
 // cannot hold an upgrade hostage. Only same-origin application files enter here.
 const prime=async(url,attempts)=>{
   for(let attempt=0;attempt<attempts;attempt++){
    const ctl=new AbortController()
    const timer=setTimeout(()=>ctl.abort(),url===resources[0]?25000:9500)
    try{
     const res=await fetch(url+'?v='+release,{cache:'reload',credentials:'omit',signal:ctl.signal})
     if(!res.ok||res.redirected)throw Error('Asset unavailable')
     if(url===resources[0]&&!(await res.clone().text()).includes("const release='"+release+"'"))throw Error('Waiting for matching HTML')
     await cache.put(url,res)
     return true
    }catch{
     if(attempt===attempts-1&&url===resources[0])throw Error('No matching offline document')
    }finally{clearTimeout(timer)}
   }
   return false
 }
 await Promise.all(resources.map((url,i)=>prime(url,i===0?2:1)))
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
  if(match)return match
  const response=await fetch(req)
  if(target!==resources[0]&&response.ok&&!response.redirected&&response.status===200){
   try{await cache.put(target,response.clone())}catch{}
  }
  return response
 })())
})
