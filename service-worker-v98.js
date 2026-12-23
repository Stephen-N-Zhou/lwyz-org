const CACHE_NAME = 'forbidden-bite-offline-v98';
const SHELL = [
  '/projects/restaurant.html',
  '/projects/restaurant-arcade.html',
  '/projects/restaurant-dumpling-game.html',
  '/projects/restaurant-gallery.html',
  '/projects/restaurant-full-menu.html',
  '/projects/restaurant-menu-sheet.html',
  '/projects/restaurant-kids-activity.html',
  '/projects/restaurant-rooms.html'
];
const OFFLINE_ASSETS = [
  '/assets/forbidden_bite/arcade-scene-dash-v1.webp',
  '/assets/forbidden_bite/arcade-scene-noodle-v1.webp',
  '/assets/forbidden_bite/arcade-scene-match-v1.webp',
  '/assets/forbidden_bite/arcade-scene-roadster-v1.webp',
  '/assets/forbidden_bite/arcade-scene-trailblazer-v1.webp',
  '/assets/forbidden_bite/arcade-scene-ace-v1.webp',
  '/assets/forbidden_bite/arcade-scene-wok-v1.webp',
  '/assets/forbidden_bite/arcade-scene-lantern-v1.webp',
  '/assets/forbidden_bite/arcade-scene-teatoss-v1.webp',
  '/assets/forbidden_bite/arcade-scene-sugar-v1.webp',
  '/assets/forbidden_bite/arcade-scene-mooncake-v1.webp',
  '/assets/forbidden_bite/arcade-scene-sugar-village-v1.webp',
  '/assets/forbidden_bite/arcade-scene-sugar-mountain-v1.webp',
  '/assets/forbidden_bite/arcade-scene-wok-night-v1.webp',
  '/assets/forbidden_bite/arcade-thumb-noodle-v1.webp',
  '/assets/forbidden_bite/arcade-thumb-match-v1.webp',
  '/assets/forbidden_bite/arcade-thumb-roadster-v1.webp',
  '/assets/forbidden_bite/arcade-thumb-trailblazer-v1.webp',
  '/assets/forbidden_bite/arcade-thumb-ace-v1.webp',
  '/assets/forbidden_bite/arcade-thumb-wok-v1.webp',
  '/assets/forbidden_bite/arcade-thumb-lantern-v1.webp',
  '/assets/forbidden_bite/arcade-thumb-teatoss-v1.webp',
  '/assets/forbidden_bite/arcade-thumb-sugar-v1.webp',
  '/assets/forbidden_bite/arcade-thumb-mooncake-v1.webp',

  '/assets/forbidden_bite/dining-room-360-generated.webp',
  '/assets/forbidden_bite/interactive-dining.css',
  '/assets/forbidden_bite/dining-room.js',
  '/assets/forbidden_bite/recipe-challenges.css',
  '/assets/forbidden_bite/recipe-challenges.js',
  '/assets/forbidden_bite/room-tour.css',
  '/assets/forbidden_bite/room-tour.js',
  '/assets/forbidden_bite/restaurant-features.js',
  '/assets/forbidden_bite/restaurant-features.css',
  '/assets/forbidden_bite/tour-hotpot-ai.webp',
  '/assets/forbidden_bite/tour-kitchen-ai.webp',
  '/assets/forbidden_bite/recipe-book-cover-ai-v3.webp',
  '/assets/forbidden_bite/forbidden-bite-print-menu.pdf',
  '/assets/forbidden_bite/hotpot-broth-ginger.webp',
  '/assets/forbidden_bite/hotpot-broth-tomato.webp',
  '/assets/forbidden_bite/hotpot-broth-mushroom.webp',
  '/assets/forbidden_bite/hotpot-broth-mala.webp',
  '/assets/forbidden_bite/hotpot-protein-beef.webp',
  '/assets/forbidden_bite/hotpot-protein-shrimp.webp',
  '/assets/forbidden_bite/hotpot-protein-tofu.webp',
  '/assets/forbidden_bite/hotpot-protein-chicken.webp',
  '/assets/forbidden_bite/hotpot-vegetables-napa-bokchoy.webp',
  '/assets/forbidden_bite/hotpot-vegetables-lotus-greens.webp',
  '/assets/forbidden_bite/hotpot-addin-mushrooms.webp',
  '/assets/forbidden_bite/hotpot-addin-fishballs-tofupockets.webp',
  '/assets/forbidden_bite/hotpot-starch-noodles.webp',
  '/assets/forbidden_bite/hotpot-starch-rice-cakes.webp',
  '/assets/forbidden_bite/recipe-seafood-boil-01.webp',
  '/assets/forbidden_bite/recipe-ginger-steamed-fish-01.webp',
  '/assets/forbidden_bite/recipe-charred-seasonal-greens-01.webp',
  '/assets/forbidden_bite/recipe-dumplings-01.webp',
  '/assets/forbidden_bite/recipe-spicy-wonton-soup-01.webp',
  '/assets/forbidden_bite/recipe-dragon-fire-noodles-01.webp',
  '/assets/forbidden_bite/recipe-cucumbers-01.webp',
  '/assets/forbidden_bite/recipe-peking-duck-01.webp',
  '/assets/forbidden_bite/recipe-cucumbers-01.webp',
  '/assets/forbidden_bite/recipe-popcorn-01.webp',
  '/assets/forbidden_bite/recipe-pan-seared-01.webp',
  '/assets/forbidden_bite/recipe-scallion-pancake-01.webp',
  '/assets/forbidden_bite/recipe-five-spice-wings-01.webp',
  '/assets/forbidden_bite/recipe-shrimp-toast-01.webp',
  '/assets/forbidden_bite/recipe-seasonal-bao-01.webp',
  '/assets/forbidden_bite/recipe-silken-path-01.webp',
  '/assets/forbidden_bite/recipe-golden-chill-udon-01.webp',
  '/assets/forbidden_bite/recipe-imperial-hot-sour-01.webp',
  '/assets/forbidden_bite/recipe-char-siu-bowl-01.webp',
  '/assets/forbidden_bite/recipe-mapo-tofu-01.webp',
  '/assets/forbidden_bite/recipe-dragon-beef-bowl-01.webp',
  '/assets/forbidden_bite/recipe-garlic-prawns-01.webp',
  '/assets/forbidden_bite/recipe-chili-crab-claws-01.webp',
  '/assets/forbidden_bite/recipe-seafood-fried-rice-01.webp',
  '/assets/forbidden_bite/recipe-charred-seasonal-greens-01.webp',
  '/assets/forbidden_bite/recipe-charred-seasonal-greens-02.webp',
  '/assets/forbidden_bite/recipe-sweet-sin-01.webp',
  '/assets/forbidden_bite/recipe-jade-pillows-01.webp',
  '/assets/forbidden_bite/hotpot-broth-ginger.webp',
  '/assets/forbidden_bite/hotpot-protein-beef.webp',
  '/assets/forbidden_bite/hotpot-protein-chicken.webp',
  '/assets/forbidden_bite/hotpot-broth-mushroom.webp',
  ...Array.from({length:25},(_,index)=>`/assets/forbidden_bite/food-photo-${String(index+1).padStart(2,'0')}.jpg`),
  '/assets/forbidden_bite/feast-01.jpg',
  '/assets/forbidden_bite/food-photo-05.jpg',
  '/assets/forbidden_bite/hotpot-sauce-black-vinegar.webp',
  '/assets/forbidden_bite/hotpot-sauce-sesame-soy.webp',
  '/assets/forbidden_bite/hotpot-sauce-scallion-chili.webp',
  '/assets/forbidden_bite/hotpot-sauce-peanut-sesame.webp',
  '/assets/forbidden_bite/arcade-city-chongqing-night.jpg',
  '/assets/forbidden_bite/arcade-tutorial-atlas-one.jpg',
  '/assets/forbidden_bite/arcade-tutorial-noodle-ai.webp',
  '/assets/forbidden_bite/arcade-tutorial-match-ai.webp',
  '/assets/forbidden_bite/arcade-tutorial-roadster-ai.webp',
  '/assets/forbidden_bite/arcade-tutorial-trailblazer-ai.webp',
  '/assets/forbidden_bite/arcade-tutorial-ace-ai.webp',
  '/assets/forbidden_bite/arcade-tutorial-wok-ai.webp',
  '/assets/forbidden_bite/arcade-tutorial-lantern-ai.webp',
  '/assets/forbidden_bite/arcade-tutorial-teatoss-ai.webp',
  '/assets/forbidden_bite/arcade-tutorial-sugar-ai.webp',
  '/assets/forbidden_bite/arcade-tutorial-mooncake-ai.webp',
  '/assets/forbidden_bite/arcade-tutorial-atlas-two.jpg',
  '/assets/forbidden_bite/arcade-lantern-gate-tutorial.jpg',
  '/assets/forbidden_bite/arcade-city-shanghai-park.jpg',
  '/assets/forbidden_bite/arcade-city-street.jpg',
  '/assets/forbidden_bite/arcade-roadster-food-market.jpg',
  '/assets/forbidden_bite/arcade-ace-dim-sum.jpg',
  '/assets/forbidden_bite/arcade-noodle-bowl-ai.png',
  '/assets/forbidden_bite/avatar-arcade.css',
  '/assets/forbidden_bite/game-collection.js',
  '/assets/forbidden_bite/game-collection.css',
  '/assets/forbidden_bite/avatar-arcade.js',
  '/assets/forbidden_bite/order.css',
  '/assets/forbidden_bite/order.js',
  '/assets/forbidden_bite/fun.js',
  '/assets/forbidden_bite/fun.css',
  '/assets/forbidden_bite/professional.css',
  '/assets/forbidden_bite/dish-info.js',
  '/assets/forbidden_bite/recipe-school.js',
  '/assets/forbidden_bite/recipe-school.css',
  '/assets/forbidden_bite/monthly-menu.js',
  '/assets/forbidden_bite/hotpot-builder.js',
  '/assets/forbidden_bite/restaurant-upgrades.css',
  '/assets/forbidden_bite/arcade-lantern-snake-ai.webp',
  '/assets/forbidden_bite/arcade-wok-flyer-ai.webp',
  '/assets/forbidden_bite/arcade-tea-breaker-ai.webp',
  '/assets/forbidden_bite/arcade-lantern-snake-present.jpg',
  '/assets/forbidden_bite/arcade-wok-flyer-present.jpg',
  '/assets/forbidden_bite/arcade-tea-breaker-present.jpg',
  '/assets/forbidden_bite/restaurant-music.css',
  '/assets/forbidden_bite/arcade-boss-atlas-ai-lite.webp',
  '/assets/forbidden_bite/arcade-noodle-mountain.webp',
  '/assets/forbidden_bite/arcade-sugar-rooftops-ai.webp',
  '/assets/forbidden_bite/arcade-sugar-sprint-village-ai.webp?v=1',
  '/assets/forbidden_bite/arcade-sugar-platform-ai.webp',
  '/assets/forbidden_bite/arcade-sugar-rooftop-platform-ai.webp',
  '/assets/forbidden_bite/arcade-tutorial-sugar-classic-ai.webp',
  '/assets/forbidden_bite/arcade-sugar-sprint-chinese-city-ai.webp?v=1',
  '/assets/forbidden_bite/arcade-sugar-sprint-v2-ai.webp',
  '/assets/forbidden_bite/arcade-mooncake-layer-ai.webp',
  '/assets/forbidden_bite/arcade-mooncake-board-ai.webp?v=1',
  '/assets/forbidden_bite/arcade-dish-garden.webp',
  '/assets/forbidden_bite/arcade-roadster-mountains.webp',
  '/assets/forbidden_bite/arcade-trail-garden.webp',
  '/assets/forbidden_bite/arcade-ace-festival.webp',
  '/assets/forbidden_bite/arcade-wok-day.jpg',
  '/assets/forbidden_bite/arcade-wok-night.jpg',
  '/assets/forbidden_bite/arcade-lantern-day.jpg',
  '/assets/forbidden_bite/arcade-lantern-night.jpg',
  '/assets/forbidden_bite/arcade-tea-day.jpg',
  '/assets/forbidden_bite/arcade-tea-night.jpg',
  '/assets/forbidden_bite/arcade-food-noodles.webp',
  '/assets/forbidden_bite/arcade-food-bok-choy.webp',
  '/assets/forbidden_bite/arcade-food-chicken.webp',
  '/assets/forbidden_bite/arcade-food-carrot.webp',
  '/assets/forbidden_bite/arcade-food-mushroom.webp',
  '/assets/forbidden_bite/arcade-food-chili.webp',
  '/assets/forbidden_bite/arcade-racer-jade-lite.webp',
  '/assets/forbidden_bite/arcade-racer-red-lite.webp',
  '/assets/forbidden_bite/arcade-truck-gold-lite.webp',
  '/assets/forbidden_bite/arcade-truck-cream-lite.webp',
  '/assets/forbidden_bite/arcade-flavor-star.webp',
  ...Array.from({length:16},(_,index)=>`/assets/forbidden_bite/arcade-dish-${String(index+1).padStart(2,'0')}.webp`),
  '/assets/forbidden_bite/menu.json',
  '/assets/forbidden_bite/dish-info.js',
  '/assets/forbidden_bite/five-spice-pork-belly-menu.webp?v=1',
  '/assets/forbidden_bite/menu-lite.webp',
  '/assets/forbidden_bite/full-menu-lite.webp'
];

