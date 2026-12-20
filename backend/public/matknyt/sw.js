// The web release script includes a digest of every bundled asset.
const CACHE = 'matknyt-shell-4d96a0fadc430364'
const ASSETS = ["Matknyt-icon.svg","Matknyt-recipes.js","app.css","app.js","auth.js","catalog.js","family.js","icon-192.png","icon-512.png","images/ingredients/apple.svg","images/ingredients/avocado.svg","images/ingredients/bacon.svg","images/ingredients/banana.svg","images/ingredients/basket.svg","images/ingredients/beans.svg","images/ingredients/bread.svg","images/ingredients/broccoli.svg","images/ingredients/bun.svg","images/ingredients/burger.svg","images/ingredients/butter.svg","images/ingredients/carrot.svg","images/ingredients/cheese.svg","images/ingredients/chicken.svg","images/ingredients/coffee.svg","images/ingredients/cream.svg","images/ingredients/cucumber.svg","images/ingredients/eggs.svg","images/ingredients/fish.svg","images/ingredients/flour.svg","images/ingredients/garlic.svg","images/ingredients/greens.svg","images/ingredients/herbs.svg","images/ingredients/leftovers.svg","images/ingredients/lemon.svg","images/ingredients/lime.svg","images/ingredients/milk.svg","images/ingredients/mince.svg","images/ingredients/mushroom.svg","images/ingredients/oats.svg","images/ingredients/oil.svg","images/ingredients/onion.svg","images/ingredients/pasta.svg","images/ingredients/pepper.svg","images/ingredients/potato.svg","images/ingredients/rice.svg","images/ingredients/salmon.svg","images/ingredients/sauce.svg","images/ingredients/sausage.svg","images/ingredients/shrimp.svg","images/ingredients/spice.svg","images/ingredients/steak.svg","images/ingredients/tomato.svg","images/ingredients/tortilla.svg","images/recipes/Chicken_Rice_Bowl.png","images/recipes/chicken_pasta.png","images/recipes/chicken_soup.png","images/recipes/chicken_tacos.png","images/recipes/dinner-100001.webp","images/recipes/dinner-100002.webp","images/recipes/dinner-100003.webp","images/recipes/dinner-100004.webp","images/recipes/dinner-100005.webp","images/recipes/dinner-100006.webp","images/recipes/dinner-100007.webp","images/recipes/dinner-100008.webp","images/recipes/dinner-100009.webp","images/recipes/dinner-100010.webp","images/recipes/dinner-100011.webp","images/recipes/dinner-100012.webp","images/recipes/dinner-100013.webp","images/recipes/dinner-100014.webp","images/recipes/dinner-100015.webp","images/recipes/dinner-100016.webp","images/recipes/dinner-100017.webp","images/recipes/dinner-100018.webp","images/recipes/dinner-100019.webp","images/recipes/dinner-100020.webp","images/recipes/dinner-100021.webp","images/recipes/dinner-100022.webp","images/recipes/dinner-100023.webp","images/recipes/dinner-100024.webp","images/recipes/dinner-100025.webp","images/recipes/dinner-100026.webp","images/recipes/dinner-100027.webp","images/recipes/dinner-100028.webp","images/recipes/dinner-100029.webp","images/recipes/dinner-100030.webp","images/recipes/dinner-100031.webp","images/recipes/dinner-100032.webp","images/recipes/dinner-100033.webp","images/recipes/dinner-100034.webp","images/recipes/dinner-100035.webp","images/recipes/dinner-100036.webp","images/recipes/dinner-100037.webp","images/recipes/dinner-100038.webp","images/recipes/dinner-100039.webp","images/recipes/dinner-100040.webp","images/recipes/dinner-100041.webp","images/recipes/dinner-100042.webp","images/recipes/dinner-100043.webp","images/recipes/dinner-100044.webp","images/recipes/dinner-100045.webp","images/recipes/dinner-100046.webp","images/recipes/dinner-100047.webp","images/recipes/dinner-100048.webp","images/recipes/dinner-100049.webp","images/recipes/dinner-100050.webp","images/recipes/dinner-100051.webp","images/recipes/dinner-100052.webp","images/recipes/dinner-100053.webp","images/recipes/dinner-100054.webp","images/recipes/dinner-100055.webp","images/recipes/fried_rice.png","images/recipes/meatball_pasta.png","images/recipes/shepherds_pie.png","images/recipes/spaghetti_bolognese.png","images/recipes/tacos.png","images/recipes/tomato_pasta.png","images/recipes/vegetable_soup.png","index.html","library-api.js","manifest.webmanifest","notifications.js","pwa.js","sync.js","touch-180.png"]
const root = self.registration.scope
const publicFiles = new Set(ASSETS.map((s) => new URL(s, root).href))
self.addEventListener('install', (event) =>
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE)
      const core = ASSETS.filter((p) => !p.startsWith('images/'))
      await cache.addAll(
        core.map(
          (path) => new Request(new URL(path, root), { cache: 'reload' })
        )
      )
      const photos = ASSETS.filter((p) => p.startsWith('images/'))
      for (let i = 0; i < photos.length; i += 6)
        await Promise.allSettled(
          photos.slice(i, i + 6).map((p) => cache.add(new URL(p, root)))
        )
      await self.skipWaiting()
    })()
  )
)
self.addEventListener('message', (event) => {
  if (event.data === 'matknyt:version')
    event.source?.postMessage({
      type: 'matknyt:version',
      build: CACHE.slice('matknyt-shell-'.length),
    })
})
self.addEventListener('activate', (event) =>
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys())
        if (key.startsWith('matknyt-shell-') && key !== CACHE)
          await caches.delete(key)
      await self.clients.claim()
    })()
  )
)
self.addEventListener('fetch', (event) => {
  const req = event.request,
    u = new URL(req.url)
  if (
    req.method !== 'GET' ||
    u.origin !== location.origin ||
    req.headers.has('authorization')
  )
    return
  const page =
    u.pathname === new URL(root).pathname ||
    u.pathname === new URL('index.html', root).pathname
  const url = page ? new URL('index.html', root).href : u.href
  if (
    !publicFiles.has(url) &&
    !/^\/api\/catalog\/photo\/[a-f0-9]{24}$/.test(u.pathname)
  )
    return
  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE)
      const hit = await cache.match(url)
      if (hit) return hit
      const response = await fetch(req)
      if (response.ok && !response.redirected)
        await cache.put(url, response.clone()).catch(() => {})
      return response
    })()
  )
})
self.addEventListener('push', (event) => {
  let data = {}
  try {
    data = event.data.json()
  } catch {}
  event.waitUntil(
    self.registration.showNotification('Matknyt', {
      body: data.body || 'Öppna din veckomeny',
      icon: new URL('icon-192.png', root).href,
      tag: 'matknyt-' + data.tag,
    })
  )
})
self.addEventListener('notificationclick', (event) => {
  event.notification.close()
  event.waitUntil(
    (async () => {
      const windows = await clients.matchAll({ type: 'window' })
      const app = windows.find(
        (c) => c.url === root || c.url === root + 'index.html'
      )
      if (app) return app.focus()
      return clients.openWindow(root)
    })()
  )
})
