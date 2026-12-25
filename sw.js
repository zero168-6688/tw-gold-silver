const root=self.registration.scope,cacheName='tw-ratio-1.0-'+root;
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.add(root+'index.html')).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
const u=new URL(e.request.url);u.search='';
if(e.request.mode==='navigate'&&[root,root+'index.html'].includes(u.href))
e.respondWith(caches.open(cacheName).then(async c=>(await c.match(root+'index.html'))||fetch(e.request)))
});
