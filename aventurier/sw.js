const key='aventurier-VE'+'bce7b9c45b56'
const root=new URL('./',self.registration.scope).href
const home=new URL('index.html',root).href
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(key)
 await c.addAll(['index.html','app.webmanifest','icone-180.png','icone-192.png','icone-512.png'].map(u=>new Request(new URL(u,root),{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const old of await caches.keys())if(old.startsWith('aventurier-VE')&&old!==key)await caches.delete(old)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(root))return
 e.respondWith((async()=>{
 const c=await caches.open(key)
 if(e.request.mode==='navigate'){
 const ctl=new AbortController(),timer=setTimeout(()=>ctl.abort(),3000)
 try{const r=await fetch(e.request,{cache:'no-cache',signal:ctl.signal});if(r.ok)return r}catch{}finally{clearTimeout(timer)}
 return await c.match(home)||Response.error()
 }
 return await c.match(e.request,{ignoreSearch:true})||fetch(e.request)
 })())
})