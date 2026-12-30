const foodKey = text => text.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,' ')
const foodIndex = new Map()
const foodRows = []
function useFoods(entries) {
  foodIndex.clear()
  foodRows.length=0
  const reserved = new Set(entries.flatMap(item=>[item.name,...item.aliases]).map(foodKey))
  const defaults = new Map(bundledFoods.map(item=>[item.id,item]))
  for (const item of entries) {
    if(item.id==='sv-214'&&item.name==='Oxbringa')item.name='Nötbringa'
    const original=defaults.get(item.id)
    const aliases=original?.name===item.name && ['sliced-cheese','chickpeas','beetroot'].includes(original.icon)
      ? original.aliases.filter(a=>!reserved.has(foodKey(a))) : []
    const keys = [item.name,...item.aliases,...aliases].map(foodKey)
    const synonyms = {Nötbringa:['Oxbringa','beef brisket'],Keso:['cottage cheese','cottage chees'],'Gröna ärtor':['green peas']}
    for (const word of synonyms[item.name] || []) {
      if (!reserved.has(foodKey(word))) keys.push(foodKey(word))
    }
    const translated=globalThis.matknytLocale?.exact(item.name)
    if(translated && globalThis.matknytLocale.en){
      for(const name of [translated,...({'Nötfärs':['beef mince','minced beef'],'Grytbitar av nöt':['beef chunks'],'Kycklinglårfilé':['chicken thigh fillets'],'Rödbetor':['beetroot'],'Koriander':['coriander']}[item.name]||[])]){
        const key=foodKey(name)
        if(!reserved.has(key)&&!foodIndex.has(key))keys.push(key)
      }
    }
    foodRows.push({...item,keys})
    for(const key of keys) foodIndex.set(key,item)
  }
}
function canonicalFood(text) {
  if(['notbringa','oxbringa','beef brisket'].includes(foodKey(text)))return 'Nötbringa'
  return foodIndex.get(foodKey(text))?.name || text.trim()
}
function foodMatch(text) {
  const key=foodKey(text)
  const exact=foodIndex.get(key)

  const starts=[], contains=[], near=[]
  for(const item of foodRows){
    if(exact?.name===item.name) starts.unshift(item)
    else if(item.keys.some(k=>k.startsWith(key))) starts.push(item)
    else if(item.keys.some(k=>k.includes(key))) contains.push(item)
    else if(key.length>=4 && item.keys.some(k=>oneEdit(key,k))) near.push(item)
  }
  return [...starts,...contains,...near]
}
function oneEdit(a,b){
  if(Math.abs(a.length-b.length)>1) return false
  let i=0
  while(i<a.length && a[i]===b[i]) i++
  if(a.length===b.length)
    return a.slice(i+1)===b.slice(i+1) ||
      (a[i]===b[i+1] && a[i+1]===b[i] && a.slice(i+2)===b.slice(i+2))
  return a.slice(i+Number(a.length>b.length))===b.slice(i+Number(b.length>a.length))
}
// The bundled set remains available offline. A successful fetch always wins.
const publishedDishes = {}
const catalogHost = window.capacitorExports?.Capacitor.isNativePlatform()
  ? 'https://planeat-1.onrender.com'
  : ''
