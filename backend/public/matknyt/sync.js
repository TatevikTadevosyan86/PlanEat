// One account snapshot per revision. Local edits and their base revision are
// persisted atomically so closing a tab mid-request never drops a queued edit.
function familyLists(snapshot) {
  return { stock: snapshot.stock || [], extras: snapshot.extras || [] }
}

// Only replay differences from the last confirmed lists. Generated groceries
// are recalculated by the app from the cloud menu and the resulting pantry.
function mergeFamilyLists(base, device, cloud) {
  const result = { ...cloud }
  const purchases = []
  const pairs = []
  const same = (a,b) => JSON.stringify(a) === JSON.stringify(b)
  let applied = 0, skipped = 0
  for (const field of ['stock', 'extras']) {
    // Older pantry records acquire random IDs on opening the app. Avoid
    // interpreting an automatic migration as a second purchase.
    if (field === 'stock' && base.stock.some(row => !row.id)) {
      if (!same(base.stock,device.stock)) skipped++
      continue
    }
    const key = row => row.id || (field === 'extras' && row.name.trim().toLowerCase())
    const group = rows => {
      const groups = new Map()
      for (const row of rows || []) {
        const k = key(row)
        if (!groups.has(k)) groups.set(k, [])
        groups.get(k).push(row)
      }
      return groups
    }
    const before = group(base[field]), local = group(device[field]), latest = group(cloud[field])
    // Both devices assign a fresh lot ID when checking the same grocery.
    // Pair only newly added shopping purchases, never existing or manual lots.
    const concurrent = field === 'stock' ? (cloud.stock || []).filter(row =>
      row.purchaseWeek && !row.splitFrom && !before.has(row.id) && !local.has(row.id)) : []
    // A transfer is one edit. Never replay a new child if the source changed
    // on another device, even when both devices moved exactly half.
    const blockedSplits=new Set()
    if(field==='stock')for(const [id,[row]] of local){
      if(before.has(id)||!row.splitFrom)continue
      let parent=row.splitFrom
      const chain=new Set([id])
      while(!before.has(parent)&&local.get(parent)?.[0]?.splitFrom&&!chain.has(parent)){
        chain.add(parent)
        parent=local.get(parent)[0].splitFrom
      }
      if(!local.has(parent)||!same(before.get(parent),latest.get(parent))||
        (!before.has(parent)&&local.get(parent)[0].purchaseWeek&&
          concurrent.some(x=>x.name===row.name&&x.purchaseWeek===row.purchaseWeek))){
        blockedSplits.add(parent)
        for(const child of chain)blockedSplits.add(child)
      }
    }
    for (const k of new Set([...before.keys(), ...local.keys()])) {
      const old = before.get(k), edit = local.get(k), current = latest.get(k)
      if(blockedSplits.has(k)){skipped++;continue}
      if (same(old,edit) || same(edit,current)) continue
      // Prepared packages move with menu edits and cooked history. Replaying
      // only their inventory delta could give two dinners the same package.
      if (field==='stock' && (old?.[0]?.prepLot || edit?.[0]?.prepLot)) {
        skipped++
        continue
      }
      if (!k || !same(old,current) || old?.length > 1 || edit?.length > 1) {
        skipped++
        continue
      }
      const purchase = edit?.[0]
      if (!old && purchase?.purchaseWeek && !purchase.splitFrom) {
        const index = concurrent.findIndex(row =>
          row.purchaseWeek === purchase.purchaseWeek && row.name === purchase.name)
        if (index >= 0) {
          const [family] = concurrent.splice(index,1)
          pairs.push({family, mine: purchase})
          purchases.push(purchase.name)
          skipped++
          continue
        }
      }
      if (edit) latest.set(k,edit)
      else latest.delete(k)
      applied++
    }
    if (latest.size || cloud[field]) result[field] = [...latest.values()].flat()
  }
  return { result, applied, skipped, purchases, pairs }
}

