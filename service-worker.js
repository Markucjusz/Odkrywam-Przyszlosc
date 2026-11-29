const CACHE_NAME = "odkrywam-v2-shell-1";
const SHELL = ["./", "./index.html", "./assets/css/style.css", "./assets/js/app.js", "./manifest.json", "./assets/img/pwa-icon.svg"];
self.addEventListener("install", event => {
 event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", event => {
 event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", event => {
 const req=event.request;
 if(req.method!=="GET" || new URL(req.url).origin!==self.location.origin) return;
 const url=new URL(req.url);
 if(url.pathname.endsWith("/data/news.json") || url.pathname.endsWith("/data/apod.json")) {
  event.respondWith(fetch(req).then(response => {
   if(response.ok){const copy=response.clone();caches.open(CACHE_NAME).then(cache=>cache.put(req,copy));}
   return response;
  }).catch(()=>caches.match(req)));
  return;
 }
 if(req.mode==="navigate" || SHELL.some(path=>url.pathname.endsWith(path.replace("./","")))) {
  event.respondWith(caches.match(req).then(cached=>cached||fetch(req).then(response=>{
   if(response.ok)caches.open(CACHE_NAME).then(cache=>cache.put(req,response.clone()));return response;
  })));
 }
});
