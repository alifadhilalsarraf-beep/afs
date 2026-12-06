const C='afs-v12',F=['./','index.html','manifest.json','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>Promise.all(F.map(u=>fetch(u,{cache:'reload'}).then(r=>r.ok&&c.put(u,r)).catch(()=>{})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
const tmo=(p,ms)=>new Promise((res,rej)=>{const t=setTimeout(()=>rej(new Error('timeout')),ms);p.then(v=>{clearTimeout(t);res(v)},e=>{clearTimeout(t);rej(e)})});
/* Network-first, always revalidating (cache:'no-cache') so a new version appears immediately instead of waiting for the browser's HTTP cache; falls back to the stored copy when offline. */
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith((async()=>{const c=await caches.open(C);
  try{const n=await tmo(fetch(r.url,{cache:'no-cache',credentials:'same-origin'}),r.mode==='navigate'?4000:6000);if(n&&n.ok)c.put(r,n.clone());return n}
  catch(_){const m=(await c.match(r,{ignoreSearch:true}))||(r.mode==='navigate'?((await c.match('index.html'))||(await c.match('./'))):null);return m||Response.error()}})())});
self.addEventListener('notificationclick',e=>{e.notification.close();const key=(e.notification.data||{}).key||'';e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{if(l.length){const c=l[0];c.postMessage({type:'alert',key});return c.focus()}return clients.openWindow('./'+(key?'?alert='+encodeURIComponent(key):''))}))});
