function familyAccess(user, send) {
  const key = 'matknyt.space.' + user.id
  const selected = localStorage.getItem(key)
  const active = /^[a-f0-9]{24}$/.test(selected) ? selected : null
  const setSpace = (id) => {
    if (id) localStorage.setItem(key, id)
    else localStorage.removeItem(key)
    location.reload()
  }
  function forget(id) {
    localStorage.removeItem('matknyt.local.v1.' + user.id + '.family.' + id)
  }
  function denied() {
    forget(active)
    setSpace(null)
  }
  async function open(sync) {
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
    let family,
      busy = false
    const warning =
      '<p class="sub">Familjens veckomeny, skafferi, inköpslista, recept och matval är gemensamma. Alla medlemmar kan ändra dem. Din privata profil förblir separat.</p>'
    function render(code) {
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
                  escapeText(m.name) +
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
          : '<p>Skapa en tom familjeprofil. Inget kopieras från din privata profil.</p>' +
            button('create', 'Skapa familj', 'cta') +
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
        const body = { action, familyId: family?.id }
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
