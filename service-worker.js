const CACHE_NAME = "odkrywam-v2-shell-2";
const SHELL_URLS = ["./", "./index.html", "./assets/css/style.css", "./assets/js/app.js", "./manifest.json", "./assets/img/pwa-icon.svg"];
self.addEventListener("install", event => {
 event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(SHELL_URLS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", event => {
 event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith("odkrywam-v2-shell-") && key !== CACHE_NAME).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", event => {
 const req=event.request, url=new URL(req.url);
 if(req.method!=="GET" || url.origin!==self.location.origin) return;
 if(url.pathname.endsWith("/data/news.json") || url.pathname.endsWith("/data/apod.json")) {
  event.respondWith(fetch(req).then(response => {
   if(response.ok){const copy=response.clone();caches.open(CACHE_NAME).then(cache=>cache.put(req,copy));}
   return response;
  }).catch(()=>caches.match(req)));
  return;
 }
 if(req.mode==="navigate") {
  event.respondWith(fetch(req).then(response => {
   if(response.ok)caches.open(CACHE_NAME).then(cache=>cache.put("./index.html",response.clone()));
   return response;
  }).catch(()=>caches.match("./index.html")));
  return;
 }
 const shellPath=SHELL_URLS.some(path=>url.pathname.endsWith(path.replace(/^\.\//,"")) && path!=="./");
 if(shellPath) event.respondWith(caches.match(req).then(cached=>cached||fetch(req)));
});
