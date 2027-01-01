// Local-only OCR. The image is decoded in memory. Only model files are fetched.
'use strict'
let detect, read, keys, ortReady=false
const msg=(text,step=0)=>postMessage({text,step})
const clamp=(v,a,b)=>Math.min(Math.max(v,a),b)
async function resources(){
 if(!ortReady){
  importScripts('./ort.wasm.min.js')
  ort.env.wasm.numThreads=1
  ort.env.wasm.proxy=false
  ort.env.wasm.wasmPaths=new URL('./',location.href).href
  ort.env.logLevel='error'
  ortReady=true
 }
 const get=async f=>{const r=await fetch('./'+f);if(!r.ok)throw Error('未加载 '+f);return r}
 if(!read){
  msg('准备中文识别 · 首次需要下载识别组件',1)
  keys=['',...(await (await get('keys.txt')).text()).trimEnd().split(/\r?\n/),' ']
  read=await ort.InferenceSession.create(await (await get('rec.onnx')).arrayBuffer(),{executionProviders:['wasm'],graphOptimizationLevel:'all'})
 }
}
const norm=(x,w)=>Math.max(0,Math.round(x*w))
function tileBoxes(im){
 const {w,h,data}=im,ranges=[]
 const light=i=>data[i]>234&&data[i+1]>233&&data[i+2]>234
 for(const [a,b,side] of [[.09,.44,0],[.56,.91,1]]){
  let top=-1,L=norm(a,w),R=norm(b,w)
  for(let y=0;y<=h;y++){
   let n=0
   if(y<h)for(let x=L;x<R;x+=3)if(light(4*(y*w+x)))n+=3
   if(n>(R-L)*.59){if(top<0)top=y}
   else if(top>=0){
    const hh=(y-top)/w
    if(hh>.125&&hh<.29)ranges.push({top,bottom:y,side})
    top=-1
   }
  }
 }
 const pairs=ranges.filter(k=>!k.side&&ranges.some(j=>j.side&&Math.abs(j.top-k.top)<w*.03))
 const cells=[]
 if(pairs.length<2)return []
 const hasHead=pairs.some(k=>k.top>w*.86) && [.53,.61,.71,.76,.81].filter(z=>light(4*(norm(z,w)*w+norm(.5,w)))).length>=3 &&
  Array.from({length:6},(_,i)=>.4+i*.08).filter(frac=>light(4*(norm(w,frac)*w+norm(.105,w)))).length>=4
 if(hasHead){
  cells.push({x:.059*w,y:.46*w,w:.267*w,h:.066*w,t:'weightName'},{x:.059*w,y:.52*w,w:.388*w,h:.139*w,t:'weight'},{x:.313*w,y:.409*w,w:.377*w,h:.055*w,t:'date'})
 }
 for(let k of ranges){
  const x0=k.side?.52:.051,H=k.bottom-k.top
  // Cropped cards are recognized only when both the label and value are visible.
  if(H<w*.166)continue
  const id=`cell-${k.top}-${k.side}`
  cells.push({x:(x0+.076)*w,y:k.top+.018*w,w:.245*w,h:.063*w,t:id+':label'},
   {x:(x0+.012)*w,y:k.top+.112*w,w:.29*w,h:Math.min(.079*w,H-.113*w),t:id+':value'})
 }
 return cells.map(c=>({...c,tile:true}))
}
function crop(im,r){
 const {w,h,data}=im,x1=clamp(Math.floor(r.x),0,w-1),y1=clamp(Math.floor(r.y),0,h-1)
 const x2=clamp(Math.ceil(r.x+r.w),0,w),y2=clamp(Math.ceil(r.y+r.h),0,h)
 if(!r.tile)return {...r,x:x1,y:y1,w:Math.max(1,x2-x1),h:Math.max(1,y2-y1)}
 let left=w,right=0,top=h,bottom=0,th=r.t==='date'?218:120
 for(let y=y1;y<y2;y++)for(let x=x1;x<x2;x++){
  let i=(w*y+x)*4
  if(data[i]<th&&data[i+1]<th&&data[i+2]<th){
   left=Math.min(x,left);right=Math.max(x,right)
   top=Math.min(y,top);bottom=Math.max(y,bottom)
  }
 }
 if(bottom-top<4||right-left<2)return null
 const pad=Math.max(3,(bottom-top)*.18)
 return {...r,x:left-pad,y:top-pad,w:right-left+pad*2,h:bottom-top+pad*2}
}
function resample(im,r,target,ww,hh,width,transform){
 const {w,h,data}=im
 for(let y=0;y<hh;y++)for(let x=0;x<ww;x++){
  const px=clamp(r.x+(x+.5)*r.w/ww-.5,0,w-1.01),py=clamp(r.y+(y+.5)*r.h/hh-.5,0,h-1.01)
  const i=Math.floor(px),j=Math.floor(py),a=px-i,b=py-j,t=4*(w*j+i)
  for(let c=0;c<3;c++){
   const z=t+2-c
   let value=((1-a)*data[z]+a*data[z+4])*(1-b)+((1-a)*data[z+4*w]+a*data[z+4*w+4])*b
   if(r.t==='date'&&r.tile)value=255-clamp((255-value)*3.5,0,255)
   target[c*width*hh+y*width+x]=transform?((value/255-[.485,.456,.406][c])/[.229,.224,.225][c]):value/127.5-1
  }
 }
}
async function recognise(im,r){
 const box=crop(im,r)
 if(!box)return
 let ww=clamp(Math.ceil(48*box.w/box.h),16,576)
 let width=Math.max(96,Math.ceil(ww/32)*32)
 const input=new Float32Array(3*48*width)
 resample(im,box,input,ww,48,width,false)
 let out=(await read.run({[read.inputNames[0]]:new ort.Tensor('float32',input,[1,3,48,width])}))[read.outputNames[0]]
 let [,n,m]=out.dims,last=0,txt='',ps=[]
 for(let i=0;i<n;i++){
  let p=0,idx=0
  for(let j=0;j<m;j++){
   let z=out.data[i*m+j]
   if(z>p){p=z;idx=j}
  }
  if(idx&&idx!==last&&keys[idx]){txt+=keys[idx];ps.push(p)}
  last=idx
 }
 const score=ps.length?Math.round(ps.reduce((a,b)=>a+b)/ps.length*1000)/1000:0
 if(txt)return {text:txt,score,x:Math.round(box.x),y:Math.round(box.y),w:Math.round(box.w),h:Math.round(box.h),t:box.t}
}
async function locate(im){
 if(!detect)detect=await ort.InferenceSession.create(await (await fetch('./det.onnx')).arrayBuffer(),{executionProviders:['wasm']})
 const scale=Math.min(1,1440/Math.max(im.w,im.h)),W=Math.max(64,Math.round(im.w*scale/32)*32),H=Math.max(64,Math.round(im.h*scale/32)*32)
 let input=new Float32Array(W*H*3)
 resample(im,{x:0,y:0,w:im.w,h:im.h},input,W,H,W,true)
 const out=(await detect.run({[detect.inputNames[0]]:new ort.Tensor('float32',input,[1,3,H,W])}))[detect.outputNames[0]]
 const [, ,h,w]=out.dims, map=out.data, found=[],stack=new Int32Array(w*h), sx=im.w/w,sy=im.h/h
 for(let i=0;i<map.length;i++){
  if(!(map[i]>.32))continue
  let n=1,top=h,bot=0,l=w,r=0,N=0
  stack[0]=i;map[i]=0
  while(n){
   let k=stack[--n],x=k%w,y=(k-x)/w
   N++;l=Math.min(l,x);r=Math.max(r,x);top=Math.min(top,y);bot=Math.max(bot,y)
   for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){
    const j=k+a*w+b
    if(map[j]>.27&&x+b>=0&&x+b<w){stack[n++]=j;map[j]=0}
   }
  }
  const ht=bot-top+1,wi=r-l+1
  if(N<13||ht<4||wi<4||wi>ht*32||ht>h*.21)continue
  const pad=Math.min(ht*.6,wi*ht*.93/(wi+ht))
  found.push({x:(l-pad)*sx,y:(top-pad)*sy,w:(wi+2*pad)*sx,h:(ht+2*pad)*sy,t:'line'})
 }
 return found.sort((a,b)=>a.y-b.y).slice(0,110)
}
self.onmessage=async({data:im})=>{
 try{
  await resources()
  let boxes=im.generic?[]:tileBoxes(im)
  const tile=boxes.length>0
  if(!tile){msg('定位报告中的文字',2);boxes=await locate(im)}
  const lines=[]
  for(let i=0;i<boxes.length;i++){
   if(!i||i%4===0)msg('正在识别 '+(i+1)+' / '+boxes.length,3+Math.round(i*95/boxes.length))
   let line=await recognise(im,boxes[i]);if(line)lines.push(line)
  }
  postMessage({done:true,lines,tile})
 }catch(e){postMessage({fail:String(e?.message||e).slice(0,350)})}
}


