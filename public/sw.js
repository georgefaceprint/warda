// ============================================================================
// WARDA STAYS - MASAKI, DAR ES SALAAM (PWA SERVICE WORKER ENGINE)
// PRODUCTION OFFLINE-FIRST STRATEGY & CACHE MANAGEMENT
// ============================================================================
const CACHE_NAME = 'warda-stays-masaki-v1.0.0';
const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/manifest.json',
  '/icon.svg',
  '/src/style.css',
  '/src/antigravity.ts',
  '/src/WardaStaysApp.ts'
];

// Offline fallback mock data for Masaki Neighborhood Amenities API
const MOCK_NEARBY_AMENITIES = [
  {
    id: "karambezi-offline",
    name: "Karambezi Cafe",
    category: "Dining / Cliffside Seafood",
    distance_meters: 150,
    walking_time_minutes: 2,
    description: "Dar es Salaam premier cliffside dining destination. Famous for giant seafood platters and ocean sunset views.",
    image_url: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "slipway-offline",
    name: "The Slipway Waterfront & Marina",
    category: "Attractions / Island Boats",
    distance_meters: 1200,
    walking_time_minutes: 14,
    description: "Iconic peninsula leisure waterfront. Embarkation point for traditional dhows and speedboats to Bongoyo Island.",
    image_url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "cafe-blanc-offline",
    name: "Cafe Blanc",
    category: "Cafes / Remote Work",
    distance_meters: 300,
    walking_time_minutes: 4,
    description: "Artisanal French-Tanzanian bakery and specialty coffee house with shaded courtyard and reliable high-speed Wi-Fi.",
    image_url: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "village-supermarket-offline",
    name: "Village Supermarket Masaki",
    category: "Shopping / Imported Goods",
    distance_meters: 650,
    walking_time_minutes: 8,
    description: "Upscale international supermarket featuring imported cheeses, organic wines, and fresh artisanal bakery items.",
    image_url: "https://images.unsplash.com/photo-1534723452862-4c874018d66d?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "shoppers-plaza-offline",
    name: "Shoppers Plaza Masaki",
    category: "Shopping / Local Retail",
    distance_meters: 400,
    walking_time_minutes: 5,
    description: "Comprehensive local shopping hub offering grocery essentials, tropical Tanzanian fruits, ATMs, and pharmacy.",
    image_url: "https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "slow-leopard-offline",
    name: "The Slow Leopard",
    category: "Nightlife / Social Hub",
    distance_meters: 250,
    walking_time_minutes: 3,
    description: "Masaki favorite social burger bar and sports lounge. Celebrated for legendary smash burgers and ice-cold beers on tap.",
    image_url: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1000&q=80"
  }
];

// ============================================================================
// 1. INSTALL EVENT - PRE-CACHE STATIC CORE ASSETS
// ============================================================================
self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('[Warda SW] Pre-caching Core Shell & Static Assets');
      return cache.addAll(STATIC_ASSETS).catch((err) => {
        console.warn('[Warda SW] Partial pre-cache warning:', err);
      });
    })
  );
});

// ============================================================================
// 2. ACTIVATE EVENT - CLEAN UP OBSOLETE CACHES
// ============================================================================
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            console.log('[Warda SW] Purging obsolete cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// ============================================================================
// 3. FETCH ROUTING ENGINE: STALE-WHILE-REVALIDATE & NETWORK-FIRST API
// ============================================================================
self.addEventListener('fetch', (event) => {
  const requestUrl = new URL(event.request.url);

  // STRATEGY A: NETWORK-FIRST WITH CACHE & OFFLINE FALLBACK FOR NEIGHBORHOOD AMENITIES API
  if (requestUrl.pathname.includes('/api/nearby-amenities') || requestUrl.pathname.includes('/api/neighborhood')) {
    event.respondWith(
      fetch(event.request)
        .then((networkResponse) => {
          if (networkResponse.status === 200) {
            const responseClone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, responseClone));
          }
          return networkResponse;
        })
        .catch(async () => {
          console.log('[Warda SW] Network offline. Attempting cache for API:', requestUrl.pathname);
          const cachedResponse = await caches.match(event.request);
          if (cachedResponse) {
            return cachedResponse;
          }
          // Ultimate offline fallback: Return high-fidelity Masaki landmark json response
          return new Response(JSON.stringify({
            status: "offline_fallback",
            data: MOCK_NEARBY_AMENITIES,
            timestamp: new Date().toISOString(),
            message: "Served from Warda Stays Service Worker Offline Engine"
          }), {
            headers: { 'Content-Type': 'application/json' },
            status: 200
          });
        })
    );
    return;
  }

  // STRATEGY B: STALE-WHILE-REVALIDATE FOR STATIC SHELL & CDN ASSETS
  if (event.request.method === 'GET') {
    event.respondWith(
      caches.match(event.request).then((cachedResponse) => {
        const fetchPromise = fetch(event.request).then((networkResponse) => {
          // Cache successful valid responses
          if (networkResponse && networkResponse.status === 200 && networkResponse.type === 'basic') {
            const responseToCache = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(event.request, responseToCache);
            });
          }
          return networkResponse;
        }).catch((err) => {
          // Network failed, silently rely on cache if available
          return cachedResponse;
        });

        // Return cached response immediately if present, while updating cache in background
        return cachedResponse || fetchPromise;
      })
    );
  }
});
