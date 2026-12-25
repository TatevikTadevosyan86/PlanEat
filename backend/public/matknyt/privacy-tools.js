/* Privacy actions are independent of meal planning and never write passwords to storage. */
window.privacyTools = (() => {
  const picker=document.querySelector('[data-privacy-language]')
  if(picker){
    const preferred=localStorage.getItem('matknyt.language')
    picker.value=['sv','en'].includes(preferred)?preferred:(/^sv/i.test(navigator.language)?'sv':'en')
    document.documentElement.lang=picker.value
    picker.onchange=()=>{
      localStorage.setItem('matknyt.language',picker.value)
      location.reload()
    }
  }
  const en=document.documentElement.lang==='en'
  const t=(sv,english)=>en?english:sv
  const titles={
    export:t('Hämta mina uppgifter','Download my data'),
    'logout-all':t('Logga ut på alla enheter','Sign out on all devices'),
    'delete-account':t('Radera mitt konto','Delete my account')
  }
  const link='<a translate="no" class="privacyLink" href="privacy.html" target="_blank" rel="noopener">'+t('Integritetspolicy','Privacy policy')+'</a>'
  const actions='<div class="privacyActions" translate="no"><h2>'+t('Integritet och säkerhet','Privacy and security')+'</h2>'+link+
    Object.entries(titles).map(([k,v])=>'<button class="link" data-private="'+k+'">'+v+'</button>').join('')+'</div>'
  const deletion=t(
    'Ditt konto, din privata veckomeny, dina recept, inköp, inställningar och ditt skafferi raderas permanent. Även osynkade uppgifter för kontot på den här enheten tas bort.',
    'Your account, private meal plans, recipes, shopping lists, preferences and pantry will be permanently deleted, including unsynced data for this account on this device.')
  const sharing=t(
    'Delat innehåll finns kvar för familjen. Om du är ägare tar nästa medlem över. Är du ensam raderas även familjen. Ta bort sådant du inte vill lämna kvar innan du fortsätter.',
    'Shared content stays with your family. If you own it, the first remaining member takes over. A family with no members left is deleted. Remove anything you do not want to leave with others before continuing.')
  const retention=t(
    'Alla sessioner avslutas. Säkerhetskopior rensas när de är äldre än 30 dagar. Synkfördröjningar och OneDrives papperskorg kan förlänga tiden. Rensa lokala kopior på andra enheter separat.',
    'All sessions end. Backups are scheduled for removal after 30 days. Sync delays and the OneDrive recycle bin can extend retention. Clear offline copies on other devices separately.')
  const tokenKey='matknyt.session.v1', deviceKey='matknyt.device.v1'
  function clean(id,erase){
    if(!/^[a-f0-9]{24}$/i.test(id))return
    const base='matknyt.local.v1.'+id
    if(erase){
      for(const k of Object.keys(localStorage)){
        const plain=k.replace(/^matknyt\.alerts\.v1\./,'')
        if(plain===base || plain.startsWith(base+'.family.') || k==='matknyt.space.'+id)localStorage.removeItem(k)
      }
      sessionStorage.removeItem('matknyt.transfer.'+id)
      if(localStorage.getItem('matknyt.pendingSignup')===id)localStorage.removeItem('matknyt.pendingSignup')
    }
    for(const store of [localStorage,sessionStorage]){
      try{if(JSON.parse(store.getItem(deviceKey))?.user?.id===id)store.removeItem(deviceKey)}catch{}
    }
    if(sessionStorage.getItem('matknyt.activeId')===id){
      sessionStorage.removeItem('matknyt.activeId')
      sessionStorage.removeItem(tokenKey)
    }
  }
  async function finish(id,erase){
    const active=sessionStorage.getItem('matknyt.activeId')===id
    clean(id,erase)
    // An event without account contents lets other tabs clear the same signed-in profile.
    localStorage.setItem('matknyt.revoked',JSON.stringify({id,erase,time:Date.now()}))
    localStorage.removeItem('matknyt.revoked')
    if(active && window.accountsClearAlerts)await Promise.race([window.accountsClearAlerts().catch(()=>{}),new Promise(resolve=>setTimeout(resolve,1500))])
  }
  window.addEventListener('storage',e=>{
    if(e.key!=='matknyt.revoked'||!e.newValue)return
    const {id,erase}=JSON.parse(e.newValue)
    if(sessionStorage.getItem('matknyt.activeId')!==id)return
    clean(id,erase)
    location.reload()
  })
  function render(box,action,user,submit){
    const erase=action==='delete-account'
    const outside=!user
    box.setAttribute('translate','no')
    box.innerHTML='<form method="post" class="stockform privacyForm"><h2 id="privacyHeading">'+titles[action]+'</h2>'+
      (erase?'<p>'+deletion+'</p><p>'+sharing+'</p><p>'+retention+'</p>':
       '<p>'+(action==='export'?t('Hämta en JSON-fil med dina privata molnuppgifter. Delade familjeuppgifter och osynkade ändringar ingår inte. Förvara filen säkert.','Download your private cloud data as JSON. Shared family records and unsynced edits are excluded. Store the file securely.'):
         t('Alla enheter loggas ut från molnet. Sparade offlinekopior på andra enheter kan finnas kvar.','End all cloud sessions. Offline copies may remain on other devices.'))+'</p>')+
      (outside?'<label>'+t('E-post','Email')+'<input autocomplete="username" type="email" name="email" required maxlength="254"></label>':'<strong dir="auto" data-identity></strong>')+
      '<label>'+t('Nuvarande lösenord','Current password')+'<input type="password" name="password" autocomplete="current-password" required></label>'+
      (erase?'<label><input type="checkbox" required name="confirm"> '+t('Jag förstår att kontot inte kan återställas.','I understand this cannot be undone.')+'</label>':'')+
      '<p role="alert"></p><button class="cta" type="submit" '+(erase?'data-danger':'')+'>'+titles[action]+'</button>'+
      (outside?'<a href="./#forgot">'+t('Glömt lösenordet?','Forgot your password?')+'</a>':'<button type="button" class="link" data-cancel>'+t('Avbryt','Cancel')+'</button>')+'</form>'
    const form=box.querySelector('form'), button=form.querySelector('[type=submit]'), warning=form.querySelector('[role=alert]')
    if(!outside){
      form.querySelector('[data-identity]').textContent=user.email
      form.querySelector('[data-cancel]').onclick=()=>box.close()
      box.oncancel=e=>{if(button.disabled)e.preventDefault()}
    }
    form.onsubmit=async e=>{
      e.preventDefault()
      if(button.disabled)return
      const password=form.elements.password.value
      form.elements.password.value=''
      button.disabled=true
      warning.textContent=t('Vänta…','Please wait…')
      const cancel=form.querySelector('[data-cancel]')
      if(cancel)cancel.disabled=true
      try{
        const result=await submit(action,{password,confirm:erase&&form.elements.confirm.checked},form.elements.email?.value.trim())
        if(action==='export'){
          const url=URL.createObjectURL(new Blob([JSON.stringify(result,null,2)],{type:'application/json'}))
          const a=document.createElement('a')
          a.href=url
          a.download='matknyt.json'
          document.body.append(a)
          a.click()
          a.remove()
          setTimeout(()=>URL.revokeObjectURL(url),60000)
          box.close()
          return
        }
        const id=user?.id||result.id
        await finish(id,erase)
        if(erase){
          const message=t('Ditt konto har raderats.','Your account has been deleted.')
          if(outside){
            box.textContent=message
            box.setAttribute('role','status')
            return
          }
          sessionStorage.setItem('matknyt.deleted','1')
        }
        location.reload()
      }catch(err){
        warning.textContent=err.status===429?t('För många försök. Vänta 15 minuter.','Too many attempts. Wait 15 minutes.'):
          [401,403].includes(err.status)?t('Kontrollera dina inloggningsuppgifter eller logga in igen.','Check your credentials or sign in again.'):
          t('Kunde inte bekräfta åtgärden. Kontrollera anslutningen och kontot.','Could not confirm the action. Check your connection and account.')
        button.disabled=false
        if(cancel)cancel.disabled=false
      }
    }
  }
  function open(action,user,submit){
    if(!user||!Object.hasOwn(titles,action))return
    const box=document.createElement('dialog')
    box.setAttribute('aria-labelledby','privacyHeading')
    box.onclose=()=>box.remove()
    document.body.append(box)
    render(box,action,user,submit)
    box.showModal()
  }
  const host=document.querySelector('[data-delete-page]')
  if(host){
    async function post(action,data,token){
      const res=await fetch('/api/auth/'+action,{method:'POST',redirect:'error',cache:'no-store',
        headers:{'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{})},
        body:JSON.stringify(data),signal:AbortSignal.timeout(45000)})
      if(!res.ok)throw Object.assign(new Error(),{status:res.status})
      if(res.status!==204)return res.json()
    }
    render(host,'delete-account',null,async(action,data,email)=>{
      const login=await post('login',{email,password:data.password})
      await post(action,data,login.token)
      return login.user
    })
  }
  return {open,actions,link,clean,finish}
})()
