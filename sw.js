const CACHE='minha-casa-orcamento-v10-3',ROOT=new URL('./',self.location.href).href;
const ASSETS=['index.html','manifest.webmanifest','icon.svg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(x=>new Request(ROOT+x,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('minha-casa-orcamento-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const req=e.request,url=new URL(req.url);if(req.method!=='GET'||!url.href.startsWith(ROOT)||url.pathname.endsWith('/sw.js'))return;
const asset=req.mode==='navigate'?ROOT+'index.html':ROOT+url.pathname.split('/').pop();
if(!ASSETS.some(x=>ROOT+x===asset))return;
e.respondWith(fetch(req,{cache:'no-store'}).then(async res=>{if(res.ok){const c=await caches.open(CACHE);await c.put(asset,res.clone())}if(!res.ok&&req.mode==='navigate'){const fallback=await caches.match(asset);if(fallback)return fallback}return res}).catch(async()=>await caches.match(asset)||new Response('Sem conexão. Abra o aplicativo com internet primeiro.',{status:503})))});