function reviewPurchases(pairs, result, skipped, commit) {
  const lang = globalThis.matknytLocale
  const t = (sv,en) => lang.en ? en : sv
  const unit = u => lang.en && u === 'st' ? 'pcs' : u
  const amount = (q,u) => {
    if (q>=1000 && Number.isInteger(q) && (u==='g'||u==='ml')) {
      q/=1000
      u=u==='g'?'kg':'l'
    }
    return Number(q).toLocaleString(lang.locale,{maximumFractionDigits:3})+' '+unit(u)
  }
  const box = document.createElement('dialog')
  box.className = 'purchaseReview'
  box.translate = false
  box.setAttribute('aria-labelledby','purchaseHeading')
  function add(parent,tag,text) {
    const node = document.createElement(tag)
    if (text !== undefined) node.textContent = text
    parent.append(node)
    return node
  }
  const form = add(box,'form')
  add(form,'h2',t('Har ni köpt samma vara?','Did you buy the same item?')).id='purchaseHeading'
  const reads = pairs.map(({family,mine},i)=>{
    const group = add(form,'fieldset')
    add(group,'legend',lang.en ? lang.translate(mine.name) : mine.name)
    for (const [label,row] of [[t('Du','You'),mine],[t('Familjen','Family'),family]]) {
      add(group,'p',label+' · '+amount(row.q,row.unit)+(row.expiry ? ' · '+row.expiry : ''))
    }
    const u = baseUnit(family.unit)
    const total = u === baseUnit(mine.unit)
      ? amount(family.q*factors[family.unit]+mine.q*factors[mine.unit],u)
      : amount(family.q,family.unit)+' + '+amount(mine.q,mine.unit)
    function option(value,label) {
      const line = add(group,'label')
      const input = add(line,'input')
      input.type='radio'
      input.name='choice'+i
      input.value=value
      input.checked=value==='same'
      line.append(label)
      return input
    }
    option('same',t('Samma köp','Same purchase')+' · '+amount(family.q,family.unit))
    const both = option('both',t('Två separata köp','Two purchases')+' · '+total)
    const custom = option('custom',t('Annan mängd','Different total'))
    const edit = add(group,'div')
    const label = add(edit,'label',t('Totalt','Total'))
    const qty = add(label,'input')
    qty.inputMode='decimal'
    qty.required=true
    qty.name='total'+i
    const measure = add(edit,'select')
    measure.setAttribute('aria-label',t('Enhet','Unit'))
    const units = base => base==='g' ? ['g','kg'] : base==='ml' ? ['ml','dl','l'] : [base]
    for (const v of new Set([...units(u),...units(baseUnit(mine.unit))]))
      measure.add(new Option(unit(v),v))
    measure.value=family.unit
    const dates = [...new Set([family.expiry,mine.expiry].filter(Boolean))].sort()
    const dateLabel = add(group,'label',t('Behåll datum','Keep date'))
    const date = add(dateLabel,'select')
    for (const d of dates) date.add(new Option(d,d))
    function update() {
      edit.hidden=qty.disabled=!custom.checked
      dateLabel.hidden=both.checked || dates.length<2
      const raw=qty.value.trim().replace(',','.')
      const valid=/^\d+(\.\d{1,3})?$/.test(raw) && +raw>0 && +raw<=1000000 &&
        (!['st','portion'].includes(measure.value) || Number.isInteger(+raw))
      qty.setCustomValidity(valid ? '' : t('Ange en giltig mängd. Använd heltal för styck.','Enter a valid quantity. Use whole numbers for pieces.'))
    }
    group.onchange=group.oninput=update
    update()
    return stock=>{
      if (both.checked) return stock.push(mine)
      const index=stock.findIndex(x=>x.id===family.id)
      const row={...family,expiry:date.value || ''}
      if (custom.checked) {
        row.q=Number(qty.value.trim().replace(',','.'))
        row.unit=measure.value
      }
      stock[index]=row
    }
  })
  add(form,'p',t('Familjens allergier och meny behålls. Övriga offlineändringar utanför inköp och skafferi försvinner.',
    'Family allergies and menu stay unchanged. Offline edits outside shopping and pantry will be lost.'))
  if (skipped) add(form,'p',t('Andra konflikter som hoppas över','Other conflicts skipped')+' · '+skipped)
  add(form,'button',t('Bekräfta och synka','Confirm and sync')).className='cta'
  const cancel=add(form,'button',t('Avbryt','Cancel'))
  cancel.type='button'
  cancel.className='link'
  cancel.onclick=()=>box.close()
  form.onsubmit=e=>{
    e.preventDefault()
    if (!box.open) return
    const stock=result.stock.slice()
    for(const read of reads) read(stock)
    box.close()
    commit({...result,stock})
  }
  box.onclose=()=>box.remove()
  document.body.append(box)
  box.showModal()
}

