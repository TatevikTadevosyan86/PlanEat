// One account snapshot per revision. Local edits and their base revision are
// persisted atomically so closing a tab mid-request never drops a queued edit.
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
      if (dirty && !allergyConflict())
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
      _sync: { revision, dirty, baseAllergy },
    })
    localStorage.setItem(key, next)
    raw = next
  }
  function adopt(snapshot) {
    if (shared) baseAllergy = snapshot.state.allergy || []
    state = JSON.stringify(snapshot.state)
    revision = snapshot.revision
    dirty = false
    persist()
  }
  function conflict() {
    if (allergyConflict()) {
      showNotice()
      display(globalThis.matknytLocale?.en
        ? 'Allergy settings differ. Download the family version before planning. Unsynced edits will be lost.'
        : 'Allergivalen skiljer sig. Hämta familjens version innan du planerar. Osynkade ändringar försvinner.', true)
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
        if (shared) baseAllergy = JSON.parse(sending).allergy || []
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
