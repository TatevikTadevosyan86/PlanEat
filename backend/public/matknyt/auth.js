const accounts = (() => {
  const key = 'matknyt.session.v1'
  const native = window.capacitorExports?.Capacitor.isNativePlatform()
  const dialog = document.createElement('dialog')
  dialog.setAttribute('aria-labelledby', 'accountTitle')
  document.body.append(dialog)
  dialog.onclose = () => dialog.replaceChildren()
  function api(action, data, token) {
    return request('/api/auth/' + action, data ? 'POST' : 'GET', data, token)
  }
  async function request(path, method, data, token) {
    const headers = {}
    if (data) headers['Content-Type'] = 'application/json'
    if (token) headers.Authorization = 'Bearer ' + token
    let status, result
    if (native) {
      const res = await capacitorExports.CapacitorHttp.request({
        url: 'https://planeat-1.onrender.com' + path,
        method,
        headers,
        ...(data ? { data } : {}),
        connectTimeout: 12000,
        readTimeout: 45000,
        disableRedirects: true,
      })
      status = res.status
      result = res.data
    } else {
      const res = await fetch(path, {
        method,
        headers,
        body: data ? JSON.stringify(data) : undefined,
        signal: AbortSignal.timeout(45000),
        cache: 'no-store',
        redirect: 'error',
      })
      status = res.status
      if (res.ok && status !== 204) result = await res.json()
    }
    if (status < 200 || status >= 300)
      throw Object.assign(new Error(), { status })
    if (path.startsWith('/api/sync')) return status === 204 ? null : result
    if (
      !result?.user?.id ||
      typeof result.user.name !== 'string' ||
      typeof result.user.email !== 'string' ||
      (path === '/api/auth/login' && !result.token)
    )
      throw Error()
    return result
  }
  const deviceKey = 'matknyt.device.v1'
  function forgetSession() {
    sessionStorage.removeItem(key)
    sessionStorage.removeItem(deviceKey)
    localStorage.removeItem(deviceKey)
  }
  async function logout() {
    forgetSession()
    if (mealAlerts) await mealAlerts.clear()
    location.reload()
  }
  async function start(mount) {
    let token, cached
    try {
      token = sessionStorage.getItem(key)
      if (window.matknytWeb) {
        cached = JSON.parse(
          sessionStorage.getItem(deviceKey) ||
            localStorage.getItem(deviceKey) ||
            'null'
        )
        if (
          cached &&
          cached.until > Date.now() &&
          (!token || cached.token === token)
        ) {
          token = cached.token
          sessionStorage.setItem(key, token)
        } else cached = null
      }
    } catch {}
    if (!token) return mount()
    main.innerHTML = '<p role="status">Hämtar din profil…</p>'
    let user
    try {
      if (cached && !navigator.onLine) user = cached.user
      else user = (await api('me', null, token)).user
    } catch (error) {
      if ([401, 403, 404].includes(error.status)) {
        forgetSession()
        if (window.matknytWeb) await mealAlerts.clear()
        mount()
        open(false, 'Din session har gått ut. Logga in igen.')
      } else if (cached && !error.status) user = cached.user
      else {
        main.innerHTML =
          '<div class="stockform"><p>Det går inte att nå ditt konto just nu.</p><button class="cta">Försök igen</button><button>Logga ut och fortsätt som gäst</button></div>'
        main.querySelector('button').onclick = () => start(mount)
        main.querySelector('button:last-child').onclick = logout
      }
      return
    }
    user.family = familyAccess(user, (suffix, method, data) =>
      request('/api/sync/family' + suffix, method, data, token)
    )
    const scope = user.family.active
    user.storageKey =
      'matknyt.local.v1.' + user.id + (scope ? '.family.' + scope : '')
    const sync = await createSync(user, (method, data, query = '') =>
      request(
        '/api/sync' + (scope ? '/family/' + scope : '') + query,
        method,
        data,
        token
      )
    )
    if (sync) mount(user, sync)
  }
  function open(register = false, message = '') {
    const guestKey = 'matknyt.local.v1',
      pending = 'matknyt.pendingSignup'
    const guest = localStorage.getItem(guestKey)
    const title = register ? 'Skapa gratis konto' : 'Logga in'
    dialog.innerHTML =
      '<div class="row"><h1 id="accountTitle">' +
      title +
      '</h1><button class="link" data-close>Stäng</button></div>'
    dialog.querySelector('[data-close]').onclick = () => dialog.close()
    if (location.protocol === 'file:') {
      dialog.insertAdjacentHTML(
        'beforeend',
        '<p>Öppna webbversionen för att logga in. Dina lokala gästdata ligger kvar här.</p><a href="http://127.0.0.1:5052/">Öppna Matknyt</a>'
      )
      dialog.showModal()
      return
    }
    dialog.insertAdjacentHTML(
      'beforeend',
      '<form class="stockform">' +
        (register
          ? '<label>Namn<input name="name" autocomplete="name" required maxlength="80" /></label>'
          : '') +
        '<label>E-post<input type="email" name="email" maxlength="254" autocomplete="username" autocapitalize="none" required /></label>' +
        '<label>Lösenord<input type="password" name="password" autocomplete="' +
        (register ? 'new-password' : 'current-password') +
        '" required ' +
        (register ? 'minlength="15" placeholder="Minst 15 tecken"' : '') +
        ' /></label>' +
        (window.matknytWeb
          ? '<label><input type="checkbox" name="remember">Kom ihåg mig offline i upp till 7 dagar. Endast på min egen enhet.</label>'
          : '') +
        '<p class="sub">' +
        (guest
          ? register
            ? 'Dina matval och allt du har sparat som gäst på den här enheten följer med till ditt nya konto. Inget betalkort behövs.'
            : 'Befintliga konton behåller sina egna menyer. Skapa ett gratis konto för att spara dina gästval.'
          : 'Dina menyer och matval synkas mellan dina enheter.') +
        '</p><p role="alert"></p><button class="cta" type="submit">' +
        title +
        '</button><button type="button" class="link" data-switch>' +
        (register ? 'Jag har redan ett konto' : 'Skapa konto') +
        '</button></form>'
    )
    const form = dialog.querySelector('form'),
      alert = form.querySelector('[role=alert]')
    alert.textContent = message
    form.querySelector('[data-switch]').onclick = () => {
      const email = form.elements.email.value
      open(!register)
      dialog.querySelector('[name=email]').value = email
    }
    form.onsubmit = async (e) => {
      e.preventDefault()
      const { name, email, password } = Object.fromEntries(new FormData(form))
      if (register && ([...password].length < 15 || !password.trim() || new TextEncoder().encode(password).length > 72)) {
        alert.textContent = 'Välj minst 15 tecken och högst 72 byte. Å, ä, ö och emoji tar mer plats.'
        return
      }
      if (register && !name.trim()) {
        alert.textContent = 'Ange ditt namn.'
        return
      }
      if (form.querySelector('button').disabled) return
      form.querySelectorAll('button').forEach((b) => (b.disabled = true))
      alert.textContent = register ? 'Skapar konto…' : 'Loggar in…'
      let created = false
      try {
        if (register) {
          const signup = await api('register', {
            name: name.trim(),
            email,
            password,
          })
          created = true
          if (guest) localStorage.setItem(pending, signup.user.id)
          if (!dialog.open || !form.isConnected) return
        }
        const result = await api('login', { email, password })
        if (!dialog.open || !form.isConnected) return
        if (mealAlerts) await mealAlerts.clear()
        forgetSession()
        if (window.matknytWeb) {
          const cached = JSON.stringify({
            user: result.user,
            token: result.token,
            until: Date.now() + 7 * 86400000 - 60000,
          })
          sessionStorage.setItem(deviceKey, cached)
          if (form.elements.remember.checked)
            localStorage.setItem(deviceKey, cached)
        }
        // Stage only a newly registered account. Normal sync retries from revision zero.
        if (
          guest &&
          localStorage.getItem(pending) === result.user.id &&
          guest === localStorage.getItem(guestKey)
        ) {
          const target = guestKey + '.' + result.user.id
          if (!localStorage.getItem(target)) {
            const state = JSON.parse(guest)
            const date = Object.keys(state.weeks || {})
              .sort()
              .at(-1)
            if (date)
              sessionStorage.setItem('matknyt.transfer.' + result.user.id, date)
            localStorage.setItem(
              target,
              JSON.stringify({ ...state, _sync: { dirty: true, revision: 0 } })
            )
            localStorage.removeItem(guestKey)
          }
          localStorage.removeItem(pending)
        }
        sessionStorage.setItem(key, result.token)
        location.reload()
      } catch (err) {
        if (!form.isConnected || !dialog.open) return
        if (created) {
          open(false, 'Kontot skapades. Logga in för att fortsätta.')
          return
        }
        alert.textContent =
          {
            400: 'Kontrollera dina uppgifter.',
            401: 'Fel e-post eller lösenord.',
            409: 'E-postadressen används redan. Logga in i stället.',
            429: 'För många försök. Försök igen om 15 minuter.',
          }[err.status] ||
          'Kunde inte logga in. Kontrollera anslutningen och försök igen.'
        form.querySelectorAll('button').forEach((b) => (b.disabled = false))
      }
    }
    if (!dialog.open) dialog.showModal()
    form.querySelector('input').focus()
  }
  return { start, open, logout }
})()
