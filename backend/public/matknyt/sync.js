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
      row.purchaseWeek && !before.has(row.id) && !local.has(row.id)) : []
    for (const k of new Set([...before.keys(), ...local.keys()])) {
      const old = before.get(k), edit = local.get(k), current = latest.get(k)
      if (same(old,edit) || same(edit,current)) continue
      if (!k || !same(old,current) || old?.length > 1 || edit?.length > 1) {
        skipped++
        continue
      }
      const purchase = edit?.[0]
      if (!old && purchase?.purchaseWeek) {
        const index = concurrent.findIndex(row =>
          row.purchaseWeek === purchase.purchaseWeek && row.name === purchase.name)
        if (index >= 0) {
          concurrent.splice(index,1)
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
  return { result, applied, skipped, purchases }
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
  function applyPending() {
    clearTimeout(retry)
    if (!pending || !checkTab()) return
    const snapshot = pending
    if (dirty) {
      pending = null
      remote = snapshot
      conflict()
      return
    }
    const redraw = view?.()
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
        const { result, applied, skipped, purchases } = mergeFamilyLists(baseLists, JSON.parse(state), remote.state)
        const en = globalThis.matknytLocale?.en
        if (purchases.length) {
          const names = purchases.join(', ')
          info.textContent += en
            ? ` Both checked off ${names}. The family quantity will be kept. If you bought extra, add it separately.`
            : ` Båda har bockat av ${names}. Familjens mängd behålls. Lägg till eventuella extra inköp separat.`
        }
        if (applied) button(en ? 'Keep shopping & pantry edits' : 'Behåll inköp och skafferi', () => {
          if (!navigator.onLine) return alert(en ? 'Reconnect to sync your edits.' : 'Anslut till internet för att synka ändringarna.')
          if (!checkTab()) return
          const message = en
            ? `Keep ${applied} shopping and pantry ${applied === 1 ? "change" : "changes"}? The family’s allergies and menu will stay. Conflicting items skipped: ${skipped}. Other offline edits will be lost.`
            : `Behåll ${applied} ${applied === 1 ? "ändring" : "ändringar"} i inköpslistan och skafferiet? Familjens allergier och meny behålls. Överhoppade konflikter: ${skipped}. Övriga offlineändringar försvinner.`
          if (!confirm(message) || !checkTab()) return
          // Queue against exactly the version we compared. Another owner
          // update will conflict again, even if the app closes during reload.
          baseLists = familyLists(remote.state)
          baseAllergy = remote.state.allergy || []
          revision = remote.revision
          state = JSON.stringify(result)
          persist()
          location.reload()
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
    if (pending) return applyPending()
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
