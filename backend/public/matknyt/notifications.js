// Only native builds use OS notifications. Calendar export remains available on the web.
const mealAlerts = (() => {
  const cap = window.capacitorExports?.Capacitor
  if (!cap?.isNativePlatform()) return window.matknytWeb?.alerts || null
  const plugin = window.capacitorExports.registerPlugin('LocalNotifications')
  const prefix = 'matknyt.alerts.v1.'
  let queue = Promise.resolve(),
    current,
    closing = false
  const own = (id) => id >= 720000000 && id < 730000000
  async function reconcile(events) {
    const future = new Map()
    for (const e of events) {
      const preparation = e.time === '150000'
      const at = new Date(
        e.date + 'T' + e.time.slice(0, 2) + ':' + e.time.slice(2, 4) + ':00'
      )
      if (!(at.getTime() > Date.now())) continue
      const id =
        720000000 +
        Math.floor(Date.parse(e.date) / 86400000) * 2 +
        Number(preparation)
      future.set(id, {
        id,
        title: globalThis.matknytLocale?.en ? (preparation?'Matknyt · Meal prep':'Matknyt · Time to thaw') : preparation
          ? 'Matknyt · Förberedelser'
          : 'Matknyt · Dags att tina',
        body: e.bodies?.[globalThis.matknytLocale?.en?'en':'sv'] || globalThis.matknytLocale?.translate(e.text) || e.text,
        extra: { at: at.getTime() },
        foreground: true,
        isExactNotification: false,
        schedule: { at, allowWhileIdle: true },
      })
    }
    const { notifications } = await plugin.getPending()
    const obsolete = []
    for (const n of notifications) {
      const id = Number(n.id)
      if (!own(id)) continue
      const next = future.get(id)
      if (
        next &&
        n.body === next.body &&
        n.title === next.title &&
        n.extra?.at === next.extra.at
      )
        future.delete(id)
      else obsolete.push({ id })
    }
    if (obsolete.length) await plugin.cancel({ notifications: obsolete })
    if (future.size)
      await plugin.schedule({ notifications: [...future.values()] })
  }
  function bind(key, events) {
    const setting = prefix + key
    let busy = false,
      message = '',
      enabled = false
    try {
      enabled = localStorage.getItem(setting) === '1'
    } catch {}
    function paint() {
      const box = document.querySelector('[data-native-alerts]')
      if (!box) return
      const button = box.querySelector('button')
      button.disabled = busy
      button.textContent = enabled ? 'Stäng av notiser' : 'Aktivera notiser'
      box.querySelector('[role=status]').textContent = message
    }
    function refresh(toggle = false) {
      if (closing || current !== refresh || (toggle && busy)) return
      if (toggle) {
        busy = true
        paint()
      }
      queue = queue.then(async () => {
        if (closing || current !== refresh) return
        try {
          message = ''
          let wanted = toggle ? !enabled : enabled
          if (wanted) {
            let result = await plugin.checkPermissions()
            if (toggle && result.display !== 'granted')
              result = await plugin.requestPermissions()
            if (result.display !== 'granted') {
              message =
                'Tillåt notiser för Matknyt i telefonens inställningar och aktivera dem här igen.'
              wanted = false
            }
          }
          if (toggle || wanted !== enabled)
            localStorage.setItem(setting, wanted ? '1' : '0')
          enabled = wanted
          await reconcile(enabled ? events() : [])
          if (enabled)
            message = 'Notiser är aktiverade för den här profilen på telefonen.'
          else if (!message) message = 'Notiser är avstängda.'
        } catch {
          message =
            'Kunde inte uppdatera notiserna. Kontrollera telefonens inställningar och försök igen.'
        } finally {
          if (toggle) busy = false
          if (current === refresh) paint()
        }
      })
      return queue
    }
    current = refresh
    refresh()
    return {
      refresh: () => refresh(),
      toggle: () => refresh(true),
      panel: () =>
        '<div class="batch" data-native-alerts><h2>Notiser på telefonen</h2><p>Förbered på vald dag kl. 15.00 och tina i kyl kl. 18.00 kvällen före middagen. Ingen kalender behövs.</p><button class="cta" data-action="toggleAlerts" ' +
        (busy ? 'disabled' : '') +
        '>' +
        (enabled ? 'Stäng av notiser' : 'Aktivera notiser') +
        '</button><p class="sub" role="status">' +
        message +
        '</p></div>',
    }
  }
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) current?.()
  })
  async function clear() {
    closing = true
    await queue
    try {
      await reconcile([])
    } catch {}
  }
  return { bind, clear }
})()
