const CACHE_PREFIX = "odkrywam-pwa-shell-";
const CACHE_NAME = `${CACHE_PREFIX}3`;

const SHELL_URLS = [
    "./",
    "./index.html",
    "./assets/css/style.css",
    "./assets/js/app.js",
    "./manifest.json",
    "./assets/img/pwa-icon.svg",
    "./assets/img/pwa-icon-192.svg",
    "./assets/img/pwa-icon-512.svg"
];

const DATA_URLS = [
    "./data/news.json",
    "./data/apod.json"
];

const INDEX_URL = new URL("./index.html", self.registration.scope).href;

self.addEventListener("install", event => {
    event.waitUntil((async () => {
        const cache = await caches.open(CACHE_NAME);

        // A missing core file should fail installation instead of creating a broken offline app.
        await cache.addAll(SHELL_URLS);

        // Data is optional during installation; the network may be temporarily unavailable.
        await Promise.allSettled(DATA_URLS.map(url => cache.add(url)));

        await self.skipWaiting();
    })());
});

self.addEventListener("activate", event => {
    event.waitUntil((async () => {
        const keys = await caches.keys();
        await Promise.all(
            keys
                .filter(key => (key.startsWith(CACHE_PREFIX) || key.startsWith("odkrywam-v2-shell-")) && key !== CACHE_NAME)
                .map(key => caches.delete(key))
        );
        await self.clients.claim();
    })());
});

async function networkFirst(request, fallbackUrl = request) {
    try {
        const response = await fetch(request);

        if (response.ok) {
            const cache = await caches.open(CACHE_NAME);
            await cache.put(request, response.clone());
            return response;
        }

        const cached = await caches.match(fallbackUrl);
        return cached || response;
    } catch {
        const cached = await caches.match(request) || await caches.match(fallbackUrl);
        if (cached) return cached;
        throw new Error("Brak połączenia i brak zapisanej kopii zasobu.");
    }
}

self.addEventListener("fetch", event => {
    const request = event.request;
    const url = new URL(request.url);

    if (request.method !== "GET" || url.origin !== self.location.origin) return;

    const dataUrls = DATA_URLS.map(path => new URL(path, self.registration.scope).href);

    if (dataUrls.includes(url.href)) {
        event.respondWith(networkFirst(request));
        return;
    }

    if (request.mode === "navigate") {
        event.respondWith(networkFirst(request, INDEX_URL));
        return;
    }

    event.respondWith((async () => {
        const cached = await caches.match(request);
        if (cached) return cached;

        const response = await fetch(request);
        if (response.ok) {
            const cache = await caches.open(CACHE_NAME);
            await cache.put(request, response.clone());
        }
        return response;
    })());
});
