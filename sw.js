// Shell only. Never intercept API calls, files, queries or auth windows.
const prefix='salary-shell-'+self.registration.scope+'-';
const cacheName=prefix+'208d898cf030da29';
const assets=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
const shell=assets.map(file=>new URL(file,self.registration.scope).href);
self.addEventListener('install',event=>event.waitUntil(
  caches.open(cacheName).then(cache=>cache.addAll(shell)).then(()=>self.skipWaiting())
));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  const keys=await caches.keys();
  await Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==cacheName).map(k=>caches.delete(k)));
  await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET'||!shell.includes(event.request.url))return;
  event.respondWith((async()=>{
    try{return await fetch(event.request);}
    catch{const cache=await caches.open(cacheName);return (await cache.match(event.request))||Response.error();}
  })());
});