// The complete log UI, all coaching notes and preview images live in the public HTML.
// Keep private localStorage separate. Never intercept unrelated URLs or range requests.
const root=self.registration.scope
const prefix='vform30-'+new URL(root).pathname+'-'
const release='5.0.0',version=prefix+release
const resources=["index.html","series-v5.webp","covers.webp","app.webmanifest","icon-180.png","icon-192.png","icon-512.png","reader/local-v4.js","reader/qr.js","detail/db.webp","detail/grip.webp","detail/handle.webp","detail/pec-film.webp","detail/pec.webp","detail/rope.webp"].map(n=>new URL(n,root).href)
const [documentURL,...optional]=resources
const more={"series-v5.webp":[156568,"8c13d816d40ef8b0718b481f725ec8d94c0348a330cbbaebf4ceddb9e973e8ce"],"reader/qr.js":[256885,"bc40c8a15196236b2314db0856f72ca0b49980cd5413b8c852a7349f5fee0859"],"reader/local-v4.js":[488349,"33771d221df5c2b1d5fb84b1079ac4b1518b5487148a066b4163b16d7f74fbbd"],"reader/vision4.js":[6178,"259b3d0a777a91388904679de8bc2357c364627c1ae65deb2f448c1d367ccd67"],"reader/ort.wasm.min.js":[145070,"654435ead2d823e56d5893ec53be49f6ddb7e827096561aae63501071470cf23"],"reader/keys.txt":[26250,"a1c84d9bdb9ab29043c58896224d32941783eb821629618416dcb08f12886492"],"reader/rec.onnx":[10857958,"48fc40f24f6d2a207a2b1091d3437eb3cc3eb6b676dc3ef9c37384005483683b"],"reader/ort-wasm-simd.wasm":[10551547,"6783fcd6647ce1b426a527c31412a9c40894552faa609e9c931b3239a3438071"],"reader/det.onnx":[4745517,"d2a7720d45a54257208b1e13e36a8479894cb74155a5efe29462512d42f49da9"],"detail/db.webp":[180484,"cc9eab8f04b6d11b4dd33ab7076f0d6c79a790c0f09373487cde52d71edb8803"],"detail/grip.webp":[244936,"54dda356358cf27291dcf515819af490e1242268569f76584bdb18c58266550f"],"detail/handle.webp":[204302,"e369020ca2b8367ca3f0c90124d256245388b261bdde01890d31f369fedef8fb"],"detail/pec-film.webp":[584332,"d1f1e33536b7978a4415c316e1db18c20a2fe12580b56c3c6c0523004e388955"],"detail/pec.webp":[4594,"bbe6e7ea3fa340efaad0987e05e24c2aba86aa376c523f4d52743f387a040aa1"],"detail/rope.webp":[153488,"2ed67e3fee4ed559d0d46fabaa9a5f461dff46ab1d1b0f26efda0d43407ac7c4"]}
const optionalMeta=new Map(Object.entries(more).map(([k,v])=>[new URL(k,root).href,v]))
const waiting=new Map()
async function validAsset(r,url){
 const h=optionalMeta.get(url)
 if(!h)return usable(r)
 if(!usable(r))return false
 const b=await r.clone().arrayBuffer()
 if(b.byteLength!==h[0])return false
 const id=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',b)),x=>x.toString(16).padStart(2,'0')).join('')
 return id===h[1]
}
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
   const r=await fetch(url,{cache:/(webmanifest|icon-\d+\.png)$/.test(url)?'reload':'force-cache',credentials:'same-origin'})
   if(!await validAsset(r,url))throw Error('组件还未准备好');try{await cache.put(url,r.clone())}catch{}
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
   if(!['2.3.1','3.0.0','3.0.1','3.0.2','3.0.3','4.0.0','4.0.1'].includes(name.slice(prefix.length)))continue
   try{
    const src=await caches.open(name)
    for(const url of new Set([...optional,...optionalMeta.keys()]))if(!await cache.match(url)){
     if(/(app\.webmanifest|icon-(180|192|512)\.png)$/.test(url))continue
     try{const old=await src.match(url); if(usable(old)&&await validAsset(old,url))await cache.put(url,old)}catch{}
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
 if(!resources.includes(target)&&!optionalMeta.has(target))return
 ev.respondWith((async()=>{
  const cache=await caches.open(version)
  if(target===documentURL)return (await cache.match(target))||fetch(req)
  return optionalFile(cache,target).catch(()=>new Response('Offline resource unavailable',{status:503,headers:{'Content-Type':'text/plain','Cache-Control':'no-store'}}))
 })())
})
