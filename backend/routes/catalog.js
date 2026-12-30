const express = require('express')
const mongoose = require('mongoose')
const crypto = require('node:crypto')
const auth = require('../middleware/auth')
const User = require('../models/User')
const seed = require('../catalog-seed.json')
const Catalog = mongoose.model(
  'MatknytCatalog',
  new mongoose.Schema(
    {
      _id: String,
      revision: Number,
      recipes: [mongoose.Schema.Types.Mixed],
    },
    { versionKey: false }
  )
)
const Owner = mongoose.model(
  'MatknytOwner',
  new mongoose.Schema(
    { _id: String, userId: mongoose.Schema.Types.ObjectId },
    { versionKey: false }
  )
)
const Photo = mongoose.model(
  'MatknytPhoto',
  new mongoose.Schema({ data: Buffer, type: String })
)
const foodSeed = require('../foods-seed.json')
const Foods = mongoose.model('MatknytFoods', new mongoose.Schema({
  _id:String, revision:Number, entries:[mongoose.Schema.Types.Mixed]
}, { versionKey:false }))
const foodKey = name => name.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,' ')
const router = express.Router()
const scope = 'sv'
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
const groups = [
  'Kyckling',
  'Nötkött',
  'Fläskkött',
  'Fisk',
  'Vegetariskt',
  'Övrigt',
]
const units = ['g', 'kg', 'ml', 'dl', 'l', 'st', 'msk', 'tsk']
const fail = (msg, status = 400) => {
  throw Object.assign(new Error(msg), { catalogStatus: status })
}
const str = (s, max = 120) => {
  if (
    typeof s !== 'string' ||
    !s.trim() ||
    s.length > max ||
    /[<>\x00]/.test(s)
  )
    fail('Kontrollera textfältens längd och undvik vinkelparenteser.')
  return s.trim()
}
const num = (n, max) => {
  if (!Number.isInteger(n) || n < 1 || n > max) fail('Ange ett giltigt heltal.')
  return n
}
function clean(r, id, old = {}) {
  if (
    !r ||
    !groups.includes(r.group) ||
    !Array.isArray(r.allergens) ||
    r.allergens.some((a) => !allergens.includes(a))
  )
    fail('Kontrollera kategori och allergener.')
  if (
    !Array.isArray(r.items) ||
    !r.items.length ||
    r.items.length > 80 ||
    !Array.isArray(r.steps) ||
    !r.steps.length ||
    r.steps.length > 80
  )
    fail('Ange 1–80 ingredienser och steg.')
  const items = r.items.map((x) => {
    if (
      !x ||
      !Number.isFinite(x.q) ||
      x.q <= 0 ||
      x.q > 100000 ||
      !units.includes(x.unit)
    )
      fail('Kontrollera ingrediensernas mängder och enheter.')
    const measure = ['tsk', 'msk'].includes(x.unit) ? x.unit : null
    const unit = measure ? 'ml' : x.unit
    const mult = { kg: 1000, dl: 100, l: 1000, tsk: 5, msk: 15 }[x.unit] || 1
    return {
      name: str(x.name, 60),
      q: x.q * mult,
      unit: unit === 'kg' ? 'g' : ['dl', 'l'].includes(unit) ? 'ml' : unit,
      measure,
      optional: x.optional === true,
      replacement: x.replacement ? str(x.replacement, 100) : '',
    }
  })
  if (
    new Set(items.map((x) => x.name.toLowerCase() + '|' + x.unit)).size !==
    items.length
  )
    fail('Slå ihop dubbla ingredienser med samma enhet.')
  if (items.every((x) => x.optional))
    fail('Minst en ingrediens måste vara obligatorisk.')
  let reuse = null
  if (r.reuse) {
    const { name, grams, steps } = r.reuse
    if (
      !['Ugnsstekt nötkött', 'Tillagad kyckling', 'Stekt nötfärs'].includes(
        name
      ) ||
      items[0].optional ||
      items[0].unit !== 'g' ||
      !Array.isArray(steps) ||
      !steps.length ||
      steps.length > 80
    )
      fail('Kontrollera Smart. Lägg köttet först i gram och ange steg.')
    reuse = {
      name,
      grams: num(grams, 1000),
      steps: steps.map((s) => str(s, 1600)),
    }
  }
  return {
    id,
    ...(old.meatballs ? { meatballs: old.meatballs, source: old.source } : {}),
    ...(old.prep &&
    old.servings === r.servings &&
    old.items.length === items.length &&
    items.every(
      (x, j) =>
        x.name === old.items[j].name &&
        x.unit === old.items[j].unit &&
        x.q === old.items[j].q
    )
      ? { prep: old.prep }
      : {}),
    reuse,
    title: str(r.title, 80),
    minutes: num(r.minutes, 2880),
    servings: num(r.servings, 100),
    group: r.group,
    items,
    allergens: r.allergens,
    steps: r.steps.map((s) => str(s, 1600)),
    notes: r.notes ? str(r.notes, 1200) : '',
    tested: r.tested === true,
    aiPhoto: old.aiPhoto === true,
    photo: old.photo || '',
    edited: true,
  }
}
async function initialize() {
  await Foods.updateOne({_id:scope},{$setOnInsert:{revision:1, entries:foodSeed}},{upsert:true})
  await Catalog.updateOne(
    { _id: scope },
    { $setOnInsert: { revision: 1, recipes: seed } },
    { upsert: true }
  )
  // Add only missing ingredients. Respect locally managed names and aliases.
  const foodAdditions = foodSeed.filter(x=>Number(x.id.slice(3)) >= 396 && Number(x.id.slice(3)) <= 465)
  await Foods.bulkWrite(foodAdditions.map(entry=>({updateOne:{
    filter:{_id:scope,'entries.id':{$ne:entry.id},'entries.name':{$ne:entry.name},'entries.aliases':{$ne:entry.name}},
    update:{$push:{entries:entry},$inc:{revision:1}}
  }})))
  // Match existing dinners by ID and title, preserving editorial changes.
  await Catalog.bulkWrite(seed.filter(d=>d.cuisine && d.id<100142).map(d=>({updateOne:{
    filter:{_id:scope,recipes:{$elemMatch:{id:d.id,title:d.title,edited:{$ne:true},cuisine:{$ne:d.cuisine}}}},
    update:{$set:{'recipes.$.cuisine':d.cuisine},$inc:{revision:1}}
  }})))
  await Catalog.updateOne(
    {_id:scope,recipes:{$elemMatch:{id:6,edited:{$ne:true},photo:{$in:['ingredients/burger.svg','',null]}}}},
    {$set:{'recipes.$.photo':'recipes/dinner-6.webp'},$inc:{revision:1}}
  )
  // Backfill reviewed vegan recipes once without changing edited recipes or photos.
  const reviewed = seed.filter(d=>d.vegan && d.id < 100090)
  await Catalog.bulkWrite(reviewed.map(d=>({updateOne:{
    filter:{_id:scope,recipes:{$elemMatch:{id:d.id,edited:{$ne:true},vegan:{$ne:true}}}},
    update:{$set:{'recipes.$.vegan':true,'recipes.$.items':d.items,'recipes.$.steps':d.steps,'recipes.$.notes':d.notes},$inc:{revision:1}}
  }})))
  // Update matching built-in artwork without replacing the owner's custom entries.
  for(const entry of foodSeed.filter(x=>['beetroot','chickpeas','sliced-cheese'].includes(x.icon))){
    await Foods.updateOne({_id:scope,entries:{$elemMatch:{id:entry.id,name:entry.name,icon:{$ne:entry.icon}}}},
      {$set:{'entries.$.icon':entry.icon},$inc:{revision:1}})
  }
  // Update only the unedited original, keeping photo selections and other metadata.
  const roast = seed.find(d => d.id === 100021)
  await Catalog.updateOne({
    _id: scope, recipes: { $elemMatch: {
      id: roast.id, title: 'Hel kyckling med citron och vitlök',
      edited: { $ne: true }, 'items.name': { $ne: 'Potatis' }
    } }
  }, {
    $set: { 'recipes.$.title': roast.title, 'recipes.$.items': roast.items,
      'recipes.$.steps': roast.steps },
    $inc: { revision: 1 }
  })
  // Backfill the five incomplete dinners once. Preserve editor changes and photos.
  const sides = require('../side-transformations.json').recipes
  for (const dish of seed.filter(d => d.id <= 100024 && sides[d.id]?.alternatives)) {
    const fields = ['title','minutes','items','steps','notes','allergens']
    if (dish.reuse) fields.push('reuse')
    await Catalog.updateOne(
      { _id: scope, recipes: { $elemMatch: {
        id: dish.id, edited: { $ne: true }, 'items.name': { $ne: sides[dish.id].side }
      } } },
      { $set: Object.fromEntries(fields.map(key => ['recipes.$.' + key, dish[key]])), $inc: { revision: 1 } }
    )
  }
  // Add each preparation recipe independently without overwriting an admin's catalog.
  const roses = seed.find((d) => d.id === 100003)
  await Catalog.updateOne(
    {
      _id: scope,
      recipes: {
        $elemMatch: {
          id: roses.id,
          title: roses.title,
          edited: { $ne: true },
          prep: { $exists: false },
        },
      },
    },
    { $set: { 'recipes.$.prep': roses.prep }, $inc: { revision: 1 } }
  )
  // Update the original borsjtj without replacing an admin photo or edited recipe.
  const borscht = seed.find(d=>d.id===100053)
  await Catalog.updateOne({
    _id:scope, recipes:{$elemMatch:{id:borscht.id,edited:{$ne:true},'items.name':'Dill'}}
  },{$set:Object.fromEntries(['steps','items','prep','notes','tested'].map(field=>['recipes.$.'+field,borscht[field]])),
     $inc:{revision:1}})
  await Foods.updateOne({_id:scope,entries:{$elemMatch:{id:'sv-214',name:'Oxbringa'}},'entries.name':{$ne:'Nötbringa'}},
    {$set:{'entries.$[cut].name':'Nötbringa'},$addToSet:{'entries.$[cut].aliases':{$each:['Oxbringa','beef brisket']}},$inc:{revision:1}},
    {arrayFilters:[{'cut.id':'sv-214','cut.name':'Oxbringa'}]})
  await Catalog.updateOne({_id:scope,recipes:{$elemMatch:{id:100181,edited:{$ne:true},'items.name':'Oxbringa'}}},
    {$set:{'recipes.$[soup].items.$[cut].name':'Nötbringa'},$inc:{revision:1}},
    {arrayFilters:[{'soup.id':100181,'soup.edited':{$ne:true}},{'cut.name':'Oxbringa'}]})
  const vegSoup=seed.find(d=>d.id===100180)
  await Catalog.updateOne({
    _id:scope,recipes:{$elemMatch:{id:vegSoup.id,edited:{$ne:true},title:'Vegansk borsjtj med rödbetor och vita bönor'}}
  },{$set:Object.fromEntries(['title','items','steps','notes'].map(k=>['recipes.$.'+k,vegSoup[k]])),$inc:{revision:1}})
  await Catalog.updateOne({_id:scope,recipes:{$elemMatch:{id:borscht.id,edited:{$ne:true},notes:/^Grundreceptet är provlagat hemma/}}},
    {$set:{'recipes.$.notes':borscht.notes,'recipes.$.tested':true},$inc:{revision:1}})
  const oldNotice=/^Receptförslag från Matknyt\. Inte provlagat\. Kontrollera (alltid )?innehållet i de produkter du använder\.$/
  await Catalog.updateOne({_id:scope,'recipes.notes':oldNotice},
    {$set:{'recipes.$[old].notes':'Receptförslag från Matknyt. Kontrollera innehållet i de produkter du använder.'},$inc:{revision:1}},
    {arrayFilters:[{'old.notes':oldNotice}]})
  const bowl = seed.find((d) => d.id === 100034)
  await Catalog.updateOne(
    {
      _id: scope,
      recipes: {
        $elemMatch: {
          id: bowl.id,
          title: bowl.title,
          edited: { $ne: true },
          'prep.count': 6,
          'items.name': 'Spiskummin',
        },
      },
    },
    {
      $set: {
        'recipes.$.items': bowl.items,
        'recipes.$.steps': bowl.steps,
        'recipes.$.prep': bowl.prep,
      },
      $inc: { revision: 1 },
    }
  )
  const prepRecipes = seed.filter(
    (d) => d.prep || d.meatballs || [100048, 100049, 100056, 100057].includes(d.id) || (d.id >= 100058 && d.id <= 100181)
  )
  await Catalog.bulkWrite(
    prepRecipes.map((d) => ({
      updateOne: {
        filter: {
          _id: scope,
          'recipes.id': { $ne: d.id },
          'recipes.title': { $ne: d.title },
        },
        update: { $push: { recipes: d }, $inc: { revision: 1 } },
      },
    }))
  )
  // Backfill only missing illustrations for the original dishes, preserving uploaded photos.
  const illustrated = seed.filter(
    (d) => d.id >= 100032 && d.id <= 100055 && d.photo
  )
  if (illustrated.length)
    await Catalog.bulkWrite(
      illustrated.map((d) => ({
        updateOne: {
          filter: {
            _id: scope,
            recipes: {
              $elemMatch: {
                id: d.id,
                title: d.title,
                photo: { $in: ['', null] },
              },
            },
          },
          update: {
            $set: { 'recipes.$.photo': d.photo },
            $inc: { revision: 1 },
          },
        },
      }))
    )
  // Add this release once to existing catalogs. Preserve admin edits and stable IDs.
  const additions = seed.filter((d) => d.meatballs)
  await Catalog.updateOne(
    {
      _id: scope,
      'recipes.id': { $nin: additions.map((d) => d.id) },
      'recipes.title': { $nin: additions.map((d) => d.title) },
    },
    { $push: { recipes: { $each: additions } }, $inc: { revision: 1 } }
  )
}
async function current() {
  const doc = await Catalog.findById(scope).lean()
  if (!doc) fail('Receptbiblioteket är inte tillgängligt.', 503)
  return doc
}
router.get('/photo/:id', async (req, res) => {
  if (!/^[a-f0-9]{24}$/.test(req.params.id)) return res.sendStatus(404)
  const img = await Photo.findById(req.params.id)
  if (!img) return res.sendStatus(404)
  res
    .set({
      'Content-Type': img.type,
      'X-Content-Type-Options': 'nosniff',
      'Cache-Control': 'public,max-age=31536000,immutable',
    })
    .send(img.data)
})
router.get('/', async (req, res) => {
  const { revision, recipes } = await current()
  const foods = await Foods.findById(scope).lean()
  res.set('Cache-Control', 'no-cache').json({ revision, recipes, foods })
})
router.use(auth, async (req, res, next) => {
  res.set('Cache-Control', 'no-store')
  if (!(await User.exists({ _id: req.user.userId }))) return res.sendStatus(401)
  next()
})
const ownerId = async () =>
  String((await Owner.findById(scope).lean())?.userId || '')