// Only the restaurant is handled by this worker. Other pages retain normal browser behavior.
const CORE = [
  '/assets/forbidden_bite/sauce-builder.js',
  '/assets/forbidden_bite/community-polls.js',
  '/assets/forbidden_bite/community-polls.css',
  '/assets/forbidden_bite/restaurant-achievements.js',
  '/assets/forbidden_bite/restaurant-secrets.js',
  '/assets/forbidden_bite/restaurant-achievements.css',
  '/assets/forbidden_bite/poll-ballot-thumb.svg',
  '/assets/forbidden_bite/recommendation-poll.js',
  '/assets/forbidden_bite/recommendation-poll.css',
  '/assets/forbidden_bite/arcade-scenery.js',
  '/assets/forbidden_bite/arcade-art.css',
  '/assets/forbidden_bite/menu-catalog.js',
  '/assets/forbidden_bite/menu-options.js',
  '/assets/forbidden_bite/menu-offline.js',
  '/assets/forbidden_bite/menu-explorer.js',
  '/assets/forbidden_bite/menu-explorer.css',
  '/assets/forbidden_bite/menu-customize.js',
  '/assets/forbidden_bite/menu-customize.css',
  '/assets/forbidden_bite/connection-status.js'
];
const belongsToRestaurant = url =>
  url.origin === self.location.origin &&
  (/^\/projects\/restaurant(?:[-.][^/]*)?\.html$/.test(url.pathname) ||
   url.pathname.startsWith('/assets/forbidden_bite/'));
