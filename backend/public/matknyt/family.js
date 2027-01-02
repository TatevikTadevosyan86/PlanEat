function familyAccess(user, send) {
  const key = 'matknyt.space.' + user.id
  const selected = localStorage.getItem(key)
  const active = /^[a-f0-9]{24}$/.test(selected) ? selected : null
  const setSpace = async (id) => {
    if (id) localStorage.setItem(key, id)
    else localStorage.removeItem(key)
    // A pending push registration must never keep revoked data on screen.
    document.body.replaceChildren()
    document.body.inert = true
    try {
      if (mealAlerts) await Promise.race([
        mealAlerts.clear(),
        new Promise(resolve => setTimeout(resolve, 1500)),
      ])
    } catch {
      // Notification cleanup is best effort when the connection is unstable.
    } finally {
      location.reload()
    }
  }
  function forget(id) {
    localStorage.removeItem('matknyt.local.v1.' + user.id + '.family.' + id)
  }
  function denied() {
    forget(active)
    setSpace(null)
  }
  async function open(sync, getSource) {
    if (document.querySelector('dialog[open]')) return
    const box = document.createElement('dialog')
    box.className = 'familyBox'
    box.setAttribute('aria-label', 'Familjedelning')
    document.body.append(box)
    box.onclose = () => box.remove()
    box.showModal()
    const button = (a, label, style = 'link') =>
      '<button type="button" class="' +
      style +
      '" data-family="' +
      a +
      '">' +
      label +
      '</button>'
    let selection,
      family,
      busy = false
    const warning =
      '<p class="sub">Familjens veckomeny, skafferi, inköpslista, recept och matval är gemensamma. Alla medlemmar kan ändra dem. Din privata profil förblir separat.</p>'
    function render(code) {
      box.onchange = null
      const owner = family?.owner === user.id
      box.innerHTML =
        '<div class="row"><h1>Familjedelning</h1>' +
        button('close', 'Stäng') +
        '</div>' +
        warning +
        (family
          ? '<p class="familyMode">Du använder ' +
            (active ? 'Familj' : 'Privat') +
            '</p>' +
            button(
              'switch',
              active ? 'Byt till privat' : 'Byt till familj',
              'cta'
            ) +
            '<h2>Medlemmar</h2>' +
            family.members
              .map(
                (m) =>
                  '<div class="row"><span>' +
                  '<span translate="no">'+escapeText(m.name)+'</span>' +
                  (m.id === user.id ? ' (du)' : '') +
                  (m.id === family.owner ? ' · Ägare' : '') +
                  '</span>' +
                  (owner && m.id !== user.id
                    ? button('remove-' + m.id, 'Ta bort')
                    : '') +
                  '</div>'
              )
              .join('') +
            (owner
              ? '<hr>' +
                (code
                  ? '<label>Engångskod<input aria-label="Engångskod" readonly value="' +
                    code +
                    '"></label><p class="sub">Giltig i 24 timmar. Dela privat med en person.</p>' +
                    button('copy', 'Kopiera kod', 'cta') +
                    (navigator.share ? button('share', 'Dela kod') : '')
                  : button('invite', 'Bjud in medlem', 'cta') +
                    '<p class="sub">En ny kod ersätter den gamla. Högst 10 medlemmar.</p>') +
                button('revoke', 'Spärra inbjudningskod') +
                (family.members.length === 1
                  ? button('delete', 'Radera familjen', 'dangerMember')
                  : '')
              : button('leave', 'Lämna familjen', 'dangerMember'))
          : '<p>Välj vad du vill kopiera från din privata profil eller börja med ett tomt hushåll.</p>' +
            button('choose', 'Skapa familj', 'cta') +
            '<hr><h2>Har du en inbjudan?</h2><label>Inbjudningskod<input name="inviteCode" autocapitalize="none" autocomplete="off" maxlength="64" placeholder="Klistra in kod"></label>' +
            button('join', 'Gå med i familj')) +
        '<p role="status" aria-live="polite"></p>'
    }
    box.innerHTML =
      '<p>Hämtar familj…</p>' +
      button('close', 'Stäng') +
      '<p role="status"></p>'
    const message = (text) =>
      (box.querySelector('[role=status]').textContent = text)
    const load = async () => {
      family = (await send('', 'GET')).family
      if (active && active !== family?.id) return denied()
      render()
    }
    box.onclick = async (e) => {
      const action = e.target.closest('button')?.dataset.family
      if (action === 'empty') return
      if (!action) return
      if (action === 'close' && !busy) return box.close()
      if (busy) return
      busy = true
      try {
        if (action === 'copy' || action === 'share') {
          const field = box.querySelector('[readonly]')
          if (action === 'share')
            return await navigator.share({
              title: 'Matknyt',
              text:
                'Matknyt · Min profil → Familjedelning → Gå med i familj\n' +
                field.value,
            })
          try {
            await navigator.clipboard.writeText(field.value)
            message('Koden är kopierad.')
          } catch {
            field.select()
            message('Markera och kopiera koden.')
          }
          return
        }
        if (sync.pendingChanges())
          return message(
            'Vänta tills dina ändringar har synkats. Kontrollera Min profil.'
          )
        if (action === 'switch') return setSpace(active ? null : family.id)
        if (action === 'choose') {
          selection = chooseFamilyData(box, getSource(), button)
          return
        }
        if (action === 'back') {
          render()
          return
        }
        const body = { action, familyId: family?.id }
        if (action === 'create') {
          body.state = selection()
          if (body.state === null) return
          message('Skapar familj…')
        }
        if (action === 'join') {
          body.code = box
            .querySelector('[name=inviteCode]')
            .value.trim()
            .toLowerCase()
          if (!/^[a-f0-9]{32}$/.test(body.code))
            return message('Klistra in hela inbjudningskoden.')
        }
        if (action.startsWith('remove-')) {
          if (!confirm('Ta bort medlemmen från familjen?')) return
          body.action = 'remove'
          body.member = action.slice(7)
        }
        if (
          action === 'leave' &&
          !confirm('Lämna familjen? Gemensamma uppgifter stannar hos familjen.')
        )
          return
        if (
          action === 'delete' &&
          !confirm(
            'Radera alla familjens gemensamma uppgifter permanent? Din privata profil finns kvar.'
          )
        )
          return
        const result = await send('', 'POST', body)
        if (!box.open) return
        if (action === 'create' || action === 'join') return setSpace(result.id)
        if (action === 'leave' || action === 'delete') {
          forget(family.id)
          return setSpace(null)
        }
        if (action === 'invite') return render(result.code)
        await load()
        if (action === 'revoke') message('Koden är spärrad.')
      } catch (err) {
        if (err.name !== 'AbortError')
          message(
            {
              400: 'Kontrollera valda uppgifter. Tecknen < och > kan inte delas.',
              413: 'Välj färre uppgifter. Familjeprofilen är för stor.',
              403: 'Åtgärden är inte tillåten. Kontrollera medlemslistan.',
              409: 'Du tillhör redan en familj.',
              410: 'Koden är ogiltig, använd eller har gått ut.',
            }[err.status] || 'Kunde inte uppdatera familjen. Försök igen.'
          )
      } finally {
        busy = false
      }
    }
    try {
      await load()
    } catch {
      message('Kunde inte hämta familjen. Försök igen.')
    }
  }
  return { active, open, denied }
}

