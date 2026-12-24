const CACHE='billy-connect-v20261223-automatic';
const FILES=['./','./style.css','./site-config.json','./boot.mjs?v=20261223-automatic','./discovery-client.mjs?v=20261223-automatic'];
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const cache=await caches.open(CACHE);await cache.addAll(FILES);await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for(const key of await caches.keys())if(key.startsWith('billy-connect-')&&key!==CACHE)await caches.delete(key);
  await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
  const url=new URL(event.request.url);
  if(event.request.method!=='GET'||url.origin!==self.location.origin||!url.pathname.startsWith(new URL('./',self.location).pathname))return;
  event.respondWith((async()=>{
    try{
      const response=await fetch(event.request);
      if(!response.ok)throw new Error('Unavailable');
      return response;
    }catch{return await caches.match(event.request)||(event.request.mode==='navigate'?await caches.match('./'):null)||Response.error();}
  })());
});
