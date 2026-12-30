;(() => {
  if (
    window.capacitorExports?.Capacitor.isNativePlatform() ||
    !location.pathname.startsWith('/matknyt/') ||
    !('serviceWorker' in navigator)
  )
    return
  const standalone =
    window.matchMedia('(display-mode: standalone)').matches ||
    navigator.standalone === true
  const ios =
    /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  const supported =
    'PushManager' in window && 'Notification' in window && (!ios || standalone)
  const setting = 'matknyt.webpush.v1'
  let registration,
    publicKey,
    current,
    closing = false,
    queue = Promise.resolve(),
    offlineReady = false,
    failed = false
  const install =
    'Öppna i Safari, tryck på Dela och välj Lägg till på hemskärmen. Öppna sedan Matknyt från den nya ikonen.'
  // A new shell can take control while the current document finishes editing or cooking.
  const workers = navigator.serviceWorker
  let pending = false,
    reloading = false,
    lastCheck = 0
  function applyUpdate() {
    if (
      !pending ||
      reloading ||
      document.hidden ||
      document.querySelector('dialog[open],form,[data-awake]:checked')
    )
      return
    const screen = document.querySelector('main article[data-screen]')?.dataset
      .screen
    if (!['home', 'profile', 'welcome'].includes(screen)) return
    // Avoid a refresh loop if the network serves a different release during rollout.
    try {
      const key = 'matknyt.lastRefresh'
      if (sessionStorage.getItem(key) === appBuild) return
      sessionStorage.setItem(key, appBuild)
    } catch {}
    reloading = true
    location.reload()
  }
  function askVersion() {
    workers.controller?.postMessage('matknyt:version')
  }
  workers.addEventListener('message', (event) => {
    if (
      event.source !== workers.controller ||
      event.data?.type !== 'matknyt:version' ||
      typeof appBuild === 'undefined' ||
      appBuild.startsWith('__')
    )
      return
    pending = event.data.build !== appBuild
    if (!pending)
      try {
        sessionStorage.removeItem('matknyt.lastRefresh')
      } catch {}
    applyUpdate()
  })
  workers.addEventListener('controllerchange', askVersion)
  function checkUpdate() {
    if (document.hidden) return
    applyUpdate()
    if (!registration || !navigator.onLine || Date.now() - lastCheck < 30000)
      return
    lastCheck = Date.now()
    askVersion()
    registration.update().catch(() => {})
  }
  new MutationObserver(applyUpdate).observe(document.querySelector('main'), {
    childList: true,
    subtree: true,
  })
  window.addEventListener('pageshow', checkUpdate)
  window.addEventListener('online', checkUpdate)
  document.addEventListener('visibilitychange', checkUpdate)
  setInterval(checkUpdate, 15 * 60 * 1000)
  const ready = navigator.serviceWorker
    .register('./sw.js', { updateViaCache: 'none' })
    .then(() => navigator.serviceWorker.ready)
    .then((reg) => {
      registration = reg
      if(!navigator.connection?.saveData) setTimeout(()=>{
        if(navigator.onLine) reg.active?.postMessage('matknyt:previews')
      },12000)
      askVersion()
      offlineReady = true
      paintStatus()
      return reg
    })
    .catch(() => {
      failed = true
      paintStatus()
    })
  function paintStatus() {
    const status = document.querySelector('[data-offline-status]')
    if (status)
      status.textContent = failed
        ? 'Kunde inte spara appen. Kontrollera ledigt utrymme och ladda om.'
        : offlineReady
          ? 'Redo för offlineanvändning på den här enheten.'
          : 'Hämtar appen för offlineanvändning…'
  }
  function installInfo() {
    return (
      '<div class="batch"><h2>' +
      (standalone ? 'Matknyt på telefonen' : 'Installera Matknyt') +
      '</h2>' +
      (standalone
        ? ''
        : '<p>' +
          (ios
            ? install
            : 'Välj Installera app eller Lägg till på hemskärmen i webbläsarens meny.') +
          '</p>') +
      '<p class="sub" data-offline-status>' +
      (failed
        ? 'Kunde inte spara appen. Ladda om.'
        : offlineReady
          ? 'Redo för offlineanvändning på den här enheten.'
          : 'Hämtar appen för offlineanvändning…') +
      '</p></div>'
    )
  }
  async function getKey() {
    if (!publicKey) {
      const res = await fetch('/api/push/key', {
        cache: 'no-store',
        signal: AbortSignal.timeout(60000),
      })
      if (!res.ok) throw Error()
      const { publicKey: key } = await res.json()
      publicKey = Uint8Array.from(
        atob(key.replaceAll('-', '+').replaceAll('_', '/') + '='),
        (c) => c.charCodeAt(0)
      )
    }
  }
  function stored() {
    try {
      return JSON.parse(localStorage.getItem(setting))
    } catch {
      return null
    }
  }
  async function post(action, sub, secret, events) {
    const token = action === 'save' && sessionStorage.getItem('matknyt.session.v1')
    const res = await fetch('/api/push/' + action, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...(token?{Authorization:'Bearer '+token}:{}) },
      body: JSON.stringify({ subscription: sub.toJSON(), secret, events }),
      signal: AbortSignal.timeout(60000),
    })
    if (!res.ok) throw Error(String(res.status))
  }
  const reminderKey=new URL('thaw-details',location.origin+'/matknyt/')
  async function clearDetails(){
    try { await (await caches.open('matknyt-settings')).delete(reminderKey) } catch {}
  }
  async function remove() {
    await clearDetails()
    const data = stored()
    if (!data) return
    const reg =
      registration || (await navigator.serviceWorker.getRegistration())
    const sub = await reg?.pushManager?.getSubscription()
    if (sub) {
      const del = post('remove', sub, data.secret).catch(() => {})
      await sub.unsubscribe()
      await Promise.race([
        del,
        new Promise((resolve) => setTimeout(resolve, 1500)),
      ])
    }
    localStorage.removeItem(setting)
  }
  // Convert Stockholm wall times independently of the phone's travel time zone.
  function schedule(events) {
    const zone = new Intl.DateTimeFormat('sv-SE', {
      timeZone: 'Europe/Stockholm',
      hour: '2-digit',
      hourCycle: 'h23',
    })
    const details={}
    const dates=events.map((e) => {
        const noon = Date.parse(e.date + 'T12:00:00Z')
        const time=(
          noon +
          (Number(e.time.slice(0, 2)) - Number(zone.format(noon))) * 3600000
        )
        if(e.bodies && time>Date.now()-2*3600000)details[time]=e.bodies
        return time
      })
      .filter((t) => t > Date.now())
    return {dates:[...new Set(dates)],details}
  }
  function bind(key, events) {
    let message = '',
      busy = false,
      signature = '',
      enabled = stored()?.key === key
    function panel() {
      const help =
        ios && !standalone
          ? install
          : 'Webbläsaren saknar stöd för webbnotiser.'
      return (
        '<div class="batch" data-web-alerts><h2>Notiser på telefonen</h2>' +
        (supported
          ? '<p>Vald förberedelsedag kl. 15 för förberedelser och kl. 18 kvällen före en fryst middag. Svensk tid. Kräver internet.</p><p>Ingrediens och mängd sparas på enheten och kan visas på låsskärmen vid upptiningspåminnelser.</p><button class="cta" data-action="toggleAlerts" ' +
            (busy || !registration || (!publicKey && !enabled)
              ? 'disabled'
              : '') +
            '>' +
            (enabled ? 'Stäng av notiser' : 'Aktivera notiser') +
            '</button>' +
            (enabled
              ? '<button class="link" data-action="testWebPush" ' +
                (busy ? 'disabled' : '') +
                '>Skicka testnotis</button><button class="link" data-action="previewReminders" ' +
                (busy ? 'disabled' : '') +
                '>Testa förberedelse och upptining</button><p class="sub">Två testnotiser om cirka 1 och 3 minuter. Din veckomeny ändras inte.</p>'
              : '') +
            '<p class="sub" role="status">' +
            (message ||
              (!navigator.onLine
                ? 'Du är offline.'
                : !registration || !publicKey
                  ? 'Ansluter…'
                  : enabled
                    ? 'Notiser aktiverade.'
                    : 'Notiser avstängda.')) +
            '</p>'
          : '<p>' + help + '</p>') +
        '</div>'
      )
    }
    function paint() {
      if (current !== refresh) return
      const box = document.querySelector('[data-web-alerts]')
      if (box) box.outerHTML = panel()
    }
    function run(task) {
      queue = queue.then(async () => {
        if (current !== refresh || closing) return
        try {
          await task()
        } catch (err) {
          signature = ''
          message =
            err.message === '409'
              ? 'Ett test pågår redan. Vänta på båda notiserna.'
              : err.message === '429'
                ? 'Vänta en minut och försök igen.'
                : Notification.permission === 'denied'
                  ? 'Tillåt notiser i Inställningar på telefonen och försök igen.'
                  : 'Kunde inte uppdatera notiserna. Kontrollera anslutningen och försök igen.'
        } finally {
          busy = false
          paint()
        }
      })
      return queue
    }
    let lastDetails=''
    async function updateDetails(){
      const {dates,details}=schedule(events())
      const body=JSON.stringify(details)
      if(lastDetails!==body){
        try {
          const cache=await caches.open('matknyt-settings')
          await cache.put(reminderKey,new Response(body))
          lastDetails=body
        } catch {await clearDetails();lastDetails=''}
      }
      return dates
    }
    async function save(sub, data) {
      const dates = await updateDetails(),
        next = dates.join(',') + ':' + sub.endpoint
      if (signature === next) return
      await post('save', sub, data.secret, dates)
      signature = next
      enabled = true
      message = dates.length
        ? 'Notiser är aktiverade för helgplanen.'
        : 'Notiser aktiverade. Skapa en helgplan för att få påminnelser.'
    }
    function refresh() {
      if (!supported || closing || busy) return
      return run(async () => {
        if(!navigator.onLine){
          if(stored()?.key===key)await updateDetails()
          else await clearDetails()
          return
        }
        await Promise.all([ready, getKey()])
        if (!registration) throw Error()
        const data = stored()
        if (!data) {
          await clearDetails()
          lastDetails=''
          enabled = false
          message = ''
          return
        }
        if (data.key !== key) {
          lastDetails=''
          await remove()
          enabled = false
          return
        }
        const sub = await registration.pushManager.getSubscription()
        if (!sub || Notification.permission !== 'granted') {
          lastDetails=''
          await remove()
          enabled = false
          message = 'Aktivera notiser igen på den här enheten.'
          return
        }
        await save(sub, data)
      })
    }
    function toggle() {
      if (busy || !registration) return
      busy = true
      paint()
      if (enabled)
        return run(async () => {
          await remove()
          enabled = false
          signature = ''
          lastDetails=''
          message = 'Notiser avstängda.'
        })
      // Safari requires subscribe directly inside the tap, before any asynchronous work.
      const request = registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: publicKey,
      })
      request.catch(() => {})
      return run(async () => {
        const sub = await request
        const data = { key, secret: stored()?.secret || crypto.randomUUID() }
        localStorage.setItem(setting, JSON.stringify(data))
        await save(sub, data)
      })
    }
    function test(preview = false) {
      if (!enabled || busy) return
      busy = true
      paint()
      return run(async () => {
        const sub = await registration.pushManager.getSubscription()
        await post(preview ? 'preview' : 'test', sub, stored().secret)
        message = preview
          ? 'Testet är startat. Lås telefonen och håll den uppkopplad. Förberedelser om 1–2 minuter, upptining om 3–4 minuter.'
          : 'Testnotisen har skickats. Kontrollera notiscentret.'
      })
    }
    current = refresh
    refresh()
    return { panel, refresh, toggle, test }
  }
  async function clear() {
    closing = true
    await queue
    try {
      await remove()
    } catch {}
  }
  window.addEventListener('online', () => current?.())
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) current?.()
  })
  window.matknytWeb = { alerts: { bind, clear }, installInfo, standalone }
})()
