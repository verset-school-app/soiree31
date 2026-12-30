// Accueil : toujours la version en ligne ; la copie de l'appareil ne sert que si le réseau lâche.
const C='accueil-1230e';
const BASE=['./','cloud.js?v=1230e','../fonts/playball.woff2','../fonts/as400.woff2','../fonts/as700.woff2','../fonts/as800.woff2'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(BASE)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('accueil-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
e.respondWith((async()=>{const c=await caches.open(C),net=(r.mode==='navigate'?fetch(r.url,{cache:'no-cache'}):fetch(r)).then(x=>{if(x.ok)c.put(r,x.clone());return x}),x=await Promise.race([net.catch(()=>null),new Promise(f=>setTimeout(f,4000))]);return x||await c.match(r)||net})())});
