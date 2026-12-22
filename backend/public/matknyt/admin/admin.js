const $ = (id) => document.getElementById(id)
const form = $('editor'),
  fields = form.elements
const authKey = 'matknyt.admin.session'
let token = sessionStorage.getItem(authKey),
  catalog,
  selected = null,
  contentChanged = false,
  changed = false,
  batch = null,
  working = false
function message(text = '') {
  $('message').textContent = text
  $('message').hidden = !text
}
const escape = (s) =>
  String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('"', '&quot;')
async function api(path, body) {
  const res = await fetch('/api/' + path, {
    method: body ? 'POST' : 'GET',
    headers: {
      ...(token ? { Authorization: 'Bearer ' + token } : {}),
      ...(body ? { 'Content-Type': 'application/json' } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
    cache: 'no-store',
    redirect: 'error',
  })
  if (res.status === 204) return
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    if (res.status === 401 && token) {
      sessionStorage.removeItem(authKey)
      location.reload()
    }
    throw Error(
      data.message ||
        {
          403: 'Åtkomst nekad. Kontrollera konto och kod.',
          409: 'Koden är redan använd.',
          401: 'Kontrollera e-post och lösenord.',
        }[res.status] ||
        'Kunde inte spara. Försök igen.'
    )
  }
  return data
}
async function task(fn) {
  if (working) return
  working = true
  message()
  try {
    await fn()
  } catch (err) {
    message(err.message)
  } finally {
    working = false
  }
}
$('exit').onclick = () => {
  sessionStorage.removeItem(authKey)
  location.reload()
}
async function access() {
  $('exit').hidden = false
  const rights = await api('catalog/access')
  $('login').hidden = true
  if (rights.admin) return load()
  if (rights.claimed) {
    message('Detta konto har inte administratörsbehörighet.')
    return
  }
  const { user } = await api('auth/me')
  $('identity').textContent = 'Aktivera för ' + user.email
  $('claim').hidden = false
}
$('login').onsubmit = (e) => {
  e.preventDefault()
  task(async () => {
    const result = await api(
      'auth/login',
      Object.fromEntries(new FormData(e.target))
    )
    token = result.token
    sessionStorage.setItem(authKey, token)
    e.target.reset()
    await access()
  })
}
$('claim').onsubmit = (e) => {
  e.preventDefault()
  task(async () => {
    await api('catalog/claim', { code: e.target.elements.code.value })
    e.target.reset()
    await load()
  })
}
function picture(r) {
  if (r.photo)
    return (
      '<img loading="lazy" alt="" src="' +
      escape(r.photo.startsWith('/') ? r.photo : '../' + (recipeImages[r.photo]?.[0] || 'images/' + r.photo)) +
      '">'
    )
  const icons =
    r.icons ||
    r.items
      .slice(0, 3)
      .map(({ name }) =>
        [
          /kyckling/i,
          /potatis/i,
          /tomat/i,
          /ris/i,
          /lax/i,
          /lök/i,
          /färs/i,
        ].reduce(
          (v, re, j) =>
            re.test(name)
              ? [
                  'chicken',
                  'potato',
                  'tomato',
                  'rice',
                  'salmon',
                  'onion',
                  'mince',
                ][j]
              : v,
          'herbs'
        )
      )
  return (
    '<div class="art">' +
    icons
      .map(
        (x) => '<img alt="" src="../images/ingredients/' + escape(x) + '.svg">'
      )
      .join('') +
    '</div>'
  )
}
function options(values, value) {
  return values
    .map(
      (x) =>
        '<option ' +
        (value === x ? 'selected' : '') +
        '>' +
        escape(x) +
        '</option>'
    )
    .join('')
}
function ingredient(item = {}) {
  const row = document.createElement('div')
  row.className = 'ingredientRow'
  row.innerHTML =
    '<input list="foodList" aria-label="Råvara" required maxlength="60" placeholder="Råvara"><input type="number" step="any" min="0.001" required aria-label="Mängd" placeholder="Antal"><select aria-label="Enhet">' +
    options(catalog.units, item.measure || item.unit) +
    '</select><button type="button" aria-label="Ta bort ingrediens">×</button>'
  row.innerHTML +=
    '<div class="options"><label><input type="checkbox" data-optional>Valfri</label><input data-replacement maxlength="100" aria-label="Kan ersättas med" placeholder="Kan ersättas med …"></div>'
  row.querySelector('[data-optional]').checked = !!item.optional
  row.querySelector('[data-replacement]').value = item.replacement || ''
  row.children[0].value = item.name || ''
  row.children[1].value = item.q
    ? item.q / (item.measure === 'msk' ? 15 : item.measure === 'tsk' ? 5 : 1)
    : ''
  row.querySelector('button').onclick = () => {
    row.remove()
    dirty()
  }
  $('ingredients').append(row)
}
function renderList() {
  const q = $('search').value.toLowerCase().trim()
  $('list').innerHTML = catalog.recipes
    .filter((r) =>
      [r.title, ...r.items.map((x) => x.name)]
        .join(' ')
        .toLowerCase()
        .includes(q)
    )
    .map(
      (r) =>
        '<button data-id="' +
        r.id +
        '" aria-current="' +
        (r.id === selected) +
        '">' +
        picture(r) +
        escape(r.title) + (r.tested === true?' · ✓ Provlagat':'') +
        '</button>'
    )
    .join('')
}
function dirty(statusOnly = false) {
  if(statusOnly!==true)contentChanged=true
  changed = true
  $('photoActions').hidden = true
  $('photoNote').textContent = 'Spara receptet innan du hanterar bilden.'
}
function edit(id) {
  selected = id
  const r = catalog.recipes.find((x) => x.id === id)
  $('bulk').hidden = true
  form.hidden = false
  $('heading').textContent = r?.title || 'Nytt recept'
  $('state').textContent = r ? 'Publicerat · ' + r.id : 'Nytt i Utforska'
  $('photo').innerHTML = r ? picture(r) : ''
  $('photoActions').hidden = !r
  $('generate').disabled = !catalog.generation
  $('photoNote').textContent = !r
    ? 'Du får en illustration automatiskt. Efter publicering kan du välja ett foto.'
    : catalog.generation
      ? 'Bildgenerering använder OpenAI och kan medföra en kostnad.'
      : 'Generera foto kräver OPENAI_API_KEY på servern. Du kan ladda upp en egen bild.'
  fields.cookedMeat.value = r?.reuse?.name || ''
  fields.grams.value = r?.reuse?.grams || 100
  fields.adapted.value = r?.reuse?.steps.join('\n') || ''
  fields.title.value = r?.title || ''
  fields.minutes.value = r?.minutes || 30
  fields.servings.value = r?.servings || 4
  fields.group.innerHTML = options(catalog.groups, r?.group)
  fields.steps.value = r?.steps.join('\n') || ''
  fields.notes.value = r?.notes || ''
  fields.tested.checked = r?.tested === true
  contentChanged=false
  $('tags').innerHTML = catalog.allergens
    .map(
      (a) =>
        '<label><input type="checkbox" value="' +
        a +
        '" ' +
        (r?.allergens.includes(a) ? 'checked' : '') +
        '>' +
        a +
        '</label>'
    )
    .join('')
  $('ingredients').replaceChildren()
  for (const x of r?.items || [{}]) ingredient(x)
  $('save').textContent = r ? 'Spara ändringar' : 'Publicera recept'
  changed = false
  renderList()
}
async function load(id) {
  catalog = await api('catalog/admin')
  renderFoods()
  $('gate').hidden = true
  $('workspace').hidden = false
  $('count').textContent = catalog.recipes.length
  edit(id ?? catalog.recipes[0].id)
}
function switchTo(id) {
  if (working || (changed && !confirm('Lämna utan att spara?'))) return
  message()
  edit(id)
  if (innerWidth < 740) form.scrollIntoView()
}
$('list').onclick = (e) => {
  const b = e.target.closest('button')
  if (b) switchTo(Number(b.dataset.id))
}
$('search').oninput = renderList
$('new').onclick = () => switchTo(null)
$('add').onclick = () => {
  ingredient()
  dirty()
}
form.oninput = (e) => {
  if (e.target !== $('file')) dirty(e.target===fields.tested)
}
window.onbeforeunload = (e) => {
  if (changed) {
    e.preventDefault()
    e.returnValue = true
  }
}
async function publish(recipes, id) {
  const result = await api('catalog/save', {
    revision: catalog.revision,
    recipes,
    id,
  })
  $('search').value = ''
  await load(result.id)
  message('Sparat i Matknyt. Öppna appen igen för att se ändringen.')
}
form.onsubmit = (e) => {
  e.preventDefault()
  if(selected!=null && !contentChanged){
    return task(async()=>{
      await api('catalog/tested',{revision:catalog.revision,id:selected,tested:fields.tested.checked})
      await load(selected)
      message('Provlagning sparad.')
    })
  }
  const items = Array.from($('ingredients').children, (row) => ({
    name: row.children[0].value,
    q: row.children[1].valueAsNumber,
    unit: row.children[2].value,
    optional: row.querySelector('[data-optional]').checked,
    replacement: row.querySelector('[data-replacement]').value.trim(),
  }))
  const recipe = {
    reuse: fields.cookedMeat.value
      ? {
          name: fields.cookedMeat.value,
          grams: fields.grams.valueAsNumber,
          steps: fields.adapted.value.split('\n').filter((x) => x.trim()),
        }
      : null,
    title: fields.title.value,
    minutes: fields.minutes.valueAsNumber,
    servings: fields.servings.valueAsNumber,
    group: fields.group.value,
    items,
    steps: fields.steps.value.split('\n').filter((x) => x.trim()),
    notes: fields.notes.value,
    tested: fields.tested.checked,
    allergens: Array.from(
      $('tags').querySelectorAll(':checked'),
      (x) => x.value
    ),
  }
  task(() => publish([recipe], selected ?? undefined))
}
function parseCsv(s) {
  const rows = []
  let row = [],
    value = '',
    quoted = false
  for (let i = 0; i < s.length; i++) {
    const c = s[i]
    if (c === '"') {
      if (quoted && s[i + 1] === '"') {
        value += '"'
        i++
      } else quoted = !quoted
    } else if (!quoted && (c === ';' || c === '\n')) {
      row.push(value.trim())
      value = ''
      if (c === '\n') {
        if (row.some(Boolean)) rows.push(row)
        row = []
      }
    } else value += c
  }
  if (quoted) throw Error('En rad saknar avslutande citattecken.')
  if (value || row.length) rows.push([...row, value.trim()])
  const header = rows.shift()
  if (
    header?.join(';') !==
    'title;servings;minutes;group;items;steps;allergens;notes'
  )
    throw Error('Använd kolumnerna i CSV-mallen.')
  const parts = (x) =>
    x
      .split('|')
      .map((v) => v.trim())
      .filter(Boolean)
  return rows.map((r, j) => {
    if (r.length !== 8) throw Error('Kontrollera kolumnerna på rad ' + (j + 2))
    const [title, servings, minutes, group, items, steps, allergens, notes] = r
    return {
      title,
      servings: +servings,
      minutes: +minutes,
      group,
      notes,
      steps: parts(steps),
      allergens: parts(allergens),
      items: parts(items).map((item) => {
        const m = item.match(/^([\d.,]+)\s*(kg|g|ml|dl|l|st|msk|tsk)\s+(.+)$/)
        if (!m) throw Error('Kontrollera mängd och enhet på rad ' + (j + 2))
        return { name: m[3], q: Number(m[1].replace(',', '.')), unit: m[2] }
      }),
    }
  })
}
$('import').onclick = () => {
  if (working || (changed && !confirm('Lämna utan att spara?'))) return
  changed = false
  form.hidden = true
  $('bulk').hidden = false
  $('bulk').scrollIntoView()
}
$('raw').oninput = () => {
  changed = true
  batch = null
  $('publish').disabled = true
  $('review').replaceChildren()
}
$('importFile').onchange = async (e) => {
  if (!e.target.files[0]) return
  $('raw').value = await e.target.files[0].text()
  $('raw').oninput()
}
$('preview').onclick = () =>
  task(async () => {
    const s = $('raw').value.trim()
    const rows = s.startsWith('[') ? JSON.parse(s) : parseCsv(s)
    if (!Array.isArray(rows) || !rows.length || rows.length > 100)
      throw Error('Välj 1–100 recept.')
    $('review').innerHTML =
      '<h3>' +
      rows.length +
      ' recept</h3>' +
      rows
        .map(
          (r) =>
            '<p>' +
            escape(r.title) +
            ' · ' +
            r.items.length +
            ' ingredienser · ' +
            r.steps.length +
            ' steg</p>'
        )
        .join('')
    batch = rows
    $('publish').disabled = false
  })
$('bulk').onsubmit = (e) => {
  e.preventDefault()
  if (batch)
    task(async () => {
      await publish(batch)
      $('bulk').reset()
      batch = null
      $('review').replaceChildren()
      $('publish').disabled = true
    })
}
async function image(upload) {
  if (selected === null || changed) return
  form.inert = true
  try {
    message('Sparar bild…')
    await api('catalog/image', {
      id: selected,
      revision: catalog.revision,
      upload,
    })
    await load(selected)
    message('Bilden är publicerad.')
  } finally {
    form.inert = false
  }
}
$('generate').onclick = () => {
  if (
    confirm(
      'Generera och publicera ett nytt foto? Receptnamn och råvaror skickas till OpenAI. API-användning debiteras.'
    )
  )
    task(() => image())
}
$('upload').onclick = () => $('file').click()
$('file').onchange = (e) =>
  task(async () => {
    const file = e.target.files[0]
    if (!file) return
    if (
      !['image/jpeg', 'image/webp', 'image/png'].includes(file.type) ||
      file.size > 15000000
    )
      throw Error('Välj en JPG, PNG eller WebP under 15 MB.')
    const bitmap = await createImageBitmap(file)
    const canvas = document.createElement('canvas')
    const scale = Math.min(1, 1400 / Math.max(bitmap.width, bitmap.height))
    canvas.width = bitmap.width * scale
    canvas.height = bitmap.height * scale
    canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height)
    bitmap.close()
    await image(canvas.toDataURL('image/jpeg', 0.86).split(',')[1])
  })
