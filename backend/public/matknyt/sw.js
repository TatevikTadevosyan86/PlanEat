// The web release script includes a digest of every bundled asset.
const CACHE = 'matknyt-shell-8b0d9f0de62fafba'
const ASSETS = ["Matknyt-icon.svg","Matknyt-recipes.js","app.css","app.js","auth.js","catalog.js","family.js","foods.js","icon-192.png","icon-512.png","images/ingredients/apple.svg","images/ingredients/avocado.svg","images/ingredients/bacon.svg","images/ingredients/banana.svg","images/ingredients/basket.svg","images/ingredients/beans.svg","images/ingredients/beetroot.svg","images/ingredients/bread.svg","images/ingredients/broccoli.svg","images/ingredients/bun.svg","images/ingredients/burger.svg","images/ingredients/butter.svg","images/ingredients/carrot.svg","images/ingredients/cheese.svg","images/ingredients/chicken.svg","images/ingredients/chickpeas.svg","images/ingredients/coffee.svg","images/ingredients/cream.svg","images/ingredients/cucumber.svg","images/ingredients/eggs.svg","images/ingredients/fish.svg","images/ingredients/flour.svg","images/ingredients/garlic.svg","images/ingredients/greens.svg","images/ingredients/herbs.svg","images/ingredients/leftovers.svg","images/ingredients/lemon.svg","images/ingredients/lime.svg","images/ingredients/milk.svg","images/ingredients/mince.svg","images/ingredients/mushroom.svg","images/ingredients/oats.svg","images/ingredients/oil.svg","images/ingredients/onion.svg","images/ingredients/pasta.svg","images/ingredients/pepper.svg","images/ingredients/potato.svg","images/ingredients/rice.svg","images/ingredients/salmon.svg","images/ingredients/sauce.svg","images/ingredients/sausage.svg","images/ingredients/shrimp.svg","images/ingredients/sliced-cheese.svg","images/ingredients/spice.svg","images/ingredients/steak.svg","images/ingredients/tomato.svg","images/ingredients/tortilla.svg","images/optimized/photo-00ef44e2bd9ab86a.webp","images/optimized/photo-08cce72b565e71df.webp","images/optimized/photo-0c12e9a9aefc5948.webp","images/optimized/photo-0d0dd07d8b72a732.webp","images/optimized/photo-0d7987d55a55be88.webp","images/optimized/photo-0de1a7078c3c54c4.webp","images/optimized/photo-0e20be345f075770.webp","images/optimized/photo-121d9c9f751937d7.webp","images/optimized/photo-13b78122a7e2c2db.webp","images/optimized/photo-157d0a115ef7aa58.webp","images/optimized/photo-170c62746a1b0aba.webp","images/optimized/photo-1853e0dd0c4ebe86.webp","images/optimized/photo-19c0f5129b862497.webp","images/optimized/photo-1d682b1b9aa4c4f7.webp","images/optimized/photo-1f0e6a91d212ae76.webp","images/optimized/photo-22414d2453247a7b.webp","images/optimized/photo-233ffeb9002f0ed3.webp","images/optimized/photo-269c9674705e237e.webp","images/optimized/photo-2883d19c08b0cbb9.webp","images/optimized/photo-289c2d0e1f7c68b5.webp","images/optimized/photo-2b949c185c719959.webp","images/optimized/photo-2d47a268bd63d842.webp","images/optimized/photo-2ee778ef3bf3de4e.webp","images/optimized/photo-2fdcbf626e4915c7.webp","images/optimized/photo-32bec9b380dcfe2f.webp","images/optimized/photo-336aff30b6266e5b.webp","images/optimized/photo-36be7d1015c234b8.webp","images/optimized/photo-3cacb3eec731d742.webp","images/optimized/photo-3dbaa02487dd11b2.webp","images/optimized/photo-3dda9bb17bd3f522.webp","images/optimized/photo-42d8ae3c706951f6.webp","images/optimized/photo-44d50b8d83e764ce.webp","images/optimized/photo-45eed27dc0c9305d.webp","images/optimized/photo-46a62ba911b93ec4.webp","images/optimized/photo-4919b711410309bd.webp","images/optimized/photo-49a9ae603487af16.webp","images/optimized/photo-4af6604004b78014.webp","images/optimized/photo-4b42b7d605ca08c8.webp","images/optimized/photo-4b437b30b664bbe3.webp","images/optimized/photo-4bb4935be9929283.webp","images/optimized/photo-4c34e2cfbd74bafa.webp","images/optimized/photo-4c7245763ad79c8a.webp","images/optimized/photo-50083648f2a747c2.webp","images/optimized/photo-5362b07676f77a7d.webp","images/optimized/photo-546291d7df47a582.webp","images/optimized/photo-55ce31dae5512d48.webp","images/optimized/photo-5e4662f4d6f497a1.webp","images/optimized/photo-5eb42ffa40eb4520.webp","images/optimized/photo-610c1444454da096.webp","images/optimized/photo-61a10e7f42375f57.webp","images/optimized/photo-61f7859b05fcc6fa.webp","images/optimized/photo-6539d87721421f05.webp","images/optimized/photo-66af3bf31171081c.webp","images/optimized/photo-69db6784d3a6e34d.webp","images/optimized/photo-6a237a8752dd2512.webp","images/optimized/photo-6abe9640f8890d80.webp","images/optimized/photo-6b227abb4ac7ea91.webp","images/optimized/photo-6b448c116bb0e95e.webp","images/optimized/photo-6b7c051f8e33cd91.webp","images/optimized/photo-6ed01e212ea57c23.webp","images/optimized/photo-73a9f286f927a143.webp","images/optimized/photo-7466c27e06f73764.webp","images/optimized/photo-7641015eb2dba7b7.webp","images/optimized/photo-78222201c002df4c.webp","images/optimized/photo-7a2ec48c74e1f4b3.webp","images/optimized/photo-7e3ed0137c154e99.webp","images/optimized/photo-7f7692d1fadf66a1.webp","images/optimized/photo-7ff7d80434a9b399.webp","images/optimized/photo-8133367ae2ba4fe3.webp","images/optimized/photo-8334111314dae8a4.webp","images/optimized/photo-833d31367420177f.webp","images/optimized/photo-8921806ef4dc229b.webp","images/optimized/photo-897abdc057cfe5a6.webp","images/optimized/photo-8c4e57d75067bf74.webp","images/optimized/photo-8fc1ea09696ef005.webp","images/optimized/photo-9020fc809a0981af.webp","images/optimized/photo-90cdf00a6f3e54ea.webp","images/optimized/photo-91881bb2b123cdfc.webp","images/optimized/photo-91f33c7a63c2bce3.webp","images/optimized/photo-932365d625869eb9.webp","images/optimized/photo-938fdeab6eeae84f.webp","images/optimized/photo-941701841e6d6c86.webp","images/optimized/photo-96e89d3beb039b16.webp","images/optimized/photo-9a22cd2f7349fe2f.webp","images/optimized/photo-9b0855c76b1d4f04.webp","images/optimized/photo-9b1ff9ac3cc21087.webp","images/optimized/photo-9b675f769c5d86ef.webp","images/optimized/photo-9c384fc3b9098fe5.webp","images/optimized/photo-9d0909a6ccc5e787.webp","images/optimized/photo-a44a74206f401ca3.webp","images/optimized/photo-a55e1e0c364e7074.webp","images/optimized/photo-a5e3ec68fedd7f08.webp","images/optimized/photo-a62890f78df45d5a.webp","images/optimized/photo-a6a1f37c7a6e67e6.webp","images/optimized/photo-a72cc43b63a2ad94.webp","images/optimized/photo-a7b6267027a3cf37.webp","images/optimized/photo-abf405a75e7c85c4.webp","images/optimized/photo-adaf38936b65d3f9.webp","images/optimized/photo-ae01e056e46f0262.webp","images/optimized/photo-aef8bc03b69745bc.webp","images/optimized/photo-b004a42bac8f6dea.webp","images/optimized/photo-b065180a7b519289.webp","images/optimized/photo-b2922520033a3d4f.webp","images/optimized/photo-b34bb2518b0ddd4c.webp","images/optimized/photo-b5ad9ea24d837a98.webp","images/optimized/photo-b5d9b47fbc80a034.webp","images/optimized/photo-b61e23ad2cefed5e.webp","images/optimized/photo-b6b8f480b8ce37a3.webp","images/optimized/photo-b94c0c65719a5c17.webp","images/optimized/photo-b9b7666f6b60607e.webp","images/optimized/photo-ba393505532a389b.webp","images/optimized/photo-bb2e9d740218a7f8.webp","images/optimized/photo-bcc3a7e6d7908ecf.webp","images/optimized/photo-bd903533234336af.webp","images/optimized/photo-be88e1d3e8c7ff1d.webp","images/optimized/photo-c11e77e78eadc980.webp","images/optimized/photo-c1e51c1bbcb452d4.webp","images/optimized/photo-c61f06060632cdd5.webp","images/optimized/photo-c7118aef33594d3a.webp","images/optimized/photo-c74d1bf4f89bbffe.webp","images/optimized/photo-c79db2dc2ea205b8.webp","images/optimized/photo-cb0fc4956c1f4fab.webp","images/optimized/photo-cb9f6fe28f8b08f1.webp","images/optimized/photo-ce4b4c30d49e31cd.webp","images/optimized/photo-cf13725da681eb92.webp","images/optimized/photo-d020a663ebac24e1.webp","images/optimized/photo-d119f69c99fc7a0d.webp","images/optimized/photo-d19ef892176b2fca.webp","images/optimized/photo-d30085b4b7677afd.webp","images/optimized/photo-d33de170838eceea.webp","images/optimized/photo-d587f7e49e8923d1.webp","images/optimized/photo-d590b22b39fbf72b.webp","images/optimized/photo-d70db09a819686e0.webp","images/optimized/photo-db90d05671336163.webp","images/optimized/photo-df2ef476b092c98a.webp","images/optimized/photo-dff017ee42fd80d4.webp","images/optimized/photo-e290b94f4d828b65.webp","images/optimized/photo-e2f69f68296ca2c0.webp","images/optimized/photo-e4be66e032984a2b.webp","images/optimized/photo-e6476e24ae3d58be.webp","images/optimized/photo-e76b9ec9acb92490.webp","images/optimized/photo-e7b5ba7e9eb8ab92.webp","images/optimized/photo-e846576fdd2a1849.webp","images/optimized/photo-ed4cb71ac5d24ef3.webp","images/optimized/photo-ee8cad4754ea7369.webp","images/optimized/photo-efdb5e4d370e35f9.webp","images/optimized/photo-f063d664daf34ae2.webp","images/optimized/photo-f09bdad0ebcc6d46.webp","images/optimized/photo-f2f013979020c254.webp","images/optimized/photo-f4658c6ad5cc969e.webp","images/optimized/photo-f6ed87fd7c894608.webp","images/optimized/photo-f782275170a4acf1.webp","images/optimized/photo-fa4c0b6f611384a1.webp","images/optimized/photo-fd8dfb8c3f54b2ac.webp","images/optimized/photo-fdc82db607c0b4c6.webp","images/optimized/photo-fedd7e97dfb1f04d.webp","index.html","library-api.js","manifest.webmanifest","notifications.js","photos.js","pwa.js","sync.js","touch-180.png"]
const photoPairs = [["images/optimized/photo-ce4b4c30d49e31cd.webp","images/optimized/photo-fa4c0b6f611384a1.webp"],["images/optimized/photo-f2f013979020c254.webp","images/optimized/photo-7641015eb2dba7b7.webp"],["images/optimized/photo-49a9ae603487af16.webp","images/optimized/photo-ee8cad4754ea7369.webp"],["images/optimized/photo-4b437b30b664bbe3.webp","images/optimized/photo-b94c0c65719a5c17.webp"],["images/optimized/photo-941701841e6d6c86.webp","images/optimized/photo-0d0dd07d8b72a732.webp"],["images/optimized/photo-9a22cd2f7349fe2f.webp","images/optimized/photo-5362b07676f77a7d.webp"],["images/optimized/photo-289c2d0e1f7c68b5.webp","images/optimized/photo-f4658c6ad5cc969e.webp"],["images/optimized/photo-6ed01e212ea57c23.webp","images/optimized/photo-ae01e056e46f0262.webp"],["images/optimized/photo-b5ad9ea24d837a98.webp","images/optimized/photo-22414d2453247a7b.webp"],["images/optimized/photo-121d9c9f751937d7.webp","images/optimized/photo-6a237a8752dd2512.webp"],["images/optimized/photo-90cdf00a6f3e54ea.webp","images/optimized/photo-4b42b7d605ca08c8.webp"],["images/optimized/photo-91881bb2b123cdfc.webp","images/optimized/photo-7e3ed0137c154e99.webp"],["images/optimized/photo-fdc82db607c0b4c6.webp","images/optimized/photo-e76b9ec9acb92490.webp"],["images/optimized/photo-45eed27dc0c9305d.webp","images/optimized/photo-efdb5e4d370e35f9.webp"],["images/optimized/photo-2883d19c08b0cbb9.webp","images/optimized/photo-8133367ae2ba4fe3.webp"],["images/optimized/photo-336aff30b6266e5b.webp","images/optimized/photo-3dda9bb17bd3f522.webp"],["images/optimized/photo-e846576fdd2a1849.webp","images/optimized/photo-a6a1f37c7a6e67e6.webp"],["images/optimized/photo-36be7d1015c234b8.webp","images/optimized/photo-7a2ec48c74e1f4b3.webp"],["images/optimized/photo-6b448c116bb0e95e.webp","images/optimized/photo-a5e3ec68fedd7f08.webp"],["images/optimized/photo-4919b711410309bd.webp","images/optimized/photo-e4be66e032984a2b.webp"],["images/optimized/photo-dff017ee42fd80d4.webp","images/optimized/photo-9c384fc3b9098fe5.webp"],["images/optimized/photo-a7b6267027a3cf37.webp","images/optimized/photo-bb2e9d740218a7f8.webp"],["images/optimized/photo-42d8ae3c706951f6.webp","images/optimized/photo-be88e1d3e8c7ff1d.webp"],["images/optimized/photo-546291d7df47a582.webp","images/optimized/photo-2ee778ef3bf3de4e.webp"],["images/optimized/photo-233ffeb9002f0ed3.webp","images/optimized/photo-7466c27e06f73764.webp"],["images/optimized/photo-55ce31dae5512d48.webp","images/optimized/photo-d590b22b39fbf72b.webp"],["images/optimized/photo-f063d664daf34ae2.webp","images/optimized/photo-db90d05671336163.webp"],["images/optimized/photo-13b78122a7e2c2db.webp","images/optimized/photo-c11e77e78eadc980.webp"],["images/optimized/photo-9b0855c76b1d4f04.webp","images/optimized/photo-6abe9640f8890d80.webp"],["images/optimized/photo-ba393505532a389b.webp","images/optimized/photo-f6ed87fd7c894608.webp"],["images/optimized/photo-1853e0dd0c4ebe86.webp","images/optimized/photo-c61f06060632cdd5.webp"],["images/optimized/photo-6539d87721421f05.webp","images/optimized/photo-c1e51c1bbcb452d4.webp"],["images/optimized/photo-df2ef476b092c98a.webp","images/optimized/photo-08cce72b565e71df.webp"],["images/optimized/photo-e7b5ba7e9eb8ab92.webp","images/optimized/photo-269c9674705e237e.webp"],["images/optimized/photo-d19ef892176b2fca.webp","images/optimized/photo-b065180a7b519289.webp"],["images/optimized/photo-0e20be345f075770.webp","images/optimized/photo-32bec9b380dcfe2f.webp"],["images/optimized/photo-66af3bf31171081c.webp","images/optimized/photo-8fc1ea09696ef005.webp"],["images/optimized/photo-3dbaa02487dd11b2.webp","images/optimized/photo-0d7987d55a55be88.webp"],["images/optimized/photo-e290b94f4d828b65.webp","images/optimized/photo-897abdc057cfe5a6.webp"],["images/optimized/photo-c79db2dc2ea205b8.webp","images/optimized/photo-cf13725da681eb92.webp"],["images/optimized/photo-d587f7e49e8923d1.webp","images/optimized/photo-b9b7666f6b60607e.webp"],["images/optimized/photo-adaf38936b65d3f9.webp","images/optimized/photo-b004a42bac8f6dea.webp"],["images/optimized/photo-73a9f286f927a143.webp","images/optimized/photo-8921806ef4dc229b.webp"],["images/optimized/photo-1d682b1b9aa4c4f7.webp","images/optimized/photo-4af6604004b78014.webp"],["images/optimized/photo-b34bb2518b0ddd4c.webp","images/optimized/photo-9b1ff9ac3cc21087.webp"],["images/optimized/photo-cb0fc4956c1f4fab.webp","images/optimized/photo-4bb4935be9929283.webp"],["images/optimized/photo-833d31367420177f.webp","images/optimized/photo-b6b8f480b8ce37a3.webp"],["images/optimized/photo-157d0a115ef7aa58.webp","images/optimized/photo-9b675f769c5d86ef.webp"],["images/optimized/photo-610c1444454da096.webp","images/optimized/photo-d30085b4b7677afd.webp"],["images/optimized/photo-61a10e7f42375f57.webp","images/optimized/photo-0c12e9a9aefc5948.webp"],["images/optimized/photo-fd8dfb8c3f54b2ac.webp","images/optimized/photo-9020fc809a0981af.webp"],["images/optimized/photo-78222201c002df4c.webp","images/optimized/photo-a44a74206f401ca3.webp"],["images/optimized/photo-96e89d3beb039b16.webp","images/optimized/photo-932365d625869eb9.webp"],["images/optimized/photo-6b7c051f8e33cd91.webp","images/optimized/photo-f09bdad0ebcc6d46.webp"],["images/optimized/photo-a62890f78df45d5a.webp","images/optimized/photo-7ff7d80434a9b399.webp"],["images/optimized/photo-bd903533234336af.webp","images/optimized/photo-8c4e57d75067bf74.webp"],["images/optimized/photo-938fdeab6eeae84f.webp","images/optimized/photo-7f7692d1fadf66a1.webp"],["images/optimized/photo-170c62746a1b0aba.webp","images/optimized/photo-aef8bc03b69745bc.webp"],["images/optimized/photo-fedd7e97dfb1f04d.webp","images/optimized/photo-abf405a75e7c85c4.webp"],["images/optimized/photo-d119f69c99fc7a0d.webp","images/optimized/photo-2fdcbf626e4915c7.webp"],["images/optimized/photo-2b949c185c719959.webp","images/optimized/photo-1f0e6a91d212ae76.webp"],["images/optimized/photo-f782275170a4acf1.webp","images/optimized/photo-c7118aef33594d3a.webp"],["images/optimized/photo-d020a663ebac24e1.webp","images/optimized/photo-4c7245763ad79c8a.webp"],["images/optimized/photo-e6476e24ae3d58be.webp","images/optimized/photo-8334111314dae8a4.webp"],["images/optimized/photo-6b227abb4ac7ea91.webp","images/optimized/photo-44d50b8d83e764ce.webp"],["images/optimized/photo-0de1a7078c3c54c4.webp","images/optimized/photo-19c0f5129b862497.webp"],["images/optimized/photo-00ef44e2bd9ab86a.webp","images/optimized/photo-91f33c7a63c2bce3.webp"],["images/optimized/photo-cb9f6fe28f8b08f1.webp","images/optimized/photo-b61e23ad2cefed5e.webp"],["images/optimized/photo-d33de170838eceea.webp","images/optimized/photo-a55e1e0c364e7074.webp"],["images/optimized/photo-ed4cb71ac5d24ef3.webp","images/optimized/photo-3cacb3eec731d742.webp"],["images/optimized/photo-5e4662f4d6f497a1.webp","images/optimized/photo-bcc3a7e6d7908ecf.webp"],["images/optimized/photo-a72cc43b63a2ad94.webp","images/optimized/photo-2d47a268bd63d842.webp"],["images/optimized/photo-e2f69f68296ca2c0.webp","images/optimized/photo-9d0909a6ccc5e787.webp"],["images/optimized/photo-61f7859b05fcc6fa.webp","images/optimized/photo-b2922520033a3d4f.webp"],["images/optimized/photo-b5d9b47fbc80a034.webp","images/optimized/photo-4c34e2cfbd74bafa.webp"],["images/optimized/photo-5eb42ffa40eb4520.webp","images/optimized/photo-69db6784d3a6e34d.webp"],["images/optimized/photo-50083648f2a747c2.webp","images/optimized/photo-d70db09a819686e0.webp"],["images/optimized/photo-c74d1bf4f89bbffe.webp","images/optimized/photo-46a62ba911b93ec4.webp"]]
const thumbs = new Map(photoPairs.map(([small, large]) => [new URL(large, self.registration.scope).href, new URL(small, self.registration.scope).href]))
const photoCache = 'matknyt-optimized-v1'
const root = self.registration.scope
const publicFiles = new Set(ASSETS.map((s) => new URL(s, root).href))
self.addEventListener('install', (event) =>
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE)
      const core = ASSETS.filter((p) => !p.startsWith('images/optimized/'))
      await cache.addAll(
        core.map(
          (path) => new Request(new URL(path, root), { cache: 'no-cache', priority: 'low' })
        )
      )
      await self.skipWaiting()
    })()
  )
)
let warming
async function warmThumbnails(){
      // Cache lightweight offline previews after the shell is ready. Full-size
      // photos are only fetched on demand. Content hashes survive app updates.
      const cache = await caches.open(photoCache)
      const previews = [...new Set(thumbs.values())]
      for (const request of await cache.keys())
        if (!publicFiles.has(request.url)) await cache.delete(request)
      for (const url of previews) {
        if (await cache.match(url)) continue
        try {
          const response = await fetch(url, {priority:'low'})
          if (response.ok && !response.redirected) await cache.put(url,response)
        } catch { break }
      }

}
self.addEventListener('message', (event) => {
  if(event.data==='matknyt:previews'){
    warming ||= warmThumbnails().finally(()=>{warming=null})
    event.waitUntil(warming)
  }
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
      const photo = url.startsWith(new URL("images/optimized/",root).href)
      const cache = await caches.open(photo ? photoCache : CACHE)
      const hit = await cache.match(url)
      if (hit) return hit
      const response = await fetch(req).catch(async err => {
        const fallback = thumbs.has(url) && await cache.match(thumbs.get(url))
        if (fallback) return fallback
        throw err
      })
      if (response.ok && !response.redirected && response.url === url)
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
