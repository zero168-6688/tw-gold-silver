const root=self.registration.scope,cacheName='tw-ratio-1.3.9-'+root;
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.add(new Request(root+'index.html',{cache:'reload'}))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(Promise.all([self.clients.claim(),caches.delete('tw-ratio-1.3.8-'+root),caches.delete('tw-ratio-1.3.7-'+root),caches.delete('tw-ratio-1.3.6-'+root),caches.delete('tw-ratio-1.3.5-'+root),caches.delete('tw-ratio-1.3.4-'+root),caches.delete('tw-ratio-1.3.3-'+root),caches.delete('tw-ratio-1.3.2-'+root),caches.delete('tw-ratio-1.3.1-'+root),caches.delete('tw-ratio-1.3-'+root),caches.delete('tw-ratio-1.2-'+root),caches.delete('tw-ratio-1.1-'+root),caches.delete('tw-ratio-1.0-'+root)])));
self.addEventListener('fetch',e=>{
const u=new URL(e.request.url);u.search='';
if(e.request.mode==='navigate'&&[root,root+'index.html'].includes(u.href))
e.respondWith(caches.open(cacheName).then(async c=>(await c.match(root+'index.html'))||fetch(e.request)))
});