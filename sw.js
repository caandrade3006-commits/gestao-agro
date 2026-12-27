const scope=self.registration.scope,prefix='agro-v7-'+scope+'-',cacheId=prefix+'20261227-parcelas11'
const urls=["./", "index.html", "local.html", "icon-192.png", "icon-512.png", "app.webmanifest", "logo.webp"].map(p=>new URL(p,scope).href)
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheId).then(c=>c.addAll(urls))))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(let k of await caches.keys())if(k.startsWith(prefix)&&k!==cacheId)await caches.delete(k)
 await clients.claim()
})()))
self.addEventListener('fetch',e=>{
 let req=e.request,url=new URL(req.url);url.search='';url.hash=''
 if(req.method!=='GET'||!urls.includes(url.href))return
 e.respondWith((async()=>{
 let c=await caches.open(cacheId)
 try{
 let res=await fetch(req)
 if(res.ok&&!res.redirected)await c.put(url.href,res.clone())
 return res
 }catch{return (await c.match(url.href))||Response.error()}
 })())
})
self.addEventListener('notificationclick',e=>{
 e.notification.close()
 e.waitUntil(clients.matchAll({type:'window'}).then(t=>t.find(w=>w.url.startsWith(scope))?.focus()||clients.openWindow(scope)))
})