const criticalAssets = [...new Set([...SHELL, ...CORE, ...OFFLINE_ASSETS.filter(url => /\.(?:js|css|json)(?:\?|$)/i.test(url))])];
async function store(cache, request, response) {
  if (response && response.ok && response.type !== 'opaque') {
    try { await cache.put(request, response.clone()); } catch {}
  }
  return response;
}
async function fetchWithTimeout(request, milliseconds) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), milliseconds);
  try { return await fetch(request, {signal: controller.signal}); }
  finally { clearTimeout(timer); }
}
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    // Limit parallel requests so an initial visit remains responsive on slower connections.
    for (let index = 0; index < criticalAssets.length; index += 6) {
      await Promise.all(criticalAssets.slice(index, index + 6).map(async url => {
        try { await store(cache, url, await fetchWithTimeout(url, 6000)); } catch {}
      }));
    }
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    const older = keys.filter(key => key.startsWith('forbidden-bite-offline-') && key !== CACHE_NAME)
      .sort((a,b) => Number(b.split('-v').pop()) - Number(a.split('-v').pop()));
    await Promise.all(older.slice(1).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const request = event.request, url = new URL(request.url);
  if (request.method !== 'GET' || !belongsToRestaurant(url)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    if (request.mode === 'navigate') {
      const cached = await cache.match(request, {ignoreSearch:true});
      try {
        const response = await fetchWithTimeout(request, cached ? 2500 : 8000);
        if (cached && (response.status >= 500 || response.status === 429)) return cached;
        if (response.ok) await store(cache, request, response);
        return response;
      } catch {
        if (cached) return cached;
        return new Response('<!doctype html><html lang="en"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Restaurant offline</title><body><h1>This page is unavailable offline</h1><p>Reconnect to load this restaurant page.</p><p><a href="/projects/restaurant.html">Restaurant home</a> · <a href="/projects/restaurant-full-menu.html">Full menu</a></p></body></html>', {status:503,headers:{'Content-Type':'text/html; charset=utf-8'}});
      }
    }
    if (/\.(?:json)$/i.test(url.pathname)) {
      const cached = await cache.match(request, {ignoreSearch:true});
      try {
        const response = await fetchWithTimeout(request, cached ? 4500 : 8000);
        if (cached && (response.status >= 500 || response.status === 429)) return cached;
        return await store(cache, request, response);
      } catch { return cached || Response.error(); }
    }
    const cached = await cache.match(request);
    if (cached) return cached;
    const isImage = /\.(?:webp|png|jpe?g|gif|svg|woff2?)$/i.test(url.pathname);
    const olderKeys = isImage ? (await caches.keys()).filter(key => key.startsWith('forbidden-bite-offline-') && key !== CACHE_NAME) : [];
    for (const key of olderKeys) {
      const older = await caches.open(key), previous = await older.match(request);
      if (previous) return previous;
    }
    try { return await store(cache, request, await fetchWithTimeout(request, 6000)); }
    catch {
      const fallback = await cache.match(request, {ignoreSearch:true});
      if (fallback) return fallback;
      if (/\.(?:webp|png|jpe?g|gif|svg|woff2?)$/i.test(url.pathname)) {
        for (const key of olderKeys) {
          const older = await caches.open(key), previous = await older.match(request, {ignoreSearch:true});
          if (previous) return previous;
        }
        return Response.error();
      }
      return Response.error();
    }
  })());
});

