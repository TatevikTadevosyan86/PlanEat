// Drafts stay in this dialog. Only the final confirmation returns pantry rows.
const pantryInput=(()=>{
  const numbers=new Map()
  for(const words of ['noll en två tre fyra fem sex sju åtta nio tio elva tolv','zero one two three four five six seven eight nine ten eleven twelve']){
    words.split(' ').forEach((word,n)=>numbers.set(word,String(n)))
  }
  numbers.set('ett','1')
  const units={
    g:'g gr gram grams',kg:'kg kilo kilos kilogram kilograms',
    ml:'ml milliliter milliliters millilitres millilitre',dl:'dl deciliter deciliters decilitres',
    l:'l liter liters litre litres',st:'st styck stycken pcs pieces piece',
    portion:'portion portioner portions serving servings'
  }
  const lookup=new Map(Object.entries(units).flatMap(([unit,words])=>words.split(' ').map(word=>[word,unit])))
  const amount=new RegExp('^(\\d+(?:\\.\\d+)?)(?:\\s*('+[...lookup.keys()].join('|')+')(?!\\p{L}))?\\s*(?:of\\s+)?','iu')
  const aliases=new Map(Object.entries({
    eggs:'Ägg',egg:'Ägg',carrot:'Morötter',carrots:'Morötter',tomatoes:'Tomat',tomato:'Tomat',
    potato:'Potatis',potatoes:'Potatis',chicken:'Kyckling',milk:'Mjölk','ground beef':'Nötfärs',
    'cooked rice':'Kokt ris','cooked potatoes':'Kokt potatis','cooked pasta':'Kokt pasta',
    'cooked chicken':'Tillagad kyckling','roast beef':'Ugnsstekt nötkött','cooked ground beef':'Stekt nötfärs'
  }))
  function resolve(s){
    const key=foodKey(s)
    return aliases.get(key)||canonicalFood(s)
  }
  function parse(text,filter,cooked){
    let s=text.trim().toLowerCase().replace(/(\d),(\d)/g,'$1.$2')
      .replace(/(\d)\s*½/g,'$1.5').replace(/½|1\/2/g,'0.5')
      .replace(/(?:en|ett)\s+och\s+(?:en|ett)\s+halv[t]?|one and a half/g,'1.5')
      .replace(/(?<!\p{L})(en|ett|två|tre|fyra|fem|sex|sju|åtta|nio|one|two|three|four|five|six|seven|eight|nine)\s*(?:hundra|hundred)\b/gu,(_,n)=>numbers.get(n)+'00')
      .replace(/(?:ett |en )?halv(?:t|a)?\b|half (?:a |an )?/g,'0.5 ')
      .replace(/\b(?:jag har(?: köpt)?|jag köpte|lägg till|i have|i bought|i've got|add)\s+/gu,'')
      .replace(/(?:^|(?<=\s|,))[\p{L}]+(?=\s|$)/gu,w=>numbers.get(w)??w)
      .replace(/(\d)\s+(?:komma|point)\s+(\d)/g,'$1.$2')
      .replace(/(\d)\s+(?:och|and)\s+0\.5/g,'$1.5')
      .replace(/(^|[,;\n])\s*[-•*]\s*/g,'$1')
    return s.split(/[,;\n]+|[.!?](?=\s|$)|\s+(?:och|and|plus)\s+/u)
      .flatMap(line=>/^\s*\d/.test(line)?line.split(/(?<=\p{L})\s+(?=\d)/u):[line])
      .map(x=>x.trim()).filter(Boolean).map(part=>{
        const original=part
        const freezer=/\s+(?:i (?:frys|frysen)|in (?:the )?freezer)$/
        const fridge=/\s+(?:i (?:kyl|kylen)|in (?:the )?fridge)$/
        const place=freezer.test(part)?'freezer':fridge.test(part)?'fridge':''
        part=part.replace(freezer,'').replace(fridge,'')
        const marker=/(?:^|\s)(?:rester(?: av| från)?|rest av|kvar|leftovers?(?: of)?|left over|left)(?=\s|$)/g
        let left=filter==='leftovers'||marker.test(part)
        part=part.replace(marker,' ').trim()
        const trailing=part.match(/^([^\d]+?)\s*[:–-]?\s+(\d.*)$/u)
        if(trailing&&trailing[2].match(amount)?.[0]===trailing[2])part=trailing[2]+' '+trailing[1]
        const match=part.match(amount)
        let q=match?.[1]||'',unit=lookup.get(match?.[2])
        let name=resolve(part.slice(match?.[0].length||0).trim())
        left=left||unit==='portion'||cooked.includes(name)||!!cookedSide(name)
        if(left&&unit!=='portion'){
          name=({'ris':'Kokt ris',rice:'Kokt ris',potatis:'Kokt potatis',pasta:'Kokt pasta',kyckling:'Tillagad kyckling'})[foodKey(name)]||name
        }
        const byWeight=cooked.includes(name)||!!cookedSide(name)
        if(!unit&&q&&byWeight)q=''
        unit ||= byWeight?'g':left?'portion':'st'
        const storage=place||(['freezer','fridge'].includes(filter)?filter:left?'fridge':filter==='cupboard'?'cupboard':
          ['Kyckling','Kycklingfilé','Kycklinglårfilé','Mjölk','Nötfärs','Ägg','Smör','Laxfilé','Keso'].includes(name)?'fridge':'')
        return {original,name,q,unit,left,storage}
      })
  }
  let micReadyAt=0
  function open(filter,storageName,cooked){
    return new Promise(resolveDraft=>{
      const t=(sv,en)=>lang.en?en:sv
      const box=document.createElement('dialog')
      box.className='purchaseReview pantryBulk'
      box.translate=false
      box.setAttribute('aria-labelledby','bulkTitle')
      const Speech=window.SpeechRecognition||window.webkitSpeechRecognition
      const hint=t('Du kan också använda mikrofonen på tangentbordet.','You can also use the microphone on your keyboard.')
      box.innerHTML='<header><h2 id="bulkTitle">'+t('Lägg till flera','Add several items')+'</h2><button type="button" class="link cancel">'+t('Avbryt','Cancel')+'</button></header>'+
        '<div class="bulkDraft"><label for="pantryText">'+t('Vad har du hemma?','What do you have at home?')+'</label>'+
        '<textarea maxlength="4000" rows="5" id="pantryText" placeholder="'+t('1 kg kyckling, tre morötter och 300 g kokt ris kvar','1 kg chicken, three carrots and 300 g leftover rice')+'"></textarea>'+
        '<p>'+t('Separera med kommatecken eller ny rad. ','Separate items with commas or new lines. ')+hint+'</p>'+
        '<button type="button" class="bulkMic" '+(Speech?'':'hidden')+'>'+t('Tala in','Start speaking')+'</button>'+
        '<p class="sub">'+t('Din enhet kan skicka ljud till sin taltjänst. Matknyt sparar inget ljud.','Your device may send audio to its speech service. Matknyt saves no audio.')+'</p>'+
        '<button type="button" class="cta review">'+t('Granska listan','Review list')+'</button></div>'+
        '<form hidden><p>'+t('Kontrollera namn, mängd och förvaring innan du sparar.','Check names, quantities and storage before saving.')+'</p>'+
        '<div class="bulkRows"></div><button class="cta commit" type="submit"></button>'+
        '<button class="link back" type="button">'+t('Ändra text','Edit text')+'</button></form><p role="status" aria-live="polite"></p>'
      const get=s=>box.querySelector(s)
      const text=get('textarea'),draft=get('.bulkDraft'),mic=get('.bulkMic'),review=get('.review'),status=get('[role=status]'),form=get('form'),rows=get('.bulkRows')
      let speech,result=null,listening=false,retry,quiet,release,attempts=0
      const listeningText=t('Lyssnar… Pausa mellan varorna.','Listening… Pause between items.')
      const failed=t('Kunde inte lyssna. Försök igen eller använd tangentbordets mikrofon.','Could not listen. Try again or use keyboard dictation.')
      function finish(message=''){
        const r=speech
        speech=null
        listening=false
        clearTimeout(retry)
        clearTimeout(quiet)
        clearTimeout(release)
        if(r){
          // Safari may still own the microphone until the aborted session ends.
          micReadyAt=Date.now()+550
          try{r.abort()}catch{}
        }
        review.disabled=false
        text.readOnly=false
        mic.disabled=false
        mic.setAttribute('aria-pressed','false')
        mic.textContent=t('Tala in','Start speaking')
        status.textContent=message
      }
      function stop(){
        if(!listening)return
        listening=false
        clearTimeout(retry)
        clearTimeout(quiet)
        if(!speech){finish();return}
        mic.disabled=true
        status.textContent=t('Avslutar…','Finishing…')
        // Accept final words, but never leave the form locked if onend is missing.
        release=setTimeout(()=>finish(),1500)
        try{speech.stop()}catch{finish()}
      }
      function resetQuiet(){
        clearTimeout(quiet)
        if(listening)quiet=setTimeout(stop,20000)
      }
      function resume(){
        if(!listening){finish();return}
        if(++attempts>2){finish(failed);return}
        retry=setTimeout(start,350*attempts)
      }
      function start(){
        if(!listening||!box.open||document.hidden){finish();return}
        const before=text.value.trimEnd()
        const segments=[]
        let r
        try{
          r=speech=new Speech()
          r.lang=lang.en?'en-GB':'sv-SE'
          r.continuous=true
          r.interimResults=true
          r.onstart=()=>{if(speech===r&&listening)status.textContent=listeningText}
          r.onspeechstart=()=>{if(speech===r)resetQuiet()}
          r.onresult=e=>{
            if(speech!==r||!box.open)return
            // Interim hypotheses replace their own slot instead of appending duplicates.
            for(let i=e.resultIndex||0;i<e.results.length;i++)
              segments[i]=e.results[i][0].transcript.trim()
            segments.length=e.results.length
            const transcript=segments.filter(Boolean).join('\n')
            if(!transcript)return
            text.value=(before?before+'\n':'')+transcript
            text.scrollTop=text.scrollHeight
            attempts=0
            resetQuiet()
          }
          r.onerror=e=>{
            if(speech!==r)return
            if(!listening){finish();return}
            if(['no-speech','aborted','audio-capture'].includes(e.error)){
              speech=null
              try{r.abort()}catch{}
              resume()
            }else finish(failed)
          }
          r.onend=()=>{
            if(speech!==r)return
            speech=null
            if(listening)resume()
            else finish()
          }
          r.start()
        }catch(e){
          if(e.name==='InvalidStateError'){speech=null;resume()}
          else finish(failed)
        }
      }
      mic.onclick=()=>{
        if(listening){stop();return}
        attempts=0
        listening=true
        review.disabled=true
        text.readOnly=true
        text.blur()
        mic.setAttribute('aria-pressed','true')
        mic.textContent=t('Klar','Done')
        status.textContent=t('Startar mikrofonen…','Starting microphone…')
        resetQuiet()
        const wait=micReadyAt-Date.now()
        if(wait>0)retry=setTimeout(start,wait)
        else start()
      }
      function hide(){if(document.hidden)finish()}
      get('.cancel').onclick=()=>{finish();box.close()}
      box.oncancel=()=>finish()
      box.onclose=()=>{
        document.removeEventListener('visibilitychange',hide)
        window.removeEventListener('pagehide',hidePage)
        finish();box.remove();resolveDraft(result)
      }
      function hidePage(){finish()}
      window.addEventListener('pagehide',hidePage)
      document.addEventListener('visibilitychange',hide)
      const choices=(values,value,label)=>values.map(k=>'<option value="'+k+'" '+(value===k?'selected':'')+'>'+label(k)+'</option>').join('')
      function count(){
        get('.commit').disabled=!rows.children.length
        get('.commit').textContent=t('Spara alla','Save all')+' ('+rows.children.length+')'
      }
      function addRow(x){
        const row=document.createElement('details')
        row.open=!x.q||!x.name||!foodIndex.has(foodKey(x.name))
        const translated=lang.en?lang.exact(x.name):x.name
        const display=resolve(translated)===x.name?translated:x.name
        const units=Object.keys(factors)
        row.innerHTML='<summary><strong></strong><b></b><small></small></summary><fieldset><legend>'+escapeText(x.original)+'</legend><div class="bulkName"><input name="item" required maxlength="60" aria-label="'+t('Namn','Name')+'" value="'+escapeText(display)+'">'+
          '<button type="button" class="link" aria-label="'+t('Ta bort','Remove')+'">×</button></div>'+
          '<div><input name="qty" required inputmode="decimal" maxlength="14" placeholder="'+t('Mängd','Amount')+'" aria-label="'+t('Mängd','Amount')+'" value="'+x.q+'">'+
          '<select name="unit" aria-label="'+t('Enhet','Unit')+'">'+choices(units,x.unit,k=>k==='portion'?t('portioner','servings'):lang.en&&k==='st'?'pcs':k)+'</select></div>'+
          '<div><select name="kind" aria-label="'+t('Typ','Type')+'">'+choices(['food','left'],x.left?'left':'food',k=>k==='left'?t('Rest','Leftover'):t('Råvara','Ingredient'))+'</select>'+
          '<select name="place" aria-label="'+t('Förvaring','Storage')+'"></select></div>'+
          '<details><summary>'+t('Utgångsdatum (valfritt)','Expiry date (optional)')+'</summary><input type="date" name="expiry" aria-label="'+t('Utgångsdatum','Expiry date')+'"></details>'+
          '<p class="sub note"></p></fieldset>'
        const field=n=>row.querySelector('[name="'+n+'"]')
        const kind=field('kind'),place=field('place'),name=field('item'),unit=field('unit')
        function locations(value){
          const left=kind.value==='left'
          place.innerHTML=choices(left?['fridge','freezer']:['','fridge','freezer','cupboard'],value,k=>storageName(k)||t('Ej angivet','Unspecified'))
          if(left&&!['fridge','freezer'].includes(value))place.value='fridge'
        }
        function note(){
          row.querySelector('.note').textContent=foodIndex.has(foodKey(resolve(name.value)))?'':t('Eget namn. Kontrollera stavningen.','Custom name. Check spelling.')
        }
        locations(x.storage);note()
        function summarize(){
          row.querySelector('strong').textContent=name.value||t('Namn saknas','Missing name')
          row.querySelector('b').textContent=(field('qty').value||'?')+' '+unit.selectedOptions[0].text
          row.querySelector('small').textContent=[kind.selectedOptions[0].text,place.selectedOptions[0].text,field('expiry').value].filter(Boolean).join(' · ')
        }
        row.addEventListener('input',summarize)
        row.addEventListener('change',summarize)
        row.addEventListener('invalid',()=>{row.open=true},true)
        summarize()
        kind.onchange=()=>{locations(place.value);if(kind.value==='food'&&unit.value==='portion')unit.value='st'}
        unit.onchange=()=>{if(unit.value==='portion'){kind.value='left';locations(place.value)}}
        name.oninput=note
        row.querySelector('button').onclick=()=>{row.remove();count()}
        row.read=()=>{
          const raw=field('qty').value.trim().replace(',','.')
          const q=Number(raw),n=resolve(name.value),left=kind.value==='left',u=unit.value
          const bad=(input,message)=>{input.setCustomValidity(message);input.reportValidity();input.setCustomValidity('');return null}
          if(!n||n.length>60||isWater(n)||foodKey(n)==='water')return bad(name,t('Ange en vara, inte vatten.','Enter an item other than water.'))
          if(!/^\d+(\.\d{1,3})?$/.test(raw)||q<=0||q>1000000||(['st','portion'].includes(u)&&!Number.isInteger(q)))
            return bad(field('qty'),t('Ange en positiv mängd. Använd heltal för styck och portioner.','Enter a positive quantity. Use whole pieces and servings.'))
          if(left&&(cooked.includes(n)||cookedSide(n))&&baseUnit(u)!=='g')
            return bad(unit,t('Ange tillagad vikt i gram eller kilo.','Use grams or kilograms for cooked weight.'))
          return {id:crypto.randomUUID(),name:n,q,unit:u,left,storage:place.value,expiry:field('expiry').value}
        }
        rows.append(row)
      }
      review.onclick=()=>{
        const items=parse(text.value,filter,cooked)
        if(!items.length||items.length>50||text.value.length>4000){
          status.textContent=t('Ange 1–50 varor åt gången.','Enter 1–50 items at a time.');return
        }
        rows.replaceChildren()
        items.forEach(addRow)
        count();status.textContent='';draft.hidden=true;form.hidden=false;box.scrollTop=0
      }
      get('.back').onclick=()=>{form.hidden=true;draft.hidden=false;text.focus()}
      form.onkeydown=e=>{
        if(e.key==='Enter'&&e.target.matches('input')){e.preventDefault();e.target.blur()}
      }
      form.onsubmit=e=>{
        e.preventDefault()
        if(result||!rows.children.length)return
        const entries=[]
        for(const row of rows.children){
          const entry=row.read()
          if(!entry)return
          entries.push(entry)
        }
        result=entries
        box.close()
      }
      document.body.append(box)
      box.showModal()
    })
  }
  return {open,parse}
})()
