// ==========================================
// SERVICE WORKER — Prayer Times Tunisia
// Caches all app assets for full offline use
// ==========================================

const CACHE_NAME = 'prayer-times-tn-v2';
const AUDIO_CACHE = 'quran-audio-v1';

const ASSETS_TO_CACHE = [
    '/',
    '/index.html',
    '/style.css',
    '/app.js',
    '/manifest.json',
    '/icons/icon-72.png',
    '/icons/icon-96.png',
    '/icons/icon-128.png',
    '/icons/icon-144.png',
    '/icons/icon-152.png',
    '/icons/icon-192.png',
    '/icons/icon-384.png',
    '/icons/icon-512.png',
];

// ==========================================
// INSTALL — Cache all core assets
// ==========================================
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            console.log('[SW] Caching core assets');
            return cache.addAll(ASSETS_TO_CACHE);
        }).then(() => self.skipWaiting())
    );
});

// ==========================================
// ACTIVATE — Clean up old caches
// ==========================================
self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames
                    .filter((name) => name !== CACHE_NAME && name !== AUDIO_CACHE)
                    .map((name) => {
                        console.log('[SW] Deleting old cache:', name);
                        return caches.delete(name);
                    })
            );
        }).then(() => self.clients.claim())
    );
});

// ==========================================
// FETCH — Multi-strategy routing
// ==========================================
self.addEventListener('fetch', (event) => {
    const { request } = event;
    const url = request.url;

    // 1. Google Fonts: network-first, cache fallback
    if (url.includes('fonts.googleapis.com') || url.includes('fonts.gstatic.com')) {
        event.respondWith(
            caches.open(CACHE_NAME).then((cache) =>
                fetch(request).then((resp) => {
                    cache.put(request, resp.clone());
                    return resp;
                }).catch(() => cache.match(request))
            )
        );
        return;
    }

    // 2. Audio files (MP3) — cache first, then network + auto-cache for next time
    if (url.includes('mp3quran.net') || url.includes('cdn.islamic.network')) {
        event.respondWith(
            caches.open(AUDIO_CACHE).then(async (cache) => {
                const cached = await cache.match(request);
                if (cached) {
                    console.log('[SW] Audio served from cache:', url);
                    return cached;
                }
                // Not in cache — fetch from network and cache it automatically
                try {
                    const resp = await fetch(request);
                    if (resp && resp.ok) {
                        cache.put(request, resp.clone());
                    }
                    return resp;
                } catch (e) {
                    return new Response('Audio unavailable offline', { status: 503 });
                }
            })
        );
        return;
    }

    // 3. Quran API calls — network-first, cache fallback
    if (url.includes('api.alquran.cloud')) {
        event.respondWith(
            caches.open(CACHE_NAME).then(async (cache) => {
                try {
                    const resp = await fetch(request);
                    if (resp && resp.ok) cache.put(request, resp.clone());
                    return resp;
                } catch (e) {
                    const cached = await cache.match(request);
                    return cached || new Response('{"error":"offline"}', { status: 503, headers: { 'Content-Type': 'application/json' } });
                }
            })
        );
        return;
    }

    // 4. Everything else — cache first, network fallback
    event.respondWith(
        caches.match(request).then((cached) => {
            if (cached) return cached;
            return fetch(request).then((resp) => {
                if (resp && resp.status === 200) {
                    const clone = resp.clone();
                    caches.open(CACHE_NAME).then((cache) => cache.put(request, clone));
                }
                return resp;
            }).catch(() => {
                if (request.mode === 'navigate') return caches.match('/index.html');
                return new Response('Offline', { status: 503 });
            });
        })
    );
});