// Save the current menu on explicit request. Never cache arbitrary URLs supplied by a page.
self.addEventListener('message', event => {
  if (event.data?.type !== 'SAVE_MENU_OFFLINE' || !event.ports[0]) return;
  const port = event.ports[0];
  event.waitUntil((async () => {
    const allowed = [];
    for (const value of Array.isArray(event.data.urls) ? event.data.urls.slice(0, 120) : []) {
      try {
        const url = new URL(value, self.location.origin);
        if (belongsToRestaurant(url) && url.pathname.startsWith('/assets/forbidden_bite/') &&
            /\.(?:webp|png|jpe?g|gif|svg)$/i.test(url.pathname)) allowed.push(url.href);
      } catch {}
    }
    const urls = [...new Set([
      '/projects/restaurant-full-menu.html',
      '/assets/forbidden_bite/menu.json',
      '/assets/forbidden_bite/monthly-menu.js',
      '/assets/forbidden_bite/dish-info.js',
      '/assets/forbidden_bite/order.js',
      ...CORE.filter(url => !url.endsWith('connection-status.js')),
      ...allowed
    ])];
    const cache = await caches.open(CACHE_NAME);
    let done = 0, failed = 0, coreFailed = 0;
    for (let index = 0; index < urls.length; index += 4) {
      await Promise.all(urls.slice(index, index + 4).map(async url => {
        try {
          const response = await fetchWithTimeout(url, 12000);
          if (!response.ok || response.type === 'opaque') throw new Error('Unavailable');
          await cache.put(url, response);
        } catch { failed++; if (!/\.(?:webp|png|jpe?g|gif|svg)(?:\?|$)/i.test(url)) coreFailed++; }
        done++;
        port.postMessage({type:'progress',done,total:urls.length});
      }));
    }
    port.postMessage({type:'complete',done,failed,coreFailed});
  })().catch(() => port.postMessage({type:'complete',failed:1,coreFailed:1})));
});
