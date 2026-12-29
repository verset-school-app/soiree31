// La Traversée : toujours la version en ligne ; la copie du téléphone ne sert que si le réseau lâche.
const C='traversee-1229222200';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('traversee-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
const fixe=/\/(img|emo)\//.test(r.url); // images : une fois chargées, elles ne repassent plus par le réseau
e.respondWith((async()=>{const c=await caches.open(C);if(fixe){const x=await c.match(r);if(x)return x}const net=fetch(r).then(x=>{if(x.ok)c.put(r,x.clone());return x}),lent=new Promise(f=>setTimeout(f,4000));
const x=await Promise.race([net.catch(()=>null),lent]);if(x)return x;return await c.match(r,{ignoreSearch:r.mode==='navigate'})||net})())});