router.get('/access', async (req, res) => {
  const owner = await ownerId()
  res.json({ claimed: !!owner, admin: owner === req.user.userId })
})
router.post('/claim', express.json({ limit: '1kb' }), async (req, res) => {
  const setup =
    process.env.NODE_ENV === 'test'
      ? process.env.TEST_SETUP_HASH
      : require('../admin-setup.json').sha256
  const code = req.body?.code
  if (
    !setup ||
    typeof code !== 'string' ||
    !crypto.timingSafeEqual(
      Buffer.from(setup, 'hex'),
      crypto.createHash('sha256').update(code.trim()).digest()
    )
  )
    return res.sendStatus(403)
  try {
    await Owner.create({ _id: scope, userId: req.user.userId })
    res.sendStatus(204)
  } catch (e) {
    if (e.code === 11000) return res.sendStatus(409)
    throw e
  }
})
router.use(async (req, res, next) => {
  if ((await ownerId()) !== req.user.userId) return res.sendStatus(403)
  next()
})
router.get('/admin', async (req, res) => {
  const { revision, recipes } = await current()
  res.json({
    revision,
    recipes,
    groups,
    allergens,
    units,
    foods: await Foods.findById(scope).lean(),
    generation: !!process.env.OPENAI_API_KEY,
  })
})
// Names and IDs stay stable so previously saved family inventories still match.
router.post('/foods', express.json({limit:'5kb'}), async (req,res)=>{
  const body=req.body || {}
  const doc=await Foods.findById(scope).lean()
  if(body.revision!==doc.revision) fail('Listan ändrades. Ladda om sidan.',409)
  const old=doc.entries.find(x=>x.id===body.id)
  if(body.id && !old) fail('Råvaran finns inte.',404)
  const name=old?.name || str(body.name,60)
  if(!['g','ml','st'].includes(body.unit) || !Number.isInteger(body.category) ||
    body.category<0 || body.category>5 || !Array.isArray(body.aliases) || body.aliases.length>16)
    fail('Kontrollera kategori, enhet och alternativa namn.')
  const aliases=[...new Set(body.aliases.map(x=>str(x,60)))]
  const keys=new Set(doc.entries.filter(x=>x!==old).flatMap(x=>[x.name,...x.aliases]).map(foodKey))
  if([name,...aliases].some(x=>/[,;\n\r"<>]/.test(x) || keys.has(foodKey(x))))
    fail('Namnet används redan eller innehåller ogiltiga tecken.')
  const entry={id:old?.id || crypto.randomUUID(),name,unit:body.unit,
    category:body.category,cooked:old?.cooked ?? (body.cooked===true),aliases,
    icon:old?.icon || 'basket'}
  if(old) Object.assign(old,entry)
  else doc.entries.push(entry)
  if(doc.entries.length>3000) fail('Råvarulistan är full.')
  const result=await Foods.updateOne({_id:scope,revision:doc.revision},
    {$set:{entries:doc.entries},$inc:{revision:1}})
  if(!result.modifiedCount) fail('Listan ändrades. Ladda om sidan.',409)
  res.json({revision:doc.revision+1,entries:doc.entries})
})
async function publish(doc) {
  if (Buffer.byteLength(JSON.stringify(doc.recipes)) > 10000000)
    fail('Biblioteket är för stort.', 413)
  const updated = await Catalog.updateOne(
    { _id: scope, revision: doc.revision },
    { $set: { recipes: doc.recipes }, $inc: { revision: 1 } }
  )
  if (!updated.matchedCount)
    fail('Biblioteket ändrades. Läs in sidan igen.', 409)
}
// Changing review status must not reserialize ingredients or invalidate Smart and vegan flags.
router.post('/tested',express.json({limit:'2kb'}),async(req,res)=>{
  const {revision,id,tested}=req.body||{}
  if(!Number.isSafeInteger(id)||!Number.isSafeInteger(revision)||typeof tested!=='boolean')
    fail('Ogiltig provlagning.')
  const result=await Catalog.updateOne({_id:scope,revision,'recipes.id':id},
    {$set:{'recipes.$.tested':tested},$inc:{revision:1}})
  if(!result.matchedCount)fail('Läs in senaste versionen.',409)
  res.json({id})
})
router.post('/save', express.json({ limit: '1mb' }), async (req, res) => {
  const doc = await current()
  const { revision, recipes, id } = req.body || {}
  if (revision !== doc.revision) fail('Läs in senaste versionen.', 409)
  if (!Array.isArray(recipes) || !recipes.length || recipes.length > 100)
    fail('Välj 1–100 recept.')
  const editing = id !== undefined
  const idx = doc.recipes.findIndex((r) => r.id === id)
  if (editing && (idx === -1 || recipes.length !== 1)) fail('Ogiltigt recept.')
  const next = Math.max(100024, ...doc.recipes.map((r) => r.id)) + 1
  const batch = recipes.map((r, j) => {
    try {
      return clean(r, editing ? id : next + j, doc.recipes[idx])
    } catch (e) {
      if (e.catalogStatus) fail('Recept ' + (j + 1) + ' · ' + e.message)
      throw e
    }
  })
  if (editing) doc.recipes[idx] = batch[0]
  else doc.recipes.push(...batch)
  const names = doc.recipes.map((r) => r.title.toLowerCase())
  if (new Set(names).size !== names.length)
    fail('Det finns redan ett recept med samma namn.')
  await publish(doc)
  res.json({ id: batch[0].id, count: batch.length })
})
const generating = new Set()
router.post('/image', express.json({ limit: '6mb' }), async (req, res) => {
  const doc = await current()
  const { id, revision, upload } = req.body || {}
  if (doc.revision !== revision) fail('Läs in senaste versionen.', 409)
  const dish = doc.recipes.find((r) => r.id === id)
  if (!dish) fail('Receptet saknas.')
  if (generating.has(id)) fail('En bild skapas redan.', 409)
  generating.add(id)
  try {
    let data
    if (typeof upload === 'string') data = Buffer.from(upload, 'base64')
    else {
      if (!process.env.OPENAI_API_KEY)
        fail('Bildtjänsten är inte aktiverad.', 503)
      const response = await fetch(
        'https://api.openai.com/v1/images/generations',
        {
          method: 'POST',
          signal: AbortSignal.timeout(150000),
          headers: {
            Authorization: 'Bearer ' + process.env.OPENAI_API_KEY,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            model: process.env.OPENAI_IMAGE_MODEL || 'gpt-image-2',
            size: '1536x1024',
            quality: 'low',
            output_format: 'jpeg',
            n: 1,
            prompt:
              'Nordic cookbook photograph, realistic cooked dish, matte ceramic, soft window light, no text, no humans. Swedish dish: ' +
              dish.title +
              '. Ingredients: ' +
              dish.items.map((x) => x.name).join(', '),
          }),
        }
      )
      if (!response.ok)
        fail(
          'Bildtjänsten svarade inte. Kontrollera API-nyckel och saldo.',
          502
        )
      data = Buffer.from((await response.json()).data[0].b64_json, 'base64')
    }
    if (
      !data.length ||
      data.length > 4 * 1024 * 1024 ||
      data.subarray(0, 3).toString('hex') !== 'ffd8ff'
    )
      fail('Välj en JPEG-bild på högst 4 MB.')
    const photo = await Photo.create({ type: 'image/jpeg', data })
    const old = dish.photo
    dish.aiPhoto = !upload
    dish.photo = '/api/catalog/photo/' + photo.id
    try {
      await publish(doc)
    } catch (e) {
      if (e.catalogStatus) await Photo.deleteOne({ _id: photo._id })
      throw e
    }
    if (old?.startsWith('/api/catalog/photo/'))
      await Photo.deleteOne({ _id: old.split('/').pop() })
    res.json({ id })
  } finally {
    generating.delete(id)
  }
})
router.use((err, req, res, next) => {
  const code = err.catalogStatus || err.status || 500
  res.status(code).json({
    message: err.catalogStatus ? err.message : 'Kunde inte behandla receptet.',
  })
})
module.exports = { router, initialize }
