const version='minisat-field-v1000';
const assets=['index.html','style.css?v=1000','flight.css?v=1000','app.js?v=1000','space.css?v=1000','viewer.svg','mission.css?v=1000','preview.jpg','abhijeet.webp','durvesh.webp','amit.webp'];
for(const name of ['paper','certificates','letter'])assets.push('docs/minisat-'+name+'.pdf','docs/minisat-'+name+'.jpg');
const urls=assets.map(s=>new URL(s,self.registration.scope).href);
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(version);
 await cache.addAll(urls.map(u=>new Request(u,{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('minisat-field-')&&key!==version)await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const req=event.request,url=new URL(req.url);
 if(req.method!=='GET'||url.origin!==location.origin)return;
 const home=req.mode==='navigate'&&[self.registration.scope,urls[0]].includes(url.origin+url.pathname);
 if(!home&&!urls.includes(req.url))return;
 event.respondWith((async()=>{
  const cache=await caches.open(version);
  try{
   const res=await fetch(req);
   if(res.ok||res.status<500)return res;
  }catch{}
  return await cache.match(home?urls[0]:req.url)||Response.error();
 })());
});

