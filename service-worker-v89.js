const CACHE_NAME = 'forbidden-bite-offline-v89';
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

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await Promise.all([...SHELL, ...OFFLINE_ASSETS].map(async url => {
      try {
        const response = await fetch(url, {cache: 'reload', signal: AbortSignal.timeout(8000)});
        if (response.ok) await cache.put(url, response);
      } catch {}
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter(key => key.startsWith('forbidden-bite-offline-') && key !== CACHE_NAME)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  if (request.mode === 'navigate') {
    const network = fetch(request).then(async response => {
      if (response.ok) {
        const cache = await caches.open(CACHE_NAME);
        await cache.put(request, response.clone());
      }
      return response;
    });
    event.waitUntil(network.then(() => undefined).catch(() => undefined));
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      const cached = await cache.match(request, {ignoreSearch: true});
      if (cached) return cached;
      try { return await network; }
      catch { return await cache.match('/projects/restaurant.html') || Response.error(); }
    })());
    return;
  }
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(request, {ignoreSearch: true});
    if (cached) return cached;
    try {
      const response = await fetch(request);
      if (response.ok) await cache.put(request, response.clone());
      return response;
    } catch { return Response.error(); }
  })());
});
