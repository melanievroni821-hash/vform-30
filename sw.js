// The complete log UI, all coaching notes and preview images live in the public HTML.
// Keep private localStorage separate. Never intercept unrelated URLs or range requests.
const root=self.registration.scope
const prefix='vform30-'+new URL(root).pathname+'-'
const release='3.0.3',version=prefix+release
const resources=["index.html","covers.webp","app.webmanifest","icon-180.png","icon-192.png","icon-512.png"].map(n=>new URL(n,root).href)
const [documentURL,...optional]=resources
const waiting=new Map()
const usable=res=>res&&res.status===200&&!res.redirected
async function matchesRelease(res){
 if(!usable(res))return false
 const page=await res.clone().text()
 return page.includes("const release='"+release+"'")&&page.trimEnd().endsWith('</html>')
}
async function installApp(){
 const cache=await caches.open(version)
 if(await matchesRelease(await cache.match(documentURL)))return
 // Allow slow mobile networks to complete. Never remove the previous version
 // until the new document is verified and has reached durable cache storage.
 for(let n=0;n<2;n++){
  try{
   const res=await fetch(documentURL+'?v='+release,{cache:'reload',credentials:'same-origin'})
   if(!await matchesRelease(res))throw Error('Waiting for matching HTML')
   await cache.put(documentURL,res)
   return
  }catch(e){if(n)throw e}
 }
}
async function optionalFile(cache,url){
 const hit=await cache.match(url)
 if(hit)return hit
 if(!waiting.has(url)){
  const fill=(async()=>{
   const r=await fetch(url,{cache:'force-cache',credentials:'same-origin'})
   if(usable(r))try{await cache.put(url,r.clone())}catch{}
   return r
  })()
  waiting.set(url,fill)
 }
 const active=waiting.get(url)
 try{return (await active).clone()}
 finally{if(waiting.get(url)===active)waiting.delete(url)}
}
async function fillArt(){
 const cache=await caches.open(version)
 // Start after the "ready" message. Consume optional requests in small batches.
 for(let i=0;i<optional.length;i+=2)await Promise.all(optional.slice(i,i+2).map(url=>optionalFile(cache,url).catch(()=>null)))
}
self.addEventListener('install',ev=>ev.waitUntil(installApp().then(()=>self.skipWaiting())))
self.addEventListener('activate',ev=>ev.waitUntil((async()=>{
 const names=await caches.keys()
 const previous=names.filter(n=>n.startsWith(prefix)&&n!==version)
 // Identical assets across the existing 2.3.1 and 3.0.x shells can be reused offline.
 if(previous.length){
  const cache=await caches.open(version)
  for(const name of previous){
   if(!['2.3.1','3.0.0','3.0.1','3.0.2'].includes(name.slice(prefix.length)))continue
   try{
    const src=await caches.open(name)
    for(const url of optional)if(!await cache.match(url)){
     const old=await src.match(url)
     if(usable(old))await cache.put(url,old)
    }
   }catch{}
  }
  await Promise.all(previous.map(n=>caches.delete(n).catch(()=>false)))
 }
 await self.clients.claim()
})()))
self.addEventListener('message',ev=>{
 if(ev.data==='vf30-version'&&ev.source){
  ev.source.postMessage({app:'vf30',version:release})
  ev.waitUntil(fillArt().catch(()=>{}))
 }
})
self.addEventListener('fetch',ev=>{
 const req=ev.request
 if(req.method!=='GET'||req.headers.has('Range'))return
 const url=new URL(req.url);url.search='';url.hash=''
 const target=url.href===root?documentURL:url.href
 if(!resources.includes(target))return
 ev.respondWith((async()=>{
  const cache=await caches.open(version)
  if(target===documentURL)return (await cache.match(target))||fetch(req)
  return optionalFile(cache,target)
 })())
})
