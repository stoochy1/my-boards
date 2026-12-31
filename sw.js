/* keeps the app itself on the device, so it opens with no signal */
const T=1798726449,V='myboards-'+T+'-66d77b496b',F={"./": "9d185d524507ba58166a7edf36a3ea66005faa1980e923ccc1e161194eb93ada", "f0.woff2": "f153aa07c1b16fbb12391c2512860c97819a0a9fd014f338b2b3f12496479d13", "f1.woff2": "8330490a01c60c196eae00b823de8102275aaa5862e7b76a7af21b8745338928", "f2.woff2": "f8f0c28661c88edbcee022a4a80657619e8931af8c2a47c28e230307e2af30e5", "f3.woff2": "289e0afc8be731a86822349e54557296f145926496bd2138db1bac0db77f77a2", "f4.woff2": "72efc6a32cfd37c557108628cffa01153c480c3d4cde556744406e50b9d8e9f7", "f5.woff2": "872e862918591a9e824dc03ed92f05729435ffbb8ebbb10eff7eda26592b1798", "fonts.css": "480a9a2af51854ca7f361910de898d92a91baa8b3793b5d0dfe1c22b79cfd9e8", "icon-180.png": "e58afb1c0e0b434f965ee39e4fcab42969c36bb31f64ae84426e41da61f5f56c", "icon-192.png": "a9432f796ab387c95ef9f2faa59a6ee2a39bea09d4add2834c830f0fbfa22f5f", "icon-512.png": "4ac8a4e591441e281454e5122a46b7a1e656fc2327439bd894a02330dad4e74b", "manifest.webmanifest": "6b45a893e3afcc3c18eeaccb1960e82a08cb4bd83891d6b9c2edfd8ad9f59007"};
const sha=async r=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',await r.arrayBuffer()))].map(x=>x.toString(16).padStart(2,'0')).join(''),others=async()=>(await caches.keys()).filter(k=>k.startsWith('myboards-')&&k!==V);
self.addEventListener('install',e=>e.waitUntil((async()=>{const old=await others();
  /* right after an update the web address can still hand out the previous version for a moment: never back to that one */
  if(old.some(k=>+(/^myboards-(\d{10})-/.exec(k)?.[1]||0)>T))throw Error('older');
  /* only what has changed is fetched, and every file has to be the right one */
  const had=await Promise.all(old.map(k=>caches.open(k))),got=await Promise.all(Object.entries(F).map(async([f,h])=>{
    for(const c of had){const r=await c.match(f);if(r&&await sha(r.clone())===h)return[f,r]}
    const r=await fetch(new Request(f,{cache:'reload'}));if(!r.ok||await sha(r.clone())!==h)throw Error('not all there yet');return[f,r]}));
  const c=await caches.open(V);await Promise.all(got.map(([f,r])=>c.put(f,r)));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await others())await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('message',e=>{if(e.data==='go')self.skipWaiting()});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith((async()=>{const c=await caches.open(V);return(await c.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true}))||fetch(e.request)})())});