async function loadCatalogue() {
  const key = 'matknyt.public.catalog.v1'
  let rows, foods
  const foodCache='matknyt.public.foods.v1'
  async function refresh() {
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
    const rows = data.recipes, foods = data.foods?.entries
    try {
      localStorage.setItem(key, JSON.stringify(rows))
      if(foods) localStorage.setItem(foodCache,JSON.stringify(foods))
    } catch {}
    return { rows, foods }
  }
  // Keep the active menu stable. A late response refreshes the next launch.
  try {
    const fresh = await Promise.race([
      refresh(), new Promise(resolve => setTimeout(resolve, 350))
    ])
    if (!fresh) throw Error()
    ;({ rows, foods } = fresh)
  } catch {
    try {
      rows = JSON.parse(localStorage.getItem(key))
      foods=JSON.parse(localStorage.getItem(foodCache))
      if (Array.isArray(rows) && !rows.some(d=>d.id===100179 && d.cuisine)) {
        const cache = new Map(rows.map(d=>[d.id,d]))
        for(const d of offlineRecipes){
          const old=cache.get(d.id)
          if(!old && d.id>=100110 && d.id<=100179) cache.set(d.id,d)
          if(!old || old.edited || old.title!==d.title) continue
          if(d.cuisine) old.cuisine=d.cuisine
          if(d.id===6 && (!old.photo || old.photo==='ingredients/burger.svg')) old.photo=d.photo
        }
        rows=[...cache.values()]
        if(Array.isArray(foods)) foods.push(...bundledFoods.filter(f=>!foods.some(x=>x.id===f.id || x.name===f.name)))
      }
      if(Array.isArray(rows) && rows.length){
        const soup=offlineRecipes.find(d=>d.id===100053)
        rows=rows.map(d=>d.id===100053 && !d.edited && d.items.some(i=>i.name==='Dill') ?
          {...d,items:soup.items,steps:soup.steps,prep:soup.prep,notes:soup.notes,tested:d.tested??soup.tested}:d)
        rows=rows.map(d=>{
          if(d.id===100180 && !d.edited && d.title==='Vegansk borsjtj med rödbetor och vita bönor')
            return {...d,...offlineRecipes.find(x=>x.id===100180),photo:d.photo}
          if(d.id===100053 && !d.edited && d.notes?.startsWith('Grundreceptet är provlagat hemma.'))
            return {...d,notes:soup.notes,tested:d.tested??true}
          return d
        })
        if(!rows.some(d=>d.id===100180))rows.push(offlineRecipes.find(d=>d.id===100180))
      }
      // Migrate old offline catalogs without dropping custom recipes or photos.
      if (Array.isArray(rows) && !rows.some(d=>d.vegan)) {
        const cache = new Map(rows.map(d=>[d.id,d]))
        for(const d of offlineRecipes.filter(d=>d.vegan)){
          const old=cache.get(d.id)
          if (!old || (!old.edited && old.title===d.title))
            cache.set(d.id,{...d,photo:old?.photo||d.photo})
        }
        rows=[...cache.values()]
      }
    } catch {}
  }
  if (!Array.isArray(rows) || !rows.length) rows = offlineRecipes
  else {
    // Older cached recipes can lack the default side required by this release.
    const defaults = new Map(offlineRecipes.map(d => [d.id,d]))
    rows = rows.map(d => {
      const rule = sideDB.recipes[d.id]
      return rule?.alternatives && !d.edited && !d.items.some(i=>i.name === rule.side)
        ? { ...defaults.get(d.id), photo: d.photo } : d
    })
  }
  useFoods(Array.isArray(foods) && foods.length ? foods : bundledFoods)
  const food = new Set(foodRows.map(x=>x.name))
  for (const d of rows) {
    if(d.id===100181&&!d.edited)for(const item of d.items)if(item.name==='Oxbringa')item.name='Nötbringa'
    if(d.notes)d.notes=d.notes.replace(/(?:Inte provlagat|Ej provlagat av Matknyt)\.?\s*/gi,'')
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
  for(const name of food){
    if(!foodIndex.has(foodKey(name))){
      const unit=rows.flatMap(d=>d.items).find(x=>x.name===name)?.unit || 'g'
      const item={name,unit,aliases:[],keys:[foodKey(name)]}
      foodRows.push(item)
      foodIndex.set(foodKey(name),item)
    }
  }
  foodRows.sort((a,b)=>a.name.localeCompare(b.name,'sv'))
  baseFoods.splice(
    0,
    baseFoods.length,
    ...new Set(['Nötkött', 'Fläskkött', 'Köttbullar', ...food])
  )
  baseFoods.sort((a, b) => a.localeCompare(b, 'sv'))
}
function recipePhoto(d, small = false) {
  if (!d?.photo) return ''
  const optimized = recipeImages[d.photo]
  const url = optimized ? optimized[small ? 0 : 1] : d.photo.startsWith('/')
    ? catalogHost + d.photo
    : 'images/' + d.photo
  return (
    '<img decoding="async" ' + (small ? 'loading="lazy"' : 'fetchpriority="high"') + ' src="' +
    escapeText(url) +
    '" alt="' +
    escapeText(d.title) +
    '">'
  )
}
