const scope=self.registration.scope,prefix='agro-v7-'+scope+'-',cacheId=prefix+'local22'
const urls=['./','index.html','local.html','icon-192.png','icon-512.png','app.webmanifest','logo.webp'].map(path=>new URL(path,scope).href)
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(cacheId)
 await cache.addAll(urls.map(url=>new Request(url,{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 await self.clients.claim()
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==cacheId)await caches.delete(key)
})()))
self.addEventListener('fetch',event=>{
 const req=event.request,url=new URL(req.url)
 url.search='';url.hash=''
 if(req.method!=='GET'||!urls.includes(url.href))return
 event.respondWith((async()=>{
  const cache=await caches.open(cacheId)
  const hit=await cache.match(url.href)
  if(hit&&req.mode!=="navigate")return hit
  try{
  const response=await fetch(req)
  if(response.ok&&!response.redirected&&!req.url.includes('?'))await cache.put(url.href,response.clone()).catch(()=>{})
  return response
  }catch(e){if(hit)return hit;throw e}
 })())
})
self.addEventListener('notificationclick',e=>{
 e.notification.close()
 e.waitUntil(clients.matchAll({type:'window'}).then(t=>t.find(w=>w.url.startsWith(scope))?.focus()||clients.openWindow(scope)))
})
