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
    const headers = {'Accept-Language':globalThis.matknytLocale?.language || 'sv'}
    if (data) headers['Content-Type'] = 'application/json'
    if (token) headers.Authorization = 'Bearer ' + token
    let status, result, removed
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
      removed = res.headers?.['x-matknyt-account']==='removed'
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
      removed = res.headers.get('X-Matknyt-Account')==='removed'
      if (res.ok && status !== 204) result = await res.json()
    }
    if(status===401 && removed && token && token===sessionStorage.getItem(key)){
      const id=sessionStorage.getItem('matknyt.activeId')
      if(id)globalThis.privacyTools?.clean(id,true)
      forgetSession()
      if(mealAlerts)await mealAlerts.clear()
      location.reload()
    }
    if (status < 200 || status >= 300)
      throw Object.assign(new Error(), { status })
    if (
      /^\/api\/auth\/(reset-password|forgot-password|resend-verification|verify-email)$/.test(
        path
      )
    )
      return result
    if (['/api/auth/delete-account','/api/auth/export','/api/auth/logout-all'].includes(path)) return result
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
    sessionStorage.removeItem('matknyt.activeId')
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
    if(sessionStorage.getItem('matknyt.deleted')){
      sessionStorage.removeItem('matknyt.deleted')
      alert(document.documentElement.lang==='en'?'Your account has been deleted.':'Ditt konto har raderats.')
    }
    if (accountLink()) {
      dialog.addEventListener('close', () => start(mount), { once: true })
      return
    }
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
      if (!user) return
    }
    sessionStorage.setItem('matknyt.activeId',user.id)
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
  function accountLink() {
    const match = /^#(reset|verify)=([a-f0-9]{64})$/.exec(location.hash)
    if (!match && location.hash !== '#forgot') return false
    history.replaceState(null, '', location.pathname + location.search)
    emailForm(match?.[1] || 'forgot', match?.[2])
    return true
  }
  window.addEventListener('hashchange', accountLink)
  function emailForm(kind, token, email = '') {
    const forgot = kind === 'forgot',
      reset = kind === 'reset'
    const title = {
      forgot: 'Glömt lösenordet?',
      reset: 'Välj nytt lösenord',
      verify: 'Bekräfta din e-postadress',
      resend: 'Bekräfta din e-postadress',
    }[kind]
    const submit = {
      forgot: 'Skicka återställningslänk',
      reset: 'Spara nytt lösenord',
      verify: 'Bekräfta e-postadress',
      resend: 'Skicka ny länk',
    }[kind]
    const endpoint = {
      forgot: 'forgot-password',
      reset: 'reset-password',
      verify: 'verify-email',
      resend: 'resend-verification',
    }[kind]
    dialog.innerHTML =
      '<div class="row"><h1 id="accountTitle">' +
      title +
      '</h1><button data-close>Stäng</button></div><form class="stockform">' +
      (forgot
        ? '<p>Ange din e-postadress. Länken gäller i 30 minuter.</p><label>E-post<input required type="email" name="email" autocomplete="email" maxlength="254"></label>'
        : reset
          ? '<label>Nytt lösenord<input type="password" name="password" autocomplete="new-password" minlength="15" placeholder="Minst 15 tecken" required></label><label>Upprepa lösenordet<input type="password" name="repeat" autocomplete="new-password" required></label>'
          : kind === 'verify'
            ? '<p>Bekräfta att det är du som skapade kontot hos Matknyt.</p>'
            : '<p>Vi skickar en ny länk till din kontoadress. Länken gäller i 24 timmar.</p>') +
      '<p role="alert"></p><button class="cta" type="submit">' +
      submit +
      '</button></form>'
    const form = dialog.querySelector('form'),
      status = form.querySelector('[role=alert]'),
      button = form.querySelector('button')
    if (forgot) form.elements.email.value = email
    dialog.querySelector('[data-close]').onclick = () => dialog.close()
    if (!dialog.open) dialog.showModal()
    ;(form.querySelector('input') || button).focus()
    form.onsubmit = async (e) => {
      e.preventDefault()
      if (button.disabled) return
      const data = Object.fromEntries(new FormData(form))
      if (reset && data.password !== data.repeat) {
        status.textContent = 'Lösenorden stämmer inte överens.'
        return
      }
      if (reset && invalidPassword(data.password)) {
        status.textContent = passwordHelp
        return
      }
      button.disabled = true
      status.textContent = 'Ett ögonblick…'
      try {
        await api(
          endpoint,
          forgot
            ? { email: data.email }
            : reset
              ? { token, password: data.password }
              : kind === 'verify'
                ? { token }
                : {},
          kind === 'resend' ? sessionStorage.getItem(key) : undefined
        )
        if (reset) forgetSession()
        if (!form.isConnected || !dialog.open) return
        if (reset)
          return open(
            false,
            'Lösenordet är ändrat. Logga in med ditt nya lösenord.'
          )
        status.textContent = forgot
          ? 'Om det finns ett konto får du ett mejl. Kontrollera även skräpposten.'
          : kind === 'verify'
            ? 'Din e-postadress är bekräftad.'
            : 'Kontrollera din inkorg och skräppost.'
        button.type = 'button'
        button.textContent = forgot ? 'Till inloggning' : 'Klar'
        button.onclick = () => (forgot ? open() : dialog.close())
        if (kind === 'verify')
          dialog.addEventListener('close', () => location.reload(), {
            once: true,
          })
        form.querySelector('label')?.remove()
        form.querySelector('p:not([role])')?.remove()
      } catch (err) {
        status.textContent =
          err.status === 503
            ? 'E-posttjänsten är inte tillgänglig just nu. Försök igen senare.'
            : err.status === 429
              ? 'Vänta en stund innan du begär en ny länk.'
              : err.status === 400 && !forgot
                ? 'Länken är ogiltig eller har gått ut. Begär en ny länk.'
                : err.status === 400
                  ? 'Kontrollera din e-postadress.'
                  : 'Det gick inte att slutföra. Försök igen.'
        if (reset && err.status === 400) {
          button.type = 'button'
          button.textContent = 'Begär ny länk'
          button.onclick = () => emailForm('forgot')
        }
      } finally {
        button.disabled = false
      }
    }
  }
  const passwordHelp =
    'Välj minst 15 tecken och högst 72 byte. Å, ä, ö och emoji tar mer plats.'
  const invalidPassword = (value) =>
    [...value].length < 15 ||
    !value.trim() ||
    new TextEncoder().encode(value).length > 72
  function open(register = false, message = '') {
    const guestKey = 'matknyt.local.v1',
      pending = 'matknyt.pendingSignup'
    const guest = localStorage.getItem(guestKey)
    const title = register ? 'Skapa gratis konto' : 'Logga in'
    dialog.innerHTML =
      '<div class="row"><h1 id="accountTitle">' +
      title +
      '</h1><button class="link" data-close>Stäng</button></div>' + (globalThis.matknytLocale?.control || '')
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
        (register
          ? ''
          : '<button type="button" class="link" data-forgot>Glömt lösenordet?</button>') +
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
        '</button></form>' + (globalThis.privacyTools?.link || '')
    )
    const form = dialog.querySelector('form'),
      alert = form.querySelector('[role=alert]')
    alert.textContent = message
    if (!register)
      form.querySelector('[data-forgot]').onclick = () =>
        emailForm('forgot', null, form.elements.email.value)
    form.querySelector('[data-switch]').onclick = () => {
      const email = form.elements.email.value
      open(!register)
      dialog.querySelector('[name=email]').value = email
    }
    form.onsubmit = async (e) => {
      e.preventDefault()
      const { name, email, password } = Object.fromEntries(new FormData(form))
      if (register && invalidPassword(password)) {
        alert.textContent = passwordHelp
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
  window.accountsClearAlerts=async()=>{if(mealAlerts)await mealAlerts.clear()}
  function manage(action,user){
    const token=sessionStorage.getItem(key)
    if(!token || sessionStorage.getItem('matknyt.activeId')!==user.id)return
    privacyTools.open(action,user,(kind,data)=>api(kind,data,token))
  }
  return { start, open, logout, manage, resend: () => emailForm('resend') }
})()
