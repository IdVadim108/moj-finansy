const CACHE='finance-pwa-v6-security';
const scope=new URL(self.registration.scope);
const files=['index.html','style.css','app.js?v=1.2','manifest.webmanifest','icon-192.png','icon-512.png'];
const urls=files.map(p=>new URL(p,scope).href);
const allowed=new Set(urls);
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(urls.map(url=>new Request(url,{cache:'reload',redirect:'error'})));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('finance-pwa-')&&k!==CACHE)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==scope.origin){e.respondWith(Response.error());return}const navigation=r.mode==='navigate'&&(u.pathname===scope.pathname||u.pathname===scope.pathname+'index.html');const key=navigation?urls[0]:u.href;if(!allowed.has(key)){e.respondWith(Response.error());return}e.respondWith((async()=>{const c=await caches.open(CACHE);return await c.match(key)||Response.error()})())});
