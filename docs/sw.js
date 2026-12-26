const V='scio-b8d5294dbbe1',SHELL=["./", "index.html", "app.js", "fonts.css", "micas.json", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png", "fonts/newsreader-italic-latin-ext.woff2", "fonts/newsreader-italic-latin.woff2", "fonts/newsreader-latin-ext.woff2", "fonts/newsreader-latin.woff2", "fonts/sourcesans3-latin-ext.woff2", "fonts/sourcesans3-latin.woff2"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==location.origin)return;
 // Network first, so new micas arrive; cache as a fallback when offline.
 e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const c=r.clone();caches.open(V).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
