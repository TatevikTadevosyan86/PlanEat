// Stable IDs are separate from personal recipes (which start at 11).
// Amounts are for the complete dish. Times are approximate, including resting.
const dinnerCatalog = {}
function addDinner(
  number,
  title,
  minutes,
  group,
  icons,
  allergens,
  amounts,
  notes,
  steps,
  servings = 4
) {
  const items = amounts.split('|').map((part) => {
    const [, count, unit, name] = part.match(/^([\d.]+)(g|ml|st|msk|tsk) (.+)$/)
    const factor = { msk: 15, tsk: 5 }[unit]
    return {
      name,
      q: Number(count) * (factor || 1),
      unit: factor ? 'ml' : unit,
      measure: factor ? unit : null,
    }
  })
  dinnerCatalog[100000 + number] = {
    title,
    minutes,
    group,
    icons: icons.split(' '),
    allergens: allergens ? allergens.split(' ') : [],
    items,
    notes,
    steps,
    servings,
  }
}
addDinner(
  1,
  'Hemgjorda pelmeni',
  95,
  'Nötkött',
  'flour mince eggs',
  'Vete Ägg',
  '350g Vetemjöl|1st Ägg|0.5tsk Salt|450g Nötfärs|1st Lök',
  'Även vatten, salt och svartpeppar. Servera gärna med gräddfil.',
  [
    'Knåda mjöl, 1,5 dl vatten, ägg och salt till en smidig deg. Täck över och låt vila i 30 minuter.',
    'Blanda färsen med finriven lök, 2 msk kallt vatten, salt och peppar. Kavla degen tunt och stansa ut rundlar.',
    'Lägg en tesked fyllning på varje rundel. Vik ihop, nyp igen och för ihop hörnen.',
    'Koka i omgångar i saltat vatten. Låt koka 4–5 minuter efter att de flutit upp, tills färsen är genomkokt.',
  ]
)
addDinner(
  2,
  'Armenisk tolma i vinblad',
  90,
  'Nötkött',
  'greens mince rice',
  '',
  '40st Inlagda vinblad|500g Nötfärs|70g Rundkornigt ris|1st Lök',
  'Räkna med 35–45 blad. Ta även persilja, dill, salt och svartpeppar. Servera gärna med matsun eller yoghurt med vitlök.',
  [
    'Skölj vinbladen och riset. Blanda färsen med okokt ris, finhackad lök, örter, salt och peppar.',
    'Lägg en tesked fyllning på varje blad. Vik in sidorna och rulla ihop. Lägg tätt med skarven nedåt i en gryta. Lägg en uppochnedvänd värmetålig tallrik ovanpå.',
    'Häll i hett vatten nästan upp till översta lagret. Sjud under lock i 45–55 minuter tills riset och färsen är genomkokta.',
  ]
)
addDinner(
  3,
  'Degrosor med nötfärs',
  105,
  'Nötkött',
  'mince flour onion',
  'Vete Ägg Mjölk',
  '300g Vetemjöl|1st Ägg|0.5tsk Salt|400g Nötfärs|1st Lök|225ml Köttbuljong',
  'Även vatten, svartpeppar och smör till formen. Servera gärna med vitlöksyoghurt.',
  [
    'Knåda mjöl, ägg, 110–120 ml vatten och salt till en deg. Täck över och vila 25–30 minuter. Blanda färs, riven lök, 2 msk vatten, salt och peppar.',
    'Kavla tunt och skär i remsor på cirka 6 × 18 cm. Fördela en tunn sträng fyllning längs ena halvan. Vik på längden, rulla till rosor och nyp fast ändarna.',
    'Ställ rosorna i en smord form. Häll 200–250 ml varm buljong runt dem till en tredjedel av höjden. Täck och grädda i 190 °C i 30 minuter. Ta av täcket och grädda ytterligare 10–15 minuter tills de är gyllene och genomstekta.',
  ]
)
addDinner(
  4,
  'Armenisk ugnsbakad manti',
  110,
  'Nötkött',
  'flour garlic mince',
  'Vete Ägg Mjölk',
  '300g Vetemjöl|1st Ägg|0.5tsk Salt|350g Nötfärs|1st Lök|475ml Köttbuljong|250g Naturell yoghurt|2st Vitlöksklyftor',
  'Även vatten, svartpeppar och smör till formen. Lammfärs och kycklingbuljong är alternativ.',
  [
    'Knåda mjöl, ägg, 110–120 ml vatten och salt till en smidig deg. Täck över och vila 30 minuter. Blanda färs med riven lök, salt och peppar.',
    'Kavla tunt och skär i 4–5 cm stora kvadrater. Lägg en halv tesked fyllning i mitten. Nyp ihop ändarna till små öppna båtar.',
    'Lägg i en smord form. Grädda i 200 °C i 20–25 minuter. Häll på varm buljong till halva höjden och grädda 10–15 minuter till tills degen är mjuk och färsen genomstekt.',
    'Blanda yoghurten med 1–2 pressade vitlöksklyftor. Servera med manti och gärna sumak eller torkad mynta.',
  ]
)
addDinner(
  5,
  'Kikärtssoppa med nötkött',
  120,
  'Nötkött',
  'steak beans carrot',
  '',
  '500g Grytbitar av nöt|480g Kikärtor|1st Lök|2st Morötter|2st Potatis|2st Vitlöksklyftor|1msk Tomatpuré|1200ml Köttbuljong|1st Lagerblad',
  'Kikärtorna vägs avrunna, cirka två burkar. Även olja, salt och svartpeppar.',
  [
    'Bryn köttbitarna i olja. Tillsätt hackad lök och morötter och stek 5 minuter. Rör ner vitlök och tomatpuré och stek 1 minut.',
    'Häll i buljong eller vatten och lägg i lagerbladet. Sjud under lock 1–1½ timme tills köttet är nästan mört.',
    'Lägg i tärnad potatis och avrunna kikärtor. Sjud 15–20 minuter tills kött och potatis är mjuka. Smaka av och toppa gärna med persilja eller citron.',
  ]
)
addDinner(
  6,
  'Pumpasoppa med röda linser',
  35,
  'Vegetariskt',
  'carrot beans lemon',
  '',
  '600g Pumpa|150g Röda linser|1st Lök|2st Vitlöksklyftor|1tsk Spiskummin|0.5tsk Rökt paprikapulver|900ml Grönsaksbuljong|1msk Olja|0.5st Citron',
  'Använd skalad pumpa eller butternutpumpa och torkade linser.',
  [
    'Tärna pumpan och skölj linserna. Fräs hackad lök i olja i 5 minuter. Rör ner vitlök, spiskummin och rökt paprika och fräs 30 sekunder.',
    'Tillsätt pumpa, linser och buljong. Sjud 20–25 minuter tills allt är mjukt.',
    'Mixa slätt och smaka av med citronsaft. Späd med lite vatten om du vill.',
  ]
)
addDinner(
  7,
  'Krämig broccolisoppa',
  30,
  'Vegetariskt',
  'broccoli cream potato',
  'Mjölk',
  '500g Broccoli|1st Potatis|1st Lök|1st Vitlöksklyftor|700ml Grönsaksbuljong|150ml Grädde|1msk Smör',
  'Även salt och svartpeppar. Toppa gärna med cheddar eller krutonger.',
  [
    'Dela broccolin i buketter. Skala och tärna stammen. Fräs hackad lök och vitlök mjuka i smör.',
    'Tillsätt tärnad potatis, broccolistam och buljong. Sjud 10 minuter. Lägg i buketterna och koka 5–7 minuter till.',
    'Mixa, rör ner matlagningsgrädden och värm försiktigt. Smaka av med salt och peppar.',
  ]
)
addDinner(
  8,
  'Krämig blomkålssoppa',
  35,
  'Vegetariskt',
  'greens cream onion',
  'Mjölk',
  '650g Blomkål|1st Potatis|1st Lök|750ml Grönsaksbuljong|150ml Grädde|1msk Smör',
  'Ungefär ett ansat blomkålshuvud. Även salt, svartpeppar och en nypa muskot.',
  [
    'Fräs hackad lök i smör i 5 minuter. Lägg i blomkålsbuketter, tärnad potatis och buljong.',
    'Sjud 18–22 minuter tills grönsakerna är riktigt mjuka.',
    'Mixa slätt. Rör ner matlagningsgrädden och smaka av med salt, peppar och muskot.',
  ]
)
addDinner(
  9,
  'Zucchini- och potatissoppa',
  30,
  'Vegetariskt',
  'potato herbs lemon',
  'Mjölk',
  '600g Zucchini|1st Potatis|1st Lök|2st Vitlöksklyftor|600ml Grönsaksbuljong|100ml Grädde|1msk Olivolja|0.5st Citron',
  'Även dill eller basilika, salt och svartpeppar.',
  [
    'Fräs hackad lök och vitlök i oljan. Tillsätt tärnad potatis och buljong. Sjud 10 minuter.',
    'Lägg i hackad zucchini och sjud 8–10 minuter tills potatisen är mjuk.',
    'Mixa med en liten näve örter. Rör ner matlagningsgrädde, pressa i citron och smaka av.',
  ]
)
addDinner(
  10,
  'Georgisk bönsoppa i lobio-stil',
  30,
  'Vegetariskt',
  'beans herbs onion',
  '',
  '480g Kidneybönor|1st Lök|3st Vitlöksklyftor|1tsk Malen koriander|550ml Grönsaksbuljong|1msk Olja|1msk Rödvinsvinäger',
  'Två burkar bönor, avrunnen vikt. Även en stor näve färsk koriander och gärna ½ tsk khmeli suneli.',
  [
    'Fräs hackad lök mjuk i olja. Tillsätt vitlök och kryddor och fräs 30 sekunder.',
    'Tillsätt avrunna bönor och buljong eller vatten. Sjud 15–20 minuter.',
    'Mosa en tredjedel av bönorna mot grytans kant. Rör ner vinäger och hackad koriander. Smaka av och servera med bröd eller georgiskt majsbröd, mchadi.',
  ]
)
addDinner(
  11,
  'Potatisgratäng med nötfärs',
  55,
  'Nötkött',
  'potato mince cheese',
  'Mjölk',
  '800g Potatis|500g Nötfärs|1st Lök|400g Krossade tomater|200ml Crème fraîche|150g Riven ost',
  'Även salt, svartpeppar och paprikapulver.',
  [
    'Skiva potatisen tunt, koka 5–7 minuter och häll av vattnet.',
    'Bryn hackad lök och färs. Tillsätt tomater och kryddor och sjud 5 minuter.',
    'Varva potatis och köttfärssås i en form. Bred över crème fraîche och strö på ost. Grädda i 200 °C i 25–30 minuter tills potatisen är mjuk.',
  ]
)
addDinner(
  12,
  'Biff stroganoff',
  25,
  'Nötkött',
  'steak cream tomato',
  'Mjölk Senap',
  '500g Ryggbiff|1st Lök|1msk Tomatpuré|1tsk Dijonsenap|200ml Crème fraîche|100ml Köttbuljong',
  'Även olja, salt och svartpeppar. Servera gärna med ris eller potatismos.',
  [
    'Strimla biffen tunt tvärs över fibrerna. Bryn snabbt i olja på hög värme i omgångar och lägg åt sidan.',
    'Stek skivad lök i samma panna. Rör ner tomatpuré, senap, buljong och crème fraîche. Sjud 3–5 minuter.',
    'Lägg tillbaka köttet med stekskyn. Värm 1–2 minuter och smaka av.',
  ]
)
addDinner(
  13,
  'Ugnsstekt rostbiff',
  135,
  'Nötkött',
  'steak spice oil',
  '',
  '900g Rostbiff|1msk Olja',
  'En hel bit på 800 g–1 kg. Även salt och svartpeppar.',
  [
    'Krydda köttet. Bryn runt om i olja om du vill ha en stekyta.',
    'Stek i 125 °C med termometern i den tjockaste delen. Originalreceptet anger 60 °C för rosa kärna eller 70 °C för genomstekt. En bit på 1 kg tar cirka 1½–2 timmar beroende på form och stekgrad.',
    'Låt vila 10–15 minuter. Skär i tunna skivor tvärs över fibrerna.',
  ]
)
addDinner(
  14,
  'Armenisk khashlama',
  160,
  'Nötkött',
  'steak tomato pepper',
  '',
  '800g Högrev|2st Lök|3st Tomat|2st Paprika|500g Potatis|3st Vitlöksklyftor',
  'Även 150 ml vatten, salt, svartpeppar och persilja eller koriander. Servera gärna med lavash.',
  [
    'Varva skivad lök, stora köttbitar, hackade tomater, skivad paprika och vitlök i en tjockbottnad gryta. Krydda köttet mellan lagren och häll på vattnet.',
    'Sjud under tätt lock på låg värme i 1½–2 timmar tills köttet är nästan mört. Kontrollera ibland och tillsätt hett vatten vid behov.',
    'Lägg stora potatisbitar överst. Sjud ytterligare 25–35 minuter tills kött och potatis är mjuka. Strö över örter och servera med spadet.',
  ]
)
addDinner(
  15,
  'Ungersk gulasch på högrev',
  165,
  'Nötkött',
  'steak pepper potato',
  '',
  '700g Högrev|2st Lök|2st Vitlöksklyftor|2msk Paprikapulver|1msk Tomatpuré|600ml Köttbuljong|2st Morötter|500g Potatis|1st Paprika|2msk Olja',
  'Använd milt paprikapulver och röd paprika. Även salt, svartpeppar och gärna ½ tsk kummin.',
  [
    'Skär köttet i bitar, bryn i olja i omgångar och lägg åt sidan. Stek hackad lök i samma gryta i 8–10 minuter.',
    'Rör ner vitlök och tomatpuré och stek 1 minut. Ta från värmen, rör i paprikapulver och eventuell kummin och häll på buljongen.',
    'Lägg tillbaka köttet, krydda och sjud under lock i 1½–2 timmar tills köttet är nästan mört.',
    'Lägg i hackade morötter, potatis och paprika. Sjud 25–30 minuter tills allt är mört. Servera gärna med bröd och gräddfil.',
  ]
)
addDinner(
  16,
  'Lasagne med nötfärs',
  95,
  'Nötkött',
  'pasta tomato cheese',
  'Vete Mjölk Ägg',
  '500g Nötfärs|1st Lök|2st Vitlöksklyftor|2msk Tomatpuré|800g Krossade tomater|1tsk Oregano|40g Smör|40g Vetemjöl|500ml Mjölk|10st Lasagneplattor|150g Mozzarella',
  'För 4–6 portioner, beräknat på 5. Använd 9–12 ugnsfärdiga plattor. Även olja, salt, svartpeppar och muskot.',
  [
    'Fräs hackad lök i olja. Tillsätt vitlök och bryn färsen. Rör i tomatpuré, tomater, torkad oregano, salt och peppar. Sjud utan lock i 20 minuter.',
    'Smält smöret och vispa ner mjölet. Fräs 1 minut. Vispa i mjölken lite i taget och sjud 4–5 minuter tills såsen tjocknar. Smaka av med salt, peppar och muskot.',
    'Bred ut lite köttfärssås i en form. Varva plattor, köttfärssås och vit sås. Avsluta med vit sås och riven mozzarella.',
    'Grädda i 190 °C i 35–45 minuter tills plattorna är mjuka och ytan gyllene. Låt vila 10 minuter.',
  ],
  5
)
addDinner(
  17,
  'Grekisk moussaka',
  130,
  'Nötkött',
  'potato mince tomato',
  'Vete Mjölk Ägg',
  '2st Aubergine|500g Potatis|500g Nötfärs|1st Lök|2st Vitlöksklyftor|1msk Tomatpuré|400g Krossade tomater|0.5tsk Kanel|40g Smör|40g Vetemjöl|500ml Mjölk|1st Ägg|60g Parmesan',
  'För 4–6 portioner, beräknat på 5. Även olivolja, salt och svartpeppar. Lammfärs går också bra.',
  [
    'Skiva auberginen i 1 cm och potatisen i 5 mm tjocka skivor. Pensla med olja och krydda. Rosta i 220 °C i 20–25 minuter. Vänd efter halva tiden.',
    'Fräs lök och vitlök och bryn färsen. Rör ner tomatpuré, tomater, kanel, salt och peppar. Sjud utan lock i 20 minuter.',
    'Smält smöret och vispa ner mjölet. Fräs 1 minut. Vispa i mjölken gradvis och sjud tills såsen tjocknar. Ta från värmen, rör ner riven ost och låt svalna 5 minuter. Vispa ner lite varm sås i uppvispat ägg och sedan äggblandningen i såsen.',
    'Varva potatis, hälften av auberginen, köttfärssås och resten av auberginen. Bred på ostsåsen. Grädda i 190 °C i 35–40 minuter. Låt vila 15–20 minuter.',
  ],
  5
)
addDinner(
  18,
  'Cottage pie med potatismos',
  75,
  'Nötkött',
  'potato carrot mince',
  'Vete Mjölk',
  '500g Nötfärs|1st Lök|2st Morötter|2st Vitlöksklyftor|1msk Tomatpuré|1msk Vetemjöl|250ml Köttbuljong|100g Frysta ärtor|0.5tsk Timjan|800g Potatis|40g Smör|90ml Mjölk',
  'Även olja, salt och svartpeppar. Valfritt: 1 msk Worcestershiresås och 75 g cheddar.',
  [
    'Skala och dela mjölig potatis. Koka 15–20 minuter och häll av vattnet. Mosa med smör, 75–100 ml varm mjölk och salt.',
    'Stek hackad lök och morötter i olja i 5–7 minuter. Tillsätt vitlök och bryn färsen. Rör i tomatpuré och mjöl och stek 1 minut.',
    'Tillsätt buljong, eventuell Worcestershiresås och torkad timjan. Sjud utan lock i 10–15 minuter tills såsen tjocknat. Rör ner ärtor och smaka av.',
    'Fördela färsen i en form, bred över moset och gör ränder med en gaffel. Strö eventuellt över cheddar. Grädda i 200 °C i 20–25 minuter. Låt vila 5–10 minuter.',
  ]
)
addDinner(
  19,
  'Lax och potatis på en plåt',
  50,
  'Fisk',
  'salmon potato lemon',
  'Fisk',
  '600g Lax|800g Potatis|2msk Olja|0.5st Citron',
  'Även dill, salt och svartpeppar.',
  [
    'Skär potatisen i små klyftor. Blanda med olja och salt och rosta i 225 °C i 25–30 minuter tills den nästan är klar.',
    'Skjut potatisen åt sidan och lägg laxen på plåten. Krydda med salt, peppar och pressad citron.',
    'Tillaga ytterligare 10–15 minuter beroende på laxens tjocklek. Strö över dill.',
  ]
)
addDinner(
  20,
  'Lax i krämig dillsås',
  25,
  'Fisk',
  'salmon cream herbs',
  'Fisk Mjölk Senap',
  '600g Lax|250ml Grädde|1tsk Dijonsenap|1msk Citronsaft',
  'Även dill, salt och svartpeppar. Servera gärna med kokt potatis.',
  [
    'Lägg laxen i en ugnsform. Blanda matlagningsgrädde eller vispgrädde med senap, hackad dill, salt och peppar. Häll över laxen.',
    'Tillaga i 200 °C i 15–20 minuter beroende på filéernas tjocklek. Rör ner citronsaften i såsen före servering.',
  ]
)
addDinner(
  21,
  'Hel kyckling med citron och vitlök',
  105,
  'Kyckling',
  'chicken lemon garlic',
  '',
  '1st Hel kyckling|2msk Olja|3st Vitlöksklyftor|0.5st Citron|1tsk Paprikapulver',
  'En hel kyckling på 1,4–1,6 kg. Även salt och svartpeppar.',
  [
    'Torka kycklingen och gnid in den med olja, pressad vitlök, paprika, salt och peppar. Lägg citronen inuti.',
    'Stek med bröstet uppåt i 200 °C i cirka 65–85 minuter. Kontrollera att temperaturen är 82 °C i lårets tjockaste del, nära benet utan att termometern vidrör det.',
    'Låt vila i 10 minuter innan du skär upp kycklingen.',
  ]
)
addDinner(
  22,
  'Uzbekisk plov med kyckling',
  60,
  'Kyckling',
  'rice chicken carrot',
  '',
  '600g Kycklinglårfilé|350g Ris|400g Morötter|1st Lök|1st Hel vitlök|3msk Olja|1.5tsk Hel spiskummin',
  'Använd långkornigt ris, en stor lök och 1–2 tsk spiskummin. Även salt och hett vatten.',
  [
    'Skölj riset. Stek skivad lök och kycklingbitar i olja i en tjockbottnad gryta. Lägg i strimlade morötter och stek i 5–7 minuter.',
    'Tillsätt spiskummin, salt och 2 dl hett vatten. Sjud 10 minuter.',
    'Fördela riset jämnt över kycklingen. Tryck ner det hela vitlökshuvudet i mitten. Häll på hett vatten så att det står 1 cm över riset. Koka utan lock tills vattnet sjunkit under risets yta.',
    'Täck med lock, sänk värmen och koka 15–20 minuter. Stäng av värmen och vila 10 minuter. Blanda försiktigt.',
  ]
)
addDinner(
  23,
  'Krämig kyckling med champinjoner',
  30,
  'Kyckling',
  'mushroom chicken cream',
  'Mjölk',
  '600g Kycklinglårfilé|250g Champinjoner|1st Lök|2st Vitlöksklyftor|250ml Grädde|100ml Kycklingbuljong',
  'Även olja, salt och svartpeppar. Servera med pasta, ris eller potatismos.',
  [
    'Skär kycklingen i bitar, bryn i lite olja och lägg åt sidan.',
    'Stek skivade champinjoner tills vätskan kokat bort. Tillsätt hackad lök och vitlök och fräs mjukt. Häll på grädde och buljong.',
    'Lägg tillbaka kycklingen och sjud 8–12 minuter tills den är genomstekt och såsen tjocknat. Smaka av.',
  ]
)
addDinner(
  24,
  'Krämig kycklingcurry',
  30,
  'Kyckling',
  'chicken spice pepper',
  'Mjölk',
  '600g Kycklinglårfilé|1st Lök|2st Vitlöksklyftor|1msk Mild gul curry|250ml Grädde|100ml Kycklingbuljong|1msk Olja',
  'Även salt och svartpeppar. Kycklingbröst går också bra. Valfritt: röd paprika och citron. Servera gärna med basmatiris.',
  [
    'Skär kycklingen i munsbitar. Salta och peppra. Hetta upp olja, bryn kycklingen och lägg åt sidan.',
    'Stek hackad lök och eventuell strimlad paprika i samma panna i 4–5 minuter. Tillsätt finhackad vitlök och curry och fräs i 30 sekunder.',
    'Häll i matlagningsgrädde och buljong. Lägg tillbaka kycklingen med stekskyn. Sjud försiktigt i 8–12 minuter tills kycklingen är genomstekt och såsen täcker en sked.',
    'Smaka av och tillsätt gärna lite pressad citron.',
  ]
)
