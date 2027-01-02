const appBuild = '1f814fca9e234871'
const appVersion = '1.14.3'
const lang = globalThis.matknytLocale || {en:false,control:'',locale:'sv-SE',exact:s=>s,translate:s=>s}
const base = [
  [
    'Kycklingtacos',
    'chicken_tacos',
    10,
    2,
    'Kyckling, Tortillabröd, Sallad, Salsa',
  ],
  ['Pasta med köttbullar', 'meatball_pasta', 15, 2, 'Nötfärs, Pasta, Tomatsås'],
  ['Kyckling med ris', 'Chicken_Rice_Bowl', 15, 1, 'Kyckling, Ris, Morötter'],
  ['Tomatpasta', 'tomato_pasta', 15, 1, 'Pasta, Tomatsås, Basilika'],
  ['Grönsakssoppa', 'vegetable_soup', 25, 2, 'Morötter, Potatis, Lök'],
  ['Kycklingpasta', 'chicken_pasta', 15, 2, 'Kyckling, Pasta, Grädde'],

  ['Hamburgare', 'burger', 10, 2, 'Nötfärs, Hamburgerbröd, Sallad, Tomat'],
  [
    'Tacos med nötfärs',
    'tacos',
    10,
    2,
    'Nötfärs, Tortillabröd, Sallad, Salsa, Tacokrydda',
  ],
  [
    'Pasta med fläskkött',
    'spaghetti_bolognese',
    15,
    2,
    'Fläskfärs, Pasta, Tomatsås',
  ],
  ['Stekt ris med grönsaker', 'fried_rice', 25, 2, 'Ris, Morötter, Lök'],
  ['Kycklingsoppa', 'chicken_soup', 25, 2, 'Kyckling, Potatis, Morötter, Lök'],
]
const days = [
    'Måndag',
    'Tisdag',
    'Onsdag',
    'Torsdag',
    'Fredag',
    'Lördag',
    'Söndag',
  ],
  sources = ['Mina egna recept', 'Sparade från nätet', 'Förslag från Matknyt']
const paths = [
  'M3 10L12 3 21 10V21H15V14H9V21H3Z',
  'M3 5H21V21H3ZM7 3V7M17 3V7M3 10H21M8 15H11',
  'M12 6Q7 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q17 3 12 6V21',
  'M5 3H19V21H5ZM5 11H19M9 7V8M9 14V16',
  'M2 4H5L8 16H19L22 7H6M9 20H10M18 20H19',
]
const main = document.querySelector('main')
const allergens = [
  'Vete',
  'Mjölk',
  'Ägg',
  'Soja',
  'Jordnötter',
  'Nötter',
  'Fisk',
  'Skaldjur',
  'Sesam',
  'Senap',
  'Gluten', 'Selleri', 'Blötdjur', 'Lupin', 'Sulfiter',
]
// Preserve existing preference keys and chip indices across upgrades.
const allergyLabels = {
  Vete:'Wheat', Mjölk:'Milk', Ägg:'Egg', Soja:'Soy', Jordnötter:'Peanuts',
  Nötter:'Tree nuts', Fisk:'Fish', Skaldjur:'Shellfish', Sesam:'Sesame',
  Senap:'Mustard', Gluten:'Gluten', Selleri:'Celery', Blötdjur:'Molluscs',
  Lupin:'Lupin', Sulfiter:'Sulphites',
}
const allergyLabel = x => lang.en ? allergyLabels[x] || x : x
// Include plausible product-dependent risks. An exclusion is not a claim
// that every brand contains the ingredient. Never erase declared tags.
const allergyRules = [
  ['Vete',/vete|bröd|baguette|bulgur|couscous|filodeg|fusilli|gnocchi|gyozaplatt|lasagneplatt|makaron|pajdeg|panko|pizzadeg|spaghetti|tagliatelle|chapati|dumplingsark|ramennud|äggnud|tortillabröd|soja|kecap|gochujang|doubanjiang|misopasta|färska köttbullar|\bpasta\b|\bpastan\b/],
  ['Gluten',/havre|råg|kornmjöl|kornmalt|dinkel/],
  ['Mjölk',/mjölk|grädde|gräddfil|smör|yoghurt|kvarg|keso|cottage cheese|crème fra[iî]che|mozzarella|parmesan|pecorino|halloumi|cheddar|fetaost|salladsost|färskost|texmexost|ädelost|\bost(en)?\b|färska köttbullar|pajdeg|gnocchi/],
  ['Ägg',/(^|[^a-zåäö])ägg|majonnäs|gnocchi|gyozaplatt|färska köttbullar|pajdeg|tagliatelle|fusilli|spaghetti|lasagneplatt|makaron|\bpasta\b|\bpastan\b|hamburgerbröd/],
  ['Soja',/soja|tofu|miso|kecap|gochujang|doubanjiang|kimchi/],
  ['Jordnötter',/jordnöt/],
  ['Nötter',/valnöt|hasselnöt|cashew|mandel|pistasch|pistage|pekannöt|paranöt|macadamia/],
  ['Fisk',/\bfisk|tonfisk|lax|torsk|kolja|\bsej|kimchi|röd currypasta/],
  ['Skaldjur',/räk(or|a|stjärt|pasta|buljong|skal)|kräftor|krabba|hummer|kimchi|röd currypasta/],
  ['Blötdjur',/muss(?:el|l)|bläckfisk|ostron/],
  ['Senap',/senap|majonnäs|barbecuesås|curry|tacokrydda/],
  ['Sesam',/sesam|tahini|hamburgerbröd|pitabröd|falafel/],
  ['Selleri',/selleri|buljong|tacokrydda/],
  ['Sulfiter',/rödvin|vitt vin|vinäger|torkade aprikoser|katrinplommon/],
  ['Lupin',/lupin/],
]
function ingredientRisks(items, declared = [], steps = []) {
  const risks = new Set(declared)
  for(const entry of [...items.map(x=>x.name), ...steps]){
    const text=entry.toLowerCase()
      .replace(/äggfria|utan fiskbuljong|ají amarillo-pasta/g,'')
      .replace(/kokosmjölk|havregrädde|jordnötssmör/g,
      s=>s.startsWith('kokos')?'kokos':s.startsWith('havre')?'havre':'jordnöt')
    for(const [a,pattern] of allergyRules){
      if(a==='Ägg' && /^vegansk(a)? (pasta|makaroner)$/.test(text))continue
      if(pattern.test(text))risks.add(a)
    }
  }
  if(risks.has('Vete'))risks.add('Gluten')
  if(risks.has('Blötdjur'))risks.add('Skaldjur')
  return risks
}
const recipeRisks = new WeakMap()
function allergyConflict(d, choices) {
  if(!choices?.length)return false
  if(!d?.items?.length || !Array.isArray(d.allergens) || !d.steps?.length)return true
  if(!recipeRisks.has(d))recipeRisks.set(d,ingredientRisks(d.items,d.allergens,d.steps))
  return choices.some(a=>!Object.hasOwn(allergyLabels,a)||recipeRisks.get(d).has(a))
}
function sideAllowed(option, choices){
  if(!choices?.length)return true
  const spec=sideSpec(option.use)
  if(!spec || !option.pantry)return false
  const risks=ingredientRisks(spec.parts||[{name:option.use}],spec.allergens,[spec.step,option.step].filter(Boolean))
  return !choices.some(a=>risks.has(a))
}
// A leftover's name cannot establish what went into the original dish.
function portionHistory(x) {
  const h=x.history
  if(!x.left || x.unit!=='portion' || h?.version!==1 || h.followed!==true ||
    !Number.isSafeInteger(h.recipe) || h.title!==x.name ||
    !Array.isArray(h.ingredients) || !h.ingredients.length ||
    !h.ingredients.every(n=>typeof n==='string' && n.trim()) ||
    !Array.isArray(h.allergens) || !h.allergens.every(a=>allergens.includes(a)))return null
  return h
}
function usableLot(x,choices){
  if(!choices?.length || !x.left)return true
  const h=portionHistory(x)
  if(!h)return false
  const risks=ingredientRisks(h.ingredients.map(name=>({name})),h.allergens)
  return choices.every(a=>allergens.includes(a)&&!risks.has(a))
}
function retainHistory(old,name,q,unit,left){
  if(!old?.left || !left)return {}
  return {from:old.from,...(old.history && old.name===name && unit===old.unit && q<=old.q
    ? {history:old.history}:{})}
}

const tags = [
  ['Vete'],
  ['Vete', 'Mjölk', 'Ägg'],
  [],
  ['Vete'],
  [],
  ['Vete', 'Mjölk'],
  ['Vete', 'Sesam', 'Mjölk', 'Ägg'],
  ['Vete'],
  ['Vete'],
  [],
  [],
]
const baseFoods = [
  'Nötkött',
  'Fläskkött',
  'Köttbullar',
  ...new Set([
    ...base.flatMap((r) => r[4].split(', ')),
    ...Object.values(dinnerCatalog).flatMap((d) => d.items.map((x) => x.name)),
  ]),
].sort()

// Sample amounts per serving. Rice and pasta are measured dry.
const amounts = [
  [125, 2, 40, 40],
  [125, 90, 100],
  [125, 75, 60],
  [90, 100, 5],
  [80, 150, 30],
  [125, 90, 75],
  [125, 1, 30, 50],
  [125, 2, 40, 40, 5],
  [125, 90, 100],
  [75, 80, 30],
  [125, 100, 60, 30],
]
const unitFor = (x) =>
  ['Hamburgerbröd', 'Tortillabröd'].includes(x)
    ? 'st'
    : x === 'Grädde'
      ? 'ml'
      : 'g'
const factors = {
  g: 1,
  kg: 1000,
  ml: 1,
  dl: 100,
  l: 1000,
  st: 1,
  portion: 1,
}
const fmt = (n, u) =>
  n.toLocaleString(lang.locale, { maximumFractionDigits: 3, useGrouping: !lang.en }) +
  ' ' +
  (u === 'portion' && n !== 1 ? 'portioner' : u)
const escapeText = (x) =>
  x.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;')
const baseNeeds = (k) =>
  base[k][4]
    .split(', ')
    .map((name, j) => ({ name, q: amounts[k][j], unit: unitFor(name) }))

const baseUnit = (u) => ({ kg: 'g', dl: 'ml', l: 'ml' })[u] || u
const byDate = (a, b) => (a || '9999-12-31').localeCompare(b || '9999-12-31')
const sideNames = Object.keys(sideDB.ingredients)
const sideSpec = name => sideDB.ingredients[name] || sideDB.pantry[name]
for (const rule of Object.values(sideDB.recipes)) {
  if (!rule.alternatives) continue
  rule.options = rule.alternatives.map(use => ({
    use, pantry: !!sideDB.pantry[use],
    title: rule.baseTitle + ' med ' + sideSpec(use).label,
    step: sideSpec(use).step,
  }))
}
// Additional choices are opt-in. The automatic picker still requires stock.
function registerSideChoices(){
  Object.assign(sideDB.pantry,{
    Bulgur:{grams:70,label:'bulgur',allergens:['Vete'],step:'Koka bulgur enligt förpackningen.'},
    'Rostade grönsaker':{label:'rostade grönsaker',parts:[
      {name:'Morötter',unit:'g',q:100},{name:'Paprika',unit:'g',q:100},{name:'Rapsolja',unit:'ml',q:5}],
      step:'Skär morötter och paprika i bitar. Blanda med rapsolja och rosta i 200 °C i 25 minuter.'}
  })
  sideDB.recipes[100040]={side:'Ris',baseTitle:'Lax med rostad paprikasås',options:[],salmon:true}
  sideDB.recipes[100041]={side:'Potatis',baseTitle:'Citronlax med ärtpuré',options:[],salmon:true}
  sideDB.recipes[100027]={side:'Potatis',baseTitle:'Köttbullar med gräddsås',options:[],mash:true}
  for(const [id,rule] of Object.entries(sideDB.recipes)){
    const title=rule.baseTitle || ({2:'Kyckling',100019:'Ugnslax'})[id]
    if(!title)continue
    for(const use of ['Ris','Potatis','Bulgur','Rostade grönsaker','Kokt ris','Kokt potatis']){
      if(use===rule.side || rule.options.some(o=>o.use===use))continue
      const spec=sideSpec(use)
      if(!spec?.step)continue
      rule.options.push({manual:true,use,pantry:!!sideDB.pantry[use],title:title+' med '+spec.label,step:spec.step})
    }
  }
}
function swapIngredients(items,side){
  if(!side)return items
  return items.flatMap(x=>{
    if(x.name===side.original)return (sideSpec(side.use).parts||[{name:side.use,unit:'g',q:side.q}]).map(p=>({...p,side}))
    if(side.mash && !x.batch && ['Mjölk','Smör'].includes(x.name)){
      const q=x.q-(x.name==='Mjölk'?25:3.75)
      return q>0?[{...x,q}]:[]
    }
    return [x]
  })
}
function cookedSide(name) {
  const key = name.trim().toLowerCase()
  return sideNames.find(
    (n) =>
      n.toLowerCase() === key || sideDB.ingredients[n].aliases.includes(key)
  )
}
// Test each side on the remaining lots without reserving any during scoring.
function chooseSide(rule, inventory, date, people) {
  if (!rule || people <= 0 || date < today()) return null
  // Purchases cover existing shopping needs. Reconsider them for swaps next week.
  const planWeek = shift(date, -((new Date(date).getUTCDay()+6)%7))
  function enough(name, pantry) {
    const lots = (inventory.get(name.toLowerCase() + '|g') || []).filter(l =>
      (!l.purchaseWeek || l.purchaseWeek < planWeek) && !!l.left !== pantry && l.q > 0 && (!l.from || l.from <= date) && (!l.date || l.date >= date))
    return lots.reduce((sum,l) => sum + l.q, 0) >= sideSpec(name).grams * people ? lots[0] : null
  }
  const standard = rule.alternatives && enough(rule.side, true)
  let best = null
  for (const option of rule.options) {
    if(option.manual && !rule.forced)continue
    const lot = enough(option.use, !!option.pantry)
    if (!lot || (option.pantry && standard && byDate(standard.date, lot.date) <= 0)) continue
    if (!best || (best.pantry && !option.pantry) ||
        (!!best.pantry === !!option.pantry && byDate(lot.date,best.date) < 0))
      best = { ...option, q: sideSpec(option.use).grams, date: lot.date, original: rule.side }
  }
  return best
}
// Planning estimates for medium raw vegetables. Never guess a weight for
// prepared leftovers or convert volume to mass using a generic factor.
const produceWeights = new Map([['Morötter',80],['Lök',100],['Gul lök',100],['Rödlök',100],['Tomat',100],['Potatis',100]])
function pieceWeight(item) {
  return item.unit === 'st' && !item.left && produceWeights.get(canonicalFood(item.name))
}
function stockFactor(item) {
  return pieceWeight(item) || factors[item.unit]
}
function ingredientWeight(item) {
  const grams = pieceWeight(item)
  return grams ? {...item, q:item.q*grams, unit:'g', gramsEach:grams} : item
}
// Combine after allocation so each lot is reserved once, on its actual use date.
function recipeRows(items) {
  const rows = new Map()
  for (const x of items) {
    if (!(x.total > 0) || (x.batch?.done && x.batch.i >= 3)) continue
    const key = JSON.stringify([canonicalFood(x.name).toLowerCase(), x.unit,
      !!x.optional, !!x.batch?.done, !!x.adapted])
    const row = rows.get(key)
    if (!row) {
      rows.set(key, {...x})
      continue
    }
    row.total += x.total
    row.have += x.have
    if (row.gramsEach !== x.gramsEach) delete row.gramsEach
    if (row.measure !== x.measure) delete row.measure
    if (row.replacement !== x.replacement) delete row.replacement
  }
  return [...rows.values()]
}
function recipeAmount(name, total, unit) {
  if (unit === 'ml') {
    if (isWater(name)) return total >= 1000 ? fmt(total/1000,'liter') : total >= 100 ? fmt(total/100,'dl') : fmt(total,'ml')
    if (/olja$/i.test(name) && total <= 90) return fmt(total/15,'msk')
  }
  return fmt(total, unit)
}
// Match explicit ingredient measures only. Do not multiply cooking times,
// temperatures, dimensions, per-serving instructions or reference weights.
function scaleRecipeText(text, ratio) {
  const number = value => {
    const match = value.match(/^(\d+)?\s*([½¼¾])$/)
    if (match) return Number(match[1]||0) + ({'½':.5,'¼':.25,'¾':.75})[match[2]]
    if (value.includes('/')) {
      const [a,b] = value.split('/').map(Number)
      return b ? a/b : NaN
    }
    return Number(value.replace(',','.'))
  }
  const scaled = value => (number(value)*ratio).toLocaleString('sv-SE',{maximumFractionDigits:3})
  const measure = /(?<![\p{L}\d/.,])(\d+\/\d+|(?:\d+\s*)?[½¼¾]|\d+(?:[.,]\d+)?)(?:\s*([–-])\s*(\d+\/\d+|(?:\d+\s*)?[½¼¾]|\d+(?:[.,]\d+)?))?\s*(kg|hg|g|gram|ml|cl|dl|liter|l|krm|tsk|msk|tesked(?:ar)?|matsked(?:ar)?|st|stycken|ägg|stora bullar|bullar|frikadeller|köttbullar|biffar|burkar|blad|ugnsfärdiga plattor|pressade vitlöksklyftor)(?!\p{L})/giu
  return text.replace(measure,(whole,lo,dash,hi,unit,at,source)=>{
    const after=source.slice(at+whole.length)
    if (ratio===1 || !Number.isFinite(number(lo)) || (hi && !Number.isFinite(number(hi))) ||
        /^\s*(?:per |för varje |i taget|åt gången|tar cirka|motsvarar)/i.test(after) ||
        /(?:motsvarar cirka|kyckling på|per)\s*$/i.test(source.slice(0,at))) return whole
    return scaled(lo)+(dash?dash+scaled(hi):'')+' '+unit
  })
}
function deductUsed(stock, used) {
  const sums = new Map()
  for (const {stockId, amount} of used)
    sums.set(stockId, (sums.get(stockId) || 0) + amount)
  return stock.map(x => deductLot(x, sums.get(x.id))).filter(x => x.q > 1e-8)
}
function deductLot(item, amount) {
  if (!amount) return item
  const factor=stockFactor(item)
  const q=item.q - amount/factor
  if (pieceWeight(item) && !Number.isInteger(q))
    return {...item, q:Math.round(q*factor*1000)/1000, unit:'g'}
  if(item.prepLot)return {...item,q,prepLot:{...item.prepLot,raw:item.prepLot.raw*q/item.q}}
  return {...item,q}
}
const commonSeasonings = ['Salt', 'Svartpeppar', 'Peppar']
const isStaple = name => commonSeasonings.some(x=>foodKey(x)===foodKey(name))
const isWater = name => foodKey(name)==='vatten'
function supplies(stock) {
  const inventory = new Map()
  for (const item of stock) {
    if (item.prepLot || isWater(item.name)) continue
    const name = (
      (item.left && cookedSide(item.name)) ||
      canonicalFood(item.name)
    ).toLowerCase()
    if (
      item.left &&
      item.unit !== 'portion' &&
      ['ris', 'pasta', 'nötfärs', 'fläskfärs'].includes(name)
    )
      continue
    const key = name + '|' + (pieceWeight(item) ? 'g' : baseUnit(item.unit))
    const lots = inventory.get(key) || []
    lots.push({
      stockId: item.id,
      recipe: portionHistory(item)?.recipe,
      servedWith: portionHistory(item)?.side,
      purchaseWeek: item.purchaseWeek,
      from: item.from,
      date: item.expiry || '',
      left: item.left,
      q: item.q * stockFactor(item),
    })
    inventory.set(key, lots)
  }
  for (const lots of inventory.values())
    lots.sort(
      (a, b) => byDate(a.date, b.date) || Number(b.left) - Number(a.left)
    )
  return inventory
}
// One-way, single-hop matches. Never equate specific cuts, ground meat,
// processed products or cooked leftovers with a generic raw ingredient.
const whiteFish = ['Torsk','Torskfilé','Torskrygg','Sej','Kolja']
const compatibleFoods = new Map([
  ['kyckling',['Kycklingfilé','Kycklingbröst','Kycklinglårfilé']],
  ['nötkött',['Ryggbiff','Lövbiff','Oxfilé']],
  ['fläskkött',['Fläskfilé','Fläskytterfilé']],
  ['fisk',whiteFish], ['vit fisk',whiteFish],
  ['torsk',['Torskfilé','Torskrygg']], ['lax',['Laxfilé']],
  ['lök',['Gul lök','Rödlök']],
  ['tomat',['Körsbärstomater']],
  ['paprika',['Röd paprika','Gul paprika','Grön paprika']],
  ['sallad',['Isbergssallad','Romansallad','Machesallad']],
  ['svamp',['Champinjoner']], ['sparris',['Grön sparris']],
  ['potatis',['Färskpotatis']],
  ['ris',['Basmatiris','Jasminris']],
  ['pasta',['Penne','Makaroner','Spaghetti','Fusilli']],
  ['olja',['Rapsolja','Solrosolja']],
])
function allocate(
  k,
  people,
  inventory,
  recipes,
  needs,
  date,
  trackAll = false
) {
  const used = []
  let score = 0,
    earliest = '',
    urgency = 0
  function take(name, unit, wanted, cookedOnly = false, useDate = date, pantryOnly = false, servedWith) {
    const food = canonicalFood(name).toLowerCase()
    const id = food + '|' + unit
    let amount = 0,
      ready = 0
    // Copy only the affected lots so trial scores never mutate actual stock.
    const candidates = []
    function include(key, alternative) {
      const lots = inventory.get(key)
      if (!lots?.length) return
      const copy = lots.slice()
      inventory.set(key, copy)
      lots.forEach((lot,index) => {
        if (!alternative || !lot.left) candidates.push({lot,copy,index,alternative})
      })
    }
    include(id)
    const options = compatibleFoods.get(food)
    if (options && !cookedOnly && (unit==='g' || (unit==='ml' && ['olja','ris'].includes(food)) ||
        (unit==='st' && ['paprika','sparris'].includes(food)))) {
      const seen = new Set([id])
      for (const alternative of options) {
        const key = canonicalFood(alternative).toLowerCase() + '|' + unit
        if (seen.has(key) || !inventory.has(key) || needs.excludesAlternative?.(alternative, name)) continue
        seen.add(key)
        include(key,alternative)
      }
      candidates.sort((a,b) => byDate(a.lot.date,b.lot.date) || Number(b.lot.left)-Number(a.lot.left))
    }
    for (const {lot,copy,index,alternative} of candidates) {
      if (
        (unit==='portion' && ((lot.recipe!=null && lot.recipe!==k) || lot.servedWith!==servedWith)) ||
        (cookedOnly && !lot.left) || (pantryOnly && lot.left) ||
        amount >= wanted ||
        !lot.q ||
        (lot.from && lot.from > useDate) ||
        (lot.date && (lot.date < useDate || useDate < today()))
      )
        continue
      const qty = Math.min(lot.q, wanted - amount)
      amount += qty
      if (lot.left) {
        ready += qty
        score += qty / wanted
      }
      if (lot.date) {
        if (!earliest || lot.date < earliest) {
          earliest = lot.date
          urgency = 0
        }
        if (lot.date === earliest) urgency += qty / wanted
      }
      if (trackAll || lot.left || lot.date)
        used.push({
          stockId: lot.stockId,
          name: alternative || name,
          unit,
          amount: qty,
          date: lot.date,
          left: lot.left,
        })
      copy[index] = { ...lot, q: lot.q - qty }
    }
    return { amount, ready }
  }
  let ingredients = needs(k, date).map(ingredientWeight)
  // Reuse the same reservations for shopping, expiry notices and Lagat.
  const batch=ingredients[0]?.batch
  if(batch?.packages && people>0){
    let portionsLeft=people
    for(const pack of batch.packages){
      const available=batch.covered*pack.prepLot.raw/batch.reservedRaw
      const portion=Math.min(portionsLeft,available)
      if(portion>0)used.push({stockId:pack.id,name:pack.name,amount:pack.q*stockFactor(pack)*portion/available,
        unit:baseUnit(pack.unit),date:pack.expiry,left:true,prepared:true})
      portionsLeft-=portion
    }
  }
  const rule = needs.sideRule?.(k, date)
  let portions = ingredients[0]?.batch || rule?.forced ? 0 : take(recipes[k][0], 'portion', people).amount
  let side=null
  if(rule && ingredients.some(x=>x.name===rule.side)){
    // Only serve an adapted dish as a whole when its original side matches.
    if(!rule.forced && !portions && !ingredients[0]?.batch && people>0){
      for(const option of rule.options){
        const lots=inventory.get(canonicalFood(option.title).toLowerCase()+'|portion') || []
        const total=lots.filter(l=>l.recipe===k && l.servedWith===option.use &&
          (!l.from || l.from<=date) && (!l.date || l.date>=date) && date>=today())
          .reduce((n,l)=>n+l.q,0)
        if(total<people)continue
        portions=take(option.title,'portion',people,true,date,false,option.use).amount
        side={...option,original:rule.side,q:sideSpec(option.use).grams}
        break
      }
    }
    if(rule.forced?.pantry)side={...rule.forced,original:rule.side,q:sideSpec(rule.forced.use).grams}
    else side ??= chooseSide(rule,inventory,date,people-portions)
    if(side && rule.mash)side.mash=true
    if(side && rule.forced && !side.minutes){
      const base=ingredients[0]?.batch?.done && rule.preparedMinutes || Number(recipes[k][2])
      const time=use=>({'Rostade grönsaker':30,Potatis:20,Pasta:12,Bulgur:15,'Kokt ris':5,'Kokt potatis':5}[use]||20)
      const mainFloor=rule.mash ? (ingredients[0]?.batch?.done?10:25) : Math.max(10,base-5)
      side.minutes=Math.max(time(side.use),mainFloor,base-time(rule.side)+time(side.use))
    }
  }
  if(portions)score+=10
  if (side) {
    ingredients = swapIngredients(ingredients,side)
    if (!side.pantry) score += 3
  }
  const items = ingredients
    .filter((x) => !x.optional)
    .map((x) => {
      if (x.reuse && people > portions) {
        const { name, grams } = x.reuse
        const total = grams * (people - portions)
        const lots = inventory.get(name.toLowerCase() + '|g') || []
        const available = lots.reduce(
          (sum, l) =>
            sum +
            (l.left &&
            (!l.from || l.from <= date) &&
            (!l.date || (l.date >= date && date >= today()))
              ? l.q
              : 0),
          0
        )
        if (available >= total) {
          take(name, 'g', total, true)
          score += 3
          return {
            name,
            total,
            unit: 'g',
            have: total,
            remaining: 0,
            adapted: true,
          }
        }
      }
      let total =
        x.batch && people === x.batch.n && !x.gramsEach
          ? x.batch.raw
          : x.q * (people - portions)
      if (x.batch?.done) {
        // Only the portions actually prepared are already paid for and deducted.
        const extra = people - (x.batch.covered ?? x.batch.n)
        if (extra <= 1e-8) return { ...x, total, have: total, remaining: 0 }
        total = x.q * extra
        x = {...x, batch: undefined}
      }
      const { amount, ready } = take(
        x.name,
        x.unit,
        total,
        !!x.side && !x.side.pantry,
        x.batch && x.batch.prep >= today() ? x.batch.prep : date, !!x.side?.pantry
      )
      return { ...x, total, have: amount, remaining: total - ready }
    })
  return {
    used,
    side,
    items,
    portions,
    score,
    coverage: items.reduce(
      (sum, item) => sum + (item.total ? item.have / item.total : 0),
      0
    ),
    earliest: earliest || '9999-12-31',
    urgency,
  }
}
function missingAmount(total, have, unit) {
  const missing = Math.round((total - have) * 1000) / 1000
  return unit === 'st' ? Math.ceil(missing) : missing
}
function shopping(
  plan,
  people,
  stock,
  batches,
  recipes,
  needs,
  week,
  usage = [],
  cooked = {},
  sidePlans = [],
  basics = []
) {
  const inventory = supplies(stock),
    required = new Map()
  plan.forEach((k, j) => {
    if (k == null || shift(week, j) < today() || cooked[shift(week, j)]) {
      batches.push(0)
      usage.push([])
      return
    }
    const { items, used, side } = allocate(
      k,
      Array.isArray(people) ? people[j] : people,
      inventory,
      recipes,
      needs,
      shift(week, j)
    )
    sidePlans[j] = side
    batches.push(items[0].remaining)
    usage.push(used)
    for (const x of items) {
      if (x.batch?.done) continue
      const name=canonicalFood(x.name)
      const id = name + '|' + x.unit
      const row = required.get(id) || {
        name,
        unit: x.unit,
        total: 0,
        have: 0,
      }
      row.total += x.total
      row.have += x.have
      required.set(id, row)
    }
  })
  return [...required.values()]
    .map((row) => {
      return { ...row, q: missingAmount(row.total, row.have, row.unit) }
    })
    .filter(x=>{
      if(x.q<=0 || isWater(x.name)) return false
      if(!isStaple(x.name)) return true
      basics.push(x)
      return false
    })
}
function expiryBadge(date) {
  if (!date) return ''
  const daysLeft = (Date.parse(date) - Date.parse(today())) / 86400000
  const tone =
    daysLeft < 0
      ? 'past'
      : daysLeft === 0
        ? 'due'
        : daysLeft <= 3
          ? 'soon'
          : 'later'
  const relative =
    daysLeft === 1
      ? (lang.en?'Tomorrow · ':'Imorgon · ')
      : daysLeft > 1 && daysLeft <= 3
        ? (lang.en?'In '+daysLeft+' days · ':'Om ' + daysLeft + ' dagar · ')
        : ''
  return (
    '<br><span class="expiry ' +
    tone +
    '" translate="no">' +
    relative +
    expiryLabel(date) +
    '</span>'
  )
}
function expiryLabel(date) {
  if (!date) return ''
  const prefix =
    date < today() ? (lang.en?'Date passed · ':'Datum passerat · ') : date === today() ? (lang.en?'Today · ':'Idag · ') : ''
  return (
    prefix +
    new Date(date).toLocaleDateString(lang.locale, {
      day: 'numeric',
      month: 'short',
      timeZone: 'UTC',
    })
  )
}
const dateKey = (d) => d.toISOString().slice(0, 10)
const shift = (key, n) => dateKey(new Date(Date.parse(key) + n * 86400000))
function today() {
  const d = new Date()
  return dateKey(new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())))
}
const weekday = () => (new Date(today()).getUTCDay() + 6) % 7
const monday = () => shift(today(), -weekday())
function homeDate(offset = 0) {
  const key = shift(today(), offset)
  const label = new Date(key).toLocaleDateString(lang.locale, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    timeZone: 'UTC',
  })
  return (
    '<time datetime="' +
    key +
    '">' +
    label[0].toUpperCase() +
    label.slice(1) +
    '</time>'
  )
}
function weekTitle(key) {
  const thursday = new Date(shift(key, 3))
  const jan = Date.UTC(thursday.getUTCFullYear(), 0, 1)
  const number = Math.floor((thursday - jan) / 604800000) + 1
  const fmt = (k) =>
    new Date(k).toLocaleDateString(lang.locale, {
      day: 'numeric',
      month: 'short',
      timeZone: 'UTC',
    })
  return (
    'Vecka ' +
    number +
    ' · ' +
    fmt(key) + (key.slice(0,4)!==shift(key,6).slice(0,4)?' '+key.slice(0,4):'') +
    ' – ' +
    fmt(shift(key, 6)) +
    ' ' +
    shift(key,6).slice(0,4)
  )
}
// Compare dish structure independently of the recipe ID, language or serving size.
function mealProfile(title,items,steps,group){
  const words=foodKey(title), keys=items.map(x=>foodKey(canonicalFood(x.name)))
  const all=words+' '+keys.join(' ')
  const match=(s,patterns)=>patterns.findIndex(p=>p.test(s))
  const type=match(words,[/pasta|spag[h]?etti|tagliatelle|penne|fusilli|makaron|rigatoni|linguine/,/soppa|soup/,/wrap|tacos|taco med|burrito/,/paj| pie/,/lasagne/,/burgare|burger/,/curry/,/gryta|gulash|stew/,/grat[aä]ng/,/sallad|salad/,/pizza/,/kottbull|meatball/,/stroganoff/])
  const protein=match(all,[/kottbull|frikadell|meatball/,/notfars|blandfars|kottfars|ground beef|beef mince/,/kyckling|chicken/,/lax|salmon/,/flask|pork/,/torsk|cod/,/tofu/,/linser|lentil/,/kikart|chickpea/,/halloumi/,/biff|hogrev|grytbitar/])
  const flavor=match(all,[/curry|currypasta/,/taco|texmex/,/pesto/,/champinjon|svamp|mushroom/,/tomat|bologn|kottfarssas|marinara/,/dill|citron|lemon/,/graddsas|cream/,/ingefara|sojasas/])
  const method=match(foodKey(steps.join(' ')),[/gradda|ugnen|ugn |oven|bake/,/sjud|puttra|simmer/,/woka|stir.fry/,/stek|bryn|fry/,/koka|boil/])
  const staples=/^(salt|smor|vatten|olja|svartpeppar|rapsolja|olivolja|peppar)$/
  const main=new Set(keys.filter(x=>!staples.test(x)).slice(0,7).map(x=>/^(pasta|spaghetti|tagliatelle|penne|fusilli)$/.test(x)?'pasta':/tomat/.test(x)?'tomat':/^(gul )?lok$/.test(x)?'lok':x))
  return {words,main,protein:protein<0?group:protein,type,flavor,method}
}
function nearMeals(a,b){
  if(a.words===b.words)return true
  const overlap=[...a.main].filter(x=>b.main.has(x)).length
  const share=overlap/Math.max(1,Math.min(a.main.size,b.main.size))
  const type=a.type>=0&&a.type===b.type, protein=a.protein===b.protein
  const taste=a.flavor>=0&&a.flavor===b.flavor, method=a.method>=0&&a.method===b.method
  if(!protein || (a.flavor>=0 && b.flavor>=0 && !taste))return false
  if(a.type>=0&&b.type>=0&&!type)return false
  return (type && taste && (overlap>=2 || method)) ||
    (overlap>=3 && share>=.75 && (type||method||taste)) || (type && method && share>=.65)
}

function mountApp(user, sync, resume) {
  main.replaceChildren()
  const el = document.createElement('section')
  el.classList.toggle('chosen', true)
  main.append(el)
  let plan = [2, 3, 0, 1, 5, 4, 2],
    checked = [true, true, true],
    bought = new Set(),
    people = 4,
    page = 'home'

  const key = user?.storageKey || 'matknyt.local.v1'
  const shared = !!user?.family.active
  let prefs = null,
    mode = 'smart',
    temporary = false
  try {
    prefs = JSON.parse(localStorage.getItem(key))
    if (prefs) delete prefs._sync
  } catch {}

  const cleanStart = !prefs || !!prefs.cleanStart
  const inspiration = prefs?.inspiration || []
  const favorites = prefs?.favorites || [],
    saved = prefs?.saved || [],
    collections =
      prefs?.collections ||
      (cleanStart
        ? []
        : [
            { name: 'Vardag', ids: [2] },
            { name: 'Pasta', ids: [3] },
          ])
  const toggleId = (ids, k) =>
    ids.includes(k) ? ids.splice(ids.indexOf(k), 1) : ids.push(k)
  const mine = (k) =>
    recipes[k][3] !== 2 ||
    saved.includes(k) ||
    favorites.includes(k) ||
    collections.some((g) => g.ids.includes(k))
  const videos = prefs?.videos || []
  const personal = prefs?.personal || [],
    recipes = {
      ...(cleanStart ? base.map((r) => [r[0], r[1], r[2], 2, r[4]]) : base),
    },
    foods = baseFoods.slice()
  // Keep the original 0–10 and personal 11+ IDs stable across saved family menus.
  const catalogIds = Object.keys(dinnerCatalog).map(Number)
  for (const id of catalogIds) {
    const d = dinnerCatalog[id]
    recipes[id] = [
      d.title,
      '',
      d.minutes,
      2,
      d.items.map((x) => x.name).join(', '),
    ]
  }
  // Enrich only the reviewed catalog versions. Keep the source recipe intact.
  const sourceSignature=d=>JSON.stringify([d.title,d.servings,d.items.map(x=>[x.name,x.q,x.unit]),d.steps])
  const extend=d=>{
    // The paprika broth belongs to this dish, not the plain stewing-beef batch.
    if(d.id===100015 && !d.prep)return {...d,
      items:[...d.items.slice(0,6),d.items.at(-1),...d.items.slice(6,-1)],
      prep:{index:19,label:'Gulaschbas på högrev',count:7,baseGrams:700,minutes:35,
        how:'Tärna högreven och bryn i olja i omgångar. Ta upp köttet. Fräs hackad lök i 8–10 minuter, sedan vitlök och tomatpuré i en minut. Ta grytan från värmen, rör i paprikapulver och häll i buljongen. Lägg tillbaka köttet och sjud under lock i 1½–2 timmar tills det är mört. Spara köttet med buljongen.',
        steps:['Värm den förberedda gulaschbasen med buljongen i en gryta.',
          'Tärna potatis, morötter och paprika. Lägg dem i grytan och sjud i 25–30 minuter tills grönsakerna är mjuka och allt är genomvarmt.']}}
    if(d.id===100018 && !d.reuse)return {...d,reuse:{name:'Stekt nötfärs',grams:100,minutes:65,
      steps:[d.steps[0],'Fräs lök och morötter i olja i 5–7 minuter. Rör ner vitlök, tomatpuré och mjöl. Stek en minut och vänd ner den brynta färsen.',...d.steps.slice(2)]}}
    if(d.id===1 && !d.meatballs)return {...d,meatballs:{sides:d.items.slice(1),minutes:12,
      steps:[d.steps[0],'Värm de färdiga köttbullarna i tomatsåsen tills de är genomvarma.',d.steps[2]]}}
    return d
  }
  for(const d of offlineRecipes)if([1,100015,100018].includes(d.id) && publishedDishes[d.id] && sourceSignature(d)===sourceSignature(publishedDishes[d.id]))
    publishedDishes[d.id]=extend(publishedDishes[d.id])
  // A new or edited recipe needs review before entering allergy-filtered menus.
  const signature = d => JSON.stringify([sourceSignature(d),d.allergens,d.prep,d.meatballs,d.reuse])
  const reviewed = new Map(offlineRecipes.map(d=>[d.id,signature(extend(d))]))
  const unreviewed = new Set(Object.values(publishedDishes).filter(d=>reviewed.get(d.id)!==signature(d)).map(d=>d.id))
  const recipeIds = () => Object.keys(recipes).map(Number)
  const custom = (k) => personal[k - base.length]
  const needs = (k, date) => {
    const batch = sundayFor(k, date)
    const dish = publishedDishes[k] || dinnerCatalog[k]
    if (batch && dish?.prep) {
      const { count, tail } = dish.prep
      const rest =
        batch.shared?.sauce && batch.i === 17
          ? dish.items.slice(count, count + 1)
          : tail
            ? dish.items.slice(0, -count)
            : dish.items.slice(count)
      return [
        ...preparedItems(batch.i, batch.raw, batch).map((x) => ({
          ...x,
          q: x.q / batch.n,
          batch: { ...batch, raw: x.q },
        })),
        ...rest.map((x) => ({
          ...x,
          q:
            batch.pooled && x.name === 'Lax'
              ? batch.raw / batch.n
              : x.q / dish.servings,
        })),
      ]
    }
    if (batch?.i === 3 && dish?.meatballs) {
      return [
        ...ballMix(batch.raw).map((x) => ({
          ...x,
          q: x.q / batch.n,
          batch: { ...batch, raw: x.q },
        })),
        ...dish.meatballs.sides.map((x) => ({ ...x, q: x.q / 4 })),
      ]
    }
    return dish
      ? dish.items.map((x, j) => ({
          ...x,
          reuse: j === 0 && !batch ? dish.reuse : null,
          q: x.q / dish.servings,
          ...(j === 0 && batch
            ? {
                name: roastNames[batch.i],
                q: batch.raw / batch.n,
                batch,
                replacement: '',
              }
            : {}),
        }))
      : custom(k)
        ? cookbook.perServing(custom(k))
        : baseNeeds(k)
  }
  let sideEnabled = true,
    originalsOnly = {}
  needs.excludesAlternative = (alternative, original) => {
    if (prefs?.avoid?.some(n => foodKey(canonicalFood(n)) === foodKey(alternative))) return true
    if (!prefs?.allergy?.length) return false
    const risks = ingredientRisks([{name:original},{name:alternative}])
    return prefs.allergy.some(a => risks.has(a))
  }
  needs.sideRule = (k, date, browse=false) => {
    const rule = sideDB.recipes[k]
    if (!rule || !date || unreviewed.has(k) || cooked[date])
      return null
    const local = date >= week && date <= shift(week, 6)
    const w = local
      ? { mode, sideEnabled, originalsOnly }
      : weeks[shift(date, -((new Date(date).getUTCDay() + 6) % 7))]
    const selected=w?.originalsOnly?.[date]
    const requested=selected?.recipe===k && selected.use
    if(!browse && (selected===k || (!requested && (w?.mode!=='smart'||w.sideEnabled===false))))return null
    const safe={
      ...rule,
      options: rule.options.filter(
        (o) =>
          (!(prefs?.vegan || isVegan(k)) || ['Bulgur','Rostade grönsaker','Ris','Basmatiris','Jasminris','Potatis','Kokt ris','Kokt potatis'].includes(o.use)) &&
          sideAllowed(o,prefs?.allergy) &&
          ![o.use,...(sideSpec(o.use).parts||[]).map(x=>x.name), ...(sideSpec(o.use).aliases || []), ...(/ris$/i.test(o.use) ? ['Ris'] : [])].some((n) =>
            prefs?.avoid.some((a) => canonicalFood(a).toLowerCase() === canonicalFood(n).toLowerCase())
          )
      ),
    }
    if(!browse && requested){
      const forced=safe.options.find(o=>o.use===requested)
      const d=publishedDishes[k]
      return forced?{...safe,forced,options:[forced],alternatives:null,preparedMinutes:d?.prep?.minutes||d?.meatballs?.minutes||d?.reuse?.minutes}:null
    }
    return safe
  }
  function refreshRecipes() {
    personal.forEach((r, j) => {
      recipes[j + base.length] = r
        ? [
            r.title,
            '',
            r.minutes || '–',
            r.video || r.post != null ? 1 : 0,
            r.items.map((x) => x.name).join(', '),
          ]
        : null
      for (const x of r?.items || [])
        if (!foods.includes(x.name)) foods.push(x.name)
    })
  }
  refreshRecipes()
  if (!prefs) page = user ? 'prefs' : 'welcome'
  else {
    mode = prefs.mode
    checked = prefs.sources.slice()
    people = prefs.people
    plan = prefs.plan
    activeRestore()
  }
  const extras = prefs?.extras || []
  bought = new Set(prefs?.bought || [])
  let storageFilter = resume?.storageFilter || 'all'
  let stock = prefs?.stock || [],
    editing = -1,
    addingLeft = false
  function activeRestore() {
    page = 'home'
  }
  let alerts
  function persistProfile() {
    const json = JSON.stringify(prefs)
    if (sync) sync.save(json)
    else localStorage.setItem(key, json)
  }
  function save() {
    if (plan.length) weeks[week] = snapshot()
    else delete weeks[week]
    prefs = {
      ...prefs,
      specialMeals,
      ratings,
      household,
      family,
      cleanStart,
      favorites,
      saved,
      collections,
      inspiration,
      videos,
      cooked,
      weeks,
      defaults,
      reminder,
      extras,
      bought: [...bought],
      personal,
      stock,
      selected,
      active,
      prepDay,
      scheduled,
      mode,
      people,
      plan,
      sources: activeSources.slice(),
    }
    try {
      persistProfile()
      alerts?.refresh()
      temporary = false
    } catch {
      temporary = true
    }
  }
  // Only reviewed catalog entries may enter vegan menus.
  const isVegan = k => publishedDishes[k]?.vegan === true && !publishedDishes[k].edited
  const foodVariants = name => [name, name.replace(/^vegansk[at]? /i,'')].map(n=>foodKey(canonicalFood(n)))
  const blocked = (k) =>
    k != null &&
    ((prefs?.vegan && !isVegan(k)) ||
      prefs?.avoid.includes(groups[mainOf(k)]) ||
      (prefs?.avoid.includes('Fläskkött') && /bacon|falukorv|chorizo|skinka|pancetta/i.test(recipes[k][4])) ||
      prefs?.avoid.includes((publishedDishes[k] || dinnerCatalog[k])?.group) ||
      (dinnerCatalog[k]?.group === 'Kyckling' &&
        prefs?.avoid.includes('Kyckling')) ||
      ((k === 1 || publishedDishes[k]?.meatballs) &&
        prefs?.avoid.includes('Köttbullar')) ||
      (publishedDishes[k]?.meatballs &&
        ((prefs?.avoid.includes('Fläskkött') &&
          recipes[k][4].includes('Blandfärs')) ||
          prefs?.avoid.includes('Nötfärs'))) ||
      (custom(k)
        ? prefs.allergy.length > 0
        : (prefs?.allergy?.length && unreviewed.has(k)) || allergyConflict(publishedDishes[k] || dinnerCatalog[k],prefs?.allergy)) ||
      recipes[k][4].split(', ').some((x) => prefs?.avoid.some(n=>foodVariants(x).includes(foodKey(canonicalFood(n))))))
  const chips = (arr, name) =>
    arr
      .map(
        (x, k) =>
          `<label><input type="checkbox" name="${name}" value="${k}" ${prefs?.[name].includes(x) ? 'checked' : ''}>${escapeText(name==='allergy'?allergyLabel(x):x)}</label>`
      )
      .join('')
  const icon = (path) =>
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + path + '"/></svg>'
  const btn = (a, label, c = 'link') => {
    if (label.startsWith('← ')) {
      c = 'profileBack'
      label = icon('M20 12H4m7-7-7 7 7 7') + label.slice(2)
    }
    return (
      '<button class="' +
      c +
      '" data-action="' +
      a +
      '"' +
      (c === 'active' ? ' aria-current="page"' : '') +
      '>' +
      label +
      '</button>'
    )
  }
  const img = (i, small = false) =>
    publishedDishes[i]?.photo
      ? recipePhoto(publishedDishes[i], small)
      : dinnerCatalog[i]
        ? '<div aria-hidden="true" class="cover recipeArt tone' +
          (i % 4) +
          '">' +
          (
            dinnerCatalog[i].icons ||
            dinnerCatalog[i].items
              .slice(0, 3)
              .map((x) => productInfo(x.name)[1])
          )
            .map(
              (icon) => '<img alt="" src="images/ingredients/' + icon + '.svg">'
            )
            .join('') +
          '</div>'
        : posts[custom(i)?.post]
          ? img(posts[custom(i).post].photo, small)
          : custom(i)
            ? '<div class="cover">' + escapeText(custom(i).title[0]) + '</div>'
            : i === 6
              ? '<img alt="Hamburgare" src="images/ingredients/burger.svg" class="burgerImage">'
              : `<img src="images/recipes/${recipes[i][1]}.png" alt="${recipes[i][0]}">`
  function plannedMinutes(i, action) {
    const day = /^dinnerDay([0-6])$/.exec(action)
    const batch=day && sundayFor(i,dateAt(+day[1]))
    if (batch && !(batch.done && batch.covered<batch.n)) {
      const dish = publishedDishes[i]
      return dish?.prep?.minutes || dish?.meatballs?.minutes || dish?.reuse?.minutes || recipes[i][2]
    }
    return recipes[i][2]
  }
  const line = (i, d, action = 'recipe' + i, side = null) =>
    btn(
      action,
      `${img(i,true)}<div><small>${d}${side ? ' · Anpassat' : ''}</small><br><b>${side?.title || recipes[i][0]}</b></div>${side?.minutes || plannedMinutes(i, action)} min <strong>›</strong>`,
      'line'
    )

  const mains = [
    'Kycklingbitar',
    'Köttbullar',
    'Hamburgerbiffar',
    'Tacofärs',
    'Fläskfärssås',
  ]
  const groups = ['Kyckling', 'Nötkött', 'Nötkött', 'Nötkött', 'Fläskkött']
  const mainOf = (k) =>
    custom(k) || dinnerCatalog[k] || publishedDishes[k]?.edited
      ? -1
      : [0, 1, 0, -1, -1, 0, 2, 3, 4, -1, 0][k]
  const steps = [
    'Skär kycklingen i jämna bitar. Krydda milt och genomstek i omgångar.',
    'Blanda nötfärsen med lite salt och peppar. Rulla små jämnstora bollar. Bryn runt om och genomstek.',
    'Forma en platt biff per portion. Salta, peppra och stek på båda sidor tills biffarna är genomstekta.',
    'Smula nötfärsen i en varm panna. Genomstek, blanda ner tacokrydda och en skvätt vatten och låt puttra.',
    'Smula och genomstek fläskfärsen. Tillsätt tomatsås och låt puttra ihop.',
  ]

  function detailAllocation(k) {
    return allocate(
      k,
      detailCount(),
      supplies(detailDate ? availableStock(detailDate, confirmed) : stock.filter(x=>usableLot(x,prefs?.allergy))),
      recipes,
      detailDate ? needs : (id, date) => needs(id, date),
      detailDate || today()
    )
  }
  function cookingSteps(k) {
    const sequence = originalSteps(k)
    const side = detailSide(k)
    if (!side) return sequence
    const rule = sideDB.recipes[k]
    if(rule.salmon){
      const fish=k===100040?'Lägg laxen i en form och pressa citron över.':'Lägg laxen i en form med citronskivor.'
      const finish=k===100040?'Värm paprikasåsen ordentligt och servera med laxen.':'Värm ärtpurén under omrörning tills den är genomvarm. Servera med laxen.'
      return [...sequence.slice(0,-3),{text:side.step},{text:fish},sequence.at(-2),{text:finish}]
    }
    if(rule.mash){
      const d=publishedDishes[k]
      const main=sundayFor(k,detailDate)
        ? [d.steps[4],'Värm de färdiga köttbullarna i såsen tills de är genomvarma.']
        : ['Låt ströbrödet svälla i mjölken i fem minuter.',d.steps[1],'Rulla köttbullar och stek dem helt igenom i smöret.',d.steps[4]]
      return [side.step,...main,'Servera med lingonsylt.'].map(text=>({text}))
    }
    if (Number.isInteger(rule.sideStep)) {
      const steps = sequence.slice()
      steps.splice(rule.sideStep, 1)
      steps.splice(side.pantry ? rule.sideStep : steps.length, 0, {text:side.step})
      return steps
    }
    const main = rule.main
      ? rule.main.map((text) => ({ text }))
      : sequence.slice(rule.dropFirst ? 1 : 0, rule.dropLast ? -1 : undefined)
    return side.pantry ? [{text:side.step},...main] : [...main,{text:side.step}]
  }
  function originalSteps(k) {
    const row = sundayFor(k, detailDate)
    if (row?.shared?.sauce && row.i === 17)
      return [
        { text: 'Koka spaghettin enligt förpackningen.' },
        {
          text: 'Värm helgens färdiga köttfärssås tills den är genomvarm. Servera med spaghettin.',
        },
      ]
    if (sundayFor(k, detailDate) && publishedDishes[k]?.prep)
      return publishedDishes[k].prep.steps.map((text) => ({ text }))
    if (sundayFor(k, detailDate)?.i === 3)
      return publishedDishes[k].meatballs.steps.map((text) => ({ text }))
    if (
      publishedDishes[k]?.reuse &&
      (sundayFor(k, detailDate) || detailAllocation(k).items[0]?.adapted)
    )
      return publishedDishes[k].reuse.steps.map((text) => ({ text }))
    if (
      publishedDishes[k] &&
      (publishedDishes[k].edited ||
        !active.includes(mainOf(k)) ||
        lateStart ||
        !plan.includes(k))
    )
      return publishedDishes[k].steps.map((text) => ({ text }))
    if (dinnerCatalog[k])
      return dinnerCatalog[k].steps.map((text) => ({ text }))
    if (custom(k))
      return (custom(k).steps || '')
        .split(/\r?\n+|(?<=[.!?])\s+(?=[A-ZÅÄÖ])/)
        .map((line) => line.trim().replace(/^\d+[.)]\s+/, ''))
        .filter(Boolean)
        .map((text) => ({ text }))

    const m = mainOf(k)
    const prepared = active.includes(m) && plan.includes(k) && !lateStart
    const today = [
      [
        'Värm kycklingen ordentligt.',
        'Värm bröden. Fyll med kyckling, sallad och salsa.',
      ],
      ['Koka pastan.', 'Värm köttbullarna i tomatsåsen.', 'Blanda med pastan.'],
      [
        'Koka riset.',
        'Värm kycklingen ordentligt.',
        'Servera med rivna morötter.',
      ],
      ['Koka pastan.', 'Blanda med varm tomatsås och basilika.'],
      [
        'Skala och tärna grönsakerna.',
        'Koka i vatten tills de är mjuka och mixa.',
      ],
      ['Koka pastan.', 'Värm kycklingen i grädde.', 'Vänd ner pastan.'],
      [
        'Värm biffen ordentligt.',
        'Rosta brödet och lägg ihop med sallad och skivad tomat.',
      ],
      [
        'Värm tacofärsen ordentligt.',
        'Värm tortillabröden.',
        'Fyll med färs, sallad och salsa.',
      ],
      [
        'Koka pastan.',
        'Värm fläskfärssåsen ordentligt.',
        'Blanda och servera.',
      ],
      [
        'Koka riset.',
        'Stek hackad lök och rivna morötter. Blanda ner riset och stek tills det fått färg.',
      ],
      [
        'Koka tärnad potatis, lök och morötter i lättsaltat vatten tills de är mjuka.',
        'Värm kycklingen ordentligt i soppan.',
      ],
    ][k]
    return today.map((text) => {
      if (m < 0 || !text.startsWith('Värm ') || text.includes('bröden'))
        return { text }
      if (prepared) return { text, scratch: steps[m] }
      return { text: steps[m] + ([1, 5].includes(k) ? ' ' + text : '') }
    })
  }
  const stepChecks = new Set()
  let activeRecipe = '',
    stopAwake = null
  el.stopCooking = () => {
    stopAwake?.()
    stopAwake = null
    const toggle = el.querySelector('[data-awake]')
    if (toggle) toggle.checked = false
  }
  el.resumeCooking = () => {
    if (activeRecipe && !stopAwake) draw()
  }
  function cookingRatio(k) {
    const servings = custom(k)?.servings || publishedDishes[k]?.servings || 4
    return Math.max(0,detailCount()-detailAllocation(k).portions)/servings
  }
  function servingText(k,text,ratio) {
    const dish=publishedDishes[k]
    if (!dish) return scaleRecipeText(text,ratio)
    if(lang.en){
      let value=lang.step(text,ratio)
      if(!value)return lang.translate(scaleRecipeText(text,ratio))
      const part=(name,index)=>{
        const x=dish.items.filter(t=>t.name===name)[index]
        return x && lang.translate(recipeAmount(name,x.q*ratio,x.unit))
      }
      if(k>=100051 && k<=100055){
        const index=text.startsWith('Bryn grytbitarna')?0:1
        const oil=part('Rapsolja',index),water=part('Vatten',index)
        if(oil)value=value.replace(/in (?:(?:half the |the remaining )?rapeseed )?oil/,'in '+oil+' rapeseed oil')
        if(water)value=value.replace(/\bwater\b/,water+' water')
      }
      if(k===100032){
        const n=dish.items.filter(x=>x.name==='Gul lök')[text.includes('Riv löken')?0:1]?.q*ratio
        if(n)value=value.replace(/onion/,n+(n===1?' onion':' onions'))
      }
      if([100032,100036,100038,100047].includes(k)){
        const oil=k===100036||k===100038
        const first=/Forma två platta|Forma små bullar|Skär kycklingen|Strimla ryggbiffen|i små omgångar/.test(text)
        const q=part(oil?'Rapsolja':'Smör',first?0:1)
        if(q)value=value.replace(/in (butter|oil)\b/,'in '+q+' $1')
      }
      return value
    }
    // Rewrite fixed yield descriptions before scaling. Keep counts per person unchanged.
    text=text.replace('tolv stora bullar för fyra portioner','12 stora bullar')
      .replace('Dela den färdiga degen i två delar för fyra portioner.',
        'Forma '+(Math.ceil(2*ratio)===1?'en pizzabotten':Math.ceil(2*ratio)+' pizzabottnar')+' av degen.')
      .replace(' för fyra portioner','')
    text=scaleRecipeText(text,ratio)
    if(dish.edited && k!==100047)return text
    // Explicitly split the combined shopping quantities between cooking stages.
    const amount=(name,index)=>{
      const item=dish.items.filter(x=>x.name===name)[index]
      return item && recipeAmount(name,item.q*ratio,item.unit)
    }
    if(k>=100051 && k<=100055){
      const beef=text.startsWith('Bryn grytbitarna')
      const oil=amount('Rapsolja',beef?0:1)
      const water=amount('Vatten',beef?0:1)
      if(oil)text=text.replace(/i (?:hälften av rapsoljan|resten av rapsoljan|rapsolja|oljan)/,'i '+oil+' rapsolja')
      if(water)text=text.replace(/(hackad lök, |och |Häll i )vatten/, '$1'+water+' vatten')
    }
    if(k===100032){
      const first=text.includes('Riv löken')
      const n=dish.items.filter(x=>x.name==='Gul lök')[first?0:1]?.q*ratio
      if(n)text=text.replace(/(Riv|Skiva) löken/,'$1 '+n.toLocaleString('sv-SE')+(n<=1?' gul lök':' gula lökar'))
    }
    if([100032,100036,100038,100047].includes(k)){
      const oil=k===100036||k===100038
      const first=/Forma två platta|Forma små bullar|Skär kycklingen|Strimla ryggbiffen|i små omgångar/.test(text)
      const q=amount(oil?'Rapsolja':'Smör',first?0:1)
      if(q)text=text.replace(/i (smör|olja)\b/,'i '+q+' $1')
    }
    return text
  }
  function recipeTips(k) {
    const d=publishedDishes[k]
    if(!d?.notes)return ''
    if(lang.en && lang.exact(d.notes)!==d.notes) return '<p class="sub" translate="no">'+escapeText(lang.step(d.notes,cookingRatio(k)))+'</p>'
    const note=d.edited?d.notes:d.notes
      .replace(/^För 4–6 portioner, beräknat på 5\. /,'')
      .replace(/^(?:Matknyts (?:veganska version|vegetariska version|vardagsversion|receptförslag)|Receptförslag från Matknyt)\.\s*/,'')
      .replace('Två burkar bönor, avrunnen vikt.', 'Bönornas vikt avser avrunnen mängd.')
      .replace('Kikärtorna vägs avrunna, cirka två burkar.', 'Kikärtorna vägs avrunna.')
      .replace('Använd långkornigt ris, en stor lök','Använd långkornigt ris, stor gul lök')
    const ratio=cookingRatio(k)
    return note && ratio?'<p class="sub">'+escapeText(scaleRecipeText(note,ratio))+'</p>':''
  }
  function instructions(k) {
    const video = custom(k)?.video
    const ratio=cookingRatio(k)
    const sequence = ratio ? cookingSteps(k).map(step=>({
      ...step,text:servingText(k,step.text,ratio),
      scratch:step.scratch && servingText(k,step.scratch,ratio)
    })) : [{text:'Använd de färdiga portionerna från skafferiet.'}]
    const batch=sundayFor(k,detailDate)
    if(ratio && batch?.done && batch.covered<detailCount()){
      const how=prepHow(batch.i,batch.shared)
      sequence.unshift({text:partialMessage(batch,detailCount())+' '+(lang.en?lang.translate(how):how)})
    }
    if(ratio && batch?.done && batch.freeze){
      const amount=batch.packages?.filter(x=>x.storage==='freezer').map(x=>fmt(x.q,x.unit)).join(' + ') || fmt(batch.covered,'portion')
      sequence.unshift({text:lang.en?'Thaw '+amount.replace('portioner','servings')+' in the fridge. Reheat thoroughly before serving.':'Tina '+amount+' i kylen. Värm ordentligt före servering.'})
    }
    if (!video && !sequence.length) return '<p>Inga instruktioner tillagda.</p>'
    return (
      '<div class="cookHeading"><h2>Gör så här</h2><label><input type="checkbox" role="switch" data-awake>Håll skärmen vaken</label></div><p class="cookStatus" data-status role="status"></p>' +
      (video ? videoLink(video) : '') +
      (sequence.some(step=>/\d\s*°\s*C/i.test(step.text) && /ugn|grädda|baka|rosta|gratinera|oven|bake|roast/i.test(sequence.map(x=>x.text).join(' '))) &&
        !sequence.some(step=>/varmluft|över- och undervärme/i.test(step.text))
        ? '<p class="sub">Ugnstemperaturen gäller över- och undervärme.</p>' : '') +
      (sequence.length
        ? '<ol class="steps">' +
          sequence
            .map(
              ({ text, scratch }, j) =>
                '<li><label><input type="checkbox" data-step="' +
                j +
                '" ' +
                (stepChecks.has(j) ? 'checked' : '') +
                '><span class="stepIndex">' +
                (j + 1) +
                '</span><span class="stepCopy" translate="no">' +
                escapeText(text) +
                '</span></label>' +
                (scratch
                  ? '<details><summary>Laga från grunden</summary><p translate="no">' +
                    escapeText(scratch) +
                    '</p></details>'
                  : '') +
                '</li>'
            )
            .join('') +
          '</ol>'
        : '') +
      (video ? videoEditor(custom(k), 'R' + (k - base.length)) : '')
    )
  }

  function screenAwake(box) {
    const toggle = box.querySelector('[data-awake]'),
      status = box.querySelector('[data-status]')
    const api = globalThis.navigator?.wakeLock
    if (!api?.request) {
      toggle.disabled = true
      status.textContent = 'Skärmen kan släckas. Funktionen stöds inte här.'
      return () => {}
    }
    let lock = null,
      ticket = 0
    function release() {
      ticket++
      const old = lock
      lock = null
      if (old) old.release().catch(() => {})
    }
    async function refresh() {
      release()
      const token = ticket
      if (!toggle.checked || box.hidden) {
        status.textContent = ''
        return
      }
      if (document.hidden) {
        status.textContent = 'Pausad'
        return
      }
      status.textContent = 'Aktiverar …'
      try {
        const next = await api.request('screen')
        if (token !== ticket || box.hidden) {
          await next.release()
          return
        }
        lock = next
        function stopped() {
          if (lock !== next) return
          lock = null
          status.textContent = 'Pausad · Skärmen kan släckas.'
          if (!document.hidden) toggle.checked = false
        }
        next.addEventListener('release', stopped, { once: true })
        if (next.released) stopped()
        else status.textContent = 'På · Skärmen hålls vaken.'
      } catch {
        if (token !== ticket) return
        toggle.checked = false
        status.textContent = 'Kunde inte aktivera. Skärmen kan släckas.'
      }
    }
    toggle.onchange = refresh
    document.addEventListener('visibilitychange', refresh)
    window.addEventListener('pagehide', release)
    window.addEventListener('pageshow', refresh)
    refresh()
    return () => {
      document.removeEventListener('visibilitychange', refresh)
      window.removeEventListener('pagehide', release)
      window.removeEventListener('pageshow', refresh)
      release()
    }
  }

  const modeCards = () =>
    '<h2>Hur vill du laga mat?</h2><div class="modes">' +
    btn('smart', '<b>Smart</b>Förbered på helgen', 'modecard') +
    btn('fresh', '<b>Fresh</b>Laga nytt varje dag', 'modecard') +
    '</div>'
  // Bind selections to catalog ingredients, independent of how a dish is prepared.
  const ingredientGroups = [
    'Kyckling',
    'Nötkött',
    'Fisk',
    'Fläskkött',
    'Vegetariskt',
  ]
  function ingredientOf(k) {
    const d = publishedDishes[k]
    if (!d || !ingredientGroups.includes(d.group)) return null
    const names = d.items.map((x) => x.name)
    const cut =
      d.group === 'Nötkött'
        ? names.includes('Nötfärs') ||
          names.includes('Färska köttbullar av nöt')
          ? 'Nötfärs'
          : names.find((n) =>
              [
                'Blandfärs',
                'Högrev',
                'Ryggbiff',
                'Rostbiff',
                'Grytbitar av nöt','Picanha','Lövbiff','Fransyska','Nötkött med ben',
              ].includes(n)
            )
        : d.group === 'Vegetariskt' && d.id >= 100068 && d.id <= 100180
          ? names[0]
        : d.group === 'Vegetariskt'
          ? names.find((n) =>
              [
                'Halloumi',
                'Pizzadeg',
                'Röda linser',
                'Kidneybönor',
                'Broccoli',
                'Blomkål',
                'Zucchini',
                'Pasta',
                'Ris',
                'Morötter',
              ].includes(n)
            )
          : d.group === 'Kyckling' ? names.find(n=>/^(Hel kyckling|Kyckling(?!buljong))/i.test(n)) : names[0]
    return { group: d.group, cut: cut || d.group }
  }
  let picks = {}
  const preferenceKey = (k) => {
    const item = ingredientOf(k)
    if (!item || !Object.hasOwn(picks, item.group)) return ''
    const cuts = picks[item.group]
    return cuts.length
      ? cuts.includes(item.cut)
        ? item.group + '/' + item.cut
        : ''
      : item.group
  }
  const requested = () =>
    Object.entries(picks).flatMap(([g, cs]) =>
      cs.length ? cs.map((c) => g + '/' + c) : [g]
    )
  const pickedRecipes = () =>
    eligible(checked).filter((k) => !requested().length || preferenceKey(k))
  // A prepared roast can replace a different cut only in recipes with dedicated reuse steps.
  const roastAlternatives = () =>
    picks['Nötkött']?.includes('Rostbiff') && !prefs.avoid.includes('Rostbiff')
      ? eligible(checked).filter((k) => meatIndex(k) === 0)
      : []
  const slotKey = (k) =>
    meatIndex(k) === 0 && picks['Nötkött']?.includes('Rostbiff')
      ? 'Nötkött/Rostbiff'
      : preferenceKey(k)
  function availablePrep(ids) {
    return roastNames.map((name, i) =>
      i === 0 && picks['Nötkött']?.length
        ? roastAlternatives().length > 0
        : !prefs.avoid.includes(name) &&
          (i !== 3 || ballSafe()) &&
          ids.some(
            (k) =>
              meatIndex(k) === i &&
              (i !== 0 || !picks['Nötkött']?.length) &&
              (i !== 3 ||
                !picks['Nötkött']?.length ||
                picks['Nötkött'].includes('Nötfärs'))
          )
    )
  }
  function reconcileChoices() {
    const items = eligible(checked).map(ingredientOf).filter(Boolean)
    for (const g of Object.keys(picks)) {
      if (!items.some((x) => x.group === g)) delete picks[g]
      else
        picks[g] = picks[g].filter((c) =>
          items.some((x) => x.group === g && x.cut === c)
        )
    }
    const allowed = availablePrep(pickedRecipes())
    if (draftWeights) {
      draftWeights = roastNames.map((_, i) =>
        allowed[i] && Object.hasOwn(picks, prepGroup(i))
          ? (draftWeights[i] ?? null)
          : null
      )
      if (!draftWeights.some((q) => q != null)) draftWeights = null
    }
  }
  function ingredientPicker() {
    const items = eligible(checked).map(ingredientOf).filter(Boolean)
    const options = ingredientGroups.filter((g) =>
      items.some((x) => x.group === g)
    )
    if (!options.length)
      return '<p class="sub">Planeringen utgår från dina valda receptkällor.</p>'
    const chip = (name, attr, on) =>
      '<label><input type="checkbox" ' +
      attr +
      (on ? ' checked' : '') +
      '>' +
      escapeText(name) +
      '</label>'
    return (
      '<fieldset class="ingredientsPick"><legend>Vad vill du äta i veckan?</legend><p class="sub">Välj en eller flera. Lämna tomt för en blandad meny.</p><div class="chips">' +
      options
        .map((g) =>
          chip(g, 'data-ingredient="' + g + '"', Object.hasOwn(picks, g))
        )
        .join('') +
      '</div>' +
      options
        .filter((g) => Object.hasOwn(picks, g))
        .map((g) => {
          const cuts = [
            ...new Set(items.filter((x) => x.group === g).map((x) => x.cut)),
          ]
          if (cuts.length === 1)
            return (
              '<p class="sub">' +
              g +
              ' · ' +
              escapeText(cuts[0]) +
              '</p>'
            )
          return (
            '<p class="cutLabel">'+g+' · välj råvara (valfritt)</p><div class="chips">' +
            cuts
              .map((c) =>
                chip(
                  c === g ? 'Övrigt' : c,
                  'data-kind="' + g + '" data-cut="' + escapeText(c) + '"',
                  picks[g].includes(c)
                )
              )
              .join('') +
            '</div>'
          )
        })
        .join('') +
      (requested().length ? btn('anyIngredients', 'Rensa val', 'mini') : '') +
      '</fieldset>'
    )
  }
  let selected = prefs?.selected || [],
    active = prefs?.active || [],
    prepDay = prefs?.prepDay || 'Söndag',
    scheduled = prefs?.scheduled || prepDay

  let day = 2,
    activeSources = checked.slice()
  let scope = '',
    activeScope = ''
  let current = monday(),
    week = current
  const weeks = prefs?.weeks || {}
  let defaults = prefs?.defaults || {
    mode,
    people,
    selected,
    prepDay,
    sources: checked.slice(),
  }
  const specialMeals = prefs?.specialMeals || {},
    ratings = Object.fromEntries(
      recipeIds().map((j) => [j, prefs?.ratings?.[j] ?? 0])
    )
  let household = prefs?.household ?? defaults.people,
    sizeDraft = household,
    familyIndex = -1,
    profileFrom = 'home'
  const family = prefs?.family || []
  let reminder = prefs?.reminder || {
    enabled: false,
    day: 4,
    time: '17:00',
  }
  let lateStart = false
  let confirmed = [],
    carry = []
  // Date slots stay aligned with Monday–Sunday, even when some dinners are skipped.
  let pickedDays = []
  const dateAt = (j) => shift(week, j)
  const editableDay = (j) => dateAt(j) >= today() && !cooked[dateAt(j)]
  const plannedDay = (j) => Number.isInteger(plan[j]) && editableDay(j)
  function resetDays() {
    const hasUpcoming = days.some((_, j) => plannedDay(j))
    pickedDays = days.map(
      (_, j) => editableDay(j) && (!hasUpcoming || plannedDay(j))
    )
  }
  let dinnerQuery = '', previewPlan = [], previewKey = '', swapping = -1, moreMeals = false
  let trialPackages=null
  const profiles=new Map()
  function profileOf(k){
    if(!profiles.has(k)||custom(k)){
      const d=publishedDishes[k]||custom(k)
      profiles.set(k,mealProfile(recipes[k][0],d?.items||[],Array.isArray(d?.steps)?d.steps:[d?.steps||''],d?.group))
    }
    return profiles.get(k)
  }
  function varied(ids,others){
    const comparison=others.filter(k=>k!=null&&recipes[k]).map(profileOf)
    const fresh=ids.filter(k=>!comparison.some(d=>nearMeals(profileOf(k),d)))
    return fresh.length?fresh:ids
  }
  function suggestWeek(ids) {
    const fixed = days.map((_,j)=>cooked[dateAt(j)]?.recipe ?? (dateAt(j)<today()?plan[j]:null)).filter(k=>k!=null)
    const usedMeals = fixed.slice()
    const pending = new Set(requested())
    // Ignore any previous week's batches and side overrides while pricing a replacement.
    const packages=packagePool().filter(x=>!x.prepLot.estimated||!x.left||carry.includes(x.id))
    for(const row of savedReservations())if(row.date<week)consumePacks(packages,row.packages)
    trialPackages=mode==='smart'?packages:[]
    const prior = {sunday, originalsOnly}
    sunday = null
    originalsOnly = {}
    try {
      // Shuffle the entire eligible set reproducibly so newly added IDs never
      // jump ahead of the rest of the catalog when a score is tied.
      let seed = Math.floor(Date.parse(week) / 604800000)
      for (let i = ids.length - 1; i > 0; i--) {
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
        const n = Math.floor((seed / 4294967296) * (i + 1))
        ;[ids[i], ids[n]] = [ids[n], ids[i]]
      }
      const recent = new Set(weeks[shift(week, -7)]?.plan || [])
      const remaining = supplies(availableStock(week,carry))
      const mainGroup = (k) => publishedDishes[k]?.group || 'Egna recept'
      function dinnerScore(k, j, trial) {
        const group = mainGroup(k)
        const times = usedMeals.filter((id) => mainGroup(id) === group).length
        const adjacent = [generated.at(-1)].some(
          (id) => id != null && mainGroup(id) === group
        )
        const minutes = Number(trial?.side?.minutes || recipes[k][2])
        const weekday = j < 5
        const timeCost = !weekday
          ? 0
          : minutes > 60
            ? 16
            : minutes > 35
              ? 7
              : minutes >= 15
                ? 0
                : 1
        const coverage = trial
          ? trial.coverage / Math.max(1, trial.items.length)
          : 0
        return (
          (ratings[k] || 0) * 3 +
          (custom(k) ? 2 : 0) +
          coverage * 2 -
          timeCost -
          5 * times -
          (adjacent ? 6 : 0) -
          (recent.has(k) ? 3 : 0)
        )
      }
      const generated = []
      const previous = plan

      return days.map((_, j) => {
        const date = dateAt(j)
        if (cooked[date] && recipes[cooked[date].recipe])
          return cooked[date].recipe
        if (date < today()) return previous[j] ?? null
        if (!pickedDays[j]) return null

        const required = ids.filter(k=>pending.has(preferenceKey(k)))
        const distinct=required.length?varied(ids,usedMeals):[]
        const preferred=required.filter(k=>distinct.includes(k))
        const eligibleIds = preferred.length ? preferred : ids
        const occurrences = (k) => usedMeals.filter((id) => id === k).length
        const minUses = Math.min(...eligibleIds.map(occurrences))
        let pool = eligibleIds.filter((k) => occurrences(k) === minUses)
        if (minUses > 0) {
          // Spread repeats out even when the user explicitly accepts a short list.
          const away = pool.filter(k => k !== generated.at(-1))
          if (away.length) pool = away
        }
        // Preserve Smart's expiry and leftover priorities. Ordinary pantry
        // coverage can break close ties without dominating the full week.
        pool=varied(pool,usedMeals)
        const ranked = pool.map((k) => {
          const trial =
            mode === 'smart'
              ? allocate(
                  k,
                  dateCount(date),
                  new Map(remaining),
                  recipes,
                  needs,
                  date
                )
              : null
          if(trial && matchingPackages(packages,k,date,dateCount(date)).length) trial.score+=6
          return { k, trial, score: dinnerScore(k, j, trial) }
        })
        ranked.sort((a, b) => {
          if (a.trial && b.trial) {
            const priority =
              a.trial.earliest.localeCompare(b.trial.earliest) ||
              b.trial.urgency - a.trial.urgency ||
              b.trial.score - a.trial.score
            if (priority) return priority
          }
          return b.score - a.score
        })
        const meal = ranked[0]?.k ?? ids[0]
        if (mode === 'smart') {
          const packs=matchingPackages(packages,meal,date,dateCount(date))
          allocate(meal, dateCount(date), remaining, recipes, needs, date)
          consumePacks(packages,packs)
        }
        usedMeals.push(meal)
        pending.delete(preferenceKey(meal))
        generated.push(meal)
        return meal
      })

    } finally { trialPackages=null; sunday=prior.sunday; originalsOnly=prior.originalsOnly }
  }
  const planningDates = () => days.map((_,j)=>j).filter(j=>pickedDays[j] && editableDay(j))
  function updateSuggestions(ids) {
    const key=JSON.stringify([week,planningDates(),people,mode,carry,sideEnabled,picks,ids])
    if(key===previewKey)return
    previewKey=key
    previewPlan=ids.length?suggestWeek(ids.slice()):[]
    dinnerQuery=''
    swapping=-1
    moreMeals=false
  }
  function planningMeals(ids) {
    const dates=planningDates().filter(j=>previewPlan[j]!=null)
    const options=ids.filter(k=>!previewPlan.includes(k))
    const row=(k,j)=>'<button class="pickMeal" data-action="swapPreview'+j+'">'+img(k,true)+'<span>'+
      '<small>'+escapeText(days[j])+' · '+recipes[k][2]+' min</small>'+
      escapeText(recipes[k][0])+'</span><b>'+(swapping===j?'Stäng':'Byt')+'</b></button>'
    if(!dates.length)return '<p class="sub">Välj dagar och råvaror för att se middagar.</p>'
    const list=dates.map(j=>row(previewPlan[j],j)).join('')
    const expanded=swapping>=0||moreMeals
    return list+(dates.length>new Set(dates.map(j=>previewPlan[j])).size?'<p class="sub">Få träffar. Lägg till fler råvaror för att undvika upprepningar.</p>':'')+
      (expanded?'<div class="moreDinners"><b>'+(swapping>=0?'Byt middag · '+days[swapping]:'Fler alternativ')+'</b>'+
      btn('lessDinners','Stäng','mini')+'<input type="search" data-dinner-query aria-label="Sök bland alternativ" placeholder="Sök rätt eller ingrediens" value="'+escapeText(dinnerQuery)+'"><div class="otherMeals">'+otherMeals(options)+'</div></div>':
      options.length?btn('moreDinners','Visa fler alternativ ('+options.length+')','moreLink'):'')
  }
  function otherMeals(options) {
    const filtered=options.filter(k=>recipeMatches(k,dinnerQuery))
    const pool=swapping<0?filtered:varied(filtered,previewPlan.filter((_,j)=>j!==swapping))
    return pool.map(k=>'<button class="pickMeal" data-action="chooseDinner'+k+'">'+img(k,true)+'<span>'+escapeText(recipes[k][0])+
      '<small>'+escapeText(ingredientOf(k)?.cut||'Eget recept')+' · '+recipes[k][2]+' min</small></span><b>Välj</b></button>').join('')||
      '<p class="sub">Inga fler träffar. Prova fler råvaror.</p>'
  }
  function planningPanels(count) {
    const ids = pickedRecipes()
    updateSuggestions(ids)
    const icons = {
      ingredients:'M5 19C0 6 13 7 20 3c1 10-1 18-12 16M3 22 15 11',
      pantry:'M3 9h18v11H3zM2 5h20v4H2zM9 13h6',
      prep:'M4 10h16v7a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3zM2 13h2m16 0h2M3 7h18m-12 0V4h6v3',
      sources:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14'
    }
    const photos = planningDates().map(j=>previewPlan[j]).filter(k=>k!=null)
      .slice(0,3).map(k=>img(k,true)).join('')
    const panel = (key,title,summary,body) =>
      '<details class="planFold" data-fold="'+key+'"><summary>' +
      (key==='meals' ? '<span class="planPhotos">'+photos+'</span>' : icon(icons[key])) +
      '<span>'+title+'<small>'+escapeText(summary)+'</small></span></summary><div class="foldBody">'+body+'</div></details>'
    const groups = Object.keys(picks)

    const available = stock.filter(x=>!x.prepLot && usableLot(x,prefs?.allergy) && !isWater(x.name) && x.left && (!x.expiry || x.expiry >= (week > today()?week:today())))
    const leftovers = available.filter(x=>carry.includes(x.id))
    const sourceLabel = scope ? (collections[Number(scope)]?.name || ({mine:'Mina recept',newDinners:'Nya recept',fav:'Endast favoriter'})[scope] || 'Eget urval')
      : checked.every(Boolean) ? 'Alla recept' : sources.filter((_,i)=>checked[i]).join(', ') || 'Inga valda'
    return '<div class="planningPanels">' +
      panel('ingredients','Huvudingredienser',groups.length?groups.map(g=>picks[g].join(', ')||g).join(' · '):'Varierat · alla råvaror',ingredientPicker()) +
      panel('meals','Välj middagar', (ids.length?count:0)+' föreslagna · byt om du vill','<div class="planResults">'+planningMeals(ids)+'</div>') +
      (mode==='smart' ? panel('pantry','Skafferi & rester',leftovers.length===1 ? leftovers[0].name+' · '+fmt(leftovers[0].q,leftovers[0].unit) :
        leftovers.length ? leftovers.length+' rester valda' : available.length ? 'Välj rester att använda' : 'Inga rester valda',
        leftoverChoices()+'<label><input type="checkbox" data-sides '+(sideEnabled?'checked':'')+'> Anpassa tillbehör efter skafferi och rester</label>') : '') +
      panel('sources','Receptkällor',sourceLabel,sourceOptions()) + '</div>'
  }
  function sourceOptions() { return `<fieldset><legend>Receptkällor</legend><select data-scope aria-label='Urval av recept'>${[['', 'Välj receptkällor'], ['newDinners', 'Nya recept'], ['mine', 'Mina recept'], ['fav', 'Endast favoriter'], ...collections.map((g, j) => [String(j), 'Samling · ' + escapeText(g.name)])].map(([key, label]) => option(key, scope, label)).join('')}</select><div ${scope ? 'hidden' : ''}>${sources.map((s, k) => `<label><input type="checkbox" data-source="${k}" ${checked[k] ? 'checked' : ''}>${s}</label>`).join('')}</div></fieldset><p class="sub">Vi frågar innan samma rätt planeras flera gånger.</p>` }
  function dayPicker() {
    const n = pickedDays.filter((yes, j) => yes && editableDay(j)).length
    return (
      '<fieldset class="dayPicker"><legend hidden>Vilka dagar vill du planera?</legend>' +
      '<div class="planCount"><b>Vilka dagar?</b><span>Portioner</span><div>' +
      '<button data-action="portionDown" aria-label="Färre portioner">−</button><b>'+people+'</b>' +
      '<button data-action="portionUp" aria-label="Fler portioner">+</button></div></div><div class="dayGrid">'  +
      days
        .map((day, j) => {
          const date = dateAt(j),
            available = editableDay(j)
          return (
            '<button data-action="pickDay' +
            j +
            '" aria-label="' +
            day +
            ' ' +
            date +
            (cooked[date] ? ' lagat' : '') +
            '" aria-pressed="' +
            (available && pickedDays[j]) +
            '" ' +
            (available ? '' : 'disabled') +
            '><span>' +
            day.slice(0, 3) +
            '</span><b>' +
            Number(date.slice(-2)) +
            '</b><span aria-hidden="true">' +
            (cooked[date]
              ? '✓'
              : !available
                ? '–'
                : pickedDays[j]
                  ? '✓'
                  : '○') +
            '</span></button>'
          )
        })
        .join('') +
      '</div><div class="row"><span role="status">' +
      n +
      (n === 1 ? ' middag' : ' middagar') +
      '</span>' +
      btn(
        'pickAll',
        n && days.every((_, j) => !editableDay(j) || pickedDays[j])
          ? 'Avmarkera alla'
          : 'Välj alla',
        'dayAll'
      ) +
      '</div>' +
      (!days.some((_, j) => editableDay(j))
        ? '<p class="sub">Inga dagar kvar. Välj nästa vecka.</p>'
        : '') +
      '</fieldset>'
    )
  }
  // Replay earlier reservations on copies. Only cooking ever consumes actual pantry lots.
  function availableStock(target, allowed, source = stock) {
    const remaining = new Map(source.filter(x=>!x.prepLot && componentIndex(x)<0 && usableLot(x,prefs?.allergy)).map((x) => [x.id, { ...x }]))
    const available = (ids) =>
      Array.from(remaining.values()).filter(
        (x) => x.q > 1e-8 && (!x.left || ids.includes(x.id))
      )
    for (const monday of Object.keys(weeks).sort()) {
      if (monday >= target) break
      if (shift(monday, 6) < today()) continue
      const w = weeks[monday]
      const inventory = supplies(available(w.confirmed || []))
      w.plan.forEach((k, j) => {
        const date = shift(monday, j)
        if (
          k == null ||
          !recipes[k] ||
          date < today() ||
          date >= target ||
          cooked[date]
        )
          return
        const { used } = allocate(
          k,
          dateCount(date, w.people),
          inventory,
          recipes,
          needs,
          date,
          true
        )
        for (const row of used) {
          if(row.prepared)continue
          const item = remaining.get(row.stockId)
          item.q -= row.amount / stockFactor(item)
        }
      })
    }
    return available(allowed)
  }
  const stockForWeek = (source = stock) =>
    availableStock(week, confirmed, source)

  function snapshot() {
    return {
      plan: plan.slice(),
      sideEnabled,
      originalsOnly: { ...originalsOnly },
      picks: structuredClone(picks),
      sunday,
      lateStart,
      people,
      mode,
      active: active.slice(),
      selected: selected.slice(),
      scheduled,
      prepDay,
      scope: activeScope,
      sources: activeSources.slice(),
      bought: [...bought],
      confirmed: confirmed.slice(),
    }
  }
  function loadWeek(date) {
    week = date
    const data = weeks[date] || defaults
    plan = data.plan?.slice() || []
    sunday = data.sunday || null
    mince = {
      value: '',
      unit: 'kg',
      all: false,
      stretch: false,
      ...sunday?.mince,
    }
    ballExcluded.clear()
    for (const id of sunday?.excludedBalls || []) ballExcluded.add(id)
    draftWeights = null
    lateStart = !!data.lateStart
    people = data.people
    mode = data.mode
    sideEnabled = data.sideEnabled !== false
    originalsOnly = { ...data.originalsOnly }
    selected = data.selected.slice()
    picks = Object.fromEntries(
      Object.entries(data.picks || {})
        .filter(([g, c]) => ingredientGroups.includes(g) && Array.isArray(c))
        .map(([g, c]) => [g, c.slice()])
    )

    prepDay = data.prepDay
    scheduled = data.scheduled || prepDay
    active = data.active?.slice() || []
    scope = activeScope = data.scope || ''
    activeSources = data.sources.slice()
    checked = activeSources.slice()
    bought = new Set(data.bought || [])
    confirmed = data.confirmed?.slice() || []
    carry = confirmed.slice()
    if(!plan.length && mode==='smart'){
      for(const x of stock)if((portionHistory(x)||componentIndex(x)>=0) && usableLot(x,prefs?.allergy) &&
        (!x.expiry || x.expiry>=date) && !carry.includes(x.id))carry.push(x.id)
    }
    resetDays()
  }
  function invalidate(test) {
    const clean = (date, meals) => {
      const kept = meals.map((k, j) =>
        k != null && test(k, shift(date, j)) ? null : k
      )
      return kept.some(Number.isInteger) ? kept : []
    }
    for (const [date, w] of Object.entries(weeks)) {
      w.plan = clean(date, w.plan)
      if (!w.plan.length) delete weeks[date]
    }
    plan = clean(week, plan)
    resetDays()
  }
  function weekNav() {
    if (previewWeek)
      return '<div class="row calendar"><b>' + weekTitle(week) + '</b></div>'
    return (
      '<div class="row calendar">' +
      '<button class="edit" data-action="earlier" aria-label="Föregående vecka">‹</button>' +
      '<b>' +
      weekTitle(week) +
      '</b>' +
      '<button class="edit" data-action="later" aria-label="Nästa vecka">›</button>' +
      '</div>' +
      (week === current ? '' : btn('currentWeek', 'Till den här veckan'))
    )
  }
  function nextAction() {
    return btn(
      'nextWeek',
      weeks[shift(current, 7)] ? 'Visa nästa vecka →' : 'Planera nästa vecka →',
      'cta'
    )
  }
  let fromPlanner = false
  const cookedTypes = [
    'Ugnsstekt nötkött',
    'Tillagad kyckling',
    'Stekt nötfärs',
  ]
  const roastNames = [
    'Rostbiff',
    'Kycklinglårfilé',
    'Nötfärs',
    'Köttbullar av nötfärs',
  ]
  const ballBase = [
    ['Nötfärs', 500, 'g'],
    ['Gul lök', 1, 'st'],
    ['Ägg', 1, 'st'],
    ['Ströbröd', 50, 'ml'],
    ['Mjölk', 100, 'ml'],
    ['Smör', 15, 'g'],
    ['Salt', 5, 'ml', 'tsk'],
    ['Svartpeppar', 2.5, 'ml', 'tsk'],
  ].map(([name, q, unit, measure]) => ({ name, q, unit, measure }))
  const ballMix = (grams) =>
    ballBase.map((x) => ({ ...x, q: (x.q * grams) / 500 }))
  const ballExcluded = new Set()
  const ballSafe = () =>
    !ballBase.some((x) => prefs?.avoid.includes(x.name)) &&
    !prefs?.allergy?.some(a=>ingredientRisks(ballBase).has(a))
  const batchOrder = {
    1: [100024, 100022, 100048, 100049, 100023],
    18: [100051, 100052, 100053, 100054, 100055, 100050],
  }
  function batchOptions(i) {
    const beef = i === 18
    const skip = beef ? mince.skipBeef : mince.skipChicken
    const ids = pickedRecipes()
      .filter((k) => meatIndex(k) === i)
      .sort((a, b) => batchOrder[i].indexOf(a) - batchOrder[i].indexOf(b))
    return (
      '<details class="ballOptions" data-fold="batch-' +
      i +
      '"><summary>' +
      (ids.length === 1
        ? 'Visa receptet'
        : 'Välj bland ' + ids.length + ' recept') +
      '</summary><p class="sub">' +
      (beef
        ? 'Koka grytbitarna en gång och spara skyn. Välj vilka rätter du vill ha under veckan.'
        : 'Välj rätter till samma ugnsstekta kyckling.') +
      ' Vi använder varje rätt högst en gång.</p>' +
      ids
        .map(
          (k) =>
            '<label><input type="checkbox" data-' +
            (beef ? 'beef' : 'chicken') +
            '="' +
            k +
            '" ' +
            ((skip || []).includes(k) ? '' : 'checked') +
            '>' +
            escapeText(recipes[k][0]) +
            '</label>'
        )
        .join('') +
      '</details>'
    )
  }
  function ballOptions() {
    if (draftWeights?.[3] == null) return ''
    const ids = pickedRecipes().filter((k) => meatIndex(k) === 3 && ballSafe())
    return (
      '<details class="ballOptions" data-fold="balls"><summary>Välj rätter med köttbullar</summary><p class="sub">Vi varierar såserna och varvar med dina andra huvudrätter. Avmarkera det du vill hoppa över.</p>' +
      (ids
        .map(
          (k) =>
            '<label><input type="checkbox" data-ball="' +
            k +
            '" ' +
            (ballExcluded.has(k) ? '' : 'checked') +
            '>' +
            escapeText(recipes[k][0]) +
            '</label>'
        )
        .join('') ||
        '<p>Inga rätter passar dina matval och receptkällor.</p>') +
      '</details>'
    )
  }
  const roastSteps = [
    'Krydda rostbiffen milt och ugnsstek den enligt anvisningen för köttbiten. Skiva den tvärs över fibrerna.',
    'Lägg alla kycklinglårfiléer i ett lager på en eller flera plåtar. Krydda milt och ugnsstek i 200 °C tills kycklingen är helt genomstekt. Skär i bitar och fördela efter antal portioner. Vänta med såser och kryddblandningar till middagsdagen.',
    'Bryn färsen i omgångar och smula den tills den är genomstekt. Spara den naturell till veckans rätter.',
    'Låt ströbrödet svälla i mjölken i 5 minuter. Riv löken och blanda med färs, ägg, salt och peppar. Rulla små köttbullar och stek dem helt igenom i smör. Kyl snabbt i små portioner. Vänta med såser och topping till middagen.',
  ]
  // Keep the four existing slot numbers stable for previously synced weeks.
  const prepDishes = []
  for (const d of Object.values(publishedDishes))
    if (d.prep) prepDishes[d.prep.index] ??= d
  const byPortion = (i) => !!prepDishes[i]?.prep.portion
  const prepGroup = (i) =>
    prepDishes[i]?.group || (i === 1 ? 'Kyckling' : 'Nötkött')
  const prepTitle = (i) =>
    escapeText(
      [
        'Ugnsstekt rostbiff',
        'Ugnsstekt kyckling',
        'Brynt nötfärs utan kryddor',
        'Köttbullar',
      ][i] || roastNames[i]
    )
  for (const d of offlineRecipes.map(extend).filter((d) => d.prep)) {
    const i = d.prep.index
    roastNames[i] = prepDishes[i]?.prep.label || d.prep.label
    roastSteps[i] = prepDishes[i]?.prep.how || d.prep.how
  }
  const shapes = [3, 4, 5]
  function sharedOptions() {
    const on = (i) => draftWeights?.[i] != null
    const mix = shapes.filter(on).length >= 2 && ballSafe()
    const sauce =
      on(17) &&
      !!prepDishes[7] &&
      eligible(checked).includes(prepDishes[7].id) &&
      !prepDishes[7].items.some((x) => prefs.avoid.includes(x.name))
    return {
      mix: mix && !!mince.mix,
      sauce: sauce && !!mince.sauce,
      canMix: mix,
      canSauce: sauce,
    }
  }
  function sharedControls() {
    const { mix, sauce, canMix, canSauce } = sharedOptions()
    return (
      (canMix
        ? '<label class="everyBall"><input type="checkbox" data-shared="mix" ' +
          (mix ? 'checked' : '') +
          '>En smet, flera former</label><p class="sub">Blanda en gång med lök, ägg, mjölk och ströbröd. Forma sedan ' +
          shapes
            .filter((i) => draftWeights[i] != null)
            .map((i) => prepTitle(i).toLowerCase())
            .join(' och ') +
          '.</p>'
        : '') +
      (canSauce
        ? '<label class="everyBall"><input type="checkbox" data-shared="sauce" ' +
          (sauce ? 'checked' : '') +
          '>Gör tomatsåsen klar i förväg</label><p class="sub">Tillsätt morot, tomat och vitlök till lökfärsen. På middagsdagen behöver du bara koka pasta och värma såsen.</p>'
        : '')
    )
  }
  const looseMince = [2, 6, 7, 17]
  function prepPreview(i) {
    const shared = sharedOptions()
    if (
      !looseMince.includes(i) ||
      looseMince.filter((j) => draftWeights?.[j] != null).length < 2
    )
      return prepHow(i, shared)
    const start =
      'Bryn all lös färs tillsammans tills den är genomstekt. Dela upp den innan du kryddar. '
    if (i === 2) return start + 'Spara den här delen naturell.'
    if (i === 6)
      return (
        start +
        'Smaksätt bara tacodelen med tacokrydda och vatten. Sjud tills det mesta av vätskan kokat in.'
      )
    if (i === 17 && !shared.sauce)
      return (
        start +
        'Vänd ner den här delen i stekt lök och smaka av med oregano och salt.'
      )
    return (
      start +
      'Fräs lök, vitlök och riven morot i olivolja. Tillsätt tomatpuré, krossade tomater, oregano och salt. Rör ner färsen till såsen och låt puttra i 20 minuter.'
    )
  }
  function prepHow(i, shared) {
    if (shared?.mix && shapes.includes(i))
      return (
        'Använd den gemensamma smeten. ' +
        [
          'Rulla små köttbullar.',
          'Forma ovala pannbiffar.',
          'Forma breda, platta hamburgerbiffar.',
        ][i - 3] +
        ' Stek i smör tills de är helt genomstekta.'
      )
    if (shared?.sauce && i === 17) return roastSteps[7]
    return roastSteps[i]
  }
  function preparedItems(i, amount, context = sunday) {
    if (context?.shared?.mix && shapes.includes(i)) return ballMix(amount)
    if (context?.shared?.sauce && i === 17) i = 7
    if (
      context?.pooled ||
      Object.values(context?.pools || {}).some((p) => p.selected.includes(i))
    ) {
      if (i === 15)
        amount =
          (amount * 125 * prepDishes[i].servings) / prepDishes[i].items[0].q
      if (i === 12 || i === 13)
        amount =
          125 *
          (context.n ??
            Object.values(context.pools).find((p) => p.selected.includes(i))
              .servings[i])
    }
    if (i === 3) return ballMix(amount)
    const dish = prepDishes[i]
    if (!dish) return [{ name: roastNames[i], unit: 'g', q: amount }]
    const { tail, count } = dish.prep
    const mix = tail ? dish.items.slice(-count) : dish.items.slice(0, count)
    const base = dish.prep.baseGrams || mix.find((x) => x.name === 'Nötfärs')?.q || dish.servings * 125
    return mix.map((x) => ({ ...x, q: (x.q * amount) / base }))
  }
  function prepList(i, amount, context = sunday) {
    return preparedItems(i, amount, context)
      .map(
        (x) =>
          fmt(x.measure ? x.q / 5 : x.q, x.measure || x.unit) +
          ' ' +
          escapeText(x.name.toLowerCase())
      )
      .join(' · ')
  }
  const prepQuantity = (i, amount) =>
    byPortion(i) ? fmt(amount / 125, 'portion') : fmt(amount, 'g')
  let sunday = null,
    draftWeights = null
  const prettyDate = (date) =>
    new Date(date).toLocaleDateString(lang.locale, {
      weekday: 'long',
      day: 'numeric',
      month: 'short',
      timeZone: 'UTC',
    })
  const meatIndex = (k) =>
    publishedDishes[k]?.prep
      ? publishedDishes[k].prep.index
      : publishedDishes[k]?.meatballs
        ? 3
        : cookedTypes.indexOf(publishedDishes[k]?.reuse?.name)
  const minceType = (i) => [2, 3, 4, 5, 6, 7, 16, 17].includes(i)
  let mince = { value: '', unit: 'kg', all: false, stretch: false }
  // Keys are stable Sunday preparation indices, never interchangeable cuts.
  const pools = [
    ['Kycklinglårfilé', [1, 8, 9]],
    ['Rostbiff', [0]],
    ['Ryggbiff', [10]],
    ['Högrev', [11]],
    ['Fläskfärs', [14]],
    ['Lax', [12, 13], 150, 200],
    ['Röda linser', [15], 62.5, 90],
    ['Grytbitar av nöt', [18]],
  ]
  const poolDraft = (key) => mince.pools?.[key] || { value: '', unit: 'kg' }
  function amountCard(key) {
    const meat = key === -1
    const name = meat ? 'Nötfärs' : pools[key][0]
    const entry = meat ? mince : poolDraft(key)
    const id = meat ? 'minceAmount' : 'pool' + key
    return `<div class="minceTotal">
      <div class="amountHead"><label for="${id}">${name}</label><span data-dinners></span></div>
      <div class="row amountControl"><button type="button" data-action="lessAmount" aria-label="Minska ${name} med 100 gram">−</button><input type="text" inputmode="decimal" autocomplete="off" enterkeyhint="done" maxlength="9" id="${id}" aria-describedby="${id}Help" ${meat ? 'data-mince' : 'data-pool="' + key + '"'} value="${escapeText(entry.value)}">
      <select aria-label="Enhet för ${name}" ${meat ? 'data-mince-unit' : 'data-pool-unit="' + key + '"'}>${['kg', 'g'].map((u) => option(u, entry.unit, u)).join('')}</select><button type="button" data-action="moreAmount" aria-label="Öka ${name} med 100 gram">+</button></div>
      <div class="amountHint" id="${id}Help"><span class="enteredAmount"></span><button type="button" class="resetAmount" data-action="resetAmount" hidden>Använd förslag</button></div>
      <div ${meat ? 'data-allocation' : 'data-pool-result="' + key + '"'} role="status"></div>
      ${meat ? '<label data-small-portions hidden><input type="checkbox" data-stretch ' + (mince.stretch ? 'checked' : '') + '>Tillåt mindre portioner än 125 g</label>' : ''}
    </div>`
  }
  function changeUnit(select) {
    const key = select.dataset.poolUnit
    const entry = key === undefined ? mince : poolDraft(key)
    let value = entry.value
    if (value.trim()) {
      try {
        const grams = minceTotal(entry)
        value = String(grams / (select.value === 'kg' ? 1000 : 1)).replace(
          '.',
          ','
        )
      } catch {
        // Let the user correct a unit selected by mistake (e.g. 2500 kg).
      }
    }
    const input = select
      .closest('.minceTotal')
      .querySelector('input[inputmode]')
    input.value = value
    if (key !== undefined) return updatePool(key, { value, unit: select.value })
    mince.value = value
    mince.unit = select.value
    showAllocation()
  }
  function updatePool(key, patch) {
    mince.pools = { ...mince.pools, [key]: { ...poolDraft(key), ...patch } }
    showAllocation()
  }
  function minceTotal(entry = mince, name = 'nötfärs') {
    if (!entry.value.trim()) return null
    const raw = entry.value
      .trim()
      .replace(/^(\d{1,2})[ \u00a0\u202f](\d{3})$/, '$1$2')
      .replace(',', '.')
    const grams = Number(raw) * (entry.unit === 'kg' ? 1000 : 1)
    if (
      !/^\d+(\.\d{1,3})?$/.test(raw) ||
      Math.abs(grams - Math.round(grams)) > 1e-6 ||
      grams < 1 ||
      grams > 30000
    )
      throw Error('Ange högst 30 kg ' + name.toLowerCase() + ' i hela gram.')
    return Math.round(grams)
  }
  function showAllocation() {
    if (!el.querySelector('.inlinePrep')) return
    const auto = !!mince.value.trim()
    const small = el.querySelector('[data-small-portions]')
    if (small) small.hidden = !auto
    let result = null,
      problem = ''
    if (draftWeights?.some((q) => q != null)) {
      try {
        result = buildSunday(pickedRecipes())
      } catch (e) {
        problem = e.message
      }
    }
    const weights = result?.weights || draftWeights || []
    for (const panel of el.querySelectorAll('.inlinePrep')) {
      const indices = [...panel.querySelectorAll('[data-roast]:checked')].map(
        (x) => +x.dataset.roast
      )
      const totals = new Map()
      for (const i of indices) {
        const key = pools.findIndex(([, ids]) => ids.includes(i))
        const name = minceType(i) ? 'Nötfärs' : pools[key]?.[0] || roastNames[i]
        const fixed = minceType(i)
          ? auto || (i === 3 && mince.all)
          : !!poolDraft(key).value.trim()
        const amount = weights[i]
        const display =
          byPortion(i) && !fixed
            ? (amount / 125) * (pools[key][2] || 125)
            : amount
        totals.set(name, (totals.get(name) || 0) + display)
        const field = panel.querySelector('[data-weight="' + i + '"]')
        if (field) {
          field.disabled = fixed
          field.closest('label').hidden = fixed
          if (document.activeElement !== field) field.value = amount
        }
        const label = panel.querySelector('[data-prep-list="' + i + '"]')
        if (label) label.innerHTML = result ? prepList(i, amount, result) : ''
      }
      const note = panel.querySelector('[data-problem]')
      if (note) note.textContent = problem
      const manual = panel.querySelector('.manualWeights')
      if (manual)
        manual.hidden =
          manual.querySelectorAll('label:not([hidden])').length < 2 &&
          !indices.some((i) => mince.suggest?.[i] === false)
      for (const input of panel.querySelectorAll('[data-pool],[data-mince]')) {
        const key = input.dataset.pool
        const entry = key === undefined ? mince : poolDraft(key)
        const name = key === undefined ? 'Nötfärs' : pools[key][0]
        const q = totals.get(name)
        const card = input.closest('.minceTotal')
        const members = indices.filter((i) =>
          key === undefined ? minceType(i) : pools[key][1].includes(i)
        )
        const dinners = Object.values(result?.slots || {}).filter((k) =>
          members.includes(meatIndex(k))
        ).length
        card.querySelector('[data-dinners]').textContent = dinners
          ? dinners + (dinners === 1 ? ' middag' : ' middagar')
          : ''
        const manual = members.some((i) => mince.suggest?.[i] === false)
        const entered = entry.value.trim()
        const formatted =
          q && !problem
            ? fmt(q / (entry.unit === 'kg' ? 1000 : 1), '').trim()
            : ''
        input.placeholder = formatted || 'Ange mängd'
        card.querySelector('.enteredAmount').textContent = entered
          ? 'Angivet · ' + entered + ' ' + entry.unit
          : formatted
            ? (manual ? 'Egen fördelning' : 'Förslag') +
              ' · ' +
              formatted +
              ' ' +
              entry.unit
            : 'Ange totalvikt'
        card.querySelector('.resetAmount').hidden = !entered && !manual
        const part = key === undefined ? result?.split : result?.pools?.[key]
        const status = card.querySelector('[role=status]')
        status.textContent = part?.spare
          ? 'I menyn ' + fmt(q, 'g') + ' · ' + fmt(part.spare, 'g') + ' över'
          : part?.people
            ? fmt(Math.round(part.used / part.people), 'g') +
              ' per person och middag'
            : ''
      }
    }
  }
  function minceOverview(rows) {
    const portions = rows.filter((r) => minceType(r.i))
    if (!portions.length) return ''
    const amount = (i) =>
      portions.filter((r) => r.i === i).reduce((s, r) => s + r.raw, 0)
    const total = portions.reduce((s, r) => s + r.raw, 0)
    const spare = sunday.split && sunday.mince?.value
      ? Math.max(0, sunday.split.used + sunday.split.spare - total) : 0
    const kinds = [...new Set(portions.map((r) => r.i))]
    const browned = looseMince.filter((i) => amount(i))
    const brown = browned.reduce((sum, i) => sum + amount(i), 0)
    const mixed = shapes.reduce((s, i) => s + amount(i), 0)
    const sauce = amount(7) + (sunday.shared?.sauce ? amount(17) : 0)
    const batchButton = (indices, id, title) =>
      today() === prepDate() &&
      indices.filter((i) => amount(i) && !sunday.done?.[i]).length > 1
        ? btn('doneRoast' + id, title, 'cta')
        : ''
    return (
      '<div class="batch"><h2>Fördela ' +
      fmt(total, 'g') +
      ' nötfärs</h2><p>' +
      kinds
        .map((i) => prepTitle(i) + ' · ' + fmt(amount(i), 'g'))
        .join('<br>') +
      '</p>' +
      (spare
        ? '<p>' +
          fmt(spare, 'g') +
          ' blir över. Frys in separat.</p>'
        : '') +
      '<ol><li>Väg upp råvarorna innan du börjar.</li>' +
      (sunday.shared?.mix && mixed
        ? '<li><b>En smet · ' +
          fmt(mixed, 'g') +
          ' nötfärs</b><p>' +
          prepList(3, mixed) +
          '</p>Låt ströbrödet svälla i mjölken i fem minuter. Riv löken och blanda med färs, ägg, salt och peppar. Dela smeten efter vikt innan du formar och steker i smör. ' +
          shapes
            .filter((i) => amount(i))
            .map(
              (i) => prepTitle(i) + ' ' + fmt((100 * amount(i)) / mixed, '%')
            )
            .join(' · ') +
          batchButton(shapes, 90, 'Alla biffar och bullar är klara') +
          '</li>'
        : '') +
      (brown
        ? '<li><b>Bryn ' +
          fmt(brown, 'g') +
          ' nötfärs</b> i omgångar tills den är genomstekt. Krydda inte ännu.' +
          (browned.length > 1
            ? ' Dela den stekta färsen efter råvikterna ovan.'
            : '') +
          '</li>'
        : '') +
      (amount(2)
        ? '<li>Lägg undan ' +
          fmt(amount(2), 'g') +
          ' (råvikt) naturell. Smaksätt först på middagsdagen.</li>'
        : '') +
      (amount(6)
        ? '<li><b>Tacofärs · ' +
          fmt(amount(6), 'g') +
          '</b><p>' +
          prepList(6, amount(6)) +
          '</p>' +
          (prepDishes[6].items.some((x) => x.name === 'Tacokrydda')
            ? 'Rör ner tacokrydda och vatten i tacodelen. Sjud tills det mesta av vätskan kokat in.'
            : escapeText(roastSteps[6])) +
          '</li>'
        : '') +
      (sauce
        ? '<li><b>En köttfärssås · ' +
          fmt(sauce, 'g') +
          ' nötfärs</b><p>' +
          prepList(7, sauce) +
          '</p>' +
          'Fräs hackad lök, vitlök och riven morot i olivolja. Rör ner tomatpuré, krossade tomater, oregano och salt. Tillsätt den brynta färsen till såsen och låt puttra i 20 minuter.' +
          (amount(7) && amount(17) && sunday.shared?.sauce
            ? ' Dela upp till pastarätterna enligt råvikterna nedan.'
            : '') +
          batchButton([7, 17], 91, 'Hela såsen är klar') +
          '</li>'
        : '') +
      (amount(16)
        ? '<li>Förbered degen först så att den kan vila medan du formar resten.</li>'
        : '') +
      (!sunday.shared?.mix && kinds.some((i) => [3, 4, 5].includes(i))
        ? '<li>Forma och genomstek ' +
          kinds
            .filter((i) => [3, 4, 5].includes(i))
            .map(prepTitle)
            .join(', ')
            .toLowerCase() +
          ' enligt stegen nedan.</li>'
        : '') +
      (!sunday.shared?.sauce && amount(17)
        ? '<li><b>Lökfärs · ' +
          fmt(amount(17), 'g') +
          '</b><p>' +
          prepList(17, amount(17)) +
          '</p>Fräs hackad lök i olivolja. Vänd ner den avdelade färsen och smaka av med oregano och salt.</li>'
        : '') +
      '<li>Kyl den tillagade maten snabbt i små portioner. Märk varje förpackning med rätt och dag. Frys in portionerna för tisdag och senare.</li></ol></div>'
    )
  }
  const prepDate = () => sunday?.start || shift(week, sunday?.day === 'Lördag' ? -2 : -1)
  // Use only recipes with a compatible prepared version. A roast substitution
  // is never inferred just because another cut of beef is on the menu.
  function prepAllowed(k,i,shared) {
    if(!prefs?.allergy?.length)return true
    if(i<0 || blocked(k))return false
    const d=publishedDishes[k]
    const ingredients=preparedItems(i,500,{shared})
    const steps=d.prep?.steps || d.meatballs?.steps || d.reuse?.steps || []
    const risks=ingredientRisks([...ingredients,...(d.meatballs?.sides || [])],[],[prepHow(i,shared),...steps].filter(Boolean))
    return !prefs.allergy.some(a=>risks.has(a))
  }
  function taskType(k) {
    if(k==null || blocked(k))return -1
    const i=meatIndex(k)
    if(i<0 || !prepAllowed(k,i) || prefs.avoid.includes(roastNames[i]))return -1
    if(i===0 && ingredientOf(k)?.cut!=='Rostbiff')return -1
    if(i===3 && (!ballSafe() || ingredientOf(k)?.cut!=='Nötfärs'))return -1
    return i
  }
  function taskGrams(k,j,n=dateCount(dateAt(j))) {
    const d=publishedDishes[k], i=meatIndex(k)
    if(byPortion(i))return 125*n
    const item=minceType(i)?d.items.find(x=>x.name==='Nötfärs'):d.items[0]
    return item?.unit==='g'?Math.round(n*item.q/d.servings):125*n
  }
  function prepGroups() {
    const groups=new Map()
    plan.forEach((k,j)=>{
      if(!plannedDay(j) || sundayFor(k,dateAt(j))?.savedLot)return
      const i=taskType(k)
      if(i<0)return
      if(!groups.has(i))groups.set(i,[])
      groups.get(i).push(j)
    })
    return groups
  }
  function menuBatch(slots,day,previous) {
    const weights=roastNames.map(()=>null)
    for(const [j,k] of Object.entries(slots)){
      const i=meatIndex(k)
      weights[i]=(weights[i]||0)+taskGrams(k,+j)
    }
    const done=previous?.done
    if(done)for(const [i,q] of Object.entries(done))weights[i]=q
    if(!Object.keys(slots).length&&!done)return null
    const start=previous?.done ? previous.start : (week<=today()?today():undefined)
    return {fromMenu:true,slots,weights,day,done,start,prepared:previous?.prepared,shared:done?previous.shared:{mix:shapes.filter(i=>weights[i]).length>1&&ballSafe(),sauce:false}}
  }
  function weekPrep(batches){
    if(week<current)return ''
    const t=(sv,en)=>lang.en?en:sv
    const editable=mode==='smart'&&!active.length&&(!sunday||sunday.fromMenu)&&!sunday?.done
    const rows=sundayRows(week,{plan,sunday,people})
    const groups=editable?prepGroups():new Map()
    const legacy=!sunday&&active.length
    if(!editable)plan.forEach((k,j)=>{
      if(k==null)return
      const row=rows.find(r=>r.date===dateAt(j))
      if(!row && !(legacy && batches[j]>0 && active.includes(mainOf(k))))return
      const i=row?.i??mainOf(k)
      if(!groups.has(i))groups.set(i,[])
      groups.get(i).push(j)
    })
    if(!groups.size)return ''
    const dates=[...groups.values()].flat()
    const selected=j=>!editable||sunday?.slots[j]===plan[j]
    const count=dates.filter(selected).length
    const done=[...groups.keys()].filter(i=>sunday?.done?.[i]).length
    const complete=done===groups.size
    const meals=n=>n+t(n===1?' middag':' middagar',n===1?' meal':' meals')
    const summary=done
      ? meals(count)+' · '+(complete?t('Klart','Completed'):done+t(' av ',' of ')+groups.size+t(' uppgifter klara',' tasks done'))
      : count?meals(dates.length)+' · '+count+t(count===1?' vald':' valda',' selected')
      : meals(dates.length)+' · '+groups.size+t(' förslag',groups.size===1?' suggestion':' suggestions')
    const action=complete?t('Visa förberedda middagar','View prepared meals'):
      done?t('Fortsätt förbereda','Continue preparation'):t('Börja förbereda','Start meal prep')
    const choice=(key,text,on)=>editable
      ? '<label class="taskChoice"><input type="checkbox" data-task="'+key+'" '+(on?'checked':'')+'><span>'+text+'</span></label>'
      : '<div class="taskChoice"><span>'+text+'</span></div>'
    const tasks=[...groups].map(([i,indices])=>{
      const chosen=indices.filter(selected)
      const included=chosen.length?chosen:indices
      const group=rows.filter(r=>r.i===i)
      const amount=included.reduce((sum,j)=>{
        const row=group.find(r=>r.date===dateAt(j))
        return sum+(legacy?batches[j]:(row?.done&&sunday?.fromMenu&&row.reservedRaw)||row?.raw||taskGrams(plan[j],j))
      },0)
      const n=included.reduce((sum,j)=>sum+dateCount(dateAt(j)),0)
      const title=legacy?mains[i]:prepTitle(i)
      const qty=legacy||group[0]?.pooled||!byPortion(i)?fmt(amount,'g')+' · ':''
      const status=done?'<small class="taskState" translate="no">'+(sunday.done[i]?
        t('✓ Klart','✓ Completed'):t('Återstår','Remaining'))+'</small>':''
      const ingredient=legacy?escapeText(needs(plan[included[0]])[0].name):prepList(i,amount,{...sunday,n})
      const showIngredients=legacy||ingredient.includes(' · ')||!ingredient.startsWith(qty.split(' · ')[0]+' ')
      const meal=j=>img(plan[j],true)+'<span><small>'+days[j]+'</small><b>'+escapeText(recipes[plan[j]][0])+'</b></span>'
      const single=indices.length===1
      const heading=(single?'<span class="prepMeal">'+meal(indices[0])+'</span>':'')+
        '<b>'+title+'</b><small>'+qty+fmt(n,'portion')+'</small>'+status
      return '<div class="prepTask">'+choice('all'+i,heading,chosen.length>0)+
        (single?'':indices.map(j=>choice('one'+j,'<span class="prepMeal">'+meal(j)+'</span>',selected(j))).join(''))+
        (showIngredients?'<small class="prepIngredients">'+ingredient+'</small>':'')+'</div>'
    }).join('')
    const schedule=editable&&week>today()?'<div class="prepDays">'+['Lördag','Söndag'].map((d,i)=>
      '<button data-action="taskDay'+i+'" aria-pressed="'+(scheduled===d)+'" '+(shift(week,i-2)<today()?'disabled':'')+'>'+d+'</button>').join('')+'</div>':''
    return '<div class="planningPanels taskPanel"><details class="planFold" data-fold="tasks"><summary>'+
      icon('M4 10h16v7a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3zM2 13h2m16 0h2M3 7h18m-12 0V4h6v3')+
      '<span translate="no">'+t('Förbered i förväg','Prepare ahead')+'<small>'+summary+'</small></span></summary>'+
      '<div class="foldBody">'+schedule+tasks+
      (!count?'<p class="sub" translate="no">'+t('Starta med alla förslag eller välj middagar ovan.','Start with all suggestions or select meals above.')+'</p>':'')+
      btn('prep','<span translate="no">'+action+'</span>','cta')+'</div></details></div>'
  }
  function saveTasks(key,day=scheduled){
    if(page!=='week'||mode!=='smart'||sunday?.done||sunday&&!sunday.fromMenu)return
    if(!user)return invite()
    if(week>today() && shift(week,day==='Lördag'?-2:-1)<today())day='Söndag'
    const slots={...sunday?.slots}
    if(key){
      const index=Number(key.slice(3))
      const dates=key.startsWith('all')?prepGroups().get(index):[index]
      if(!dates?.length||dates.some(j=>!plannedDay(j)||taskType(plan[j])<0))return
      const remove=dates.some(j=>slots[j]===plan[j])
      for(const j of dates)if(remove)delete slots[j];else slots[j]=plan[j]
    }
    scheduled=prepDay=day
    sunday=menuBatch(slots,day,sunday)
    reconcileShopping()
    save()
    draw()
  }
  function inlinePrep(group) {
    if (mode !== 'smart') return ''
    const allowed = availablePrep(pickedRecipes())
    const choices = roastNames
      .map((name, i) => i)
      .filter((i) => allowed[i] && prepGroup(i) === group)
    if (!choices.length) return '<p class="sub">Lagas på middagsdagen.</p>'
    const on = (i) => draftWeights?.[i] != null
    const more = choices.filter(
      (i) =>
        !on(i) &&
        ((group === 'Kyckling' && choices.some(on)) ||
          (choices.length > 4 &&
            (minceType(i)
              ? ![2, 3].includes(i)
              : !picks[group]?.length && i !== 18)))
    )
    const primary = choices.filter((i) => !more.includes(i))
    const heading =
      week <= current
        ? 'Förbered på ' + prepDay.toLowerCase() + ' inför nästa vecka'
        : 'Förbered på ' + prepDay.toLowerCase() + ' · ' +
          prettyDate(shift(week, prepDay==='Lördag'?-2:-1)).replace(/^\S+ /, '')
    return (
      '<div class="inlinePrep" data-for="' +
      group +
      '"><small>' +
      escapeText(picks[group]?.length === 1 ? picks[group][0] : group) +
      '</small><br><b>' +
      heading +
      '</b><p class="sub">' +
      (group === 'Fisk'
        ? 'Förbered sås eller tillbehör. Laga laxen på middagsdagen.'
        : 'Välj vad du vill göra i förväg.') +
      '</p>' +
      (choices.some(minceType) ? sharedControls() : '') +
      (choices.filter((i) => looseMince.includes(i) && on(i)).length > 1
        ? '<p class="batch"><b>Bryn färsen en gång</b><br>Vi delar upp den före kryddningen. Köttbullar och biffar formas separat.</p>'
        : '') +
      [...primary, ...more]
        .map((i) => {
          const title = prepTitle(i)

          return (
            (i === more[0]
              ? weightPanel(group, choices) +
                '<details class="morePrep" data-fold="more-' +
                group +
                '"><summary>Fler förberedelser (' +
                more.length +
                ')</summary>'
              : '') +
            '<div class="prepOption"><div class="row"><label><input type="checkbox" data-roast="' +
            i +
            '" ' +
            (on(i) ? 'checked' : '') +
            '>' +
            title +
            '</label>' +
            '</div>' +
            (on(i)
              ? '<details class="prepHow" data-fold="how-' +
                i +
                '"><summary>Så gör du</summary><p class="sub" data-prep-list="' +
                i +
                '">' +
                prepList(i, draftWeights[i], { shared: sharedOptions() }) +
                '</p><p>' +
                escapeText(prepPreview(i)) +
                '</p></details>' +
                (batchOrder[i] ? batchOptions(i) : '') +
                (i === 3
                  ? '<label class="everyBall"><input type="checkbox" data-allballs ' +
                    (mince.all ? 'checked' : '') +
                    '>Köttbullar alla valda dagar</label>' +
                    ballOptions()
                  : '')
              : '') +
            '</div>'
          )
        })
        .join('') +
      (more.length ? '</details>' : weightPanel(group, choices)) +
      '<label class="sameDay"><input type="checkbox" data-sameday="' +
      group +
      '" ' +
      (!choices.some(on) ? 'checked' : '') +
      '>' +
      (choices.some(on)
        ? 'Laga allt på middagsdagen i stället'
        : 'Laga på middagsdagen') +
      '</label></div>'
    )
  }
  function weightPanel(group, choices) {
    const active = choices.filter((i) => draftWeights?.[i] != null)
    if (!active.length) return ''
    return (
      '<div class="weightPanel"><div class="amountTitle">Hur mycket vill du förbereda?</div>' +
      (active.some(minceType) ? amountCard(-1) : '') +
      pools
        .map(([, ids], key) =>
          active.some((i) => ids.includes(i)) ? amountCard(key) : ''
        )
        .join('') +
      '<details class="manualWeights" data-fold="weights-' +
      group +
      '"><summary>Fördela själv per rätt</summary>' +
      active
        .filter((i) => !byPortion(i))
        .map(
          (i) =>
            '<label class="weightLine">' +
            prepTitle(i) +
            '<input type="number" inputmode="numeric" min="1" max="30000" data-weight="' +
            i +
            '" aria-label="' +
            prepTitle(i) +
            ' i gram" value="' +
            Number(draftWeights[i]) +
            '"> g</label>'
        )
        .join('') +
      '</details><p data-problem role="status"></p></div>'
    )
  }
  function prepChoices(i, ids) {
    return (
      i === 0 && picks['Nötkött']?.length ? roastAlternatives() : ids
    ).filter(
      (k) =>
        meatIndex(k) === i &&
        !prefs.avoid.includes(roastNames[i]) &&
        (i !== 1 || !(mince.skipChicken || []).includes(k)) &&
        (i !== 18 || !(mince.skipBeef || []).includes(k)) &&
        (i !== 3 || (ballSafe() && !ballExcluded.has(k)))
    )
  }
  function buildSunday(ids) {
    const choices = draftWeights.map((q, i) => prepChoices(i, ids))
    const types = draftWeights
      .map((q, i) => (q == null ? -1 : i))
      .filter((i) => i >= 0)
    if (!types.length) throw Error('Välj minst en förberedelse.')
    for (const i of types) {
      if (
        !Number.isInteger(draftWeights[i]) ||
        draftWeights[i] <= 0 ||
        draftWeights[i] > 30000
      )
        throw Error('Ange 1–30 000 hela gram för ' + roastNames[i] + '.')
      if (!choices[i].length)
        throw Error(
          'Inga recept för ' +
            roastNames[i] +
            ' passar ditt urval. Kontrollera receptkällor och matval.'
        )
    }
    const minceTypes = types.filter(minceType)
    const total = minceTypes.length ? minceTotal() : null
    const all = !!(mince.all && types.includes(3))
    const auto = total != null || all
    const suggested = (i) => mince.suggest?.[i] && !sunday?.done?.[i]
    const left = draftWeights.map((q, i) =>
        sunday?.done?.[i] && q != null ? Math.min(q, sunday.done[i]) : q
      ),
      slots = {},
      used = roastNames.map(() => 0)
    for (const i of types) {
      const recent = weeks[shift(week, -7)]?.plan || []
      choices[i].sort(
        (a, b) =>
          ratings[b] - ratings[a] ||
          Number(recent.includes(a)) - Number(recent.includes(b))
      )
    }
    for (const i of types.filter((i) => batchOrder[i])) {
      const preferred = batchOrder[i]
      choices[i].sort(
        (a, b) =>
          (ratings[b] || 0) - (ratings[a] || 0) ||
          Number((weeks[shift(week, -7)]?.plan || []).includes(a)) -
            Number((weeks[shift(week, -7)]?.plan || []).includes(b)) ||
          preferred.indexOf(a) - preferred.indexOf(b)
      )
    }
    const open = days
      .map((_, j) => j)
      .filter((j) => pickedDays[j] && editableDay(j))
    // Give each chosen meat a dinner before repeating. Reserve small dinners for smaller batches.
    const selectedDays = open.slice()
    // Leave room for each selected ingredient which the batch cannot supply.
    const reservedKeys = new Set(types.map((i) => slotKey(choices[i][0])))
    // Specific dinners outside the batch need their own days.
    const manual = []
    const freshDays = manual.length + requested().filter(key =>
      !reservedKeys.has(key) && !manual.some(k=>preferenceKey(k)===key)).length
    if (freshDays + types.length > open.length)
      throw Error(
        'Välj fler dagar eller färre förberedelser så att alla råvaror får plats.'
      )
    if (all && (types.length !== 1 || freshDays))
      throw Error('Välj bara köttbullar för att ha dem varje dag.')
    if (all && choices[3].length < open.length)
      throw Error(
        'Bara ' +
          choices[3].length +
          ' olika köttbullsrätter passar. Välj färre dagar eller fler recept.'
      )
    if (
      types.includes(2) &&
      types.includes(6) &&
      !types.includes(7) &&
      !types.includes(17)
    )
      choices[2].sort((a, b) => Number(b === 100026) - Number(a === 100026))
    else if (types.includes(2) && types.includes(17))
      choices[2].sort((a, b) => Number(b === 7) - Number(a === 7))
    const required = all
      ? open.reduce((n, j) => n + dateCount(dateAt(j)), 0)
      : 0
    const budget = total ?? required * 125
    const minimum = total && mince.stretch ? 60 : 125
    if (all && budget < required * minimum)
      throw Error(
        'För alla dagar behövs ' +
          fmt(required * minimum, 'g') +
          '. ' +
          (mince.stretch
            ? 'Välj färre dagar eller öka mängden.'
            : 'Öka mängden eller tillåt mindre portioner.')
      )
    let remainingMince = budget
    const groups = {}
    const poolByIndex = {}
    pools.forEach(([name, indices, rate = 125, cap = 175], key) => {
      const selected = indices.filter((i) => types.includes(i))
      if (!selected.length) return
      const grams = minceTotal(poolDraft(key), name)
      if (!grams) return
      const part = (groups[key] = {
        name,
        selected,
        rate,
        cap,
        grams,
        left: grams,
        servings: {},
        dinners: 0,
      })
      for (const i of selected) poolByIndex[i] = part
    })
    // Unedited amounts grow with the assigned dinners, including guest portions.
    for (const i of types)
      if (suggested(i) && !(auto && minceType(i)) && !poolByIndex[i]) {
        left[i] = 30000
        if (i === 3 && !all) choices[i] = choices[i].slice(0, 3)
      }

    const queue = types.slice().sort((a, b) => left[a] - left[b])
    if (auto || Object.keys(groups).length)
      open.sort((a, b) => dateCount(dateAt(a)) - dateCount(dateAt(b)))
    // Give each selected preparation one dinner, then use explicit amounts
    // before growing the automatically estimated batches.
    const queuePriority = (i) =>
      !used[i]
        ? 0
        : poolByIndex[i] || (auto && minceType(i)) || !suggested(i)
          ? 1
          : 2
    while (queue.length && open.length > freshDays) {
      queue.sort((a, b) => queuePriority(a) - queuePriority(b))
      const i = queue.shift()
      const shared = auto && minceType(i)
      const pool = poolByIndex[i]
      const rate = pool?.rate ?? (shared ? minimum : 125)
      const pos = open.findIndex(
        (j) =>
          dateCount(dateAt(j)) * rate <=
          (pool?.left ?? (shared ? remainingMince : left[i]))
      )
      if (pos < 0) continue
      const j = open.splice(pos, 1)[0]
      if (pool) pool.left -= dateCount(dateAt(j)) * rate
      else if (shared) remainingMince -= dateCount(dateAt(j)) * rate
      else left[i] -= dateCount(dateAt(j)) * 125
      slots[j] = choices[i][used[i]++]
      if (used[i] < choices[i].length) queue.push(i)
    }
    // Space meatball dinners across selected days, preserving guest portion counts.
    if (types.includes(3)) {
      const sizes = new Set(selectedDays.map((j) => dateCount(dateAt(j))))
      for (const size of sizes) {
        const dates = selectedDays.filter((j) => dateCount(dateAt(j)) === size)
        const meals = dates.map((j) => slots[j]).filter((k) => k != null)
        const balls = meals.filter((k) => meatIndex(k) === 3)
        if (!balls.length) continue
        const others = meals.filter((k) => meatIndex(k) !== 3)
        for (const j of dates) delete slots[j]
        balls.forEach((id, n) => {
          const pos =
            balls.length === 1
              ? 0
              : Math.round((n * (dates.length - 1)) / (balls.length - 1))
          slots[dates[pos]] = id
        })
        const rest = dates.filter((j) => slots[j] == null)
        others.forEach((id, n) => {
          slots[rest[Math.floor((n * rest.length) / others.length)]] = id
        })
      }
    }
    const missing = types.find((i) => !used[i])
    if (poolByIndex[missing])
      throw Error(
        'Mängden ' +
          poolByIndex[missing].name.toLowerCase() +
          ' räcker inte för alla val. Öka mängden eller välj färre förberedelser.'
      )
    if (missing != null && auto && minceType(missing))
      throw Error(
        'Färsen räcker inte till alla val. Öka mängden, välj färre förberedelser eller justera portionsstorleken.'
      )
    if (missing != null)
      throw Error(
        'Ingen hel middag ryms för ' +
          roastNames[missing] +
          '. Välj fler dagar eller öka mängden till minst 125 g per person.'
      )
    const weights = draftWeights.slice()
    for (const i of types)
      if (suggested(i) && !(auto && minceType(i)) && !poolByIndex[i])
        weights[i] = 30000 - left[i]
    let split = null
    if (auto) {
      const servings = {}
      let n = 0,
        dinners = 0
      for (const [j, k] of Object.entries(slots)) {
        const i = meatIndex(k)
        if (!minceType(i)) continue
        const size = dateCount(dateAt(+j))
        servings[i] = (servings[i] || 0) + size
        n += size
        dinners++
      }
      const used = Math.min(budget, n * 175)
      let grams = used,
        portions = n
      for (const i of minceTypes) {
        weights[i] = Math.round((grams * servings[i]) / portions)
        grams -= weights[i]
        portions -= servings[i]
        if (sunday?.done?.[i] && weights[i] !== sunday.done[i])
          throw Error('Mängden för en redan tillagad sats kan inte ändras.')
      }
      split = { used, spare: budget - used, servings, people: n, dinners }
    }
    for (const [j, id] of Object.entries(slots)) {
      const i = meatIndex(id),
        part = poolByIndex[i]
      if (!part) continue
      part.servings[i] = (part.servings[i] || 0) + dateCount(dateAt(+j))
      part.dinners++
    }
    for (const part of Object.values(groups)) {
      let n = Object.values(part.servings).reduce((a, b) => a + b, 0)
      let grams = Math.min(part.grams, n * part.cap)
      part.spare = part.grams - grams
      for (const i of part.selected) {
        weights[i] = Math.round((grams * part.servings[i]) / n)
        grams -= weights[i]
        n -= part.servings[i]
        if (sunday?.done?.[i] && weights[i] !== sunday.done[i])
          throw Error('En redan tillagad sats kan inte ändras.')
      }
    }
    const shared = sharedOptions()
    for (const i of types)
      if (sunday?.done?.[i]) {
        if (
          (shapes.includes(i) && !!sunday.shared?.mix !== shared.mix) ||
          (i === 17 && !!sunday.shared?.sauce !== shared.sauce)
        )
          throw Error('En redan tillagad sats kan inte ändras.')
      }
    return {
      weights,
      split,
      pools: groups,
      shared,
      mince: {
        ...mince,
        pools: Object.fromEntries(
          Object.keys(groups).map((key) => [key, poolDraft(key)])
        ),
      },
      slots,
      excludedBalls: [...ballExcluded],
    }
  }
  function sundayRows(start, w, includePending=false) {
    if (!w?.sunday) return []
    const { weights, slots } = w.sunday
    const planned = { ...w.sunday.split?.servings }
    for (const part of Object.values(w.sunday.pools || {}))
      Object.assign(planned, part.servings)
    // Prefer exact dates. Fall back to the old ID-only format for previously moved meals.
    const dated = Object.entries(slots).every(([j,k]) => w.plan[j] === k)
    const reserved = Object.values(slots)
    const limits = weights.map((q, i) => Math.min(q, w.sunday.done?.[i] || q))
    const rows = []
    for (const [j, k] of w.plan.entries()) {
      if (k == null) continue
      const i = meatIndex(k),
        idx = reserved.indexOf(k)
      if (i < 0 || idx < 0 || !prepAllowed(k,i,w.sunday.shared) || (dated && slots[j] !== k)) continue
      const date = shift(start, j),
        n = dateCount(date, w.people)
      const needed =
        rows.filter((r) => r.i === i).reduce((s, r) => s + r.n, 0) + n
      const raw=w.sunday.fromMenu ? taskGrams(k,j,n) : 0
      let covered = n
      if (w.sunday.fromMenu && w.sunday.done?.[i]) {
        const used = rows.filter(r=>r.i===i).reduce((sum,r)=>sum+r.reservedRaw,0)
        const available = Math.min(limits[i]-used, w.sunday.prepared?.[j] ?? raw)
        if (available <= 0) continue
        covered = n * Math.min(1, available/raw)
      } else if(w.sunday.fromMenu ? rows.filter(r=>r.i===i).reduce((sum,r)=>sum+r.raw,raw)>limits[i] : planned[i] ? needed > planned[i] : needed * 125 > limits[i]) continue
      reserved.splice(idx, 1)
      rows.push({
        date,
        i,
        n,
        k,
        prep: w.sunday.start || shift(start, w.sunday.day === 'Lördag' ? -2 : -1),
        raw, covered, reservedRaw:covered===n ? raw : raw*covered/n,
        shared: w.sunday.shared,
        pooled: !!planned[i],
        done: !!w.sunday.done?.[i],
        freeze: w.sunday.start ? date>shift(w.sunday.start,1) : j > 0 || w.sunday.day === 'Lördag',
        thaw: shift(date, -1),
      })
    }
    if(!w.sunday.fromMenu)for (const i of roastNames.keys()) {
      const group = rows.filter((r) => r.i === i)
      let count = group.reduce((sum, r) => sum + r.n, 0),
        grams = planned[i]
          ? Math.round((limits[i] * count) / planned[i])
          : Math.min(limits[i], count * (i >= 3 ? 125 : 175))
      for (const row of group) {
        row.raw = Math.round((grams * row.n) / count)
        count -= row.n
        grams -= row.raw
      }
    }
    if(!includePending && rows.some(r=>!r.done)){
      const assigned=new Set(savedReservations().map(r=>r.date))
      return rows.filter(r=>r.done||!assigned.has(r.date))
    }
    return rows
  }
  // Saved packages stay in inventory until cooking. Recompute reservations in
  // date order so both devices reach the same result after a move or swap.
  // A prepared component is not a finished dish. Never match a whole
  // dinner by substring, or treat a plain pack of raw mince as browned.
  function componentIndex(x){
    if(!x.left && !['fridge','freezer'].includes(x.storage))return -1
    if(!['portion','g','kg'].includes(x.unit))return -1
    const name=foodKey(x.name)
    if(/^(?:stekta |tillagade |cooked )?(?:kottbullar|meatballs)$/.test(name))return 3
    return /^(?:brynt notfars|stekt notfars|browned beef mince|browned ground beef)$/.test(name)?2:-1
  }
  function packagePool(){
    return stock.flatMap(x=>{
      if(x.prepLot)return [x]
      const index=componentIndex(x)
      if(index<0 || !(x.q>0))return []
      const h=portionHistory(x)
      if((prefs?.allergy?.length||prefs?.avoid?.length)&&!h)return []
      // Same cooked-weight estimate as the mince reuse recipes.
      const raw=x.unit==='portion'?125*x.q:x.q*stockFactor(x)*(index===2?1.25:1)
      return [{...x,prepLot:{index,raw,date:x.from||today(),estimated:true,
        ingredients:h?.ingredients||[x.name],shared:{}}}]
    }).sort((a,b)=>byDate(a.expiry,b.expiry))
  }
  function consumePacks(pool,packs){
    for(const p of packs){
      const j=pool.findIndex(x=>x.id===p.id)
      if(j<0)continue
      const rest=deductLot(pool[j],p.q*stockFactor(p))
      if(rest.q>1e-8)pool[j]=rest
      else pool.splice(j,1)
    }
  }
  function matchingPackages(pool,k,date,n) {
    if (!pool.length || !publishedDishes[k] || blocked(k)) return []
    const beefBalls=publishedDishes[k].meatballs && ingredientOf(k)?.cut==='Blandfärs' &&
      ballSafe() && !prefs?.avoid?.includes(roastNames[3])
    const i=beefBalls?3:taskType(k)
    if(i<0 || unreviewed.has(k))return []
    const raw=taskGrams(k,0,n)
    const matches=[]
    let remaining=raw
    for(const x of pool){
      const b=x.prepLot
      if(b.index!==i || !(b.raw>0) || (!b.estimated && x.unit!=='portion') || !Array.isArray(b.ingredients) || !(x.q>0))continue
      // A shared mince mix or sauce may have different ingredients.
      const first=matches[0]?.prepLot
      if(first && (!!first.shared?.mix!==!!b.shared?.mix || !!first.shared?.sauce!==!!b.shared?.sauce))continue
      if((prefs?.allergy?.length||prefs?.avoid?.length) && !portionHistory(x))continue
      if(b.date<=date &&
        (!x.expiry || x.expiry>=date) && usableLot(x,prefs?.allergy) &&
        prepAllowed(k,i,b.shared) && !b.ingredients.some(name=>
          prefs?.avoid?.some(a=>foodKey(canonicalFood(a))===foodKey(canonicalFood(name))))){
        const raw=Math.min(b.raw,remaining)
        matches.push({...x,q:x.q*raw/b.raw,prepLot:{...b,raw}})
        remaining-=raw
        if(!remaining)break
      }
    }
    return matches
  }
  function reservation(packages,k,date,n) {
    const x=packages[0]
    const b=x.prepLot
    const raw=taskGrams(k,0,n)
    const reservedRaw=packages.reduce((sum,p)=>sum+p.prepLot.raw,0)
    return {date,k,n,i:b.index,raw,reservedRaw,covered:n*reservedRaw/raw,done:true,
      shared:b.shared,prep:b.date,savedLot:x,packages,freeze:packages.some(p=>p.storage==='freezer'),thaw:shift(date,-1)}
  }
  function savedReservations() {
    const pool=packagePool()
    const result=[]
    if(!pool.length)return result
    for(const start of [...new Set([...Object.keys(weeks),week])].sort()){
      const w=start===week?{plan,sunday,mode,people,confirmed}:weeks[start]
      if(w.mode!=='smart'||!w.plan||shift(start,6)<today())continue
      const scheduled=new Set(sundayRows(start,w,true).filter(r=>r.done).map(r=>r.date))
      w.plan.forEach((k,j)=>{
        const date=shift(start,j)
        if(k==null||date<today()||cooked[date]||scheduled.has(date))return
        const n=dateCount(date,w.people)
        const packs=matchingPackages(pool.filter(x=>!x.prepLot.estimated||!x.left||w.confirmed?.includes(x.id)),k,date,n)
        if(!packs.length)return
        consumePacks(pool,packs)
        result.push(reservation(packs,k,date,n))
      })
    }
    return result
  }
  function sundayFor(k, date) {
    if (!date) return
    const start = shift(date, -((new Date(date).getUTCDay() + 6) % 7))
    if(trialPackages && start===week){
      const n=dateCount(date)
      const packs=matchingPackages(trialPackages,k,date,n)
      return packs.length ? reservation(packs,k,date,n) : undefined
    }
    const w = start === week ? { plan, sunday, people } : weeks[start]
    return sundayRows(start, w).find((r) => r.date === date && r.k === k) ||
      savedReservations().find(r=>r.date===date && r.k===k)
  }
  function thawBody(parts,en){
    const amounts=new Map()
    for(const {name,unit,amount} of parts){
      if(!(amount>0))continue
      const key=name+'|'+unit
      const entry=amounts.get(key)||{name,unit,amount:0}
      entry.amount+=amount
      amounts.set(key,entry)
    }
    const labels=Array.from(amounts.values(),({name,amount,unit})=>{
      const n=amount.toLocaleString(en?'en-GB':'sv-SE',{maximumFractionDigits:3,useGrouping:false})
      const label=(en?lang.exact(name):name).toLocaleLowerCase(en?'en':'sv')
      if(unit==='portion')return n+(en?(amount===1?' serving of ':' servings of '):(amount===1?' portion ':' portioner '))+label
      return n+' '+(en&&unit==='st'?'pcs':unit)+' '+label
    })
    if(!labels.length)return ''
    return en?'Move '+labels.join(', ')+' from the freezer to the fridge for tomorrow’s dinner.':
      'Flytta '+labels.join(', ')+' från frysen till kylen till morgondagens middag.'
  }
  function sundayEvents(start, w) {
    const frozen=new Map(stock.filter(x=>x.storage==='freezer'&&!x.prepLot).map(x=>[x.id,x]))
    const thaw=[]
    if(frozen.size && w?.plan){
      const inventory=supplies(availableStock(start,start===week?confirmed:w.confirmed||[]))
      w.plan.forEach((k,j)=>{
        const date=shift(start,j)
        if(k==null||!recipes[k]||date<today()||cooked[date])return
        const {used}=allocate(k,dateCount(date,w.people),inventory,recipes,needs,date,true)
        const amounts=new Map()
        for(const row of used){
          if(row.prepared)continue
          const item=frozen.get(row.stockId)
          if(!item)continue
          const key=item.name+'|'+row.unit
          const entry=amounts.get(key)||{name:item.name,amount:0,unit:row.unit}
          entry.amount+=row.amount
          amounts.set(key,entry)
        }
        if(amounts.size)thaw.push({date:shift(date,-1),time:'180000',savedPackage:true,parts:[...amounts.values()],
          text:(lang.en?'Thaw in the fridge · ':'Tina i kyl · ')+Array.from(amounts.values(),x=>
            fmt(x.amount,x.unit).replace('portioner',lang.en?'servings':'portioner')+' '+displayFood(x.name)).join(', ')})
      })
    }
    const rows = sundayRows(start, w).concat(savedReservations().filter(r=>r.date>=start&&r.date<shift(start,7))).filter(
      (r) => !cooked[r.date] && r.date >= today()
    )
    const pending = rows.filter((r) => !r.done)
    const events = pending.length
      ? [
          {
            date: pending[0].prep,
            time: '150000',
            text:
              'Förbered ' +
              (pending.some((r) => byPortion(r.i))
                ? [...new Set(pending.map((r) => roastNames[r.i]))].join(', ')
                : pending.reduce((n, r) => n + r.raw, 0) + ' g kött') +
              ' · ' +
              (pending.some((r) => r.freeze)
                ? 'kyl snabbt och frys in senare middagar'
                : 'kyl snabbt till i morgon'),
          },
        ]
      : []
    for (const r of rows.filter((r) => r.freeze))
      events.push({
        date: r.thaw,
        time: '180000',
        savedPackage: !!r.savedLot,
        parts:r.packages ? r.packages.filter(x=>x.storage==='freezer').map(x=>({name:x.name,amount:x.q,unit:x.unit})):
          [{name:roastNames[r.i],amount:r.covered??r.n,unit:'portion'}],
        text:
          'Tina i kyl · ' +
          roastNames[r.i] +
          ' till ' +
          recipes[r.k][0] +
          ' i morgon',
      })
    for(const entry of thaw){
      const same=events.find(e=>e.date===entry.date&&e.time===entry.time)
      if(same)same.parts.push(...entry.parts)
      else events.push(entry)
    }
    for(const event of events)if(event.parts?.length){
      event.bodies={sv:thawBody(event.parts,false),en:thawBody(event.parts,true)}
      event.text=lang.en?event.bodies.en:event.bodies.sv
    }
    return events
  }
  function sundayHome() {
    return [current, shift(current, 7)]
      .map((start, j) =>
        sundayEvents(start, weeks[start])
          .filter((e) => e.date === today())
          .map(
            (e) =>
              '<div class="batch"><small>Idag · Förberedelser</small><h2>' +
              escapeText(e.text) +
              '</h2>' +
              (e.savedPackage?btn('stock','Skafferi'):btn('openSunday' + j, 'Visa förberedelser →')) +
              '</div>'
          )
          .join('')
      )
      .join('')
  }
  function exportSunday() {
    const stamp =
      new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z'
    const lines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Matknyt//Smart//SV',
    ]
    for (const event of sundayEvents(week, { plan, sunday, people }).filter(
      (e) => e.date >= today()
    )) {
      const d = event.date.replaceAll('-', ''),
        text = lang.translate(event.text)
          .replace(/[\r\n]/g, ' ')
          .replace(/[\\,;]/g, (c) => '\\' + c)
      lines.push(
        'BEGIN:VEVENT',
        'UID:' + week + '-' + d + '@matknyt',
        'DTSTAMP:' + stamp,
        'DTSTART:' + d + 'T' + event.time,
        'DURATION:PT30M',
        'SUMMARY:' + text,
        'BEGIN:VALARM',
        'ACTION:DISPLAY',
        'TRIGGER:PT0S',
        'DESCRIPTION:' + text,
        'END:VALARM',
        'END:VEVENT'
      )
    }
    lines.push('END:VCALENDAR')
    const a = document.createElement('a')
    a.download = 'Matknyt-' + week + '.ics'
    const fold = (line) => {
      let n = 0,
        out = ''
      const encoder = new TextEncoder()
      for (const c of line) {
        const bytes = encoder.encode(c).length
        if (n + bytes > 75) {
          out += '\r\n '
          n = 1
        }
        n += bytes
        out += c
      }
      return out
    }
    a.href = URL.createObjectURL(
      new Blob([lines.map(fold).join('\r\n') + '\r\n'], {
        type: 'text/calendar;charset=utf-8',
      })
    )
    a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 30000)
  }
  function finishRoast(i, confirmedGroup = false) {
    if (i === 90 || i === 91) {
      if (
        !sunday?.shared?.[i === 90 ? 'mix' : 'sauce'] ||
        today() !== prepDate()
      )
        return
      const indices = i === 90 ? shapes : [7, 17]
      const ready = indices.filter(
        (j) =>
          !sunday.done?.[j] &&
          sundayRows(week, { plan, sunday, people }).some((r) => r.i === j)
      )
      if (
        ready.length &&
        confirm(
          'Är allt färdiglagat? Ingredienserna dras från skafferiet för ' +
            ready.map(prepTitle).join(', ') +
            '.'
        )
      )
        for (const j of ready) finishRoast(j, true)
      return
    }
    if (!sunday || sunday.done?.[i] || today() !== prepDate()) return
    const batchRows = sundayRows(week, { plan, sunday, people }).filter(
      (r) => r.i === i
    )
    const amount = batchRows.reduce((s, r) => s + r.raw, 0)
    if (!amount) return
    const available = availableStock(week, []).filter((x) => !x.left)
    const { used } = allocate(
      0,
      1,
      supplies(available),
      [['']],
      () =>
        preparedItems(i, amount, {
          ...sunday,
          n: batchRows.reduce((s, r) => s + r.n, 0),
        }),
      today(),
      true
    )
    const taken = used.reduce((s, x) => s + x.amount, 0)
    if (
      !confirmedGroup &&
      !confirm(
        i >= 4
          ? lang.en ? 'Have you prepared '+lang.translate(roastNames[i]).toLowerCase()+'? Only the prep ingredients will be deducted from the pantry.'
          : 'Har du förberett ' +
              roastNames[i].toLowerCase() +
              '? Bara ingredienserna till förberedelsen dras från skafferiet.'
          : i === 3
            ? 'Har du stekt köttbullarna av ' +
              fmt(amount, 'g') +
              ' nötfärs? Ingredienserna till köttbullarna dras från skafferiet en gång.'
            : 'Har du tillagat ' +
              fmt(amount, 'g') +
              ' ' +
              roastNames[i].toLowerCase() +
              '? ' +
              fmt(taken, 'g') +
              ' dras från skafferiet. Portionerna reserveras för veckans middagar.'
      )
    )
      return
    stock = deductUsed(stock, used)
    dinnerUndo = null
    const prepared = {...sunday.prepared}
    for (const row of batchRows) prepared[plan.findIndex((_,j)=>dateAt(j)===row.date)] = row.raw
    sunday = { ...sunday, prepared, done: { ...sunday.done, [i]: amount } }
    cookUndo = null
    save()
    draw()
  }
  function sundayGuide() {
    const rows = sundayRows(week, { plan, sunday, people }).map(row =>
      row.done && row.covered < row.n
        ? {...row, n:row.covered, raw:row.reservedRaw, extra:row.raw-row.reservedRaw}
        : row)
    const assigned = i => rows.filter(r=>r.i===i).reduce((sum,r)=>sum+r.raw,0)
    const assignedTotal = part => part.selected.reduce((sum,i)=>sum+assigned(i),0)
    return (
      '<small>' +
      weekTitle(week) +
      '</small><h1>'+(sunday.start?'Förbered i förväg':'Förbered på '+scheduled.toLowerCase())+'</h1><p>' +
      prettyDate(prepDate()) +
      ' · Dela upp maten efter antal portioner. Kyl snabbt. Vikter avser råvaror före tillagning.</p>' +
      Object.values(sunday.pools || {})
        .filter(part=>part.selected.some(assigned))
        .map(
          (part) =>
            '<div class="batch"><h2>' +
            escapeText(part.name) +
            ' · ' +
            fmt(assignedTotal(part), 'g') +
            '</h2>' +
            part.selected.filter(assigned)
              .map((i) => prepTitle(i) + ' · ' + fmt(assigned(i), 'g'))
              .join('<br>') +
            (part.grams > assignedTotal(part)
              ? '<p>' + fmt(part.grams-assignedTotal(part), 'g') + ' kvar utanför menyn.</p>'
              : '') +
            '</div>'
        )
        .join('') +
      minceOverview(rows) +
      roastNames
        .map((name, i) => {
          if (!assigned(i) && !sunday.done?.[i]) return ''
          if (!assigned(i)) return '<div class="batch"><b>' + escapeText(prepTitle(i)) + ' · ✓ Förberett</b>'+btn('stock','Skafferi')+'</div>'
          const group = rows.filter((r) => r.i === i),
            amount = group.reduce((s, r) => s + r.raw, 0)
          return (
            '<div class="batch"><h2>' +
            prepTitle(i) +
            ' · ' +
            (group[0]?.pooled ? fmt(amount, 'g') : prepQuantity(i, amount)) +
            '</h2>' +
            (amount &&
            i >= 3 &&
            !(sunday.shared?.mix && shapes.includes(i)) &&
            ![6, 7, 17].includes(i)
              ? '<p>' +
                prepList(i, amount, {
                  ...sunday,
                  n: group.reduce((sum, r) => sum + r.n, 0),
                }) +
                '</p>'
              : '') +
            (amount && !looseMince.includes(i)
              ? '<p>' +
                escapeText(prepHow(i, sunday.shared)) +
                (i === 18
                  ? ' Fördela kött och sky i en förpackning per middag. Följ råvikterna nedan för proportionerna och märk varje förpackning med rätt och datum.'
                  : '') +
                '</p>'
              : '') +
            (sunday.done?.[i]
              ? '<b>✓ Förberett</b>'
              : amount && today() === prepDate()
                ? btn('doneRoast' + i, 'Markera som förberett', 'cta')
                : '') +
            (!sunday.done?.[i] && !byPortion(i) && amount < sunday.weights[i]
              ? '<p class="sub">' +
                fmt(sunday.weights[i] - amount, 'g') +
                ' utanför menyn. Bara mängden som behövs ingår i inköpslistan.</p>'
              : '') +
            group
              .map(
                (r) =>
                  '<p><b>' +
                  prettyDate(r.date) +
                  ' · ' +
                  fmt(r.n, 'portion') +
                  (minceType(i) || batchOrder[i] || r.pooled
                    ? ' · ' + fmt(r.raw, 'g') + ' råvikt'
                    : '') +
                  '</b><br>' +
                  escapeText(recipes[r.k][0]) +
                  (r.extra ? '<br>Tillaga ytterligare ' + fmt(r.extra,'g') + ' på middagsdagen.' : '') +
                  '<br><span class="sub">' +
                  (cooked[r.date]
                    ? 'Lagat'
                    : r.freeze
                      ? 'Frys in direkt · Tina i kyl från ' +
                        prettyDate(r.thaw)
                      : 'Förvara i kyl till ' + prettyDate(r.date)) +
                  '</span></p>'
              )
              .join('') +
            '</div>'
          )
        })
        .join('') +
      (sundayEvents(week, { plan, sunday, people }).some(
        (e) => e.date >= today()
      )
        ? alerts
          ? alerts.panel() +
            (window.matknytWeb
              ? btn('exportSunday', 'Alternativ · Lägg till i kalendern')
              : '')
          : btn('exportSunday', 'Lägg till i kalendern', 'cta') +
            '<p class="sub">Påminnelser visas på Hem. Importera kalenderfilen för aviseringar. Vid ändringar behöver du ersätta de gamla kalenderposterna.</p>'
        : '')
    )
  }
  function lunchHint(x, date, small = false) {
    if (!x.left || (x.expiry && x.expiry < date)) return ''
    if(x.expiry && x.expiry<=shift(date,3))return '<p class="sub lunchHint" translate="no">'+(lang.en?'No dinner match. Have it for lunch today.':'Ingen matchande middag. Ta resten till lunch idag.')+'</p>'
    const tip = 'Kanske lunch i morgon, om maten håller tills dess?'
    return '<p class="sub lunchHint">' +
      (small ? 'För lite till hela middagen. ' : 'Ingen matchande middag. ') + tip + '</p>'
  }
  function reuseIdeas(x) {
    if (mode !== 'smart' || !usableLot(x,prefs?.allergy)) return ''
    if(componentIndex(x)>=0||x.prepLot){
      const pool=packagePool().filter(p=>p.id===x.id)
      const options=eligible(checked).filter(k=>matchingPackages(pool,k,week>today()?week:today(),people).length)
      return options.length?'<p class="sub">Passar till '+options.slice(0,3).map(k=>escapeText(recipes[k][0])).join(' · ')+'</p>':''
    }
    const matches = eligible(checked).filter(k => {
      if (x.unit === 'portion') {
        const h=portionHistory(x)
        if(h?.side)return h.recipe===k && !!needs.sideRule(k,week)?.options.some(o=>o.use===h.side && o.title===x.name)
        return (h?.recipe ?? k)===k && recipes[k][0].toLowerCase()===x.name.toLowerCase()
      }
      if (baseUnit(x.unit) !== 'g') return false
      const rule = sideDB.recipes[k]
      return publishedDishes[k]?.reuse?.name === x.name ||
        rule?.options.some(o => !o.pantry && o.use === cookedSide(x.name))
    })
    const ideas = matches.filter(k => {
      if (x.unit === 'portion') return x.q >= people
      const reuse = publishedDishes[k]?.reuse
      const grams = reuse?.name === x.name ? reuse.grams : sideSpec(cookedSide(x.name)).grams
      return grams * people <= x.q * stockFactor(x)
    })
    if (!ideas.length) return lunchHint(x, today(), matches.length > 0 || (x.unit === 'portion' && x.q < people))
    return '<p class="sub">Passar till ' +
      ideas.slice(0, 3).map(k => escapeText(recipes[k][0])).join(' · ') + '</p>'
  }
  function leftoverChoices() {
    const notice=prefs?.allergy?.length?'<p translate="no" class="sub">'+(lang.en
      ? 'Only confirmed leftovers that match your allergy settings are shown. Check ingredients and labels before use.'
      : 'Här visas bara bekräftade rester som matchar dina allergival. Kontrollera ingredienser och förpackningar före användning.')+'</p>':''
    const rows = availableStock(
      week,
      stock.filter((x) => x.left).map((x) => x.id)
    ).filter(
      (x) => x.left && (!x.expiry || (x.expiry >= week && x.expiry >= today()))
    )
    if (!rows.length) return notice || btn('left', '＋ Lägg till rester', 'mini')
    return notice + (
      '<div class="batch"><h2>Har du rester kvar?</h2><p class="sub">' +
      (rows.length
        ? 'Markera det du har kvar. Smart prioriterar varor och rester med närmast datum.'
        : 'Inga rester för den här veckan. Lägg till det du har eller fortsätt utan rester.') +
      '</p>' +
      rows
        .map(
          (x) =>
            '<label><input type="checkbox" data-left="' +
            x.id +
            '" ' +
            (carry.includes(x.id) ? 'checked' : '') +
            '>' +
            escapeText(x.name) +
            ' · ' +
            fmt(x.q, x.unit) +
            (x.expiry ? ' · ' + expiryLabel(x.expiry) : '') +
            '</label>' +
            reuseIdeas(x)
        )
        .join('') +
      btn('left', '＋ Lägg till rester', 'cta leftoverAction') +
      '</div>'
    )
  }
  for (const x of stock) x.id ??= crypto.randomUUID()
  if (!prefs?.weeks && prefs && plan.length) {
    confirmed = stock.filter((x) => x.left).map((x) => x.id)
    weeks[current] = snapshot()
  }
  const cooked = prefs?.cooked || {}
  const trialKey = 'matknyt.trial.v1'
  let previewWeek =
    !user &&
    Object.keys(weeks)
      .filter((d) => weeks[d]?.plan?.some((k) => k != null))
      .sort()
      .at(-1)
  function trialUsed() {
    if (user) return false
    if (previewWeek) return true
    try {
      return !!localStorage.getItem(trialKey)
    } catch {
      return false
    }
  }
  function invite() {
    const box = document.createElement('dialog')
    box.className = 'groupSheet'
    box.setAttribute('aria-labelledby', 'trialTitle')
    box.innerHTML =
      '<h2 id="trialTitle">' +
      (previewWeek
        ? 'Vill du spara din veckomeny?'
        : 'Planera mer med ett gratis konto') +
      '</h2><p>' +
      (previewWeek
        ? 'Din meny, inköpslista och dina matval följer med till ditt nya konto. '
        : '') +
      'Planera fler veckor, bocka av varor och dela med familjen.</p>' +
      btn('signup', 'Skapa gratis konto', 'cta') +
      '<p class="sub">Inget betalkort behövs.</p>' +
      btn('account', 'Logga in') +
      btn('dismiss', 'Kanske senare')
    box.onclick = (e) => {
      const action = e.target.closest('button')?.dataset.action
      if (!action) return
      box.close()
      if (action !== 'dismiss') accounts.open(action === 'signup')
    }
    box.onclose = () => box.remove()
    document.body.append(box)
    box.showModal()
  }
  function previewBanner() {
    return (
      '<div class="trialCard"><b>Förhandsvisning</b><p>Spara menyn och dina matval med ett gratis konto.</p>' +
      btn('signup', 'Spara min veckomeny gratis', 'cta') +
      btn(
        page === 'week' ? 'shop' : 'week',
        page === 'week' ? 'Visa inköpslistan →' : '← Visa veckomenyn'
      ) +
      '</div>'
    )
  }
  let transferred
  if (user && !shared && !resume) {
    const target = 'matknyt.transfer.' + user.id
    transferred = sessionStorage.getItem(target)
    sessionStorage.removeItem(target)
  }
  loadWeek(
    resume?.page === 'home'
      ? current
      : (resume?.week ??
          (previewWeek || (weeks[transferred] ? transferred : current)))
  )
  // An older saved plan may predate the current ingredient checks.
  let hiddenAllergyMeals=false
  if(prefs?.allergy?.length){
    const conflict=(k,date)=>date>=today()&&!cooked[date]&&(
      !!custom(k)||unreviewed.has(k)||allergyConflict(publishedDishes[k],prefs.allergy)
    )
    if(Object.entries(weeks).some(([start,w])=>w.plan.some((k,j)=>k!=null&&conflict(k,shift(start,j))))){
      // Do not write to the user's cloud account just by opening the app.
      hiddenAllergyMeals=true
      invalidate(conflict)
    }
  }
  if (previewWeek || weeks[transferred]) page = 'week'
  if (prefs && !prefs.weeks) save()
  function prep(batches) {
    return (
      (sunday
        ? sundayGuide()
        : (lateStart
            ? '<small>' +
              weekTitle(week) +
              '</small><h1>Förbered resten av veckan'
            : '<small>Helgen före veckan</small><h1>Förbered på ' +
              scheduled.toLowerCase()) +
          '</h1>' +
          active
            .map((m) => {
              const rows = plan
                .map((k, d) => ({ k, d, q: batches[d] }))
                .filter((x) => mainOf(x.k) === m && x.q > 0)
              if (!rows.length) return ''
              return (
                '<div class="batch"><h2>' +
                mains[m] +
                ' · ' +
                needs(rows[0].k)[0].name.toLowerCase() +
                ' · ' +
                fmt(
                  rows.reduce((n, x) => n + x.q, 0),
                  'g'
                ) +
                '</h2><p>' +
                steps[m] +
                '</p><p>Dela upp satsen efter mängderna nedan. Vikterna avser mängden före tillagning.</p>' +
                rows
                  .map(
                    ({ d, k, q }) =>
                      '<p><b>' +
                      days[d] +
                      ' · ' +
                      fmt(q, 'g') +
                      '</b><br>' +
                      recipes[k][0] +
                      '<br><span class="sub">' +
                      (dateAt(d) === today()
                        ? 'Idag'
                        : (
                              lateStart
                                ? dateAt(d) === shift(today(), 1)
                                : d === 0
                            )
                          ? 'Förvara i kyl'
                          : 'Frys in · Tina i kyl från ' +
                            days[d - 1].toLowerCase()) +
                      '</span></p>'
                  )
                  .join('') +
                '</div>'
              )
            })
            .join('')) +
      '<h2>Så förvarar du maten</h2><p class="sub">Kyl snabbt i små portioner. Märk med rätt och datum. Förvara maten för nästa dag i kyl vid 4 °C och frys resten vid −18 °C. Tina i kyl och ge större portioner extra tid.</p><a href="https://www.livsmedelsverket.se/livsmedel-och-innehall/tillagning-forvaring-hallbarhet/frysa-mat/" target="_blank" rel="noopener">Livsmedelsverket · Frysa mat</a>'
    )
  }

  const thumb = (action, label, on) =>
    `<button aria-label="${label}" title="${label}" data-action="${action}" aria-pressed="${on}"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10H3v11h4zm0 0 5-8q4 0 2 7h6q2 0 1.5 3l-2 7q-.5 2-3 2H7"/></svg>${label}</button>`
  const votes = (k) =>
    '<div class="menuVotes"><small>Framtida veckomenyer</small><div class="thumbs">' +
    thumb('like', 'Prioritera', ratings[k] === 1) +
    thumb('dislike', 'Uteslut', ratings[k] === -1) +
    '</div>' +
    (ratings[k]
      ? '<p class="sub">' +
        (ratings[k] === 1
          ? 'Prioriteras i nya menyer.'
          : 'Tas inte med i nya menyer.') +
        ' Tryck igen för att ångra.</p>'
      : '') +
    '</div>'
  const inScope = (k, filter) =>
    filter === 'newDinners'
      ? !!dinnerCatalog[k]
      : filter === 'fav'
        ? favorites.includes(k)
        : filter === 'mine'
          ? mine(k)
          : collections[Number(filter)]?.ids.includes(k)
  const eligible = (src, filter = src === checked ? scope : activeScope) =>
    recipeIds()
      .filter(
        (k) =>
          recipes[k] &&
          (filter ? inScope(k, filter) : src[recipes[k][3]]) &&
          ratings[k] >= 0 &&
          !blocked(k)
      )
      .sort(
        (a, b) =>
          ratings[b] - ratings[a] || Number(!!custom(b)) - Number(!!custom(a))
      )

  function alternatives(index=day) {
    const pool=eligible(activeSources).filter(
      (k) =>
        !plan.includes(k) &&
        (!active.length || mainOf(k) < 0 || active.includes(mainOf(k)))
    )
    return varied(pool,plan.filter((_,j)=>j!==index))
  }
  function recipeMatches(k,query){
    const text=foodKey(query)
    return !text || (lang.en && [recipes[k][0],...recipes[k][4].split(', '),publishedDishes[k]?.cuisine || ''].some(name=>foodKey(lang.exact(name)).includes(text))) || ([100053,100180].includes(k) && ['borsh','borscht','borsjtj'].some(word=>word.includes(text))) || foodKey(publishedDishes[k]?.cuisine || '').includes(text) || foodKey(recipes[k][0]+' '+recipes[k][4]).includes(text) ||
      recipes[k][4].split(', ').some(n=>foodKey(canonicalFood(n)).includes(foodKey(canonicalFood(query))))
  }
  function choicesPanel(home = false) {
    const options = alternatives(home?weekday():day)
      .map((k) =>
        line(k, sources[recipes[k][3]], (home ? 'todayRecipe' : 'set') + k)
      )
      .join('')
    return (
      '<div class="inlineChoices">' +
      (!home && canMove() ? btn('moveDay' + day, 'Flytta till en annan dag', 'moveLink') : '') +
      '<b>Nya rätter från receptbanken</b>' +
      (options ? '<div class="stockform"><input type="search" data-find-meal aria-label="Sök bland förslag" placeholder="Sök recept eller råvara"></div>'+options+'<p data-empty-meals hidden>Inga träffar bland förslagen.</p>' :
        '<p class="sub">Inga fler recept matchar dina val utanför veckomenyn.</p>' +
          btn('plan', 'Se receptkällor')) +
      '</div>'
    )
  }
  let draft,
    editingRecipe = -1
  const posts = [
    {
      app: 'Instagram',
      creator: '@middagsexempel',
      url: 'https://example.invalid/instagram/01',
      photo: 3,
      text: `Basilikapasta med tomat
4 portioner
20 minuter
360 g pasta
400 g tomatsås
20 g basilika
2 msk olivolja
Gör så här
Koka pastan enligt förpackningen. Värm tomatsåsen och rör ner oljan. Vänd ner pastan och toppa med färsk basilika.`,
    },
    {
      app: 'TikTok',
      creator: '@veckansdemo',
      url: 'https://example.invalid/tiktok/02',
      photo: 9,
      text: `Stekt ris med lime
2 portioner
25 minuter
150 g ris
2 morötter
1 lök
1 lime
1 msk olja
Gör så här
Koka riset. Stek hackad lök och rivna morötter i oljan. Vänd ner riset och pressa över lime.`,
    },
  ]

  let post = 0
  const titleOf = (x) => x.text.split('\n')[0]
  function attribution(id) {
    const x = posts[id]
    return x
      ? '<p class="sub">' + x.app + ' · ' + x.creator + ' · Demoinlägg</p>'
      : ''
  }

  function savedLinks() {
    if (!inspiration.length) return ''
    return (
      '<h2>Sparat till senare</h2>' +
      inspiration
        .map((id) =>
          btn(
            'resume' + id,
            img(posts[id].photo) +
              '<div><small>' +
              posts[id].app +
              '</small><br>' +
              titleOf(posts[id]) +
              '<br>Komplettera recept →</div>',
            'line'
          )
        )
        .join('')
    )
  }
  function socialPage() {
    const x = posts[post],
      back = btn('book', '← Mina recept')
    const source =
      '<small>' + x.app + ' · Demo</small><h1>' + titleOf(x) + '</h1>'
    const existing = personal.findIndex((r) => r?.post === post)
    const pending = videos.findIndex((v) => v.video === x.url)
    const completed = personal.findIndex((r) => r?.video === x.url)
    const saveChoice = btn(
      'shareVideo',
      pending >= 0 || completed >= 0 ? 'Visa sparad video' : 'Spara video',
      'cta'
    )
    if (page === 'videoSaved')
      return (
        '<small>Mina recept · Videor</small><h1>Videon är sparad</h1>' +
        img(x.photo) +
        '<h2>' +
        titleOf(x) +
        '</h2>' +
        attribution(post) +
        (completed >= 0
          ? btn('recipe' + (base.length + completed), 'Visa videorecept', 'cta')
          : '<p class="sub">Lägg till ingredienser nu eller senare för att använda videon i veckomenyn.</p>' +
            btn('finishVideo' + pending, '＋ Lägg till ingredienser', 'cta')) +
        btn('videos', 'Visa alla videor') +
        back
      )
    if (page === 'post' || page === 'sheet') {
      const sheet =
        '<div class="shareSheet"><small>Dela via · Demo</small><div class="row">' +
        btn('receive', '<span class="brand"></span>Matknyt', 'socialChoice') +
        btn('post', 'Avbryt', 'socialChoice') +
        '</div></div>'
      return (
        back +
        source +
        '<div class="socialPhoto">' +
        img(x.photo) +
        (page === 'sheet'
          ? sheet
          : btn(
              'sheet',
              '<svg viewBox="0 0 24 24"><path d="M3 19Q3 9 14 9V4L22 12 14 20V15Q7 14 3 19Z"/></svg> Dela',
              'sendPost'
            )) +
        '</div>' +
        attribution(post) +
        '<details><summary>Visa recepttext</summary><p class="caption">' +
        x.text +
        '</p></details><p class="sub">Simulerad delning. Inget skickas till andra appar.</p>'
      )
    }
    if (page === 'missing') {
      return (
        back +
        '<small>Delat från TikTok · Demo</small><h1>' +
        titleOf(x) +
        '</h1><p>Bara länken följde med. Spara videon direkt och lägg till ingredienser senare.</p>' +
        saveChoice +
        '<h2>Har du recepttexten?</h2>' +
        btn('sample', 'Använd exempeltext') +
        '<textarea name="raw" aria-label="Recepttext" placeholder="Klistra in receptet här" rows="7"></textarea><p role="alert"></p>' +
        btn('parsePost', 'Läs in recept') +
        btn('laterPost', 'Spara till senare') +
        (inspiration.includes(post)
          ? btn('forgetPost', 'Ta bort sparad länk')
          : '')
      )
    }
    if (page === 'imported')
      return (
        '<small>Mina recept</small><h1>Receptet är sparat</h1>' +
        img(x.photo) +
        attribution(post) +
        btn('recipe' + (existing + base.length), 'Visa recept', 'cta') +
        back
      )
    return (
      back +
      '<small>Delat från ' +
      x.app +
      ' · Demo</small><h1>' +
      titleOf(x) +
      '</h1>' +
      img(x.photo) +
      attribution(post) +
      saveChoice +
      (existing >= 0
        ? btn(
            'recipe' + (base.length + existing),
            'Redan sparat · Visa recept',
            'cta'
          )
        : '<p>Recepttexten följde med. Kontrollera portioner och mängder innan du sparar.</p>' +
          btn('reviewPost', 'Granska recept'))
    )
  }
  function videoLink(url) {
    const demo = posts.findIndex((x) => x.url === url)
    if (demo >= 0)
      return (
        btn('post' + demo, 'Visa demoinlägg · ' + posts[demo].app) +
        '<small>Ingen uppspelning i demoinlägget.</small>'
      )
    const link = new URL(url)
    if (link.protocol !== 'https:') return ''
    return (
      '<a class="cta" style="display:block;text-align:center;text-decoration:none;overflow-wrap:anywhere" target="_blank" rel="noopener noreferrer" href="' +
      escapeText(link.href) +
      '">▶ Se videon på ' +
      escapeText(link.hostname) +
      ' ↗</a>'
    )
  }
  function cookingNotes(steps = '') {
    return (
      '<label>Egna instruktioner (valfritt)<textarea name="steps" rows="4" placeholder="Skriv hur du lagar rätten …">' +
      escapeText(steps) +
      '</textarea></label><p class="sub">Dina instruktioner finns kvar även om videon försvinner.</p>'
    )
  }
  function videoDetails(r, key) {
    return (
      videoLink(r.video) +
      (r.steps
        ? '<h3>Egna instruktioner</h3><p style="white-space:pre-wrap;overflow-wrap:anywhere">' +
          escapeText(r.steps) +
          '</p>'
        : '') +
      videoEditor(r, key)
    )
  }
  function videoEditor(r, key) {
    return (
      '<details class="stockform" data-video="' +
      key +
      '"><summary>Uppdatera videolänk eller instruktioner</summary><label>Videolänk<input type="url" name="replacement" value="' +
      escapeText(r.video) +
      '"></label>' +
      cookingNotes(r.steps) +
      '<p role="alert"></p>' +
      btn('updateVideo' + key, 'Spara ändringar', 'cta') +
      '</details>'
    )
  }
  function videoUrl(raw, current) {
    let link
    try {
      link = new URL(raw)
    } catch {}
    if (!link || link.protocol !== 'https:' || link.username || link.password)
      return { error: 'Ange en giltig videolänk som börjar med https://' }
    if (
      [...videos, ...personal].some(
        (r) => r !== current && r?.video === link.href
      )
    )
      return { error: 'Videon finns redan i Mina recept.' }
    return { href: link.href }
  }
  function videoShelf() {
    const ready = personal
      .map((r, j) =>
        r?.video
          ? btn('recipe' + (base.length + j), '▶ ' + escapeText(r.title) + ' →')
          : ''
      )
      .join('')
    return (
      btn('book', '← Mina recept') +
      '<h1>Videor</h1><p class="sub">Klistra in en videolänk. Videon finns kvar hos den som publicerade den.</p>' +
      '<div class="stockform"><label>Videolänk<input name="videoUrl" type="url" placeholder="https://…" /></label><label>Namn på rätten<input name="videoName" maxlength="60" placeholder="T.ex. Citronpasta"></label><p role="alert"></p>' +
      btn('saveVideo', 'Spara video', 'cta') +
      '</div>' +
      (videos.length
        ? '<h2>Sparade videor</h2><p class="sub">Lägg till portioner och mängder för att använda receptet i veckomenyn och inköpslistan.</p>' +
          videos
            .map(
              (v, j) =>
                '<div class="stockform"><b>' +
                escapeText(v.title) +
                '</b>' +
                videoDetails(v, 'V' + j) +
                btn('finishVideo' + j, '＋ Lägg till ingredienser') +
                btn('removeVideo' + j, 'Ta bort länk') +
                '</div>'
            )
            .join('')
        : '') +
      (ready ? '<h2>Videorecept</h2>' + ready : '')
    )
  }
  let explore = false,
    facet = 0,
    term = '',
    collection = -1,
    category = 0
  const cuisines = ['Italien','Grekland','Portugal','Turkiet','Spanien','Japan','Frankrike','Peru','Mexiko','Kina','Polen','Indien','Brasilien','Kroatien','Indonesien','Ungern','Georgien','USA','Vietnam','Sydkorea']
  const categories = [
    'Alla',
    'Nya recept',
    'Kyckling',
    'Kött',
    'Fisk',
    'Vegetariskt',
    'Pasta',
    'Soppor',
    'Veganskt',
    ...cuisines,
  ]
  const matchesCategory = (k) =>
    [
      true,
      !!dinnerCatalog[k],
      dinnerCatalog[k]?.group === 'Kyckling' || /kyckling/i.test(recipes[k][4]),
      ['Nötkött','Fläskkött'].includes(dinnerCatalog[k]?.group) ||
        /nötfärs|fläsk/i.test(recipes[k][4]),
      dinnerCatalog[k]?.group === 'Fisk',
      dinnerCatalog[k]?.group === 'Vegetariskt' || [3, 4, 9].includes(k),
      /pasta|lasagne|spaghetti/i.test(recipes[k][4]),
      /soppa/i.test(recipes[k][0]),
      isVegan(k),
      ...cuisines.map(country => publishedDishes[k]?.cuisine === country),
    ][category]
  let toastTimer
  function redrawLibrary() {
    const rails = Array.from(
      el.querySelectorAll('.rail'),
      (node) => node.scrollLeft
    )
    draw()
    Array.from(el.querySelectorAll('.rail')).forEach(
      (node, j) => (node.scrollLeft = rails[j] || 0)
    )
  }
  function favoriteNotice(k) {
    const article = el.querySelector('article')
    const rect = article.getBoundingClientRect()
    const notice = document.createElement('div')
    notice.className = 'favoriteNotice'
    notice.style.left = rect.left + rect.width / 2 + 'px'
    notice.style.width = rect.width - 28 + 'px'
    notice.innerHTML =
      '<span role="status">♥ Sparat i Favoriter</span>' +
      btn('pickGroup' + k, 'Välj samling', 'mini')
    article.append(notice)
    clearTimeout(toastTimer)
    toastTimer = setTimeout(() => {
      if (!notice.matches(':focus-within,:hover')) notice.remove()
    }, 5500)
    notice.onmouseleave = () => {
      if (!notice.matches(':focus-within')) notice.remove()
    }
  }
  function chooseGroups(k, manage = false) {
    const box = document.createElement('dialog')
    box.className = 'groupSheet'
    const selected = collections.map((g) => g.ids.includes(k))
    const names = collections.map((g) => g.name)
    box.innerHTML =
      '<div class="row"><h2>Spara i samling</h2><button class="edit" aria-label="Stäng" data-close>×</button></div><p class="sub">' +
      escapeText(recipes[k][0]) +
      '</p><label><input type="checkbox" name="fav" checked>Favoriter</label><div data-choices></div><details><summary>Ny samling</summary><form class="stockform"><label>Namn<input maxlength="36" required name="title" placeholder="T.ex. Snabba middagar"></label><p role="alert"></p><button class="link">Lägg till</button></form></details><button class="cta" data-done>Klar</button>'
    box.querySelector('[name=fav]').checked = favorites.includes(k)
    if (manage && recipes[k][3] === 2) {
      const remove = document.createElement('button')
      remove.className = 'dangerMember'
      remove.textContent = 'Ta bort från Mina recept'
      remove.onclick = () => {
        if (
          !confirm(
            'Ta bort receptet från Mina recept, Favoriter och alla samlingar?'
          )
        )
          return
        for (const ids of [saved, favorites, ...collections.map((g) => g.ids)])
          if (ids.includes(k)) toggleId(ids, k)
        save()
        box.close()
        draw()
      }
      box.append(remove)
    }
    function paint() {
      box.querySelector('[data-choices]').innerHTML = names
        .map(
          (name, j) =>
            '<label><input type="checkbox" data-index="' +
            j +
            '" ' +
            (selected[j] ? 'checked' : '') +
            '>' +
            escapeText(name) +
            '</label>'
        )
        .join('')
    }
    paint()
    box.onchange = (e) => {
      if (e.target.dataset.index !== undefined)
        selected[+e.target.dataset.index] = e.target.checked
    }
    box.onsubmit = (e) => {
      e.preventDefault()
      const field = box.querySelector('[name=title]'),
        name = field.value.trim()
      if (!name || names.some((n) => n.toLowerCase() === name.toLowerCase())) {
        box.querySelector('[role=alert]').textContent =
          'Välj ett nytt namn för samlingen.'
        return
      }
      names.push(name)
      selected.push(true)
      paint()
      field.value = ''
      box.querySelector('[role=alert]').textContent = ''
      box.querySelector('details').open = false
    }
    box.querySelector('[data-close]').onclick = () => box.close()
    box.querySelector('[data-done]').onclick = () => {
      if (box.querySelector('[name=fav]').checked !== favorites.includes(k))
        toggleId(favorites, k)
      names.forEach((name, j) => {
        if (!collections[j]) collections.push({ name, ids: [] })
        if (collections[j].ids.includes(k) !== selected[j])
          toggleId(collections[j].ids, k)
      })
      save()
      box.close()
      redrawLibrary()
    }
    box.onclose = () => box.remove()
    document.body.append(box)
    box.showModal()
  }
  function heart(k) {
    return `<button class="love" aria-label="Favorit · ${escapeText(recipes[k][0])}" aria-pressed="${favorites.includes(k)}" data-action="heart${k}"><svg viewBox="0 0 24 24"><path d="M12 21 3 12C-3 5 6-1 12 6 18-1 27 5 21 12Z"/></svg></button>`
  }
  function card(k, note = '') {
    const r = recipes[k]
    return `<div class="dish">${btn('recipe' + k, img(k,true) + (custom(k)?.video ? '<em>▶ Video</em>' : '') + '<b>' + escapeText(r[0]) + '</b><span>' + [r[2] === '–' ? '' : r[2] + ' min', note].filter(Boolean).join(' · ') + '</span>', 'tile')}${heart(k)}</div>`
  }
  function libraryResults() {
    const match = k=>recipeMatches(k,term)
    const grid = (ids) =>
      ids.length
        ? '<div class="cards">' + ids.map((k) => card(k)).join('') + '</div>'
        : '<p class="sub">Inga recept hittades. Prova ett annat urval.</p>'
    if (explore) {
      const ids = [...base.keys(), ...catalogIds].filter(
        (k) => !blocked(k) && ratings[k] >= 0 && match(k) && matchesCategory(k)
      )
      if (category || term || !ids.length) return grid(ids)
      const counts = new Map(
        ids.map((k) => [
          k,
          shopping([k], people, stock.filter(x=>usableLot(x,prefs?.allergy)), [], recipes, needs, today()).length,
        ])
      )
      const rail = (name, list, pantry = false) =>
        list.length
          ? '<h2>' +
            name +
            '</h2><div class="rail">' +
            list
              .map((k) =>
                card(
                  k,
                  pantry
                    ? counts.get(k)
                      ? 'Saknar ' +
                        counts.get(k) +
                        (counts.get(k) === 1 ? ' vara' : ' varor')
                      : 'Du har allt'
                    : ''
                )
              )
              .join('') +
            '</div>'
          : ''
      return (
        rail('Nya recept', ids.filter((k) => dinnerCatalog[k]).reverse()) +
        rail(
          'Utifrån ditt skafferi',
          ids.slice().sort((a, b) => counts.get(a) - counts.get(b)),
          true
        ) +
        rail(
          'Klart på 20 minuter',
          ids.filter((k) => recipes[k][2] <= 20)
        ) +
        rail(
          'Perfekt att förbereda',
          ids.filter((k) => mainOf(k) >= 0)
        )
      )
    }
    const ids = recipeIds()
      .reverse()
      .filter(
        (k) =>
          recipes[k] &&
          mine(k) &&
          match(k) &&
          (collection < 0 || collections[collection].ids.includes(k)) &&
          [
            true,
            favorites.includes(k),
            recipes[k][3] === 0,
            !!custom(k)?.video,
            recipes[k][3] === 1 || saved.includes(k),
          ][facet]
      )
    const overview = !term && !facet && collection < 0
    if (
      overview &&
      !ids.length &&
      !collections.length &&
      !videos.length &&
      !inspiration.length
    )
      return (
        emptyCard(
          '♡',
          'Här samlar du dina recept',
          'Tryck på hjärtat i Utforska för att spara ett recept här, eller lägg till ett eget.'
        ) +
        btn('exploreTab', 'Utforska recept', 'cta') +
        btn('create', '＋ Lägg till recept')
      )
    const showGroups = overview && collections.length > 0
    return (
      (showGroups
        ? '<div class="row"><h2>Mina samlingar</h2>' +
          btn('newGroup', '＋ Ny', 'mini') +
          '</div><div class="rail groups">' +
          collections
            .map((g, j) =>
              btn(
                'groupView' + j,
                (g.ids.length ? img(g.ids[0],true) : '<div class="cover">＋</div>') +
                  '<b>' +
                  escapeText(g.name) +
                  '</b><small>' +
                  g.ids.length +
                  ' recept</small>',
                'tile'
              )
            )
            .join('') +
          '</div>'
        : '') +
      (collection >= 0
        ? btn('allGroups', '← Alla samlingar') +
          '<h2>' +
          escapeText(collections[collection].name) +
          '</h2>'
        : showGroups
          ? '<h2>Alla mina recept</h2>'
          : '') +
      (facet === 3
        ? btn(
            'videos',
            '▶ Hantera videor · ' + videos.length + ' utan ingredienser',
            'cta'
          ) +
          videos
            .map((v, j) =>
              v.title.toLowerCase().includes(term.toLowerCase())
                ? btn(
                    'finishVideo' + j,
                    '▶ ' + escapeText(v.title) + ' · Lägg till ingredienser'
                  )
                : ''
            )
            .join('')
        : '') +
      (facet === 3 && videos.length && !ids.length ? '' : grid(ids)) +
      (!facet && !term && collection < 0
        ? savedLinks() + btn('videos', 'Hantera videor')
        : '')
    )
  }
  function library() {
    return `<div class="shelf"><div class="row"><h1>Recept</h1>${btn('create', '<span aria-label="Lägg till recept">＋</span>', 'roundAdd')}</div>
<div class="switcher"><button data-action="mineTab" aria-pressed="${!explore}">Mina recept</button><button data-action="exploreTab" aria-pressed="${explore}">Utforska</button></div>
<div class="stockform"><input type="search" aria-label="Sök recept eller ingrediens" placeholder="Sök recept eller ingrediens" value="${escapeText(term)}"></div>
<div class="rail pills">${(explore ? categories : ['Alla', 'Favoriter', 'Egna', 'Videor', 'Sparade']).map((name, j) => `<button data-action="facet${j}" aria-pressed="${(explore ? category : facet) === j}">${name}</button>`).join('')}</div>
<div data-results>${libraryResults()}</div></div>`
  }
  let detailDate = '',
    previewCount = null
  const dateCount = (date, normal = people) => specialMeals[date] ?? normal
  const weekCounts = () => days.map((_, j) => dateCount(shift(week, j)))
  const detailCount = () =>
    detailDate
      ? (cooked[detailDate]?.total ?? dateCount(detailDate))
      : (previewCount ?? people)
  function mealSize() {
    const target = detailDate
    const box = document.createElement('dialog')
    box.className = 'groupSheet'
    box.innerHTML =
      '<form class="stockform"><h2>Fler till middag?</h2><p>' +
      (target
        ? 'Ändringen gäller bara ' +
          target +
          '. Inköpslistan uppdateras automatiskt.'
        : 'Prova ett annat antal för det här receptet. Öppna en middag i Vecka för att ändra inköpslistan.') +
      '</p><div class="sizePicker"><button type="button" aria-label="Minska" data-minus>−</button><input style="width:82px;text-align:center" aria-label="Antal portioner" type="number" min="1" max="100" step="1" required name="count" value="' +
      detailCount() +
      '"><button type="button" aria-label="Öka" data-plus>＋</button></div><button class="link" type="button" data-reset>Återställ till ' +
      fmt(people, 'portion') +
      '</button><button class="cta" type="submit">Spara portioner</button><button type="button" data-close class="link">Avbryt</button></form>'
    const count = box.querySelector('[name=count]')
    box.querySelector('[data-minus]').onclick = () => count.stepDown()
    box.querySelector('[data-plus]').onclick = () => count.stepUp()
    box.querySelector('[data-reset]').onclick = () => (count.value = people)
    box.querySelector('[data-close]').onclick = () => box.close()
    box.onsubmit = (e) => {
      e.preventDefault()
      const n = count.valueAsNumber
      if (!Number.isInteger(n) || n < 1 || n > 100) return
      if (target) {
        if (sunday?.fromMenu && sunday.done) {
          sunday.prepared = {...sunday.prepared}
          for (const row of sundayRows(week,{plan,sunday,people}))
            if (row.done) sunday.prepared[plan.findIndex((_,j)=>dateAt(j)===row.date)] ??= row.reservedRaw
        }
        if (n === people) delete specialMeals[target]
        else specialMeals[target] = n
        resizeSuggestedBatches()
        reconcileShopping()
        dinnerUndo = null
        save()
      } else previewCount = n
      box.close()
      draw()
    }
    box.onclose = () => box.remove()
    document.body.append(box)
    box.showModal()
  }
  function organize(k) {
    return btn(
      'saveDish' + k,
      mine(k) ? '✓ Sparat i Mina recept  ›' : '＋ Spara i Mina recept',
      'saveDish'
    )
  }
  function recipeCredit(d) {
    if (!d) return ''
    const badge = d.tested === true ? '<p class="testedBadge">✓ Provlagat av Matknyt</p>' : ''
    const generated = d.aiPhoto === true || (d.photo === 'recipes/dinner-' + d.id + '.webp' &&
      (d.id === 6 || (d.id >= 100027 && d.id <= 100180)))
    if (!generated) return badge
    const label = d.source?.startsWith('https://www.ica.se/recept/')
      ? 'ICA'
      : d.source?.startsWith('https://www.arla.se/recept/')
        ? 'Arla'
        : ''
    return (
      '<p class="sub">' +
      (label
        ? '<a target="_blank" rel="noopener noreferrer" href="' +
          escapeText(d.source) +
          '">Inspiration: ' +
          label +
          ' ↗</a> · '
        : '') +
      'AI-genererad bild</p>' + badge
    )
  }
  function detailSide(k) {
    if (!detailDate || !sideDB.recipes[k]) return null
    if (cooked[detailDate])
      return sideDB.recipes[k].options.find(
        (o) => o.use === cooked[detailDate].side
      )
    return detailAllocation(k).side
  }
  function sideChoices(k){
    const rule=needs.sideRule(k,detailDate,true)
    if(!rule || detailDate<today() || !plan.some((id,j)=>id===k && dateAt(j)===detailDate))return []
    const inventory=supplies(availableStock(detailDate,confirmed))
    const n=detailCount()
    return rule.options.flatMap((o,index)=>{
      const spec=sideSpec(o.use)
      if(!o.pantry && !chooseSide({...rule,options:[o],forced:o,alternatives:null},inventory,detailDate,n))return []
      const parts=spec.parts||[{name:o.use,q:spec.grams,unit:'g'}]
      const ready=parts.every(p=>(inventory.get(canonicalFood(p.name).toLowerCase()+'|'+p.unit)||[])
        .filter(l=>(!o.pantry||!l.left)&&(!l.from||l.from<=detailDate)&&(!l.date||l.date>=detailDate))
        .reduce((a,l)=>a+l.q,0)>=n*p.q)
      return [{index,use:o.use,rank:!o.pantry?2:ready?1:0}]
    }).sort((a,b)=>b.rank-a.rank)
  }
  function sidePicker(k){
    const choices=sideChoices(k)
    if(!choices.length)return ''
    const selected=detailSide(k)?.use
    const t=(sv,en)=>lang.en?en:sv
    const original=k===100027?'Potatismos':sideDB.recipes[k].side
    const rows=[{index:-1,use:original,rank:-1},...choices]
    return '<details class="sidePicker" translate="no"><summary>'+t('Byt tillbehör','Change side dish')+'</summary>'+
      rows.map(({index,use,rank})=>{
        const active=index===-1?!selected:use===selected
        const hint=rank===2?t('Rester','Leftovers'):rank===1?t('Finns hemma','In stock'):rank===-1?t('Original','Original'):''
        return '<button data-action="pickSide'+index+'" aria-pressed="'+active+'">'+(active?'✓ ':'')+
          escapeText(lang.en?lang.translate(use):use)+(hint?'<small>'+hint+'</small>':'')+'</button>'
      }).join('')+'</details>'
  }
  function sideNotice(k) {
    if (!detailDate || cooked[detailDate]) return ''
    const side = detailSide(k)
    if(side && originalsOnly[detailDate]?.recipe===k)return ''
    if (!side)
      return originalsOnly[detailDate] === k
        ? btn('toggleSide', 'Anpassa efter skafferiet', 'mini')
        : ''
    return (
      '<div class="batch"><b>Anpassat efter ditt skafferi</b><p>' +
      side.use +
      ' ersätter ' +
      side.original.toLowerCase() +
      '. Inköpslistan och stegen är uppdaterade.</p>' +
      btn('toggleSide', 'Använd originalrecept', 'mini') +
      '</div>'
    )
  }
  function recipeHeader(k) {
    const r = recipes[k]
    const prep=sundayFor(k,detailDate)
    const timing = prep?.done && prep.covered<detailCount()
      ? 'Ca '+r[2]+' min · '
      : detailSide(k)?.minutes
      ? 'Ca ' + detailSide(k).minutes + ' min · '
      : (prep || detailAllocation(k).items[0]?.adapted) && publishedDishes[k]?.reuse?.minutes
        ? 'Ca '+publishedDishes[k].reuse.minutes+' min · '
      : sundayFor(k, detailDate) && publishedDishes[k]?.prep
        ? 'Ca ' + publishedDishes[k].prep.minutes + ' min · '
        : sundayFor(k, detailDate)?.i === 3
          ? 'Ca ' + publishedDishes[k].meatballs.minutes + ' min · '
          : r[2] === '–'
            ? ''
            : (dinnerCatalog[k] ? 'Ca ' : '') + r[2] + ' min · '
    const dayLabel = detailDate
      ? (detailDate === today()
          ? 'Idag'
          : days[days.findIndex((_, j) => shift(week, j) === detailDate)]) +
        ' · '
      : ''
    const count = fmt(detailCount(), 'portion')
    return (
      '<div class="dishTop">' +
      img(k) +
      organize(k) +
      '</div><h1 class="dishName">' +
      escapeText(detailSide(k)?.title || r[0]) +
      '</h1><div class="row dishMeta"><span>' +
      dayLabel +
      (isVegan(k) ? 'Veganskt · ' : '') +
      timing.replace(/ · $/, '') +
      '</span>' +
      (detailDate && (cooked[detailDate] || detailDate < today())
        ? count
        : btn('mealSize', count + '　✎', 'mini')) +
      '</div>'
    )
  }
  function ratingPage() {
    return (
      btn('profile', '← Min profil', 'profileBack') +
      '<h1>Menyval</h1><p class="sub">Tryck på Ångra för att återställa ett recept.</p>' +
      [1, -1]
        .map((value) => {
          const matches = recipeIds()
            .map((j) =>
              recipes[j] && ratings[j] === value
                ? '<div class="row ratingItem"><b>' +
                  escapeText(recipes[j][0]) +
                  '</b>' +
                  btn('clearRating' + j, 'Ångra', 'mini') +
                  '</div>'
                : ''
            )
            .join('')
          return (
            '<h2>' +
            (value === 1 ? 'Prioriterade' : 'Uteslutna') +
            '</h2>' +
            (matches || '<p class="sub">Inga recept ännu.</p>')
          )
        })
        .join('')
    )
  }
  let organizing = -1
  function groupForm() {
    return (
      btn('closeGroup', '← Tillbaka') +
      '<h1>' +
      (organizing < 0 ? 'Ny samling' : 'Mina samlingar') +
      '</h1>' +
      (organizing < 0
        ? ''
        : '<p>' +
          escapeText(recipes[organizing][0]) +
          '</p>' +
          collections
            .map((g, j) =>
              btn(
                'membership' + j,
                (g.ids.includes(organizing) ? '✓ ' : '＋ ') + escapeText(g.name)
              )
            )
            .join('') +
          btn('closeGroup', 'Klar', 'cta')) +
      '<div class="stockform"><label>Ny samling<input name="groupName" maxlength="36" placeholder="T.ex. Barnens favoriter"></label><p role="alert"></p>' +
      btn('addGroup', 'Skapa samling', 'cta') +
      '</div>'
    )
  }

  const option = (x, value, label = x) =>
    `<option value="${x}" ${x === value ? 'selected' : ''}>${label}</option>`
  function displayFood(name){
    if (!lang.en || !name) return name
    const translated=lang.exact(name)
    return canonicalFood(translated)===name ? translated : name
  }
  function ingredientRow(x = {}) {
    return `<div class="ingredient"><input autocomplete="off" aria-label="Ingrediens" placeholder="Råvara" maxlength="60" value="${escapeText(displayFood(canonicalFood(x.name || '')))}"><input aria-label="Mängd" placeholder="Antal" inputmode="decimal" value="${x.q || ''}"><select aria-label="Enhet">${cookbook.units.map((u) => option(u, x.unit || 'g')).join('')}</select><button data-action="discard" aria-label="Ta bort ingrediens">×</button></div>`
  }
  function editor() {
    return (
      btn('book', '← Mina recept') +
      attribution(draft.post) +
      `<div class="stockform"><h1>${editingRecipe < 0 ? (draft.post == null ? 'Nytt recept' : 'Granska recept') : 'Ändra recept'}</h1>
          <label>Namn<input name="title" maxlength="60" value="${escapeText(draft.title || '')}"></label>
          <div class="row"><label>Portioner<input type="number" min="1" name="servings" value="${draft.servings}"></label>
          <label>Minuter<input name="minutes" type="number" placeholder="Valfritt" value="${draft.minutes || ''}"></label></div>
          <h2>Ingredienser</h2><p class="sub">Kontrollera namn, mängder och enheter. Utan angiven enhet föreslår vi st.</p>
          <div class="items">${draft.items.map(ingredientRow).join('') || ingredientRow()}</div>${btn('more', '＋ Lägg till ingrediens')}
          ${draft.video ? '<h2>Gör så här</h2>' + videoLink(draft.video) + cookingNotes(draft.steps) : '<label>Gör så här<textarea rows="5" name="steps">' + escapeText(draft.steps || '') + '</textarea></label>'}
          <input type="hidden" name="privacy" value="${shared ? 1 : 0}">
          <p class="sub">${shared ? 'Alla i familjen kan se och ändra receptet.' : user ? 'Bara du ser receptet i din privata profil.' : 'Receptet sparas bara på den här enheten.'}</p>
          <p role="alert"></p>${btn('commit', 'Spara recept', 'cta')}</div>`
    )
  }
  function commit() {
    const field = (n) => el.querySelector('[name="' + n + '"]').value.trim()
    const title = field('title'),
      servings = +field('servings'),
      minutes = +field('minutes')
    const items = Array.from(el.querySelectorAll('.ingredient'), (row) => {
      const [food, q, u] = row.children
      const name = canonicalFood(food.value)
      return {
        name: name.charAt(0).toUpperCase() + name.slice(1),
        q: Number(q.value.replace(',', '.')),
        unit: u.value,
      }
    })
    if (
      !title ||
      title.length > 60 ||
      /[<>|]/.test(title) ||
      Object.values(recipes).some(
        (r, j) =>
          r && j !== editingRecipe && r[0].toLowerCase() === title.toLowerCase()
      )
    )
      return 'Välj ett unikt namn med högst 60 tecken.'
    if (
      !Number.isInteger(servings) ||
      servings < 1 ||
      servings > 100 ||
      !Number.isInteger(minutes) ||
      minutes < 0
    )
      return 'Ange 1–100 portioner och eventuell tid i hela minuter.'
    if (
      !items.length ||
      items.some(
        (x) =>
          !x.name ||
          x.name.length > 60 ||
          /[<>|]/.test(x.name) ||
          !(x.q > 0 && x.q <= 100000)
      )
    )
      return 'Ange namn och mängd för varje råvara eller ta bort tomma rader.'
    const id = editingRecipe < 0 ? base.length + personal.length : editingRecipe
    personal[id - base.length] = {
      title,
      servings,
      minutes,
      items,
      steps: field('steps'),
      video: draft.video,
      post: draft.post,
      sourceUrl: draft.video || posts[draft.post]?.url,
      creator: posts[draft.post]?.creator,
      privacy: +field('privacy'),
    }
    const savedVideo = videos.findIndex((v) => v.video === draft.video)
    if (savedVideo >= 0) videos.splice(savedVideo, 1)
    const pending = inspiration.indexOf(draft.post)
    if (pending >= 0) inspiration.splice(pending, 1)
    refreshRecipes()
    ratings[id] ??= 0
    if (blocked(id)) invalidate((k) => k === id)
    save()
    return ''
  }
  // Keep the active quantity above the software keyboard even after a
  // validation message changes the height of the preparation panel.
  function revealQuantity() {
    const field = document.activeElement
    if (!field?.matches('.weightPanel input[inputmode]')) return
    const box = field.getBoundingClientRect()
    const viewport = window.visualViewport
    const top = viewport?.offsetTop || 0
    const bottom = top + (viewport?.height || innerHeight)
    if (box.top < top + 54 || box.bottom > bottom - 80)
      window.scrollBy(
        0,
        box.top - top - Math.max(60, (bottom - top - box.height) / 2)
      )
  }
  window.visualViewport?.addEventListener('resize', revealQuantity)
  el.addEventListener('focusin', () => requestAnimationFrame(revealQuantity))
  // One picker for recipe rows, pantry lots, leftovers and shopping extras.
  const foodSelector = '[name=food], [name=product], .ingredient input[aria-label="Ingrediens"]'
  let activeFood, suggestionBox, pendingFoodTap
  function showPieceEstimate(){
    const note=el.querySelector('[data-piece-estimate]')
    if(!note) return
    const name=canonicalFood(el.querySelector('[name=food]').value)
    const grams=produceWeights.get(name)
    note.hidden=!grams
    note.textContent=grams ? '1 st ≈ '+grams+' g. Ange gram eller kilo om du vet vikten.' : ''
  }
  function closeFood(){
    activeFood?.setAttribute('aria-expanded','false')
    suggestionBox?.remove()
    suggestionBox = activeFood = null
  }
  function showFoods(input, category = -1){
    closeFood()
    activeFood=input
    input.setAttribute('aria-expanded','true')
    input.setAttribute('aria-controls','foodOptions')
    const box=document.createElement('div')
    suggestionBox=box
    box.id='foodOptions'
    box.className='foodOptions'
    const anchor=input.closest('.ingredient,label') || input
    anchor.after(box)
    const left=input.name==='food' && addingLeft
    const search=input.value.trim()
    const matches=foodMatch(search).filter(x=>input.name!=='food'||!isWater(x.name))
    if(left && search){
      for(const recipe of Object.values(recipes)){
        if(recipe && foodKey(recipe[0]).includes(foodKey(search)))
          matches.push({name:recipe[0],unit:'portion'})
      }
    }
    const recent=[...new Set(stock.filter(x=>!isWater(x.name)).reverse().map(x=>canonicalFood(x.name)))].slice(0,5)
    let rows=matches
    if(category>=0) rows=matches.filter(x=>productInfo(x.name)[0]===category)
    else if(!search){
      const preferred=left ? matches.filter(x=>x.cooked && (sideNames.includes(x.name)||cookedTypes.includes(x.name))) :
        (recent.length ? recent : ['Kycklingfilé','Nötfärs','Mjölk','Ägg','Ris']).map(n=>foodIndex.get(foodKey(n))).filter(Boolean)
      rows=preferred
    }
    const add=(name,fn,cls)=>{
      const b=document.createElement('button')
      b.type='button'
      b.className=cls
      b.textContent=name
      b.onclick=e=>{e.preventDefault();e.stopPropagation();fn()}
      box.append(b)
      return b
    }
    const select=item=>{
      input.value=lang.en && foodIndex.get(foodKey(lang.exact(item.name)))?.name===item.name ? lang.exact(item.name) : item.name
      const row=input.closest('.ingredient')
      const unit=row?.querySelector('select') || (input.name==='food' && el.querySelector('[name=unit]'))
      const amount=row?.children[1] || el.querySelector('[name=amount]')
      if(unit && !amount?.value && [...unit.options].some(o=>o.value===item.unit)) unit.value=item.unit
      if(left && el.querySelector('[data-cooked]')) {
        const c=el.querySelector('[data-cooked]')
        c.value=[...c.options].some(o=>o.value===item.name)?item.name:''
      }
      closeFood()
      showPieceEstimate()
      amount?.focus()
    }
    add('Stäng',closeFood,'foodClose')
    const heading=document.createElement('b')
    heading.textContent=category>=0 ? departments[category][0] : search ? 'Förslag' : left ? 'Tillagade rester' : recent.length ? 'Senast använda' : 'Vanliga råvaror'
    box.append(heading)
    if(!search && category<0){
      const categories=document.createElement('div')
      categories.className='foodGroups'
      box.append(categories)
      departments.forEach(([label],i)=>categories.append(add(label,()=>showFoods(input,i),'foodGroup')))
    }
    if(category>=0) add('← Alla kategorier',()=>showFoods(input),'foodBack')
    const list=document.createElement('div')
    list.className='foodHits'
    box.append(list)
    for(const item of rows.slice(0,category>=0?rows.length:20)){
      const b=add(item.name,()=>select(item),'foodHit')
      b.insertAdjacentHTML('afterbegin',foodIcon(productInfo(item.name)[1]))
      list.append(b)
    }
    if(search && !foodIndex.has(foodKey(search)))
      add('Använd eget namn: '+search,()=>{closeFood();input.blur()},'foodCustom')
  }
  el.addEventListener('focusin',e=>{
    if(e.target.matches(foodSelector)) showFoods(e.target)
    else if(pendingFoodTap && suggestionBox) return
    else if(!suggestionBox?.contains(e.target)) closeFood()
  })
  el.addEventListener('pointerdown',e=>{
    // Do not move the tapped control between pointerdown and click.
    pendingFoodTap=!!suggestionBox && e.target!==activeFood && !suggestionBox.contains(e.target)
  },true)
  el.addEventListener('pointercancel',()=>{pendingFoodTap=false},true)
  el.addEventListener('click',e=>{
    pendingFoodTap=false
    if(e.target!==activeFood && !suggestionBox?.contains(e.target) && !e.target.closest('label')?.contains(activeFood))closeFood()
  },true)
  el.addEventListener('keydown',e=>{
    if(!suggestionBox) return
    if(e.key==='Escape') closeFood()
    else if(e.key==='ArrowDown' && e.target===activeFood){
      e.preventDefault()
      suggestionBox.querySelector('.foodHit')?.focus()
    }
  })
  function filterAvoid(text){
    const hits=new Set(foodMatch(text).map(x=>x.name))
    let visible=0
    for(const input of el.querySelectorAll('input[name=avoid]')){
      const name=foods[input.value]
      const match=text ? hits.has(name)||foodKey(name).includes(foodKey(text)) : visible<12
      input.parentNode.hidden=!(match||input.checked)
      if(match) visible++
    }
  }
  el.oninput = (e) => {
    if(e.target.matches('[name=food]')) showPieceEstimate()
    if(e.target.matches(foodSelector)) return showFoods(e.target)
    if(e.target.matches('[data-avoid-filter]')) return filterAvoid(e.target.value.trim())
    if (e.target.matches('.weightPanel input[inputmode]'))
      requestAnimationFrame(revealQuantity)
    if (e.target.dataset.pool !== undefined)
      return updatePool(e.target.dataset.pool, { value: e.target.value })
    if (e.target.hasAttribute('data-mince')) {
      mince.value = e.target.value
      showAllocation()
      return
    }
    if (e.target.dataset.weight !== undefined) {
      const i = +e.target.dataset.weight
      mince.suggest = { ...mince.suggest, [i]: !e.target.value }
      draftWeights[i] = e.target.value ? Number(e.target.value) : people * 125
      showAllocation()
      return
    }
    if (e.target.hasAttribute('data-dinner-query')) {
      dinnerQuery = e.target.value
      el.querySelector('.otherMeals').innerHTML = otherMeals(pickedRecipes().filter(k=>!previewPlan.includes(k)))
      return
    }
    if(e.target.matches('[data-find-meal]')){
      const panel=e.target.closest('.inlineChoices')
      let count=0
      for(const row of panel.querySelectorAll('button.line')){
        row.hidden=!recipeMatches(Number(row.dataset.action.match(/\d+$/)[0]),e.target.value)
        if(!row.hidden) count++
      }
      panel.querySelector('[data-empty-meals]').hidden=count>0
      return
    }
    if (e.target.type !== 'search') return
    term = e.target.value
    el.querySelector('[data-results]').innerHTML = libraryResults()
  }
  function purchaseStorage(name){
    const key=foodKey(name)
    if(/^(fryst|frysta|frozen) |^glass$|^ice cream$/.test(key))return 'freezer'
    if(/^(potatis|lok|gul lok|rod lok|vitlok|banan|tomat|kaffe)$/.test(key))return 'cupboard'
    const category=productInfo(name)[0]
    return [0,1,2].includes(category)?'fridge':[3,4].includes(category)?'cupboard':''
  }
  function recordPurchase(name, q, unit, expiry = '', storage = purchaseStorage(name)) {
    if (isWater(name)) return
    stock.push({
      id: crypto.randomUUID(),
      purchaseWeek: week,
      storage,
      name:canonicalFood(name),
      q,
      unit,
      left: false,
      expiry,
    })
    reconcileShopping()
    save()
    draw()
  }
  function purchaseDialog({ product, qty, unit },extra=null) {
    if(extra){
      product=canonicalFood(extra.name)
      const m=extra.amount.trim().toLowerCase().match(/^(\d+(?:[.,]\d{1,3})?)\s*(g|gr|grams?|kg|kilos?|ml|dl|l|liters?|litres?|st|stycken|pcs|pieces?)?$/)
      const u=m?.[2]
      qty=m?m[1].replace(',','.'):''
      unit=u?(/^gr/.test(u)?'g':u.startsWith('kilo')?'kg':u.startsWith('li')?'l':/^(st|p)/.test(u)?'st':u):
        m?'st':foodIndex.get(foodKey(product))?.unit||'st'
    }
    const perPiece = unit==='g' && produceWeights.get(canonicalFood(product))
    const units =
      extra?['g','kg','ml','dl','l','st']:perPiece ? ['g','kg','st'] : unit === 'g' ? ['g', 'kg'] : unit === 'ml' ? ['ml', 'dl', 'l'] : [unit]
    const box = document.createElement('dialog')
    const openedWeek = week
    box.innerHTML = `<form class="stockform"><small>${escapeText(product)}</small>
          <h2>Hur mycket köpte du?</h2>
          <p>På listan · ${extra?escapeText(extra.amount||'–'):fmt(+qty, unit)}${perPiece ? " · 1 st ≈ "+perPiece+" g" : ""}</p>
          <div class="row"><label>Mängd<input name="quantity" required inputmode="decimal" value="${qty}"></label>
          <label>Enhet<select name="measure">${units.map((u) => option(u, unit)).join('')}</select></label></div>
          ${storageField(purchaseStorage(product))}
          <label>Utgångsdatum (valfritt)<input type="date" name="expiry"></label>
          <p class="sub" role="status"></p><button class="cta" type="submit">Lägg i skafferiet</button>
          ${extra?'<button translate="no" type="button" data-only class="link">'+(lang.en?'Check off without adding to pantry':'Bocka av utan att lägga i skafferiet')+'</button>':''}
          <button type="button" class="link cancel">Avbryt</button></form>`
    document.body.append(box)
    const form = box.querySelector('form'),
      { quantity, measure, expiry } = form.elements
    const status = box.querySelector('[role=status]')
    function preview() {
      const raw = quantity.value.trim().replace(',', '.')
      if(extra&&!raw){status.textContent='';return}
      const amount = Number(raw)
      if (
        !/^\d+(\.\d{1,3})?$/.test(raw) ||
        amount <= 0 ||
        amount > 1000000 ||
        (measure.value === 'st' && !Number.isInteger(amount))
      ) {
        status.textContent =
          measure.value === 'st'
            ? 'Ange ett positivt heltal.'
            : 'Ange en positiv mängd med högst tre decimaler.'
        return
      }
      if(extra){status.textContent='';return amount}
      const diff =
        Math.round((amount * (measure.value==='st' && perPiece || factors[measure.value]) - Number(qty)) * 1000) /
        1000
      if (expiry.value || week > current) {
        const after = shopping(
          plan,
          weekCounts(),
          stockForWeek([
            ...stock,
            {
              id: 'preview',
              purchaseWeek: week,
              name: product,
              q: amount,
              unit: measure.value,
              expiry: expiry.value,
              left: false,
            },
          ]),
          [],
          recipes,
          needs,
          week,
          [],
          cooked
        )
        const missing = after.find((x) => x.name === product && x.unit === unit)
        status.textContent = missing
          ? fmt(missing.q, unit) +
            ' står kvar efter att tidigare middagar räknats av.'
          : 'Köpet täcker veckans behov.'
        return amount
      }
      status.textContent =
        diff > 0
          ? fmt(diff, unit) + ' extra till skafferiet.'
          : diff < 0
            ? fmt(-diff, unit) + ' står kvar på listan.'
            : 'Precis vad som står på listan.'
      return amount
    }
    expiry.oninput = preview
    let edited = false
    quantity.oninput = () => {
      edited = true
      preview()
    }
    quantity.onfocus = () => quantity.select()
    measure.onchange = () => {
      if (!edited && !extra) {
        const n = measure.value==='st' && perPiece ? Math.ceil(Number(qty)/perPiece) : Number(qty) / factors[measure.value]
        quantity.value =
          n > 0 && Number.isInteger(n * 1000) ? String(n).replace('.', ',') : ''
      }
      preview()
      quantity.focus()
      quantity.select()
    }
    form.onsubmit = (e) => {
      e.preventDefault()
      const amount = preview()
      if (!amount || !box.open) return
      box.close()
      if (week!==openedWeek||!el.isConnected||isWater(product))return
      if(extra){
        const index=extras.indexOf(extra)
        if(index<0)return
        extras.splice(index,1)
      }
      recordPurchase(product, amount, measure.value, expiry.value, form.elements.storage.value)
    }
    if(extra)box.querySelector('[data-only]').onclick=()=>{
      const index=extras.indexOf(extra)
      box.close()
      if(index<0||!el.isConnected)return
      extras.splice(index,1)
      save()
      draw()
    }
    box.querySelector('.cancel').onclick = () => box.close()
    box.onclose = () => box.remove()
    preview()
    box.showModal()
  }
  function storageName(value) {
    return ({fridge:lang.en?'Fridge':'Kyl',freezer:lang.en?'Freezer':'Frys',
      cupboard:lang.en?'Cupboard':'Torrvaror',all:lang.en?'All':'Alla',
      leftovers:lang.en?'Leftovers':'Rester'})[value] || ''
  }
  function storageField(value, cookedFood=false) {
    return '<label translate="no">'+(lang.en?'Storage':'Förvaring')+
      '<select name="storage">'+(cookedFood?['freezer','fridge']:['','fridge','freezer','cupboard'])
        .map(k=>option(k,value,storageName(k)||(lang.en?'Unspecified':'Ej angivet'))).join('')+'</select></label>'
  }
  function visibleStock(x) {
    if(storageFilter==='soon')return !!x.expiry && x.expiry>=today() && x.expiry<=shift(today(),3)
    if(storageFilter==='past')return !!x.expiry && x.expiry<today()
    return !isWater(x.name) && (storageFilter==='all'||(storageFilter==='leftovers'?x.left:x.storage===storageFilter))
  }
  function dateFilters() {
    const dated=stock.filter(x=>!isWater(x.name)&&x.expiry)
    const past=dated.filter(x=>x.expiry<today()).length
    const soon=dated.filter(x=>x.expiry>=today()&&x.expiry<=shift(today(),3)).length
    return '<div class="dateFilters" translate="no">'+[
      ['soon',soon,lang.en?'Due within 3 days':'Går ut inom 3 dagar'],
      ['past',past,lang.en?'Date passed':'Datum passerat']
    ].filter(([,n])=>n).map(([k,n,title])=>
      '<button class="expiry '+k+'" data-action="storage-'+(storageFilter===k?'all':k)+'" aria-pressed="'+(k===storageFilter)+'">'+title+' · '+n+'</button>'
    ).join('')+'</div>'
  }
  function storageButton(x,j){
    if(!['fridge','freezer'].includes(x.storage))return ''
    const label=(lang.en?'Change storage for ':'Ändra förvaring för ')+displayFood(x.name)
    return '<button translate="no" class="locationChip '+x.storage+'" data-action="relocate'+j+'" aria-label="'+
      escapeText(label+' · '+storageName(x.storage))+'"><span>'+storageName(x.storage)+
      ' <svg width="12" height="8" aria-hidden="true"><path d="M1 1l5 5 5-5" fill="none" stroke="currentColor" stroke-width="1.7"/></svg></span></button>'
  }
  function pantryActions(item){
    return new Promise(resolve=>{
      const box=document.createElement('dialog')
      box.className='purchaseReview pantryActions'
      box.translate=false
      box.setAttribute('aria-labelledby','lotTitle')
      const t=(sv,en)=>lang.en?en:sv
      const past=item.expiry&&item.expiry<today()
      const button=(key,label)=>'<button type="button" data-lot="'+key+'">'+label+'</button>'
      const used=button('used',t('Använt','Used'))
      const discard=button('discard',t('Släng','Discard'))
      const edit=button('edit',past?t('Redigera datum eller vara','Edit date or item'):t('Redigera','Edit'))
      const move=['fridge','freezer'].includes(item.storage)?button('move',item.storage==='fridge'?
        t('Flytta till frys','Move to freezer'):t('Flytta till kyl','Move to fridge')):''
      box.innerHTML='<h2 id="lotTitle">'+escapeText(displayFood(item.name))+'</h2><p>'+
        escapeText(fmt(item.q,item.unit).replace('portioner',t('portioner','servings')))+
        (item.storage?' · '+storageName(item.storage):'')+expiryBadge(item.expiry)+'</p>'+
        (past?discard+edit+used+move:used+move+edit+discard)+button('cancel',t('Avbryt','Cancel'))
      box.onclick=e=>{
        const action=e.target.closest('button')?.dataset.lot
        if(action)box.close(action)
      }
      box.onclose=()=>{box.remove();resolve(box.returnValue)}
      document.body.append(box)
      box.showModal()
    })
  }
  function moveDialog(item,destination,removal=''){
    return new Promise(resolve=>{
      const box=document.createElement('dialog')
      box.className='purchaseReview moveSheet'
      box.translate=false
      box.setAttribute('aria-labelledby','moveTitle')
      const t=(sv,en)=>lang.en?en:sv
      const title=removal==='used'?t('Använt','Used'):removal==='discard'?t('Släng','Discard'):
        lang.en?(destination==='freezer'?'Move to freezer':'Move to fridge'):
        (destination==='freezer'?'Flytta till frys':'Flytta till kyl')
      const date=item.expiry||''
      const unit=baseUnit(item.unit), total=Number((item.q*factors[item.unit]).toFixed(6))
      const whole=unit==='st'||(unit==='portion'&&Number.isInteger(total))
      const amountLabel=n=>fmt(n,unit).replace('portioner',t('portioner','servings')).replace(/ st$/,t(' st',' pcs'))
      const amountPicker=whole&&total<=1?'':'<fieldset class="moveAmount"><legend>'+t('Hur mycket?','How much?')+'</legend>'+
        '<div>'+[['all',t('Allt','All')],['half',t('Hälften','Half')],['custom',t('Annat','Custom')]]
          .filter(([k])=>k!=='half'||(!whole||total%2===0)&&Number((total/2).toFixed(3))===total/2)
          .map(([k,label])=>'<button type="button" data-size="'+k+'" aria-pressed="'+(k==='all')+'">'+label+'</button>').join('')+
        '</div><label hidden>'+t('Mängd','Amount')+'<input name="quantity" disabled required inputmode="'+(whole?'numeric':'decimal')+'" maxlength="16"> '+escapeText(unit)+'</label>'+
        '<output aria-live="polite"></output></fieldset>'
      box.innerHTML='<form><h2 id="moveTitle">'+title+'?</h2><b>'+escapeText(displayFood(item.name))+' · '+
        escapeText(fmt(item.q,item.unit).replace('portioner',lang.en?'servings':'portioner'))+'</b><p>'+
        (removal?[storageName(item.storage),date].filter(Boolean).map(escapeText).join(' · '):
          storageName(item.storage)+' → '+storageName(destination))+'</p>'+amountPicker+
        (removal?'<p>'+t('Skafferi och inköpslista uppdateras.','Your pantry and shopping list will update.')+'</p>':'<fieldset><legend>'+
        (lang.en?'Expiry date':'Utgångsdatum')+'</legend>'+
        '<label><input type="radio" name="choice" value="keep" checked>'+
        (date?(lang.en?'Keep ':'Behåll ')+escapeText(date):(lang.en?'No date':'Utan datum'))+'</label>'+
        '<label><input type="radio" name="choice" value="change">'+(lang.en?'Set a new date':'Ange nytt datum')+'</label>'+
        '<input type="date" name="expiry" hidden disabled required aria-label="'+(lang.en?'New expiry date':'Nytt utgångsdatum')+'">'+
        (date?'<label><input type="radio" name="choice" value="remove">'+(lang.en?'Remove date':'Ta bort datumet')+'</label>':'')+
        '</fieldset>')+'<button type="submit" class="cta">'+(removal?t('Bekräfta','Confirm'):title)+'</button><button type="button" class="link">'+
        (lang.en?'Cancel':'Avbryt')+'</button></form>'
      const form=box.querySelector('form'),fields=form.elements
      let result=null,amount=total
      const input=fields.quantity
      if(input){
        const output=form.querySelector('output')
        function preview(){
          const valid=amount>0 && amount<=total && (!whole||Number.isInteger(amount))
          const error=t('Ange en giltig mängd upp till ','Enter a positive amount up to ')+amountLabel(total)
          input.setCustomValidity(valid?'':error)
          output.textContent=valid?(removal?title:t('Flyttas','Moving'))+' · '+amountLabel(amount)+' · '+
            t('Kvar','Remaining')+' · '+amountLabel(total-amount):error
        }
        for(const button of form.querySelectorAll('[data-size]'))button.onclick=()=>{
          for(const b of form.querySelectorAll('[data-size]'))b.setAttribute('aria-pressed',String(b===button))
          const mode=button.dataset.size
          input.disabled=input.parentElement.hidden=mode!=='custom'
          if(input.disabled){amount=mode==='half'?total/2:total;preview()}
          else{input.focus();input.select();input.oninput()}
        }
        input.oninput=()=>{
          const value=input.value.trim().replace(',','.')
          amount=/^\d+(\.\d{1,3})?$/.test(value)?Number(value):NaN
          preview()
        }
        preview()
      }
      if(!removal)form.onchange=()=>{fields.expiry.hidden=fields.expiry.disabled=fields.choice.value!=='change'}
      form.onsubmit=e=>{
        e.preventDefault()
        const expiry=removal?date:fields.choice.value==='change'?fields.expiry.value:fields.choice.value==='remove'?'':date
        result={expiry,amount,total,unit}
        box.close()
      }
      form.querySelector('button.link').onclick=()=>box.close()
      box.onclose=()=>{box.remove();resolve(result)}
      document.body.append(box)
      box.showModal()
    })
  }
  function prepCard(x,j,reservation) {
    const b=x.prepLot
    const status=!usableLot(x,prefs?.allergy)?(lang.en?'Excluded by allergy filter':'Utesluten av allergifiltret'):
      x.expiry && x.expiry<today() ? (lang.en?'Expired':'Utgånget'):
      reservation ? (lang.en?'Reserved for ':'Reserverad för ')+reservation.date+' · '+
        (lang.en?lang.translate(recipes[reservation.k][0]):recipes[reservation.k][0]) :
      (lang.en?'Unassigned':'Inte bokad')
    return '<div class="batch" translate="no"><b>'+escapeText(lang.en?lang.translate(x.name):x.name)+
      ' · '+x.q+(lang.en?' servings':' portioner')+'</b><p>'+storageButton(x,j)+' · '+
      (lang.en?'Prepared ':'Tillagad ')+escapeText(b.date)+(x.expiry?' · '+expiryBadge(x.expiry):'')+
      '</p><p>'+escapeText(status)+'</p>'+btn('package'+j,lang.en?'Manage':'Hantera')+'</div>'
  }
  function pantryGroups(left) {
    const groups = new Map(),
      now = today()
    stock
      .map((x, j) => ({ x, j }))
      .filter(({ x }) => !x.prepLot && x.left === left && visibleStock(x))
      .sort((a, b) => byDate(a.x.expiry, b.x.expiry))
      .forEach((row) => {
        const key = canonicalFood(row.x.name).toLowerCase() + '|' + (pieceWeight(row.x) ? 'g' : baseUnit(row.x.unit))
        if (!groups.has(key)) groups.set(key, [])
        groups.get(key).push(row)
      })
    if (!groups.size) return '<p class="sub">Inget tillagt ännu.</p>'
    const aisles = departments.map(() => [])
    for (const rows of groups.values()) {
      const [i, icon] = left ? [0, 'leftovers'] : productInfo(rows[0].x.name)
      aisles[i].push(inventoryItem(rows, icon))
    }
    return left ? aisles[0].join('') : renderAisles(aisles)
    function inventoryItem(rows, icon) {
      const { x } = rows[0]
      const name = escapeText(x.name)
      const valid = rows.filter(
        ({ x }) => (!x.expiry || x.expiry >= now) && (!x.from || x.from <= now)
      )
      const total = valid.reduce((sum, { x }) => sum + x.q * stockFactor(x), 0)
      const unit = pieceWeight(x) ? 'g' : baseUnit(x.unit)
      const display =
        unit === 'g' && total >= 1000
          ? fmt(total / 1000, 'kg')
          : fmt(total, unit)
      const grouped = rows.length > 1
      const entries = rows
        .map(({ x, j }) => {
          const first = grouped && valid.length > 1 && j === valid[0].j
          const label = grouped
            ? first
              ? 'Använd först'
              : 'Förpackning'
            : name
          const date = x.expiry
            ? expiryBadge(x.expiry)
            : grouped
              ? '<br><span class="sub">Utan datum</span>'
              : ''
          const chip=storageButton(x,j)
          return '<div class="stockLine">'+btn(
            'item' + j,
            (grouped ? '' : '<span class="pantryName">' + foodIcon(icon)) +
              '<span>' +
              label +
              (x.storage&&!chip?'<br><small translate="no">'+storageName(x.storage)+'</small>':'') +
              (left && prefs?.allergy?.length && !usableLot(x,prefs.allergy)
                ? '<br><small translate="no">'+(lang.en?'Excluded by allergy filter':'Utesluten av allergifiltret')+'</small>':'') +
              date +
              '</span>' +
              (grouped ? '' : '</span>') +
              '<b>' +
              fmt(x.q, x.unit) +
              ' ›</b>',
            'inventory row'
          ) + chip+'</div>'
        })
        .join('')
      const matching=valid.filter(row=>usableLot(row.x,prefs?.allergy))
      const tip = left && matching.length ? reuseIdeas({ ...matching[0].x, unit,
        q:matching.reduce((n,row)=>n+row.x.q*stockFactor(row.x),0) }) : ''
      if (!grouped) return entries + tip
      return (
        '<details class="lots"><summary class="row"><span class="pantryName">' +
        foodIcon(icon) +
        '<b>' +
        name + (valid[0]?.x.expiry ? expiryBadge(valid[0].x.expiry) : '') +
        '</b></span><b>' +
        display +
        '</b><span class="lotCount">' + rows.length + (left ? ' rester' : ' förp.') + '</span></summary>' +
        (valid.length < rows.length
          ? '<p class="sub">Endast tillgängliga mängder ingår i summan.</p>'
          : '') +
        entries +
        '</details>' + tip
      )
    }
  }
  const departments = [
    [
      'Frukt & grönt',
      [
        [/tomat/, 'tomato'],
        [/sallad|spenat|kål/, 'greens'],
        [/morot|moröt/, 'carrot'],
        [/potatis/, 'potato'],
        [/vitlök/, 'garlic'],
        [/lök/, 'onion'],
        [/basilika|persilja|dill|koriander/, 'herbs'],
        [/paprika/, 'pepper'],
        [/gurka/, 'cucumber'],
        [/citron/, 'lemon'],
        [/lime/, 'lime'],
        [/äpp/, 'apple'],
        [/banan/, 'banana'],
        [/broccoli|grönsak/, 'broccoli'],
        [/avokado/, 'avocado'],
        [/svamp|champinjon/, 'mushroom'],
      ],
    ],
    [
      'Kött & fisk',
      [
        [/färs/, 'mince'],
        [/kyckling|kalkon/, 'chicken'],
        [/bacon/, 'bacon'],
        [/kött|biff|fläsk|högrev|grytbitar/, 'steak'],

        [/korv/, 'sausage'],
        [/lax/, 'salmon'],
        [/fisk|torsk/, 'fish'],
        [/räk/, 'shrimp'],
      ],
    ],
    [
      'Mejeri & ägg',
      [
        [/grädde|fraiche|fraîche/, 'cream'],
        [/mjölk|yoghurt|fil$/, 'milk'],
        [/ost|parmesan|mozzarella/, 'cheese'],
        [/smör/, 'butter'],
        [/ägg/, 'eggs'],
      ],
    ],
    [
      'Bröd',
      [
        [/hamburgerbröd|hamburgarbröd/, 'bun'],
        [/tortilla|pita/, 'tortilla'],
        [/bröd|fralla/, 'bread'],
      ],
    ],
    [
      'Torrvaror',
      [
        [/(?:^|\s|jasmin|basmati|fullkorn|mat|gröt)ris\b/, 'rice'],
        [/pasta|spaghetti|makaron|lasagne/, 'pasta'],
        [/mjöl/, 'flour'],
        [/havre/, 'oats'],
        [/bön|lins|kikärt/, 'beans'],
        [/olja/, 'oil'],
        [/salt|krydd|peppar/, 'spice'],
        [/kaffe|^te$/, 'coffee'],
      ],
    ],
    ['Övrigt', []],
  ]
  function productInfo(name) {
    const key=foodKey(name)
    const category=foodIndex.get(key)?.category
    if(['grona artor','frysta artor','artor','green peas'].includes(key))return [category??0,'green-peas']
    if(['keso','cottage cheese','cottage chees'].includes(key))return [category??2,'cottage-cheese']
    if(['notbringa','oxbringa','beef brisket'].includes(key))return [category??1,'brisket']
    if (['rodbeta','rodbetor'].includes(key)) return [category??0,'beetroot']
    if (['kikartor','kokta kikartor','kikarta'].includes(key)) return [category??4,'chickpeas']
    if (['ost','skivad ost','ostskivor','ostskiva'].includes(key)) return [category??2,'sliced-cheese']
    const item=foodIndex.get(key)
    if(item?.icon) return [item.category,item.icon]
    const n = name.trim().toLowerCase()
    if (
      /krydd|salt|peppar|curry|spiskummin|paprikapulver|kanel|timjan|lagerblad|oregano|malen koriander/.test(
        n
      )
    )
      return [4, 'spice']
    if (/buljong|senap|vinäger/.test(n)) return [4, 'sauce']
    if (/olja/.test(n)) return [4, 'oil']
    if (/sås|salsa|tomatpuré|krossade tomater|konserv|ketchup/.test(n))
      return [4, 'sauce']
    for (const [i, [, rules]] of departments.entries()) {
      const found = rules.find(([re]) => re.test(n))
      if (found) return [i, found[1]]
    }
    return [departments.length - 1, 'basket']
  }
  function foodIcon(icon) {
    return (
      '<span aria-hidden="true" class="foodIcon"><img width="36" height="36" alt="" src="images/ingredients/' +
      icon +
      '.svg"></span>'
    )
  }
  function partialMessage(row,n) {
    const extra=n-row.covered
    const amount=fmt(Math.round(row.raw*extra/row.n),'g')
    const portions=Number.isInteger(extra) && !byPortion(row.i)
      ? (lang.en?' ('+amount+' raw weight)':' ('+amount+' råvikt)'):''
    if(!Number.isInteger(extra))return lang.en?'Prepare another '+amount+' (raw weight).':'Tillaga ytterligare '+amount+' (råvikt).'
    return lang.en
      ? row.covered+' of '+n+' servings ready. Prepare '+extra+' more'+portions+'.'
      : row.covered+' av '+n+' portioner klara. Tillaga '+extra+' till'+portions+'.'
  }
  function recipeStock(k) {
    const people = detailCount()
    const { items, portions } = detailAllocation(k)
    const prepRow = sundayFor(k,detailDate)
    const historical = detailDate && cooked[detailDate]?.side && detailSide(k)
    if (historical) {
      const rule = sideDB.recipes[k]
      const side={...historical,original:rule.side,mash:rule.mash,q:sideSpec(historical.use).grams}
      items.splice(0,items.length,...swapIngredients(items,side).map(x=>({...x,total:x.q*people,have:0})))
    }
    const leftovers = portions
      ? '<p class="sub">' +
        foodIcon('leftovers') +
        ' ' +
        fmt(portions, 'portion') +
        ' färdig mat hemma. ' +
        (portions === people
          ? 'Du behöver inga fler ingredienser.'
          : 'Mängderna nedan gäller för ' +
            fmt(people - portions, 'portion') +
            ' till.') +
        '</p>'
      : ''
    return (
      '<div class="recipeStock"><h2>Ingredienser</h2>' +
      (prepRow?.savedLot ? '<div class="batch" translate="no">'+
        prepRow.packages.map(x=>storageName(x.storage)+' · '+escapeText(lang.en?lang.translate(x.name):x.name)+' · '+fmt(x.q,x.unit).replace('portioner',lang.en?'servings':'portioner')).join('<br>')+
        (prepRow.covered<people?'<p><b>'+partialMessage(prepRow,people)+'</b></p>'+
          (lang.en?'Prepare sides for everyone.':'Tillaga tillbehören för alla.'):'')+'</div>' : '') +
      leftovers +
      (prepRow?.done && !prepRow.savedLot && prepRow.covered < people
        ? '<p class="batch">Delvis förberett. Tillaga ytterligare ' + fmt(prepRow.raw-prepRow.reservedRaw,'g') + ' (råvikt) enligt Laga från grunden. Mängderna nedan gäller det som återstår.</p>'
        : '') +
      (prepRow?.done ? '<p class="batch" translate="no">✓ '+(lang.en?'Already prepared':'Redan förberett')+' · '+(lang.en?lang.translate(prepTitle(prepRow.i)):prepTitle(prepRow.i))+' · '+(prepRow.savedLot?.prepLot.estimated?(lang.en?'≈ ':'ca '):'')+fmt(prepRow.reservedRaw||prepRow.raw,'g')+(lang.en?' raw weight':' råvikt')+'</p>' : sundayFor(k, detailDate) && publishedDishes[k]?.prep
        ? '<div class="batch">Använd helgens förberedelse · ' +
          (sundayFor(k, detailDate).shared?.sauce && meatIndex(k) === 17
            ? 'Färdig köttfärssås'
            : escapeText(publishedDishes[k].prep.label)) +
          '<details><summary>Laga från grunden</summary><p>' +
          prepList(
            publishedDishes[k].prep.index,
            prepRow.done && prepRow.covered < people ? prepRow.raw-prepRow.reservedRaw : prepRow.raw,
            prepRow
          ) +
          '</p><p>' +
          escapeText(prepHow(meatIndex(k), sundayFor(k, detailDate).shared)) +
          '</p></details></div>'
        : sundayFor(k, detailDate)?.i === 3
          ? '<p class="batch">Använd helgens köttbullar. Laga bara tillbehören och värm köttbullarna i såsen.</p><details><summary>Laga från grunden</summary><p>' +
            roastSteps[3] +
            '</p></details>'
          : sundayFor(k, detailDate)
            ? '<p class="batch">Använd helgens färdiglagade portioner. Vikten nedan avser rått kött. Har du inte förberett? ' +
              roastSteps[sundayFor(k, detailDate).i] +
              '</p>'
            : '') +
      (items[0]?.adapted
        ? '<p class="batch">Använd ' +
          fmt(items[0].total, 'g') +
          ' ' +
          escapeText(items[0].name.toLowerCase()) +
          ' från skafferiet. Stegen är anpassade.</p>'
        : '') +
      recipeRows(items
        .concat(
          needs(k)
            .filter((x) => x.optional)
            .map((x) => ({ ...x, total: x.q * (people - portions), have: 0 }))
        ))
        .map(
          ({
            name,
            total,
            unit,
            have,
            measure,
            gramsEach,
            optional,
            replacement,
            batch,
          }) => {
            const missing = missingAmount(total, have, unit)
            const status = isWater(name) ? 'Kranvatten' : missing && isStaple(name) ? 'Kolla hemma' : missing
              ? (have ? recipeAmount(name,have,unit) + ' hemma · ' : '') +
                '<span class="shortage">Saknas ' +
                recipeAmount(name,missing,unit) +
                '</span>'
              : '✓ Finns hemma'
            return (
              '<div class="row">' +
              foodIcon(productInfo(name)[1]) +
              '<div class="ingredientName"><b>' +
              escapeText(name) +
              '</b><span class="availability">' +
              (historical
                ? '✓ Lagat'
                : batch?.done
                  ? '✓ Förberett i förväg'
                  : optional
                    ? 'Valfri · kan uteslutas'
                    : status) +
              (replacement && !prefs?.vegan && !isVegan(k) &&
              !prefs?.avoid.includes(replacement) &&
              !prefs?.allergy.length
                ? '<br>Kan ersättas med ' + escapeText(replacement)
                : '') +
              '</span></div><b>' +
              (gramsEach ? fmt(total/gramsEach,'st')+'<br><small>≈ '+fmt(total,'g')+'</small>' : measure
                ? fmt(total / (measure === 'msk' ? 15 : 5), measure)
                : recipeAmount(name,total,unit)) +
              '</b></div>'
            )
          }
        )
        .join('') +
      '</div>'
    )
  }
  function basicsPanel(items) {
    const missing=items.filter(x=>!extras.some(e=>foodKey(e.name)===foodKey(x.name)))
    if(!missing.length) return ''
    return '<div class="homeBasics"><b>Kolla hemma</b><div>' +
      missing.map(x=>previewWeek ? escapeText(x.name) :
        btn('addStaple'+commonSeasonings.findIndex(n=>foodKey(n)===foodKey(x.name)),
          '＋ '+escapeText(x.name),'stapleButton')).join(previewWeek?' · ':'') +
      '</div></div>'
  }
  function groceryRows(list) {
    const aisles = departments.map(() => [])
    function add(name, markup) {
      const [j, icon] = productInfo(name)
      aisles[j].push(
        markup.replace(
          '<span class="done">',
          foodIcon(icon) + '<span class="done">'
        )
      )
    }
    for (const { name, q, unit, have, total } of list)
      add(
        name,
        previewWeek
          ? `<div class="grocery"><label><span class="done">${escapeText(name)}</span></label><b>${fmt(q, unit)}</b></div>`
          : `<div class="grocery"><label><input type="checkbox" data-product="${escapeText(name)}" data-qty="${q}" data-unit="${unit}" value="${escapeText(name)}-${unit}-${q}" ${bought.has(name + '-' + unit + '-' + q) ? 'checked' : ''}><span class="done">${escapeText(name)}${have ? '<br><span class="sub">' + fmt(have, unit) + ' av ' + fmt(total, unit) + ' hemma</span>' : ''}</span></label><button class="quantity" data-action="quantity" aria-label="Ändra inköpt mängd ${escapeText(name)}, ${fmt(q, unit)}">${fmt(q, unit)} ✎</button></div>`
      )
    extras.forEach((x, j) =>
      add(
        x.name,
        `<div class="row"><label style="flex:1;overflow-wrap:anywhere;margin:4px 0"><input type="checkbox" data-extra="${j}" ${x.done ? 'checked' : ''}><span class="done">${escapeText(x.name)}</span><b>${escapeText(x.amount)}</b></label><button class="edit" data-action="removeExtra${j}" aria-label="Ta bort ${escapeText(x.name)}">×</button></div>`
      )
    )
    return renderAisles(aisles)
  }
  function renderAisles(aisles) {
    return aisles
      .map((rows, i) =>
        rows.length
          ? '<div class="aisle"><h2>' +
            departments[i][0] +
            ' <small>' +
            rows.length +
            '</small></h2>' +
            rows.join('') +
            '</div>'
          : ''
      )
      .join('')
  }
  function shareText() {
    const remaining = shopping(
      plan,
      weekCounts(),
      stockForWeek(),
      [],
      recipes,
      needs,
      week,
      [],
      cooked
    )
      .filter((x) => !bought.has(x.name + '-' + x.unit + '-' + x.q))
      .map((x) => x.name + ' – ' + fmt(x.q, x.unit))
    for (const x of extras)
      if (!x.done) remaining.push(x.name + (x.amount ? ' – ' + x.amount : ''))
    return remaining.length
      ? [
          'Inköpslista',
          ...remaining.map((x) => '☐ ' + x),
          '',
          'Skapad med Matknyt',
        ].join('\n')
      : ''
  }
  function shareList() {
    const text = shareText().split('\n').map(lang.translate).join('\n')
    const box = document.createElement('dialog')
    box.innerHTML =
      '<div class="row"><h2>Dela inköpslista</h2><button class="edit" aria-label="Stäng">×</button></div>' +
      (text
        ? '<p class="sub">Bara varor som återstår. En kopia skickas utan senare ändringar.</p><textarea aria-label="Förhandsvisning" readonly rows="9"></textarea>' +
          (navigator.share
            ? '<button class="cta" data-send>Skicka som text</button>'
            : '<p class="sub">Kopiera listan och klistra in den i ett meddelande.</p>') +
          '<button class="cta" data-copy>Kopiera lista</button><p role="status"></p>'
        : '<p>Inga varor kvar att dela.</p>')
    document.body.append(box)
    box.onclose = () => box.remove()
    box.querySelector('.edit').onclick = () => box.close()
    if (text) {
      const preview = box.querySelector('textarea'),
        status = box.querySelector('[role=status]')
      preview.value = text
      box.querySelector('[data-copy]').onclick = async () => {
        try {
          await navigator.clipboard.writeText(text)
          status.textContent = 'Listan är kopierad.'
        } catch {
          preview.focus()
          preview.select()
          status.textContent =
            'Texten är markerad. Välj Kopiera eller tryck Ctrl+C.'
        }
      }
      const send = box.querySelector('[data-send]')
      if (send)
        send.onclick = async () => {
          try {
            await navigator.share({ text })
            box.close()
          } catch (err) {
            if (err.name !== 'AbortError')
              status.textContent = 'Kunde inte dela. Kopiera listan i stället.'
          }
        }
    }
    box.showModal()
  }
  el.onsubmit = (e) => {
    if (!e.target.matches('.extraForm')) return
    e.preventDefault()
    const form = e.target.elements,
      name = canonicalFood(form.product.value)
    if (!name||isWater(name)) {
      form.product.focus()
      return
    }
    extras.push({ name, amount: form.amount.value.trim(), done: false })
    save()
    draw()
    el.querySelector('[name=product]').focus()
  }
  let prefsFrom = 'home',
    prefKind = 'allergy',
    firstAllergies = []
  function profileMenu() {
    if (!prefs || page === 'prefs') return ''
    const label = user ? user.name.trim().split(/\s+/)[0] : 'Logga in'
    return (
      '<button class="profileIcon" data-action="' +
      (user ? 'profile' : 'account') +
      '" aria-label="' +
      (user ? 'Min profil · ' : '') +
      escapeText(label) +
      '"><svg viewBox="0 0 24 24" aria-hidden="true">' +
      userIcon +
      '</svg><span dir="auto"'+(user?' translate="no"':'')+'>' +
      escapeText(label) +
      '</span></button>'
    )
  }
  function profileRow(action, title, detail, icon) {
    return btn(
      action,
      '<span class="settingGlyph" aria-hidden="true"><svg viewBox="0 0 24 24">' +
        icon +
        '</svg></span><span><b>' +
        escapeText(title) +
        '</b><span>' +
        escapeText(detail) +
        '</span></span><span aria-hidden="true">›</span>',
      'profileRow'
    )
  }
  const userIcon =
    '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 7 0 0 1 16 0"/>'
  function profilePage() {
    const summary = (values) =>
      values.length
        ? values.slice(0, 3).map(x=>values===prefs.allergy?allergyLabel(x):x).join(', ') +
          (values.length > 3 ? ' +' + (values.length - 3) : '')
        : 'Inga val gjorda'
    return (
      btn('profileBack', '← Tillbaka', 'profileBack') +
      '<h1>Min profil</h1>' + lang.control + '<div class="profileIntro"><small>' +
      (user
        ? shared
          ? 'Inloggad · Familj'
          : 'Inloggad · Privat'
        : 'Gäst · På den här enheten') +
      '</small><h2>' +
      (user ? '<span translate="no">'+escapeText(user.name)+'</span>' : 'Mitt hushåll') +
      '</h2><p>' +
      fmt(household, 'portion') +
      ' per middag</p></div>' +
      (!user
        ? '<p class="sub">Dina recept och listor sparas bara här. Logga in för att synka och dela med familjen. Gästdata stannar på enheten.</p>' +
          btn('account', 'Logga in eller skapa konto', 'cta')
        : '') +
      (window.matknytWeb?.installInfo() || '') +
      '<div class="profileList"><h2>Mat och planering</h2>' +
      profileRow(
        'allergy',
        'Allergier',
        summary(prefs.allergy),
        '<path d="M12 2 3 6v6q1 7 9 10 8-3 9-10V6Z M12 7v5m0 4h.1"/>'
      ) +
      profileRow(
        'avoid',
        'Matpreferenser',
        [prefs.vegan ? 'Veganskt' : '', prefs.avoid.length ? 'Undvik ' + summary(prefs.avoid) : ''].filter(Boolean).join(' · ') || 'Inga råvaror bortvalda',
        '<path d="M5 18C-2 5 14 6 21 3c0 12-4 19-16 15ZM3 21l12-11"/>'
      ) +
      profileRow(
        'household',
        'Hushållsstorlek',
        household + (household === 1 ? ' person' : ' personer'),
        '<path d="M2 11 12 3l10 8M5 9v12h14V9M10 21v-7h4v7"/>'
      ) +
      (alerts
        ? profileRow(
            'reminder',
            'Notiser',
            'Förberedelser och upptining',
            '<path d="M5 10a7 7 0 0 1 14 0v5l2 3H3l2-3zM10 21h4"/>'
          )
        : '') +
      profileRow(
        'menuRatings',
        'Menyval',
        'Prioriterade och uteslutna recept',
        '<path d="M4 6h16M4 12h16M4 18h16"/>'
      ) +
      (user
        ? profileRow(
            'familyAccess',
            'Familjedelning',
            shared
              ? 'Familj · byt till privat eller hantera medlemmar'
              : 'Privat · skapa eller gå med i en familj',
            '<circle cx="9" cy="8" r="3"/><path d="M2 20a7 7 0 0 1 14 0M16 5a3 3 0 0 1 0 6m1 3q5 1 5 6"/>'
          )
        : '') +
      (user
        ? '<h2>Konto</h2><p dir="auto">' +
          escapeText(user.email||'') +
          '</p>' +
          (user.emailVerified
            ? '<p class="sub">✓ Bekräftad e-postadress</p>'
            : user.emailEnabled
              ? '<p class="sub">E-postadressen är inte bekräftad. Kontrollera din inkorg.</p>' +
                btn('resendVerification', 'Skicka ny bekräftelselänk')
              : '') +
          '<h2>Molnsynkning</h2><p class="sub" data-sync-status role="status"></p>' +
          btn('syncNow', 'Synka nu') +
          btn('logout', 'Logga ut') + (globalThis.privacyTools?.actions||'')
        : '') +
      '<p class="sub" data-app-version>Matknyt · Version ' +
      appVersion +
      (appBuild.startsWith('__') ? '' : ' · Bygge ' + appBuild.slice(0, 8)) +
      '</p></div>'
    )
  }
  function sizePage() {
    return (
      btn('profile', '← Min profil', 'profileBack') +
      '<h1>Hushållsstorlek</h1><p>Hur många brukar du laga middag till?</p><div class="sizePicker">' +
      '<button aria-label="En person mindre" data-action="smaller" ' +
      (sizeDraft === 1 ? 'disabled' : '') +
      '>−</button><b aria-live="polite">' +
      sizeDraft +
      (sizeDraft === 1 ? ' person' : ' personer') +
      '</b><button aria-label="En person till" data-action="larger" ' +
      (sizeDraft === 8 ? 'disabled' : '') +
      '>＋</button></div>' +
      '<p class="sub">Varje person räknas som en portion. Du kan välja ett annat antal när du planerar en vecka.</p>' +
      (weeks[current]
        ? '<label><input type="checkbox" name="applyWeek">Uppdatera även veckans recept och inköpslista</label>'
        : '') +
      btn('saveSize', 'Spara', 'cta')
    )
  }
  function sharingLabel(x) {
    return (
      [x.menu ? 'Veckomeny' : '', x.list ? 'Inköpslista' : '']
        .filter(Boolean)
        .join(' · ') || 'Inget valt'
    )
  }
  function familyPage() {
    return (
      btn('profile', '← Min profil', 'profileBack') +
      '<h1>Familjemedlemmar</h1><p class="sub">Testa vem du vill dela med. Valen gäller bara i prototypen. Ingen inbjudan skickas.</p><div class="profileList">' +
      family
        .map((x, j) =>
          profileRow('familyEdit' + j, x.name, sharingLabel(x), userIcon)
        )
        .join('') +
      '</div>' +
      btn('familyAdd', '＋ Lägg till familjemedlem', 'cta') +
      '<p class="sub">Antalet portioner ändras separat under Hushållsstorlek.</p>' +
      btn('household', 'Ändra hushållsstorlek')
    )
  }
  function memberPage() {
    const x = family[familyIndex] || { name: '' }
    return (
      btn('family', '← Familjemedlemmar', 'profileBack') +
      '<h1>' +
      (familyIndex < 0 ? 'Ny familjemedlem' : 'Ändra familjemedlem') +
      '</h1><div class="stockform"><label>Namn eller smeknamn<input name="familyName" maxlength="40" placeholder="T.ex. Alex" value="' +
      escapeText(x.name) +
      '"></label></div><h2>Vad vill du dela?</h2>' +
      '<label><input type="checkbox" name="shareMenu" ' +
      (x.menu ? 'checked' : '') +
      '>Veckomeny</label><label><input type="checkbox" name="shareGroceries" ' +
      (x.list ? 'checked' : '') +
      '>Inköpslista</label><p class="sub">Demo · Ingen information skickas.</p><p role="alert"></p>' +
      btn('saveFamily', familyIndex < 0 ? 'Lägg till' : 'Spara', 'cta') +
      (familyIndex >= 0
        ? btn('deleteFamily', 'Ta bort familjemedlem', 'dangerMember')
        : '')
    )
  }
  const isCooked = (j) => cooked[shift(week, j)] !== undefined
  let cookUndo = null
  function cookedControls() {
    if (!isCooked(weekday())) return btn('finish', '✓ Lagat', 'cta')
    const record = cooked[today()]
    return (
      '<div class="batch doneToday" role="status"><b>✓ Lagat</b><p>Skafferiet är uppdaterat.' +
      (record.left
        ? ' Sparat som rester: ' + fmt(record.left, 'portion') + '.'
        : '') +
      '</p>' +
      (cookUndo?.date === today()
        ? btn('undoCook', 'Ångra registrering')
        : '') +
      '</div>'
    )
  }
  function portionSnapshot(k,date,allocation,followed){
    const d=publishedDishes[k]
    if(!d || custom(k) || unreviewed.has(k))return
    const {side,used}=allocation
    const batch=sundayFor(k,date)
    const ingredients=swapIngredients(needs(k,date),side).map(x=>x.name)
    const steps=[...d.steps]
    if(side)steps.push(side.step)
    if(batch)steps.push(prepHow(batch.i,batch.shared),
      ...(d.prep?.steps || d.meatballs?.steps || d.reuse?.steps || []))
    const declared=[...d.allergens,...(side?sideSpec(side.use)?.allergens||[]:[])]
    for(const row of used.filter(x=>x.left)){
      const previous=stock.find(x=>x.id===row.stockId)
      const h=previous && portionHistory(previous)
      if(!h)followed=false
      else { ingredients.push(...h.ingredients); declared.push(...h.allergens) }
    }
    const risks=ingredientRisks(ingredients.map(name=>({name})),declared,steps.filter(Boolean))
    return {version:1,recipe:k,title:side?.title||recipes[k][0],side:side?.use,followed,
      ingredients:[...new Set(ingredients)],allergens:[...risks]}
  }
  function finishDinner() {
    const date = today(),
      k = plan[weekday()]
    if (week !== monday() || cooked[date] || k == null) return
    const box = document.createElement('dialog')
    let servingSide = allocate(
      k,
      dateCount(date),
      supplies(stockForWeek()),
      recipes,
      needs,
      date
    ).side
    box.innerHTML = `<form class="stockform"><small>${escapeText(servingSide?.title || recipes[k][0])}</small>
        <h2>Blev det något över?</h2>
        <div class="row"><label>Portioner totalt<input name="total" type="number" min="1" max="100" required value="${dateCount(date)}"></label>
        <label>Rester<input name="left" type="number" min="0" required value="0"></label></div>
        <p class="sub">Räkna med resterna i det totala antalet portioner.</p>
        <div data-expiry hidden>${storageField('fridge',true)}<label>Utgångsdatum (valfritt)<input type="date" name="expiry" min="${date}"></label></div>
        <div data-follow hidden translate="no"><p class="sub" data-ingredients></p><label class="consent"><input type="checkbox" name="followed">${lang.en?'I used the ingredients shown without changes.':'Jag använde ingredienserna som visas utan ändringar.'}</label><p class="sub">${lang.en?'Leave unchecked if unsure. With allergy filters, only confirmed portions can be reused.':'Lämna tomt om du är osäker. Med allergifilter kan bara bekräftade portioner återanvändas.'}</p></div>
        <div data-preview></div><p role="alert"></p>
        <button type="submit" class="cta">Bekräfta</button><button type="button" class="link">Avbryt</button></form>`
    document.body.append(box)
    const form = box.querySelector('form'),
      fields = form.elements
    let snapshot
    const preview = () => {
      const count = fields.total.valueAsNumber,
        n = fields.left.valueAsNumber
      box.querySelector('[data-expiry]').hidden = !(n > 0)
      fields.expiry.disabled = !(n > 0)
      fields.left.max = String(count || 0)
      const { used, side } = allocate(
        k,
        count || 0,
        supplies(stockForWeek()),
        recipes,
        needs,
        date,
        true
      )
      if(servingSide?.use!==side?.use || !(n>0) || !snapshot?.followed && fields.followed.disabled)fields.followed.checked=false
      servingSide = side
      snapshot=n>0?portionSnapshot(k,date,{side,used},true):null
      const follow=box.querySelector('[data-follow]')
      follow.hidden=!snapshot?.followed
      follow.querySelector('[data-ingredients]').textContent=snapshot?.ingredients.map(name=>lang.en?lang.exact(name):name).join(', ') || ''
      fields.followed.disabled=follow.hidden
      if(snapshot)snapshot.followed=!!(snapshot.followed && fields.followed.checked)
      box.querySelector('small').textContent = side?.title || recipes[k][0]
      box.querySelector('[data-preview]').innerHTML = used.length
        ? '<b>Dras från skafferiet</b><ul>' +
          used
            .map(
              (x) =>
                '<li>' +
                escapeText(x.name) +
                ' · ' +
                fmt(x.amount, x.unit) +
                (x.date ? ' · ' + expiryLabel(x.date) : '') +
                '</li>'
            )
            .join('') +
          '</ul>'
        : '<p class="sub">Inga matchande varor att dra av.</p>'
      return used
    }
    form.oninput = preview
    preview()
    box.querySelector('.link').onclick = () => box.close()
    box.onclose = () => box.remove()
    form.onsubmit = (e) => {
      e.preventDefault()
      if (
        today() !== date ||
        week !== monday() ||
        cooked[date] ||
        plan[weekday()] !== k
      ) {
        box.close()
        return
      }
      const used = preview()
      const left = fields.left.valueAsNumber
      cookUndo = {
        date,
        stock,
        confirmed: confirmed.slice(),
        bought: new Set(bought),
      }
      stock = deductUsed(stock, used)
      confirmed = confirmed.filter((id) => stock.some((x) => x.id === id))
      if (left) {
        const item = {
          ...(snapshot?{history:snapshot}:{}),
          id: crypto.randomUUID(),
          name: servingSide?.title || recipes[k][0],
          from: shift(date, 1),
          q: left,
          unit: 'portion',
          left: true,
          expiry: fields.expiry.value,
          storage: fields.storage.value,
        }
        stock.push(item)
        confirmed.push(item.id)
      }
      el.stopCooking()
      cooked[date] = {
        recipe: k,
        side: servingSide?.use,
        left,
        total: fields.total.valueAsNumber,
      }
      carry = confirmed.slice()
      dinnerUndo = null
      const keys = shopping(
        plan,
        weekCounts(),
        stockForWeek(),
        [],
        recipes,
        needs,
        week,
        [],
        cooked
      ).map((x) => x.name + '-' + x.unit + '-' + x.q)
      bought = new Set(keys.filter((x) => bought.has(x)))
      save()
      box.close()
      page = 'home'
      draw()
    }
    box.showModal()
  }
  let chooseDinner = false,
    dinnerUndo = null
  const dinnerIdeas = new Map()
  function pantryAlert(usage) {
    dinnerIdeas.clear()
    const now = today(),
      limit = shift(now, 3)
    const soon = stock
      .filter(x=>!x.prepLot)
      .filter((x) => !isWater(x.name) && x.expiry >= now && x.expiry <= limit)
      .sort((a, b) => a.expiry.localeCompare(b.expiry))
    if (!soon.length) return ''
    const reservations = new Map()
    function reserve(date, recipe, used) {
      for (const row of used) {
        const list = reservations.get(row.stockId) || []
        list.push({ date, recipe, amount: row.amount })
        reservations.set(row.stockId, list)
      }
    }
    usage.forEach((rows, j) => {
      if (j >= weekday()) reserve(shift(current, j), plan[j], rows)
    })
    const leftOver = (x) =>
      Math.max(
        0,
        x.q * stockFactor(x) -
          (reservations.get(x.id) || []).reduce((sum, r) => sum + r.amount, 0)
      )
    const nextDate = shift(current, 7),
      next = weeks[nextDate]
    if (next && nextDate <= limit) {
      const inventory = supplies(
        stock
          .filter((x) => componentIndex(x)<0 && usableLot(x,prefs?.allergy) && (!x.left || next.confirmed.includes(x.id)))
          .map((x) => ({ ...x, q: leftOver(x) / stockFactor(x) }))
      )
      next.plan.forEach((k, j) => {
        const date = shift(nextDate, j)
        if (k != null && !cooked[date] && date <= limit)
          reserve(
            date,
            k,
            allocate(
              k,
              dateCount(date, next.people),
              inventory,
              recipes,
              needs,
              date
            ).used
          )
      })
    }
    const candidates = eligible(activeSources)
    const cards = soon.map((x) => {
      const bookings = reservations.get(x.id) || []
      const remaining = leftOver(x)
      let body =
        '<b>' +
        escapeText(x.name) +
        '</b> · ' +
        fmt(x.q, x.unit) +
        expiryBadge(x.expiry)
      for (const booking of bookings) {
        const when =
          booking.date === now
            ? 'Idag'
            : days[(new Date(booking.date).getUTCDay() + 6) % 7]
        body += btn(
          'recipe' + booking.recipe,
          when + ' · ' + escapeText(recipes[booking.recipe][0]) + ' →',
          'link'
        )
      }
      if (remaining > 0.0001 && usableLot(x,prefs?.allergy)) {
        const inventory = supplies([{ ...x, q: remaining / stockFactor(x) }])
        const small = x.left && x.unit === 'portion' && remaining < dateCount(now)
        const matches = small ? [] : candidates.filter(
          (k) =>
            allocate(k, dateCount(now), new Map(inventory), recipes, needs, now)
              .used.length
        )
        const idea =
          matches.find((k) => !plan.includes(k)) ??
          matches.find((k) => k !== plan[weekday()]) ??
          matches[0]
        if (bookings.length)
          body +=
            '<p class="sub">Kvar att använda · ' +
            fmt(remaining / stockFactor(x), x.unit) +
            '</p>'
        body +=
          idea === undefined
            ? lunchHint(x, now, small) || '<p class="sub">Inget matchande recept bland dina val.</p>'
            : line(idea, 'Receptförslag')
        if (
          !cooked[now] &&
          plan[weekday()] != null &&
          idea !== undefined &&
          idea !== plan[weekday()]
        ) {
          const action = 'dinner' + dinnerIdeas.size
          dinnerIdeas.set(action, { recipe: idea, item: x, date: now })
          if (plan.includes(idea))
            body +=
              '<p class="sub">Rätten finns även en annan dag. Den middagen ligger kvar.</p>'
          if (x.left && !confirmed.includes(x.id))
            body +=
              '<p class="sub">Bytet räknar med den här resten i veckans inköp.</p>'
          body += btn(action, 'Byt dagens middag', 'cta')
        }
      }
      return (
        '<div style="margin-top:12px;overflow-wrap:anywhere">' + body + '</div>'
      )
    })
    return (
      '<div class="batch expiringSoon"><div class="row"><h2>Går snart ut</h2>' +
      btn('stock', 'Skafferi →', 'badge') +
      '</div>' +
      cards[0] +
      (cards.length > 1
        ? '<details><summary>Visa fler (' +
          (cards.length - 1) +
          ')</summary>' +
          cards.slice(1).join('') +
          '</details>'
        : '') +
      '</div>'
    )
  }
  function allergyNotice(){
    const message=lang.en
      ? 'I consent to Matknyt storing and using my optional allergy choices to filter meals. '+
        (shared?'Everyone in this family can see and edit these choices. ':'If I use an account, these choices sync to the cloud. ')+
        'To withdraw, clear all choices and save under Profile → Allergies.'
      : 'Jag samtycker till att Matknyt sparar och använder mina frivilliga allergival för att filtrera måltider. '+
        (shared?'Alla i familjen kan se och ändra valen. ':'Med konto synkas valen till molnet. ')+
        'Återkalla genom att avmarkera alla val och spara under Profil → Allergier.'
    return '<div class="consent" translate="no" '+(prefs?.allergy?.length?'':'hidden')+'><label><input type="checkbox" name="allergyConsent"> '+message+'</label>'+(globalThis.privacyTools?.link||'')+'<p role="alert"></p></div>'
  }
  let slide = 0,
    swipeStart = null
  const slides = [
    [
      2,
      'Laga mer av det du redan har.',
      'Planera veckans middagar, ta vara på resterna och handla bara det som saknas.',
      'Skafferi',
      'Kyckling · Ris · Morötter',
    ],
    [
      5,
      'En lugnare vardag.',
      'Förbered på helgen med Smart eller laga nytt varje dag med Fresh. Byt middag när planerna ändras.',
      'Söndag',
      'Förbered kycklingen',
    ],
    [
      3,
      'Dina favoriter, på menyn.',
      'Spara recept du hittar, lägg till dina egna och välj vilka som ska få plats i veckan.',
      'Mina recept',
      '♡  Tomatpasta',
    ],
  ]
  function welcome() {
    const [photo, title, copy, tag, example] = slides[slide]
    return (
      '<article class="' +
      'A' +
      ' welcome"><div class="top"><span class="brand">Matknyt</span>' +
      lang.control + btn('endIntro', 'Hoppa över', 'skipIntro') +
      '</div><div class="welcomeBody"><div class="welcomePhoto">' +
      img(photo) +
      '<div><small>' +
      tag +
      '</small><b>' +
      example +
      '</b></div></div><div class="introDots" aria-label="Steg ' +
      (slide + 1) +
      ' av 3">' +
      slides
        .map(
          (_, j) =>
            '<button aria-label="Visa steg ' +
            (j + 1) +
            '" aria-pressed="' +
            (slide === j) +
            '" data-action="slide' +
            j +
            '"></button>'
        )
        .join('') +
      '</div><div aria-live="polite"><h1>' +
      title +
      '</h1><p>' +
      copy +
      '</p></div></div><div class="introFooter">' +
      btn(
        slide === 2 ? 'endIntro' : 'slide' + (slide + 1),
        slide === 2 ? 'Kom igång gratis' : 'Nästa →',
        'cta'
      ) +
      btn('account', 'Logga in eller skapa konto') +
      '<p class="sub">Prova en veckomeny utan konto · Spara gratis med konto</p>' + (globalThis.privacyTools?.link||'') + '</div></article>'
    )
  }
  el.addEventListener(
    'touchstart',
    (e) => {
      swipeStart =
        page === 'welcome' && e.touches.length === 1 ? e.touches[0] : null
    },
    { passive: true }
  )
  el.addEventListener(
    'touchend',
    (e) => {
      if (!swipeStart || page !== 'welcome') return
      const dx = e.changedTouches[0].clientX - swipeStart.clientX,
        dy = e.changedTouches[0].clientY - swipeStart.clientY
      swipeStart = null
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.5) {
        slide = Math.max(0, Math.min(2, slide - Math.sign(dx)))
        draw()
      }
    },
    { passive: true }
  )
  function emptyCard(symbol, title, copy) {
    return (
      '<div class="emptyCard"><div aria-hidden="true">' +
      icon(
        {
          '📅': paths[1],
          carrot: paths[3],
          basket: paths[4],
          '♡': 'M12 21 3 12C-3 5 6-1 12 6 18-1 27 5 21 12Z',
        }[symbol]
      ) +
      '</div><h2>' +
      title +
      '</h2><p>' +
      copy +
      '</p></div>'
    )
  }
  function draw() {
    const recipeKey = page.startsWith('recipe') ? page + ':' + detailDate : ''
    const keepAwake =
      !!recipeKey &&
      activeRecipe === recipeKey &&
      el.querySelector('[data-awake]')?.checked
    if (recipeKey !== activeRecipe) stepChecks.clear()
    activeRecipe = recipeKey
    stopAwake?.()
    stopAwake = null
    if (page === 'welcome') {
      el.innerHTML = welcome()
      return
    }
    let i = plan[weekday()],
      r = recipes[i],
      html = '',
      tabs = ['home', 'week', 'book', 'stock', 'shop']
    const batches = [],
      sidePlans = [],
      basics = [],
      usage = [],
      list = shopping(
        plan,
        weekCounts(),
        stockForWeek(),
        batches,
        recipes,
        needs,
        week,
        usage,
        cooked,
        sidePlans,
        basics
      )
    for (const [j, k] of plan.entries())
      if (cooked[dateAt(j)]?.side)
        sidePlans[j] = sideDB.recipes[k]?.options.find(
          (o) => o.use === cooked[dateAt(j)].side
        )
    if (page === 'menuRatings') html = ratingPage()
    else if (page === 'profile') html = profilePage()
    else if (page === 'household') html = sizePage()
    else if (page === 'family') html = familyPage()
    else if (page === 'memberForm') html = memberPage()
    else if (page === 'prefs') {
      const allergy = prefKind === 'allergy'
      html =
        '<small>' +
        (prefs
          ? 'Min profil'
          : (shared ? 'Familjens gemensamma val · ' : 'Välkommen · ') +
            (allergy ? '1' : '2') +
            ' av 2') +
        '</small><h1>' +
        (allergy ? 'Allergier' : 'Matpreferenser') +
        '</h1>' +
        (allergy
          ? '<p>Vilka allergener vill du undvika?</p><div class="chips">' +
            chips(allergens, 'allergy') +
            '</div><p class="sub">Allergenuppgifterna är ofullständiga. Använd inte filtret som en garanti. Kontrollera alltid innehållet själv.</p>'+allergyNotice()
          : '<label class="veganChoice"><input type="checkbox" name="vegan" ' + (prefs?.vegan ? 'checked' : '') + '> Bara veganska recept</label><p class="sub">Visar veganska recept i Utforska och veckomenyn. Egna recept utan vegansk märkning ingår inte i förslag. Kontrollera innehållet i färdiga varor och rester.</p><p>Vilka ingredienser vill du helst slippa i din meny?</p><div class="stockform"><input data-avoid-filter aria-label="Sök råvara" placeholder="Sök bland alla råvaror"></div><div class="chips avoidFoods">' +
            chips(foods, 'avoid') +
            '</div>') +
        (prefs
          ? '<p class="sub">Bara kommande middagar som krockar med dina val tas bort. Övriga dagar behålls.</p>'
          : '') +
        btn(
          'saveprefs',
          prefs ? 'Spara' : allergy ? 'Fortsätt' : 'Spara och fortsätt',
          'cta'
        ) +
        (prefs ? btn('cancel', 'Avbryt') : btn('skip', 'Hoppa över'))
    } else if (page === 'home') {
      if (!plan.length && Object.keys(weeks).length)
        html =
          '<small>' +
          homeDate() +
          '</small><h1>Ny vecka, nya middagar!</h1>' +
          img(2,true) +
          btn('plan', 'Skapa veckomeny', 'cta')
      else if (!plan.length)
        html =
          '<small>' +
          homeDate() +
          '</small><h1>Skapa din första veckomeny</h1>' +
          img(2,true) +
          '<p>Välj hur du vill laga mat den här veckan. Du kan alltid byta senare.</p>' +
          modeCards() +
          btn('stock', 'Börja med det du har hemma →')
      else if (i == null)
        html =
          '<small>' +
          homeDate() +
          '</small><h1>Ingen middag planerad idag</h1>' +
          btn('week', 'Visa veckomenyn', 'cta') +
          btn('plan', 'Ändra dagar') +
          pantryAlert(usage)
      else {
        const greeting = cooked[today()]
          ? 'Dagens middag'
          : 'Vad blir det ikväll?'
        let intro = `<div class="intro"><small>${homeDate()}${cooked[today()] ? '' : ' · Dagens middag'}</small><h1>${greeting}</h1></div>`
        html =
          intro +
          `<div class="hero">${img(i)}<span>${sidePlans[weekday()]?.minutes || plannedMinutes(i,'dinnerDay'+weekday())} min · ${fmt(dateCount(today()), 'portion')}</span></div><div class="meal"><h2>${sidePlans[weekday()]?.title || r[0]}</h2><p class="sub">${sidePlans[weekday()] ? 'Anpassat efter ditt skafferi' : sources[r[3]]}</p></div>` +
          '<div class="row">' +
          btn('recipe' + i, 'Visa recept →', 'cta') +
          (!cooked[today()] ? cookedControls() : '') +
          '</div>' +
          (cooked[today()]
            ? cookedControls()
            : btn(
                'chooseDinner',
                chooseDinner ? 'Stäng förslag' : 'Byt dagens middag'
              ) + (chooseDinner ? choicesPanel(true) : '')) +
          (dinnerUndo
            ? '<div role="status">Dagens middag är ändrad.' +
              btn('restoreDinner', '↶ Ångra bytet') +
              '</div>'
            : '') +
          pantryAlert(usage) +
          ((weekday() < 6
            ? plan[weekday() + 1]
            : weeks[shift(current, 7)]?.plan[0]) != null
            ? '<div class="tomorrow">' +
              line(
                weekday() === 6
                  ? weeks[shift(current, 7)].plan[0]
                  : plan[weekday() + 1],
                'I morgon · ' + homeDate(1),
                undefined,
                sidePlans[weekday() + 1]
              ) +
              '</div>'
            : '')
      }
      if (!plan.length) html += pantryAlert(usage)
      const due =
        reminder.enabled &&
        (weekday() > reminder.day ||
          (weekday() === reminder.day &&
            new Date().toTimeString().slice(0, 5) >= reminder.time))
      if ((plan.length && weekday() >= 3) || due || weeks[shift(current, 7)])
        html +=
          '<div class="batch nextPlan"><h2>' +
          (weeks[shift(current, 7)]
            ? 'Nästa vecka är klar'
            : due
              ? 'Dags att planera nästa vecka'
              : 'Redo för nästa vecka?') +
          '</h2>' +
          nextAction() +
          '</div>'
      html = sundayHome() + html
    } else if (page === 'reminder') {
      html =
        btn('profile', '← Min profil', 'profileBack') +
        '<h1>Påminnelser</h1>' +
        (alerts?.panel() || '') +
        '<h2>Veckoplanering</h2><p>Den här påminnelsen visas bara på Hem.</p><label><input name="enabled" type="checkbox" ' +
        (reminder.enabled ? 'checked' : '') +
        '>Påminn mig varje vecka</label><label>Dag<select name="day">' +
        days.map((d, j) => option(j, reminder.day, d)).join('') +
        '</select></label><label>Tid<input style="width:auto" name="time" type="time" value="' +
        reminder.time +
        '"></label>' +
        btn('saveReminder', 'Spara', 'cta')
    } else if (page === 'plan') {
      const dinnerCount = pickedDays.filter(
        (yes, j) => yes && editableDay(j)
      ).length
      html =
        '<h1>Planera veckan</h1><div class="planDate"><span>'+weekTitle(week).replace(/ [0-9]{4}$/, '')+'</span>'+
        (week===current ? btn('pickWeek1','Nästa vecka →') : btn('pickWeek0','Den här veckan'))+'</div>'+dayPicker()+
        '<div class="planModes"><button data-action="smart" aria-pressed="'+(mode==='smart')+'">Smart</button><button data-action="fresh" aria-pressed="'+(mode==='fresh')+'">Fresh</button></div>'+
        '<p class="modeInfo">'+(mode==='smart'?'Använd det du har hemma och ta vara på rester.':'Laga varje middag från grunden.')+'</p>'+
        planningPanels(dinnerCount)+'<p role="alert"></p>'+
        btn(
          'generate',
          plan.length
            ? 'Ersätt veckomenyn'
            : 'Skapa veckomeny · ' +
                dinnerCount +
                (dinnerCount === 1 ? ' middag' : ' middagar'),
          'cta'
        ) +
        btn('week', 'Tillbaka till veckan')
    } else if (page === 'prep')
      html = btn('week', '← Din vecka') + prep(batches)
    else if (page === 'week' && !plan.length)
      html =
        weekNav() +
        '<h1>Veckomeny</h1>' +
        emptyCard(
          '📅',
          'Vad blir det till middag?',
          'Välj vilka dagar du vill ha förslag för. Flytta eller byt rätter när du vill.'
        ) +
        btn('plan', 'Skapa veckomeny', 'cta') +
        (week === current && Object.keys(weeks).length ? nextAction() : '')
    else if (page === 'week')
      html =
        weekNav() +
        (previewWeek ? previewBanner() : week === current ? nextAction() : '') +
        '<div class="row weekHead"><h2>Middagar</h2>' +
        btn('plan', 'Ändra plan') +
        '</div>' +
        weekPrep(batches) +
        (confirmed.length && !usage.flat().length
          ? '<p class="sub">Inga valda rester passar veckans recept och mängdenheter.</p>'
          : '') +
        plan
          .map((k, j) =>
            k == null
              ? dateAt(j) < today()
                ? ''
                : '<div class="row skippedDay" data-empty-day="' + j + '"><b>' +
                  days[j] +
                  '</b><span>Ingen middag</span></div>'
              : dateAt(j) < today() && !isCooked(j)
                ? line(k, days[j] + ' · Tidigare', 'dinnerDay' + j)
                : isCooked(j)
                  ? line(
                      k,
                      days[j] + ' · ✓ Lagat',
                      'dinnerDay' + j,
                      sidePlans[j]
                    )
                  : `<div class="row" data-day="${j}">${line(k, days[j] + (sundayFor(k, dateAt(j))?.done ? (sundayFor(k,dateAt(j)).covered < weekCounts()[j] ? ' · Delvis förberett' : ' · Förberett') : sundayFor(k, dateAt(j)) ? ' · Förbereds' : '') + (weekCounts()[j] !== people ? ' · ' + fmt(weekCounts()[j], 'portion') : ''), 'dinnerDay' + j, sidePlans[j])}<button class="edit" title="${expanded && day === j ? 'Stäng' : 'Flytta eller byt middag'}" aria-expanded="${expanded && day === j}" aria-label="${expanded && day === j ? 'Stäng' : 'Flytta eller byt middag för'} ${days[j]}" data-action="edit${j}"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="${expanded && day === j ? 'M6 6L18 18M6 18L18 6' : 'M20 10a8 8 0 1 0 0 5M20 4v6h-6'}"/></svg></button></div>${usage[j].length ? `<p class="sub dayUsage" style="margin:0 0 8px;padding:6px 10px;border-radius:10px;background:var(--pale)">${usage[j].every((x) => x.left) ? 'Använd rester' : 'Använd hemma'} · ${usage[j].map((x) => fmt(x.amount, x.unit) + ' ' + escapeText(x.name.toLowerCase()) + (x.date ? ' (' + expiryLabel(x.date) + ')' : '')).join(', ')}</p>` : ''}${expanded && day === j ? choicesPanel() : ''}`
          )
          .join('')
    else if (page === 'book') html = library()
    else if (page === 'videos') html = videoShelf()
    else if (
      [
        'post',
        'sheet',
        'missing',
        'imported',
        'receive',
        'videoSaved',
      ].includes(page)
    )
      html = socialPage()
    else if (page === 'groupForm') html = groupForm()
    else if (page === 'create')
      html =
        '<div class="addSheet"><div><div class="row"><h2>Lägg till recept</h2>' +
        btn('book', '<span aria-label="Stäng">×</span>', 'edit') +
        '</div>' +
        btn(
          'manual',
          icon('M4 20l4-1L21 6l-3-3L5 16Zm11-14 3 3') + 'Skapa eget recept'
        ) +
        btn(
          'paste',
          icon('M8 5H5v16h14V5h-3M8 3h8v4H8ZM9 12h6m-6 4h6') +
            'Klistra in recepttext'
        ) +
        btn('videos', icon('M4 4h16v16H4Zm6 4 6 4-6 4Z') + 'Spara video') +
        btn(
          'newGroup',
          icon('M3 5h7l2 3h9v12H3Zm9 6v6m-3-3h6') + 'Skapa samling'
        ) +
        '</div></div>'
    else if (page === 'paste')
      html =
        btn('book', '← Mina recept') +
        '<h1>Klistra in recept</h1><p>Första raden är namnet. Skriv en ingrediens per rad.</p><textarea name="raw" rows="12" placeholder="Mammas köttbullar&#10;4 portioner&#10;30 minuter&#10;500 g nötfärs&#10;1 ägg&#10;Gör så här&#10;Blanda och forma."></textarea><p role="alert"></p>' +
        btn('parse', 'Läs in recept', 'cta')
    else if (page === 'editor') html = editor()
    else if (page === 'stock') {
      const reservations=savedReservations()
      html =
        '<h1>Skafferi</h1>' +
        dateFilters()+
        '<div class="storageFilters" translate="no">'+['all','fridge','freezer','cupboard','leftovers'].map(k=>
          '<button data-action="storage-'+k+'" aria-pressed="'+(k===storageFilter)+'">'+storageName(k)+'</button>').join('')+'</div>'+
        (storageFilter!=='all'&&!stock.some(visibleStock)?'<p class="sub" translate="no">'+
          (lang.en?'No food here yet.':'Här finns ingen mat ännu.')+'</p>':'')+
        (!stock.some(x=>!isWater(x.name))
          ? emptyCard(
              'carrot',
              'Vad har du hemma?',
              'Börja med en råvara eller gårdagens rester. Smart använder det du har när du planerar veckan.'
            )
          : '') +
        btn('pantryInput','<span translate="no">'+icon('M9 5a3 3 0 0 1 6 0v7a3 3 0 0 1-6 0zM5 10v2a7 7 0 0 0 14 0v-2M12 19v3')+
          (lang.en?'Speak or paste a list':'Tala in eller klistra in lista')+'</span>','bulkOpen')+
        (storageFilter==='leftovers'?'':btn('new', '＋ Lägg till ingrediens', 'cta')) +
        btn('left', '＋ Lägg till rester', 'cta leftoverAction') +
        stock.map((x,j)=>x.prepLot&&visibleStock(x)?prepCard(x,j,reservations.find(r=>r.packages.some(p=>p.id===x.id))):'').join('')+
        [false, true]
          .filter((left) => stock.some((x) => !x.prepLot && x.left === left && visibleStock(x)))
          .map(
            (left) =>
              '<h2>' +
              (left ? 'Rester' : 'Ingredienser') +
              '</h2>' +
              pantryGroups(left)
          )
          .join('') +
        (plan.length
          ? btn('shop', 'Se vad som saknas', 'cta')
          : btn('plan', 'Planera veckan', 'cta'))
    } else if (page === 'entry') {
      const x = stock[editing] || {
        name: '',
        q: '',
        unit: addingLeft ? 'portion' : 'g',
      }
      html =
        (fromPlanner
          ? btn('plan', '← Tillbaka till planeringen')
          : btn('stock', '← Skafferi')) +
        '<h1>' +
        (editing < 0 ? 'Lägg till ' : 'Ändra ') +
        (addingLeft ? 'rester' : 'ingrediens') +
        '</h1>' +
        `<div class="stockform">${addingLeft && editing < 0 ? '<label>Vad har du kvar?<select data-cooked><option value="">Annan rest</option>' + [...sideNames, ...cookedTypes,'Köttbullar','Brynt nötfärs'].map((n) => '<option>' + n + '</option>').join('') + '</select></label><p class="sub">Välj naturella rester utan sås. Ange tillagad vikt i gram, utan ben. Markera resten i Smart för att anpassa veckans rätter.</p>' : ''}<label>Namn<input autocomplete="off" maxlength="60" name="food" placeholder="${addingLeft ? 'T.ex. Kycklingtacos' : 'T.ex. Ris'}" value="${escapeText(displayFood(x.name))}"></label>
          <div class="row"><label>Mängd<input inputmode="decimal" name="amount" placeholder="0" value="${x.q}"></label><label>Enhet<select name="unit">${Object.keys(
            factors
          )
            .filter((u) => addingLeft || u !== 'portion')
            .map(
              (u) =>
                `<option value="${u}" ${x.unit === u ? 'selected' : ''}>${u === 'portion' ? 'portioner' : u}</option>`
            )
            .join('')}</select></label></div>
          <p hidden class="sub" data-piece-estimate></p>
          ${storageField(x.storage ?? (['fridge','freezer'].includes(storageFilter)?storageFilter:addingLeft?'fridge':storageFilter==='cupboard'?'cupboard':''),addingLeft)}
          <details ${x.expiry ? 'open' : ''}><summary>Utgångsdatum (valfritt)</summary>
          <input type="date" name="expiry" aria-label="Utgångsdatum" value="${x.expiry || ''}">
          <p class="sub">Smart prioriterar det som går ut först. Efter datumet räknas varan inte av från inköpslistan. Lämna tomt om du vill.</p></details></div>
          <p class="sub">${addingLeft ? 'Spara en hel rätt i portioner eller välj kokt ris, potatis eller pasta i gram. Smart kan byta tillbehör när det räcker till alla.' : 'Välj ett namn från listan för automatisk avräkning. Ris och pasta anges i torrvikt.'}</p><p role="alert"></p>` +
        btn(
          'store',
          fromPlanner ? 'Spara och använd i veckan' : 'Spara',
          'cta'
        ) +
        (editing >= 0 ? btn('remove', 'Ta bort') : '')
    } else if (page === 'shop' && previewWeek) {
      html =
        '<h1>Inköpslista</h1>' +
        weekNav() +
        previewBanner() +
        (list.length ? groceryRows(list) : '<p>Inga fler varor behövs.</p>') + basicsPanel(basics)
    } else if (page === 'shop' && !user) {
      html =
        '<h1>Inköpslista</h1><p>Skapa en veckomeny för att se vad du behöver handla.</p>' +
        btn('plan', 'Planera veckan', 'cta')
    } else if (page === 'shop') {
      html =
        weekNav() +
        '<div class="row"><h1>Inköpslista</h1>' +
        (list.length || extras.length
          ? btn('shareList', 'Dela ↗', 'badge')
          : '') +
        '</div>' +
        (!plan.length &&
        !extras.length
          ? emptyCard(
              'basket',
              'Din lista är tom',
              'Skapa en veckomeny så fyller vi listan med det som saknas hemma. Du kan också lägga till egna varor.'
            )
          : '') +
        '<details><summary>Lägg till vara</summary><form class="stockform extraForm"><label>Vara<input name="product" autocomplete="off" required maxlength="70" placeholder="Kaffe"></label><label>Mängd (valfritt)<input name="amount" maxlength="30" placeholder="2 paket"></label><button class="cta" type="submit">Lägg till</button></form></details>' +
        (plan.length
          ? '<p class="sub">' +
            (days.filter((_, j) => plannedDay(j)).length === 1
              ? '1 middag kvar'
              : days.filter((_, j) => plannedDay(j)).length +
                ' middagar kvar') +
            ' · ' +
            fmt(people, 'portion') +
            ' som standard' +
            days
              .map((d, j) =>
                plannedDay(j) && weekCounts()[j] !== people
                  ? ' · ' + d + ' ' + fmt(weekCounts()[j], 'portion')
                  : ''
              )
              .join('') +
            ' · Tryck på mängden för att ändra ditt köp. Avbockade receptvaror läggs i skafferiet.</p>' +
            (week > current
              ? '<p class="sub">Varor som behövs till tidigare middagar är redan reserverade.</p>'
              : '')
          : '') +
        groceryRows(plan.length ? list : []) +
        basicsPanel(basics) +
        (plan.length
          ? (!list.length && !basics.length && !extras.some(x=>!x.done) ? '<p>Du har allt för veckomenyn!</p>' : '')
          : btn('plan', 'Planera veckan'))
    } else {
      i = Number(page.slice(6))
      r = recipes[i]
      html =
        btn('back', '← Tillbaka') +
        recipeHeader(i) +
        sidePicker(i) + sideNotice(i) +
        votes(i) +
        recipeStock(i) +
        recipeCredit(publishedDishes[i]) +
        recipeTips(i) +
        instructions(i)
    }
    if (
      page.startsWith('recipe') &&
      detailDate === today() &&
      week === monday() &&
      i === plan[weekday()]
    )
      html += cookedControls()
    if (page.startsWith('recipe') && custom(i)) {
      html +=
        attribution(custom(i).post) +
        '<p class="sub">' +
        (shared ? 'Delas med familjen' : 'Privat recept') +
        '</p>' +
        btn('modify', 'Ändra recept', 'cta') +
        btn('deleteRecipe', 'Ta bort recept')
    }
    if(page.startsWith('recipe') && prefs?.allergy?.length){
      const warning=blocked(i)
        ? (lang.en?'Excluded by your preferences or missing allergy information.':'Uteslutet av dina val eller ofullständiga allergenuppgifter.')
        : (lang.en?'Check product labels, ingredients and traces every time.':'Kontrollera alltid innehåll och spår av allergener på förpackningen.')
      html='<p role="note" translate="no" class="consent">'+warning+'</p>'+html
    } else if (page.startsWith('recipe'))
      html +=
        custom(i) && prefs.allergy.length
          ? '<p>Allergener saknar verifiering. Receptet ingår inte i automatiska förslag när allergier är valda.</p>'
          : blocked(i)
            ? '<p>Matchar något du vill undvika. Ingår inte i menyförslag.</p>'
            : ''
    if(hiddenAllergyMeals && (page==='week'||page==='home')){
      html='<p role="status" class="consent" translate="no">'+(lang.en
        ? 'Some planned dinners were excluded by the allergy filter. Check the empty days before saving changes.'
        : 'Vissa planerade middagar har uteslutits av allergifiltret. Kontrollera tomma dagar innan du sparar ändringar.')+'</p>'+html
    }
    const navPage = page.startsWith('recipe')
      ? ['home', 'week', 'stock'].includes(prev)
        ? prev
        : 'book'
      : ['plan', 'prep'].includes(page)
        ? 'week'
        : page === 'entry'
          ? 'stock'
          : [
                'videos',
                'post',
                'sheet',
                'missing',
                'imported',
                'receive',
                'videoSaved',
                'groupForm',
                'create',
                'paste',
                'editor',
              ].includes(page)
            ? 'book'
            : page
    const expandedOptions =
      page === 'plan'||page==='week'
        ? [...el.querySelectorAll('details[data-fold][open]')].map(
            (x) => x.dataset.fold
          )
        : []
    el.innerHTML = `<article class="A" data-screen="${page}"><div class="top">${btn('home', 'Matknyt', 'brand')}${profileMenu()}</div><div class="content">${temporary ? 'Sparas bara under besöket.' : ''}${html}</div><nav ${page === 'prefs' ? 'style=display:none' : ''}>${['Hem', 'Vecka', 'Recept', 'Skafferi', 'Inköp'].map((l, k) => btn(tabs[k], `<svg viewBox="0 0 24 24"><path d="${paths[k]}"/></svg>${l}`, tabs[k] === navPage ? 'active' : '')).join('')}</nav></article>`
    if (shared) {
      el.querySelector('.top').insertAdjacentHTML(
        'beforeend',
        btn('familyAccess', 'Familj', 'spaceTag')
      )
    }
    sync?.paint()
    showPieceEstimate()
    if (page === 'plan'||page==='week') {
      for (const field of el.querySelectorAll('details[data-fold]'))
        if (expandedOptions.includes(field.dataset.fold)) field.open = true
      showAllocation()
    }
    if(el.querySelector('[data-avoid-filter]')) filterAvoid('')
    if (recipeKey) {
      const toggle = el.querySelector('[data-awake]')
      if (toggle) {
        toggle.checked = !!keepAwake
        stopAwake = screenAwake(el)
      }
    }
  }
  let prev = 'home'
  el.onchange = (e) => {
    if(e.target.name==='allergy'){
      const notice=el.querySelector('.consent')
      if(notice){
        notice.hidden=!el.querySelector('[name=allergy]:checked')
        notice.querySelector('input').checked=false
        notice.querySelector('[role=alert]').textContent=''
      }
    }
    let a = e.target
    if(a.dataset.task)return saveTasks(a.dataset.task)
    if (a.dataset.poolUnit !== undefined || a.hasAttribute('data-mince-unit'))
      return changeUnit(a)
    if (a.dataset.shared) {
      mince[a.dataset.shared] = a.checked
      draw()
      return
    }
    if (a.hasAttribute('data-stretch')) {
      mince.stretch = a.checked
      showAllocation()
      return
    }
    if (a.hasAttribute('data-allballs')) {
      mince.all = a.checked
      if (mince.all && draftWeights.some((q, i) => q != null && i !== 3)) {
        if (
          !confirm(
            'Byt ut övriga förberedelser mot köttbullar alla valda dagar?'
          )
        ) {
          mince.all = false
          a.checked = false
          return
        }
        draftWeights = draftWeights.map((q, i) => (i === 3 ? q : null))
      }
      draw()
      return
    }
    if (a.dataset.chicken !== undefined || a.dataset.beef !== undefined) {
      const key = a.dataset.beef !== undefined ? 'skipBeef' : 'skipChicken'
      const id = Number(a.dataset.beef ?? a.dataset.chicken)
      const exclude = new Set(mince[key] || [])
      if (a.checked) exclude.delete(id)
      else exclude.add(id)
      mince[key] = [...exclude]
      showAllocation()
      return
    }
    if (a.dataset.ball !== undefined) {
      if (a.checked) ballExcluded.delete(+a.dataset.ball)
      else ballExcluded.add(+a.dataset.ball)
      showAllocation()
      return
    }
    if (a.dataset.sameday) {
      const keptPools = Object.fromEntries(
        Object.entries(mince.pools || {}).filter(
          ([key]) => prepGroup(pools[key][1][0]) !== a.dataset.sameday
        )
      )
      if (a.dataset.sameday === 'Nötkött')
        mince = {
          ...mince,
          value: '',
          unit: 'kg',
          all: false,
          stretch: false,
          mix: false,
          sauce: false,
          skipBeef: [],
        }
      mince.pools = keptPools
      if (draftWeights)
        draftWeights = draftWeights.map((q, i) =>
          prepGroup(i) === a.dataset.sameday ? null : q
        )
      reconcileChoices()
      draw()
      return
    }
    if (a.dataset.roast !== undefined) {
      const i = +a.dataset.roast
      if (a.checked && week <= current) {
        const keep = {
          picks,
          scope,
          checked,
          people,
          sideEnabled,
          carry,
          prepDay,
          mince,
        }
        loadWeek(shift(current, 7))
        ;({ picks, scope, checked, people, sideEnabled, prepDay, mince } = keep)
        carry = keep.carry.filter((id) =>
          stock.some((x) => x.id === id && (!x.expiry || x.expiry >= week))
        )
        mode = 'smart'
        draftWeights = null
        ballExcluded.clear()
      }
      if (i !== 3 || !a.checked) mince.all = false
      draftWeights ??= roastNames.map(() => null)
      mince.suggest = { ...mince.suggest, [i]: a.checked }
      draftWeights[i] = a.checked ? people * 125 : null
      reconcileChoices()
      draw()
      return
    }
    if (a.hasAttribute('data-sides')) {
      sideEnabled = a.checked
      if(page==='plan') draw()
      return
    }
    if(a.matches(foodSelector)) return
    if (a.hasAttribute('data-cooked')) {
      el.querySelector('[name=food]').value = a.value
      el.querySelector('[name=unit]').value = a.value ? 'g' : 'portion'
      el.querySelector('[name=amount]').focus()
      return
    }
    if (a.dataset.step !== undefined) {
      if (a.checked) stepChecks.add(+a.dataset.step)
      else stepChecks.delete(+a.dataset.step)
      return
    }
    if (a.dataset.awake !== undefined) return
    if (page === 'reminder') return
    if (a.dataset.left !== undefined) {
      carry = carry.filter((id) => id !== a.dataset.left)
      if (a.checked) carry.push(a.dataset.left)
      if (page === 'plan') draw()
      return
    }
    if (page === 'shop') {
      if (!user) return
      if (a.type !== 'checkbox') return
      if (a.dataset.extra !== undefined){
        const extra=extras[+a.dataset.extra]
        if(!extra)return
        if(a.checked){
          a.checked=false
          purchaseDialog({},extra)
          return
        }
        extra.done=false
      }else if (a.checked && a.dataset.product) {
        recordPurchase(a.dataset.product, Number(a.dataset.qty), a.dataset.unit)
        return
      } else bought.delete(a.value)
      save()
      if (a.dataset.extra === undefined) draw()
      return
    }
    if (['prefs', 'entry', 'editor', 'paste'].includes(page)) return
    if (a.dataset.scope !== undefined) {
      scope = a.value
      reconcileChoices()
      draw()
      return
    }

    if (a.dataset.ingredient || a.dataset.kind) {
      mince.all = false
      const { ingredient, kind, cut } = a.dataset
      if (ingredient) {
        if (a.checked) picks[ingredient] = []
        else delete picks[ingredient]
      } else
        picks[kind] = a.checked
          ? [...picks[kind], cut]
          : picks[kind].filter((c) => c !== cut)
      reconcileChoices()
      draw()
      return
    }
    if (a.dataset.source !== undefined) {
      checked[a.dataset.source] = a.checked
      reconcileChoices()
      draw()
    } else if (a.tagName === 'SELECT') {
      people = +a.value
      if (page === 'plan' && draftWeights) draw()
    }
  }
  // Move dinner choices, never the number of guests or the cooking history of a date.
  function menuSnapshot() {
    return { plan: plan.slice(), sunday, originalsOnly: { ...originalsOnly },
      bought: new Set(bought), confirmed: confirmed.slice() }
  }
  function restoreMenu(previous) {
    ;({ plan, sunday, originalsOnly, bought, confirmed } = previous)
    if(previous.released)stock=stock.filter(x=>x.id!==previous.released)
    carry = confirmed.slice()
  }
  function reconcileShopping() {
    const required = shopping(plan, weekCounts(), stockForWeek(), [], recipes,
      needs, week, [], cooked)
    const keys = required.map(x => x.name + '-' + x.unit + '-' + x.q)
    bought = new Set(keys.filter(key => bought.has(key)))
  }
  function packageDialog(item,editing=false) {
    return new Promise(resolve=>{
      const box=document.createElement('dialog')
      box.className='purchaseReview packageSheet'
      box.translate=false
      const t=(sv,en)=>lang.en?en:sv
      const b=item.prepLot
      const text=sv=>escapeText(lang.en?lang.translate(sv):sv)
      box.innerHTML='<form class="stockform"><h2 tabindex="-1" autofocus>'+t(editing?'Förberedd mat':'Du har tillagad mat över',editing?'Prepared food':'You have prepared food left')+'</h2>'+
        '<b>'+text(item.name)+' · '+item.q+t(' portioner',' servings')+'</b>'+
        '<p>'+t('Tillagad ','Prepared ')+escapeText(b.date)+' · '+t('Råvikt ','Raw weight ')+b.raw+' g</p>'+
        storageField(item.storage,true)+
        '<label>'+t('Utgångsdatum (valfritt)','Expiry date (optional)')+'<input type="date" name="expiry" value="'+escapeText(item.expiry)+'"></label>'+
        '<p>'+b.ingredients.map(text).join(', ')+'</p>'+
        '<label><input type="checkbox" name="followed" '+(item.history.followed?'checked':'')+'> '+
        t('Jag använde ingredienserna ovan.','I used the ingredients listed above.')+'</label><p>'+
        t('Med allergifilter kan Smart bara använda bekräftade portioner.','With allergy filters, Smart can only use confirmed portions.')+'</p>'+
        '<button type="submit" class="cta">'+t(editing?'Spara':'Spara och byt middag',editing?'Save':'Save and replace dinner')+'</button>'+
        '<button type="button" class="link" data-discard>'+t(editing?'Ta bort':'Byt utan att spara',editing?'Remove':'Replace without saving')+'</button>'+
        '<button type="button" class="link" data-cancel>'+t('Avbryt','Cancel')+'</button></form>'
      const form=box.querySelector('form')
      let choice=null
      form.onsubmit=e=>{
        e.preventDefault()
        choice={...item,storage:form.elements.storage.value,expiry:form.elements.expiry.value,
          history:{...item.history,followed:form.elements.followed.checked}}
        box.close()
      }
      box.querySelector('[data-cancel]').onclick=()=>box.close()
      box.querySelector('[data-discard]').onclick=()=>{
        if(editing&&!confirm(t('Ta bort förpackningen och uppdatera inköpslistan?','Remove package and update shopping list?')))return
        choice=false
        box.close()
      }
      box.onclose=()=>{box.remove();resolve(choice)}
      document.body.append(box)
      box.showModal()
      box.querySelector('h2').focus({preventScroll:true})
    })
  }
  function offerPackage(row) {
    const raw=row.reservedRaw||row.raw
    const ingredients=preparedItems(row.i,raw,row).map(x=>x.name)
    const name=['Ugnsstekt rostbiff','Ugnsstekt kyckling','Brynt nötfärs','Köttbullar'][row.i] || roastNames[row.i]
    return packageDialog({
      name,id:crypto.randomUUID(),unit:'portion',q:row.covered||row.n,left:true,expiry:'',
      storage:row.freeze?'freezer':'fridge',
      prepLot:{index:row.i,raw,date:row.prep,shared:row.shared||{},ingredients},
      history:{version:1,title:name,recipe:row.k,ingredients,followed:false,
        allergens:[...ingredientRisks(ingredients.map(name=>({name})))]}
    })
  }
  async function replaceDinner(from,k) {
    const original=plan[from],date=dateAt(from)
    const row=sundayFor(original,date)
    if(!row?.done || row.savedLot || cooked[date] ||
      (row.i===taskType(k) && prepChoices(row.i,[k]).includes(k)))return reviseDinner(from,k)
    const item=await offerPackage(row)
    if(item===null || original!==plan[from] || date!==dateAt(from) || cooked[date])return
    const old=reviseDinner(from,k)
    if(item){
      stock=[...stock,item]
      old.released=item.id
      cookUndo=null
      reconcileShopping()
    }
    return old
  }
  function reviseDinner(from, replacement, to = null) {
    const old = menuSnapshot()
    const moving = to !== null
    if (moving) {
      ;[plan[from], plan[to]] = [plan[to], plan[from]]
    } else plan[from] = replacement
    for (const j of moving ? [from, to] : [from]) {
      const other = j === from ? to : from
      delete originalsOnly[dateAt(j)]
      if (moving && plan[j] != null){
        const choice=old.originalsOnly[dateAt(other)]
        if((choice?.recipe??choice)===plan[j]) originalsOnly[dateAt(j)]=choice
      }
    }
    if (sunday) {
      // Older versions kept the original slot dates after a drag. Match those
      // recipe IDs once, preferring exact dates for repeated dinners.
      const slots = {}
      const unmatched = []
      for (const [j, k] of Object.entries(sunday.slots)) {
        if (k == null) continue
        if (old.plan[j] === k) slots[j] = k
        else unmatched.push(k)
      }
      for (const k of unmatched) {
        const j = old.plan.findIndex((id, i) => id === k && slots[i] == null)
        if (j >= 0) slots[j] = k
      }
      if (moving) {
        const first = slots[from], second = slots[to]
        delete slots[from]
        delete slots[to]
        if (first != null) slots[to] = first
        if (second != null) slots[from] = second
      } else {
        const i = meatIndex(replacement)
        const compatible = i >= 0 && sunday.weights[i] != null &&
          prepChoices(i, [replacement]).includes(replacement)
        delete slots[from]
        // Carry an explicit selection to a new eligible task while still unprepared.
        // Never relabel a completed batch as another preparation.
        const oldTask=meatIndex(sunday.slots[from])
        if(sunday.fromMenu){
          if(sunday.slots[from]!=null && i>=0 && taskType(replacement)===i &&
             (oldTask===i || (!sunday.done?.[oldTask] && !sunday.done?.[i])))slots[from]=replacement
        }else if(compatible)slots[from]=replacement
      }
      const prepared = {...sunday.prepared}
      if (moving) {
        const first=prepared[from], second=prepared[to]
        delete prepared[from]
        delete prepared[to]
        if (first != null) prepared[to]=first
        if (second != null) prepared[from]=second
      } else if (slots[from]==null) delete prepared[from]
      sunday = { ...sunday, slots, prepared:sunday.prepared && prepared }
      resizeSuggestedBatches()
    }
    return old
  }
  function resizeSuggestedBatches() {
    if (!sunday) return
    if(sunday.fromMenu){sunday=menuBatch(sunday.slots,sunday.day,sunday);return}
    const weights = sunday.weights.slice()
    const pooled = { ...sunday.split?.servings }
    for (const part of Object.values(sunday.pools || {}))
      Object.assign(pooled, part.servings)
    for (const [i, weight] of weights.entries()) {
      if (weight == null || !sunday.mince?.suggest?.[i] || pooled[i] || sunday.done?.[i]) continue
      const count = Object.entries(sunday.slots).reduce((n,[j,k]) =>
        n + (plan[j] === k && meatIndex(k) === i ? dateCount(dateAt(+j)) : 0), 0)
      weights[i] = Math.min(30000, count * 125)
    }
    sunday = { ...sunday, weights }
  }

  function moveDinner(from, to, ghostMove = false) {
    if (previewWeek || page !== 'week' || from === to || plan[from] == null ||
        !editableDay(from) || !editableDay(to) || !days[to]) return
    reviseDinner(from, null, to)
    expanded = false
    day = to
    reconcileShopping()
    save()
    draw()
    const handle = el.querySelector('[data-action="dinnerDay' + to + '"]')
    if (!ghostMove) handle?.focus({ preventScroll: true })
    handle?.closest('[data-day]').scrollIntoView({ block: 'nearest' })
  }
  function pickDestination(from) {
    if (previewWeek || page !== 'week' || plan[from] == null || !editableDay(from)) return
    const box = document.createElement('dialog')
    box.className = 'groupSheet moveSheet'
    box.setAttribute('aria-labelledby','moveHeading')
    box.innerHTML = '<h2 id="moveHeading">Flytta till en annan dag</h2><p>' +
      escapeText(recipes[plan[from]][0]) + ' · ' + days[from] +
      '</p><p class="sub">Om dagen redan har en middag byter rätterna plats.</p>'
    for (const [j,k] of plan.entries()) {
      if (from === j || !editableDay(j)) continue
      const button = document.createElement('button')
      button.type = 'button'
      button.dataset.destination = j
      button.innerHTML = '<b>' + days[j] + '</b><span>' +
        (k == null ? 'Ingen middag' : escapeText(recipes[k][0])) + '</span>'
      button.onclick = () => { box.close(); moveDinner(from,j) }
      box.append(button)
    }
    const close = document.createElement('button')
    close.className = 'link'
    close.textContent = 'Avbryt'
    close.onclick = () => box.close()
    box.append(close)
    box.onclose = () => box.remove()
    document.body.append(box)
    box.showModal()
  }
  const canMove = () => !previewWeek && plan.filter((_, j) => editableDay(j)).length > 1
  let drag = null, expanded = false
  function aimDrag() {
    const { x, y } = drag
    const bottom = el.querySelector('nav')?.getBoundingClientRect().top || innerHeight
    const over = document.elementFromPoint(x,y)
    const target = over?.closest('[data-day],[data-empty-day]') ||
      over?.closest('.dayUsage')?.previousElementSibling?.closest('[data-day]')
    const row = target && el.contains(target) && target !== drag.row ? target : null
    if (drag.to !== row) {
      drag.to?.classList.remove('target')
      drag.to = row
      row?.classList.add('target')
    }
    const edge = Math.min(innerHeight, bottom)
    return y < 72 ? -Math.ceil((72-y)/6) :
      y > edge-72 ? Math.min(16, Math.ceil((y-edge+72)/6)) : 0
  }
  function scrollDrag() {
    if (!drag?.ghost) return
    const speed = aimDrag()
    drag.frame = null
    if (!speed) return
    const before = window.scrollY
    window.scrollBy(0,speed)
    if (window.scrollY !== before) drag.frame = requestAnimationFrame(scrollDrag)
  }
  // A cancelled gesture or redraw can detach the original photo before pointerup.
  function cancelDrag() {
    if (!drag) return
    cancelAnimationFrame(drag.frame)
    drag.ghost?.remove()
    drag.row.classList.remove('dragging')
    drag.to?.classList.remove('target')
    drag = null
  }
  window.addEventListener('blur', cancelDrag)
  let stockSwipe
  el.addEventListener('touchstart',e=>{
    const row=page==='stock' && e.target.closest('.stockLine,.batch')
    const chip=row && row.querySelector('.locationChip')
    stockSwipe=chip && e.touches.length===1 ? {chip,start:e.touches[0]} : null
  },{passive:true})
  el.addEventListener('touchcancel',()=>{stockSwipe=null})
  el.addEventListener('touchend',e=>{
    const swipe=stockSwipe
    stockSwipe=null
    if(!swipe||!swipe.chip.isConnected||e.touches.length)return
    const end=e.changedTouches[0]
    const dx=swipe.start.clientX-end.clientX
    if(dx<60||dx<2*Math.abs(end.clientY-swipe.start.clientY))return
    if(e.cancelable)e.preventDefault()
    swipe.chip.click()
  },{passive:false})
  el.onpointerdown = e => {
    if (!e.isPrimary) return
    cancelDrag()
    const grip = e.target.closest('[data-day] img,[data-day] .cover')
    if (!grip || e.button !== 0 || drag || !canMove()) return
    const row = grip.closest('[data-day]')
    grip.draggable = false
    grip.setPointerCapture(e.pointerId)
    grip.onlostpointercapture = e => { if (drag?.row === row && drag.id === e.pointerId) cancelDrag() }
    drag = { id:e.pointerId, row, start:e.clientY, from:+row.dataset.day }
  }
  el.onpointermove = e => {
    if (!drag || drag.id !== e.pointerId) return
    if (!drag.ghost) {
      if (Math.abs(e.clientY-drag.start)<6) return
      drag.ghost = document.createElement('div')
      drag.ghost.className = 'ghost'
      drag.ghost.textContent = recipes[plan[drag.from]][0]
      document.body.append(drag.ghost)
      drag.row.classList.add('dragging')
    }
    drag.x = e.clientX
    drag.y = e.clientY
    drag.ghost.style.left = Math.max(12, Math.min(innerWidth - drag.ghost.offsetWidth - 12, drag.x-24)) + 'px'
    drag.ghost.style.top = Math.max(8, drag.y-drag.ghost.offsetHeight-12) + 'px'
    if (aimDrag() && !drag.frame) drag.frame = requestAnimationFrame(scrollDrag)
  }
  el.onpointerup = el.onpointercancel = e => {
    if (!drag || drag.id !== e.pointerId) return
    if (drag.ghost && e.type==='pointerup') {
      drag.x=e.clientX
      drag.y=e.clientY
      aimDrag()
    }
    const {ghost,row,to,from,frame} = drag
    drag = null
    if (frame) cancelAnimationFrame(frame)
    if (!ghost) return
    row.classList.remove('dragging')
    ghost.remove()
    to?.classList.remove('target')
    if (e.type !== 'pointerup') return
    const stop = ev => {
      if (ev.target.closest('[data-day]') !== row) return
      ev.stopPropagation()
      ev.preventDefault()
    }
    el.addEventListener('click',stop,{capture:true,once:true})
    setTimeout(()=>el.removeEventListener('click',stop,true),350)
    if (to) moveDinner(from, Number(to.dataset.day ?? to.dataset.emptyDay), true)
  }
  el.onclick = async (e) => {
    const privateAction=e.target.closest('[data-private]')?.dataset.private
    if(privateAction && page==='profile' && user)return accounts.manage(privateAction,user)
    let a = e.target.closest('button')?.dataset.action

    if (!a) return
    if(a==='updateRecipe')return sync?.updateRecipe()
    if(page==='stock' && a==='pantryInput'){
      const entries=await pantryInput.open(storageFilter,storageName,cookedTypes)
      if(!entries?.length||!el.isConnected||page!=='stock')return
      stock.push(...entries)
      if(week===current)confirmed.push(...entries.filter(x=>x.left).map(x=>x.id))
      carry=confirmed.slice()
      if(!entries.every(visibleStock))storageFilter='all'
      cookUndo=dinnerUndo=null
      reconcileShopping()
      save()
      draw()
      return
    }
    if(page==='stock' && /^(item|package)\d+$/.test(a)){
      const index=Number(a.replace(/^\D+/,''))
      const item=stock[index]
      if(!item)return
      const action=await pantryActions(item)
      if(!action||action==='cancel'||!el.isConnected||stock[index]!==item)return
      if(action==='used'||action==='discard'){
        const change=await moveDialog(item,null,action)
        if(!change||!el.isConnected||stock[index]!==item)return
        const {amount,total,unit}=change
        if(amount===total){
          stock.splice(index,1)
          confirmed=confirmed.filter(id=>id!==item.id)
          carry=carry.filter(id=>id!==item.id)
          for(const w of Object.values(weeks)){
            if(w.confirmed)w.confirmed=w.confirmed.filter(id=>id!==item.id)
          }
        }else{
          const q=Number((total-amount).toFixed(6))
          stock[index]={...item,q,unit}
          if(item.prepLot)stock[index].prepLot={...item.prepLot,raw:Number((item.prepLot.raw*q/total).toFixed(6))}
        }
        cookUndo=dinnerUndo=null
        reconcileShopping()
        save()
        draw()
        return
      }
      if(action==='move')a='relocate'+index
    }
    if(page==='stock' && /^relocate[0-9]+$/.test(a)){
      const item=stock[+a.slice(8)]
      if(!item||!['fridge','freezer'].includes(item.storage))return
      const destination=item.storage==='fridge'?'freezer':'fridge'
      const move=await moveDialog(item,destination)
      if(!move||!stock.includes(item))return
      const {amount,total,unit,expiry}=move
      let moved=item
      if(amount<total){
        moved={...item,id:crypto.randomUUID(),splitFrom:item.id,q:amount,unit}
        item.q=Number((total-amount).toFixed(6))
        item.unit=unit
        if(item.prepLot){
          const raw=Number((item.prepLot.raw*amount/total).toFixed(6))
          moved.prepLot={...item.prepLot,raw}
          item.prepLot={...item.prepLot,raw:Number((item.prepLot.raw-raw).toFixed(6))}
        }
        stock.push(moved)
        if(item.left){
          for(const ids of [confirmed,...Object.values(weeks).map(w=>w.confirmed)])
            if(ids?.includes(item.id)&&!ids.includes(moved.id))ids.push(moved.id)
        }
      }
      moved.storage=destination
      moved.expiry=expiry
      if(!visibleStock(moved))storageFilter=destination
      cookUndo=dinnerUndo=null
      reconcileShopping()
      save()
      draw()
      return
    }
    if(page==='stock' && a.startsWith('storage-')){
      storageFilter=a.slice(8)
      draw()
      return
    }
    if(page==='stock' && /^package\d+$/.test(a)){
      const item=stock[+a.slice(7)]
      if(!item?.prepLot)return
      const edited=await packageDialog(item,true)
      if(edited===null||!stock.includes(item))return
      stock=edited?stock.map(x=>x===item?edited:x):stock.filter(x=>x!==item)
      storageFilter=edited?.storage||'all'
      cookUndo=dinnerUndo=null
      reconcileShopping()
      save()
      draw()
      return
    }
    if(a==='prep' && page==='week' && !sunday && !active.length && mode==='smart'){
      if(!user)return invite()
      const slots={}
      for(const indices of prepGroups().values())for(const j of indices)slots[j]=plan[j]
      if(!Object.keys(slots).length)return
      if(week>today() && shift(week,-2)<today())scheduled=prepDay='Söndag'
      sunday=menuBatch(slots,scheduled)
      reconcileShopping()
      save()
    }
    if(/^taskDay[01]$/.test(a))return saveTasks(null,a.endsWith('0')?'Lördag':'Söndag')
    if (page === 'plan') {
      if (/^swapPreview[0-6]$/.test(a)||a==='moreDinners'||a==='lessDinners') {
        const j=a.startsWith('swapPreview')?+a.slice(-1):-1
        swapping=swapping===j?-1:j
        moreMeals=a==='moreDinners'
        dinnerQuery=''
        draw()
        el.querySelector('.moreDinners')?.scrollIntoView({block:'start'})
        return
      }
      if (a === 'showIngredients') {
        const field = el.querySelector('[data-fold="ingredients"]')
        field.open = true
        field.scrollIntoView({block:'center'})
        return
      }
      if(/^putDinner[0-6]x[0-9]+$/.test(a)){
        const [j,k]=a.slice(9).split('x').map(Number)
        if(!planningDates().includes(j))return
        swapping=j
        a='chooseDinner'+k
      }
      if (/^chooseDinner[0-9]+$/.test(a)) {
        const k = Number(a.slice(12))
        if(!pickedRecipes().includes(k)||previewPlan.includes(k))return
        if(swapping<0){
          el.querySelector('.moreDinners').innerHTML='<b>Vilken middag ska ersättas?</b><p>'+escapeText(recipes[k][0])+'</p>'+
            planningDates().map(j=>btn('putDinner'+j+'x'+k,days[j]+' · '+escapeText(recipes[previewPlan[j]][0]),'replaceChoice')).join('')+btn('lessDinners','Avbryt')
          return
        }
        const changed=swapping
        previewPlan[changed]=k
        swapping=-1
        moreMeals=false
        dinnerQuery = ''
        draw()
        el.querySelector('[data-action=swapPreview'+changed+']')?.scrollIntoView({block:'center'})
        return
      }
      if (a === 'portionDown' || a === 'portionUp') {
        people = Math.max(1,Math.min(8,people+(a==='portionUp'?1:-1)))
        draw()
        return
      }
      if (a==='prepSat' || a==='prepSun') {
        prepDay = a==='prepSat'?'Lördag':'Söndag'
        draw()
        return
      }
    }
    if (/^addStaple[0-2]$/.test(a) && page==='shop' && user) {
      const name=commonSeasonings[Number(a.slice(-1))]
      if(!extras.some(x=>foodKey(x.name)===foodKey(name))) extras.push({name,amount:'',done:false})
      save()
      draw()
      return
    }
    if (/^moveDay[0-6]$/.test(a)) return pickDestination(+a.slice(-1))
    if (a === 'lessAmount' || a === 'moreAmount') {
      const row = e.target.closest('.amountControl')
      const input = row.querySelector('input')
      const scale = row.querySelector('select').value === 'kg' ? 1000 : 1
      const value = (input.value || input.placeholder).replace(/\s/g, '').replace(',', '.')
      const grams = Math.round(Number(value) * scale)
      const next = grams + (a === 'moreAmount' ? 100 : -100)
      if (!Number.isFinite(next) || next < 1 || next > 30000) {
        input.focus()
        return
      }
      input.value = String(next / scale).replace('.', ',')
      input.dispatchEvent(new Event('input', { bubbles: true }))
      return
    }
    if (a === 'resetAmount') {
      const input = e.target
        .closest('.minceTotal')
        .querySelector('input[inputmode]')
      const key = input.dataset.pool
      const members =
        key === undefined
          ? roastNames.map((_, i) => i).filter(minceType)
          : pools[key][1]
      mince.suggest = { ...mince.suggest }
      for (const i of members)
        if (draftWeights?.[i] != null && !sunday?.done?.[i]) {
          mince.suggest[i] = true
          draftWeights[i] = people * 125
        }
      if (key === undefined) {
        mince.value = ''
        mince.stretch = false
      } else
        mince.pools = {
          ...mince.pools,
          [key]: { ...poolDraft(key), value: '' },
        }
      draw()
      return
    }
    if(/^pickSide-?\d+$/.test(a) && detailDate && page.startsWith('recipe') && !cooked[detailDate]){
      const k=Number(page.slice(6)),index=Number(a.slice(8))
      const options=sideChoices(k)
      const option=options.find(o=>o.index===index)
      if(!options.length || (!option && index!==-1))return
      originalsOnly[detailDate]=option?{recipe:k,use:option.use}:k
      stepChecks.clear()
      reconcileShopping()
      save()
      draw()
      return
    }
    if (
      a === 'toggleSide' &&
      detailDate &&
      page.startsWith('recipe') &&
      !cooked[detailDate]
    ) {
      const k = Number(page.slice(6))
      if (originalsOnly[detailDate] === k) delete originalsOnly[detailDate]
      else originalsOnly[detailDate] = k
      reconcileShopping()
      stepChecks.clear()
      save()
      draw()
      return
    }
    if (!user) {
      if (a === 'signup') return accounts.open(true)
      if (previewWeek && ['week', 'shop'].includes(a)) loadWeek(previewWeek)

      if (
        trialUsed() &&
        (dinnerIdeas.has(a) ||
          [
            'generate',
            'fresh',
            'smart',
            'plan',
            'nextWeek',
            'earlier',
            'later',
            'currentWeek',

            'chooseDinner',
            'mealSize',
            'allergy',
            'avoid',
            'household',
            'restoreDinner',
          ].includes(a) ||
          /^(edit|set|openSunday|todayRecipe)/.test(a))
      )
        return invite()
      if (
        [
          'stock',
          'left',
          'new',
          'finish',
          'like',
          'dislike',
          'shareList',
          'quantity',
          'create',
          'manual',
          'paste',
          'videos',
          'newGroup',
          'toggleAlerts',
          'exportSunday',
          'saveReminder',
        ].includes(a) ||
        /^(heart|saveDish|pickGroup|bookmark|organize|doneRoast|removeExtra)/.test(
          a
        )
      )
        return invite()
    }
    if (/^doneRoast\d+$/.test(a)) return finishRoast(+a.slice(9))
    if (a === 'testWebPush') return alerts?.test?.()
    if (a === 'previewReminders') return alerts?.test?.(true)
    if (a === 'toggleAlerts') return alerts?.toggle()
    if (a === 'exportSunday') return exportSunday()
    if (a === 'openSunday0' || a === 'openSunday1') {
      loadWeek(shift(current, 7 * Number(a.slice(-1))))
      page = 'prep'
      draw()
      el.scrollIntoView()
      return
    }
    if (a === 'anyIngredients') {
      mince = { value: '', unit: 'kg', all: false, stretch: false }
      picks = {}
      reconcileChoices()
      draw()
      return
    }
    if (a === 'familyAccess' && user)
      return user.family.open(sync, () => ({
        weeks,
        personal,
        stock,
        extras,
        specialMeals,
        cooked,
        week,
        list: shopping(
          plan,
          weekCounts(),
          stockForWeek(),
          [],
          recipes,
          needs,
          week,
          [],
          cooked
        ),
      }))
    if (a === 'syncNow') return sync.refresh()
    if (a === 'account') return accounts.open()
    if (a === 'resendVerification' && user) return accounts.resend()
    if (a === 'logout') return accounts.logout()
    if (page === 'welcome') {
      if (a === 'endIntro') page = 'prefs'
      else if (/^slide[012]$/.test(a)) slide = +a.slice(-1)
      draw()
      return
    }
    if (a === 'mineTab' || a === 'exploreTab' || a === 'allGroups') {
      explore = a === 'exploreTab'
      term = ''
      facet = category = 0
      collection = -1
      a = 'book'
    }
    if (/^facet\d+$/.test(a)) {
      if (explore) category = +a.slice(5)
      else facet = +a.slice(5)
      draw()
      el.querySelector('.pills [aria-pressed=true]')?.scrollIntoView?.({
        block: 'nearest',
        inline: 'nearest',
      })
      return
    }
    if (/^groupView\d+$/.test(a)) {
      collection = +a.slice(9)
      a = 'book'
    }
    if (a === 'mealSize') {
      mealSize()
      return
    }
    if (/^saveDish\d+$/.test(a)) {
      const k = +a.slice(8)
      if (!mine(k)) {
        saved.push(k)
        save()
        draw()
      }
      chooseGroups(k, true)
      return
    }
    if (/^clearRating\d+$/.test(a)) {
      ratings[Number(a.slice(11))] = 0
      save()
      draw()
      return
    }
    if (/^pickGroup\d+$/.test(a)) {
      el.querySelector('.favoriteNotice')?.remove()
      chooseGroups(+a.slice(9))
      return
    }
    if (/^heart\d+$/.test(a) || /^bookmark\d+$/.test(a)) {
      const k = +a.match(/\d+$/)[0]
      if (a.startsWith('heart')) toggleId(favorites, k)
      else if (recipes[k][3] === 2) toggleId(saved, k)
      else {
        explore = false
        collection = -1
        facet = 0
        term = ''
        page = 'book'
      }
      save()
      redrawLibrary()
      if (
        a.startsWith('heart') &&
        favorites.includes(k) &&
        explore &&
        (page === 'book' || page.startsWith('recipe'))
      )
        favoriteNotice(k)
      return
    }

    if (a === 'newGroup' || /^organize\d+$/.test(a)) {
      organizing = a === 'newGroup' ? -1 : +a.slice(8)
      a = 'groupForm'
    }
    if (/^membership\d+$/.test(a)) {
      toggleId(collections[+a.slice(10)].ids, organizing)
      save()
      draw()
      return
    }
    if (a === 'addGroup') {
      const name = el.querySelector('[name="groupName"]').value.trim()
      if (
        !name ||
        name.length > 36 ||
        collections.some((g) => g.name.toLowerCase() === name.toLowerCase())
      ) {
        el.querySelector('[role=alert]').textContent =
          'Välj ett nytt namn för samlingen.'
        return
      }
      collections.push({ name, ids: organizing < 0 ? [] : [organizing] })
      save()
      if (organizing >= 0) {
        draw()
        return
      }
      explore = false
      facet = 0
      term = ''
      collection = -1
      a = 'book'
    }
    if (a === 'closeGroup' && organizing >= 0) {
      page = 'recipe' + organizing
      draw()
      return
    }
    if (a === 'closeGroup') a = 'book'
    if (a === 'create' || a === 'manual' || a === 'paste' || a === 'videos') {
      explore = false
      term = ''
      facet = 0
      collection = -1
    }
    if (a === 'quantity') {
      purchaseDialog(
        e.target.closest('.grocery').querySelector('input').dataset
      )
      return
    }

    if (a === 'finish') {
      finishDinner()
      return
    }
    if (a === 'undoCook' && cookUndo?.date === today()) {
      stock = cookUndo.stock
      confirmed = cookUndo.confirmed
      carry = confirmed.slice()
      bought = cookUndo.bought
      delete cooked[today()]
      cookUndo = null
      save()
      draw()
      return
    }
    if (a !== 'account') cookUndo = null
    if (page === 'home' && a === 'chooseDinner' && !cooked[today()]) {
      chooseDinner = !chooseDinner
      draw()
      if (chooseDinner)
        el.querySelector('.inlineChoices')?.scrollIntoView?.({
          block: 'nearest',
        })
      return
    }
    chooseDinner = false
    if (page === 'home' && a.startsWith('todayRecipe')) {
      const recipe = Number(a.slice(11))
      if (!alternatives(weekday()).includes(recipe) || cooked[today()]) return
      dinnerIdeas.set(a, { recipe, date: today() })
    }
    if (page === 'home' && (dinnerIdeas.has(a) || a === 'restoreDinner')) {
      if (a === 'restoreDinner') {
        if (!dinnerUndo || dinnerUndo.date !== today()) return
        restoreMenu(dinnerUndo)
        dinnerUndo = null
      } else {
        const { recipe, item, date } = dinnerIdeas.get(a)
        if (date !== today() || !eligible(activeSources).includes(recipe))
          return
        const previous=await replaceDinner(weekday(),recipe)
        if(!previous)return
        dinnerUndo = { date, ...previous }
        if (item?.left && !confirmed.includes(item.id)) confirmed.push(item.id)
        reconcileShopping()
      }
      carry = confirmed.slice()
      save()
      draw()
      el.querySelector('.hero')?.scrollIntoView({ block: 'nearest' })
      return
    }
    if (a !== 'account') dinnerUndo = null
    if (a === 'profile') {
      if (
        ![
          'profile',
          'family',
          'memberForm',
          'household',
          'reminder',
          'prefs',
        ].includes(page)
      )
        profileFrom = ['week', 'shop', 'stock', 'book', 'plan'].includes(page)
          ? page
          : 'home'
    }
    if (a === 'profileBack') a = profileFrom
    if (a === 'household') sizeDraft = household
    if (a === 'larger' || a === 'smaller') {
      const apply = el.querySelector('[name="applyWeek"]')?.checked
      sizeDraft = Math.min(
        8,
        Math.max(1, sizeDraft + (a === 'larger' ? 1 : -1))
      )
      draw()
      if (apply) el.querySelector('[name="applyWeek"]').checked = true
      return
    }
    if (a === 'saveSize') {
      household = sizeDraft
      defaults.people = household
      const apply =
        weeks[current] && el.querySelector('[name="applyWeek"]')?.checked
      if (apply) weeks[current].people = household
      if (!plan.length || (week === current && apply)) people = household
      save()
      a = 'profile'
    }
    if (a === 'familyAdd' || /^familyEdit\d+$/.test(a)) {
      familyIndex = a === 'familyAdd' ? -1 : Number(a.slice(10))
      a = 'memberForm'
    }
    if (a === 'saveFamily') {
      const field = (name) => el.querySelector('[name="' + name + '"]')
      const name = field('familyName').value.trim()
      if (
        !name ||
        name.length > 40 ||
        family.some(
          (x, j) =>
            j !== familyIndex && x.name.toLowerCase() === name.toLowerCase()
        )
      ) {
        el.querySelector('[role=alert]').textContent =
          'Ange ett unikt namn eller smeknamn.'
        return
      }
      const x = {
        name,
        menu: field('shareMenu').checked,
        list: field('shareGroceries').checked,
      }
      if (familyIndex < 0) family.push(x)
      else family[familyIndex] = x
      save()
      a = 'family'
    }
    if (a === 'deleteFamily') {
      if (!confirm('Ta bort ' + family[familyIndex].name + ' från hushållet?'))
        return
      family.splice(familyIndex, 1)
      save()
      a = 'family'
    }
    if (a === 'saveReminder') {
      const field = (n) => el.querySelector('[name="' + n + '"]')
      reminder = {
        enabled: field('enabled').checked,
        day: +field('day').value,
        time: field('time').value || '17:00',
      }
      save()
      a = 'profile'
    }
    if (['earlier', 'later', 'nextWeek', 'currentWeek'].includes(a)) {
      loadWeek(
        a === 'currentWeek'
          ? current
          : a === 'nextWeek'
            ? shift(current, 7)
            : shift(week, a === 'earlier' ? -7 : 7)
      )
      a =
        page === 'shop'
          ? 'shop'
          : a === 'nextWeek' && !plan.length
            ? 'plan'
            : 'week'
    }
    if (a === 'shareList') {
      shareList()
      return
    }
    if (a.startsWith('removeExtra')) {
      extras.splice(Number(a.slice(11)), 1)
      save()
      draw()
      return
    }
    if (a === 'allergy' || a === 'avoid') {
      prefKind = a
      prefsFrom =
        page === 'profile' ? 'profile' : page === 'plan' ? 'plan' : 'home'
      a = 'prefs'
    }

    if (a === 'shareVideo') {
      const x = posts[post]
      if (![...videos, ...personal].some((r) => r?.video === x.url))
        videos.unshift({ title: titleOf(x), video: x.url })
      const prior = inspiration.indexOf(post)
      if (prior >= 0) inspiration.splice(prior, 1)
      save()
      a = 'videoSaved'
    }
    if (/^updateVideo[RV]\d+$/.test(a)) {
      const key = a.slice(11)
      const recipe = key[0] === 'R'
      const record = (recipe ? personal : videos)[Number(key.slice(1))]
      const form = el.querySelector('[data-video="' + key + '"]')
      const link = videoUrl(
        form.querySelector('[name="replacement"]').value.trim(),
        record
      )
      if (link.error) {
        form.querySelector('[role=alert]').textContent = link.error
        return
      }
      record.video = link.href
      if (recipe) record.sourceUrl = link.href
      record.steps = form.querySelector('[name="steps"]').value.trim()
      save()
      draw()
      return
    }
    if (a === 'saveVideo') {
      const title = el.querySelector('[name="videoName"]').value.trim()
      const raw = el.querySelector('[name="videoUrl"]').value.trim()
      const error = el.querySelector('[role=alert]')
      const link = videoUrl(raw)
      if (link.error) {
        error.textContent = link.error
        return
      }
      if (!title || title.length > 60 || /[<>|]/.test(title)) {
        error.textContent = 'Ge videon ett namn med högst 60 tecken.'
        return
      }
      videos.unshift({ title, video: link.href })
      save()
      a = 'videos'
    }
    if (/^removeVideo\d+$/.test(a)) {
      if (!confirm('Ta bort videolänken?')) return
      videos.splice(Number(a.slice(11)), 1)
      save()
      a = 'videos'
    }
    if (/^finishVideo\d+$/.test(a)) {
      editingRecipe = -1
      draft = {
        ...videos[Number(a.slice(11))],
        items: [],
        servings: 4,
        privacy: 0,
      }
      a = 'editor'
    }
    if (/^(post|resume)[01]$/.test(a)) {
      post = Number(a.slice(-1))
      a = a.startsWith('resume') ? 'missing' : 'post'
    }
    if (
      a === 'receive' &&
      post === 1 &&
      !personal.some((r) => r?.post === post)
    )
      a = 'missing'
    if (a === 'sample') {
      el.querySelector('textarea').value = posts[post].text
      return
    }
    if (a === 'laterPost' || a === 'forgetPost') {
      const i = inspiration.indexOf(post)
      if (a === 'laterPost' && i < 0) inspiration.push(post)
      if (a === 'forgetPost' && i >= 0) inspiration.splice(i, 1)
      save()
      a = 'book'
    }
    if (a === 'reviewPost' || a === 'parsePost') {
      const text =
        a === 'reviewPost'
          ? posts[post].text
          : el.querySelector('textarea').value.trim()
      if (!text) {
        el.querySelector('[role=alert]').textContent =
          'Klistra in text eller välj exempeltext.'
        return
      }
      editingRecipe = -1
      draft = { ...cookbook.parse(text), post }
      a = 'editor'
    }
    if (a === 'more') {
      el.querySelector('.items').insertAdjacentHTML(
        'beforeend',
        ingredientRow()
      )
      return
    }
    if (a === 'discard') {
      e.target.closest('.ingredient').remove()
      return
    }
    if (a === 'manual' || a === 'parse' || a === 'modify') {
      editingRecipe = a === 'modify' ? Number(page.slice(6)) : -1
      if (a === 'parse') {
        const raw = el.querySelector('textarea').value.trim()
        if (!raw) {
          el.querySelector('[role=alert]').textContent =
            'Klistra in ett recept först.'
          return
        }
        draft = cookbook.parse(raw)
      } else
        draft = custom(editingRecipe) || {
          servings: 4,
          items: [],
          privacy: 0,
        }
      a = 'editor'
    }
    if (a === 'commit') {
      const error = commit()
      if (error) {
        el.querySelector('[role=alert]').textContent = error
        return
      }
      if (draft.post != null) {
        post = draft.post
        a = 'imported'
      } else a = draft.video ? 'videos' : 'book'
    }
    if (a === 'deleteRecipe') {
      const id = Number(page.slice(6))
      if (
        !confirm(
          Object.values(weeks).some((w) => w.plan.includes(id))
            ? 'Ta bort receptet och dess middagar från veckomenyerna?'
            : 'Ta bort receptet?'
        )
      )
        return
      invalidate((k) => k === id)
      for (const [date, entry] of Object.entries(cooked))
        if (entry.recipe === id) delete cooked[date]
      for (const ids of [favorites, saved, ...collections.map((g) => g.ids)])
        if (ids.includes(id)) toggleId(ids, id)
      personal[id - base.length] = null
      refreshRecipes()
      save()
      a = 'book'
    }
    const inline = page === 'week' && /^set\d+$/.test(a)
    if (!a.startsWith('edit')) expanded = false
    if (a === 'new' || a === 'left' || a.startsWith('item')) {
      fromPlanner = page === 'plan' && a === 'left'
      editing = a.startsWith('item') ? +a.slice(4) : -1
      addingLeft = editing >= 0 ? stock[editing].left : a === 'left'
      a = 'entry'
    }
    if (a === 'store' || a === 'remove') {
      if (a === 'remove') stock.splice(editing, 1)
      else {
        const field = (n) => el.querySelector('[name="' + n + '"]').value.trim()
        const name = canonicalFood(field('food')),
          unit = field('unit'),
          raw = field('amount').replace(',', '.'),
          q = Number(raw)
        if (isWater(name)) {
          el.querySelector('[role=alert]').textContent = 'Kranvatten behöver inte läggas till i skafferiet.'
          return
        }
        if (
          !name ||
          (addingLeft &&
            (cookedTypes.includes(name) || cookedSide(name)) &&
            baseUnit(unit) !== 'g') ||
          !/^\d+(\.\d{1,3})?$/.test(raw) ||
          q <= 0 ||
          q > 1000000 ||
          (['st', 'portion'].includes(unit) && !Number.isInteger(q))
        ) {
          el.querySelector('[role=alert]').textContent =
            addingLeft && cookedSide(name)
              ? 'Ange tillagad vikt i gram eller kilo.'
              : 'Ange namn och positiv mängd. Använd heltal för styck och portioner.'
          return
        }
        stock[editing < 0 ? stock.length : editing] = {
          name,
          q,
          unit,
          left: addingLeft,
          storage: field('storage'),
          ...retainHistory(stock[editing],name,q,unit,addingLeft),
          purchaseWeek: stock[editing]?.purchaseWeek,
          splitFrom: stock[editing]?.splitFrom,
          expiry: field('expiry'),
          id: stock[editing]?.id || crypto.randomUUID(),
        }
      }
      if (
        fromPlanner &&
        stock.at(-1).expiry &&
        (stock.at(-1).expiry < week || stock.at(-1).expiry < today())
      ) {
        stock.pop()
        el.querySelector('[role=alert]').textContent =
          'Datumet har passerat eller ligger före veckan du planerar.'
        return
      }
      if (fromPlanner) {
        carry.push(stock.at(-1).id)
        prefs.stock = stock
        try {
          persistProfile()
        } catch {
          temporary = true
        }
        fromPlanner = false
        page = 'plan'
        draw()
        return
      }
      if (a === 'store' && addingLeft && week === current && editing < 0)
        confirmed.push(stock[editing < 0 ? stock.length - 1 : editing].id)
      if(a==='store'){
        const saved=stock[editing<0?stock.length-1:editing]
        if(addingLeft && editing<0)storageFilter='leftovers'
        else if(!visibleStock(saved))storageFilter=saved.storage||'all'
      }else if(!stock.some(visibleStock))storageFilter='all'
      carry = confirmed.slice()
      save()
      a = 'stock'
    }
    if (page === 'prefs' && !['saveprefs', 'skip', 'cancel'].includes(a)) return
    if (a === 'cancel') a = prefsFrom
    if (a === 'saveprefs' || a === 'skip') {
      const read = (name, arr) =>
        a === 'skip'
          ? []
          : Array.from(
              el.querySelectorAll('input[name="' + name + '"]:checked'),
              (n) => arr[n.value]
            )
      if(prefKind==='allergy' && read('allergy',allergens).length && !el.querySelector('[name=allergyConsent]')?.checked){
        el.querySelector('.consent [role=alert]').textContent=lang.en?'Confirm your consent or clear the allergy choices.':'Bekräfta ditt samtycke eller avmarkera allergierna.'
        el.querySelector('[name=allergyConsent]').focus()
        return
      }
      if (!prefs && prefKind === 'allergy') {
        firstAllergies = read('allergy', allergens)
        prefKind = 'avoid'
        draw()
        return
      }
      const previousPrefs = prefs
      if (!prefs) plan = []
      prefs = {
        allergy: prefs?.allergy || firstAllergies,
        avoid: prefs?.avoid || [],
        vegan: prefKind === 'avoid' ? a !== 'skip' && !!el.querySelector('[name=vegan]')?.checked : !!prefs?.vegan,
        [prefKind]: read(prefKind, prefKind === 'allergy' ? allergens : foods),
      }
      prefs.allergyConsent=prefs.allergy.length
        ? (prefKind==='allergy'||!previousPrefs?{version:1,at:new Date().toISOString()}:previousPrefs.allergyConsent)
        : null
      const clashes = (k, date) =>
        date >= today() && !cooked[date] && blocked(k)
      if (
        previousPrefs &&
        Object.entries(weeks).some(([date, w]) =>
          w.plan.some((k, j) => clashes(k, shift(date, j)))
        ) &&
        !confirm(
          'Ta bort bara de planerade middagar som krockar med dina nya val? Övriga middagar behålls.'
        )
      ) {
        prefs = previousPrefs
        return
      }
      invalidate(clashes)
      reconcileChoices()
      save()
      a = prefsFrom
    }
    if (a === 'smart' || a === 'fresh') {
      if (a === 'fresh') {
        draftWeights = null
        mince.all = false
      }
      mode = a
      a = 'plan'
    }
    if (a === 'home') loadWeek(current)
    if (/^edit\d$/.test(a)) {
      const j = Number(a.slice(4))
      expanded = !expanded || day !== j
      day = j
      draw()
      const button = el.querySelector('[data-action="' + a + '"]')
      button.focus({ preventScroll: true })
      if (expanded)
        el.querySelector('.inlineChoices').scrollIntoView({
          block: 'nearest',
        })
      return
    }
    if (a === 'like' || a === 'dislike') {
      const k = page === 'home' ? plan[weekday()] : Number(page.slice(6))
      const value = a === 'like' ? 1 : -1
      ratings[k] = ratings[k] === value ? 0 : value
      save()
      draw()
      return
    }
    if (a.startsWith('set')) {
      if (!editableDay(day)) return
      const k = Number(a.match(/\d+$/)[0])
      if (!alternatives().includes(k)) return
      if(!await replaceDinner(day,k))return
      a = 'week'
    }
    if (a === 'plan' && page !== 'plan') {
      previewKey = ''
      dinnerQuery = ''
      if (week < current) loadWeek(current)
      resetDays()
    }
    if (/^pickDay[0-6]$/.test(a)) {
      const j = +a.slice(-1)
      if (editableDay(j)) pickedDays[j] = !pickedDays[j]
      draw()
      return
    }
    if (a === 'pickAll') {
      const all = days.every((_, j) => !editableDay(j) || pickedDays[j])
      pickedDays = days.map((_, j) => !all && editableDay(j))
      draw()
      return
    }
    if (/^pickWeek[01]$/.test(a)) {
      const target = shift(current, 7 * Number(a.slice(-1)))
      if (target !== week) {
        const keep = { mode, picks, scope, checked, people, sideEnabled, mince }
        loadWeek(target)
        if (!plan.length)
          ({ mode, picks, scope, checked, people, sideEnabled, mince } = keep)
        draw()
      }
      return
    }
    const generating = a === 'generate'
    if (generating) {
      if (!pickedDays.some((yes, j) => yes && editableDay(j))) {
        el.querySelector('[role=alert]').textContent =
          'Välj minst en dag att planera.'
        return
      }
      let ids = pickedRecipes()
      if (!ids.length) {
        if (
          prefs.allergy.length &&
          Object.values(recipes).some(
            (r, k) =>
              r && custom(k) && (scope ? inScope(k, scope) : checked[r[3]])
          )
        ) {
          el.querySelector('[role=alert]').textContent =
            'Egna recept saknar verifierade allergenuppgifter och kan inte användas med ditt allergival. Välj fler receptkällor.'
          return
        }
        if (scope) {
          el.querySelector('[role=alert]').textContent =
            'Inga recept i urvalet passar dina matval. Välj ett annat urval.'
          return
        }
        el.querySelector('[role=alert]').textContent =
          checked[0] && !checked[1] && !checked[2]
            ? prefs.allergy.length
              ? 'Egna recept saknar verifierade allergenuppgifter och kan inte användas med ett allergival.'
              : 'Inga egna recept passar. Lägg till ett recept under Recept eller kontrollera dina matval.'
            : checked.some(Boolean)
              ? 'Inga recept passar dina matval och omdömen. Prova fler receptkällor.'
              : 'Välj minst en receptkälla.'
        return
      }

      if (
        mode === 'smart' &&
        el.querySelector('[data-mince]') &&
        mince.value.trim() &&
        !draftWeights?.some((q, i) => q != null && minceType(i))
      ) {
        el.querySelector('[role=alert]').textContent =
          'Välj minst en förberedelse för nötfärsen eller töm totalvikten.'
        return
      }
      const count = pickedDays.filter((yes, j) => yes && editableDay(j)).length
      updateSuggestions(ids)
      if (requested().length > count) {
        el.querySelector('[role=alert]').textContent =
          'Välj fler dagar eller färre råvaror så att alla får plats.'
        return
      }
      const fixed = days
        .map(
          (_, j) =>
            cooked[dateAt(j)]?.recipe ?? (dateAt(j) < today() ? plan[j] : null)
        )
        .filter((k) => k != null)
      const proposed=planningDates().map(j=>previewPlan[j])
      if (proposed.some(k=>fixed.includes(k)) || new Set(proposed).size<count) {
        const message =
          'Du har valt ' +
          count +
          ' middagar. Vill du tillåta att samma rätt återkommer den här veckan? Välj Avbryt för att ändra urvalet.'
        if (!confirm(message)) {
          el.querySelector('[role=alert]').textContent =
            'Välj fler råvaror, fler receptkällor eller färre dagar.'
          return
        }
      }
      if (
        plan.some((k, j) => plannedDay(j)) &&
        !confirm('Ersätt menyn för ' + weekTitle(week) + '?')
      )
        return
      // Move reservations with the dish. Stage all decisions before saving
      // so cancelling even the last sheet leaves the original menu intact.
      const kept={}, prepared={}, released=[]
      for(const row of sundayRows(week,{plan,sunday,people})){
        if(cooked[row.date]||row.date<today())continue
        const j=mode==='smart' && sunday.fromMenu
          ? previewPlan.findIndex((id,n)=>id===row.k && kept[n]==null &&
            dateAt(n)>=today() && !cooked[dateAt(n)] && taskType(id)>=0) : -1
        if(j>=0){
          kept[j]=row.k
          if(row.done)prepared[j]=row.reservedRaw||row.raw
        }else if(row.done){
          const item=await offerPackage(row)
          if(item===null)return
          if(item)released.push(item)
        }
      }
      if(released.length){
        stock=[...stock,...released]
        cookUndo=dinnerUndo=null
      }
      sunday=mode==='smart'&&sunday?.fromMenu?menuBatch(kept,sunday.day,{...sunday,prepared}):null
      active = []
      selected = []
      scheduled = prepDay = sunday?.day || (week>today()&&shift(week,-2)<today()?'Söndag':prepDay)
      lateStart = week === monday()
      confirmed = carry.slice()
      sideEnabled = el.querySelector('[data-sides]')?.checked ?? true
      originalsOnly = {}
      defaults = {
        scope,
        mode,
        sideEnabled,
        people: household,
        selected: selected.slice(),
        prepDay,
        sources: checked.slice(),
      }
      bought.clear()
      activeScope = scope
      activeSources = checked.slice()

      plan = previewPlan.slice()
      if (!user && plan.some((k) => k != null)) {
        previewWeek = week
        try {
          localStorage.setItem(trialKey, 'used')
        } catch {}
      }
      a = 'week'
    }
    if (
      page === 'plan' &&
      !(a === 'entry' && fromPlanner) &&
      !generating &&
      !['plan', 'prefs', 'home'].includes(a)
    )
      loadWeek(week)
    if (a === 'week' && plan.length) {
      reconcileShopping()
      save()
    }
    if (previewWeek && a === 'back' && ['week', 'shop'].includes(prev))
      loadWeek(previewWeek)
    if (a === 'back' && prev === 'home' && week !== current) loadWeek(current)
    if (/^dinnerDay[0-6]$/.test(a)) {
      const j = +a.slice(-1)
      detailDate = shift(week, j)
      previewCount = null
      a = 'recipe' + plan[j]
    } else if (a.startsWith('recipe')) {
      detailDate =
        page === 'home' && plan[weekday()] === Number(a.slice(6)) ? today() : ''
      previewCount = null
    }
    if (a.startsWith('recipe'))
      prev = ['receive', 'imported'].includes(page) ? 'book' : page
    page = a === 'back' ? prev : a
    draw()
    if (inline) el.querySelector('[data-action="edit' + day + '"]')?.focus()
    else if (el.getBoundingClientRect().top < 0) el.scrollIntoView()
  }
  let last = today()
  el.updateDate = () => {
    if (last === today() && current === monday()) {
      if (
        page === 'home' &&
        reminder.enabled &&
        weekday() === reminder.day &&
        new Date().toTimeString().slice(0, 5) === reminder.time
      )
        draw()
      return
    }
    last = today()
    alerts?.refresh()
    dinnerUndo = null
    if (current !== monday()) {
      current = monday()
      if (
        ['home', 'week', 'shop'].includes(page) ||
        (page === 'plan' && week < current)
      )
        loadWeek(previewWeek && page !== 'home' ? previewWeek : current)
    }
    if (page === 'home' && week !== current) loadWeek(current)
    if (['home', 'week', 'shop', 'stock', 'plan'].includes(page)) draw()
  }
  if (resume) {
    ;({ page, profileFrom, explore, facet, term, category, collection } =
      resume)
    if(resume.cooking){
      detailDate=resume.cooking.detailDate
      prev=resume.cooking.prev
      const k=Number(page.slice(6))
      if(!plan.some((id,j)=>id===k&&dateAt(j)===detailDate)||blocked(k)){
        page='week'
        detailDate=''
      }
    }
    if (!collections[collection]) collection = -1
  }
  function recipeNotice(state){
    const k=Number(page.slice(6)), j=plan.findIndex((id,i)=>id===k && dateAt(i)===detailDate)
    const incoming=state.weeks?.[week]
    const i=meatIndex(k)
    const batch=w=>i>=0 && w?.slots?.[j]===k ? [w.done?.[i]||0,w.prepared?.[j]||0,w.shared?.sauce,w.shared?.mix] : null
    const next=batch(incoming?.sunday)
    const changed=j>=0 && incoming?.plan?.[j]===k && JSON.stringify(next)!==JSON.stringify(batch(sunday))
    const old=el.querySelector('.recipeNotice')
    if(!changed){old?.remove();return false}
    const t=(sv,en)=>lang.en?en:sv
    const text=next?.[0] && !batch(sunday)?.[0]
      ? t('En familjemedlem har redan förberett ','A family member has already prepared ')+
        (lang.en?lang.translate(prepTitle(i)):prepTitle(i)).toLowerCase()+'.'
      : t('Familjens förberedelser för den här middagen har ändrats.','Your family’s preparation for this dinner has changed.')
    if(old?.dataset.message!==text){
      old?.remove()
      const box=document.createElement('aside')
      box.className='recipeNotice'
      box.translate=false
      box.dataset.message=text
      box.innerHTML='<div role="status"><b>'+t('Förberedelserna har uppdaterats','Preparation updated')+'</b><p>'+text+'</p></div>'+
        btn('updateRecipe',t('Uppdatera receptet','Update recipe'),'mini')
      el.append(box)
    }
    return true
  }
  sync?.setView((state, updateRecipe) => {
    const recipe=shared && detailDate && page.startsWith('recipe') && state && recipeNotice(state)
    const updating=recipe && updateRecipe

    if (
      !updating && ![
        'home',
        'week',
        'shop',
        'stock',
        'book',
        'profile',
        'menuRatings',
      ].includes(page) ||
      drag ||
      document.querySelector('dialog[open]') ||
      el.querySelector('details[open] .extraForm') ||
      (el.contains(document.activeElement) &&
        document.activeElement.matches(
          'input:not([type=checkbox]), textarea, select'
        ))
    )
      return
    const position = window.scrollY
    const cooking=updating?{detailDate,prev,awake:!!el.querySelector('[data-awake]')?.checked,
      steps:[...el.querySelectorAll('.steps li')].map(li=>[li.querySelector('.stepCopy').textContent,li.querySelector('[data-step]').checked])}:null
    const screen = {
      cooking,storageFilter,
      page,
      week,
      profileFrom,
      explore,
      facet,
      term,
      category,
      collection,
    }
    return () => {
      el.stopCooking()
      mountApp(user, sync, screen)
      window.scrollTo(0, position)
    }
  })
  alerts = mealAlerts?.bind(key, () =>
    [monday(), shift(monday(), 7)].flatMap((start) =>
      sundayEvents(start, weeks[start])
    )
  )
  draw()
  if(resume?.cooking && page.startsWith('recipe')){
    const {steps,awake}=resume.cooking
    for(const li of el.querySelectorAll('.steps li')){
      const index=steps.findIndex(([text])=>text===li.querySelector('.stepCopy').textContent)
      if(index<0 || !steps.splice(index,1)[0][1])continue
      const input=li.querySelector('[data-step]')
      input.checked=true
      stepChecks.add(+input.dataset.step)
    }
    if(awake)el.querySelector('[data-awake]')?.click()
  }
}
function checkCalendar() {
  for (const el of main.children) el.updateDate?.()
}
setInterval(checkCalendar, 60000)
document.addEventListener('visibilitychange', checkCalendar)
window.addEventListener('pageshow', checkCalendar)
window.addEventListener('focus', checkCalendar)

// Fetch the public recipes while checking the session, before mounting any profile.
registerSideChoices()
const catalogueReady = loadCatalogue()
accounts.start((...args) => catalogueReady.then(() => mountApp(...args)))
