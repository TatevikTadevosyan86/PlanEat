// One account snapshot per revision. Local edits and their base revision are
// persisted atomically so closing a tab mid-request never drops a queued edit.
async function createSync(user, request) {
  const key = 'matknyt.local.v1.' + user.id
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
  main.before(bar)
  const synced = 'Synkad'
  let status = ''
  function display(text, warning = false) {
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
      if (dirty)
        button('Behåll denna enhet', () => {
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
      _sync: { revision, dirty },
    })
    localStorage.setItem(key, next)
    raw = next
  }
  function adopt(snapshot) {
    state = JSON.stringify(snapshot.state)
    revision = snapshot.revision
    dirty = false
    persist()
  }
  function conflict() {
    display(
      dirty
        ? 'Båda enheterna har ändringar. Välj vilken version du vill behålla.'
        : 'En annan enhet har sparat ändringar.',
      true
    )
  }
  async function run(initial = false) {
    if (busy || remote || !checkTab()) return
    busy = true
    display('Synkar…')
    try {
      if (!connected || !dirty) {
        const result = await request('GET', undefined, '?since=' + revision)
        if (!checkTab()) return
        if (result !== null && !Number.isSafeInteger(result?.revision))
          throw Error()
        connected = true
        if (result && result.revision !== revision) {
          if (!result.state) throw Error()
          if (JSON.stringify(result.state) === state || (initial && !dirty)) {
            adopt(result)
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
        dirty = state !== sending
        persist()
      }
      display(synced)
    } catch (error) {
      if (!stale)
        display(
          {
            401: 'Sessionen har gått ut. Logga ut och logga in igen.',
            413: 'För mycket data för synkning. Ändringarna finns på enheten.',
            404: 'Synkning är inte tillgänglig på servern ännu.',
          }[error.status] ||
            'Ingen synkning just nu. Försöker igen automatiskt.',
          true
        )
    } finally {
      busy = false
    }
  }
  await run(true)
  window.addEventListener('online', () => run())
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) run()
  })
  setInterval(() => {
    if (!document.hidden) run()
  }, 30000)
  return {
    paint,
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
