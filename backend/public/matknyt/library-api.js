// The bundled set remains available offline. A successful fetch always wins.
const publishedDishes = {}
const catalogHost = window.capacitorExports?.Capacitor.isNativePlatform()
  ? 'https://planeat-1.onrender.com'
  : ''
async function loadCatalogue() {
  const key = 'matknyt.public.catalog.v1'
  let rows
  try {
    if (location.protocol === 'file:' || !navigator.onLine) throw Error()
    const path = '/api/catalog'
    const response = catalogHost
      ? await capacitorExports.CapacitorHttp.get({
          url: catalogHost + path,
          readTimeout: 20000,
        })
      : await fetch(path, {
          cache: 'no-cache',
          signal: AbortSignal.timeout(20000),
        })
    if (response.status !== 200) throw Error()
    const data = catalogHost ? response.data : await response.json()
    if (!Array.isArray(data?.recipes) || data.recipes.length < 35) throw Error()
    rows = data.recipes
    try {
      localStorage.setItem(key, JSON.stringify(rows))
    } catch {}
  } catch {
    try {
      rows = JSON.parse(localStorage.getItem(key))
    } catch {}
  }
  if (!Array.isArray(rows)) rows = offlineRecipes
  const food = new Set()
  for (const d of rows) {
    publishedDishes[d.id] = d
    if (d.id < base.length) {
      base[d.id] = [
        d.title,
        base[d.id][1],
        d.minutes,
        2,
        d.items.map((x) => x.name).join(', '),
      ]
      tags[d.id] = d.allergens
    } else dinnerCatalog[d.id] = d
    d.items.forEach((x) => food.add(x.name))
    d.meatballs?.sides.forEach((x) => food.add(x.name))
  }
  baseFoods.splice(
    0,
    baseFoods.length,
    ...new Set(['Nötkött', 'Fläskkött', 'Köttbullar', ...food])
  )
  baseFoods.sort((a, b) => a.localeCompare(b, 'sv'))
}
function recipePhoto(d) {
  if (!d?.photo) return ''
  const url = d.photo.startsWith('/')
    ? catalogHost + d.photo
    : 'images/' + d.photo
  return (
    '<img loading="lazy" src="' +
    escapeText(url) +
    '" alt="' +
    escapeText(d.title) +
    '">'
  )
}
