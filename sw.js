const V='rutero-v4';
const CORE=['./','index.html','manifest.json','icon-180.png','icon-192.png','icon-512.png'];
const LIBS=['https://cdn.tailwindcss.com','https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js'];
self.addEventListener('install',e=>{e.waitUntil((async()=>{const c=await caches.open(V);await c.addAll(CORE).catch(()=>{});for(const u of LIBS){try{await c.add(u)}catch(_){}}self.skipWaiting()})())});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==V)await caches.delete(k);await self.clients.claim()})())});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const same=new URL(r.url).origin===location.origin;
  e.respondWith((async()=>{
    const c=await caches.open(V);
    if(same){ // red primero, cache si no hay conexion
      try{const n=await fetch(r);if(n.ok)c.put(r,n.clone());return n}catch(_){return (await c.match(r))||(await c.match('index.html'))}
    }
    const hit=await c.match(r); // librerias: cache primero
    const net=fetch(r).then(n=>{if(n&&(n.ok||n.type==='opaque'))c.put(r,n.clone());return n}).catch(()=>null);
    return hit||(await net)||Response.error();
  })())});