async function createSync(user, request) {
  const key = user.storageKey
  let raw, local
  try {
    raw = localStorage.getItem(key)
    local = raw ? JSON.parse(raw) : null
  } catch {
    main.innerHTML =
      '<p role="alert">Det gick inte att läsa profilen. Kontrollera lagringen på enheten.</p><button>Logga ut</button>'
    main.querySelector('button').onclick = accounts.logout
    return null
  }
  const meta = local?._sync
  if (local) delete local._sync
  let revision = meta?.revision || 0,
    dirty = meta?.dirty ?? !!local
  let state = local ? JSON.stringify(local) : null
  let busy = false,
    remote = null,
    stale = false,
    connected = false
  const bar = document.createElement('div')
  bar.className = 'syncBar'
  bar.hidden = true
  main.before(bar)
  const shared = !!user.family.active
  let baseLists = shared && local ? (dirty ? meta?.baseLists : familyLists(local)) : undefined
  // Keep the original allergy selection across offline edits and restarts.
  let baseAllergy = shared ? meta?.baseAllergy ?? (dirty ? undefined : local?.allergy) : undefined
  function allergyConflict() {
    if (!shared || !remote) return false
    const key = list => JSON.stringify([...new Set(list || [])].sort())
    const cloud = key(remote.state.allergy)
    return cloud !== key(JSON.parse(state).allergy) ||
      (baseAllergy !== undefined && cloud !== key(baseAllergy))
  }
  const notice = document.createElement('div')
  notice.className = 'familyOffline'
  notice.hidden = true
  notice.setAttribute('translate','no')
  notice.setAttribute('role','status')
  notice.setAttribute('aria-atomic','true')
  if (shared) bar.before(notice)
  let connection = 0, checkedConnection = 0
  function showNotice() {
    if (!shared) return
    const en = globalThis.matknytLocale?.en
    const offline = !navigator.onLine
    const title = offline
      ? (en ? 'You’re offline' : 'Du är offline')
      : (en ? 'Family updates pending' : 'Väntar på familjens uppdateringar')
    const text = en
      ? 'Your family’s allergy settings and weekly menu may have changed.'
      : 'Familjens allergival och veckomeny kan ha ändrats.'
    const heading = document.createElement('strong')
    heading.textContent = title
    notice.replaceChildren(heading, text + (offline
      ? (en ? ' Reconnect to check for updates.' : ' Anslut till internet för att hämta ändringar.')
      : ''))
    notice.hidden = false
  }
  function offlineFamily() {
    connection++
    showNotice()
    if (!remote && !stale) bar.hidden = true
  }
  if (shared) {
    window.addEventListener('offline', offlineFamily)
    if (!navigator.onLine) offlineFamily()
  }
  const synced = 'Synkad'
  let status = ''
  let view, pending, retry
  // Don't rebuild an active editor, cooking session or a partially typed list item.
  function applyPending(updateRecipe = false) {
    clearTimeout(retry)
    if (!pending || !checkTab()) return
    const snapshot = pending
    if (dirty) {
      pending = null
      remote = snapshot
      conflict()
      return
    }
    const redraw = view?.(snapshot.state, updateRecipe)
    if (!redraw) {
      display('Uppdaterar när du är klar…')
      retry = setTimeout(applyPending, 750)
      return
    }
    adopt(snapshot)
    pending = null
    redraw()
    display(synced)
  }
  function display(text, warning = false) {
    if (shared && text === synced && navigator.onLine &&
        checkedConnection === connection && !dirty && !pending && !remote && !stale)
      notice.hidden = true
    status = text
    bar.hidden = !warning
    bar.replaceChildren()
    const info = document.createElement('span')
    info.textContent = text
    bar.append(info)
    function button(label, fn) {
      const b = document.createElement('button')
      b.type = 'button'
      b.textContent = label
      b.onclick = fn
      bar.append(b)
    }
    if (stale) button('Ladda om', () => location.reload())
    else if (remote) {
      button('Hämta från molnet', () => {
        if (
          !confirm(
            'Ersätt allt på den här enheten med kontots sparade version? Osparade ändringar försvinner.'
          )
        )
          return
        if (!checkTab()) return
        adopt(remote)
        location.reload()
      })
      if (dirty && shared && baseLists) {
        const { result, applied, skipped, pairs } = mergeFamilyLists(baseLists, JSON.parse(state), remote.state)
        const en = globalThis.matknytLocale?.en
        const captured=raw, snapshot=remote
        function commit(merged) {
          if (!navigator.onLine) return alert(en ? 'Reconnect to sync your edits.' : 'Anslut till internet för att synka ändringarna.')
          if (!checkTab() || captured!==raw || snapshot!==remote) return
          baseLists = familyLists(remote.state)
          baseAllergy = remote.state.allergy || []
          revision = remote.revision
          state = JSON.stringify(merged)
          persist()
          location.reload()
        }
        if (pairs.length) {
          info.textContent += en ? ' Review possible duplicate purchases.' : ' Granska möjliga dubbelköp.'
          button(en ? 'Review purchases' : 'Granska inköp', ()=>
            reviewPurchases(pairs,result,skipped-pairs.length,commit))
        } else if (applied) button(en ? 'Keep shopping & pantry edits' : 'Behåll inköp och skafferi', () => {
          if (!navigator.onLine) return alert(en ? 'Reconnect to sync your edits.' : 'Anslut till internet för att synka ändringarna.')
          if (!checkTab()) return
          const message = en
            ? `Keep ${applied} shopping and pantry ${applied === 1 ? "change" : "changes"}? The family’s allergies and menu will stay. Conflicting items skipped: ${skipped}. Other offline edits will be lost.`
            : `Behåll ${applied} ${applied === 1 ? "ändring" : "ändringar"} i inköpslistan och skafferiet? Familjens allergier och meny behålls. Överhoppade konflikter: ${skipped}. Övriga offlineändringar försvinner.`
          if (confirm(message)) commit(result)
        })
      }
      if (dirty && !shared)
        button('Behåll denna enhet', () => {
          if (!remote || allergyConflict() || !checkTab()) return
          if (
            !confirm(
              'Ersätt hela molnversionen med denna enhets data? Ändringar från andra enheter kan försvinna.'
            )
          )
            return
          revision = remote.revision
          remote = null
          persist()
          run()
        })
    } else if (warning) button('Försök igen', () => run())
    paint()
  }
  function paint() {
    const node = main.querySelector('[data-sync-status]')
    if (node) node.textContent = status
  }
  function checkTab() {
    if (localStorage.getItem(key) === raw && !stale) return true
    stale = true
    display(
      'Kontot har ändrats i en annan flik. Ladda om innan du fortsätter.',
      true
    )
    return false
  }
  function persist() {
    if (!checkTab()) return
    const next = JSON.stringify({
      ...JSON.parse(state),
      _sync: { revision, dirty, baseAllergy, baseLists: dirty ? baseLists : undefined },
    })
    localStorage.setItem(key, next)
    raw = next
  }
  function adopt(snapshot) {
    if (shared) baseLists = familyLists(snapshot.state)
    if (shared) baseAllergy = snapshot.state.allergy || []
    state = JSON.stringify(snapshot.state)
    revision = snapshot.revision
    dirty = false
    persist()
  }
  function conflict() {
    if (shared) {
      showNotice()
      const changed = allergyConflict()
      display(globalThis.matknytLocale?.en
        ? (changed ? 'Allergy settings differ. ' : '') + 'The family version takes priority. Downloading alone discards offline edits.'
        : (changed ? 'Allergivalen skiljer sig. ' : '') + 'Familjens version gäller. Om du bara hämtar försvinner dina offlineändringar.', true)
      return
    }
    display(
      'Båda enheterna har ändringar. Välj vilken version du vill behålla.',
      true
    )
  }
  async function run(initial = false) {
    if (shared && !navigator.onLine) return
    if (busy || remote || !checkTab()) return
    if (pending) {
      applyPending()
      // A newer family change may affect the recipe even when the first one didn't.
      if (!shared || !pending || dirty || remote) return
    }
    const started = connection
    busy = true
    display('Synkar…')
    try {
      if (!connected || !dirty) {
        const result = await request('GET', undefined, '?since=' + revision)
        if (!checkTab()) return
        if (result !== null && !Number.isSafeInteger(result?.revision))
          throw Error()
        connected = true
        checkedConnection = started
        if (result && result.revision !== revision) {
          if (!result.state) throw Error()
          if (JSON.stringify(result.state) === state || (initial && !dirty)) {
            adopt(result)
          } else if (!dirty) {
            pending = result
            applyPending()
            return
          } else {
            remote = result
            conflict()
            return
          }
        }
      }
      while (dirty) {
        const sending = state
        let result
        try {
          result = await request('PUT', {
            revision,
            state: JSON.parse(sending),
            ...(shared && { baseAllergy }),
          })
        } catch (error) {
          if (error.status !== 409) throw error
          result = await request('GET')
          if (!result?.state) throw Error()
          if (JSON.stringify(result.state) !== sending) {
            remote = result
            conflict()
            return
          }
        }
        if (!checkTab()) return
        if (result?.revision !== revision + 1) throw Error()
        revision = result.revision
        if (shared) {
          const confirmed = JSON.parse(sending)
          baseAllergy = confirmed.allergy || []
          baseLists = familyLists(confirmed)
        }
        checkedConnection = started
        dirty = state !== sending
        persist()
      }
      display(synced)
    } catch (error) {
      if(error.status===401){
        stale=true
        await accounts.logout()
        return
      }
      if (
        user.family.active &&
        (error.status === 403 || error.status === 404)
      ) {
        stale = true
        user.family.denied()
        return
      }
      if (shared && !stale) showNotice()
      if (!stale && (!shared || navigator.onLine))
        display(
          {
            400: 'Kunde inte synka. Kontrollera innehållet och undvik tecknen < och >.',
            401: 'Sessionen har gått ut. Logga ut och logga in igen.',
            413: 'För mycket data för synkning. Ändringarna finns på enheten.',
            404: 'Synkning är inte tillgänglig på servern ännu.',
          }[error.status] ||
            'Ingen synkning just nu. Försöker igen automatiskt.',
          true
        )
    } finally {
      busy = false
      if (shared && started !== connection && navigator.onLine && !stale) void run()
    }
  }
  if (!navigator.onLine && local && !shared)
    display('Offline · Ändringar sparas på enheten tills du är online.', true)
  // A returning user already passed /me. Reconcile cached personal data
  // through the normal conflict-aware path without blocking the first screen.
  else if (local && meta?.revision && !user.family.active) void run()
  else await run(true)
  if (stale) return null
  window.addEventListener('online', () => {
    if (shared && !notice.hidden) showNotice()
    run()
  })
  if (shared && navigator.onLine && checkedConnection !== connection) void run()
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
      if (shared && !navigator.onLine) showNotice()
      run()
    }
  })
  setInterval(() => {
    if (!document.hidden) run()
  }, 30000)
  return {
    paint,
    pendingChanges: () => dirty || !!remote,
    updateRecipe: () => applyPending(true),
    setView(getView) {
      view = getView
    },
    refresh: () => run(),
    save(json) {
      if (json === state && !dirty) return
      state = json
      dirty = true
      persist()
      if (remote) conflict()
      else run()
    },
  }
}