if (token) task(access)

function renderFoods(){
 const form=$('foodAdmin'), f=form.elements
 const rows=[...catalog.foods.entries].sort((a,b)=>a.name.localeCompare(b.name,'sv'))
 $('foodList').replaceChildren(...rows.map(x=>new Option(x.name,x.name)))
 f.entry.replaceChildren(new Option('Ny råvara',''),...rows.map(x=>new Option(x.name,x.id)))
 f.entry.onchange=()=>{
   const row=rows.find(x=>x.id===f.entry.value)
   f.food.value=row?.name || ''
   f.food.readOnly=!!row
   f.cooked.disabled=!!row
   f.cooked.checked=!!row?.cooked
   f.aliases.value=row?.aliases.join(', ') || ''
   f.unit.value=row?.unit || 'g'
   f.category.selectedIndex=row?.category ?? 4
   form.querySelector('output').textContent=''
 }
 f.entry.onchange()
 form.onsubmit=async e=>{
   e.preventDefault()
   const status=form.querySelector('output')
   try {
     catalog.foods=await api('catalog/foods',{revision:catalog.foods.revision,id:f.entry.value,
       name:f.food.value,cooked:f.cooked.checked,category:f.category.selectedIndex,
       unit:f.unit.value, aliases:f.aliases.value.split(',').map(x=>x.trim()).filter(Boolean)})
     renderFoods()
     status.textContent='Råvaran har sparats.'
   } catch(err){status.textContent=err.message}
 }
}
