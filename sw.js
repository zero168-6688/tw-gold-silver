// Retire only the former calculator worker at the project root.
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  const scope=self.registration.scope;
  await self.clients.claim();
  await Promise.all(['tw-ratio-1.0-','tw-ratio-1.0.1-'].map(prefix=>caches.delete(prefix+scope)));
  await self.registration.unregister();
})()));