// Construct a new workspace from an allowlist. Never send the private profile.
function chooseFamilyData(box, source, button) {
  const { personal, stock, extras, week, list, cooked, specialMeals } = source
  const current = monday(),
    start = today()
  const menus = Object.entries(source.weeks).filter(([date]) => date >= current)
  const planned = (date, w) =>
    w.plan.map((id, j) => {
      const day = shift(date, j)
      return day >= start && !cooked[day] ? id : null
    })
  const dinners = menus
    .flatMap(([date, w]) => planned(date, w))
    .filter(Number.isInteger)
  const required = new Set(
    dinners.filter((id) => id >= base.length && !dinnerCatalog[id])
  )
  const purchases = stock.filter((x) => x.purchaseWeek === week)
  const line = (name, title, copy, checked) =>
    '<label class="copyChoice"><input type="checkbox" name="' +
    name +
    '" ' +
    (checked ? 'checked' : '') +
    '><span><b>' +
    escapeText(title) +
    '</b><small>' +
    escapeText(copy) +
    '</small></span></label>'
  const recipeRows = personal
    .map((recipe, j) =>
      recipe
        ? line(
            'recipe' + j,
            recipe.title,
            required.has(base.length + j)
              ? 'Ingår i veckomenyn'
              : 'Personligt recept',
            false
          )
        : ''
    )
    .join('')
  box.innerHTML =
    '<div class="row"><h1>Skapa familj</h1>' +
    button('close', 'Stäng') +
    '</div>' +
    '<h2>Vad vill du dela?</h2><p class="sub">Vi kopierar dina val en gång. Din privata profil finns kvar. Familjen kan se och ändra kopian.</p>' +
    line(
      'copyMenu',
      'Veckomeny',
      dinners.length + ' kommande middagar med portioner',
      !!dinners.length
    ) +
    line(
      'copyStock',
      'Skafferi',
      stock.length + ' poster med mängder, rester och datum',
      !!stock.length
    ) +
    line(
      'copyList',
      'Inköpslista',
      'Egna varor och inköp · ' + weekTitle(week),
      !!(list.length + extras.length + purchases.length)
    ) +
    '<p class="sub" data-list-note></p>' +
    (recipeRows
      ? '<fieldset><legend>Mina recept</legend><p class="sub">Markera bara recept du vill dela, inklusive instruktioner och eventuella videolänkar.</p>' +
        recipeRows +
        '</fieldset>'
      : '') +
    '<p class="sub">Privata allergier och matval följer inte med. Ställ in familjens val i Min profil.</p>' +
    '<p role="status" aria-live="polite"></p>' +
    button('create', 'Skapa familj', 'cta') +
    button('empty', 'Börja tomt') +
    button('back', 'Tillbaka')
  box.scrollTop = 0
  const yes = (name) => box.querySelector('[name="' + name + '"]')?.checked
  function update() {
    const missing =
      yes('copyMenu') &&
      [...required].some((id) => !yes('recipe' + (id - base.length)))
    box.querySelector('[data-family=create]').disabled = !!missing
    box.querySelector('[role=status]').textContent = missing
      ? 'Godkänn varje recept som ingår i menyn eller avmarkera Veckomeny.'
      : ''
    box.querySelector('[data-list-note]').textContent = yes('copyMenu')
      ? 'Menyn skapar alltid en ny lista utifrån familjens skafferi.' +
        (yes('copyList')
          ? yes('copyStock')
            ? ' Egna varor och inköp följer med.'
            : ' Inköp visas som avbockade. Utan skafferi räknas hela behovet som saknat.'
          : ' Egna varor och inköpshistorik kopieras inte.')
      : yes('copyList')
        ? 'Veckans saknade varor kopieras som en fristående lista.'
        : ''
    return !missing
  }
  box.onchange = update
  box.querySelector('[data-family=empty]').onclick = () => {
    for (const c of box.querySelectorAll('input[type=checkbox]'))
      c.checked = false
    update()
    box.querySelector('[role=status]').textContent =
      'Alla val är avmarkerade. Tryck på Skapa familj för att börja tomt.'
  }
  update()
  return () => {
    if (!update()) return null
    const menu = yes('copyMenu'),
      pantry = yes('copyStock'),
      shoppingList = yes('copyList')
    const ids = new Map()
    const recipes = []
    personal.forEach((r, j) => {
      if (!r || !yes('recipe' + j)) return
      ids.set(base.length + j, base.length + recipes.length)
      recipes.push({
        title: r.title,
        items: r.items,
        servings: r.servings,
        minutes: r.minutes,
        steps: r.steps,
        video: r.video,
        privacy: 1,
      })
    })
    if (!menu && !pantry && !shoppingList && !recipes.length) return undefined
    const state = {
      cleanStart: true,
      mode: 'smart',
      people: 4,
      plan: [],
      sources: [true, true, true],
      allergy: [],
      avoid: [],
      personal: recipes,
      stock: [],
      extras: [],
      weeks: {},
      specialMeals: {},
      bought: [],
    }
    if (pantry)
      state.stock = stock.map(
        ({ name, q, unit, left, id, expiry, purchaseWeek, from, history, storage, prepLot }) => ({
          ...(storage ? { storage } : {}),
          ...(left && prepLot ? { prepLot } : {}),
          ...(left && history ? { history } : {}),
          name,
          q,
          unit,
          left,
          id,
          expiry,
          from,
          ...(shoppingList && purchaseWeek >= current ? { purchaseWeek } : {}),
        })
      )
    if (shoppingList) {
      state.extras = extras.map(({ name, amount, done }) => ({
        name,
        amount,
        done,
      }))
      if (!menu)
        for (const item of list)
          state.extras.push({
            name: item.name,
            amount: fmt(item.q, item.unit),
            done: false,
          })
      if (!pantry)
        for (const item of purchases)
          state.extras.push({
            name: item.name,
            amount: fmt(item.q, item.unit),
            done: true,
          })
    }
    if (menu)
      for (const [date, w] of menus) {
        const plan = planned(date, w).map((id) =>
          required.has(id) ? ids.get(id) : id
        )
        if (!plan.some(Number.isInteger)) continue
        const {
          mode,
          people,
          lateStart,
          active,
          selected,
          scheduled,
          prepDay,
        } = w
        state.weeks[date] = {
          plan,
          originalsOnly: w.originalsOnly || {},
          sideEnabled: w.sideEnabled !== false,
          sunday: w.sunday || null,
          mode,
          people,
          lateStart,
          active,
          selected,
          scheduled,
          prepDay,
          sources: state.sources,
          scope: '',
          bought: [],
          confirmed: pantry ? w.confirmed || [] : [],
        }
        plan.forEach((id, j) => {
          const day = shift(date, j)
          if (id != null && specialMeals[day])
            state.specialMeals[day] = specialMeals[day]
        })
        if (date === current) state.plan = plan
      }
    return state
  }
}
