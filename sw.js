// Minimal service worker so Android treats the site as an installable app. It caches nothing, so updates always arrive.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{e.respondWith(fetch(e.request))});
