/* Translate only presentation. Canonical Swedish food keys, IDs, form values
   and family snapshots must remain independent of each device's language. */
window.matknytLocale = (() => {
  const key='matknyt.language'
  let language
  try { language=localStorage.getItem(key) } catch {}
  if (!['sv','en'].includes(language)) language=/^sv\b/i.test(navigator.language)?'sv':'en'
  document.documentElement.lang=language
  const en=language==='en'
  const exact=s=>Object.hasOwn(englishText,s)?englishText[s]:s
  const lower=new Map()
  for (const [sv,value] of Object.entries(englishText)) {
    if(sv.length<480 && sv!==value && !/[#<>_]/.test(sv)) lower.set(sv.toLowerCase(),value)
  }
  const lookup=s=>Object.hasOwn(englishText,s)?englishText[s]:lower.get(s.toLowerCase())
  const fragments=[...lower.keys()].filter(k=>k.length>2 && !/^[0-9 ]+$/.test(k))
    .sort((a,b)=>b.length-a.length).map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'))
  const pieces=new RegExp('(?<![\\p{L}\\d])(?:'+fragments.join('|')+')(?![\\p{L}\\d])','giu')
  const units={msk:'tbsp',tsk:'tsp',st:'pcs',krm:'ml',liter:'L',portion:'serving',portioner:'servings'}
  function translate(s) {
    if(!en||!s||!s.trim())return s
    const t=s.trim().replace(/\s+/g,' ')
    if(s.includes(' · ') && !lookup(t))return s.split(' · ').map(translate).join(' · ')
    if(/^Ca \d/.test(t))return s.replace('Ca ','About ')
    const hit=lookup(t)
    if(/^\d+(?:[.,]\d+)? (?:kg|g|ml|dl|L|l|min|cm)$/.test(t))return s
    if(hit)return s.replace(s.trim(),()=>hit)
    if(!/[a-zåäö]/i.test(t)||/^https?:|@/.test(t))return s
    return s
      .replace(/(\d\s+)(st|krm|msk|tsk|liter|portioner?)\b/g,(_,n,u)=>n+units[u])
      .replace(pieces,k=>lookup(k)||k)
      .replace(/(?<![\d.])1 pcs\b/g,'1 pc')
  }
  function step(s,ratio) {
    let value=exact(s)
    if(value===s)return null
    if(ratio===1)return value
    return value.replace(/(\d+(?:\.\d+)?)(?:–(\d+))? (ml|dl|tbsp|tsp|g|leaves|oven-ready sheets|large meatballs|meatballs|pizza bases|crushed garlic cloves)\b/g,(_,a,b,u)=>{
      if(s.includes("motsvarar"))return _
      const scale=n=>+(n*ratio).toFixed(3)
      if(u==='pizza bases')return Math.ceil(a*ratio)===1?'1 pizza base':Math.ceil(a*ratio)+' pizza bases'
      return scale(a)+(b?'–'+scale(b):'')+' '+u
    })
  }
  const control='<label translate="no" class="languageChoice">Språk / Language<select data-language aria-label="Språk / Language"><option value="sv" '+(!en?'selected':'')+'>Svenska</option><option value="en" '+(en?'selected':'')+'>English</option></select></label>'
  document.addEventListener('change',e=>{
    if(!e.target.matches('[data-language]'))return
    const lang=e.target.value
    if(!['sv','en'].includes(lang))return
    localStorage.setItem(key,lang)
    location.reload()
  },true)
  // The worker has no access to localStorage. Persist this device's language
  // separately from the versioned app shell so reminders work with no open tab.
  if('serviceWorker' in navigator && location.protocol!=='file:')
    navigator.serviceWorker.ready.then(r=>r.active?.postMessage({language})).catch(()=>{})
  const rendered=new WeakMap()
  function update(node){
    if(node.nodeType===3){
      if(!node.parentElement || node.parentElement.closest('script,style,textarea,[translate=no]')||rendered.get(node)===node.data)return
      const value=translate(node.data)
      if(value!==node.data){rendered.set(node,value);node.data=value}
      return
    }
    if(node.nodeType!==1||node.matches('script,style,textarea,[translate=no]'))return
    if(node.tagName==='OPTION'&&!node.hasAttribute('value'))node.value=node.text
    for(const attr of ['aria-label','placeholder','title','alt']){
      if(!node.hasAttribute(attr))continue
      const value=node.getAttribute(attr), translated=translate(value)
      if(value!==translated)node.setAttribute(attr,translated)
    }
    for(const child of node.childNodes)update(child)
  }
  if(en){
    const observer=new MutationObserver(records=>{
      observer.disconnect()
      try{
        for(const r of records){
          if(!r.target.isConnected)continue
          if(r.type==='childList')for(const node of r.addedNodes)update(node)
          else update(r.target)
        }
      }finally{watch()}
    })
    function watch(){observer.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['aria-label','placeholder','title','alt']})}
    watch()
    for(const method of ['confirm','alert','prompt']){
      const original=window[method].bind(window)
      window[method]=(s,...args)=>original(translate(s),...args)
    }
  }
  return {en,language,control,exact,translate,step,locale:en?'en-GB':'sv-SE'}
})()
