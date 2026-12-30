const C='second-brain-v1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.webmanifest','icon-192.png'])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 const ok=u.origin===location.origin||u.href.startsWith('https://www.gstatic.com/firebasejs/')||u.hostname.startsWith('fonts.');
 if(r.method!=='GET'||!ok)return;
 e.respondWith(fetch(r).then(res=>{
  if(res.ok||res.type==='opaque'){const k=res.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,k)))}
  return res;
 }).catch(()=>caches.match(r).then(m=>m||Response.error())));
});
