/* keeps the app itself on the device, so it opens with no signal */
const V='myboards-37987e5298',F=["./", "f0.woff2", "f1.woff2", "f2.woff2", "f3.woff2", "f4.woff2", "f5.woff2", "fonts.css", "icon-180.png", "icon-192.png", "icon-512.png", "manifest.webmanifest"],PAGE='fee8fe7882dc6a84f4922d7890a8b494907d34c1b3c3ef376651eb11cfb25583';
const sha=async r=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',await r.arrayBuffer()))].map(x=>x.toString(16).padStart(2,'0')).join('');
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(V),got=await Promise.all(F.map(async f=>{const r=await fetch(new Request(f,{cache:'reload'}));if(!r.ok)throw Error(f);return[f,r]}));
  /* right after an update the web address can still hand out the previous page for a moment: then this version waits for the next look */
  if(await sha(got.find(x=>x[0]==='./')[1].clone())!==PAGE){await caches.delete(V);throw Error('not all there yet')}
  await Promise.all(got.map(([f,r])=>c.put(f,r)));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('myboards-')&&k!==V)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith((async()=>{const c=await caches.open(V);return(await c.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true}))||fetch(e.request)})())});
