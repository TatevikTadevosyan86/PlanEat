const dinnerCatalog = {}
const offlineRecipes = [
  {
    "id": 0,
    "title": "Kycklingtacos",
    "minutes": 10,
    "group": "Kyckling",
    "servings": 4,
    "items": [
      {
        "name": "Kyckling",
        "q": 500,
        "unit": "g"
      },
      {
        "name": "Tortillabröd",
        "q": 8,
        "unit": "st"
      },
      {
        "name": "Sallad",
        "q": 160,
        "unit": "g"
      },
      {
        "name": "Salsa",
        "q": 160,
        "unit": "g"
      }
    ],
    "steps": [
      "Skär kycklingen i jämna bitar. Krydda milt och genomstek i omgångar.",
      "Värm bröden. Fyll med kyckling, sallad och salsa."
    ],
    "allergens": [
      "Vete"
    ],
    "notes": "",
    "photo": "recipes/chicken_tacos.png"
  },
  {
    "id": 1,
    "title": "Pasta med köttbullar",
    "minutes": 15,
    "group": "Nötkött",
    "servings": 4,
    "items": [
      {
        "name": "Nötfärs",
        "q": 500,
        "unit": "g"
      },
      {
        "name": "Pasta",
        "q": 360,
        "unit": "g"
      },
      {
        "name": "Tomatsås",
        "q": 400,
        "unit": "g"
      }
    ],
    "steps": [
      "Koka pastan.",
      "Blanda nötfärsen med lite salt och peppar. Rulla små jämnstora bollar. Bryn runt om och genomstek. Värm köttbullarna i tomatsåsen.",
      "Blanda med pastan."
    ],
    "allergens": [
      "Vete",
      "Mjölk",
      "Ägg"
    ],
    "notes": "",
    "photo": "recipes/meatball_pasta.png"
  },
  {
    "id": 2,
    "title": "Kyckling med ris",
    "minutes": 15,
    "group": "Kyckling",
    "servings": 4,
    "items": [
      {
        "name": "Kyckling",
        "q": 500,
        "unit": "g"
      },
      {
        "name": "Ris",
        "q": 300,
        "unit": "g"
      },
      {
        "name": "Morötter",
        "q": 240,
        "unit": "g"
      }
    ],
    "steps": [
      "Koka riset.",
      "Skär kycklingen i jämna bitar. Krydda milt och genomstek i omgångar.",
      "Servera med rivna morötter."
    ],
    "allergens": [],
    "notes": "",
    "photo": "recipes/Chicken_Rice_Bowl.png"
  },
  {
    "id": 3,
    "title": "Tomatpasta",
    "minutes": 15,
    "group": "Vegetariskt",
    "servings": 4,
    "items": [
      {
        "name": "Vegansk pasta",
        "q": 360,
        "unit": "g"
      },
      {
        "name": "Vegansk tomatsås",
        "q": 400,
        "unit": "g"
      },
      {
        "name": "Basilika",
        "q": 20,
        "unit": "g"
      }
    ],
    "steps": [
      "Koka äggfri pasta enligt paketet.",
      "Blanda med varm vegansk tomatsås och basilika."
    ],
    "allergens": [
      "Vete"
    ],
    "notes": "",
    "photo": "recipes/tomato_pasta.png",
    "vegan": true
  },
  {
    "id": 4,
    "title": "Grönsakssoppa",
    "minutes": 25,
    "group": "Vegetariskt",
    "servings": 4,
    "items": [
      {
        "name": "Morötter",
        "q": 320,
        "unit": "g"
      },
      {
        "name": "Potatis",
        "q": 600,
        "unit": "g"
      },
      {
        "name": "Lök",
        "q": 120,
        "unit": "g"
      }
    ],
    "steps": [
      "Skala och tärna grönsakerna.",
      "Koka i vatten tills de är mjuka och mixa."
    ],
    "allergens": [],
    "notes": "",
    "photo": "recipes/vegetable_soup.png",
    "vegan": true
  },
  {
    "id": 5,
    "title": "Kycklingpasta",
    "minutes": 15,
    "group": "Kyckling",
    "servings": 4,
    "items": [
      {
        "name": "Kyckling",
        "q": 500,
        "unit": "g"
      },
      {
        "name": "Pasta",
        "q": 360,
        "unit": "g"
      },
      {
        "name": "Grädde",
        "q": 300,
        "unit": "ml"
      }
    ],
    "steps": [
      "Koka pastan.",
      "Skär kycklingen i jämna bitar. Krydda milt och genomstek i omgångar. Värm kycklingen i grädde.",
      "Vänd ner pastan."
    ],
    "allergens": [
      "Vete",
      "Mjölk"
    ],
    "notes": "",
    "photo": "recipes/chicken_pasta.png"
  },
  {
    "id": 6,
    "title": "Hamburgare",
    "minutes": 10,
    "group": "Nötkött",
    "servings": 4,
    "items": [
      {
        "name": "Nötfärs",
        "q": 500,
        "unit": "g"
      },
      {
        "name": "Hamburgerbröd",
        "q": 4,
        "unit": "st"
      },
      {
        "name": "Sallad",
        "q": 120,
        "unit": "g"
      },
      {
        "name": "Tomat",
        "q": 200,
        "unit": "g"
      }
    ],
    "steps": [
      "Forma en platt biff per portion. Salta, peppra och stek på båda sidor tills biffarna är genomstekta.",
      "Rosta brödet och lägg ihop med sallad och skivad tomat."
    ],
    "allergens": [
      "Vete",
      "Sesam",
      "Mjölk",
      "Ägg"
    ],
    "notes": "",
    "photo": "recipes/dinner-6.webp",
    "cuisine": "USA"
  },
  {
    "id": 7,
    "title": "Tacos med nötfärs",
    "minutes": 10,
    "group": "Nötkött",
    "servings": 4,
    "items": [
      {
        "name": "Nötfärs",
        "q": 500,
        "unit": "g"
      },
      {
        "name": "Tortillabröd",
        "q": 8,
        "unit": "st"
      },
      {
        "name": "Sallad",
        "q": 160,
        "unit": "g"
      },
      {
        "name": "Salsa",
        "q": 160,
        "unit": "g"
      },
      {
        "name": "Tacokrydda",
        "q": 20,
        "unit": "g"
      }
    ],
    "steps": [
      "Smula nötfärsen i en varm panna. Genomstek, blanda ner tacokrydda och en skvätt vatten och låt puttra.",
      "Värm tortillabröden.",
      "Fyll med färs, sallad och salsa."
    ],
    "allergens": [
      "Vete"
    ],
    "notes": "",
    "photo": "recipes/tacos.png",
    "reuse": {
      "name": "Stekt nötfärs",
      "grams": 100,
      "steps": [
        "Värm den stekta färsen ordentligt med tacokrydda och lite vatten.",
        "Värm tortillabröden.",
        "Fyll med färs, sallad och salsa."
      ]
    }
  },
  {
    "id": 8,
    "title": "Pasta med fläskkött",
    "minutes": 15,
    "group": "Fläskkött",
    "servings": 4,
    "items": [
      {
        "name": "Fläskfärs",
        "q": 500,
        "unit": "g"
      },
      {
        "name": "Pasta",
        "q": 360,
        "unit": "g"
      },
      {
        "name": "Tomatsås",
        "q": 400,
        "unit": "g"
      }
    ],
    "steps": [
      "Koka pastan.",
      "Smula och genomstek fläskfärsen. Tillsätt tomatsås och låt puttra ihop.",
      "Blanda och servera."
    ],
    "allergens": [
      "Vete"
    ],
    "notes": "",
    "photo": "recipes/spaghetti_bolognese.png"
  },
  {
    "id": 9,
    "title": "Stekt ris med grönsaker",
    "minutes": 25,
    "group": "Vegetariskt",
    "servings": 4,
    "items": [
      {
        "name": "Ris",
        "q": 300,
        "unit": "g"
      },
      {
        "name": "Morötter",
        "q": 320,
        "unit": "g"
      },
      {
        "name": "Lök",
        "q": 120,
        "unit": "g"
      }
    ],
    "steps": [
      "Koka riset.",
      "Stek hackad lök och rivna morötter. Blanda ner riset och stek tills det fått färg."
    ],
    "allergens": [],
    "notes": "",
    "photo": "recipes/fried_rice.png",
    "vegan": true,
    "cuisine": "Kina"
  },
  {
    "id": 10,
    "title": "Kycklingsoppa",
    "minutes": 25,
    "group": "Kyckling",
    "servings": 4,
    "items": [
      {
        "name": "Kyckling",
        "q": 500,
        "unit": "g"
      },
      {
        "name": "Potatis",
        "q": 400,
        "unit": "g"
      },
      {
        "name": "Morötter",
        "q": 240,
        "unit": "g"
      },
      {
        "name": "Lök",
        "q": 120,
        "unit": "g"
      }
    ],
    "steps": [
      "Koka tärnad potatis, lök och morötter i lättsaltat vatten tills de är mjuka.",
      "Skär kycklingen i jämna bitar. Krydda milt och genomstek i omgångar."
    ],
    "allergens": [],
    "notes": "",
    "photo": "recipes/chicken_soup.png"
  },
  {
    "title": "Hemgjorda pelmeni",
    "minutes": 95,
    "group": "Nötkött",
    "icons": [
      "flour",
      "mince",
      "eggs"
    ],
    "allergens": [
      "Vete",
      "Ägg"
    ],
    "items": [
      {
        "name": "Vetemjöl",
        "q": 350,
        "unit": "g",
        "measure": null
      },
      {
        "name": "Ägg",
        "q": 1,
        "unit": "st",
        "measure": null
      },
      {
        "name": "Salt",
        "q": 2.5,
        "unit": "ml",
        "measure": "tsk"
      },
      {
        "name": "Nötfärs",
        "q": 450,
        "unit": "g",
        "measure": null
      },
      {
        "name": "Lök",
        "q": 1,
        "unit": "st",
        "measure": null
      }
    ],
    "notes": "Även vatten, salt och svartpeppar. Servera gärna med gräddfil.",
    "steps": [
      "Knåda mjöl, 1,5 dl vatten, ägg och salt till en smidig deg. Täck över och låt vila i 30 minuter.",
      "Blanda färsen med finriven lök, 2 msk kallt vatten, salt och peppar. Kavla degen tunt och stansa ut rundlar.",
      "Lägg en tesked fyllning på varje rundel. Vik ihop, nyp igen och för ihop hörnen.",
      "Koka i omgångar i saltat vatten. Låt koka 4–5 minuter efter att de flutit upp, tills färsen är genomkokt."
    ],
    "servings": 4,
    "id": 100001,
    "photo": "recipes/dinner-100001.webp"
  },
  {
    "title": "Armenisk tolma i vinblad",
    "minutes": 90,
    "group": "Nötkött",
    "icons": [
      "greens",
      "mince",
      "rice"
    ],
    "allergens": [],
    "items": [
      {
        "name": "Inlagda vinblad",
        "q": 40,
        "unit": "st",
        "measure": null
      },
      {
        "name": "Nötfärs",
        "q": 500,
        "unit": "g",
        "measure": null
      },
      {
        "name": "Rundkornigt ris",
        "q": 70,
        "unit": "g",
        "measure": null
      },
      {
        "name": "Lök",
        "q": 1,
        "unit": "st",
        "measure": null
      }
    ],
    "notes": "Räkna med 35–45 blad. Ta även persilja, dill, salt och svartpeppar. Servera gärna med matsun eller yoghurt med vitlök.",
    "steps": [
      "Skölj vinbladen och riset. Blanda färsen med okokt ris, finhackad lök, örter, salt och peppar.",
      "Lägg en tesked fyllning på varje blad. Vik in sidorna och rulla ihop. Lägg tätt med skarven nedåt i en gryta. Lägg en uppochnedvänd värmetålig tallrik ovanpå.",
      "Häll i hett vatten nästan upp till översta lagret. Sjud under lock i 45–55 minuter tills riset och färsen är genomkokta."
    ],
    "servings": 4,
    "id": 100002,
    "photo": "recipes/dinner-100002.webp"
  },
  {
    "title": "Degrosor med nötfärs",
    "minutes": 105,
    "group": "Nötkött",
    "icons": [
      "mince",
      "flour",
      "onion"
    ],
    "allergens": [
      "Vete",
      "Ägg",
      "Mjölk"
    ],
    "items": [
      {
        "name": "Vetemjöl",
        "q": 300,
        "unit": "g",
        "measure": null
      },
      {
        "name": "Ägg",
        "q": 1,
        "unit": "st",
        "measure": null
      },
      {
        "name": "Salt",
        "q": 2.5,
        "unit": "ml",
        "measure": "tsk"
      },
      {
        "name": "Nötfärs",
        "q": 400,
        "unit": "g",
        "measure": null
      },
      {
        "name": "Lök",
        "q": 1,
        "unit": "st",
        "measure": null
      },
      {
        "name": "Köttbuljong",
        "q": 225,
        "unit": "ml",
        "measure": null
      }
    ],
    "notes": "Även vatten, svartpeppar och smör till formen. Servera gärna med vitlöksyoghurt.",
    "steps": [
      "Knåda mjöl, ägg, 110–120 ml vatten och salt till en deg. Täck över och vila 25–30 minuter. Blanda färs, riven lök, 2 msk vatten, salt och peppar.",
      "Kavla tunt och skär i remsor på cirka 6 × 18 cm. Fördela en tunn sträng fyllning längs ena halvan. Vik på längden, rulla till rosor och nyp fast ändarna.",
      "Ställ rosorna i en smord form. Häll 200–250 ml varm buljong runt dem till en tredjedel av höjden. Täck och grädda i 190 °C i 30 minuter. Ta av täcket och grädda ytterligare 10–15 minuter tills de är gyllene och genomstekta."
    ],
    "servings": 4,
    "id": 100003,
    "photo": "recipes/dinner-100003.webp",
    "prep": {
      "index": 16,
      "label": "Degrosor",
      "count": 5,
      "how": "Knåda mjöl, ägg och lite vatten till en smidig deg. Låt vila 20 minuter. Blanda färsen med riven lök och salt. Kavla ut degen, skär remsor och fördela fyllningen tunt. Vik och rulla till rosor. Ställ i en form med lite vatten i botten och täck. Grädda i 190 °C tills färsen är helt genomstekt, cirka 40 minuter.",
      "steps": [
        "Lägg de tillagade degrosorna i en vid kastrull och häll i buljongen.",
        "Sjud under lock tills fyllningen är genomvarm. Servera med den varma buljongen."
      ],
      "minutes": 15
    }
  },
  {
    "title": "Armenisk ugnsbakad manti",
    "minutes": 110,
    "group": "Nötkött",
    "icons": [
      "flour",
      "garlic",
      "mince"
    ],
    "allergens": [
      "Vete",
      "Ägg",
      "Mjölk"
    ],
    "items": [
      {
        "name": "Vetemjöl",
        "q": 300,
        "unit": "g",
        "measure": null
      },
      {
        "name": "Ägg",
        "q": 1,
        "unit": "st",
        "measure": null
      },
      {
        "name": "Salt",
        "q": 2.5,
        "unit": "ml",
        "measure": "tsk"
      },
      {
        "name": "Nötfärs",
        "q": 350,
        "unit": "g",
        "measure": null
      },
      {
        "name": "Lök",
        "q": 1,
        "unit": "st",
        "measure": null
      },
      {
        "name": "Köttbuljong",
        "q": 475,
        "unit": "ml",
        "measure": null
      },
      {
        "name": "Naturell yoghurt",
        "q": 250,
        "unit": "g",
        "measure": null
      },
      {
        "name": "Vitlöksklyftor",
        "q": 2,
        "unit": "st",
        "measure": null
      }
    ],
    "notes": "Även vatten, svartpeppar och smör till formen. Lammfärs och kycklingbuljong är alternativ.",
    "steps": [
      "Knåda mjöl, ägg, 110–120 ml vatten och salt till en smidig deg. Täck över och vila 30 minuter. Blanda färs med riven lök, salt och peppar.",
      "Kavla tunt och skär i 4–5 cm stora kvadrater. Lägg en halv tesked fyllning i mitten. Nyp ihop ändarna till små öppna båtar.",
      "Lägg i en smord form. Grädda i 200 °C i 20–25 minuter. Häll på varm buljong till halva höjden och grädda 10–15 minuter till tills degen är mjuk och färsen genomstekt.",
      "Blanda yoghurten med 1–2 pressade vitlöksklyftor. Servera med manti och gärna sumak eller torkad mynta."
    ],
    "servings": 4,
    "id": 100004,
    "photo": "recipes/dinner-100004.webp"
  },
  {
    "title": "Kikärtssoppa med nötkött",
    "minutes": 120,
    "group": "Nötkött",
    "icons": [
      "steak",
      "beans",
      "carrot"
    ],
    "allergens": [],
    "items": [
      {
        "name": "Grytbitar av nöt",
        "q": 500,
        "unit": "g",
        "measure": null
      },
      {
        "name": "Kikärtor",
        "q": 480,
        "unit": "g",
        "measure": null
      },
      {
        "name": "Lök",
        "q": 1,
        "unit": "st",
        "measure": null
      },
      {
        "name": "Morötter",
        "q": 2,
        "unit": "st",
        "measure": null
      },
      {
        "name": "Potatis",
        "q": 2,
        "unit": "st",
        "measure": null
      },
      {
        "name": "Vitlöksklyftor",
        "q": 2,
        "unit": "st",
        "measure": null
      },
      {
        "name": "Tomatpuré",
        "q": 15,
        "unit": "ml",
        "measure": "msk"
      },
      {
        "name": "Köttbuljong",
        "q": 1200,
        "unit": "ml",
        "measure": null
      },
      {
        "name": "Lagerblad",
        "q": 1,
        "unit": "st",
        "measure": null
      }
    ],
    "notes": "Kikärtorna vägs avrunna, cirka två burkar. Även olja, salt och svartpeppar.",
    "steps": [
      "Bryn köttbitarna i olja. Tillsätt hackad lök och morötter och stek 5 minuter. Rör ner vitlök och tomatpuré och stek 1 minut.",
      "Häll i buljong eller vatten och lägg i lagerbladet. Sjud under lock 1–1½ timme tills köttet är nästan mört.",
      "Lägg i tärnad potatis och avrunna kikärtor. Sjud 15–20 minuter tills kött och potatis är mjuka. Smaka av och toppa gärna med persilja eller citron."
    ],
    "servings": 4,
    "id": 100005,
    "photo": "recipes/dinner-100005.webp",
    "reuse": {
      "name": "Ugnsstekt nötkött",
      "grams": 100,
      "steps": [
        "Fräs lök och morötter. Tillsätt vitlök och tomatpuré.",
        "Tillsätt buljong, lagerblad, tärnad potatis och avrunna kikärtor. Sjud tills potatisen är mjuk.",
        "Tärna det ugnsstekta nötköttet och värm det ordentligt i soppan."
      ]
    }
  },
  {
    "title": "Pumpasoppa med röda linser",
    "minutes": 35,
    "group": "Vegetariskt",
    "icons": [
      "carrot",
      "beans",
      "lemon"
    ],
    "allergens": [],
    "items": [
      {
        "name": "Pumpa",
        "q": 600,
        "unit": "g",
        "measure": null
      },
      {
        "name": "Röda linser",
        "q": 150,
        "unit": "g",
        "measure": null
      },
      {
        "name": "Lök",
        "q": 1,
        "unit": "st",
        "measure": null
      },
      {
        "name": "Vitlöksklyftor",
        "q": 2,
        "unit": "st",
        "measure": null
      },
      {
        "name": "Spiskummin",
        "q": 5,
        "unit": "ml",
        "measure": "tsk"
      },
      {
        "name": "Rökt paprikapulver",
        "q": 2.5,
        "unit": "ml",
        "measure": "tsk"
      },
      {
        "name": "Vegansk grönsaksbuljong",
        "q": 900,
        "unit": "ml",
        "measure": null
      },
      {
        "name": "Olja",
        "q": 15,
        "unit": "ml",
        "measure": "msk"
      },
      {
        "name": "Citron",
        "q": 0.5,
        "unit": "st",
        "measure": null
      }
    ],
    "notes": "Använd skalad pumpa eller butternutpumpa och torkade linser.",
    "steps": [
      "Tärna pumpan och skölj linserna. Fräs hackad lök i olja i 5 minuter. Rör ner vitlök, spiskummin och rökt paprika och fräs 30 sekunder.",
      "Tillsätt pumpa, linser och buljong. Sjud 20–25 minuter tills allt är mjukt.",
      "Mixa slätt och smaka av med citronsaft. Späd med lite vatten om du vill."
    ],
    "servings": 4,
    "id": 100006,
    "photo": "recipes/dinner-100006.webp",
    "vegan": true
  },
  {
    "title": "Krämig broccolisoppa",
    "minutes": 30,
    "group": "Vegetariskt",
    "icons": [
      "broccoli",
      "cream",
      "potato"
    ],
    "allergens": [
      "Mjölk"
    ],
    "items": [
      {
        "name": "Broccoli",
        "q": 500,
        "unit": "g",
        "measure": null
      },
      {
        "name": "Potatis",
        "q": 1,
        "unit": "st",
        "measure": null
      },
      {
        "name": "Lök",
        "q": 1,
        "unit": "st",
        "measure": null
      },
      {
        "name": "Vitlöksklyftor",
        "q": 1,
        "unit": "st",
        "measure": null
      },
      {
        "name": "Grönsaksbuljong",
        "q": 700,
        "unit": "ml",
        "measure": null
      },
      {
        "name": "Grädde",
        "q": 150,
        "unit": "ml",
        "measure": null
      },
      {
        "name": "Smör",
        "q": 15,
        "unit": "ml",
        "measure": "msk"
      }
    ],
    "notes": "Även salt och svartpeppar. Toppa gärna med cheddar eller krutonger.",
    "steps": [
      "Dela broccolin i buketter. Skala och tärna stammen. Fräs hackad lök och vitlök mjuka i smör.",
      "Tillsätt tärnad potatis, broccolistam och buljong. Sjud 10 minuter. Lägg i buketterna och koka 5–7 minuter till.",
      "Mixa, rör ner matlagningsgrädden och värm försiktigt. Smaka av med salt och peppar."
    ],
    "servings": 4,
    "id": 100007,
    "photo": "recipes/dinner-100007.webp"
  },
  {
    "title": "Krämig blomkålssoppa",
    "minutes": 35,
    "group": "Vegetariskt",
    "icons": [
      "greens",
      "cream",
      "onion"
    ],
    "allergens": [
      "Mjölk"
    ],
    "items": [
      {
        "name": "Blomkål",
        "q": 650,
        "unit": "g",
        "measure": null
      },
      {
        "name": "Potatis",
        "q": 1,
        "unit": "st",
        "measure": null
      },
      {
        "name": "Lök",
        "q": 1,
        "unit": "st",
        "measure": null
      },
      {
        "name": "Grönsaksbuljong",
        "q": 750,
        "unit": "ml",
        "measure": null
      },
      {
        "name": "Grädde",
        "q": 150,
        "unit": "ml",
        "measure": null
      },
      {
        "name": "Smör",
        "q": 15,
        "unit": "ml",
        "measure": "msk"
      }
    ],
    "notes": "Ungefär ett ansat blomkålshuvud. Även salt, svartpeppar och en nypa muskot.",
    "steps": [
      "Fräs hackad lök i smör i 5 minuter. Lägg i blomkålsbuketter, tärnad potatis och buljong.",
      "Sjud 18–22 minuter tills grönsakerna är riktigt mjuka.",
      "Mixa slätt. Rör ner matlagningsgrädden och smaka av med salt, peppar och muskot."
    ],
    "servings": 4,
    "id": 100008,
    "photo": "recipes/dinner-100008.webp"
  },
  {
    "title": "Zucchini- och potatissoppa",
    "minutes": 30,
    "group": "Vegetariskt",
    "icons": [
      "potato",
      "herbs",
      "lemon"
    ],
    "allergens": [
      "Mjölk"
    ],
    "items": [
      {
        "name": "Zucchini",
        "q": 600,
        "unit": "g",
        "measure": null
      },
      {
        "name": "Potatis",
        "q": 1,
        "unit": "st",
        "measure": null
      },
      {
        "name": "Lök",
        "q": 1,
        "unit": "st",
        "measure": null
      },
      {
        "name": "Vitlöksklyftor",
        "q": 2,
        "unit": "st",
        "measure": null
      },
      {
        "name": "Grönsaksbuljong",
        "q": 600,
        "unit": "ml",
        "measure": null
      },
      {
        "name": "Grädde",
        "q": 100,
        "unit": "ml",
        "measure": null
      },
      {
        "name": "Olivolja",
        "q": 15,
        "unit": "ml",
        "measure": "msk"
      },
      {
        "name": "Citron",
        "q": 0.5,
        "unit": "st",
        "measure": null
      }
    ],
    "notes": "Även dill eller basilika, salt och svartpeppar.",
    "steps": [
      "Fräs hackad lök och vitlök i oljan. Tillsätt tärnad potatis och buljong. Sjud 10 minuter.",
      "Lägg i hackad zucchini och sjud 8–10 minuter tills potatisen är mjuk.",
      "Mixa med en liten näve örter. Rör ner matlagningsgrädde, pressa i citron och smaka av."
    ],
    "servings": 4,
    "id": 100009,
    "photo": "recipes/dinner-100009.webp"
  },
  {
    "title": "Georgisk bönsoppa i lobio-stil",
    "minutes": 30,
    "group": "Vegetariskt",
    "icons": [
      "beans",
      "herbs",
      "onion"
    ],
    "allergens": [],
    "items": [
      {
        "name": "Kidneybönor",
        "q": 480,
        "unit": "g",
        "measure": null
      },
      {
        "name": "Lök",
        "q": 1,
        "unit": "st",
        "measure": null
      },
      {
        "name": "Vitlöksklyftor",
        "q": 3,
        "unit": "st",
        "measure": null
      },
      {
        "name": "Malen koriander",
        "q": 5,
        "unit": "ml",
        "measure": "tsk"
      },
      {
        "name": "Vegansk grönsaksbuljong",
        "q": 550,
        "unit": "ml",
        "measure": null
      },
      {
        "name": "Olja",
        "q": 15,
        "unit": "ml",
        "measure": "msk"
      },
      {
        "name": "Rödvinsvinäger",
        "q": 15,
        "unit": "ml",
        "measure": "msk"
      }
    ],
    "notes": "Två burkar bönor, avrunnen vikt. Även en stor näve färsk koriander och gärna ½ tsk khmeli suneli.",
    "steps": [
      "Fräs hackad lök mjuk i olja. Tillsätt vitlök och kryddor och fräs 30 sekunder.",
      "Tillsätt avrunna bönor och vegansk grönsaksbuljong eller vatten. Sjud 15–20 minuter.",
      "Mosa en tredjedel av bönorna mot grytans kant. Rör ner vinäger och hackad koriander. Smaka av och servera gärna med veganskt majsbröd."
    ],
    "servings": 4,
    "id": 100010,
    "photo": "recipes/dinner-100010.webp",
    "vegan": true,
    "cuisine": "Georgien"
  },
  {
    "title": "Potatisgratäng med nötfärs",
    "minutes": 55,
    "group": "Nötkött",
    "icons": [
      "potato",
      "mince",
      "cheese"
    ],
    "allergens": [
      "Mjölk"
    ],
    "items": [
      {
        "name": "Potatis",
        "q": 800,
        "unit": "g",
        "measure": null
      },
      {
        "name": "Nötfärs",
        "q": 500,
        "unit": "g",
        "measure": null
      },
      {
        "name": "Lök",
        "q": 1,
        "unit": "st",
        "measure": null
      },
      {
        "name": "Krossade tomater",
        "q": 400,
        "unit": "g",
        "measure": null
      },
      {
        "name": "Crème fraîche",
        "q": 200,
        "unit": "ml",
        "measure": null
      },
      {
        "name": "Riven ost",
        "q": 150,
        "unit": "g",
        "measure": null
      }
    ],
    "notes": "Även salt, svartpeppar och paprikapulver.",
    "steps": [
      "Skiva potatisen tunt, koka 5–7 minuter och häll av vattnet.",
      "Bryn hackad lök och färs. Tillsätt tomater och kryddor och sjud 5 minuter.",
      "Varva potatis och köttfärssås i en form. Bred över crème fraîche och strö på ost. Grädda i 200 °C i 25–30 minuter tills potatisen är mjuk."
    ],
    "servings": 4,
    "id": 100011,
    "photo": "recipes/dinner-100011.webp"
  },
  {
    "title": "Biff stroganoff med ris",
    "minutes": 25,
    "group": "Nötkött",
    "icons": [
      "steak",
      "cream",
      "tomato"
    ],
    "allergens": [
      "Mjölk",
      "Senap"
    ],
    "items": [
      {
        "name": "Ryggbiff",
        "q": 500,
        "unit": "g",
        "measure": null
      },
      {
        "name": "Lök",
        "q": 1,
        "unit": "st",
        "measure": null
      },
      {
        "name": "Tomatpuré",
        "q": 15,
        "unit": "ml",
        "measure": "msk"
      },
      {
        "name": "Dijonsenap",
        "q": 5,
        "unit": "ml",
        "measure": "tsk"
      },
      {
        "name": "Crème fraîche",
        "q": 200,
        "unit": "ml",
        "measure": null
      },
      {
        "name": "Köttbuljong",
        "q": 100,
        "unit": "ml",
        "measure": null
      },
      {
        "name": "Olja",
        "q": 15,
        "unit": "ml",
        "measure": "msk"
      },
      {
        "name": "Ris",
        "q": 280,
        "unit": "g",
        "measure": null
      }
    ],
    "notes": "Smaka av med salt och svartpeppar.",
    "steps": [
      "Koka riset enligt anvisningen på förpackningen. Låt det vila under lock medan du gör klart resten.",
      "Strimla biffen tunt tvärs över fibrerna. Bryn snabbt i olja på hög värme i omgångar och lägg åt sidan.",
      "Stek skivad lök i samma panna. Rör ner tomatpuré, senap, buljong och crème fraîche. Sjud 3–5 minuter.",
      "Lägg tillbaka köttet med stekskyn. Värm 1–2 minuter och smaka av."
    ],
    "servings": 4,
    "id": 100012,
    "photo": "recipes/dinner-100012.webp",
    "reuse": {
      "name": "Ugnsstekt nötkött",
      "grams": 100,
      "steps": [
        "Koka riset enligt anvisningen på förpackningen. Låt det vila under lock medan du gör klart resten.",
        "Skär det ugnsstekta nötköttet tunt tvärs över fibrerna.",
        "Stek skivad lök i oljan. Rör ner tomatpuré, senap, buljong och crème fraîche. Sjud 3–5 minuter.",
        "Lägg ner strimlorna och värm försiktigt tills allt är genomvarmt."
      ]
    }
  },
  {
    "title": "Ugnsstekt rostbiff med kokt potatis",
    "minutes": 135,
    "group": "Nötkött",
    "icons": [
      "steak",
      "spice",
      "oil"
    ],
    "allergens": [],
    "items": [
      {
        "name": "Rostbiff",
        "q": 900,
        "unit": "g",
        "measure": null
      },
      {
        "name": "Olja",
        "q": 15,
        "unit": "ml",
        "measure": "msk"
      },
      {
        "name": "Haricots verts",
        "q": 300,
        "unit": "g",
        "measure": null
      },
      {
        "name": "Potatis",
        "q": 800,
        "unit": "g",
        "measure": null
      }
    ],
    "notes": "Använd en hel bit rostbiff. Smaka av med salt och svartpeppar.",
    "steps": [
      "Krydda köttet. Bryn runt om i olja om du vill ha en stekyta.",
      "Stek i 125 °C med termometern i den tjockaste delen. Originalreceptet anger 60 °C för rosa kärna eller 70 °C för genomstekt. En bit på 1 kg tar cirka 1½–2 timmar beroende på form och stekgrad.",
      "När cirka 20 minuter återstår av stektiden, börja med potatisen. Skala potatisen, dela den i jämnstora bitar och koka i lättsaltat vatten tills den är mjuk, cirka 15–20 minuter. Häll av vattnet.",
      "Låt rostbiffen vila i 10–15 minuter. Koka under tiden haricots verts enligt anvisningen på förpackningen. Häll av och servera bönorna med tunt skivad rostbiff och tillbehöret."
    ],
    "servings": 4,
    "id": 100013,
    "photo": "recipes/dinner-100013.webp"
  },
  {
    "title": "Armenisk khashlama",
    "minutes": 160,
    "group": "Nötkött",
    "icons": [
      "steak",
      "tomato",
      "pepper"
    ],
    "allergens": [],
    "items": [
      {
        "name": "Högrev",
        "q": 800,
        "unit": "g",
        "measure": null
      },
      {
        "name": "Lök",
        "q": 2,
        "unit": "st",
        "measure": null
      },
      {
        "name": "Tomat",
        "q": 3,
        "unit": "st",
        "measure": null
      },
      {
        "name": "Paprika",
        "q": 2,
        "unit": "st",
        "measure": null
      },
      {
        "name": "Potatis",
        "q": 500,
        "unit": "g",
        "measure": null
      },
      {
        "name": "Vitlöksklyftor",
        "q": 3,
        "unit": "st",
        "measure": null
      }
    ],
    "notes": "Även 150 ml vatten, salt, svartpeppar och persilja eller koriander. Servera gärna med lavash.",
    "steps": [
      "Varva skivad lök, stora köttbitar, hackade tomater, skivad paprika och vitlök i en tjockbottnad gryta. Krydda köttet mellan lagren och häll på vattnet.",
      "Sjud under tätt lock på låg värme i 1½–2 timmar tills köttet är nästan mört. Kontrollera ibland och tillsätt hett vatten vid behov.",
      "Lägg stora potatisbitar överst. Sjud ytterligare 25–35 minuter tills kött och potatis är mjuka. Strö över örter och servera med spadet."
    ],
    "servings": 4,
    "id": 100014,
    "photo": "recipes/dinner-100014.webp",
    "reuse": {
      "name": "Ugnsstekt nötkött",
      "grams": 100,
      "steps": [
        "Varva lök, tomat, paprika, vitlök och potatis i en gryta. Häll i lite vatten och krydda.",
        "Sjud under lock tills potatisen är mjuk. Späd vid behov.",
        "Lägg i bitar av det ugnsstekta nötköttet och värm under lock tills allt är genomvarmt."
      ]
    }
  },
  {
    "title": "Ungersk gulasch på högrev",
    "minutes": 165,
    "group": "Nötkött",
    "icons": [
      "steak",
      "pepper",
      "potato"
    ],
    "allergens": [],
    "items": [
      {
        "name": "Högrev",
        "q": 700,
        "unit": "g",
        "measure": null
      },
      {
        "name": "Lök",
        "q": 2,
        "unit": "st",
        "measure": null
      },
      {
        "name": "Vitlöksklyftor",
        "q": 2,
        "unit": "st",
        "measure": null
      },
      {
        "name": "Paprikapulver",
        "q": 30,
        "unit": "ml",
        "measure": "msk"
      },
      {
        "name": "Tomatpuré",
        "q": 15,
        "unit": "ml",
        "measure": "msk"
      },
      {
        "name": "Köttbuljong",
        "q": 600,
        "unit": "ml",
        "measure": null
      },
      {
        "name": "Morötter",
        "q": 2,
        "unit": "st",
        "measure": null
      },
      {
        "name": "Potatis",
        "q": 500,
        "unit": "g",
        "measure": null
      },
      {
        "name": "Paprika",
        "q": 1,
        "unit": "st",
        "measure": null
      },
      {
        "name": "Olja",
        "q": 30,
        "unit": "ml",
        "measure": "msk"
      }
    ],
    "notes": "Använd milt paprikapulver och röd paprika. Även salt, svartpeppar och gärna ½ tsk kummin.",
    "steps": [
      "Skär köttet i bitar, bryn i olja i omgångar och lägg åt sidan. Stek hackad lök i samma gryta i 8–10 minuter.",
      "Rör ner vitlök och tomatpuré och stek 1 minut. Ta från värmen, rör i paprikapulver och eventuell kummin och häll på buljongen.",
      "Lägg tillbaka köttet, krydda och sjud under lock i 1½–2 timmar tills köttet är nästan mört.",
      "Lägg i hackade morötter, potatis och paprika. Sjud 25–30 minuter tills allt är mört. Servera gärna med bröd och gräddfil."
    ],
    "servings": 4,
    "id": 100015,
    "photo": "recipes/dinner-100015.webp",
    "cuisine": "Ungern"
  },
  {
    "title": "Lasagne med nötfärs",
    "minutes": 95,
    "group": "Nötkött",
    "icons": [
      "pasta",
      "tomato",
      "cheese"
    ],
    "allergens": [
      "Vete",
      "Mjölk",
      "Ägg"
    ],
    "items": [
      {
        "name": "Nötfärs",
        "q": 500,
        "unit": "g",
        "measure": null
      },
      {
        "name": "Lök",
        "q": 1,
        "unit": "st",
        "measure": null
      },
      {
        "name": "Vitlöksklyftor",
        "q": 2,
        "unit": "st",
        "measure": null
      },
      {
        "name": "Tomatpuré",
        "q": 30,
        "unit": "ml",
        "measure": "msk"
      },
      {
        "name": "Krossade tomater",
        "q": 800,
        "unit": "g",
        "measure": null
      },
      {
        "name": "Oregano",
        "q": 5,
        "unit": "ml",
        "measure": "tsk"
      },
      {
        "name": "Smör",
        "q": 40,
        "unit": "g",
        "measure": null
      },
      {
        "name": "Vetemjöl",
        "q": 40,
        "unit": "g",
        "measure": null
      },
      {
        "name": "Mjölk",
        "q": 500,
        "unit": "ml",
        "measure": null
      },
      {
        "name": "Lasagneplattor",
        "q": 10,
        "unit": "st",
        "measure": null
      },
      {
        "name": "Mozzarella",
        "q": 150,
        "unit": "g",
        "measure": null
      }
    ],
    "notes": "För 4–6 portioner, beräknat på 5. Använd 9–12 ugnsfärdiga plattor. Även olja, salt, svartpeppar och muskot.",
    "steps": [
      "Fräs hackad lök i olja. Tillsätt vitlök och bryn färsen. Rör i tomatpuré, tomater, torkad oregano, salt och peppar. Sjud utan lock i 20 minuter.",
      "Smält smöret och vispa ner mjölet. Fräs 1 minut. Vispa i mjölken lite i taget och sjud 4–5 minuter tills såsen tjocknar. Smaka av med salt, peppar och muskot.",
      "Bred ut lite köttfärssås i en form. Varva plattor, köttfärssås och vit sås. Avsluta med vit sås och riven mozzarella.",
      "Grädda i 190 °C i 35–45 minuter tills plattorna är mjuka och ytan gyllene. Låt vila 10 minuter."
    ],
    "servings": 5,
    "id": 100016,
    "photo": "recipes/dinner-100016.webp",
    "cuisine": "Italien"
  },
  {
    "title": "Grekisk moussaka",
    "minutes": 130,
    "group": "Nötkött",
    "icons": [
      "potato",
      "mince",
      "tomato"
    ],
    "allergens": [
      "Vete",
      "Mjölk",
      "Ägg"
    ],
    "items": [
      {
        "name": "Aubergine",
        "q": 2,
        "unit": "st",
        "measure": null
      },
      {
        "name": "Potatis",
        "q": 500,
        "unit": "g",
        "measure": null
      },
      {
        "name": "Nötfärs",
        "q": 500,
        "unit": "g",
        "measure": null
      },
      {
        "name": "Lök",
        "q": 1,
        "unit": "st",
        "measure": null
      },
      {
        "name": "Vitlöksklyftor",
        "q": 2,
        "unit": "st",
        "measure": null
      },
      {
        "name": "Tomatpuré",
        "q": 15,
        "unit": "ml",
        "measure": "msk"
      },
      {
        "name": "Krossade tomater",
        "q": 400,
        "unit": "g",
        "measure": null
      },
      {
        "name": "Kanel",
        "q": 2.5,
        "unit": "ml",
        "measure": "tsk"
      },
      {
        "name": "Smör",
        "q": 40,
        "unit": "g",
        "measure": null
      },
      {
        "name": "Vetemjöl",
        "q": 40,
        "unit": "g",
        "measure": null
      },
      {
        "name": "Mjölk",
        "q": 500,
        "unit": "ml",
        "measure": null
      },
      {
        "name": "Ägg",
        "q": 1,
        "unit": "st",
        "measure": null
      },
      {
        "name": "Parmesan",
        "q": 60,
        "unit": "g",
        "measure": null
      }
    ],
    "notes": "För 4–6 portioner, beräknat på 5. Även olivolja, salt och svartpeppar. Lammfärs går också bra.",
    "steps": [
      "Skiva auberginen i 1 cm och potatisen i 5 mm tjocka skivor. Pensla med olja och krydda. Rosta i 220 °C i 20–25 minuter. Vänd efter halva tiden.",
      "Fräs lök och vitlök och bryn färsen. Rör ner tomatpuré, tomater, kanel, salt och peppar. Sjud utan lock i 20 minuter.",
      "Smält smöret och vispa ner mjölet. Fräs 1 minut. Vispa i mjölken gradvis och sjud tills såsen tjocknar. Ta från värmen, rör ner riven ost och låt svalna 5 minuter. Vispa ner lite varm sås i uppvispat ägg och sedan äggblandningen i såsen.",
      "Varva potatis, hälften av auberginen, köttfärssås och resten av auberginen. Bred på ostsåsen. Grädda i 190 °C i 35–40 minuter. Låt vila 15–20 minuter."
    ],
    "servings": 5,
    "id": 100017,
    "photo": "recipes/dinner-100017.webp",
    "cuisine": "Grekland"
  },
  {
    "title": "Cottage pie med potatismos",
    "minutes": 75,
    "group": "Nötkött",
    "icons": [
      "potato",
      "carrot",
      "mince"
    ],
    "allergens": [
      "Vete",
      "Mjölk"
    ],
    "items": [
      {
        "name": "Nötfärs",
        "q": 500,
        "unit": "g",
        "measure": null
      },
      {
        "name": "Lök",
        "q": 1,
        "unit": "st",
        "measure": null
      },
      {
        "name": "Morötter",
        "q": 2,
        "unit": "st",
        "measure": null
      },
      {
        "name": "Vitlöksklyftor",
        "q": 2,
        "unit": "st",
        "measure": null
      },
      {
        "name": "Tomatpuré",
        "q": 15,
        "unit": "ml",
        "measure": "msk"
      },
      {
        "name": "Vetemjöl",
        "q": 15,
        "unit": "ml",
        "measure": "msk"
      },
      {
        "name": "Köttbuljong",
        "q": 250,
        "unit": "ml",
        "measure": null
      },
      {
        "name": "Frysta ärtor",
        "q": 100,
        "unit": "g",
        "measure": null
      },
      {
        "name": "Timjan",
        "q": 2.5,
        "unit": "ml",
        "measure": "tsk"
      },
      {
        "name": "Potatis",
        "q": 800,
        "unit": "g",
        "measure": null
      },
      {
        "name": "Smör",
        "q": 40,
        "unit": "g",
        "measure": null
      },
      {
        "name": "Mjölk",
        "q": 90,
        "unit": "ml",
        "measure": null
      }
    ],
    "notes": "Även olja, salt och svartpeppar. Valfritt: 1 msk Worcestershiresås och 75 g cheddar.",
    "steps": [
      "Skala och dela mjölig potatis. Koka 15–20 minuter och häll av vattnet. Mosa med smör, 75–100 ml varm mjölk och salt.",
      "Stek hackad lök och morötter i olja i 5–7 minuter. Tillsätt vitlök och bryn färsen. Rör i tomatpuré och mjöl och stek 1 minut.",
      "Tillsätt buljong, eventuell Worcestershiresås och torkad timjan. Sjud utan lock i 10–15 minuter tills såsen tjocknat. Rör ner ärtor och smaka av.",
      "Fördela färsen i en form, bred över moset och gör ränder med en gaffel. Strö eventuellt över cheddar. Grädda i 200 °C i 20–25 minuter. Låt vila 5–10 minuter."
    ],
    "servings": 4,
    "id": 100018,
    "photo": "recipes/dinner-100018.webp"
  },
  {
    "title": "Lax och potatis på en plåt",
    "minutes": 50,
    "group": "Fisk",
    "icons": [
      "salmon",
      "potato",
      "lemon"
    ],
    "allergens": [
      "Fisk"
    ],
    "items": [
      {
        "name": "Lax",
        "q": 600,
        "unit": "g",
        "measure": null
      },
      {
        "name": "Potatis",
        "q": 800,
        "unit": "g",
        "measure": null
      },
      {
        "name": "Olja",
        "q": 30,
        "unit": "ml",
        "measure": "msk"
      },
      {
        "name": "Citron",
        "q": 0.5,
        "unit": "st",
        "measure": null
      }
    ],
    "notes": "Även dill, salt och svartpeppar.",
    "steps": [
      "Skär potatisen i små klyftor. Blanda med olja och salt och rosta i 225 °C i 25–30 minuter tills den nästan är klar.",
      "Skjut potatisen åt sidan och lägg laxen på plåten. Krydda med salt, peppar och pressad citron.",
      "Tillaga ytterligare 10–15 minuter beroende på laxens tjocklek. Strö över dill."
    ],
    "servings": 4,
    "id": 100019,
    "photo": "recipes/dinner-100019.webp"
  },
  {
    "title": "Lax i krämig dillsås med kokt potatis",
    "minutes": 30,
    "group": "Fisk",
    "icons": [
      "salmon",
      "cream",
      "herbs"
    ],
    "allergens": [
      "Fisk",
      "Mjölk",
      "Senap"
    ],
    "items": [
      {
        "name": "Lax",
        "q": 600,
        "unit": "g",
        "measure": null
      },
      {
        "name": "Grädde",
        "q": 250,
        "unit": "ml",
        "measure": null
      },
      {
        "name": "Dijonsenap",
        "q": 5,
        "unit": "ml",
        "measure": "tsk"
      },
      {
        "name": "Citronsaft",
        "q": 15,
        "unit": "ml",
        "measure": "msk"
      },
      {
        "name": "Dill",
        "q": 15,
        "unit": "g",
        "measure": null
      },
      {
        "name": "Potatis",
        "q": 800,
        "unit": "g",
        "measure": null
      }
    ],
    "notes": "Smaka av med salt och svartpeppar.",
    "steps": [
      "Skala potatisen, dela den i jämnstora bitar och koka i lättsaltat vatten tills den är mjuk, cirka 15–20 minuter. Häll av vattnet.",
      "Lägg laxen i en ugnsform. Blanda matlagningsgrädde eller vispgrädde med senap, hackad dill, salt och peppar. Häll över laxen.",
      "Tillaga i 200 °C i 15–20 minuter beroende på filéernas tjocklek. Rör ner citronsaften i såsen före servering."
    ],
    "servings": 4,
    "id": 100020,
    "photo": "recipes/dinner-100020.webp"
  },
  {
    "title": "Hel kyckling med citron, vitlök och rostad potatis",
    "minutes": 105,
    "group": "Kyckling",
    "icons": [
      "chicken",
      "lemon",
      "garlic"
    ],
    "allergens": [],
    "items": [
      {
        "name": "Hel kyckling",
        "q": 1,
        "unit": "st",
        "measure": null
      },
      {
        "name": "Olja",
        "q": 45,
        "unit": "ml",
        "measure": "msk"
      },
      {
        "name": "Vitlöksklyftor",
        "q": 3,
        "unit": "st",
        "measure": null
      },
      {
        "name": "Citron",
        "q": 0.5,
        "unit": "st",
        "measure": null
      },
      {
        "name": "Paprikapulver",
        "q": 5,
        "unit": "ml",
        "measure": "tsk"
      },
      {
        "name": "Potatis",
        "q": 800,
        "unit": "g",
        "measure": null
      }
    ],
    "notes": "En hel kyckling på 1,4–1,6 kg. Även salt och svartpeppar.",
    "steps": [
      "Sätt ugnen på 200 °C. Skär potatisen i klyftor, blanda med en tredjedel av oljan och lägg på en egen plåt. Torka kycklingen och gnid in den med resten av oljan, pressad vitlök, paprika, salt och peppar. Lägg citronen inuti.",
      "Sätt in kycklingen med bröstet uppåt. Beräkna totalt 65–85 minuter i ugnen.",
      "När kycklingen har stått i ugnen i cirka 35 minuter, sätt in potatisplåten ovanför kycklingen. Rosta potatisen i 35–45 minuter tills den är mjuk och gyllene. Vänd efter halva tiden.",
      "Kontrollera att temperaturen är 82 °C i lårets tjockaste del, nära benet utan att termometern vidrör det.",
      "Låt kycklingen vila i 10 minuter. Skär upp och servera med den rostade potatisen."
    ],
    "servings": 4,
    "id": 100021,
    "photo": "recipes/dinner-100021.webp"
  },
  {
    "title": "Uzbekisk plov med kyckling",
    "minutes": 60,
    "group": "Kyckling",
    "icons": [
      "rice",
      "chicken",
      "carrot"
    ],
    "allergens": [],
    "items": [
      {
        "name": "Kycklinglårfilé",
        "q": 600,
        "unit": "g",
        "measure": null
      },
      {
        "name": "Ris",
        "q": 350,
        "unit": "g",
        "measure": null
      },
      {
        "name": "Morötter",
        "q": 400,
        "unit": "g",
        "measure": null
      },
      {
        "name": "Lök",
        "q": 1,
        "unit": "st",
        "measure": null
      },
      {
        "name": "Hel vitlök",
        "q": 1,
        "unit": "st",
        "measure": null
      },
      {
        "name": "Olja",
        "q": 45,
        "unit": "ml",
        "measure": "msk"
      },
      {
        "name": "Hel spiskummin",
        "q": 7.5,
        "unit": "ml",
        "measure": "tsk"
      }
    ],
    "notes": "Använd långkornigt ris, en stor lök och 1–2 tsk spiskummin. Även salt och hett vatten.",
    "steps": [
      "Skölj riset. Stek skivad lök och kycklingbitar i olja i en tjockbottnad gryta. Lägg i strimlade morötter och stek i 5–7 minuter.",
      "Tillsätt spiskummin, salt och 2 dl hett vatten. Sjud 10 minuter.",
      "Fördela riset jämnt över kycklingen. Tryck ner det hela vitlökshuvudet i mitten. Häll på hett vatten så att det står 1 cm över riset. Koka utan lock tills vattnet sjunkit under risets yta.",
      "Täck med lock, sänk värmen och koka 15–20 minuter. Stäng av värmen och vila 10 minuter. Blanda försiktigt."
    ],
    "servings": 4,
    "id": 100022,
    "photo": "recipes/dinner-100022.webp",
    "reuse": {
      "name": "Tillagad kyckling",
      "grams": 100,
      "steps": [
        "Skölj riset. Stek lök och morötter i olja.",
        "Tillsätt spiskummin, salt och 2 dl hett vatten. Sjud 10 minuter.",
        "Fördela riset jämnt över grönsakerna. Tryck ner det hela vitlökshuvudet i mitten. Häll på hett vatten så att det står 1 cm över riset. Koka utan lock tills vattnet sjunkit under risets yta.",
        "Täck med lock, sänk värmen och koka 15–20 minuter. Stäng av värmen och vila 10 minuter. Blanda försiktigt.",
        "Värm den tillagade kycklingen ordentligt i en panna med lite vatten och vänd ner i riset."
      ]
    }
  },
  {
    "title": "Krämig kyckling och champinjoner med pasta",
    "minutes": 30,
    "group": "Kyckling",
    "icons": [
      "mushroom",
      "chicken",
      "cream"
    ],
    "allergens": [
      "Mjölk",
      "Vete"
    ],
    "items": [
      {
        "name": "Kycklinglårfilé",
        "q": 600,
        "unit": "g",
        "measure": null
      },
      {
        "name": "Champinjoner",
        "q": 250,
        "unit": "g",
        "measure": null
      },
      {
        "name": "Lök",
        "q": 1,
        "unit": "st",
        "measure": null
      },
      {
        "name": "Vitlöksklyftor",
        "q": 2,
        "unit": "st",
        "measure": null
      },
      {
        "name": "Grädde",
        "q": 250,
        "unit": "ml",
        "measure": null
      },
      {
        "name": "Kycklingbuljong",
        "q": 100,
        "unit": "ml",
        "measure": null
      },
      {
        "name": "Olja",
        "q": 15,
        "unit": "ml",
        "measure": "msk"
      },
      {
        "name": "Pasta",
        "q": 320,
        "unit": "g",
        "measure": null
      }
    ],
    "notes": "Smaka av med salt och svartpeppar.",
    "steps": [
      "Koka pastan i saltat vatten enligt tiden på förpackningen. Häll av vattnet när pastan är klar.",
      "Skär kycklingen i bitar, bryn i lite olja och lägg åt sidan.",
      "Stek skivade champinjoner tills vätskan kokat bort. Tillsätt hackad lök och vitlök och fräs mjukt. Häll på grädde och buljong.",
      "Lägg tillbaka kycklingen och sjud 8–12 minuter tills den är genomstekt och såsen tjocknat. Smaka av."
    ],
    "servings": 4,
    "id": 100023,
    "photo": "recipes/dinner-100023.webp",
    "reuse": {
      "name": "Tillagad kyckling",
      "grams": 100,
      "steps": [
        "Koka pastan i saltat vatten enligt tiden på förpackningen. Häll av vattnet när pastan är klar.",
        "Stek skivade champinjoner i oljan tills vätskan kokat bort. Tillsätt hackad lök och vitlök och fräs mjukt. Häll på grädde och buljong.",
        "Sjud såsen tills den tjocknar. Vänd ner bitar av tillagad kyckling och värm tills allt är genomvarmt."
      ]
    }
  },
  {
    "title": "Krämig kycklingcurry med basmatiris",
    "minutes": 30,
    "group": "Kyckling",
    "icons": [
      "chicken",
      "spice",
      "pepper"
    ],
    "allergens": [
      "Mjölk"
    ],
    "items": [
      {
        "name": "Kycklinglårfilé",
        "q": 600,
        "unit": "g",
        "measure": null,
        "replacement": "Kycklingbröst"
      },
      {
        "name": "Lök",
        "q": 1,
        "unit": "st",
        "measure": null
      },
      {
        "name": "Vitlöksklyftor",
        "q": 2,
        "unit": "st",
        "measure": null
      },
      {
        "name": "Mild gul curry",
        "q": 15,
        "unit": "ml",
        "measure": "msk"
      },
      {
        "name": "Grädde",
        "q": 250,
        "unit": "ml",
        "measure": null
      },
      {
        "name": "Kycklingbuljong",
        "q": 100,
        "unit": "ml",
        "measure": null
      },
      {
        "name": "Olja",
        "q": 15,
        "unit": "ml",
        "measure": "msk"
      },
      {
        "name": "Paprika",
        "q": 1,
        "unit": "st",
        "optional": true
      },
      {
        "name": "Basmatiris",
        "q": 280,
        "unit": "g",
        "measure": null
      }
    ],
    "notes": "Smaka av med salt och svartpeppar. Citron är valfritt.",
    "steps": [
      "Koka basmatiriset enligt anvisningen på förpackningen. Låt det vila under lock till servering.",
      "Skär kycklingen i munsbitar. Salta och peppra. Hetta upp olja, bryn kycklingen och lägg åt sidan.",
      "Stek hackad lök och eventuell strimlad paprika i samma panna i 4–5 minuter. Tillsätt finhackad vitlök och curry och fräs i 30 sekunder.",
      "Häll i matlagningsgrädde och buljong. Lägg tillbaka kycklingen med stekskyn. Sjud försiktigt i 8–12 minuter tills kycklingen är genomstekt och såsen täcker en sked.",
      "Smaka av och tillsätt gärna lite pressad citron."
    ],
    "servings": 4,
    "id": 100024,
    "photo": "recipes/dinner-100024.webp",
    "reuse": {
      "name": "Tillagad kyckling",
      "grams": 100,
      "steps": [
        "Koka basmatiriset enligt anvisningen på förpackningen. Låt det vila under lock till servering.",
        "Fräs lök och eventuell paprika i olja. Tillsätt vitlök och curry och fräs kort.",
        "Tillsätt grädde och buljong. Sjud tills såsen tjocknar.",
        "Vänd ner bitar av tillagad kyckling. Värm tills allt är genomvarmt och smaka av."
      ]
    }
  },
  {
    "id": 100025,
    "title": "Tacopaj",
    "minutes": 40,
    "group": "Nötkött",
    "servings": 4,
    "allergens": [
      "Vete",
      "Mjölk"
    ],
    "items": [
      {
        "name": "Nötfärs",
        "q": 500,
        "unit": "g"
      },
      {
        "name": "Pajdeg",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Tacokrydda",
        "q": 25,
        "unit": "g"
      },
      {
        "name": "Krossade tomater",
        "q": 200,
        "unit": "g"
      },
      {
        "name": "Riven ost",
        "q": 120,
        "unit": "g"
      }
    ],
    "notes": "Krydda efter smak.",
    "steps": [
      "Bryn och genomstek färsen i en stekpanna.",
      "Värm ugnen till 200 °C. Tryck ut pajdegen i en form och förgrädda i 10 minuter.",
      "Blanda färsen med tacokrydda och tomater. Sjud tills fyllningen tjocknar.",
      "Fyll pajskalet, toppa med ost och grädda i cirka 20 minuter tills pajen är genomvarm och gyllene."
    ],
    "photo": "recipes/dinner-100025.webp",
    "reuse": {
      "name": "Stekt nötfärs",
      "grams": 100,
      "steps": [
        "Värm ugnen till 200 °C. Tryck ut pajdegen i en form och förgrädda i 10 minuter.",
        "Blanda färsen med tacokrydda och tomater. Sjud tills fyllningen tjocknar.",
        "Fyll pajskalet, toppa med ost och grädda i cirka 20 minuter tills pajen är genomvarm och gyllene."
      ]
    }
  },
  {
    "id": 100026,
    "title": "Pasta med köttfärssås",
    "minutes": 25,
    "group": "Nötkött",
    "servings": 4,
    "allergens": [
      "Vete"
    ],
    "items": [
      {
        "name": "Nötfärs",
        "q": 500,
        "unit": "g"
      },
      {
        "name": "Pasta",
        "q": 320,
        "unit": "g"
      },
      {
        "name": "Lök",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Krossade tomater",
        "q": 400,
        "unit": "g"
      },
      {
        "name": "Tomatpuré",
        "q": 30,
        "unit": "ml"
      }
    ],
    "notes": "Krydda efter smak.",
    "steps": [
      "Bryn och genomstek färsen i en stekpanna.",
      "Koka pastan enligt förpackningen.",
      "Fräs hackad lök och tomatpuré. Blanda med färsen och krossade tomater. Sjud i 15 minuter och servera med pastan."
    ],
    "photo": "recipes/dinner-100026.webp",
    "reuse": {
      "name": "Stekt nötfärs",
      "grams": 100,
      "steps": [
        "Koka pastan enligt förpackningen.",
        "Fräs hackad lök och tomatpuré. Blanda med färsen och krossade tomater. Sjud i 15 minuter och servera med pastan."
      ]
    }
  },
  {
    "id": 100027,
    "title": "Köttbullar med potatismos och gräddsås",
    "minutes": 35,
    "group": "Nötkött",
    "servings": 4,
    "items": [
      {
        "name": "Nötfärs",
        "q": 500,
        "unit": "g"
      },
      {
        "name": "Gul lök",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Ägg",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Ströbröd",
        "q": 50,
        "unit": "ml"
      },
      {
        "name": "Mjölk",
        "q": 200,
        "unit": "ml"
      },
      {
        "name": "Smör",
        "q": 30,
        "unit": "g"
      },
      {
        "name": "Potatis",
        "q": 800,
        "unit": "g"
      },
      {
        "name": "Grädde",
        "q": 200,
        "unit": "ml"
      },
      {
        "name": "Vatten",
        "q": 100,
        "unit": "ml"
      },
      {
        "name": "Soja",
        "q": 15,
        "unit": "ml",
        "measure": "msk"
      },
      {
        "name": "Lingonsylt",
        "q": 80,
        "unit": "g"
      },
      {
        "name": "Salt",
        "q": 5,
        "unit": "ml",
        "measure": "tsk"
      },
      {
        "name": "Svartpeppar",
        "q": 2.5,
        "unit": "ml",
        "measure": "tsk"
      }
    ],
    "steps": [
      "Låt ströbrödet svälla i hälften av mjölken i fem minuter. Spara resten till moset.",
      "Riv löken. Blanda med ägg, nötfärs, salt, peppar och det blötlagda ströbrödet.",
      "Rulla små bullar och stek dem helt igenom i hälften av smöret. Lyft ur dem.",
      "Koka skalad potatis i bitar tills den är mjuk. Häll av vattnet och mosa med mjölken till moset och lite smör.",
      "Låt grädde, vatten och soja sjuda i pannan tills såsen tjocknar något.",
      "Servera köttbullarna med mos, gräddsås och lingonsylt."
    ],
    "allergens": [
      "Vete",
      "Mjölk",
      "Ägg",
      "Soja"
    ],
    "notes": "När du lagar från grunden delar du mjölk och smör mellan köttbullar och mos.",
    "photo": "recipes/dinner-100027.webp",
    "icons": [
      "potato",
      "butter",
      "cream"
    ],
    "edited": true,
    "meatballs": {
      "sides": [
        {
          "name": "Potatis",
          "q": 800,
          "unit": "g"
        },
        {
          "name": "Grädde",
          "q": 200,
          "unit": "ml"
        },
        {
          "name": "Vatten",
          "q": 100,
          "unit": "ml"
        },
        {
          "name": "Soja",
          "q": 15,
          "unit": "ml",
          "measure": "msk"
        },
        {
          "name": "Lingonsylt",
          "q": 80,
          "unit": "g"
        },
        {
          "name": "Mjölk",
          "q": 100,
          "unit": "ml"
        },
        {
          "name": "Smör",
          "q": 15,
          "unit": "g"
        }
      ],
      "steps": [
        "Koka skalad potatis i bitar tills den är mjuk. Häll av vattnet och mosa med mjölken till moset och lite smör.",
        "Låt grädde, vatten och soja sjuda i pannan tills såsen tjocknar något.",
        "Värm de förberedda köttbullarna i såsen tills de är genomvarma. Servera med mos och lingonsylt."
      ],
      "minutes": 20
    },
    "source": null
  },
  {
    "id": 100028,
    "title": "Thai red curry-köttbullar med kokosmjölk",
    "minutes": 35,
    "group": "Nötkött",
    "servings": 4,
    "items": [
      {
        "name": "Färska köttbullar av nöt",
        "q": 500,
        "unit": "g"
      },
      {
        "name": "Jasminris",
        "q": 300,
        "unit": "ml"
      },
      {
        "name": "Kokosmjölk",
        "q": 400,
        "unit": "ml"
      },
      {
        "name": "Gul lök",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Röd paprika",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Morötter",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Haricots verts",
        "q": 150,
        "unit": "g"
      },
      {
        "name": "Röd currypasta",
        "q": 15,
        "unit": "ml",
        "measure": "msk"
      },
      {
        "name": "Ingefära",
        "q": 30,
        "unit": "ml",
        "measure": "msk"
      },
      {
        "name": "Rapsolja",
        "q": 15,
        "unit": "ml",
        "measure": "msk"
      },
      {
        "name": "Vatten",
        "q": 200,
        "unit": "ml"
      },
      {
        "name": "Socker",
        "q": 5,
        "unit": "ml",
        "measure": "tsk"
      },
      {
        "name": "Salt",
        "q": 5,
        "unit": "ml",
        "measure": "tsk"
      },
      {
        "name": "Koriander i kruka",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Lime",
        "q": 1,
        "unit": "st"
      }
    ],
    "steps": [
      "Koka jasminriset enligt anvisningen på paketet.",
      "Skiva löken, strimla paprikan och skär morötterna tunt. Riv ingefäran.",
      "Fräs lök, ingefära och currypasta i rapsolja. Vänd ner paprika och morötter. Häll på kokosmjölk och vatten.",
      "Sjud de färska köttbullarna under lock tills de är helt genomkokta. Låt bönorna koka med mot slutet.",
      "Smaka av med socker och salt. Toppa med koriander och pressad lime. Servera med ris."
    ],
    "allergens": [
      "Vete",
      "Mjölk",
      "Ägg",
      "Fisk",
      "Skaldjur"
    ],
    "notes": "Kontrollera innehållet i currypastan och färdiga köttbullar.",
    "photo": "recipes/dinner-100028.webp",
    "icons": [
      "rice",
      "pepper",
      "lime"
    ],
    "edited": true,
    "meatballs": {
      "sides": [
        {
          "name": "Jasminris",
          "q": 300,
          "unit": "ml"
        },
        {
          "name": "Kokosmjölk",
          "q": 400,
          "unit": "ml"
        },
        {
          "name": "Gul lök",
          "q": 1,
          "unit": "st"
        },
        {
          "name": "Röd paprika",
          "q": 1,
          "unit": "st"
        },
        {
          "name": "Morötter",
          "q": 2,
          "unit": "st"
        },
        {
          "name": "Haricots verts",
          "q": 150,
          "unit": "g"
        },
        {
          "name": "Röd currypasta",
          "q": 15,
          "unit": "ml",
          "measure": "msk"
        },
        {
          "name": "Ingefära",
          "q": 30,
          "unit": "ml",
          "measure": "msk"
        },
        {
          "name": "Rapsolja",
          "q": 15,
          "unit": "ml",
          "measure": "msk"
        },
        {
          "name": "Vatten",
          "q": 200,
          "unit": "ml"
        },
        {
          "name": "Socker",
          "q": 5,
          "unit": "ml",
          "measure": "tsk"
        },
        {
          "name": "Salt",
          "q": 5,
          "unit": "ml",
          "measure": "tsk"
        },
        {
          "name": "Koriander i kruka",
          "q": 1,
          "unit": "st"
        },
        {
          "name": "Lime",
          "q": 1,
          "unit": "st"
        }
      ],
      "steps": [
        "Koka jasminriset enligt anvisningen på paketet.",
        "Skiva löken, strimla paprikan och skär morötterna tunt. Riv ingefäran.",
        "Fräs lök, ingefära och currypasta i rapsolja. Vänd ner paprika och morötter. Häll på kokosmjölk och vatten.",
        "Koka bönorna i såsen. Lägg i söndagens köttbullar och sjud tills de är genomvarma.",
        "Smaka av med socker och salt. Toppa med koriander och pressad lime. Servera med ris."
      ],
      "minutes": 20
    },
    "source": "https://www.ica.se/recept/thai-red-curry-kottbullar-med-kokosmjolk-713489/"
  },
  {
    "id": 100029,
    "title": "Köttbullar Texmex",
    "minutes": 25,
    "group": "Nötkött",
    "servings": 4,
    "items": [
      {
        "name": "Nötfärs",
        "q": 500,
        "unit": "g"
      },
      {
        "name": "Svartpeppar",
        "q": 1,
        "unit": "ml",
        "measure": "tsk"
      },
      {
        "name": "Tacokrydda",
        "q": 30,
        "unit": "g"
      },
      {
        "name": "Vitlöksklyfta",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Riven texmexost",
        "q": 200,
        "unit": "ml"
      },
      {
        "name": "Pastasås med tomat och crème fraiche",
        "q": 400,
        "unit": "ml"
      },
      {
        "name": "Fusilli",
        "q": 360,
        "unit": "g"
      }
    ],
    "steps": [
      "Pressa vitlöken och blanda med nötfärs, ost, tacokrydda och peppar. Rulla 16 bullar för fyra portioner.",
      "Värm pastasåsen och lägg i bullarna. Sjud under lock i cirka 12–15 minuter. Vänd försiktigt och kontrollera att de är genomkokta.",
      "Koka fusillin och servera med såsen och köttbullarna."
    ],
    "allergens": [
      "Vete",
      "Mjölk",
      "Ägg"
    ],
    "notes": "En påse tacokrydda motsvarar cirka 30 g.",
    "photo": "recipes/dinner-100029.webp",
    "icons": [
      "cheese",
      "pasta",
      "spice"
    ],
    "edited": true,
    "meatballs": {
      "sides": [
        {
          "name": "Svartpeppar",
          "q": 1,
          "unit": "ml",
          "measure": "tsk"
        },
        {
          "name": "Tacokrydda",
          "q": 30,
          "unit": "g"
        },
        {
          "name": "Vitlöksklyfta",
          "q": 2,
          "unit": "st"
        },
        {
          "name": "Riven texmexost",
          "q": 200,
          "unit": "ml"
        },
        {
          "name": "Pastasås med tomat och crème fraiche",
          "q": 400,
          "unit": "ml"
        },
        {
          "name": "Fusilli",
          "q": 360,
          "unit": "g"
        }
      ],
      "steps": [
        "Koka fusillin och spara lite pastavatten.",
        "Värm tomatsåsen med pressad vitlök, svartpeppar och tacokrydda efter smak. Späd vid behov med pastavatten.",
        "Värm söndagens köttbullar ordentligt i såsen. Strö över texmexost och låt den smälta. Servera med fusilli."
      ],
      "minutes": 15
    },
    "source": "https://www.arla.se/recept/kottbullar-texmex/"
  },
  {
    "id": 100030,
    "title": "Köttbullar i tomatsås",
    "minutes": 40,
    "group": "Nötkött",
    "servings": 4,
    "items": [
      {
        "name": "Blandfärs",
        "q": 500,
        "unit": "g"
      },
      {
        "name": "Mjölk",
        "q": 100,
        "unit": "ml"
      },
      {
        "name": "Ströbröd",
        "q": 30,
        "unit": "ml",
        "measure": "msk"
      },
      {
        "name": "Gul lök",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Ägg",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Svartpeppar",
        "q": 2.5,
        "unit": "ml",
        "measure": "tsk"
      },
      {
        "name": "Salt",
        "q": 7.5,
        "unit": "ml",
        "measure": "tsk"
      },
      {
        "name": "Rapsolja",
        "q": 15,
        "unit": "ml",
        "measure": "msk"
      },
      {
        "name": "Krossade tomater",
        "q": 400,
        "unit": "g"
      },
      {
        "name": "Olivolja",
        "q": 30,
        "unit": "ml",
        "measure": "msk"
      },
      {
        "name": "Vitlöksklyfta",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Torkad grönpeppar",
        "q": 10,
        "unit": "ml",
        "measure": "tsk"
      },
      {
        "name": "Vatten",
        "q": 200,
        "unit": "ml"
      },
      {
        "name": "Köttbuljongtärning",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Persilja",
        "q": 10,
        "unit": "g"
      },
      {
        "name": "Spaghetti",
        "q": 400,
        "unit": "g"
      }
    ],
    "steps": [
      "Blötlägg ströbrödet i mjölken några minuter. Blanda med blandfärs, finhackad lök, ägg, salt och svartpeppar.",
      "Forma tolv stora bullar för fyra portioner. Bryn runt om i olja.",
      "Mortla grönpepparn och fräs med hackad vitlök i olivolja. Rör ner tomater, vatten och smulad buljongtärning.",
      "Låt bullarna sjuda i såsen under lock i 10–15 minuter eller tills de är helt genomkokta.",
      "Koka spaghettin. Servera med köttbullarna, tomatsåsen och hackad persilja."
    ],
    "allergens": [
      "Vete",
      "Mjölk",
      "Ägg"
    ],
    "notes": "Från grunden används blandfärs med nöt och fläsk. Söndagsvarianten använder nötfärs.",
    "photo": "recipes/dinner-100030.webp",
    "icons": [
      "tomato",
      "garlic",
      "pasta"
    ],
    "edited": true,
    "meatballs": {
      "sides": [
        {
          "name": "Krossade tomater",
          "q": 400,
          "unit": "g"
        },
        {
          "name": "Olivolja",
          "q": 30,
          "unit": "ml",
          "measure": "msk"
        },
        {
          "name": "Vitlöksklyfta",
          "q": 2,
          "unit": "st"
        },
        {
          "name": "Torkad grönpeppar",
          "q": 10,
          "unit": "ml",
          "measure": "tsk"
        },
        {
          "name": "Vatten",
          "q": 200,
          "unit": "ml"
        },
        {
          "name": "Köttbuljongtärning",
          "q": 1,
          "unit": "st"
        },
        {
          "name": "Persilja",
          "q": 10,
          "unit": "g"
        },
        {
          "name": "Spaghetti",
          "q": 400,
          "unit": "g"
        }
      ],
      "steps": [
        "Mortla grönpepparn och fräs med hackad vitlök i olivolja. Rör ner tomater, vatten och smulad buljongtärning.",
        "Låt såsen puttra ihop. Lägg i de färdigstekta köttbullarna av nötfärs och värm tills de är genomvarma.",
        "Koka spaghettin. Servera med köttbullarna, tomatsåsen och hackad persilja."
      ],
      "minutes": 20
    },
    "source": "https://www.ica.se/recept/kottbullar-i-tomatsas-722787/"
  },
  {
    "id": 100031,
    "title": "Frikadeller i krämig tomatsås",
    "minutes": 30,
    "group": "Nötkött",
    "servings": 4,
    "items": [
      {
        "name": "Nötfärs",
        "q": 500,
        "unit": "g"
      },
      {
        "name": "Vispgrädde",
        "q": 250,
        "unit": "ml"
      },
      {
        "name": "Ströbröd",
        "q": 30,
        "unit": "ml",
        "measure": "msk"
      },
      {
        "name": "Ägg",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Salt",
        "q": 5,
        "unit": "ml",
        "measure": "tsk"
      },
      {
        "name": "Cheddarost",
        "q": 150,
        "unit": "g"
      },
      {
        "name": "Citron",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Torkad oregano",
        "q": 15,
        "unit": "ml",
        "measure": "msk"
      },
      {
        "name": "Tomatsås arrabbiata",
        "q": 400,
        "unit": "ml"
      },
      {
        "name": "Vatten",
        "q": 100,
        "unit": "ml"
      },
      {
        "name": "Pasta",
        "q": 400,
        "unit": "g"
      }
    ],
    "steps": [
      "Blanda ägg och ströbröd med en femtedel av grädden. Låt stå några minuter.",
      "Tillsätt färs, rivet citronskal, riven cheddar, oregano och salt. Forma cirka 24 frikadeller för fyra portioner.",
      "Värm arrabbiatasåsen med vatten och resten av grädden.",
      "Lägg frikadellerna direkt i såsen och sjud försiktigt 10–15 minuter eller tills de är helt genomkokta.",
      "Koka pastan och servera med frikadeller och sås."
    ],
    "allergens": [
      "Vete",
      "Mjölk",
      "Ägg"
    ],
    "notes": "Från grunden sjuds frikadellerna direkt i såsen.",
    "photo": "recipes/dinner-100031.webp",
    "icons": [
      "cheese",
      "lemon",
      "tomato"
    ],
    "edited": true,
    "meatballs": {
      "sides": [
        {
          "name": "Cheddarost",
          "q": 150,
          "unit": "g"
        },
        {
          "name": "Citron",
          "q": 1,
          "unit": "st"
        },
        {
          "name": "Torkad oregano",
          "q": 15,
          "unit": "ml",
          "measure": "msk"
        },
        {
          "name": "Tomatsås arrabbiata",
          "q": 400,
          "unit": "ml"
        },
        {
          "name": "Vatten",
          "q": 100,
          "unit": "ml"
        },
        {
          "name": "Pasta",
          "q": 400,
          "unit": "g"
        },
        {
          "name": "Vispgrädde",
          "q": 200,
          "unit": "ml"
        }
      ],
      "steps": [
        "Koka pastan. Riv cheddar och det gula skalet från citronen.",
        "Värm arrabbiatasåsen med vatten, grädde och oregano. Låt de förberedda köttbullarna bli genomvarma i såsen.",
        "Ta pannan från värmen. Rör ner cheddar och citronskal. Servera med pastan."
      ],
      "minutes": 15
    },
    "source": "https://www.arla.se/recept/frikadeller/"
  },
  {
    "id": 100032,
    "title": "Pannbiff med löksås och potatis",
    "group": "Nötkött",
    "servings": 4,
    "minutes": 45,
    "items": [
      {
        "name": "Nötfärs",
        "q": 500,
        "unit": "g"
      },
      {
        "name": "Gul lök",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Ströbröd",
        "q": 40,
        "unit": "ml"
      },
      {
        "name": "Mjölk",
        "q": 100,
        "unit": "ml"
      },
      {
        "name": "Salt",
        "q": 5,
        "unit": "ml"
      },
      {
        "name": "Svartpeppar",
        "q": 2,
        "unit": "ml"
      },
      {
        "name": "Smör",
        "q": 15,
        "unit": "g"
      },
      {
        "name": "Potatis",
        "q": 800,
        "unit": "g"
      },
      {
        "name": "Gul lök",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Smör",
        "q": 15,
        "unit": "g"
      },
      {
        "name": "Grädde",
        "q": 200,
        "unit": "ml"
      },
      {
        "name": "Soja",
        "q": 10,
        "unit": "ml"
      },
      {
        "name": "Vatten",
        "q": 100,
        "unit": "ml"
      }
    ],
    "steps": [
      "Låt ströbrödet svälla i mjölken i fem minuter. Riv löken och blanda med färs, salt, peppar och ströbrödsblandningen. Forma två platta biffar per person och stek i smör tills de är helt genomstekta.",
      "Koka potatisen mjuk i lättsaltat vatten.",
      "Skiva löken tunt och stek mjuk i smör. Tillsätt grädde, vatten och soja och låt såsen sjuda tills den tjocknar.",
      "Lägg pannbiffarna i såsen och värm tills de är genomvarma. Servera med potatisen."
    ],
    "allergens": [
      "Vete",
      "Mjölk",
      "Soja"
    ],
    "photo": "recipes/dinner-100032.webp",
    "notes": "Receptförslag från Matknyt. Kontrollera alltid innehållet i de produkter du använder.",
    "prep": {
      "index": 4,
      "label": "Pannbiff",
      "portion": false,
      "how": "Låt ströbrödet svälla i mjölken i fem minuter. Riv löken och blanda med färs, salt, peppar och ströbrödsblandningen. Forma två platta biffar per person och stek i smör tills de är helt genomstekta.",
      "minutes": 25,
      "steps": [
        "Koka potatisen mjuk i lättsaltat vatten.",
        "Skiva löken tunt och stek mjuk i smör. Tillsätt grädde, vatten och soja och låt såsen sjuda tills den tjocknar.",
        "Lägg pannbiffarna i såsen och värm tills de är genomvarma. Servera med potatisen."
      ],
      "count": 7,
      "tail": false
    }
  },
  {
    "id": 100033,
    "title": "Hamburgare med gurka och senapskräm",
    "group": "Nötkött",
    "servings": 4,
    "minutes": 25,
    "items": [
      {
        "name": "Nötfärs",
        "q": 500,
        "unit": "g"
      },
      {
        "name": "Salt",
        "q": 5,
        "unit": "ml"
      },
      {
        "name": "Svartpeppar",
        "q": 2,
        "unit": "ml"
      },
      {
        "name": "Rapsolja",
        "q": 15,
        "unit": "ml"
      },
      {
        "name": "Hamburgerbröd",
        "q": 4,
        "unit": "st"
      },
      {
        "name": "Gurka",
        "q": 0.5,
        "unit": "st"
      },
      {
        "name": "Sallad",
        "q": 80,
        "unit": "g"
      },
      {
        "name": "Crème fraîche",
        "q": 100,
        "unit": "ml"
      },
      {
        "name": "Dijonsenap",
        "q": 10,
        "unit": "ml"
      }
    ],
    "steps": [
      "Forma en bred, jämntjock biff per person. Salta och peppra. Stek i olja på båda sidor tills biffarna är helt genomstekta.",
      "Blanda crème fraîche och senap. Skiva gurkan och skölj salladen.",
      "Värm biffarna under lock med en skvätt vatten tills de är genomvarma. Rosta brödens snittytor.",
      "Bygg burgarna med senapskräm, sallad, biff och gurka."
    ],
    "allergens": [
      "Vete",
      "Mjölk",
      "Senap",
      "Sesam",
      "Ägg"
    ],
    "photo": "recipes/dinner-100033.webp",
    "notes": "Receptförslag från Matknyt. Kontrollera alltid innehållet i de produkter du använder.",
    "prep": {
      "index": 5,
      "label": "Hamburgerbiffar",
      "portion": false,
      "how": "Forma en bred, jämntjock biff per person. Salta och peppra. Stek i olja på båda sidor tills biffarna är helt genomstekta.",
      "minutes": 10,
      "steps": [
        "Blanda crème fraîche och senap. Skiva gurkan och skölj salladen.",
        "Värm biffarna under lock med en skvätt vatten tills de är genomvarma. Rosta brödens snittytor.",
        "Bygg burgarna med senapskräm, sallad, biff och gurka."
      ],
      "count": 4,
      "tail": false
    }
  },
  {
    "id": 100034,
    "title": "Tacobowl med majs och lime",
    "group": "Nötkött",
    "servings": 4,
    "minutes": 30,
    "items": [
      {
        "name": "Nötfärs",
        "q": 500,
        "unit": "g"
      },
      {
        "name": "Rapsolja",
        "q": 15,
        "unit": "ml"
      },
      {
        "name": "Tacokrydda",
        "q": 25,
        "unit": "g"
      },
      {
        "name": "Vatten",
        "q": 100,
        "unit": "ml"
      },
      {
        "name": "Ris",
        "q": 280,
        "unit": "g"
      },
      {
        "name": "Majs",
        "q": 200,
        "unit": "g"
      },
      {
        "name": "Tomat",
        "q": 3,
        "unit": "st"
      },
      {
        "name": "Lime",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Avokado",
        "q": 2,
        "unit": "st"
      }
    ],
    "steps": [
      "Bryn färsen smulig i oljan tills den är genomstekt. Rör ner tacokrydda och vatten. Sjud tills det mesta av vätskan kokat in.",
      "Koka riset enligt paketet. Tärna tomat och avokado och skär limen i klyftor.",
      "Värm tacofärsen med majs och en skvätt vatten tills allt är genomvarmt.",
      "Fördela ris, färs och grönsaker i skålar. Pressa över lime."
    ],
    "allergens": [],
    "photo": "recipes/dinner-100034.webp",
    "notes": "Receptförslag från Matknyt. Kontrollera alltid innehållet i de produkter du använder.",
    "prep": {
      "index": 6,
      "label": "Tacofärs",
      "portion": false,
      "how": "Bryn färsen smulig i oljan tills den är genomstekt. Rör ner tacokrydda och vatten. Sjud tills det mesta av vätskan kokat in.",
      "minutes": 20,
      "steps": [
        "Koka riset enligt paketet. Tärna tomat och avokado och skär limen i klyftor.",
        "Värm tacofärsen med majs och en skvätt vatten tills allt är genomvarmt.",
        "Fördela ris, färs och grönsaker i skålar. Pressa över lime."
      ],
      "count": 4,
      "tail": false
    }
  },
  {
    "id": 100035,
    "title": "Köttfärssås med tagliatelle och basilika",
    "group": "Nötkött",
    "servings": 4,
    "minutes": 40,
    "items": [
      {
        "name": "Nötfärs",
        "q": 500,
        "unit": "g"
      },
      {
        "name": "Gul lök",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Morötter",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Vitlöksklyfta",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Olivolja",
        "q": 15,
        "unit": "ml"
      },
      {
        "name": "Krossade tomater",
        "q": 400,
        "unit": "g"
      },
      {
        "name": "Tomatpuré",
        "q": 30,
        "unit": "ml"
      },
      {
        "name": "Oregano",
        "q": 5,
        "unit": "ml"
      },
      {
        "name": "Salt",
        "q": 5,
        "unit": "ml"
      },
      {
        "name": "Tagliatelle",
        "q": 360,
        "unit": "g"
      },
      {
        "name": "Basilika",
        "q": 15,
        "unit": "g"
      },
      {
        "name": "Parmesan",
        "q": 40,
        "unit": "g"
      }
    ],
    "steps": [
      "Finhacka lök och vitlök, riv morötterna och fräs i oljan. Bryn färsen helt igenom. Rör ner tomatpuré, krossade tomater, oregano och salt. Låt puttra i 20 minuter.",
      "Koka pastan enligt paketet. Spara lite av kokvattnet.",
      "Värm köttfärssåsen under omrörning tills den är genomvarm. Späd med pastavatten vid behov.",
      "Vänd ner pastan och toppa med basilika och riven parmesan."
    ],
    "allergens": [
      "Vete",
      "Ägg",
      "Mjölk"
    ],
    "photo": "recipes/dinner-100035.webp",
    "notes": "Receptförslag från Matknyt. Kontrollera alltid innehållet i de produkter du använder.",
    "prep": {
      "index": 7,
      "label": "Köttfärssås",
      "portion": false,
      "how": "Finhacka lök och vitlök, riv morötterna och fräs i oljan. Bryn färsen helt igenom. Rör ner tomatpuré, krossade tomater, oregano och salt. Låt puttra i 20 minuter.",
      "minutes": 15,
      "steps": [
        "Koka pastan enligt paketet. Spara lite av kokvattnet.",
        "Värm köttfärssåsen under omrörning tills den är genomvarm. Späd med pastavatten vid behov.",
        "Vänd ner pastan och toppa med basilika och riven parmesan."
      ],
      "count": 9,
      "tail": false
    }
  },
  {
    "id": 100036,
    "title": "Stekta kycklingbitar med broccoli och ingefära",
    "group": "Kyckling",
    "servings": 4,
    "minutes": 30,
    "items": [
      {
        "name": "Kycklinglårfilé",
        "q": 500,
        "unit": "g"
      },
      {
        "name": "Rapsolja",
        "q": 15,
        "unit": "ml"
      },
      {
        "name": "Salt",
        "q": 5,
        "unit": "ml"
      },
      {
        "name": "Broccoli",
        "q": 400,
        "unit": "g"
      },
      {
        "name": "Ingefära",
        "q": 20,
        "unit": "g"
      },
      {
        "name": "Soja",
        "q": 30,
        "unit": "ml"
      },
      {
        "name": "Ris",
        "q": 280,
        "unit": "g"
      },
      {
        "name": "Rapsolja",
        "q": 15,
        "unit": "ml"
      }
    ],
    "steps": [
      "Skär kycklingen i jämna bitar, salta och stek i olja i omgångar tills bitarna är helt genomstekta.",
      "Koka riset och dela broccolin i små buketter.",
      "Stek broccolin i olja. Tillsätt riven ingefära, soja och lite vatten.",
      "Vänd ner kycklingbitarna och värm tills allt är genomvarmt. Servera med ris."
    ],
    "allergens": [
      "Vete",
      "Soja"
    ],
    "photo": "recipes/dinner-100036.webp",
    "notes": "Receptförslag från Matknyt. Kontrollera alltid innehållet i de produkter du använder.",
    "prep": {
      "index": 8,
      "label": "Stekta kycklingbitar",
      "portion": false,
      "how": "Skär kycklingen i jämna bitar, salta och stek i olja i omgångar tills bitarna är helt genomstekta.",
      "minutes": 20,
      "steps": [
        "Koka riset och dela broccolin i små buketter.",
        "Stek broccolin i olja. Tillsätt riven ingefära, soja och lite vatten.",
        "Vänd ner kycklingbitarna och värm tills allt är genomvarmt. Servera med ris."
      ],
      "count": 3,
      "tail": false
    }
  },
  {
    "id": 100037,
    "title": "Grillad kyckling i pita med gurkyoghurt",
    "group": "Kyckling",
    "servings": 4,
    "minutes": 35,
    "items": [
      {
        "name": "Kycklinglårfilé",
        "q": 500,
        "unit": "g"
      },
      {
        "name": "Olivolja",
        "q": 15,
        "unit": "ml"
      },
      {
        "name": "Paprikapulver",
        "q": 10,
        "unit": "ml"
      },
      {
        "name": "Salt",
        "q": 5,
        "unit": "ml"
      },
      {
        "name": "Pitabröd",
        "q": 4,
        "unit": "st"
      },
      {
        "name": "Gurka",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Grekisk yoghurt",
        "q": 200,
        "unit": "ml"
      },
      {
        "name": "Vitlöksklyfta",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Tomat",
        "q": 2,
        "unit": "st"
      }
    ],
    "steps": [
      "Vänd filéerna i olja, paprika och salt. Grilla på båda sidor tills kycklingen är helt genomstekt. Skiva med rena redskap.",
      "Riv gurkan, krama ur vätskan och blanda med yoghurt och pressad vitlök. Tärna tomaterna.",
      "Värm kycklingen i en panna under lock tills den är genomvarm. Värm pitabröden.",
      "Fyll bröden med kyckling, tomat och gurkyoghurt."
    ],
    "allergens": [
      "Vete",
      "Mjölk"
    ],
    "photo": "recipes/dinner-100037.webp",
    "notes": "Receptförslag från Matknyt. Kontrollera alltid innehållet i de produkter du använder.",
    "prep": {
      "index": 9,
      "label": "Grillad kyckling",
      "portion": false,
      "how": "Vänd filéerna i olja, paprika och salt. Grilla på båda sidor tills kycklingen är helt genomstekt. Skiva med rena redskap.",
      "minutes": 12,
      "steps": [
        "Riv gurkan, krama ur vätskan och blanda med yoghurt och pressad vitlök. Tärna tomaterna.",
        "Värm kycklingen i en panna under lock tills den är genomvarm. Värm pitabröden.",
        "Fyll bröden med kyckling, tomat och gurkyoghurt."
      ],
      "count": 4,
      "tail": false
    }
  },
  {
    "id": 100038,
    "title": "Strimlad biff med paprika och nudlar",
    "group": "Nötkött",
    "servings": 4,
    "minutes": 25,
    "items": [
      {
        "name": "Ryggbiff",
        "q": 500,
        "unit": "g"
      },
      {
        "name": "Rapsolja",
        "q": 15,
        "unit": "ml"
      },
      {
        "name": "Salt",
        "q": 5,
        "unit": "ml"
      },
      {
        "name": "Äggnudlar",
        "q": 300,
        "unit": "g"
      },
      {
        "name": "Paprika",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Vitlöksklyfta",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Soja",
        "q": 30,
        "unit": "ml"
      },
      {
        "name": "Rapsolja",
        "q": 15,
        "unit": "ml"
      }
    ],
    "steps": [
      "Strimla ryggbiffen tvärs över fibrerna. Salta och stek i olja i små omgångar tills strimlorna är genomstekta.",
      "Koka nudlarna enligt förpackningen och låt dem rinna av.",
      "Stek strimlad paprika och hackad vitlök i olja. Vänd ner biffen och sojan och värm igenom ordentligt.",
      "Blanda med nudlarna och servera."
    ],
    "allergens": [
      "Vete",
      "Ägg",
      "Soja"
    ],
    "photo": "recipes/dinner-100038.webp",
    "notes": "Receptförslag från Matknyt. Kontrollera alltid innehållet i de produkter du använder.",
    "prep": {
      "index": 10,
      "label": "Strimlat nötkött",
      "portion": false,
      "how": "Strimla ryggbiffen tvärs över fibrerna. Salta och stek i olja i små omgångar tills strimlorna är genomstekta.",
      "minutes": 12,
      "steps": [
        "Koka nudlarna enligt förpackningen och låt dem rinna av.",
        "Stek strimlad paprika och hackad vitlök i olja. Vänd ner biffen och sojan och värm igenom ordentligt.",
        "Blanda med nudlarna och servera."
      ],
      "count": 3,
      "tail": false
    }
  },
  {
    "id": 100039,
    "title": "Långkok på högrev med rotfrukter",
    "group": "Nötkött",
    "servings": 4,
    "minutes": 160,
    "items": [
      {
        "name": "Högrev",
        "q": 500,
        "unit": "g"
      },
      {
        "name": "Gul lök",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Rapsolja",
        "q": 15,
        "unit": "ml"
      },
      {
        "name": "Tomatpuré",
        "q": 30,
        "unit": "ml"
      },
      {
        "name": "Timjan",
        "q": 5,
        "unit": "ml"
      },
      {
        "name": "Salt",
        "q": 5,
        "unit": "ml"
      },
      {
        "name": "Vatten",
        "q": 600,
        "unit": "ml"
      },
      {
        "name": "Potatis",
        "q": 600,
        "unit": "g"
      },
      {
        "name": "Morötter",
        "q": 3,
        "unit": "st"
      },
      {
        "name": "Palsternacka",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Persilja",
        "q": 15,
        "unit": "g"
      }
    ],
    "steps": [
      "Tärna högreven och bryn i olja. Fräs hackad lök och tomatpuré med köttet. Tillsätt timjan, salt och vatten. Sjud under lock i cirka två timmar tills köttet är mört. Fyll på vatten vid behov och spara skyn.",
      "Skala och tärna potatis och rotfrukter.",
      "Värm köttet med skyn. Lägg i rotfrukterna och potatisen, späd med vatten så att de täcks och sjud tills allt är genomvarmt och rotfrukterna mjuka.",
      "Strö över hackad persilja."
    ],
    "allergens": [],
    "photo": "recipes/dinner-100039.webp",
    "notes": "Receptförslag från Matknyt. Kontrollera alltid innehållet i de produkter du använder.",
    "prep": {
      "index": 11,
      "label": "Långkok på högrev",
      "portion": false,
      "how": "Tärna högreven och bryn i olja. Fräs hackad lök och tomatpuré med köttet. Tillsätt timjan, salt och vatten. Sjud under lock i cirka två timmar tills köttet är mört. Fyll på vatten vid behov och spara skyn.",
      "minutes": 25,
      "steps": [
        "Skala och tärna potatis och rotfrukter.",
        "Värm köttet med skyn. Lägg i rotfrukterna och potatisen, späd med vatten så att de täcks och sjud tills allt är genomvarmt och rotfrukterna mjuka.",
        "Strö över hackad persilja."
      ],
      "count": 7,
      "tail": false
    }
  },
  {
    "id": 100040,
    "title": "Lax med rostad paprikasås och ris",
    "group": "Fisk",
    "servings": 4,
    "minutes": 50,
    "items": [
      {
        "name": "Lax",
        "q": 600,
        "unit": "g"
      },
      {
        "name": "Ris",
        "q": 280,
        "unit": "g"
      },
      {
        "name": "Citron",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Paprika",
        "q": 3,
        "unit": "st"
      },
      {
        "name": "Vitlöksklyfta",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Olivolja",
        "q": 15,
        "unit": "ml"
      },
      {
        "name": "Krossade tomater",
        "q": 200,
        "unit": "g"
      },
      {
        "name": "Salt",
        "q": 5,
        "unit": "ml"
      }
    ],
    "steps": [
      "Dela paprikan och ta bort kärnorna. Rosta med skalad vitlök och olja i 225 °C i 20 minuter. Mixa med tomat och salt och sjud i fem minuter. Förbered bara såsen.",
      "Koka riset. Lägg laxen i en form och pressa citron över.",
      "Tillaga laxen i 200 °C cirka 15–20 minuter tills den är klar.",
      "Värm paprikasåsen ordentligt och servera med lax och ris."
    ],
    "allergens": [
      "Fisk"
    ],
    "photo": "recipes/dinner-100040.webp",
    "notes": "Receptförslag från Matknyt. Kontrollera alltid innehållet i de produkter du använder.",
    "prep": {
      "index": 12,
      "label": "Paprikasås",
      "portion": true,
      "how": "Dela paprikan och ta bort kärnorna. Rosta med skalad vitlök och olja i 225 °C i 20 minuter. Mixa med tomat och salt och sjud i fem minuter. Förbered bara såsen.",
      "minutes": 25,
      "steps": [
        "Koka riset. Lägg laxen i en form och pressa citron över.",
        "Tillaga laxen i 200 °C cirka 15–20 minuter tills den är klar.",
        "Värm paprikasåsen ordentligt och servera med lax och ris."
      ],
      "count": 5,
      "tail": true
    }
  },
  {
    "id": 100041,
    "title": "Citronlax med ärtpuré och potatis",
    "group": "Fisk",
    "servings": 4,
    "minutes": 35,
    "items": [
      {
        "name": "Lax",
        "q": 600,
        "unit": "g"
      },
      {
        "name": "Potatis",
        "q": 800,
        "unit": "g"
      },
      {
        "name": "Citron",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Gröna ärtor",
        "q": 400,
        "unit": "g"
      },
      {
        "name": "Olivolja",
        "q": 20,
        "unit": "ml"
      },
      {
        "name": "Salt",
        "q": 3,
        "unit": "ml"
      }
    ],
    "steps": [
      "Koka ärtorna enligt förpackningen, låt rinna av och mixa med olivolja och salt. Späd med lite kokvatten. Förbered bara purén.",
      "Koka potatisen mjuk. Lägg laxen i en form med citronskivor.",
      "Tillaga laxen i 200 °C cirka 15–20 minuter tills den är klar.",
      "Värm ärtpurén under omrörning tills den är genomvarm. Servera med lax och potatis."
    ],
    "allergens": [
      "Fisk"
    ],
    "photo": "recipes/dinner-100041.webp",
    "notes": "Receptförslag från Matknyt. Kontrollera alltid innehållet i de produkter du använder.",
    "prep": {
      "index": 13,
      "label": "Ärtpuré",
      "portion": true,
      "how": "Koka ärtorna enligt förpackningen, låt rinna av och mixa med olivolja och salt. Späd med lite kokvatten. Förbered bara purén.",
      "minutes": 25,
      "steps": [
        "Koka potatisen mjuk. Lägg laxen i en form med citronskivor.",
        "Tillaga laxen i 200 °C cirka 15–20 minuter tills den är klar.",
        "Värm ärtpurén under omrörning tills den är genomvarm. Servera med lax och potatis."
      ],
      "count": 3,
      "tail": true
    }
  },
  {
    "id": 100042,
    "title": "Fläskfärssås med pasta och timjan",
    "group": "Fläskkött",
    "servings": 4,
    "minutes": 35,
    "items": [
      {
        "name": "Fläskfärs",
        "q": 500,
        "unit": "g"
      },
      {
        "name": "Gul lök",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Rapsolja",
        "q": 15,
        "unit": "ml"
      },
      {
        "name": "Krossade tomater",
        "q": 400,
        "unit": "g"
      },
      {
        "name": "Timjan",
        "q": 5,
        "unit": "ml"
      },
      {
        "name": "Salt",
        "q": 5,
        "unit": "ml"
      },
      {
        "name": "Pasta",
        "q": 360,
        "unit": "g"
      },
      {
        "name": "Spenat",
        "q": 100,
        "unit": "g"
      }
    ],
    "steps": [
      "Fräs hackad lök i olja. Tillsätt färsen och stek den helt igenom. Rör ner tomat, timjan och salt och sjud i 15 minuter.",
      "Koka pastan enligt förpackningen.",
      "Värm såsen ordentligt, rör ner spenaten och låt den mjukna. Blanda med pastan."
    ],
    "allergens": [
      "Vete",
      "Ägg"
    ],
    "photo": "recipes/dinner-100042.webp",
    "notes": "Receptförslag från Matknyt. Kontrollera alltid innehållet i de produkter du använder.",
    "prep": {
      "index": 14,
      "label": "Fläskfärssås",
      "portion": false,
      "how": "Fräs hackad lök i olja. Tillsätt färsen och stek den helt igenom. Rör ner tomat, timjan och salt och sjud i 15 minuter.",
      "minutes": 15,
      "steps": [
        "Koka pastan enligt förpackningen.",
        "Värm såsen ordentligt, rör ner spenaten och låt den mjukna. Blanda med pastan."
      ],
      "count": 6,
      "tail": false
    }
  },
  {
    "id": 100043,
    "title": "Linsgryta med kokos och lime",
    "group": "Vegetariskt",
    "servings": 4,
    "minutes": 35,
    "items": [
      {
        "name": "Röda linser",
        "q": 250,
        "unit": "g"
      },
      {
        "name": "Kokosmjölk",
        "q": 400,
        "unit": "ml"
      },
      {
        "name": "Gul lök",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Rapsolja",
        "q": 15,
        "unit": "ml"
      },
      {
        "name": "Ingefära",
        "q": 15,
        "unit": "g"
      },
      {
        "name": "Vatten",
        "q": 400,
        "unit": "ml"
      },
      {
        "name": "Salt",
        "q": 5,
        "unit": "ml"
      },
      {
        "name": "Ris",
        "q": 250,
        "unit": "g"
      },
      {
        "name": "Lime",
        "q": 1,
        "unit": "st"
      }
    ],
    "steps": [
      "Fräs hackad lök och riven ingefära i oljan. Skölj linserna. Tillsätt linser, kokosmjölk, vatten och salt och sjud enligt förpackningen tills linserna är mjuka. Späd vid behov.",
      "Koka riset. Värm linsgrytan under omrörning tills den är genomvarm.",
      "Smaka av med lime och servera med riset."
    ],
    "allergens": [],
    "photo": "recipes/dinner-100043.webp",
    "notes": "Receptförslag från Matknyt. Kontrollera alltid innehållet i de produkter du använder.",
    "prep": {
      "index": 15,
      "label": "Linsgryta",
      "portion": true,
      "how": "Fräs hackad lök och riven ingefära i oljan. Skölj linserna. Tillsätt linser, kokosmjölk, vatten och salt och sjud enligt förpackningen tills linserna är mjuka. Späd vid behov.",
      "minutes": 20,
      "steps": [
        "Koka riset. Värm linsgrytan under omrörning tills den är genomvarm.",
        "Smaka av med lime och servera med riset."
      ],
      "count": 7,
      "tail": false
    },
    "vegan": true
  },
  {
    "id": 100044,
    "title": "Spaghetti med lökfärs och tomat",
    "group": "Nötkött",
    "servings": 4,
    "minutes": 30,
    "items": [
      {
        "name": "Nötfärs",
        "q": 500,
        "unit": "g"
      },
      {
        "name": "Gul lök",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Olivolja",
        "q": 15,
        "unit": "ml"
      },
      {
        "name": "Oregano",
        "q": 5,
        "unit": "ml"
      },
      {
        "name": "Salt",
        "q": 5,
        "unit": "ml"
      },
      {
        "name": "Spaghetti",
        "q": 360,
        "unit": "g"
      },
      {
        "name": "Tomatpuré",
        "q": 30,
        "unit": "ml"
      },
      {
        "name": "Vitlöksklyfta",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Krossade tomater",
        "q": 400,
        "unit": "g"
      }
    ],
    "steps": [
      "Bryn färsen smulig tills den är genomstekt. Fräs hackad lök mjuk i oljan och blanda med färsen. Smaka av med oregano och salt.",
      "Koka spaghettin enligt förpackningen.",
      "Fräs tomatpuré och pressad vitlök i en skvätt pastavatten. Häll i krossade tomater och vänd ner den förberedda lökfärsen.",
      "Sjud i tio minuter tills allt är genomvarmt och servera med spaghettin."
    ],
    "allergens": [
      "Vete",
      "Ägg"
    ],
    "notes": "Receptförslag från Matknyt. Kontrollera innehållet i de produkter du använder.",
    "photo": "recipes/dinner-100044.webp",
    "prep": {
      "index": 17,
      "label": "Stekt färs med lök",
      "count": 5,
      "how": "Bryn färsen smulig tills den är genomstekt. Fräs hackad lök mjuk i oljan och blanda med färsen. Smaka av med oregano och salt.",
      "steps": [
        "Koka spaghettin enligt förpackningen.",
        "Fräs tomatpuré och pressad vitlök i en skvätt pastavatten. Häll i krossade tomater och vänd ner den förberedda lökfärsen.",
        "Sjud i tio minuter tills allt är genomvarmt och servera med spaghettin."
      ],
      "minutes": 15
    }
  },
  {
    "id": 100045,
    "title": "Köttbullar i pitabröd med tzatziki",
    "group": "Nötkött",
    "servings": 4,
    "minutes": 35,
    "items": [
      {
        "name": "Nötfärs",
        "q": 500,
        "unit": "g"
      },
      {
        "name": "Gul lök",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Ägg",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Ströbröd",
        "q": 50,
        "unit": "ml"
      },
      {
        "name": "Mjölk",
        "q": 100,
        "unit": "ml"
      },
      {
        "name": "Smör",
        "q": 15,
        "unit": "g"
      },
      {
        "name": "Salt",
        "q": 5,
        "unit": "ml"
      },
      {
        "name": "Svartpeppar",
        "q": 2.5,
        "unit": "ml"
      },
      {
        "name": "Pitabröd",
        "q": 4,
        "unit": "st"
      },
      {
        "name": "Grekisk yoghurt",
        "q": 200,
        "unit": "ml"
      },
      {
        "name": "Gurka",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Vitlöksklyfta",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Tomat",
        "q": 2,
        "unit": "st"
      }
    ],
    "steps": [
      "Låt ströbrödet svälla i mjölken i fem minuter. Blanda med riven lök, ägg, nötfärs, salt och peppar. Forma små bullar och stek i smör tills de är helt genomstekta.",
      "Riv gurkan, krama ur vattnet och blanda med yoghurt och pressad vitlök. Skiva tomaterna.",
      "Värm köttbullarna med lite vatten under lock tills de är genomvarma. Värm pitabröden.",
      "Fyll bröden med köttbullar, tomat och tzatziki."
    ],
    "allergens": [
      "Vete",
      "Ägg",
      "Mjölk",
      "Sesam"
    ],
    "notes": "Receptförslag från Matknyt. Kontrollera innehållet i de produkter du använder.",
    "photo": "recipes/dinner-100045.webp",
    "meatballs": {
      "sides": [
        {
          "name": "Pitabröd",
          "q": 4,
          "unit": "st"
        },
        {
          "name": "Grekisk yoghurt",
          "q": 200,
          "unit": "ml"
        },
        {
          "name": "Gurka",
          "q": 1,
          "unit": "st"
        },
        {
          "name": "Vitlöksklyfta",
          "q": 1,
          "unit": "st"
        },
        {
          "name": "Tomat",
          "q": 2,
          "unit": "st"
        }
      ],
      "steps": [
        "Riv gurkan, krama ur vattnet och blanda med yoghurt och pressad vitlök. Skiva tomaterna.",
        "Värm köttbullarna med lite vatten under lock tills de är genomvarma. Värm pitabröden.",
        "Fyll bröden med köttbullar, tomat och tzatziki."
      ],
      "minutes": 15
    }
  },
  {
    "id": 100046,
    "title": "Köttbullesoppa med rotfrukter",
    "group": "Nötkött",
    "servings": 4,
    "minutes": 45,
    "items": [
      {
        "name": "Nötfärs",
        "q": 500,
        "unit": "g"
      },
      {
        "name": "Gul lök",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Ägg",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Ströbröd",
        "q": 50,
        "unit": "ml"
      },
      {
        "name": "Mjölk",
        "q": 100,
        "unit": "ml"
      },
      {
        "name": "Smör",
        "q": 15,
        "unit": "g"
      },
      {
        "name": "Salt",
        "q": 5,
        "unit": "ml"
      },
      {
        "name": "Svartpeppar",
        "q": 2.5,
        "unit": "ml"
      },
      {
        "name": "Potatis",
        "q": 500,
        "unit": "g"
      },
      {
        "name": "Morötter",
        "q": 3,
        "unit": "st"
      },
      {
        "name": "Purjolök",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Grönsaksbuljong",
        "q": 1200,
        "unit": "ml"
      },
      {
        "name": "Persilja",
        "q": 15,
        "unit": "g"
      }
    ],
    "steps": [
      "Låt ströbrödet svälla i mjölken i fem minuter. Blanda med riven lök, ägg, nötfärs, salt och peppar. Forma små bullar och stek i smör tills de är helt genomstekta.",
      "Tärna potatis och morötter och skiva purjolöken. Koka grönsakerna mjuka i buljongen.",
      "Tillsätt de förberedda köttbullarna och sjud tills de är genomvarma. Strö över hackad persilja."
    ],
    "allergens": [
      "Vete",
      "Ägg",
      "Mjölk"
    ],
    "notes": "Receptförslag från Matknyt. Kontrollera innehållet i de produkter du använder.",
    "photo": "recipes/dinner-100046.webp",
    "meatballs": {
      "sides": [
        {
          "name": "Potatis",
          "q": 500,
          "unit": "g"
        },
        {
          "name": "Morötter",
          "q": 3,
          "unit": "st"
        },
        {
          "name": "Purjolök",
          "q": 1,
          "unit": "st"
        },
        {
          "name": "Grönsaksbuljong",
          "q": 1200,
          "unit": "ml"
        },
        {
          "name": "Persilja",
          "q": 15,
          "unit": "g"
        }
      ],
      "steps": [
        "Tärna potatis och morötter och skiva purjolöken. Koka grönsakerna mjuka i buljongen.",
        "Tillsätt de förberedda köttbullarna och sjud tills de är genomvarma. Strö över hackad persilja."
      ],
      "minutes": 25
    }
  },
  {
    "id": 100047,
    "title": "Köttbullar med svampsås och matvete",
    "group": "Nötkött",
    "servings": 4,
    "minutes": 40,
    "items": [
      {
        "name": "Nötfärs",
        "q": 500,
        "unit": "g"
      },
      {
        "name": "Gul lök",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Ägg",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Ströbröd",
        "q": 50,
        "unit": "ml"
      },
      {
        "name": "Mjölk",
        "q": 100,
        "unit": "ml"
      },
      {
        "name": "Smör",
        "q": 15,
        "unit": "g"
      },
      {
        "name": "Salt",
        "q": 5,
        "unit": "ml"
      },
      {
        "name": "Svartpeppar",
        "q": 2.5,
        "unit": "ml"
      },
      {
        "name": "Matvete",
        "q": 280,
        "unit": "g"
      },
      {
        "name": "Champinjoner",
        "q": 300,
        "unit": "g"
      },
      {
        "name": "Smör",
        "q": 15,
        "unit": "g"
      },
      {
        "name": "Grädde",
        "q": 250,
        "unit": "ml"
      },
      {
        "name": "Dijonsenap",
        "q": 10,
        "unit": "ml"
      },
      {
        "name": "Timjan",
        "q": 5,
        "unit": "ml"
      }
    ],
    "steps": [
      "Låt ströbrödet svälla i mjölken i fem minuter. Blanda med riven lök, ägg, nötfärs, salt och peppar. Forma små bullar och stek i smör tills de är helt genomstekta.",
      "Koka matvetet enligt förpackningen. Skiva svampen och stek i smör tills den fått färg.",
      "Rör ner grädde, senap och timjan. Låt puttra några minuter.",
      "Vänd ner köttbullarna och sjud tills de är genomvarma. Servera med matvete."
    ],
    "allergens": [
      "Vete",
      "Ägg",
      "Mjölk",
      "Senap"
    ],
    "notes": "Receptförslag från Matknyt. Kontrollera innehållet i de produkter du använder.",
    "photo": "recipes/dinner-100047.webp",
    "meatballs": {
      "sides": [
        {
          "name": "Matvete",
          "q": 280,
          "unit": "g"
        },
        {
          "name": "Champinjoner",
          "q": 300,
          "unit": "g"
        },
        {
          "name": "Smör",
          "q": 15,
          "unit": "g"
        },
        {
          "name": "Grädde",
          "q": 250,
          "unit": "ml"
        },
        {
          "name": "Dijonsenap",
          "q": 10,
          "unit": "ml"
        },
        {
          "name": "Timjan",
          "q": 5,
          "unit": "ml"
        }
      ],
      "steps": [
        "Koka matvetet enligt förpackningen. Skiva svampen och stek i smör tills den fått färg.",
        "Rör ner grädde, senap och timjan. Låt puttra några minuter.",
        "Vänd ner köttbullarna och sjud tills de är genomvarma. Servera med matvete."
      ],
      "minutes": 20
    }
  },
  {
    "id": 100048,
    "title": "Kycklingwraps med citronyoghurt",
    "group": "Kyckling",
    "servings": 4,
    "minutes": 35,
    "items": [
      {
        "name": "Kycklinglårfilé",
        "q": 500,
        "unit": "g"
      },
      {
        "name": "Tortillabröd",
        "q": 8,
        "unit": "st"
      },
      {
        "name": "Matyoghurt",
        "q": 200,
        "unit": "ml"
      },
      {
        "name": "Citron",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Gurka",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Sallad",
        "q": 100,
        "unit": "g"
      }
    ],
    "steps": [
      "Ugnsstek kycklinglårfiléerna i 200 °C tills de är helt genomstekta. Skär i bitar.",
      "Rör ihop yoghurt med rivet citronskal och lite pressad citron. Skär gurkan i stavar och strimla salladen.",
      "Värm den tillagade kycklingen under lock med en skvätt vatten tills den är genomvarm.",
      "Fördela kyckling, gurka och sallad på tortillabröden. Klicka på citronyoghurt och rulla ihop."
    ],
    "allergens": [
      "Vete",
      "Mjölk"
    ],
    "photo": "recipes/dinner-100048.webp",
    "notes": "Receptförslag från Matknyt. Kontrollera alltid innehållet i de produkter du använder.",
    "reuse": {
      "name": "Tillagad kyckling",
      "grams": 100,
      "steps": [
        "Rör ihop yoghurt med rivet citronskal och lite pressad citron. Skär gurkan i stavar och strimla salladen.",
        "Värm den tillagade kycklingen under lock med en skvätt vatten tills den är genomvarm.",
        "Fördela kyckling, gurka och sallad på tortillabröden. Klicka på citronyoghurt och rulla ihop."
      ]
    }
  },
  {
    "id": 100049,
    "title": "Kycklingpasta med spenat och citron",
    "group": "Kyckling",
    "servings": 4,
    "minutes": 35,
    "items": [
      {
        "name": "Kycklinglårfilé",
        "q": 500,
        "unit": "g"
      },
      {
        "name": "Pasta",
        "q": 360,
        "unit": "g"
      },
      {
        "name": "Spenat",
        "q": 150,
        "unit": "g"
      },
      {
        "name": "Grädde",
        "q": 250,
        "unit": "ml"
      },
      {
        "name": "Citron",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Vitlöksklyfta",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Olivolja",
        "q": 15,
        "unit": "ml"
      }
    ],
    "steps": [
      "Ugnsstek kycklinglårfiléerna i 200 °C tills de är helt genomstekta. Skär i bitar.",
      "Koka pastan och spara lite pastavatten innan du häller av den.",
      "Fräs hackad vitlök i olivolja. Vänd ner spenaten och häll på grädden. Låt sjuda en stund.",
      "Värm den tillagade kycklingen i såsen tills den är genomvarm. Blanda med pasta och rivet citronskal. Späd med pastavatten och smaka av med citronsaft."
    ],
    "allergens": [
      "Vete",
      "Mjölk"
    ],
    "photo": "recipes/dinner-100049.webp",
    "notes": "Receptförslag från Matknyt. Kontrollera alltid innehållet i de produkter du använder.",
    "reuse": {
      "name": "Tillagad kyckling",
      "grams": 100,
      "steps": [
        "Koka pastan och spara lite pastavatten innan du häller av den.",
        "Fräs hackad vitlök i olivolja. Vänd ner spenaten och häll på grädden. Låt sjuda en stund.",
        "Värm den tillagade kycklingen i såsen tills den är genomvarm. Blanda med pasta och rivet citronskal. Späd med pastavatten och smaka av med citronsaft."
      ]
    }
  },
  {
    "id": 100050,
    "title": "Grytbitar av nöt med paprika och ris",
    "group": "Nötkött",
    "servings": 4,
    "minutes": 130,
    "items": [
      {
        "name": "Grytbitar av nöt",
        "q": 500,
        "unit": "g"
      },
      {
        "name": "Gul lök",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Rapsolja",
        "q": 15,
        "unit": "ml"
      },
      {
        "name": "Vatten",
        "q": 500,
        "unit": "ml"
      },
      {
        "name": "Salt",
        "q": 5,
        "unit": "ml"
      },
      {
        "name": "Ris",
        "q": 300,
        "unit": "ml"
      },
      {
        "name": "Paprika",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Krossade tomater",
        "q": 400,
        "unit": "g"
      },
      {
        "name": "Paprikapulver",
        "q": 10,
        "unit": "ml"
      }
    ],
    "steps": [
      "Bryn grytbitarna i oljan i omgångar. Tillsätt hackad lök, vatten och salt. Sjud under lock tills köttet är helt tillagat och mört, cirka 1½–2 timmar. Fyll på vatten vid behov. Spara skyn med köttet.",
      "Koka riset enligt anvisningen på paketet.",
      "Strimla paprikan och sjud med krossade tomater och paprikapulver tills paprikan mjuknat.",
      "Tillsätt de färdigkokta grytbitarna med lite av skyn. Låt sjuda tills köttet är genomvarmt. Servera med ris."
    ],
    "allergens": [],
    "photo": "recipes/dinner-100050.webp",
    "notes": "Receptförslag från Matknyt. Kontrollera alltid innehållet i de produkter du använder.",
    "prep": {
      "index": 18,
      "label": "Långkokta grytbitar av nöt",
      "count": 5,
      "minutes": 20,
      "how": "Bryn grytbitarna i oljan i omgångar. Tillsätt hackad lök, vatten och salt. Sjud under lock tills köttet är helt tillagat och mört, cirka 1½–2 timmar. Fyll på vatten vid behov. Spara skyn med köttet.",
      "steps": [
        "Koka riset enligt anvisningen på paketet.",
        "Strimla paprikan och sjud med krossade tomater och paprikapulver tills paprikan mjuknat.",
        "Tillsätt de färdigkokta grytbitarna med lite av skyn. Låt sjuda tills köttet är genomvarmt. Servera med ris."
      ]
    }
  },
  {
    "id": 100051,
    "title": "Kikärtssoppa med långkokt nöt",
    "group": "Nötkött",
    "servings": 4,
    "minutes": 135,
    "items": [
      {
        "name": "Grytbitar av nöt",
        "q": 500,
        "unit": "g"
      },
      {
        "name": "Gul lök",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Rapsolja",
        "q": 15,
        "unit": "ml"
      },
      {
        "name": "Vatten",
        "q": 500,
        "unit": "ml"
      },
      {
        "name": "Salt",
        "q": 5,
        "unit": "ml"
      },
      {
        "name": "Kokta kikärtor",
        "q": 460,
        "unit": "g"
      },
      {
        "name": "Morötter",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Vitlöksklyfta",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Potatis",
        "q": 400,
        "unit": "g"
      },
      {
        "name": "Rapsolja",
        "q": 15,
        "unit": "ml"
      },
      {
        "name": "Tomatpuré",
        "q": 30,
        "unit": "ml"
      },
      {
        "name": "Vatten",
        "q": 800,
        "unit": "ml"
      },
      {
        "name": "Persilja",
        "q": 15,
        "unit": "g"
      }
    ],
    "steps": [
      "Bryn grytbitarna i oljan i omgångar. Tillsätt hackad lök, vatten och salt. Sjud under lock tills köttet är helt tillagat och mört, cirka 1½–2 timmar. Fyll på vatten vid behov. Spara skyn med köttet.",
      "Tärna potatis och morötter. Fräs morötter och hackad vitlök i oljan och rör ner tomatpuré.",
      "Tillsätt potatis och vatten. Ersätt gärna en del av vattnet med sparad sky. Sjud tills potatisen är mjuk.",
      "Skölj kikärtorna och lägg dem i soppan med de kokta grytbitarna. Värm tills köttet är genomvarmt och toppa med persilja."
    ],
    "allergens": [],
    "photo": "recipes/dinner-100051.webp",
    "notes": "Receptförslag från Matknyt. Kontrollera alltid innehållet i de produkter du använder.",
    "prep": {
      "index": 18,
      "label": "Långkokta grytbitar av nöt",
      "count": 5,
      "minutes": 25,
      "how": "Bryn grytbitarna i oljan i omgångar. Tillsätt hackad lök, vatten och salt. Sjud under lock tills köttet är helt tillagat och mört, cirka 1½–2 timmar. Fyll på vatten vid behov. Spara skyn med köttet.",
      "steps": [
        "Tärna potatis och morötter. Fräs morötter och hackad vitlök i oljan och rör ner tomatpuré.",
        "Tillsätt potatis och vatten. Ersätt gärna en del av vattnet med sparad sky. Sjud tills potatisen är mjuk.",
        "Skölj kikärtorna och lägg dem i soppan med de kokta grytbitarna. Värm tills köttet är genomvarmt och toppa med persilja."
      ]
    }
  },
  {
    "id": 100052,
    "title": "Gulasch med grytbitar och paprika",
    "group": "Nötkött",
    "servings": 4,
    "minutes": 140,
    "items": [
      {
        "name": "Grytbitar av nöt",
        "q": 500,
        "unit": "g"
      },
      {
        "name": "Gul lök",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Rapsolja",
        "q": 15,
        "unit": "ml"
      },
      {
        "name": "Vatten",
        "q": 500,
        "unit": "ml"
      },
      {
        "name": "Salt",
        "q": 5,
        "unit": "ml"
      },
      {
        "name": "Potatis",
        "q": 400,
        "unit": "g"
      },
      {
        "name": "Paprika",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Vitlöksklyfta",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Rapsolja",
        "q": 15,
        "unit": "ml"
      },
      {
        "name": "Paprikapulver",
        "q": 15,
        "unit": "ml"
      },
      {
        "name": "Kummin",
        "q": 5,
        "unit": "ml"
      },
      {
        "name": "Krossade tomater",
        "q": 400,
        "unit": "g"
      },
      {
        "name": "Vatten",
        "q": 400,
        "unit": "ml"
      }
    ],
    "steps": [
      "Bryn grytbitarna i oljan i omgångar. Tillsätt hackad lök, vatten och salt. Sjud under lock tills köttet är helt tillagat och mört, cirka 1½–2 timmar. Fyll på vatten vid behov. Spara skyn med köttet.",
      "Tärna potatis och paprika. Fräs paprika, vitlök och lätt krossad kummin i oljan.",
      "Rör ner paprikapulver, krossade tomater, potatis och vatten. Sjud under lock tills potatisen är mjuk.",
      "Lägg i de kokta grytbitarna med lite sky och låt sjuda tills köttet är genomvarmt."
    ],
    "allergens": [],
    "photo": "recipes/dinner-100052.webp",
    "notes": "Receptförslag från Matknyt. Kontrollera alltid innehållet i de produkter du använder.",
    "prep": {
      "index": 18,
      "label": "Långkokta grytbitar av nöt",
      "count": 5,
      "minutes": 30,
      "how": "Bryn grytbitarna i oljan i omgångar. Tillsätt hackad lök, vatten och salt. Sjud under lock tills köttet är helt tillagat och mört, cirka 1½–2 timmar. Fyll på vatten vid behov. Spara skyn med köttet.",
      "steps": [
        "Tärna potatis och paprika. Fräs paprika, vitlök och lätt krossad kummin i oljan.",
        "Rör ner paprikapulver, krossade tomater, potatis och vatten. Sjud under lock tills potatisen är mjuk.",
        "Lägg i de kokta grytbitarna med lite sky och låt sjuda tills köttet är genomvarmt."
      ]
    }
  },
  {
    "id": 100053,
    "title": "Borsjtj med rödbetor och långkokt nöt",
    "group": "Nötkött",
    "servings": 4,
    "minutes": 145,
    "items": [
      {
        "name": "Grytbitar av nöt",
        "q": 500,
        "unit": "g"
      },
      {
        "name": "Gul lök",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Rapsolja",
        "q": 15,
        "unit": "ml"
      },
      {
        "name": "Vatten",
        "q": 500,
        "unit": "ml"
      },
      {
        "name": "Salt",
        "q": 5,
        "unit": "ml"
      },
      {
        "name": "Rödbetor",
        "q": 400,
        "unit": "g"
      },
      {
        "name": "Vitkål",
        "q": 200,
        "unit": "g"
      },
      {
        "name": "Morötter",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Potatis",
        "q": 400,
        "unit": "g"
      },
      {
        "name": "Rapsolja",
        "q": 15,
        "unit": "ml"
      },
      {
        "name": "Tomatpuré",
        "q": 30,
        "unit": "ml"
      },
      {
        "name": "Vatten",
        "q": 1000,
        "unit": "ml"
      },
      {
        "name": "Äppelcidervinäger",
        "q": 15,
        "unit": "ml"
      },
      {
        "name": "Persilja",
        "q": 15,
        "unit": "g"
      }
    ],
    "steps": [
      "Bryn grytbitarna i hälften av rapsoljan eller i smör i omgångar. Tillsätt hackad lök, vatten och salt. Sjud under lock tills köttet är helt tillagat och mört, cirka 1½–2 timmar. Fyll på vatten vid behov. Spara skyn med köttet.",
      "Skala och grovriv rödbetor och morötter. Strimla kålen och tärna potatisen.",
      "Fräs rotfruktsrivet i resten av rapsoljan eller i smör med tomatpuré. Lägg i kål, potatis och vatten. Sjud tills grönsakerna är mjuka.",
      "Tillsätt de kokta grytbitarna och lite sky. Värm tills köttet är genomvarmt. Smaka av med vinäger och strö över hackad persilja."
    ],
    "allergens": [],
    "photo": "recipes/dinner-100053.webp",
    "notes": "Använd rapsolja eller smör till stekning. Välj rapsolja vid mjölkallergi.",
    "prep": {
      "index": 18,
      "label": "Långkokta grytbitar av nöt",
      "count": 5,
      "minutes": 35,
      "how": "Bryn grytbitarna i hälften av rapsoljan eller i smör i omgångar. Tillsätt hackad lök, vatten och salt. Sjud under lock tills köttet är helt tillagat och mört, cirka 1½–2 timmar. Fyll på vatten vid behov. Spara skyn med köttet.",
      "steps": [
        "Skala och grovriv rödbetor och morötter. Strimla kålen och tärna potatisen.",
        "Fräs rotfruktsrivet i rapsolja eller i smör med tomatpuré. Lägg i kål, potatis och vatten. Sjud tills grönsakerna är mjuka.",
        "Tillsätt de kokta grytbitarna och lite sky. Värm tills köttet är genomvarmt. Smaka av med vinäger och strö över hackad persilja."
      ]
    },
    "tested": true
  },
  {
    "id": 100054,
    "title": "Biff Stroganoff på långkokta grytbitar",
    "group": "Nötkött",
    "servings": 4,
    "minutes": 130,
    "items": [
      {
        "name": "Grytbitar av nöt",
        "q": 500,
        "unit": "g"
      },
      {
        "name": "Gul lök",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Rapsolja",
        "q": 15,
        "unit": "ml"
      },
      {
        "name": "Vatten",
        "q": 500,
        "unit": "ml"
      },
      {
        "name": "Salt",
        "q": 5,
        "unit": "ml"
      },
      {
        "name": "Ris",
        "q": 300,
        "unit": "ml"
      },
      {
        "name": "Champinjoner",
        "q": 250,
        "unit": "g"
      },
      {
        "name": "Rapsolja",
        "q": 15,
        "unit": "ml"
      },
      {
        "name": "Tomatpuré",
        "q": 30,
        "unit": "ml"
      },
      {
        "name": "Dijonsenap",
        "q": 15,
        "unit": "ml"
      },
      {
        "name": "Crème fraîche",
        "q": 200,
        "unit": "ml"
      },
      {
        "name": "Vatten",
        "q": 100,
        "unit": "ml"
      }
    ],
    "steps": [
      "Bryn grytbitarna i oljan i omgångar. Tillsätt hackad lök, vatten och salt. Sjud under lock tills köttet är helt tillagat och mört, cirka 1½–2 timmar. Fyll på vatten vid behov. Spara skyn med köttet.",
      "Koka riset enligt anvisningen på förpackningen. Skiva och stek champinjonerna i oljan.",
      "Rör ner tomatpuré, senap, crème fraîche och vatten. Sjud i några minuter.",
      "Vänd ner de kokta grytbitarna och värm försiktigt tills köttet är genomvarmt. Servera med riset."
    ],
    "allergens": [
      "Mjölk",
      "Senap"
    ],
    "photo": "recipes/dinner-100054.webp",
    "notes": "Receptförslag från Matknyt. Kontrollera alltid innehållet i de produkter du använder.",
    "prep": {
      "index": 18,
      "label": "Långkokta grytbitar av nöt",
      "count": 5,
      "minutes": 20,
      "how": "Bryn grytbitarna i oljan i omgångar. Tillsätt hackad lök, vatten och salt. Sjud under lock tills köttet är helt tillagat och mört, cirka 1½–2 timmar. Fyll på vatten vid behov. Spara skyn med köttet.",
      "steps": [
        "Koka riset enligt anvisningen på förpackningen. Skiva och stek champinjonerna i oljan.",
        "Rör ner tomatpuré, senap, crème fraîche och vatten. Sjud i några minuter.",
        "Vänd ner de kokta grytbitarna och värm försiktigt tills köttet är genomvarmt. Servera med riset."
      ]
    }
  },
  {
    "id": 100055,
    "title": "Khashlama med nöt, tomat och örter",
    "group": "Nötkött",
    "servings": 4,
    "minutes": 145,
    "items": [
      {
        "name": "Grytbitar av nöt",
        "q": 500,
        "unit": "g"
      },
      {
        "name": "Gul lök",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Rapsolja",
        "q": 15,
        "unit": "ml"
      },
      {
        "name": "Vatten",
        "q": 500,
        "unit": "ml"
      },
      {
        "name": "Salt",
        "q": 5,
        "unit": "ml"
      },
      {
        "name": "Potatis",
        "q": 600,
        "unit": "g"
      },
      {
        "name": "Paprika",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Tomat",
        "q": 500,
        "unit": "g"
      },
      {
        "name": "Vitlöksklyfta",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Vatten",
        "q": 200,
        "unit": "ml"
      },
      {
        "name": "Koriander",
        "q": 15,
        "unit": "g"
      },
      {
        "name": "Persilja",
        "q": 15,
        "unit": "g"
      }
    ],
    "steps": [
      "Bryn grytbitarna i oljan i omgångar. Tillsätt hackad lök, vatten och salt. Sjud under lock tills köttet är helt tillagat och mört, cirka 1½–2 timmar. Fyll på vatten vid behov. Spara skyn med köttet.",
      "Skär potatis, tomater och paprika i grova bitar. Skiva vitlöken.",
      "Varva tomater, potatis, paprika och vitlök i en gryta. Häll i vatten och lite sparad sky. Sjud under lock tills potatisen är mjuk.",
      "Lägg de kokta grytbitarna ovanpå grönsakerna. Sjud under lock tills köttet är genomvarmt. Strö över hackad koriander och persilja."
    ],
    "allergens": [],
    "photo": "recipes/dinner-100055.webp",
    "notes": "Receptförslag från Matknyt. Kontrollera alltid innehållet i de produkter du använder.",
    "prep": {
      "index": 18,
      "label": "Långkokta grytbitar av nöt",
      "count": 5,
      "minutes": 35,
      "how": "Bryn grytbitarna i oljan i omgångar. Tillsätt hackad lök, vatten och salt. Sjud under lock tills köttet är helt tillagat och mört, cirka 1½–2 timmar. Fyll på vatten vid behov. Spara skyn med köttet.",
      "steps": [
        "Skär potatis, tomater och paprika i grova bitar. Skiva vitlöken.",
        "Varva tomater, potatis, paprika och vitlök i en gryta. Häll i vatten och lite sparad sky. Sjud under lock tills potatisen är mjuk.",
        "Lägg de kokta grytbitarna ovanpå grönsakerna. Sjud under lock tills köttet är genomvarmt. Strö över hackad koriander och persilja."
      ]
    }
  },
  {
    "id": 100056,
    "title": "Fläskkarré i krämig äppel- och dijonsås",
    "group": "Fläskkött",
    "servings": 4,
    "minutes": 30,
    "items": [
      {
        "name": "Fläskkarré",
        "q": 600,
        "unit": "g"
      },
      {
        "name": "Potatis",
        "q": 800,
        "unit": "g"
      },
      {
        "name": "Äpple",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Schalottenlök",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Smör",
        "q": 15,
        "unit": "g"
      },
      {
        "name": "Matlagningsgrädde",
        "q": 250,
        "unit": "ml"
      },
      {
        "name": "Vatten",
        "q": 50,
        "unit": "ml"
      },
      {
        "name": "Dijonsenap",
        "q": 10,
        "unit": "ml"
      },
      {
        "name": "Torkad timjan",
        "q": 2.5,
        "unit": "ml"
      },
      {
        "name": "Salt",
        "q": 2,
        "unit": "ml"
      },
      {
        "name": "Svartpeppar",
        "q": 1,
        "unit": "ml"
      }
    ],
    "steps": [
      "Koka potatisen mjuk i lättsaltat vatten och häll av.",
      "Finhacka schalottenlöken och skär ett syrligt äpple i tunna klyftor.",
      "Salta och peppra en skiva karré per person. Bryn på båda sidor i smör och lyft ur pannan.",
      "Fräs löken mjuk i samma panna. Lägg i äpplet och fräs i två minuter till.",
      "Häll i vattnet och rör loss stekresterna. Blanda ner matlagningsgrädde, dijonsenap och timjan.",
      "Lägg tillbaka karrén och sjud försiktigt tills köttet är genomstekt. Smaka av såsen."
    ],
    "allergens": [
      "Mjölk",
      "Senap"
    ],
    "photo": "recipes/dinner-100056.webp",
    "notes": "Välj gärna ett syrligt äpple."
  },
  {
    "id": 100057,
    "title": "Långkokt nötkött med ben, morötter och tomat",
    "group": "Nötkött",
    "servings": 4,
    "minutes": 180,
    "items": [
      {
        "name": "Nötkött med ben",
        "q": 1200,
        "unit": "g"
      },
      {
        "name": "Rapsolja",
        "q": 15,
        "unit": "ml"
      },
      {
        "name": "Gul lök",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Morötter",
        "q": 3,
        "unit": "st"
      },
      {
        "name": "Vitlöksklyfta",
        "q": 3,
        "unit": "st"
      },
      {
        "name": "Tomatpuré",
        "q": 30,
        "unit": "ml"
      },
      {
        "name": "Krossade tomater",
        "q": 400,
        "unit": "g"
      },
      {
        "name": "Köttbuljong",
        "q": 400,
        "unit": "ml"
      },
      {
        "name": "Lagerblad",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Torkad timjan",
        "q": 5,
        "unit": "ml"
      },
      {
        "name": "Salt",
        "q": 2,
        "unit": "ml"
      },
      {
        "name": "Svartpeppar",
        "q": 1,
        "unit": "ml"
      },
      {
        "name": "Potatis",
        "q": 800,
        "unit": "g"
      }
    ],
    "steps": [
      "Använd nötlägg i skivor eller tjocka nötrevben. Hacka lök och vitlök och skär morötterna grovt.",
      "Torka av köttet, salta och peppra. Bryn runt om i olja i en gryta och ta upp köttet.",
      "Fräs löken mjuk. Tillsätt vitlök och tomatpuré och fräs i en minut.",
      "Lägg tillbaka köttet med tomater, buljong, lagerblad och timjan. Sjud under lock i 2–3 timmar tills köttet lossnar från benen. Lägg i morötterna de sista 40 minuterna. Späd med vatten vid behov.",
      "Koka potatisen mjuk under de sista 20 minuterna. Häll av och mosa den om du vill.",
      "Ta bort ben och lagerblad. Dela köttet grovt och lägg tillbaka i såsen. Smaka av med salt och peppar."
    ],
    "allergens": [],
    "photo": "recipes/dinner-100057.webp",
    "notes": "Resttips – Dra isär köttet med två gafflar och blanda med såsen till nästa dags pasta."
  },
  {
    "id": 100058,
    "title": "Korvstroganoff med ris",
    "group": "Fläskkött",
    "minutes": 25,
    "servings": 4,
    "items": [
      {
        "name": "Falukorv",
        "q": 500,
        "unit": "g"
      },
      {
        "name": "Ris",
        "q": 280,
        "unit": "g"
      },
      {
        "name": "Gul lök",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Rapsolja",
        "q": 15,
        "unit": "ml"
      },
      {
        "name": "Tomatpuré",
        "q": 45,
        "unit": "ml"
      },
      {
        "name": "Matlagningsgrädde",
        "q": 250,
        "unit": "ml"
      },
      {
        "name": "Vatten",
        "q": 100,
        "unit": "ml"
      },
      {
        "name": "Dijonsenap",
        "q": 10,
        "unit": "ml"
      },
      {
        "name": "Frysta ärtor",
        "q": 200,
        "unit": "g"
      },
      {
        "name": "Svartpeppar",
        "q": 1,
        "unit": "ml"
      }
    ],
    "steps": [
      "Koka riset enligt anvisningen på paketet.",
      "Dra av skinnet och skär falukorven i stavar. Hacka löken. Bryn korven i olja och låt löken steka med tills den mjuknat.",
      "Fräs tomatpurén med korven i en minut. Rör ner grädde, vatten och senap. Sjud i fem minuter och peppra.",
      "Koka ärtorna enligt förpackningen och servera dem till stroganoffen."
    ],
    "allergens": [
      "Mjölk",
      "Senap"
    ],
    "photo": "recipes/dinner-100058.webp",
    "notes": "Matknyts receptförslag. Kontrollera innehållet i färdiga produkter mot dina allergier."
  },
  {
    "id": 100059,
    "title": "Stekt falukorv med potatismos och rivna morötter",
    "group": "Fläskkött",
    "minutes": 30,
    "servings": 4,
    "items": [
      {
        "name": "Falukorv",
        "q": 500,
        "unit": "g"
      },
      {
        "name": "Potatis",
        "q": 900,
        "unit": "g"
      },
      {
        "name": "Mjölk",
        "q": 150,
        "unit": "ml"
      },
      {
        "name": "Smör",
        "q": 30,
        "unit": "g"
      },
      {
        "name": "Morötter",
        "q": 3,
        "unit": "st"
      },
      {
        "name": "Senap",
        "q": 40,
        "unit": "g"
      },
      {
        "name": "Salt",
        "q": 3,
        "unit": "ml"
      },
      {
        "name": "Svartpeppar",
        "q": 1,
        "unit": "ml"
      }
    ],
    "steps": [
      "Skala och koka potatisen mjuk i lättsaltat vatten. Häll av vattnet.",
      "Riv morötterna grovt. Ta av korvskinnet och skär falukorven i centimetertjocka skivor. Stek i en tredjedel av smöret tills båda sidor fått färg.",
      "Värm mjölken. Stöt potatisen med resten av smöret och späd med mjölken till ett luftigt mos. Smaka av med salt och peppar.",
      "Lägg upp mos, korv och morötter och servera med senap."
    ],
    "allergens": [
      "Mjölk",
      "Senap"
    ],
    "photo": "recipes/dinner-100059.webp",
    "notes": "Matknyts receptförslag. Kontrollera innehållet i färdiga produkter mot dina allergier."
  },
  {
    "id": 100060,
    "title": "Ugnstorsk i citronsås med kokt potatis",
    "group": "Fisk",
    "minutes": 30,
    "servings": 4,
    "items": [
      {
        "name": "Torskrygg",
        "q": 600,
        "unit": "g"
      },
      {
        "name": "Potatis",
        "q": 800,
        "unit": "g"
      },
      {
        "name": "Citron",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Dill",
        "q": 15,
        "unit": "g"
      },
      {
        "name": "Matlagningsgrädde",
        "q": 250,
        "unit": "ml"
      },
      {
        "name": "Frysta ärtor",
        "q": 200,
        "unit": "g"
      },
      {
        "name": "Salt",
        "q": 3,
        "unit": "ml"
      },
      {
        "name": "Svartpeppar",
        "q": 1,
        "unit": "ml"
      }
    ],
    "steps": [
      "Sätt potatisen på kokning i lättsaltat vatten och fortsätt med fisken under tiden. Häll av när potatisen är mjuk, efter cirka 20 minuter.",
      "Värm ugnen till 200 °C. Lägg tinad torsk i en ugnsform, salta och peppra.",
      "Riv citronskalet fint och hacka dillen. Blanda grädden med skalet och halva dillen och häll runt fisken. Baka tills fisken är genomlagad och delar sig i skivor, cirka 15–20 minuter.",
      "Koka ärtorna enligt paketet. Smaka av såsen med pressad citron och strö över resten av dillen. Servera med ärtorna."
    ],
    "allergens": [
      "Fisk",
      "Mjölk"
    ],
    "photo": "recipes/dinner-100060.webp",
    "notes": "Matknyts receptförslag. Kontrollera innehållet i färdiga produkter mot dina allergier."
  },
  {
    "id": 100061,
    "title": "Ryggbiff med klyftpotatis och vitlökssmör",
    "group": "Nötkött",
    "minutes": 40,
    "servings": 4,
    "items": [
      {
        "name": "Ryggbiff",
        "q": 600,
        "unit": "g"
      },
      {
        "name": "Potatis",
        "q": 900,
        "unit": "g"
      },
      {
        "name": "Rapsolja",
        "q": 30,
        "unit": "ml"
      },
      {
        "name": "Smör",
        "q": 60,
        "unit": "g"
      },
      {
        "name": "Vitlöksklyfta",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Persilja",
        "q": 10,
        "unit": "g"
      },
      {
        "name": "Haricots verts",
        "q": 250,
        "unit": "g"
      },
      {
        "name": "Salt",
        "q": 5,
        "unit": "ml"
      },
      {
        "name": "Svartpeppar",
        "q": 2,
        "unit": "ml"
      }
    ],
    "steps": [
      "Värm ugnen till 225 °C. Skär potatisen i klyftor, vänd med halva oljan och lite salt. Rosta på plåt i cirka 30 minuter. Vänd efter halva tiden.",
      "Rör ihop mjukt smör, pressad vitlök och hackad persilja.",
      "Torka av biffarna och krydda med salt och peppar. Stek i resten av oljan i het panna, cirka 2–4 minuter per sida beroende på tjocklek och önskad stekgrad. Låt vila fem minuter.",
      "Koka bönorna enligt förpackningen. Skär biffen tvärs över fibrerna och servera med bönor, klyftpotatis och vitlökssmör."
    ],
    "allergens": [
      "Mjölk"
    ],
    "photo": "recipes/dinner-100061.webp",
    "notes": "Matknyts receptförslag. Kontrollera innehållet i färdiga produkter mot dina allergier."
  },
  {
    "id": 100062,
    "title": "Pizza Margherita med färsk basilika",
    "group": "Vegetariskt",
    "minutes": 30,
    "servings": 4,
    "items": [
      {
        "name": "Pizzadeg",
        "q": 600,
        "unit": "g"
      },
      {
        "name": "Passerade tomater",
        "q": 200,
        "unit": "g"
      },
      {
        "name": "Mozzarella",
        "q": 250,
        "unit": "g"
      },
      {
        "name": "Olivolja",
        "q": 15,
        "unit": "ml"
      },
      {
        "name": "Basilika",
        "q": 15,
        "unit": "g"
      },
      {
        "name": "Salt",
        "q": 2,
        "unit": "ml"
      }
    ],
    "steps": [
      "Värm ugnen med en plåt i till den temperatur som anges på pizzadegen. Låt mozzarellan rinna av och riv i mindre bitar.",
      "Dela den färdiga degen i två delar för fyra portioner. Forma tunna bottnar med lite tjockare kant.",
      "Salta tomaterna lätt. Bred ett tunt lager på bottnarna och fördela osten.",
      "Grädda en pizza i taget på den heta plåten enligt anvisningen på degen tills botten fått färg. Ringla över olivolja och lägg på basilikabladen."
    ],
    "allergens": [
      "Mjölk",
      "Vete"
    ],
    "photo": "recipes/dinner-100062.webp",
    "notes": "Matknyts receptförslag. Kontrollera innehållet i färdiga produkter mot dina allergier.",
    "cuisine": "Italien"
  },
  {
    "id": 100063,
    "title": "Fläskfilé i svampsås med ris",
    "group": "Fläskkött",
    "minutes": 30,
    "servings": 4,
    "items": [
      {
        "name": "Fläskfilé",
        "q": 600,
        "unit": "g"
      },
      {
        "name": "Ris",
        "q": 280,
        "unit": "g"
      },
      {
        "name": "Champinjoner",
        "q": 250,
        "unit": "g"
      },
      {
        "name": "Gul lök",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Smör",
        "q": 25,
        "unit": "g"
      },
      {
        "name": "Matlagningsgrädde",
        "q": 300,
        "unit": "ml"
      },
      {
        "name": "Torkad timjan",
        "q": 5,
        "unit": "ml"
      },
      {
        "name": "Haricots verts",
        "q": 200,
        "unit": "g"
      },
      {
        "name": "Salt",
        "q": 3,
        "unit": "ml"
      },
      {
        "name": "Svartpeppar",
        "q": 1,
        "unit": "ml"
      }
    ],
    "steps": [
      "Koka riset enligt anvisningen på paketet.",
      "Putsa fläskfilén och skär i två centimeter tjocka skivor. Salta, peppra och bryn i halva smöret. Lyft ur pannan.",
      "Skiva svampen och hacka löken. Stek svampen tills vätskan försvunnit. Tillsätt resten av smöret och löken och stek mjuk.",
      "Häll i grädde och timjan. Lägg tillbaka köttet och sjud tills det är genomstekt och såsen tjocknat. Koka bönorna enligt förpackningen och servera till."
    ],
    "allergens": [
      "Mjölk"
    ],
    "photo": "recipes/dinner-100063.webp",
    "notes": "Matknyts receptförslag. Kontrollera innehållet i färdiga produkter mot dina allergier."
  },
  {
    "id": 100064,
    "title": "Palak halloumi med basmatiris",
    "group": "Vegetariskt",
    "minutes": 25,
    "servings": 4,
    "items": [
      {
        "name": "Halloumi",
        "q": 400,
        "unit": "g"
      },
      {
        "name": "Basmatiris",
        "q": 280,
        "unit": "g"
      },
      {
        "name": "Fryst spenat",
        "q": 400,
        "unit": "g"
      },
      {
        "name": "Tomat",
        "q": 3,
        "unit": "st"
      },
      {
        "name": "Gul lök",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Vitlöksklyfta",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Ingefära",
        "q": 15,
        "unit": "g"
      },
      {
        "name": "Garam masala",
        "q": 10,
        "unit": "ml"
      },
      {
        "name": "Rapsolja",
        "q": 30,
        "unit": "ml"
      },
      {
        "name": "Matlagningsgrädde",
        "q": 150,
        "unit": "ml"
      }
    ],
    "steps": [
      "Koka riset enligt anvisningen på paketet.",
      "Tärna halloumin. Stek gyllene i halva oljan och lägg åt sidan.",
      "Hacka lök och vitlök och riv ingefäran. Fräs allt i resten av oljan med garam masala tills löken är mjuk.",
      "Tärna tomaterna. Sjud två tredjedelar med spenaten och grädden tills spenaten är tillagad enligt förpackningen. Mixa såsen lätt.",
      "Vänd ner osten, värm kort och toppa med resten av tomaterna."
    ],
    "allergens": [
      "Mjölk"
    ],
    "photo": "recipes/dinner-100064.webp",
    "notes": "Matknyts receptförslag. Kontrollera innehållet i färdiga produkter mot dina allergier.",
    "cuisine": "Indien"
  },
  {
    "id": 100065,
    "title": "Broccolipasta med kyckling och färskost",
    "group": "Kyckling",
    "minutes": 25,
    "servings": 4,
    "items": [
      {
        "name": "Kycklingfilé",
        "q": 500,
        "unit": "g"
      },
      {
        "name": "Pasta",
        "q": 320,
        "unit": "g"
      },
      {
        "name": "Broccoli",
        "q": 350,
        "unit": "g"
      },
      {
        "name": "Färskost",
        "q": 200,
        "unit": "g"
      },
      {
        "name": "Vitlöksklyfta",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Rapsolja",
        "q": 15,
        "unit": "ml"
      },
      {
        "name": "Citron",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Salt",
        "q": 3,
        "unit": "ml"
      },
      {
        "name": "Svartpeppar",
        "q": 1,
        "unit": "ml"
      }
    ],
    "steps": [
      "Dela broccolin i små buketter och skiva den skalade stammen tunt. Koka penne enligt paketet och låt broccolin följa med de sista tre minuterna. Spara lite kokvatten innan du häller av.",
      "Skär kycklingen i små bitar. Salta, peppra och stek i oljan tills kycklingen är genomstekt.",
      "Pressa i vitlöken och fräs kort. Rör ner färskosten och späd med kokvatten tills såsen är krämig.",
      "Blanda såsen med pasta och broccoli. Smaka av med finrivet citronskal och några droppar citronsaft."
    ],
    "allergens": [
      "Mjölk",
      "Vete"
    ],
    "photo": "recipes/dinner-100065.webp",
    "notes": "Matknyts receptförslag. Kontrollera innehållet i färdiga produkter mot dina allergier."
  },
  {
    "id": 100066,
    "title": "Chorizogryta med vita bönor och färskost",
    "group": "Fläskkött",
    "minutes": 25,
    "servings": 4,
    "items": [
      {
        "name": "Chorizo",
        "q": 300,
        "unit": "g"
      },
      {
        "name": "Vita bönor",
        "q": 460,
        "unit": "g"
      },
      {
        "name": "Krossade tomater",
        "q": 400,
        "unit": "g"
      },
      {
        "name": "Färskost",
        "q": 125,
        "unit": "g"
      },
      {
        "name": "Gul lök",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Vitlöksklyfta",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Rapsolja",
        "q": 15,
        "unit": "ml"
      },
      {
        "name": "Persilja",
        "q": 15,
        "unit": "g"
      },
      {
        "name": "Bröd",
        "q": 240,
        "unit": "g"
      }
    ],
    "steps": [
      "Använd kokta vita bönor, väg dem avrunna och skölj dem. Hacka lök och vitlök. Skiva chorizon.",
      "Stek korven i oljan tills den är genomstekt. Låt löken och vitlöken fräsa med ett par minuter.",
      "Häll över tomaterna och låt puttra i åtta minuter. Rör i färskost och bönor och sjud tills allt är varmt.",
      "Strö över hackad persilja. Rosta brödet och skär i skivor att doppa i grytan."
    ],
    "allergens": [
      "Mjölk",
      "Vete"
    ],
    "photo": "recipes/dinner-100066.webp",
    "notes": "Matknyts receptförslag. Kontrollera innehållet i färdiga produkter mot dina allergier."
  },
  {
    "id": 100067,
    "title": "Flygande Jakob med ris",
    "group": "Kyckling",
    "minutes": 35,
    "servings": 4,
    "items": [
      {
        "name": "Kycklingfilé",
        "q": 500,
        "unit": "g"
      },
      {
        "name": "Ris",
        "q": 280,
        "unit": "g"
      },
      {
        "name": "Bacon",
        "q": 140,
        "unit": "g"
      },
      {
        "name": "Banan",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Vispgrädde",
        "q": 300,
        "unit": "ml"
      },
      {
        "name": "Chilisås",
        "q": 80,
        "unit": "ml"
      },
      {
        "name": "Jordnötter",
        "q": 60,
        "unit": "g"
      },
      {
        "name": "Rapsolja",
        "q": 15,
        "unit": "ml"
      }
    ],
    "steps": [
      "Koka riset enligt anvisningen på paketet.",
      "Värm ugnen till 225 °C. Skär baconet i strimlor, stek knaprigt och låt rinna av.",
      "Skär kycklingen i bitar och stek i oljan tills den är genomstekt. Fördela i en ugnsform och täck med skivad banan.",
      "Vispa grädden lätt och vänd ner mild tomatbaserad chilisås. Bred ut över kycklingen och gratinera i cirka 12–15 minuter tills ytan är gyllene.",
      "Avsluta med bacon och rostade jordnötter."
    ],
    "allergens": [
      "Mjölk",
      "Jordnötter"
    ],
    "photo": "recipes/dinner-100067.webp",
    "notes": "Matknyts receptförslag. Kontrollera innehållet i färdiga produkter mot dina allergier."
  },
  {
    "id": 100068,
    "title": "Chana masala med basmatiris",
    "minutes": 30,
    "group": "Vegetariskt",
    "servings": 4,
    "items": [
      {
        "name": "Kokta kikärtor",
        "q": 500,
        "unit": "g"
      },
      {
        "name": "Gul lök",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Vitlöksklyfta",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Ingefära",
        "q": 15,
        "unit": "ml"
      },
      {
        "name": "Garam masala",
        "q": 5,
        "unit": "g"
      },
      {
        "name": "Spiskummin",
        "q": 5,
        "unit": "ml"
      },
      {
        "name": "Rapsolja",
        "q": 30,
        "unit": "ml"
      },
      {
        "name": "Krossade tomater",
        "q": 400,
        "unit": "g"
      },
      {
        "name": "Koriander",
        "q": 15,
        "unit": "g"
      },
      {
        "name": "Citron",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Basmatiris",
        "q": 280,
        "unit": "g"
      }
    ],
    "steps": [
      "Koka riset enligt anvisningarna på förpackningen.",
      "Finhacka lök och vitlök. Riv ingefäran och fräs allt mjukt i olja. Låt kryddorna steka med en halv minut.",
      "Rör ner tomater och avrunna kikärtor. Sjud i 12 minuter och mosa en sked kikärtor mot kanten för att göra såsen fylligare.",
      "Pressa i citron efter smak och strö över hackad koriander."
    ],
    "allergens": [],
    "photo": "recipes/dinner-100068.webp",
    "notes": "Matknyts veganska version. Kontrollera innehållet i färdiga produkter mot dina allergier. Mät ingefäran finriven.",
    "vegan": true,
    "cuisine": "Indien"
  },
  {
    "id": 100069,
    "title": "Aloo gobi med ärtor och chapati",
    "minutes": 35,
    "group": "Vegetariskt",
    "servings": 4,
    "items": [
      {
        "name": "Blomkål",
        "q": 500,
        "unit": "g"
      },
      {
        "name": "Potatis",
        "q": 500,
        "unit": "g"
      },
      {
        "name": "Frysta ärtor",
        "q": 200,
        "unit": "g"
      },
      {
        "name": "Gul lök",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Tomat",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Rapsolja",
        "q": 30,
        "unit": "ml"
      },
      {
        "name": "Gurkmeja",
        "q": 3,
        "unit": "g"
      },
      {
        "name": "Spiskummin",
        "q": 5,
        "unit": "ml"
      },
      {
        "name": "Garam masala",
        "q": 3,
        "unit": "g"
      },
      {
        "name": "Vatten",
        "q": 150,
        "unit": "ml"
      },
      {
        "name": "Vegansk chapati",
        "q": 4,
        "unit": "st"
      }
    ],
    "steps": [
      "Skär potatisen i små tärningar, dela blomkålen i buketter och hacka lök och tomater.",
      "Fräs löken i olja med gurkmeja och spiskummin. Vänd ner potatis och tomater. Häll i vattnet och sjud under lock i tio minuter.",
      "Tillsätt blomkål och garam masala. Sjud tills grönsakerna mjuknat, cirka tio minuter. Låt ärtorna koka med enligt paketets koktid.",
      "Värm veganska chapati utan ghee i torr stekpanna och använd dem för att fånga upp den kryddiga potatisen."
    ],
    "allergens": [
      "Vete"
    ],
    "photo": "recipes/dinner-100069.webp",
    "notes": "Matknyts veganska version. Kontrollera innehållet i färdiga produkter mot dina allergier.",
    "vegan": true,
    "cuisine": "Indien"
  },
  {
    "id": 100070,
    "title": "Falafel i pita med tahinisås",
    "minutes": 20,
    "group": "Vegetariskt",
    "servings": 4,
    "items": [
      {
        "name": "Vegansk falafel",
        "q": 500,
        "unit": "g"
      },
      {
        "name": "Veganskt pitabröd",
        "q": 4,
        "unit": "st"
      },
      {
        "name": "Tahini",
        "q": 80,
        "unit": "g"
      },
      {
        "name": "Citron",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Vatten",
        "q": 60,
        "unit": "ml"
      },
      {
        "name": "Vitlöksklyfta",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Gurka",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Tomat",
        "q": 3,
        "unit": "st"
      },
      {
        "name": "Sallad",
        "q": 100,
        "unit": "g"
      }
    ],
    "steps": [
      "Tillaga färdig vegansk falafel enligt förpackningen tills den är varm och krispig.",
      "Rör tahini med pressad vitlök och lite citronsaft. Vispa i kallt vatten lite i taget tills såsen går att ringla.",
      "Tärna gurka och tomat och strimla salladen. Värm de veganska pitabröden och öppna dem längs ena kanten.",
      "Fördela sallad och falafel i bröden. Toppa med tahinisås."
    ],
    "allergens": [
      "Vete",
      "Sesam"
    ],
    "photo": "recipes/dinner-100070.webp",
    "notes": "Matknyts veganska version. Kontrollera innehållet i färdiga produkter mot dina allergier.",
    "vegan": true
  },
  {
    "id": 100071,
    "title": "Mujaddara med karamelliserad lök och gurkyoghurt",
    "minutes": 35,
    "group": "Vegetariskt",
    "servings": 4,
    "items": [
      {
        "name": "Gröna linser",
        "q": 450,
        "unit": "g"
      },
      {
        "name": "Basmatiris",
        "q": 250,
        "unit": "g"
      },
      {
        "name": "Gul lök",
        "q": 4,
        "unit": "st"
      },
      {
        "name": "Olivolja",
        "q": 45,
        "unit": "ml"
      },
      {
        "name": "Spiskummin",
        "q": 5,
        "unit": "ml"
      },
      {
        "name": "Grekisk yoghurt",
        "q": 250,
        "unit": "ml"
      },
      {
        "name": "Gurka",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Citron",
        "q": 1,
        "unit": "st"
      }
    ],
    "steps": [
      "Använd färdigkokta gröna linser och väg dem avrunna. Skiva löken tunt.",
      "Stek löken i olja på medelvärme i cirka 25 minuter. Rör ofta och sänk värmen om kanterna mörknar för snabbt.",
      "Koka under tiden riset enligt paketet. Riv gurkan, krama ur vätskan och rör ihop med yoghurt och pressad citron.",
      "Lägg undan halva löken. Fräs spiskummin med resten och vänd ner linser och ris. Värm igenom och servera med den sparade löken och gurkyoghurten."
    ],
    "allergens": [
      "Mjölk"
    ],
    "photo": "recipes/dinner-100071.webp",
    "notes": "Matknyts vegetariska version. Kontrollera innehållet i färdiga produkter mot dina allergier."
  },
  {
    "id": 100072,
    "title": "Shakshuka med paprika och surdegsbröd",
    "minutes": 30,
    "group": "Vegetariskt",
    "servings": 4,
    "items": [
      {
        "name": "Ägg",
        "q": 8,
        "unit": "st"
      },
      {
        "name": "Paprika",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Gul lök",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Vitlöksklyfta",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Olivolja",
        "q": 30,
        "unit": "ml"
      },
      {
        "name": "Spiskummin",
        "q": 5,
        "unit": "ml"
      },
      {
        "name": "Paprikapulver",
        "q": 10,
        "unit": "ml"
      },
      {
        "name": "Krossade tomater",
        "q": 800,
        "unit": "g"
      },
      {
        "name": "Persilja",
        "q": 15,
        "unit": "g"
      },
      {
        "name": "Surdegsbröd",
        "q": 8,
        "unit": "st"
      }
    ],
    "steps": [
      "Hacka lök och vitlök och tärna paprikan. Fräs i olja i en bred stekpanna i fem minuter.",
      "Rör ner kryddorna och häll på tomater. Låt puttra utan lock tills såsen är tjock nog att forma gropar i.",
      "Gör en grop för varje ägg. Knäck ner äggen och sjud under lock tills vitan stelnat och gulan fått önskad konsistens.",
      "Strö över hackad persilja och servera med två rostade skivor surdegsbröd per person."
    ],
    "allergens": [
      "Ägg",
      "Vete"
    ],
    "photo": "recipes/dinner-100072.webp",
    "notes": "Matknyts vegetariska version. Kontrollera innehållet i färdiga produkter mot dina allergier."
  },
  {
    "id": 100073,
    "title": "Marockansk kikärtstagine med couscous",
    "minutes": 30,
    "group": "Vegetariskt",
    "servings": 4,
    "items": [
      {
        "name": "Kokta kikärtor",
        "q": 460,
        "unit": "g"
      },
      {
        "name": "Morötter",
        "q": 3,
        "unit": "st"
      },
      {
        "name": "Zucchini",
        "q": 300,
        "unit": "g"
      },
      {
        "name": "Gul lök",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Torkade aprikoser",
        "q": 80,
        "unit": "g"
      },
      {
        "name": "Krossade tomater",
        "q": 400,
        "unit": "g"
      },
      {
        "name": "Spiskummin",
        "q": 5,
        "unit": "ml"
      },
      {
        "name": "Kanel",
        "q": 2,
        "unit": "ml"
      },
      {
        "name": "Olivolja",
        "q": 30,
        "unit": "ml"
      },
      {
        "name": "Vatten",
        "q": 200,
        "unit": "ml"
      },
      {
        "name": "Couscous",
        "q": 250,
        "unit": "g"
      }
    ],
    "steps": [
      "Skiva morötter och lök, tärna zucchinin och strimla aprikoserna.",
      "Fräs lök och morötter i olivolja med spiskummin och kanel. Tillsätt tomater, vatten och aprikoser. Sjud under lock i tio minuter.",
      "Vänd ner zucchini och avrunna kikärtor. Sjud ytterligare tio minuter tills morötterna är mjuka.",
      "Tillaga couscous enligt paketet. Luckra upp den med en gaffel och skeda grytan över."
    ],
    "allergens": [
      "Vete"
    ],
    "photo": "recipes/dinner-100073.webp",
    "notes": "Matknyts veganska version. Kontrollera innehållet i färdiga produkter mot dina allergier.",
    "vegan": true
  },
  {
    "id": 100074,
    "title": "Spanakopita med tomat- och gurksallad",
    "minutes": 45,
    "group": "Vegetariskt",
    "servings": 4,
    "items": [
      {
        "name": "Fryst spenat",
        "q": 600,
        "unit": "g"
      },
      {
        "name": "Filodeg",
        "q": 250,
        "unit": "g"
      },
      {
        "name": "Grekisk salladsost",
        "q": 200,
        "unit": "g"
      },
      {
        "name": "Ägg",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Salladslök",
        "q": 60,
        "unit": "g"
      },
      {
        "name": "Dill",
        "q": 15,
        "unit": "g"
      },
      {
        "name": "Olivolja",
        "q": 60,
        "unit": "ml"
      },
      {
        "name": "Gurka",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Tomat",
        "q": 3,
        "unit": "st"
      }
    ],
    "steps": [
      "Sätt ugnen på 200 °C. Tillaga spenaten enligt paketet, låt svalna och pressa bort vätskan.",
      "Skiva salladslöken och hacka dillen. Rör ner i spenaten med äggen och smulad salladsost med mikrobiellt löpe.",
      "Pensla en form med olja. Lägg hälften av filoarken i formen med lite olja mellan lagren. Bred ut fyllningen och täck med resten av arken, penslade på samma sätt.",
      "Skär skåror i de översta lagren. Grädda cirka 25 minuter tills pajen är gyllene och fyllningen har stannat.",
      "Skär tomater och gurka i bitar och servera till pajen."
    ],
    "allergens": [
      "Mjölk",
      "Vete",
      "Ägg"
    ],
    "photo": "recipes/dinner-100074.webp",
    "notes": "Matknyts vegetariska version. Kontrollera innehållet i färdiga produkter mot dina allergier.",
    "cuisine": "Grekland"
  },
  {
    "id": 100075,
    "title": "Spansk potatistortilla med tomatsallad",
    "minutes": 35,
    "group": "Vegetariskt",
    "servings": 4,
    "items": [
      {
        "name": "Potatis",
        "q": 700,
        "unit": "g"
      },
      {
        "name": "Ägg",
        "q": 8,
        "unit": "st"
      },
      {
        "name": "Gul lök",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Olivolja",
        "q": 50,
        "unit": "ml"
      },
      {
        "name": "Tomat",
        "q": 4,
        "unit": "st"
      },
      {
        "name": "Rödlök",
        "q": 50,
        "unit": "g"
      },
      {
        "name": "Rödvinsvinäger",
        "q": 15,
        "unit": "ml"
      }
    ],
    "steps": [
      "Skiva potatis och gul lök tunt. Stek försiktigt under lock i större delen av oljan tills potatisen är mjuk, cirka 15 minuter. Vänd då och då.",
      "Vispa äggen i en skål och vänd ner den mjuka potatisen och löken. Häll tillbaka i pannan.",
      "Stek på låg värme under lock tills äggen stannat, cirka tio minuter. Låt vila innan du skär i tårtbitar.",
      "Skär tomaterna i klyftor och strimla rödlöken. Blanda med vinäger och resten av oljan och servera bredvid."
    ],
    "allergens": [
      "Ägg"
    ],
    "photo": "recipes/dinner-100075.webp",
    "notes": "Matknyts vegetariska version. Kontrollera innehållet i färdiga produkter mot dina allergier.",
    "cuisine": "Spanien"
  },
  {
    "id": 100076,
    "title": "Ratatouille med vita bönor och rostat bröd",
    "minutes": 35,
    "group": "Vegetariskt",
    "servings": 4,
    "items": [
      {
        "name": "Aubergine",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Zucchini",
        "q": 300,
        "unit": "g"
      },
      {
        "name": "Paprika",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Gul lök",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Vitlöksklyfta",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Krossade tomater",
        "q": 400,
        "unit": "g"
      },
      {
        "name": "Vita bönor",
        "q": 460,
        "unit": "g"
      },
      {
        "name": "Olivolja",
        "q": 45,
        "unit": "ml"
      },
      {
        "name": "Torkad timjan",
        "q": 5,
        "unit": "ml"
      },
      {
        "name": "Veganskt surdegsbröd",
        "q": 8,
        "unit": "st"
      }
    ],
    "steps": [
      "Tärna aubergine, zucchini och paprika. Hacka lök och vitlök. Skölj kokta vita bönor och väg dem avrunna.",
      "Bryn auberginen i hälften av oljan i en vid gryta. Lägg åt sidan. Fräs löken och paprikan i resten av oljan.",
      "Tillsätt vitlök, timjan, tomater och aubergine. Sjud i tio minuter. Lägg i zucchini och bönor och sjud tio minuter till.",
      "Rosta två skivor veganskt surdegsbröd per person och servera till den varma grytan."
    ],
    "allergens": [
      "Vete"
    ],
    "photo": "recipes/dinner-100076.webp",
    "notes": "Matknyts veganska version. Kontrollera innehållet i färdiga produkter mot dina allergier.",
    "vegan": true,
    "cuisine": "Frankrike"
  },
  {
    "id": 100077,
    "title": "Italiensk svamprisotto med persilja",
    "minutes": 35,
    "group": "Vegetariskt",
    "servings": 4,
    "items": [
      {
        "name": "Champinjoner",
        "q": 450,
        "unit": "g"
      },
      {
        "name": "Risottoris",
        "q": 320,
        "unit": "g"
      },
      {
        "name": "Schalottenlök",
        "q": 80,
        "unit": "g"
      },
      {
        "name": "Grönsaksbuljong",
        "q": 1100,
        "unit": "ml"
      },
      {
        "name": "Olivolja",
        "q": 30,
        "unit": "ml"
      },
      {
        "name": "Riven ost",
        "q": 80,
        "unit": "g"
      },
      {
        "name": "Persilja",
        "q": 15,
        "unit": "g"
      }
    ],
    "steps": [
      "Värm färdigblandad grönsaksbuljong och håll den varm. Skiva svampen och hacka löken.",
      "Bryn svampen i hälften av oljan i en vid panna. Lägg undan. Fräs löken i resten av oljan och rör ner riset tills kanterna blir genomskinliga.",
      "Tillsätt en slev buljong åt gången. Rör ofta och låt riset suga upp vätskan innan nästa slev. Fortsätt tills riset har lite kärna kvar, cirka 20 minuter.",
      "Vänd ner svampen. Ta av värmen och rör ner lagrad riven ost med mikrobiellt löpe. Späd med lite buljong vid behov och toppa med persilja."
    ],
    "allergens": [
      "Mjölk"
    ],
    "photo": "recipes/dinner-100077.webp",
    "notes": "Matknyts vegetariska version. Kontrollera innehållet i färdiga produkter mot dina allergier. Kontrollera om buljongen innehåller selleri.",
    "cuisine": "Italien"
  },
  {
    "id": 100078,
    "title": "Pasta alla Norma med aubergine och basilika",
    "minutes": 30,
    "group": "Vegetariskt",
    "servings": 4,
    "items": [
      {
        "name": "Aubergine",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Pasta",
        "q": 360,
        "unit": "g"
      },
      {
        "name": "Vitlöksklyfta",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Olivolja",
        "q": 45,
        "unit": "ml"
      },
      {
        "name": "Passerade tomater",
        "q": 500,
        "unit": "g"
      },
      {
        "name": "Basilika",
        "q": 20,
        "unit": "g"
      },
      {
        "name": "Grekisk salladsost",
        "q": 120,
        "unit": "g"
      }
    ],
    "steps": [
      "Skär auberginen i tärningar. Bryn i omgångar i olivoljan tills bitarna mjuknar och får färg.",
      "Skiva vitlöken tunt och låt den fräsa med en kort stund. Häll på tomaterna och sjud i tio minuter.",
      "Koka äggfri rigatoni enligt paketet. Spara lite kokvatten innan du häller av.",
      "Blanda pastan med såsen och späd med kokvatten om det behövs. Riv basilikabladen och smula över salladsost med mikrobiellt löpe."
    ],
    "allergens": [
      "Mjölk",
      "Vete"
    ],
    "photo": "recipes/dinner-100078.webp",
    "notes": "Matknyts vegetariska version. Kontrollera innehållet i färdiga produkter mot dina allergier.",
    "cuisine": "Italien"
  },
  {
    "id": 100079,
    "title": "Enchiladas med sötpotatis och svarta bönor",
    "minutes": 40,
    "group": "Vegetariskt",
    "servings": 4,
    "items": [
      {
        "name": "Sötpotatis",
        "q": 500,
        "unit": "g"
      },
      {
        "name": "Svarta bönor",
        "q": 460,
        "unit": "g"
      },
      {
        "name": "Tortillabröd",
        "q": 8,
        "unit": "st"
      },
      {
        "name": "Passerade tomater",
        "q": 500,
        "unit": "g"
      },
      {
        "name": "Spiskummin",
        "q": 5,
        "unit": "ml"
      },
      {
        "name": "Paprikapulver",
        "q": 10,
        "unit": "ml"
      },
      {
        "name": "Vitlöksklyfta",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Rapsolja",
        "q": 15,
        "unit": "ml"
      },
      {
        "name": "Riven ost",
        "q": 150,
        "unit": "g"
      },
      {
        "name": "Koriander",
        "q": 15,
        "unit": "g"
      }
    ],
    "steps": [
      "Sätt ugnen på 225 °C. Skala och tärna sötpotatisen fint. Koka mjuk i cirka tio minuter och häll av.",
      "Fräs pressad vitlök och kryddor i oljan. Häll på tomater och sjud fem minuter.",
      "Mosa sötpotatisen grovt och blanda med avrunna kokta bönor och en tredjedel av såsen. Fyll bröden, rulla ihop och lägg med skarven ner i en form.",
      "Häll över resten av såsen och toppa med ost med mikrobiellt löpe. Gratinera i cirka 15 minuter och strö över koriander."
    ],
    "allergens": [
      "Vete",
      "Mjölk"
    ],
    "photo": "recipes/dinner-100079.webp",
    "notes": "Matknyts vegetariska version. Kontrollera innehållet i färdiga produkter mot dina allergier.",
    "cuisine": "Mexiko"
  },
  {
    "id": 100080,
    "title": "Quesadillas med majs, svarta bönor och tomatsalsa",
    "minutes": 20,
    "group": "Vegetariskt",
    "servings": 4,
    "items": [
      {
        "name": "Svarta bönor",
        "q": 460,
        "unit": "g"
      },
      {
        "name": "Majs",
        "q": 200,
        "unit": "g"
      },
      {
        "name": "Tortillabröd",
        "q": 8,
        "unit": "st"
      },
      {
        "name": "Riven ost",
        "q": 200,
        "unit": "g"
      },
      {
        "name": "Tomat",
        "q": 3,
        "unit": "st"
      },
      {
        "name": "Rödlök",
        "q": 50,
        "unit": "g"
      },
      {
        "name": "Lime",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Spiskummin",
        "q": 5,
        "unit": "ml"
      }
    ],
    "steps": [
      "Tärna tomaterna och finhacka rödlöken. Blanda med pressad lime till en salsa.",
      "Mosa avrunna kokta bönor lätt med spiskummin. Rör ner avrunnen majs.",
      "Bred fyllningen över halva ytan på varje tortilla. Strö över riven ost med mikrobiellt löpe och vik ihop.",
      "Stek i torr panna på medelvärme ett par minuter på varje sida. Skär i trekanter när osten smält och servera med salsan."
    ],
    "allergens": [
      "Vete",
      "Mjölk"
    ],
    "photo": "recipes/dinner-100080.webp",
    "notes": "Matknyts vegetariska version. Kontrollera innehållet i färdiga produkter mot dina allergier.",
    "cuisine": "Mexiko"
  },
  {
    "id": 100081,
    "title": "Chili sin carne med ris",
    "minutes": 30,
    "group": "Vegetariskt",
    "servings": 4,
    "items": [
      {
        "name": "Kidneybönor",
        "q": 460,
        "unit": "g"
      },
      {
        "name": "Svarta bönor",
        "q": 230,
        "unit": "g"
      },
      {
        "name": "Majs",
        "q": 150,
        "unit": "g"
      },
      {
        "name": "Paprika",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Gul lök",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Rapsolja",
        "q": 15,
        "unit": "ml"
      },
      {
        "name": "Spiskummin",
        "q": 10,
        "unit": "ml"
      },
      {
        "name": "Paprikapulver",
        "q": 10,
        "unit": "ml"
      },
      {
        "name": "Chiliflakes",
        "q": 1,
        "unit": "g"
      },
      {
        "name": "Krossade tomater",
        "q": 500,
        "unit": "g"
      },
      {
        "name": "Lime",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Ris",
        "q": 280,
        "unit": "g"
      }
    ],
    "steps": [
      "Koka riset enligt paketet.",
      "Hacka lök och paprika. Fräs i oljan tills löken är blank och rör ner spiskummin, paprikapulver och chiliflakes.",
      "Häll i tomaterna och låt puttra tio minuter. Skölj de kokta bönorna och häll av majsen.",
      "Vänd ner bönor och majs. Låt sjuda i åtta minuter och smaka av med pressad lime."
    ],
    "allergens": [],
    "photo": "recipes/dinner-100081.webp",
    "notes": "Matknyts veganska version. Kontrollera innehållet i färdiga produkter mot dina allergier.",
    "vegan": true
  },
  {
    "id": 100082,
    "title": "Svartbönburgare med avokado och klyftpotatis",
    "minutes": 40,
    "group": "Vegetariskt",
    "servings": 4,
    "items": [
      {
        "name": "Svarta bönor",
        "q": 460,
        "unit": "g"
      },
      {
        "name": "Havregryn",
        "q": 60,
        "unit": "g"
      },
      {
        "name": "Ägg",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Paprikapulver",
        "q": 5,
        "unit": "ml"
      },
      {
        "name": "Potatis",
        "q": 800,
        "unit": "g"
      },
      {
        "name": "Rapsolja",
        "q": 45,
        "unit": "ml"
      },
      {
        "name": "Hamburgerbröd",
        "q": 4,
        "unit": "st"
      },
      {
        "name": "Avokado",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Tomat",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Sallad",
        "q": 80,
        "unit": "g"
      }
    ],
    "steps": [
      "Sätt ugnen på 225 °C. Skär potatisen i klyftor, blanda med två tredjedelar av oljan och rosta i cirka 30 minuter.",
      "Skölj avrunna kokta bönor och torka dem väl. Mosa med havregryn, ägg och paprikapulver. Låt stå tio minuter.",
      "Forma en biff per portion. Stek i resten av oljan på medelvärme i cirka fem minuter per sida tills biffarna är fasta och genomstekta.",
      "Rosta bröden. Mosa avokadon och skiva tomaterna. Bygg burgare med sallad, biffar, avokado och tomat. Servera med potatisen."
    ],
    "allergens": [
      "Vete",
      "Ägg"
    ],
    "photo": "recipes/dinner-100082.webp",
    "notes": "Matknyts vegetariska version. Kontrollera innehållet i färdiga produkter mot dina allergier. Välj vegetariska hamburgerbröd utan sesam, mjölk eller soja.",
    "cuisine": "USA"
  },
  {
    "id": 100083,
    "title": "Vegetarisk pad thai med tofu och jordnötter",
    "minutes": 30,
    "group": "Vegetariskt",
    "servings": 4,
    "items": [
      {
        "name": "Tofu",
        "q": 400,
        "unit": "g"
      },
      {
        "name": "Risnudlar",
        "q": 300,
        "unit": "g"
      },
      {
        "name": "Ägg",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Böngroddar",
        "q": 200,
        "unit": "g"
      },
      {
        "name": "Salladslök",
        "q": 60,
        "unit": "g"
      },
      {
        "name": "Soja",
        "q": 45,
        "unit": "ml"
      },
      {
        "name": "Tamarindpasta",
        "q": 30,
        "unit": "ml"
      },
      {
        "name": "Socker",
        "q": 25,
        "unit": "ml"
      },
      {
        "name": "Lime",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Rapsolja",
        "q": 30,
        "unit": "ml"
      },
      {
        "name": "Jordnötter",
        "q": 60,
        "unit": "g"
      }
    ],
    "steps": [
      "Tillaga risnudlarna enligt förpackningen och häll av. Vispa ihop soja, mild tamarindpasta, socker och lite pressad lime.",
      "Torka fast tofu, skär den i kuber och stek gyllene i oljan. Skiva salladslöken och låt den vita delen steka med.",
      "Skjut tofun åt sidan. Knäck äggen i pannan och rör tills de stelnat. Tillsätt böngroddarna och stek tills de är genomvarma.",
      "Vänd ner nudlar och sås. Stek under omrörning tills nudlarna sugit upp såsen. Toppa med grön salladslök, hackade jordnötter och lime."
    ],
    "allergens": [
      "Soja",
      "Vete",
      "Ägg",
      "Jordnötter"
    ],
    "photo": "recipes/dinner-100083.webp",
    "notes": "Matknyts vegetariska version. Kontrollera innehållet i färdiga produkter mot dina allergier."
  },
  {
    "id": 100084,
    "title": "Grön thaicurry med tofu och jasminris",
    "minutes": 25,
    "group": "Vegetariskt",
    "servings": 4,
    "items": [
      {
        "name": "Tofu",
        "q": 400,
        "unit": "g"
      },
      {
        "name": "Broccoli",
        "q": 300,
        "unit": "g"
      },
      {
        "name": "Haricots verts",
        "q": 150,
        "unit": "g"
      },
      {
        "name": "Paprika",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Vegansk grön currypasta",
        "q": 30,
        "unit": "ml"
      },
      {
        "name": "Kokosmjölk",
        "q": 400,
        "unit": "ml"
      },
      {
        "name": "Rapsolja",
        "q": 15,
        "unit": "ml"
      },
      {
        "name": "Lime",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Jasminris",
        "q": 280,
        "unit": "g"
      }
    ],
    "steps": [
      "Koka jasminriset enligt paketet.",
      "Skär tofun i kuber, dela broccolin i små buketter och strimla paprikan.",
      "Fräs vegansk grön currypasta i oljan i en minut. Rör i kokosmjölken och låt sjuda.",
      "Tillsätt bönorna och följ förpackningens koktid. Lägg i broccoli, paprika och tofu de sista fem minuterna. Smaka av med lime."
    ],
    "allergens": [
      "Soja"
    ],
    "photo": "recipes/dinner-100084.webp",
    "notes": "Matknyts veganska version. Kontrollera innehållet i färdiga produkter mot dina allergier.",
    "vegan": true
  },
  {
    "id": 100085,
    "title": "Bibimbap med svamp och stekt ägg",
    "minutes": 35,
    "group": "Vegetariskt",
    "servings": 4,
    "items": [
      {
        "name": "Ägg",
        "q": 4,
        "unit": "st"
      },
      {
        "name": "Champinjoner",
        "q": 300,
        "unit": "g"
      },
      {
        "name": "Morötter",
        "q": 3,
        "unit": "st"
      },
      {
        "name": "Gurka",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Spenat",
        "q": 200,
        "unit": "g"
      },
      {
        "name": "Sesamolja",
        "q": 20,
        "unit": "ml"
      },
      {
        "name": "Rapsolja",
        "q": 20,
        "unit": "ml"
      },
      {
        "name": "Soja",
        "q": 30,
        "unit": "ml"
      },
      {
        "name": "Gochujang",
        "q": 30,
        "unit": "g"
      },
      {
        "name": "Risvinäger",
        "q": 15,
        "unit": "ml"
      },
      {
        "name": "Ris",
        "q": 280,
        "unit": "g"
      }
    ],
    "steps": [
      "Koka riset enligt paketet.",
      "Strimla morötter och gurka och skiva svampen. Rör ihop vegetarisk gochujang med vinäger och hälften av sesamoljan.",
      "Stek svamp, morötter och spenat var för sig i lite rapsolja. Smaksätt med soja och resten av sesamoljan. Lägg grönsakerna i separata högar tillsammans med gurkan.",
      "Stek ett ägg per person i resten av rapsoljan. Lägg överst och servera med chilipastan. Blanda i skålen precis före första tuggan."
    ],
    "allergens": [
      "Soja",
      "Vete",
      "Ägg",
      "Sesam"
    ],
    "photo": "recipes/dinner-100085.webp",
    "notes": "Matknyts vegetariska version. Kontrollera innehållet i färdiga produkter mot dina allergier.",
    "cuisine": "Sydkorea"
  },
  {
    "id": 100086,
    "title": "Japansk katsucurry med panerad tofu och ris",
    "minutes": 35,
    "group": "Vegetariskt",
    "servings": 4,
    "items": [
      {
        "name": "Tofu",
        "q": 500,
        "unit": "g"
      },
      {
        "name": "Panko",
        "q": 100,
        "unit": "g"
      },
      {
        "name": "Ägg",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Vetemjöl",
        "q": 45,
        "unit": "g"
      },
      {
        "name": "Gul lök",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Morötter",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Mild gul curry",
        "q": 15,
        "unit": "ml"
      },
      {
        "name": "Grönsaksbuljong",
        "q": 500,
        "unit": "ml"
      },
      {
        "name": "Soja",
        "q": 20,
        "unit": "ml"
      },
      {
        "name": "Rapsolja",
        "q": 60,
        "unit": "ml"
      },
      {
        "name": "Ris",
        "q": 280,
        "unit": "g"
      }
    ],
    "steps": [
      "Koka riset enligt paketet.",
      "Hacka lök och skiva morötter tunt. Fräs i en fjärdedel av oljan. Strö över curry och en tredjedel av mjölet. Vispa ner färdigblandad grönsaksbuljong och soja. Sjud i 15 minuter.",
      "Pressa vätskan ur fast tofu och skär i centimetertjocka skivor. Vänd i resten av mjölet, uppvispat ägg och till sist panko.",
      "Stek gyllene på båda sidor i resten av oljan. Skär i remsor och servera med currysåsen vid sidan så att paneringen förblir frasig."
    ],
    "allergens": [
      "Soja",
      "Vete",
      "Ägg"
    ],
    "photo": "recipes/dinner-100086.webp",
    "notes": "Matknyts vegetariska version. Kontrollera innehållet i färdiga produkter mot dina allergier. Kontrollera om buljongen innehåller selleri.",
    "cuisine": "Japan"
  },
  {
    "id": 100087,
    "title": "Kung pao-tofu med jordnötter och ris",
    "minutes": 25,
    "group": "Vegetariskt",
    "servings": 4,
    "items": [
      {
        "name": "Tofu",
        "q": 500,
        "unit": "g"
      },
      {
        "name": "Paprika",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Salladslök",
        "q": 80,
        "unit": "g"
      },
      {
        "name": "Jordnötter",
        "q": 70,
        "unit": "g"
      },
      {
        "name": "Vitlöksklyfta",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Ingefära",
        "q": 15,
        "unit": "ml"
      },
      {
        "name": "Soja",
        "q": 45,
        "unit": "ml"
      },
      {
        "name": "Risvinäger",
        "q": 30,
        "unit": "ml"
      },
      {
        "name": "Socker",
        "q": 20,
        "unit": "ml"
      },
      {
        "name": "Majsstärkelse",
        "q": 20,
        "unit": "g"
      },
      {
        "name": "Vatten",
        "q": 100,
        "unit": "ml"
      },
      {
        "name": "Chiliflakes",
        "q": 1,
        "unit": "g"
      },
      {
        "name": "Rapsolja",
        "q": 30,
        "unit": "ml"
      },
      {
        "name": "Ris",
        "q": 280,
        "unit": "g"
      }
    ],
    "steps": [
      "Koka riset enligt paketet.",
      "Vispa ihop vatten, soja, vinäger, socker och halva majsstärkelsen. Torka tofun och vänd tärningarna i resten av stärkelsen.",
      "Stek tofun frasig i oljan och lyft ur. Woka tärnad paprika, skivad salladslök, hackad vitlök, riven ingefära och chili i samma panna.",
      "Rör om i såsen och häll ner den i pannan. När den tjocknar, vänd ner tofu och rostade jordnötter och servera direkt."
    ],
    "allergens": [
      "Soja",
      "Vete",
      "Jordnötter"
    ],
    "photo": "recipes/dinner-100087.webp",
    "notes": "Matknyts veganska version. Kontrollera innehållet i färdiga produkter mot dina allergier. Mät ingefäran finriven.",
    "vegan": true,
    "cuisine": "Kina"
  },
  {
    "id": 100088,
    "title": "Gado-gado med tofu och jordnötssås",
    "minutes": 30,
    "group": "Vegetariskt",
    "servings": 4,
    "items": [
      {
        "name": "Tofu",
        "q": 300,
        "unit": "g"
      },
      {
        "name": "Potatis",
        "q": 600,
        "unit": "g"
      },
      {
        "name": "Ägg",
        "q": 4,
        "unit": "st"
      },
      {
        "name": "Haricots verts",
        "q": 250,
        "unit": "g"
      },
      {
        "name": "Gurka",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Jordnötssmör",
        "q": 100,
        "unit": "g"
      },
      {
        "name": "Lime",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Soja",
        "q": 30,
        "unit": "ml"
      },
      {
        "name": "Vatten",
        "q": 100,
        "unit": "ml"
      },
      {
        "name": "Rapsolja",
        "q": 15,
        "unit": "ml"
      }
    ],
    "steps": [
      "Dela potatisen i jämnstora bitar och koka mjuk. Koka äggen i en separat kastrull i nio minuter. Kyl, skala och halvera.",
      "Koka bönorna enligt paketet och häll av. Skiva gurkan. Torka och tärna tofun och stek den gyllene i oljan.",
      "Rör ihop jordnötssmör, pressad lime och soja. Vispa ner varmt vatten lite i taget tills såsen är krämig.",
      "Lägg upp potatis, bönor, gurka, ägg och tofu på ett fat och ringla jordnötssåsen över."
    ],
    "allergens": [
      "Soja",
      "Vete",
      "Jordnötter",
      "Ägg"
    ],
    "photo": "recipes/dinner-100088.webp",
    "notes": "Matknyts vegetariska version. Kontrollera innehållet i färdiga produkter mot dina allergier.",
    "cuisine": "Indonesien"
  },
  {
    "id": 100089,
    "title": "Västafrikanskt inspirerad jordnötsgryta med ris",
    "minutes": 35,
    "group": "Vegetariskt",
    "servings": 4,
    "items": [
      {
        "name": "Sötpotatis",
        "q": 650,
        "unit": "g"
      },
      {
        "name": "Jordnötssmör",
        "q": 120,
        "unit": "g"
      },
      {
        "name": "Spenat",
        "q": 150,
        "unit": "g"
      },
      {
        "name": "Krossade tomater",
        "q": 400,
        "unit": "g"
      },
      {
        "name": "Gul lök",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Vitlöksklyfta",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Ingefära",
        "q": 20,
        "unit": "ml"
      },
      {
        "name": "Chiliflakes",
        "q": 1,
        "unit": "g"
      },
      {
        "name": "Rapsolja",
        "q": 15,
        "unit": "ml"
      },
      {
        "name": "Vatten",
        "q": 500,
        "unit": "ml"
      },
      {
        "name": "Ris",
        "q": 280,
        "unit": "g"
      }
    ],
    "steps": [
      "Koka riset enligt paketet.",
      "Skala sötpotatisen och skär i små kuber. Hacka lök och vitlök och riv ingefäran.",
      "Fräs lök, vitlök, ingefära och chili i olja. Tillsätt sötpotatis, tomater och vatten. Sjud tills sötpotatisen är mjuk, cirka 18 minuter.",
      "Rör ut jordnötssmöret i en skål med lite varm vätska från grytan. Rör ner blandningen, vänd i spenaten och låt puttra ytterligare två minuter."
    ],
    "allergens": [
      "Jordnötter"
    ],
    "photo": "recipes/dinner-100089.webp",
    "notes": "Matknyts veganska version. Kontrollera innehållet i färdiga produkter mot dina allergier. Mät ingefäran finriven.",
    "vegan": true
  },
  {
    "id": 100090,
    "title": "Fattoush med kikärtor och rostad pita",
    "minutes": 20,
    "group": "Vegetariskt",
    "vegan": true,
    "servings": 4,
    "items": [
      {
        "name": "Kokta kikärtor",
        "q": 460,
        "unit": "g"
      },
      {
        "name": "Veganskt pitabröd",
        "q": 4,
        "unit": "st"
      },
      {
        "name": "Gurka",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Tomat",
        "q": 4,
        "unit": "st"
      },
      {
        "name": "Rädisor",
        "q": 100,
        "unit": "g"
      },
      {
        "name": "Sallad",
        "q": 150,
        "unit": "g"
      },
      {
        "name": "Mynta",
        "q": 15,
        "unit": "g"
      },
      {
        "name": "Citron",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Olivolja",
        "q": 45,
        "unit": "ml"
      },
      {
        "name": "Sumak",
        "q": 10,
        "unit": "ml"
      }
    ],
    "steps": [
      "Klipp pitabröden i trekanter. Vänd i en tredjedel av oljan och rosta i 200 °C i 6–8 minuter.",
      "Tärna gurka och tomat, skiva rädisorna tunt och riv salladen. Skölj kikärtorna och låt rinna av.",
      "Vispa citronsaft med sumak och resten av oljan. Vänd ihop med grönsaker, mynta och kikärtor. Lägg på brödet precis före servering."
    ],
    "allergens": [
      "Vete"
    ],
    "photo": "recipes/dinner-100090.webp",
    "notes": "Matknyts veganska version. Välj veganska produkter och kontrollera allergener på förpackningen."
  },
  {
    "id": 100091,
    "title": "İmam bayıldı med bulgur",
    "minutes": 50,
    "group": "Vegetariskt",
    "vegan": true,
    "servings": 4,
    "items": [
      {
        "name": "Aubergine",
        "q": 4,
        "unit": "st"
      },
      {
        "name": "Gul lök",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Tomat",
        "q": 5,
        "unit": "st"
      },
      {
        "name": "Vitlöksklyfta",
        "q": 4,
        "unit": "st"
      },
      {
        "name": "Olivolja",
        "q": 75,
        "unit": "ml"
      },
      {
        "name": "Persilja",
        "q": 20,
        "unit": "g"
      },
      {
        "name": "Bulgur",
        "q": 250,
        "unit": "g"
      }
    ],
    "steps": [
      "Halvera auberginerna på längden och skär ett rutmönster i fruktköttet. Pensla med halva oljan och baka i 220 °C i 25 minuter.",
      "Skiva löken tunt och stek mjuk i resten av oljan. Tillsätt hackad vitlök och tärnade tomater. Sjud i tio minuter.",
      "Tryck ner mitten av varje auberginehalva med en sked. Fyll med tomatröran och baka ytterligare 15 minuter tills auberginen är helt mjuk.",
      "Koka bulgur enligt anvisningen på paketet. Servera med auberginerna och hackad persilja."
    ],
    "allergens": [
      "Vete"
    ],
    "photo": "recipes/dinner-100091.webp",
    "notes": "Matknyts veganska version. Välj veganska produkter och kontrollera allergener på förpackningen.",
    "cuisine": "Turkiet"
  },
  {
    "id": 100092,
    "title": "Egyptisk koshari med krispig lök",
    "minutes": 35,
    "group": "Vegetariskt",
    "vegan": true,
    "servings": 4,
    "items": [
      {
        "name": "Gröna linser",
        "q": 230,
        "unit": "g"
      },
      {
        "name": "Kokta kikärtor",
        "q": 230,
        "unit": "g"
      },
      {
        "name": "Ris",
        "q": 160,
        "unit": "g"
      },
      {
        "name": "Veganska makaroner",
        "q": 160,
        "unit": "g"
      },
      {
        "name": "Gul lök",
        "q": 3,
        "unit": "st"
      },
      {
        "name": "Rapsolja",
        "q": 60,
        "unit": "ml"
      },
      {
        "name": "Passerade tomater",
        "q": 400,
        "unit": "g"
      },
      {
        "name": "Vitlöksklyfta",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Spiskummin",
        "q": 5,
        "unit": "ml"
      },
      {
        "name": "Vitvinsvinäger",
        "q": 15,
        "unit": "ml"
      }
    ],
    "steps": [
      "Använd avrunna kokta linser. Koka ris och makaroner var för sig enligt förpackningarna.",
      "Skiva löken tunt och stek i omgångar i oljan tills den är gyllene och krispig. Lyft upp på hushållspapper.",
      "Fräs hackad vitlök och spiskummin i lite av lökoljan. Tillsätt tomater och vinäger och sjud tio minuter.",
      "Värm linserna och de avrunna kikärtorna. Varva ris, linser, makaroner och kikärtor i skålar. Avsluta med tomatsås och lök."
    ],
    "allergens": [
      "Vete"
    ],
    "photo": "recipes/dinner-100092.webp",
    "notes": "Matknyts veganska version. Välj veganska produkter och kontrollera allergener på förpackningen."
  },
  {
    "id": 100093,
    "title": "Misir wot med injera och vitkål",
    "minutes": 35,
    "group": "Vegetariskt",
    "vegan": true,
    "servings": 4,
    "items": [
      {
        "name": "Röda linser",
        "q": 300,
        "unit": "g"
      },
      {
        "name": "Gul lök",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Vitlöksklyfta",
        "q": 3,
        "unit": "st"
      },
      {
        "name": "Ingefära",
        "q": 15,
        "unit": "ml"
      },
      {
        "name": "Berbere",
        "q": 10,
        "unit": "ml"
      },
      {
        "name": "Tomatpuré",
        "q": 30,
        "unit": "ml"
      },
      {
        "name": "Rapsolja",
        "q": 45,
        "unit": "ml"
      },
      {
        "name": "Vatten",
        "q": 850,
        "unit": "ml"
      },
      {
        "name": "Vitkål",
        "q": 350,
        "unit": "g"
      },
      {
        "name": "Injera av teff",
        "q": 4,
        "unit": "st"
      }
    ],
    "steps": [
      "Hacka lök och vitlök. Stek mjukt i två tredjedelar av oljan. Fräs med riven ingefära, berbere och tomatpuré en minut.",
      "Skölj linserna, rör ner dem och häll på vatten. Sjud i cirka 20 minuter tills linserna är mjuka och grytan tjock. Rör ofta.",
      "Strimla vitkålen och stek mjuk i resten av oljan. Värm färdig vegansk injera bakad på teff och servera med kål och linsgryta."
    ],
    "allergens": [],
    "photo": "recipes/dinner-100093.webp",
    "notes": "Matknyts veganska version. Välj veganska produkter och kontrollera allergener på förpackningen."
  },
  {
    "id": 100094,
    "title": "Jollofris med svartögda bönor och matbanan",
    "minutes": 40,
    "group": "Vegetariskt",
    "vegan": true,
    "servings": 4,
    "items": [
      {
        "name": "Ris",
        "q": 300,
        "unit": "g"
      },
      {
        "name": "Svartögda bönor",
        "q": 460,
        "unit": "g"
      },
      {
        "name": "Paprika",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Passerade tomater",
        "q": 300,
        "unit": "g"
      },
      {
        "name": "Gul lök",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Vitlöksklyfta",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Torkad timjan",
        "q": 5,
        "unit": "ml"
      },
      {
        "name": "Rapsolja",
        "q": 45,
        "unit": "ml"
      },
      {
        "name": "Vatten",
        "q": 350,
        "unit": "ml"
      },
      {
        "name": "Matbanan",
        "q": 2,
        "unit": "st"
      }
    ],
    "steps": [
      "Mixa paprika, lök och vitlök med tomaterna. Fräs purén med timjan i halva oljan i en gryta i cirka åtta minuter.",
      "Rör ner sköljt långkornigt ris och vatten. Sjud på svag värme under tätt lock i cirka 20 minuter. Tillsätt mer vatten om riset behöver det.",
      "Skala mogna matbananer och skär i sneda skivor. Stek gyllene på båda sidor i resten av oljan.",
      "Vänd ner kokta avrunna svartögda bönor i riset och värm igenom. Servera med matbananen."
    ],
    "allergens": [],
    "photo": "recipes/dinner-100094.webp",
    "notes": "Matknyts veganska version. Välj veganska produkter och kontrollera allergener på förpackningen."
  },
  {
    "id": 100095,
    "title": "Rajma masala med basmatiris",
    "minutes": 30,
    "group": "Vegetariskt",
    "vegan": true,
    "servings": 4,
    "items": [
      {
        "name": "Kidneybönor",
        "q": 600,
        "unit": "g"
      },
      {
        "name": "Basmatiris",
        "q": 280,
        "unit": "g"
      },
      {
        "name": "Krossade tomater",
        "q": 400,
        "unit": "g"
      },
      {
        "name": "Gul lök",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Vitlöksklyfta",
        "q": 3,
        "unit": "st"
      },
      {
        "name": "Ingefära",
        "q": 15,
        "unit": "ml"
      },
      {
        "name": "Garam masala",
        "q": 10,
        "unit": "ml"
      },
      {
        "name": "Spiskummin",
        "q": 5,
        "unit": "ml"
      },
      {
        "name": "Rapsolja",
        "q": 30,
        "unit": "ml"
      },
      {
        "name": "Koriander",
        "q": 15,
        "unit": "g"
      },
      {
        "name": "Vatten",
        "q": 150,
        "unit": "ml"
      }
    ],
    "steps": [
      "Koka basmatiriset enligt paketet.",
      "Hacka lök och vitlök och riv ingefäran. Stek mjukt i olja med spiskummin. Rör i garam masala.",
      "Tillsätt tomater, vatten och kokta avrunna kidneybönor. Mosa en del av bönorna i grytan för en krämigare konsistens.",
      "Sjud i 15 minuter och strö hackad koriander över grytan."
    ],
    "allergens": [],
    "photo": "recipes/dinner-100095.webp",
    "notes": "Matknyts veganska version. Välj veganska produkter och kontrollera allergener på förpackningen.",
    "cuisine": "Indien"
  },
  {
    "id": 100096,
    "title": "Nepalesiska momo med tofu och tomatchutney",
    "minutes": 50,
    "group": "Vegetariskt",
    "vegan": true,
    "servings": 4,
    "items": [
      {
        "name": "Tofu",
        "q": 300,
        "unit": "g"
      },
      {
        "name": "Veganska dumplingsark",
        "q": 32,
        "unit": "st"
      },
      {
        "name": "Vitkål",
        "q": 200,
        "unit": "g"
      },
      {
        "name": "Morötter",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Salladslök",
        "q": 50,
        "unit": "g"
      },
      {
        "name": "Ingefära",
        "q": 15,
        "unit": "ml"
      },
      {
        "name": "Soja",
        "q": 30,
        "unit": "ml"
      },
      {
        "name": "Rapsolja",
        "q": 30,
        "unit": "ml"
      },
      {
        "name": "Tomat",
        "q": 4,
        "unit": "st"
      },
      {
        "name": "Vitlöksklyfta",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Chiliflakes",
        "q": 1,
        "unit": "g"
      }
    ],
    "steps": [
      "Finstrimla kål och salladslök. Riv morötter och ingefära. Smula tofun och stek med grönsakerna i halva oljan tills fyllningen är torr. Smaksätt med soja och låt svalna.",
      "Hacka tomater och vitlök. Fräs i resten av oljan med chili och sjud till en tjock chutney i cirka 15 minuter. Mixa slät.",
      "Lägg en liten sked fyllning på varje degark. Fukta kanterna, vik ihop och nyp tätt. Stek eventuell fyllning som blir över och servera bredvid.",
      "Ånga knytena i omgångar på hålat bakplåtspapper i en ånginsats i cirka 10–12 minuter tills degen är genomlagad. Doppa i chutneyn."
    ],
    "allergens": [
      "Soja",
      "Vete"
    ],
    "photo": "recipes/dinner-100096.webp",
    "notes": "Matknyts veganska version. Välj veganska produkter och kontrollera allergener på förpackningen."
  },
  {
    "id": 100097,
    "title": "Phở chay med tofu och svamp",
    "minutes": 30,
    "group": "Vegetariskt",
    "vegan": true,
    "servings": 4,
    "items": [
      {
        "name": "Tofu",
        "q": 400,
        "unit": "g"
      },
      {
        "name": "Risnudlar",
        "q": 300,
        "unit": "g"
      },
      {
        "name": "Champinjoner",
        "q": 250,
        "unit": "g"
      },
      {
        "name": "Vegansk grönsaksbuljong",
        "q": 1500,
        "unit": "ml"
      },
      {
        "name": "Ingefära",
        "q": 30,
        "unit": "ml"
      },
      {
        "name": "Stjärnanis",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Soja",
        "q": 30,
        "unit": "ml"
      },
      {
        "name": "Böngroddar",
        "q": 150,
        "unit": "g"
      },
      {
        "name": "Basilika",
        "q": 20,
        "unit": "g"
      },
      {
        "name": "Lime",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Rapsolja",
        "q": 15,
        "unit": "ml"
      }
    ],
    "steps": [
      "Sjud färdigblandad buljong med riven ingefära och stjärnanis i 15 minuter. Sila och smaka av med soja.",
      "Tärna tofun och skiva svampen. Stek gyllene i oljan. Tillaga risnudlarna enligt förpackningen.",
      "Koka upp buljongen med böngroddarna och låt dem bli ordentligt genomvarma. Fördela nudlar, tofu och svamp i skålar.",
      "Slå på den heta buljongen och toppa med basilika och pressad lime."
    ],
    "allergens": [
      "Soja",
      "Vete"
    ],
    "photo": "recipes/dinner-100097.webp",
    "notes": "Matknyts veganska version. Välj veganska produkter och kontrollera allergener på förpackningen.",
    "cuisine": "Vietnam"
  },
  {
    "id": 100098,
    "title": "Misoramen med tofu, majs och pak choi",
    "minutes": 25,
    "group": "Vegetariskt",
    "vegan": true,
    "servings": 4,
    "items": [
      {
        "name": "Tofu",
        "q": 400,
        "unit": "g"
      },
      {
        "name": "Veganska ramennudlar",
        "q": 300,
        "unit": "g"
      },
      {
        "name": "Vegansk grönsaksbuljong",
        "q": 1200,
        "unit": "ml"
      },
      {
        "name": "Misopasta",
        "q": 60,
        "unit": "g"
      },
      {
        "name": "Pak choi",
        "q": 300,
        "unit": "g"
      },
      {
        "name": "Majs",
        "q": 200,
        "unit": "g"
      },
      {
        "name": "Salladslök",
        "q": 60,
        "unit": "g"
      },
      {
        "name": "Sesamolja",
        "q": 15,
        "unit": "ml"
      }
    ],
    "steps": [
      "Skär tofun i kuber, skiva löken och dela pak choi på längden. Stek tofun i sesamolja.",
      "Koka äggfria nudlar enligt paketet. Sjud pak choi och avrunnen majs i färdigblandad buljong tills kålen mjuknar.",
      "Ta av från värmen. Lös upp vegansk miso utan fiskbuljong i en kopp av buljongen och rör tillbaka i grytan.",
      "Lägg nudlar och tofu i skålar. Häll på buljongen med grönsakerna och strö över salladslök."
    ],
    "allergens": [
      "Soja",
      "Vete",
      "Sesam"
    ],
    "photo": "recipes/dinner-100098.webp",
    "notes": "Matknyts veganska version. Välj veganska produkter och kontrollera allergener på förpackningen.",
    "cuisine": "Japan"
  },
  {
    "id": 100099,
    "title": "Mapo tofu med svamp och ris",
    "minutes": 25,
    "group": "Vegetariskt",
    "vegan": true,
    "servings": 4,
    "items": [
      {
        "name": "Tofu",
        "q": 600,
        "unit": "g"
      },
      {
        "name": "Champinjoner",
        "q": 250,
        "unit": "g"
      },
      {
        "name": "Doubanjiang",
        "q": 30,
        "unit": "g"
      },
      {
        "name": "Vitlöksklyfta",
        "q": 3,
        "unit": "st"
      },
      {
        "name": "Ingefära",
        "q": 15,
        "unit": "ml"
      },
      {
        "name": "Rapsolja",
        "q": 30,
        "unit": "ml"
      },
      {
        "name": "Vatten",
        "q": 300,
        "unit": "ml"
      },
      {
        "name": "Majsstärkelse",
        "q": 10,
        "unit": "g"
      },
      {
        "name": "Salladslök",
        "q": 50,
        "unit": "g"
      },
      {
        "name": "Sichuanpeppar",
        "q": 2,
        "unit": "g"
      },
      {
        "name": "Ris",
        "q": 280,
        "unit": "g"
      }
    ],
    "steps": [
      "Koka riset enligt paketet.",
      "Finhacka svampen och stek tills vätskan försvunnit. Tillsätt olja, hackad vitlök, riven ingefära och vegansk doubanjiang. Fräs en minut.",
      "Spara en skvätt kallt vatten till stärkelsen och häll resten i pannan. Skär mjuk tofu i kuber och låt sjuda i såsen fem minuter.",
      "Rör ut stärkelsen i det kalla vattnet. Häll i och skaka pannan försiktigt tills såsen tjocknar. Toppa med mortlad sichuanpeppar och skivad salladslök."
    ],
    "allergens": [
      "Soja",
      "Vete"
    ],
    "photo": "recipes/dinner-100099.webp",
    "notes": "Matknyts veganska version. Välj veganska produkter och kontrollera allergener på förpackningen.",
    "cuisine": "Kina"
  },
  {
    "id": 100100,
    "title": "Singaporenudlar med tofu och curry",
    "minutes": 25,
    "group": "Vegetariskt",
    "vegan": true,
    "servings": 4,
    "items": [
      {
        "name": "Risnudlar",
        "q": 300,
        "unit": "g"
      },
      {
        "name": "Tofu",
        "q": 400,
        "unit": "g"
      },
      {
        "name": "Paprika",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Morötter",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Böngroddar",
        "q": 150,
        "unit": "g"
      },
      {
        "name": "Mild gul curry",
        "q": 15,
        "unit": "ml"
      },
      {
        "name": "Soja",
        "q": 45,
        "unit": "ml"
      },
      {
        "name": "Rapsolja",
        "q": 30,
        "unit": "ml"
      },
      {
        "name": "Lime",
        "q": 1,
        "unit": "st"
      }
    ],
    "steps": [
      "Tillaga tunna risnudlar enligt paketet. Skölj hastigt i kallt vatten och låt rinna av.",
      "Skär tofun i kuber och bryn i halva oljan. Lägg åt sidan. Strimla paprika och morötter.",
      "Woka grönsakerna med böngroddarna i resten av oljan tills groddarna är genomvarma. Strö över curry och rör om.",
      "Tillsätt nudlar, tofu och soja. Vänd runt på hög värme tills allt är varmt och pressa över lime."
    ],
    "allergens": [
      "Soja",
      "Vete"
    ],
    "photo": "recipes/dinner-100100.webp",
    "notes": "Matknyts veganska version. Välj veganska produkter och kontrollera allergener på förpackningen."
  },
  {
    "id": 100101,
    "title": "Filippinsk tofu adobo med ris",
    "minutes": 30,
    "group": "Vegetariskt",
    "vegan": true,
    "servings": 4,
    "items": [
      {
        "name": "Tofu",
        "q": 600,
        "unit": "g"
      },
      {
        "name": "Ris",
        "q": 280,
        "unit": "g"
      },
      {
        "name": "Gul lök",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Vitlöksklyfta",
        "q": 5,
        "unit": "st"
      },
      {
        "name": "Soja",
        "q": 60,
        "unit": "ml"
      },
      {
        "name": "Risvinäger",
        "q": 45,
        "unit": "ml"
      },
      {
        "name": "Vatten",
        "q": 150,
        "unit": "ml"
      },
      {
        "name": "Lagerblad",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Svartpeppar",
        "q": 2,
        "unit": "ml"
      },
      {
        "name": "Rapsolja",
        "q": 30,
        "unit": "ml"
      },
      {
        "name": "Haricots verts",
        "q": 250,
        "unit": "g"
      }
    ],
    "steps": [
      "Koka riset enligt paketet.",
      "Pressa vätskan ur fast tofu och skär i stora kuber. Bryn i oljan och tillsätt skivad lök och vitlök.",
      "Häll på soja, vinäger och vatten. Lägg i lagerblad och peppar. Sjud utan lock i 12 minuter tills såsen täcker tofun i ett tunt lager.",
      "Koka bönorna enligt förpackningen. Ta upp lagerbladen och servera bönorna till tofun."
    ],
    "allergens": [
      "Soja",
      "Vete"
    ],
    "photo": "recipes/dinner-100101.webp",
    "notes": "Matknyts veganska version. Välj veganska produkter och kontrollera allergener på förpackningen."
  },
  {
    "id": 100102,
    "title": "Jerkrostad blomkål med kokosris och bönor",
    "minutes": 35,
    "group": "Vegetariskt",
    "vegan": true,
    "servings": 4,
    "items": [
      {
        "name": "Blomkål",
        "q": 800,
        "unit": "g"
      },
      {
        "name": "Ris",
        "q": 280,
        "unit": "g"
      },
      {
        "name": "Kokosmjölk",
        "q": 300,
        "unit": "ml"
      },
      {
        "name": "Vatten",
        "q": 300,
        "unit": "ml"
      },
      {
        "name": "Kidneybönor",
        "q": 460,
        "unit": "g"
      },
      {
        "name": "Kryddpeppar",
        "q": 3,
        "unit": "g"
      },
      {
        "name": "Torkad timjan",
        "q": 5,
        "unit": "ml"
      },
      {
        "name": "Chiliflakes",
        "q": 1,
        "unit": "g"
      },
      {
        "name": "Vitlöksklyfta",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Lime",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Rapsolja",
        "q": 30,
        "unit": "ml"
      }
    ],
    "steps": [
      "Sätt ugnen på 225 °C. Blanda malen kryddpeppar, timjan, chili och pressad vitlök med olja och saft från hälften av limen.",
      "Dela blomkålen i buketter och vänd i kryddoljan. Rosta på plåt i cirka 25 minuter. Vänd efter halva tiden.",
      "Sjud riset i kokosmjölk och vatten under lock enligt risets koktid. Rör om då och då och späd vid behov.",
      "Vänd ner kokta avrunna kidneybönor och värm igenom. Servera med blomkål och limeklyftor."
    ],
    "allergens": [],
    "photo": "recipes/dinner-100102.webp",
    "notes": "Matknyts veganska version. Välj veganska produkter och kontrollera allergener på förpackningen."
  },
  {
    "id": 100103,
    "title": "Kubanska svarta bönor med ris",
    "minutes": 25,
    "group": "Vegetariskt",
    "vegan": true,
    "servings": 4,
    "items": [
      {
        "name": "Svarta bönor",
        "q": 600,
        "unit": "g"
      },
      {
        "name": "Ris",
        "q": 280,
        "unit": "g"
      },
      {
        "name": "Gul lök",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Paprika",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Vitlöksklyfta",
        "q": 3,
        "unit": "st"
      },
      {
        "name": "Spiskummin",
        "q": 5,
        "unit": "ml"
      },
      {
        "name": "Olivolja",
        "q": 30,
        "unit": "ml"
      },
      {
        "name": "Vatten",
        "q": 200,
        "unit": "ml"
      },
      {
        "name": "Avokado",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Tomat",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Lime",
        "q": 1,
        "unit": "st"
      }
    ],
    "steps": [
      "Koka riset enligt paketet.",
      "Hacka lök, paprika och vitlök fint. Fräs mjukt med spiskummin i oljan.",
      "Tillsätt kokta avrunna bönor och vatten. Mosa några bönor och sjud i tio minuter tills spadet tjocknat.",
      "Skiva avokado, tärna tomaterna och pressa lime över. Servera till bönorna."
    ],
    "allergens": [],
    "photo": "recipes/dinner-100103.webp",
    "notes": "Matknyts veganska version. Välj veganska produkter och kontrollera allergener på förpackningen."
  },
  {
    "id": 100104,
    "title": "Svamptacos med rödkål och avokado",
    "minutes": 25,
    "group": "Vegetariskt",
    "vegan": true,
    "servings": 4,
    "items": [
      {
        "name": "Champinjoner",
        "q": 600,
        "unit": "g"
      },
      {
        "name": "Majstortilla",
        "q": 12,
        "unit": "st"
      },
      {
        "name": "Rödkål",
        "q": 250,
        "unit": "g"
      },
      {
        "name": "Avokado",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Tomat",
        "q": 3,
        "unit": "st"
      },
      {
        "name": "Rödlök",
        "q": 50,
        "unit": "g"
      },
      {
        "name": "Lime",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Rökt paprikapulver",
        "q": 10,
        "unit": "ml"
      },
      {
        "name": "Spiskummin",
        "q": 5,
        "unit": "ml"
      },
      {
        "name": "Rapsolja",
        "q": 30,
        "unit": "ml"
      }
    ],
    "steps": [
      "Strimla rödkålen och massera den med hälften av limesaften. Blanda hackad tomat och rödlök med resten till en salsa.",
      "Skiva svampen och stek i omgångar i en het panna. När vätskan ångat bort, tillsätt olja, spiskummin och rökt paprika.",
      "Värm små veganska tortillor av ren majs i torr panna. Skiva avokadon och fyll bröden med kål, svamp, avokado och salsa."
    ],
    "allergens": [],
    "photo": "recipes/dinner-100104.webp",
    "notes": "Matknyts veganska version. Välj veganska produkter och kontrollera allergener på förpackningen.",
    "cuisine": "Mexiko"
  },
  {
    "id": 100105,
    "title": "Brasiliansk moqueca med palmhjärtan och ris",
    "minutes": 30,
    "group": "Vegetariskt",
    "vegan": true,
    "servings": 4,
    "items": [
      {
        "name": "Palmhjärtan",
        "q": 450,
        "unit": "g"
      },
      {
        "name": "Ris",
        "q": 280,
        "unit": "g"
      },
      {
        "name": "Paprika",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Gul lök",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Vitlöksklyfta",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Tomat",
        "q": 4,
        "unit": "st"
      },
      {
        "name": "Kokosmjölk",
        "q": 400,
        "unit": "ml"
      },
      {
        "name": "Rapsolja",
        "q": 30,
        "unit": "ml"
      },
      {
        "name": "Lime",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Koriander",
        "q": 15,
        "unit": "g"
      }
    ],
    "steps": [
      "Koka riset enligt paketet.",
      "Skiva löken, strimla paprikan och hacka vitlöken. Fräs i oljan i fem minuter. Tärna tomaterna och låt dem mjukna i grytan.",
      "Häll i kokosmjölken och sjud i tio minuter. Skiva avrunna palmhjärtan och låt dem bli varma i såsen utan att röra för mycket.",
      "Pressa över lime och avsluta med hackad koriander."
    ],
    "allergens": [],
    "photo": "recipes/dinner-100105.webp",
    "notes": "Matknyts veganska version. Välj veganska produkter och kontrollera allergener på förpackningen.",
    "cuisine": "Brasilien"
  },
  {
    "id": 100106,
    "title": "Toskansk ribollita med grönkål",
    "minutes": 35,
    "group": "Vegetariskt",
    "vegan": true,
    "servings": 4,
    "items": [
      {
        "name": "Vita bönor",
        "q": 460,
        "unit": "g"
      },
      {
        "name": "Grönkål",
        "q": 200,
        "unit": "g"
      },
      {
        "name": "Morötter",
        "q": 3,
        "unit": "st"
      },
      {
        "name": "Gul lök",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Vitlöksklyfta",
        "q": 3,
        "unit": "st"
      },
      {
        "name": "Krossade tomater",
        "q": 400,
        "unit": "g"
      },
      {
        "name": "Vegansk grönsaksbuljong",
        "q": 800,
        "unit": "ml"
      },
      {
        "name": "Veganskt surdegsbröd",
        "q": 6,
        "unit": "st"
      },
      {
        "name": "Olivolja",
        "q": 45,
        "unit": "ml"
      }
    ],
    "steps": [
      "Skär morötter och lök i små tärningar. Fräs i två tredjedelar av oljan med skivad vitlök.",
      "Tillsätt tomater och färdigblandad buljong. Mosa hälften av de kokta avrunna bönorna och rör ner. Sjud i 15 minuter.",
      "Ta bort grova stjälkar från grönkålen. Strimla bladen och sjud med resten av bönorna i cirka åtta minuter.",
      "Riv brödskivorna i bitar och rör ner i soppan. Låt stå fem minuter och ringla över resten av oljan."
    ],
    "allergens": [
      "Vete"
    ],
    "photo": "recipes/dinner-100106.webp",
    "notes": "Matknyts veganska version. Välj veganska produkter och kontrollera allergener på förpackningen."
  },
  {
    "id": 100107,
    "title": "Grönsakspaella med kronärtskocka",
    "minutes": 40,
    "group": "Vegetariskt",
    "vegan": true,
    "servings": 4,
    "items": [
      {
        "name": "Rundkornigt ris",
        "q": 320,
        "unit": "g"
      },
      {
        "name": "Kronärtskockshjärtan",
        "q": 250,
        "unit": "g"
      },
      {
        "name": "Haricots verts",
        "q": 200,
        "unit": "g"
      },
      {
        "name": "Paprika",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Tomat",
        "q": 3,
        "unit": "st"
      },
      {
        "name": "Vitlöksklyfta",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Vegansk grönsaksbuljong",
        "q": 950,
        "unit": "ml"
      },
      {
        "name": "Saffran",
        "q": 0.5,
        "unit": "g"
      },
      {
        "name": "Rökt paprikapulver",
        "q": 5,
        "unit": "ml"
      },
      {
        "name": "Olivolja",
        "q": 30,
        "unit": "ml"
      },
      {
        "name": "Citron",
        "q": 1,
        "unit": "st"
      }
    ],
    "steps": [
      "Värm buljongen med saffran. Strimla paprika, hacka vitlök och riv tomaterna grovt.",
      "Fräs paprika och vitlök i olja i en bred panna. Tillsätt tomat och paprikapulver och koka ihop i fem minuter.",
      "Fördela riset jämnt. Häll över den varma buljongen och sjud utan omrörning tills riset är mjukt, cirka 20 minuter. Späd med vatten vid behov.",
      "Fördela avrunna kronärtskockshjärtan och bönor ovanpå under slutet av koktiden. Följ bönornas koktid på paketet. Låt vila fem minuter och servera med citron."
    ],
    "allergens": [],
    "photo": "recipes/dinner-100107.webp",
    "notes": "Matknyts veganska version. Välj veganska produkter och kontrollera allergener på förpackningen.",
    "cuisine": "Spanien"
  },
  {
    "id": 100108,
    "title": "Kartoffelpuffer med äppelmos och kålsallad",
    "minutes": 35,
    "group": "Vegetariskt",
    "vegan": true,
    "servings": 4,
    "items": [
      {
        "name": "Potatis",
        "q": 1000,
        "unit": "g"
      },
      {
        "name": "Gul lök",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Potatismjöl",
        "q": 45,
        "unit": "g"
      },
      {
        "name": "Rapsolja",
        "q": 75,
        "unit": "ml"
      },
      {
        "name": "Veganskt äppelmos",
        "q": 250,
        "unit": "g"
      },
      {
        "name": "Vitkål",
        "q": 350,
        "unit": "g"
      },
      {
        "name": "Morötter",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Äppelcidervinäger",
        "q": 20,
        "unit": "ml"
      },
      {
        "name": "Salt",
        "q": 5,
        "unit": "ml"
      }
    ],
    "steps": [
      "Strimla vitkålen och riv morötterna. Krama ihop med vinäger, lite salt och en femtedel av oljan.",
      "Skala och riv potatis och lök. Pressa ur så mycket vätska som möjligt och blanda med potatismjöl och resten av saltet.",
      "Hetta upp resten av oljan i omgångar. Klicka ut smeten och platta till tunna kakor. Stek på medelvärme cirka fyra minuter per sida tills gyllene och genomstekta.",
      "Låt rinna av på hushållspapper och servera direkt med äppelmos och kålsallad."
    ],
    "allergens": [],
    "photo": "recipes/dinner-100108.webp",
    "notes": "Matknyts veganska version. Välj veganska produkter och kontrollera allergener på förpackningen."
  },
  {
    "id": 100109,
    "title": "Lins- och svampbullar med potatismos och lingon",
    "minutes": 45,
    "group": "Vegetariskt",
    "vegan": true,
    "servings": 4,
    "items": [
      {
        "name": "Gröna linser",
        "q": 460,
        "unit": "g"
      },
      {
        "name": "Champinjoner",
        "q": 300,
        "unit": "g"
      },
      {
        "name": "Gul lök",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Havregryn",
        "q": 100,
        "unit": "g"
      },
      {
        "name": "Potatismjöl",
        "q": 30,
        "unit": "g"
      },
      {
        "name": "Soja",
        "q": 30,
        "unit": "ml"
      },
      {
        "name": "Rapsolja",
        "q": 45,
        "unit": "ml"
      },
      {
        "name": "Potatis",
        "q": 900,
        "unit": "g"
      },
      {
        "name": "Havredryck",
        "q": 150,
        "unit": "ml"
      },
      {
        "name": "Havregrädde",
        "q": 300,
        "unit": "ml"
      },
      {
        "name": "Lingonsylt",
        "q": 120,
        "unit": "g"
      },
      {
        "name": "Kryddpeppar",
        "q": 2,
        "unit": "g"
      }
    ],
    "steps": [
      "Skala och koka potatisen mjuk. Finhacka lök och svamp och stek i en tredjedel av oljan tills vätskan försvunnit.",
      "Mixa svampfräset grovt med kokta avrunna linser, havregryn, potatismjöl, malen kryddpeppar och halva sojan. Låt svälla tio minuter.",
      "Forma små bullar med fuktiga händer. Stek i resten av oljan i omgångar tills de har fin färg och är genomvarma.",
      "Häll av potatisen och mosa med varm havredryck. Sjud havregrädde och återstående soja i stekpannan till en sås.",
      "Servera bullarna med mos, sås och lingonsylt."
    ],
    "allergens": [
      "Soja",
      "Vete"
    ],
    "photo": "recipes/dinner-100109.webp",
    "notes": "Matknyts veganska version. Välj veganska produkter och kontrollera allergener på förpackningen."
  },
  {
    "id": 100110,
    "title": "Spaghetti carbonara",
    "minutes": 25,
    "group": "Fläskkött",
    "servings": 4,
    "items": [
      {
        "name": "Spaghetti",
        "q": 360,
        "unit": "g"
      },
      {
        "name": "Pancetta",
        "q": 180,
        "unit": "g"
      },
      {
        "name": "Ägg",
        "q": 4,
        "unit": "st"
      },
      {
        "name": "Pecorino",
        "q": 90,
        "unit": "g"
      },
      {
        "name": "Svartpeppar",
        "q": 3,
        "unit": "ml"
      },
      {
        "name": "Salt",
        "q": 5,
        "unit": "ml"
      }
    ],
    "steps": [
      "Koka pastan i saltat vatten. Spara en kopp kokvatten.",
      "Knaperstek tärnad pancetta. Vispa ihop ägg, finriven ost och peppar.",
      "Vänd pastan i pannan. Ta från värmen och rör snabbt i äggblandningen. Späd med lite kokvatten till en blank sås."
    ],
    "allergens": [
      "Ägg",
      "Mjölk",
      "Vete"
    ],
    "photo": "recipes/dinner-100110.webp",
    "notes": "Matknyts vardagsversion. Kontrollera allergener på förpackningarna.",
    "cuisine": "Italien"
  },
  {
    "id": 100111,
    "title": "Kycklingsouvlaki med tzatziki",
    "minutes": 30,
    "group": "Kyckling",
    "servings": 4,
    "items": [
      {
        "name": "Kycklingfilé",
        "q": 600,
        "unit": "g"
      },
      {
        "name": "Citron",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Olivolja",
        "q": 30,
        "unit": "ml"
      },
      {
        "name": "Oregano",
        "q": 10,
        "unit": "ml"
      },
      {
        "name": "Salt",
        "q": 5,
        "unit": "ml"
      },
      {
        "name": "Gurka",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Grekisk yoghurt",
        "q": 250,
        "unit": "ml"
      },
      {
        "name": "Vitlöksklyftor",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Tomat",
        "q": 400,
        "unit": "g"
      },
      {
        "name": "Pitabröd",
        "q": 4,
        "unit": "st"
      }
    ],
    "steps": [
      "Riv halva gurkan och krama ur vätskan. Blanda med yoghurt och pressade vitlöksklyftor.",
      "Tärna kycklingen och vänd i olja, citronsaft, oregano och salt. Trä på spett.",
      "Stek spetten runt om i 10–12 minuter tills kycklingen är genomstekt. Servera med varmt pitabröd, tzatziki, skivad tomat och resten av gurkan."
    ],
    "allergens": [
      "Vete",
      "Mjölk"
    ],
    "photo": "recipes/dinner-100111.webp",
    "notes": "Matknyts vardagsversion. Kontrollera allergener på förpackningarna.",
    "cuisine": "Grekland"
  },
  {
    "id": 100112,
    "title": "Gyros i pita med pommes",
    "minutes": 30,
    "group": "Fläskkött",
    "servings": 4,
    "items": [
      {
        "name": "Fläskkarré",
        "q": 500,
        "unit": "g"
      },
      {
        "name": "Pommes frites",
        "q": 400,
        "unit": "g"
      },
      {
        "name": "Oregano",
        "q": 10,
        "unit": "ml"
      },
      {
        "name": "Paprikapulver",
        "q": 5,
        "unit": "ml"
      },
      {
        "name": "Salt",
        "q": 5,
        "unit": "ml"
      },
      {
        "name": "Olivolja",
        "q": 15,
        "unit": "ml"
      },
      {
        "name": "Grekisk yoghurt",
        "q": 200,
        "unit": "ml"
      },
      {
        "name": "Gurka",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Vitlöksklyftor",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Tomat",
        "q": 300,
        "unit": "g"
      },
      {
        "name": "Rödlök",
        "q": 100,
        "unit": "g"
      },
      {
        "name": "Pitabröd",
        "q": 4,
        "unit": "st"
      }
    ],
    "steps": [
      "Tillaga pommes enligt förpackningen. Blanda urkramad riven gurka med yoghurt och pressad vitlök.",
      "Strimla karrén tunt och krydda med oregano, paprika och salt. Stek i olja i omgångar tills köttet är genomstekt och har knapriga kanter.",
      "Fyll varma bröd med kött, skivad lök, tomat, gurksås och pommes."
    ],
    "allergens": [
      "Vete",
      "Mjölk"
    ],
    "photo": "recipes/dinner-100112.webp",
    "notes": "Matknyts vardagsversion. Kontrollera allergener på förpackningarna.",
    "cuisine": "Grekland"
  },
  {
    "id": 100113,
    "title": "Horiatiki – grekisk sallad med fetaost",
    "minutes": 15,
    "group": "Vegetariskt",
    "servings": 4,
    "items": [
      {
        "name": "Tomat",
        "q": 600,
        "unit": "g"
      },
      {
        "name": "Gurka",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Rödlök",
        "q": 100,
        "unit": "g"
      },
      {
        "name": "Paprika",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Oliver",
        "q": 100,
        "unit": "g"
      },
      {
        "name": "Fetaost",
        "q": 300,
        "unit": "g"
      },
      {
        "name": "Olivolja",
        "q": 45,
        "unit": "ml"
      },
      {
        "name": "Oregano",
        "q": 5,
        "unit": "ml"
      },
      {
        "name": "Surdegsbröd",
        "q": 8,
        "unit": "st"
      }
    ],
    "steps": [
      "Dela tomat och gurka i grova bitar. Skiva lök och paprika tunt.",
      "Blanda med oliver och hälften av oljan. Lägg på fetaost i stora bitar, gärna med mikrobiellt löpe.",
      "Strö över oregano, ringla över resten av oljan och servera med rostat bröd."
    ],
    "allergens": [
      "Mjölk",
      "Vete"
    ],
    "photo": "recipes/dinner-100113.webp",
    "notes": "Matknyts vardagsversion. Kontrollera allergener på förpackningarna.",
    "cuisine": "Grekland"
  },
  {
    "id": 100114,
    "title": "Bacalhau à Brás med torsk",
    "minutes": 35,
    "group": "Fisk",
    "servings": 4,
    "items": [
      {
        "name": "Torsk",
        "q": 500,
        "unit": "g"
      },
      {
        "name": "Potatis",
        "q": 600,
        "unit": "g"
      },
      {
        "name": "Gul lök",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Ägg",
        "q": 6,
        "unit": "st"
      },
      {
        "name": "Olivolja",
        "q": 60,
        "unit": "ml"
      },
      {
        "name": "Oliver",
        "q": 80,
        "unit": "g"
      },
      {
        "name": "Persilja",
        "q": 20,
        "unit": "g"
      },
      {
        "name": "Salt",
        "q": 5,
        "unit": "ml"
      }
    ],
    "steps": [
      "Skär potatisen i tändstickstunna strimlor. Torka av och stek frasig i omgångar i det mesta av oljan. Lägg åt sidan.",
      "Mjukstek skivad lök i resten av oljan. Salta färsk torsk och stek med löken tills den är genomlagad. Dela i flagor.",
      "Vänd ner potatis och uppvispade ägg. Rör på svag värme tills äggen stelnat. Toppa med oliver och persilja."
    ],
    "allergens": [
      "Fisk",
      "Ägg"
    ],
    "photo": "recipes/dinner-100114.webp",
    "notes": "Matknyts vardagsversion. Kontrollera allergener på förpackningarna.",
    "cuisine": "Portugal"
  },
  {
    "id": 100115,
    "title": "Caldo verde – potatissoppa med grönkål",
    "minutes": 35,
    "group": "Fläskkött",
    "servings": 4,
    "items": [
      {
        "name": "Potatis",
        "q": 700,
        "unit": "g"
      },
      {
        "name": "Grönkål",
        "q": 200,
        "unit": "g"
      },
      {
        "name": "Chorizo",
        "q": 250,
        "unit": "g"
      },
      {
        "name": "Gul lök",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Vitlöksklyftor",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Grönsaksbuljong",
        "q": 1100,
        "unit": "ml"
      },
      {
        "name": "Olivolja",
        "q": 15,
        "unit": "ml"
      },
      {
        "name": "Surdegsbröd",
        "q": 6,
        "unit": "st"
      }
    ],
    "steps": [
      "Stek skivad chorizo färdig i olja i en gryta och ta upp den.",
      "Fräs hackad lök och vitlök i grytan. Tillsätt skalad tärnad potatis och buljong. Koka mjukt i cirka 15 minuter och mixa slätt.",
      "Skär bort grova stjälkar och strimla kålen fint. Sjud i soppan i 5 minuter. Lägg tillbaka korven och servera med bröd."
    ],
    "allergens": [
      "Vete"
    ],
    "photo": "recipes/dinner-100115.webp",
    "notes": "Matknyts vardagsversion. Kontrollera allergener på förpackningarna.",
    "cuisine": "Portugal"
  },
  {
    "id": 100116,
    "title": "Piri piri-kyckling med rostad potatis",
    "minutes": 55,
    "group": "Kyckling",
    "servings": 4,
    "items": [
      {
        "name": "Kycklingklubbor",
        "q": 1200,
        "unit": "g"
      },
      {
        "name": "Potatis",
        "q": 900,
        "unit": "g"
      },
      {
        "name": "Citron",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Vitlöksklyftor",
        "q": 3,
        "unit": "st"
      },
      {
        "name": "Chiliflakes",
        "q": 2,
        "unit": "g"
      },
      {
        "name": "Paprikapulver",
        "q": 10,
        "unit": "ml"
      },
      {
        "name": "Olivolja",
        "q": 45,
        "unit": "ml"
      },
      {
        "name": "Salt",
        "q": 6,
        "unit": "ml"
      }
    ],
    "steps": [
      "Sätt ugnen på 210 °C. Skär potatisen i klyftor och vänd med lite olja och salt på en plåt.",
      "Blanda resten av oljan och saltet med pressad vitlök, chili, paprika och halva citronens saft. Gnid in kycklingen och lägg bredvid potatisen.",
      "Rosta i 40–45 minuter eller tills kycklingen är genomstekt intill benet och potatisen är mjuk. Servera med citronklyftor."
    ],
    "allergens": [],
    "photo": "recipes/dinner-100116.webp",
    "notes": "Matknyts vardagsversion. Kontrollera allergener på förpackningarna.",
    "cuisine": "Portugal"
  },
  {
    "id": 100117,
    "title": "Francesinha med het tomatsås",
    "minutes": 35,
    "group": "Nötkött",
    "servings": 4,
    "items": [
      {
        "name": "Lövbiff",
        "q": 400,
        "unit": "g"
      },
      {
        "name": "Skinka",
        "q": 120,
        "unit": "g"
      },
      {
        "name": "Toastbröd",
        "q": 8,
        "unit": "st"
      },
      {
        "name": "Ost",
        "q": 200,
        "unit": "g"
      },
      {
        "name": "Passerade tomater",
        "q": 400,
        "unit": "g"
      },
      {
        "name": "Köttbuljong",
        "q": 200,
        "unit": "ml"
      },
      {
        "name": "Chiliflakes",
        "q": 1,
        "unit": "g"
      },
      {
        "name": "Smör",
        "q": 30,
        "unit": "ml"
      },
      {
        "name": "Pommes frites",
        "q": 500,
        "unit": "g"
      }
    ],
    "steps": [
      "Tillaga pommes enligt förpackningen. Koka ihop tomat, buljong, chili och halva smöret i 15 minuter.",
      "Stek lövbiffen hastigt på båda sidor i resten av smöret. Rosta brödet och gör dubbelmackor med biff och skinka.",
      "Täck med ost och gratinera vid 225 °C tills osten smält. Häll het sås över och servera med pommes."
    ],
    "allergens": [
      "Vete",
      "Mjölk"
    ],
    "photo": "recipes/dinner-100117.webp",
    "notes": "Matknyts vardagsversion. Kontrollera allergener på förpackningarna.",
    "cuisine": "Portugal"
  },
  {
    "id": 100118,
    "title": "Arroz de marisco – skaldjursris",
    "minutes": 35,
    "group": "Fisk",
    "servings": 4,
    "items": [
      {
        "name": "Ris",
        "q": 300,
        "unit": "g"
      },
      {
        "name": "Räkor",
        "q": 300,
        "unit": "g"
      },
      {
        "name": "Kokt musselkött",
        "q": 250,
        "unit": "g"
      },
      {
        "name": "Gul lök",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Vitlöksklyftor",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Krossade tomater",
        "q": 400,
        "unit": "g"
      },
      {
        "name": "Fiskbuljong",
        "q": 850,
        "unit": "ml"
      },
      {
        "name": "Olivolja",
        "q": 30,
        "unit": "ml"
      },
      {
        "name": "Persilja",
        "q": 20,
        "unit": "g"
      }
    ],
    "steps": [
      "Fräs hackad lök och vitlök mjuka i oljan. Vänd ner riset.",
      "Häll på tomater och varm buljong. Sjud under omrörning då och då tills riset är mjukt, cirka 20 minuter. Späd vid behov så att riset är lite soppigt.",
      "Vänd ner kokta räkor och musslor. Värm kort och strö över hackad persilja."
    ],
    "allergens": [
      "Fisk",
      "Skaldjur"
    ],
    "photo": "recipes/dinner-100118.webp",
    "notes": "Matknyts vardagsversion. Kontrollera allergener på förpackningarna.",
    "cuisine": "Portugal"
  },
  {
    "id": 100119,
    "title": "Beyti kebab med tomatsås",
    "minutes": 40,
    "group": "Nötkött",
    "servings": 4,
    "items": [
      {
        "name": "Nötfärs",
        "q": 500,
        "unit": "g"
      },
      {
        "name": "Vitlöksklyftor",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Spiskummin",
        "q": 5,
        "unit": "ml"
      },
      {
        "name": "Salt",
        "q": 5,
        "unit": "ml"
      },
      {
        "name": "Tunnbröd",
        "q": 4,
        "unit": "st"
      },
      {
        "name": "Passerade tomater",
        "q": 400,
        "unit": "g"
      },
      {
        "name": "Smör",
        "q": 30,
        "unit": "ml"
      },
      {
        "name": "Turkisk yoghurt",
        "q": 200,
        "unit": "g"
      },
      {
        "name": "Persilja",
        "q": 15,
        "unit": "g"
      },
      {
        "name": "Bulgur",
        "q": 200,
        "unit": "g"
      }
    ],
    "steps": [
      "Koka bulgur enligt paketet. Blanda färs med pressad vitlök, spiskummin och salt. Forma en lång rulle per bröd.",
      "Stek rullarna runt om i halva smöret tills de är genomstekta. Linda in i mjuka tunnbröd och rosta 5 minuter i 220 °C.",
      "Sjud tomater med resten av smöret i 8 minuter. Skär rullarna i bitar, skeda över sås och yoghurt och servera med bulgur och persilja."
    ],
    "allergens": [
      "Vete",
      "Mjölk"
    ],
    "photo": "recipes/dinner-100119.webp",
    "notes": "Matknyts vardagsversion. Kontrollera allergener på förpackningarna.",
    "cuisine": "Turkiet"
  },
  {
    "id": 100120,
    "title": "Pide med nötfärs och paprika",
    "minutes": 35,
    "group": "Nötkött",
    "servings": 4,
    "items": [
      {
        "name": "Pizzadeg",
        "q": 600,
        "unit": "g"
      },
      {
        "name": "Nötfärs",
        "q": 400,
        "unit": "g"
      },
      {
        "name": "Gul lök",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Paprika",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Tomat",
        "q": 200,
        "unit": "g"
      },
      {
        "name": "Tomatpuré",
        "q": 30,
        "unit": "ml"
      },
      {
        "name": "Olivolja",
        "q": 15,
        "unit": "ml"
      },
      {
        "name": "Salt",
        "q": 5,
        "unit": "ml"
      },
      {
        "name": "Persilja",
        "q": 15,
        "unit": "g"
      }
    ],
    "steps": [
      "Sätt ugnen på 240 °C. Hacka lök, paprika och tomat fint.",
      "Bryn färsen i oljan tills den är genomstekt. Fräs med grönsaker, tomatpuré och salt tills vätskan kokat bort.",
      "Kavla ut en oval per portion. Fördela fyllningen, vik in långsidorna och nyp ihop ändarna. Grädda 12–15 minuter och toppa med persilja."
    ],
    "allergens": [
      "Vete"
    ],
    "photo": "recipes/dinner-100120.webp",
    "notes": "Matknyts vardagsversion. Kontrollera allergener på förpackningarna.",
    "cuisine": "Turkiet"
  },
  {
    "id": 100121,
    "title": "Mercimek çorbası – turkisk linssoppa",
    "minutes": 30,
    "group": "Vegetariskt",
    "vegan": true,
    "servings": 4,
    "items": [
      {
        "name": "Röda linser",
        "q": 300,
        "unit": "g"
      },
      {
        "name": "Gul lök",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Morötter",
        "q": 160,
        "unit": "g"
      },
      {
        "name": "Vegansk grönsaksbuljong",
        "q": 1200,
        "unit": "ml"
      },
      {
        "name": "Olivolja",
        "q": 40,
        "unit": "ml"
      },
      {
        "name": "Paprikapulver",
        "q": 10,
        "unit": "ml"
      },
      {
        "name": "Citron",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Veganskt surdegsbröd",
        "q": 8,
        "unit": "st"
      }
    ],
    "steps": [
      "Fräs hackad lök och tärnad morot i halva oljan. Skölj linserna.",
      "Häll i linser och buljong. Sjud i 20 minuter och mixa slätt.",
      "Värm paprikapulvret försiktigt i resten av oljan. Ringla över soppan och servera med citron och bröd."
    ],
    "allergens": [
      "Vete"
    ],
    "photo": "recipes/dinner-100121.webp",
    "notes": "Matknyts vardagsversion. Kontrollera allergener på förpackningarna.",
    "cuisine": "Turkiet"
  },
  {
    "id": 100122,
    "title": "Döner i pita med vitlökssås",
    "minutes": 25,
    "group": "Nötkött",
    "servings": 4,
    "items": [
      {
        "name": "Lövbiff",
        "q": 500,
        "unit": "g"
      },
      {
        "name": "Pitabröd",
        "q": 4,
        "unit": "st"
      },
      {
        "name": "Vitkål",
        "q": 250,
        "unit": "g"
      },
      {
        "name": "Tomat",
        "q": 300,
        "unit": "g"
      },
      {
        "name": "Gurka",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Turkisk yoghurt",
        "q": 200,
        "unit": "g"
      },
      {
        "name": "Vitlöksklyftor",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Paprikapulver",
        "q": 10,
        "unit": "ml"
      },
      {
        "name": "Spiskummin",
        "q": 5,
        "unit": "ml"
      },
      {
        "name": "Salt",
        "q": 5,
        "unit": "ml"
      },
      {
        "name": "Olivolja",
        "q": 20,
        "unit": "ml"
      }
    ],
    "steps": [
      "Rör ihop yoghurt och pressad vitlök. Strimla kålen och skiva tomat och gurka.",
      "Skär biffen i tunna remsor. Vänd med paprika, spiskummin och salt och stek hastigt i het olja i små omgångar.",
      "Värm bröden och fyll med grönsaker, kött och vitlökssås."
    ],
    "allergens": [
      "Vete",
      "Mjölk"
    ],
    "photo": "recipes/dinner-100122.webp",
    "notes": "Matknyts vardagsversion. Kontrollera allergener på förpackningarna.",
    "cuisine": "Turkiet"
  },
  {
    "id": 100123,
    "title": "Patatas bravas med stekt ägg",
    "minutes": 40,
    "group": "Vegetariskt",
    "servings": 4,
    "items": [
      {
        "name": "Potatis",
        "q": 1000,
        "unit": "g"
      },
      {
        "name": "Olivolja",
        "q": 50,
        "unit": "ml"
      },
      {
        "name": "Salt",
        "q": 5,
        "unit": "ml"
      },
      {
        "name": "Passerade tomater",
        "q": 300,
        "unit": "g"
      },
      {
        "name": "Rökt paprikapulver",
        "q": 10,
        "unit": "ml"
      },
      {
        "name": "Chiliflakes",
        "q": 1,
        "unit": "g"
      },
      {
        "name": "Majonnäs",
        "q": 80,
        "unit": "g"
      },
      {
        "name": "Vitlöksklyftor",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Ägg",
        "q": 8,
        "unit": "st"
      }
    ],
    "steps": [
      "Rosta potatistärningar med salt och två tredjedelar av oljan i 225 °C i 30 minuter. Vänd efter halva tiden.",
      "Sjud tomater, paprika och chili i 12 minuter. Blanda majonnäs med pressad vitlök.",
      "Stek äggen i resten av oljan. Skeda båda såserna över potatisen och lägg på äggen."
    ],
    "allergens": [
      "Ägg",
      "Senap"
    ],
    "photo": "recipes/dinner-100123.webp",
    "notes": "Matknyts vardagsversion. Kontrollera allergener på förpackningarna.",
    "cuisine": "Spanien"
  },
  {
    "id": 100124,
    "title": "Gambas al ajillo – vitlöksräkor",
    "minutes": 15,
    "group": "Fisk",
    "servings": 4,
    "items": [
      {
        "name": "Räkor",
        "q": 600,
        "unit": "g"
      },
      {
        "name": "Vitlöksklyftor",
        "q": 6,
        "unit": "st"
      },
      {
        "name": "Chiliflakes",
        "q": 2,
        "unit": "g"
      },
      {
        "name": "Olivolja",
        "q": 100,
        "unit": "ml"
      },
      {
        "name": "Persilja",
        "q": 20,
        "unit": "g"
      },
      {
        "name": "Citron",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Surdegsbröd",
        "q": 8,
        "unit": "st"
      }
    ],
    "steps": [
      "Torka av skalade kokta räkor. Skiva vitlöken tunt och rosta brödet.",
      "Värm oljan försiktigt med chili och vitlök tills skivorna blir ljust gyllene.",
      "Vänd i räkorna precis så att de blir varma. Avsluta med hackad persilja och citron och doppa brödet i oljan."
    ],
    "allergens": [
      "Skaldjur",
      "Vete"
    ],
    "photo": "recipes/dinner-100124.webp",
    "notes": "Matknyts vardagsversion. Kontrollera allergener på förpackningarna.",
    "cuisine": "Spanien"
  },
  {
    "id": 100125,
    "title": "Gazpacho med tomatbröd",
    "minutes": 25,
    "group": "Vegetariskt",
    "vegan": true,
    "servings": 4,
    "items": [
      {
        "name": "Tomat",
        "q": 1200,
        "unit": "g"
      },
      {
        "name": "Gurka",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Paprika",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Vitlöksklyftor",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Olivolja",
        "q": 60,
        "unit": "ml"
      },
      {
        "name": "Rödvinsvinäger",
        "q": 25,
        "unit": "ml"
      },
      {
        "name": "Salt",
        "q": 5,
        "unit": "ml"
      },
      {
        "name": "Veganskt surdegsbröd",
        "q": 10,
        "unit": "st"
      }
    ],
    "steps": [
      "Spara ett par tomater till brödet och lite tärnad gurka och paprika till topping.",
      "Mixa resten av grönsakerna med vitlök, vinäger, salt och det mesta av oljan. Ställ kallt.",
      "Rosta brödet. Tärna några skivor till krutonger. Gnid resten med halverad tomat och ringla på olja. Toppa soppan med krutonger och grönsaker."
    ],
    "allergens": [
      "Vete"
    ],
    "photo": "recipes/dinner-100125.webp",
    "notes": "Matknyts vardagsversion. Kontrollera allergener på förpackningarna.",
    "cuisine": "Spanien"
  },
  {
    "id": 100126,
    "title": "Maki med ugnsbakad lax och avokado",
    "minutes": 50,
    "group": "Fisk",
    "servings": 4,
    "items": [
      {
        "name": "Sushiris",
        "q": 350,
        "unit": "g"
      },
      {
        "name": "Risvinäger",
        "q": 45,
        "unit": "ml"
      },
      {
        "name": "Socker",
        "q": 15,
        "unit": "ml"
      },
      {
        "name": "Salt",
        "q": 5,
        "unit": "ml"
      },
      {
        "name": "Lax",
        "q": 350,
        "unit": "g"
      },
      {
        "name": "Avokado",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Gurka",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Noriark",
        "q": 6,
        "unit": "st"
      },
      {
        "name": "Soja",
        "q": 60,
        "unit": "ml"
      }
    ],
    "steps": [
      "Koka sköljt ris enligt paketet. Lös socker och salt i vinäger och vänd ner i varmt ris. Bred ut för att svalna.",
      "Baka laxen i 200 °C cirka 15 minuter tills den är genomlagad. Dela i flagor. Strimla gurka och avokado.",
      "Tryck ris tunt på nori med fuktiga händer. Lämna en kant fri. Lägg fyllningen i en rad, rulla tätt och fäst med vatten. Skär i bitar och servera direkt med soja."
    ],
    "allergens": [
      "Fisk",
      "Soja",
      "Vete"
    ],
    "photo": "recipes/dinner-100126.webp",
    "notes": "Matknyts vardagsversion. Kontrollera allergener på förpackningarna.",
    "cuisine": "Japan"
  },
  {
    "id": 100127,
    "title": "Kyckling teriyaki med broccoli",
    "minutes": 30,
    "group": "Kyckling",
    "servings": 4,
    "items": [
      {
        "name": "Kycklinglårfilé",
        "q": 600,
        "unit": "g"
      },
      {
        "name": "Ris",
        "q": 300,
        "unit": "g"
      },
      {
        "name": "Broccoli",
        "q": 400,
        "unit": "g"
      },
      {
        "name": "Soja",
        "q": 60,
        "unit": "ml"
      },
      {
        "name": "Mirin",
        "q": 60,
        "unit": "ml"
      },
      {
        "name": "Socker",
        "q": 20,
        "unit": "ml"
      },
      {
        "name": "Rapsolja",
        "q": 15,
        "unit": "ml"
      },
      {
        "name": "Sesamfrön",
        "q": 9,
        "unit": "g"
      },
      {
        "name": "Salladslök",
        "q": 45,
        "unit": "g"
      }
    ],
    "steps": [
      "Koka riset enligt paketet. Ångkoka broccolibuketter i 5 minuter.",
      "Blanda soja, mirin och socker. Bryn kycklingen i olja på båda sidor och stek färdig på medelvärme.",
      "Häll på såsen och vänd runt tills kycklingen är glansig och genomstekt. Skiva och servera med ris, broccoli, sesam och strimlad salladslök."
    ],
    "allergens": [
      "Soja",
      "Vete",
      "Sesam"
    ],
    "photo": "recipes/dinner-100127.webp",
    "notes": "Matknyts vardagsversion. Kontrollera allergener på förpackningarna.",
    "cuisine": "Japan"
  },
  {
    "id": 100128,
    "title": "Gyoza med fläskfärs och kålsallad",
    "minutes": 50,
    "group": "Fläskkött",
    "servings": 4,
    "items": [
      {
        "name": "Gyozaplattor",
        "q": 32,
        "unit": "st"
      },
      {
        "name": "Fläskfärs",
        "q": 350,
        "unit": "g"
      },
      {
        "name": "Vitkål",
        "q": 400,
        "unit": "g"
      },
      {
        "name": "Morötter",
        "q": 160,
        "unit": "g"
      },
      {
        "name": "Ingefära",
        "q": 15,
        "unit": "ml"
      },
      {
        "name": "Salladslök",
        "q": 45,
        "unit": "g"
      },
      {
        "name": "Soja",
        "q": 60,
        "unit": "ml"
      },
      {
        "name": "Sesamolja",
        "q": 15,
        "unit": "ml"
      },
      {
        "name": "Risvinäger",
        "q": 30,
        "unit": "ml"
      },
      {
        "name": "Rapsolja",
        "q": 30,
        "unit": "ml"
      },
      {
        "name": "Vatten",
        "q": 150,
        "unit": "ml"
      }
    ],
    "steps": [
      "Blanda färsen med en fjärdedel av kålen finhackad, riven ingefära, hackad salladslök, en tredjedel av sojan och lite sesamolja.",
      "Fördela på tinade plattor, fukta kanten och nyp ihop till halvmånar. Bryn bottnarna i rapsolja i två omgångar.",
      "Tillsätt hälften av vattnet per omgång. Ånga under lock 7–9 minuter tills färsen är genomstekt. Lyft locket och låt bottnarna bli frasiga.",
      "Strimla resten av kålen och morötterna. Vänd med återstående sesamolja och halva vinägern. Blanda resten av vinägern och sojan till dipp."
    ],
    "allergens": [
      "Soja",
      "Vete",
      "Sesam"
    ],
    "photo": "recipes/dinner-100128.webp",
    "notes": "Matknyts vardagsversion. Kontrollera allergener på förpackningarna.",
    "cuisine": "Japan"
  },
  {
    "id": 100129,
    "title": "Boeuf bourguignon med potatismos",
    "minutes": 165,
    "group": "Nötkött",
    "servings": 4,
    "items": [
      {
        "name": "Grytbitar av nöt",
        "q": 800,
        "unit": "g"
      },
      {
        "name": "Smör",
        "q": 50,
        "unit": "ml"
      },
      {
        "name": "Tomatpuré",
        "q": 30,
        "unit": "ml"
      },
      {
        "name": "Rödvin",
        "q": 400,
        "unit": "ml"
      },
      {
        "name": "Köttbuljong",
        "q": 400,
        "unit": "ml"
      },
      {
        "name": "Timjan",
        "q": 5,
        "unit": "ml"
      },
      {
        "name": "Morötter",
        "q": 240,
        "unit": "g"
      },
      {
        "name": "Steklök",
        "q": 200,
        "unit": "g"
      },
      {
        "name": "Champinjoner",
        "q": 250,
        "unit": "g"
      },
      {
        "name": "Potatis",
        "q": 900,
        "unit": "g"
      },
      {
        "name": "Mjölk",
        "q": 150,
        "unit": "ml"
      }
    ],
    "steps": [
      "Bryn köttet i omgångar i halva smöret. Fräs med tomatpuré och häll på vin, buljong och timjan.",
      "Sjud under lock i cirka 2 timmar. Tillsätt morotsbitar, skalad steklök och halverad svamp de sista 35 minuterna. Fortsätt tills köttet är mört.",
      "Koka skalad potatis mjuk. Häll av och mosa med varm mjölk och resten av smöret. Servera med grytan."
    ],
    "allergens": [
      "Mjölk"
    ],
    "photo": "recipes/dinner-100129.webp",
    "notes": "Matknyts vardagsversion. Kontrollera allergener på förpackningarna.",
    "cuisine": "Frankrike"
  },
  {
    "id": 100130,
    "title": "Coq au vin med kokt potatis",
    "minutes": 65,
    "group": "Kyckling",
    "servings": 4,
    "items": [
      {
        "name": "Kycklinglår",
        "q": 1000,
        "unit": "g"
      },
      {
        "name": "Bacon",
        "q": 120,
        "unit": "g"
      },
      {
        "name": "Champinjoner",
        "q": 250,
        "unit": "g"
      },
      {
        "name": "Morötter",
        "q": 240,
        "unit": "g"
      },
      {
        "name": "Gul lök",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Vitlöksklyftor",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Rödvin",
        "q": 350,
        "unit": "ml"
      },
      {
        "name": "Kycklingbuljong",
        "q": 300,
        "unit": "ml"
      },
      {
        "name": "Timjan",
        "q": 5,
        "unit": "ml"
      },
      {
        "name": "Potatis",
        "q": 800,
        "unit": "g"
      }
    ],
    "steps": [
      "Stek strimlat bacon i en gryta. Ta upp och bryn kycklinglåren i fettet runt om.",
      "Tillsätt delad svamp, morotsbitar, hackad lök och vitlök. Fräs några minuter. Häll på vin, buljong, timjan och bacon.",
      "Sjud under lock i 35–45 minuter tills kycklingen är genomstekt intill benet. Koka under tiden potatisen mjuk och servera till."
    ],
    "allergens": [],
    "photo": "recipes/dinner-100130.webp",
    "notes": "Matknyts vardagsversion. Kontrollera allergener på förpackningarna.",
    "cuisine": "Frankrike"
  },
  {
    "id": 100131,
    "title": "Quiche Lorraine med grönsallad",
    "minutes": 55,
    "group": "Fläskkött",
    "servings": 4,
    "items": [
      {
        "name": "Pajdeg",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Bacon",
        "q": 200,
        "unit": "g"
      },
      {
        "name": "Ägg",
        "q": 4,
        "unit": "st"
      },
      {
        "name": "Grädde",
        "q": 300,
        "unit": "ml"
      },
      {
        "name": "Svartpeppar",
        "q": 2,
        "unit": "ml"
      },
      {
        "name": "Muskotnöt",
        "q": 1,
        "unit": "g"
      },
      {
        "name": "Sallad",
        "q": 200,
        "unit": "g"
      }
    ],
    "steps": [
      "Klä en pajform med degen, nagga botten och förgrädda 10 minuter vid 200 °C.",
      "Knaperstek strimlat bacon och låt rinna av. Vispa ihop ägg, grädde, peppar och riven muskot.",
      "Fördela bacon i skalet, häll på äggstanningen och grädda 25–30 minuter tills fyllningen stannat. Servera med sallad."
    ],
    "allergens": [
      "Vete",
      "Mjölk",
      "Ägg"
    ],
    "photo": "recipes/dinner-100131.webp",
    "notes": "Matknyts vardagsversion. Kontrollera allergener på förpackningarna.",
    "cuisine": "Frankrike"
  },
  {
    "id": 100132,
    "title": "Croque monsieur med grönsallad",
    "minutes": 25,
    "group": "Fläskkött",
    "servings": 4,
    "items": [
      {
        "name": "Toastbröd",
        "q": 8,
        "unit": "st"
      },
      {
        "name": "Skinka",
        "q": 200,
        "unit": "g"
      },
      {
        "name": "Ost",
        "q": 180,
        "unit": "g"
      },
      {
        "name": "Smör",
        "q": 25,
        "unit": "ml"
      },
      {
        "name": "Vetemjöl",
        "q": 18,
        "unit": "g"
      },
      {
        "name": "Mjölk",
        "q": 250,
        "unit": "ml"
      },
      {
        "name": "Dijonsenap",
        "q": 15,
        "unit": "ml"
      },
      {
        "name": "Sallad",
        "q": 200,
        "unit": "g"
      }
    ],
    "steps": [
      "Sätt ugnen på 225 °C. Smält smör, vispa ner mjöl och späd med mjölk. Sjud 4 minuter under omrörning.",
      "Rosta brödet lätt. Gör dubbelmackor med senap, skinka och halva osten.",
      "Skeda över såsen, riv resten av osten över och gratinera 8–10 minuter till gyllene yta. Servera med sallad."
    ],
    "allergens": [
      "Vete",
      "Mjölk",
      "Senap"
    ],
    "photo": "recipes/dinner-100132.webp",
    "notes": "Matknyts vardagsversion. Kontrollera allergener på förpackningarna.",
    "cuisine": "Frankrike"
  },
  {
    "id": 100133,
    "title": "Lomo saltado med ris och pommes",
    "minutes": 30,
    "group": "Nötkött",
    "servings": 4,
    "items": [
      {
        "name": "Ryggbiff",
        "q": 500,
        "unit": "g"
      },
      {
        "name": "Ris",
        "q": 200,
        "unit": "g"
      },
      {
        "name": "Pommes frites",
        "q": 400,
        "unit": "g"
      },
      {
        "name": "Rödlök",
        "q": 200,
        "unit": "g"
      },
      {
        "name": "Tomat",
        "q": 300,
        "unit": "g"
      },
      {
        "name": "Vitlöksklyftor",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Soja",
        "q": 45,
        "unit": "ml"
      },
      {
        "name": "Rödvinsvinäger",
        "q": 20,
        "unit": "ml"
      },
      {
        "name": "Rapsolja",
        "q": 30,
        "unit": "ml"
      },
      {
        "name": "Koriander",
        "q": 15,
        "unit": "g"
      }
    ],
    "steps": [
      "Tillaga pommes och koka ris enligt förpackningarna. Klyfta lök och tomater.",
      "Strimla biffen och bryn hastigt i het olja i omgångar. Lyft ur pannan.",
      "Woka lök och hackad vitlök i 2 minuter. Vänd i tomat, soja, vinäger och kött. Blanda ner pommes precis före servering och toppa med koriander. Servera med ris."
    ],
    "allergens": [
      "Soja",
      "Vete"
    ],
    "photo": "recipes/dinner-100133.webp",
    "notes": "Matknyts vardagsversion. Kontrollera allergener på förpackningarna.",
    "cuisine": "Peru"
  },
  {
    "id": 100134,
    "title": "Ají de gallina – kyckling i gul chilisås",
    "minutes": 45,
    "group": "Kyckling",
    "servings": 4,
    "items": [
      {
        "name": "Kycklingfilé",
        "q": 500,
        "unit": "g"
      },
      {
        "name": "Kycklingbuljong",
        "q": 500,
        "unit": "ml"
      },
      {
        "name": "Potatis",
        "q": 400,
        "unit": "g"
      },
      {
        "name": "Ris",
        "q": 200,
        "unit": "g"
      },
      {
        "name": "Ägg",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Toastbröd",
        "q": 3,
        "unit": "st"
      },
      {
        "name": "Mjölk",
        "q": 200,
        "unit": "ml"
      },
      {
        "name": "Valnötter",
        "q": 40,
        "unit": "g"
      },
      {
        "name": "Ají amarillo-pasta",
        "q": 30,
        "unit": "ml"
      },
      {
        "name": "Gul lök",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Rapsolja",
        "q": 15,
        "unit": "ml"
      },
      {
        "name": "Oliver",
        "q": 60,
        "unit": "g"
      }
    ],
    "steps": [
      "Sjud kycklingen i buljong tills den är genomkokt, cirka 20 minuter. Dra isär köttet och spara buljongen.",
      "Koka ris och potatis var för sig. Hårdkoka äggen, skala och halvera.",
      "Mixa bröd, mjölk och valnötter. Fräs hackad lök och chilipasta i olja. Rör i brödkrämen och späd med buljong till en tjock sås.",
      "Sjud kycklingen i såsen några minuter. Servera på skivad potatis med ris, oliver och ägg."
    ],
    "allergens": [
      "Vete",
      "Mjölk",
      "Ägg",
      "Nötter"
    ],
    "photo": "recipes/dinner-100134.webp",
    "notes": "Matknyts vardagsversion. Kontrollera allergener på förpackningarna.",
    "cuisine": "Peru"
  },
  {
    "id": 100135,
    "title": "Ceviche på kokta räkor med sötpotatis",
    "minutes": 30,
    "group": "Fisk",
    "servings": 4,
    "items": [
      {
        "name": "Räkor",
        "q": 500,
        "unit": "g"
      },
      {
        "name": "Sötpotatis",
        "q": 700,
        "unit": "g"
      },
      {
        "name": "Majs",
        "q": 300,
        "unit": "g"
      },
      {
        "name": "Lime",
        "q": 4,
        "unit": "st"
      },
      {
        "name": "Rödlök",
        "q": 100,
        "unit": "g"
      },
      {
        "name": "Koriander",
        "q": 20,
        "unit": "g"
      },
      {
        "name": "Chili",
        "q": 15,
        "unit": "g"
      },
      {
        "name": "Salt",
        "q": 3,
        "unit": "ml"
      }
    ],
    "steps": [
      "Skala och skiva sötpotatisen. Koka mjuk i cirka 12 minuter och låt svalna. Häll av majsen.",
      "Skiva löken tunt och finhacka chilin. Blanda med pressad lime, salt och hackad koriander.",
      "Vänd ner kalla kokta räkor. Låt dra i kylen i 5 minuter och servera med majs och sötpotatis."
    ],
    "allergens": [
      "Skaldjur"
    ],
    "photo": "recipes/dinner-100135.webp",
    "notes": "Matknyts vardagsversion. Kontrollera allergener på förpackningarna.",
    "cuisine": "Peru"
  },
  {
    "id": 100136,
    "title": "Arroz chaufa med kyckling",
    "minutes": 25,
    "group": "Kyckling",
    "servings": 4,
    "items": [
      {
        "name": "Kokt ris",
        "q": 800,
        "unit": "g"
      },
      {
        "name": "Kycklingfilé",
        "q": 450,
        "unit": "g"
      },
      {
        "name": "Ägg",
        "q": 4,
        "unit": "st"
      },
      {
        "name": "Paprika",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Salladslök",
        "q": 60,
        "unit": "g"
      },
      {
        "name": "Ingefära",
        "q": 15,
        "unit": "ml"
      },
      {
        "name": "Soja",
        "q": 50,
        "unit": "ml"
      },
      {
        "name": "Sesamolja",
        "q": 15,
        "unit": "ml"
      },
      {
        "name": "Rapsolja",
        "q": 30,
        "unit": "ml"
      }
    ],
    "steps": [
      "Stek uppvispade ägg i lite rapsolja till en tunn omelett. Ta upp och skär i bitar.",
      "Tärna kycklingen och stek igenom i resten av rapsoljan. Tillsätt tärnad paprika, riven ingefära och strimlad salladslök.",
      "Woka med kokt ris i omgångar tills allt är rykande varmt. Vänd ner omelett, soja och sesamolja."
    ],
    "allergens": [
      "Ägg",
      "Soja",
      "Vete",
      "Sesam"
    ],
    "photo": "recipes/dinner-100136.webp",
    "notes": "Matknyts vardagsversion. Kontrollera allergener på förpackningarna.",
    "cuisine": "Peru"
  },
  {
    "id": 100137,
    "title": "Causa rellena med tonfisk och avokado",
    "minutes": 45,
    "group": "Fisk",
    "servings": 4,
    "items": [
      {
        "name": "Potatis",
        "q": 900,
        "unit": "g"
      },
      {
        "name": "Ají amarillo-pasta",
        "q": 20,
        "unit": "ml"
      },
      {
        "name": "Lime",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Rapsolja",
        "q": 40,
        "unit": "ml"
      },
      {
        "name": "Salt",
        "q": 5,
        "unit": "ml"
      },
      {
        "name": "Tonfisk",
        "q": 320,
        "unit": "g"
      },
      {
        "name": "Majonnäs",
        "q": 80,
        "unit": "g"
      },
      {
        "name": "Avokado",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Ägg",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Oliver",
        "q": 50,
        "unit": "g"
      }
    ],
    "steps": [
      "Koka skalad mjölig potatis mjuk och pressa den. Blanda med chilipasta, limejuice, olja och salt. Låt svalna.",
      "Hårdkoka äggen, skala och skiva. Blanda avrunnen tonfisk med majonnäs och skiva avokadon.",
      "Tryck ut halva moset i en form. Täck med avokado, tonfisk och resten av moset. Dekorera med ägg och oliver."
    ],
    "allergens": [
      "Fisk",
      "Ägg",
      "Senap"
    ],
    "photo": "recipes/dinner-100137.webp",
    "notes": "Matknyts vardagsversion. Kontrollera allergener på förpackningarna.",
    "cuisine": "Peru"
  },
  {
    "id": 100138,
    "title": "Tacos al pastor med ananas",
    "minutes": 35,
    "group": "Fläskkött",
    "servings": 4,
    "items": [
      {
        "name": "Fläskkarré",
        "q": 600,
        "unit": "g"
      },
      {
        "name": "Majstortillas",
        "q": 12,
        "unit": "st"
      },
      {
        "name": "Ananas",
        "q": 300,
        "unit": "g"
      },
      {
        "name": "Achiotepasta",
        "q": 25,
        "unit": "g"
      },
      {
        "name": "Lime",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Vitlöksklyftor",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Spiskummin",
        "q": 5,
        "unit": "ml"
      },
      {
        "name": "Rapsolja",
        "q": 15,
        "unit": "ml"
      },
      {
        "name": "Gul lök",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Koriander",
        "q": 20,
        "unit": "g"
      }
    ],
    "steps": [
      "Rör ut achiote med halva limens saft, pressad vitlök och spiskummin. Vänd ner tunt skivad karré och låt stå kallt 10 minuter.",
      "Bryn tärnad ananas i oljan och lägg åt sidan. Stek köttet i omgångar tills det är genomstekt och fått färg.",
      "Värm små majstortillas i torr panna. Fyll med kött och ananas och toppa med hackad lök, koriander och resten av limen."
    ],
    "allergens": [],
    "photo": "recipes/dinner-100138.webp",
    "notes": "Matknyts vardagsversion. Kontrollera allergener på förpackningarna.",
    "cuisine": "Mexiko"
  },
  {
    "id": 100139,
    "title": "Kycklingfajitas med paprika och lime",
    "minutes": 25,
    "group": "Kyckling",
    "servings": 4,
    "items": [
      {
        "name": "Kycklingfilé",
        "q": 550,
        "unit": "g"
      },
      {
        "name": "Paprika",
        "q": 3,
        "unit": "st"
      },
      {
        "name": "Gul lök",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Rapsolja",
        "q": 30,
        "unit": "ml"
      },
      {
        "name": "Spiskummin",
        "q": 5,
        "unit": "ml"
      },
      {
        "name": "Paprikapulver",
        "q": 10,
        "unit": "ml"
      },
      {
        "name": "Salt",
        "q": 5,
        "unit": "ml"
      },
      {
        "name": "Lime",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Tortillabröd",
        "q": 8,
        "unit": "st"
      },
      {
        "name": "Avokado",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Salsa",
        "q": 150,
        "unit": "g"
      },
      {
        "name": "Gräddfil",
        "q": 150,
        "unit": "ml"
      }
    ],
    "steps": [
      "Strimla paprika och lök. Stek i halva oljan med hög värme tills kanterna får färg. Lägg åt sidan.",
      "Strimla kycklingen och stek igenom i resten av oljan med spiskummin, paprika och salt. Vänd ner grönsakerna.",
      "Mosa avokadon med lime. Servera kycklingen i varma tortillas med avokado, salsa och gräddfil."
    ],
    "allergens": [
      "Vete",
      "Mjölk"
    ],
    "photo": "recipes/dinner-100139.webp",
    "notes": "Matknyts vardagsversion. Kontrollera allergener på förpackningarna.",
    "cuisine": "Mexiko"
  },
  {
    "id": 100140,
    "title": "Sötsurt fläsk med ananas",
    "minutes": 35,
    "group": "Fläskkött",
    "servings": 4,
    "items": [
      {
        "name": "Fläskytterfilé",
        "q": 550,
        "unit": "g"
      },
      {
        "name": "Ris",
        "q": 300,
        "unit": "g"
      },
      {
        "name": "Paprika",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Ananas",
        "q": 250,
        "unit": "g"
      },
      {
        "name": "Majsstärkelse",
        "q": 33,
        "unit": "g"
      },
      {
        "name": "Rapsolja",
        "q": 45,
        "unit": "ml"
      },
      {
        "name": "Ketchup",
        "q": 60,
        "unit": "g"
      },
      {
        "name": "Risvinäger",
        "q": 30,
        "unit": "ml"
      },
      {
        "name": "Soja",
        "q": 30,
        "unit": "ml"
      },
      {
        "name": "Socker",
        "q": 20,
        "unit": "ml"
      },
      {
        "name": "Vatten",
        "q": 100,
        "unit": "ml"
      }
    ],
    "steps": [
      "Koka riset. Blanda ketchup, risvinäger, soja, socker, vatten och en fjärdedel av stärkelsen.",
      "Tärna köttet smått och vänd i resten av stärkelsen. Stek frasigt och genomstekt i het olja i omgångar. Lyft upp.",
      "Fräs paprika och ananas i bitar. Häll i såsen och låt bubbla tills den tjocknar. Vänd i köttet precis före servering och servera med ris."
    ],
    "allergens": [
      "Soja",
      "Vete"
    ],
    "photo": "recipes/dinner-100140.webp",
    "notes": "Matknyts vardagsversion. Kontrollera allergener på förpackningarna.",
    "cuisine": "Kina"
  },
  {
    "id": 100141,
    "title": "Chow mein med kyckling och vitkål",
    "minutes": 25,
    "group": "Kyckling",
    "servings": 4,
    "items": [
      {
        "name": "Äggnudlar",
        "q": 320,
        "unit": "g"
      },
      {
        "name": "Kycklingfilé",
        "q": 500,
        "unit": "g"
      },
      {
        "name": "Vitkål",
        "q": 300,
        "unit": "g"
      },
      {
        "name": "Morötter",
        "q": 160,
        "unit": "g"
      },
      {
        "name": "Salladslök",
        "q": 60,
        "unit": "g"
      },
      {
        "name": "Vitlöksklyftor",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Rapsolja",
        "q": 30,
        "unit": "ml"
      },
      {
        "name": "Soja",
        "q": 50,
        "unit": "ml"
      },
      {
        "name": "Sesamolja",
        "q": 15,
        "unit": "ml"
      }
    ],
    "steps": [
      "Koka nudlarna enligt paketet, skölj och låt rinna av. Strimla kål, morötter och salladslök.",
      "Skär kycklingen i tunna strimlor. Woka i rapsolja tills genomstekt. Tillsätt finhackad vitlök och grönsaker och stek ytterligare 3 minuter.",
      "Vänd ner nudlar, soja och sesamolja. Stek under omrörning tills nudlarna är heta och fått lite färg."
    ],
    "allergens": [
      "Ägg",
      "Soja",
      "Vete",
      "Sesam"
    ],
    "photo": "recipes/dinner-100141.webp",
    "notes": "Matknyts vardagsversion. Kontrollera allergener på förpackningarna.",
    "cuisine": "Kina"
  },
  {
    "id": 100142,
    "title": "Pierogi med potatis och färskost",
    "minutes": 70,
    "group": "Vegetariskt",
    "servings": 4,
    "items": [
      {
        "name": "Vetemjöl",
        "q": 350,
        "unit": "g"
      },
      {
        "name": "Vatten",
        "q": 190,
        "unit": "ml"
      },
      {
        "name": "Salt",
        "q": 5,
        "unit": "ml"
      },
      {
        "name": "Potatis",
        "q": 450,
        "unit": "g"
      },
      {
        "name": "Kvarg",
        "q": 200,
        "unit": "g"
      },
      {
        "name": "Gul lök",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Smör",
        "q": 40,
        "unit": "ml"
      },
      {
        "name": "Gräddfil",
        "q": 150,
        "unit": "ml"
      },
      {
        "name": "Svartpeppar",
        "q": 2,
        "unit": "ml"
      }
    ],
    "steps": [
      "Knåda mjöl, varmt vatten och halva saltet till en smidig deg. Täck och vila 25 minuter.",
      "Koka skalad potatis mjuk och mosa. Bryn hackad lök i smör. Blanda mos, kvarg, halva löken, peppar och resten av saltet.",
      "Kavla degen tunt och stansa ut rundlar på 9 cm. Lägg en klick fyllning på varje och nyp ihop till halvmånar.",
      "Koka i omgångar tills de flyter upp och sedan 3 minuter till. Servera med resten av löken och gräddfil."
    ],
    "allergens": [
      "Vete",
      "Mjölk"
    ],
    "photo": "recipes/dinner-100142.webp",
    "notes": "Matknyts vardagsversion. Kontrollera allergener på förpackningarna.",
    "cuisine": "Polen"
  },
  {
    "id": 100143,
    "title": "Żurek – syrlig rågsoppa med korv",
    "minutes": 35,
    "group": "Fläskkött",
    "servings": 4,
    "items": [
      {
        "name": "Żurekbas på råg",
        "q": 400,
        "unit": "ml"
      },
      {
        "name": "Kycklingbuljong",
        "q": 900,
        "unit": "ml"
      },
      {
        "name": "Potatis",
        "q": 500,
        "unit": "g"
      },
      {
        "name": "Fläskkorv",
        "q": 350,
        "unit": "g"
      },
      {
        "name": "Ägg",
        "q": 4,
        "unit": "st"
      },
      {
        "name": "Mejram",
        "q": 5,
        "unit": "ml"
      },
      {
        "name": "Vitlöksklyftor",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Grädde",
        "q": 100,
        "unit": "ml"
      }
    ],
    "steps": [
      "Hårdkoka och skala äggen. Koka tärnad potatis i buljongen tills den är mjuk.",
      "Skiva färdigkokt korv och lägg i grytan med mejram och pressad vitlök. Skaka flaskan med syrad rågbas och vispa ner lite i taget.",
      "Sjud 8 minuter under omrörning. Rör ner grädden och servera med ägghalvor."
    ],
    "allergens": [
      "Ägg",
      "Mjölk"
    ],
    "photo": "recipes/dinner-100143.webp",
    "notes": "Matknyts vardagsversion. Innehåller råg och gluten. Kontrollera allergener på förpackningarna.",
    "cuisine": "Polen"
  },
  {
    "id": 100144,
    "title": "Bigos med surkål och fläsk",
    "minutes": 95,
    "group": "Fläskkött",
    "servings": 4,
    "items": [
      {
        "name": "Surkål",
        "q": 500,
        "unit": "g"
      },
      {
        "name": "Vitkål",
        "q": 400,
        "unit": "g"
      },
      {
        "name": "Fläskkarré",
        "q": 400,
        "unit": "g"
      },
      {
        "name": "Fläskkorv",
        "q": 200,
        "unit": "g"
      },
      {
        "name": "Gul lök",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Tomatpuré",
        "q": 30,
        "unit": "ml"
      },
      {
        "name": "Katrinplommon",
        "q": 60,
        "unit": "g"
      },
      {
        "name": "Rapsolja",
        "q": 20,
        "unit": "ml"
      },
      {
        "name": "Vatten",
        "q": 300,
        "unit": "ml"
      },
      {
        "name": "Surdegsbröd",
        "q": 8,
        "unit": "st"
      }
    ],
    "steps": [
      "Bryn tärnad karré och skivad korv i oljan. Fräs hackad lök och tomatpuré med köttet.",
      "Tillsätt strimlad vitkål, avrunnen surkål, delade plommon och vatten.",
      "Sjud under lock cirka 75 minuter tills köttet är mört. Rör då och då och späd vid behov. Servera med bröd."
    ],
    "allergens": [
      "Vete"
    ],
    "photo": "recipes/dinner-100144.webp",
    "notes": "Matknyts vardagsversion. Kontrollera allergener på förpackningarna.",
    "cuisine": "Polen"
  },
  {
    "id": 100145,
    "title": "Kotlet schabowy med gurksallad",
    "minutes": 35,
    "group": "Fläskkött",
    "servings": 4,
    "items": [
      {
        "name": "Fläskkotlett",
        "q": 600,
        "unit": "g"
      },
      {
        "name": "Potatis",
        "q": 800,
        "unit": "g"
      },
      {
        "name": "Vetemjöl",
        "q": 50,
        "unit": "g"
      },
      {
        "name": "Ägg",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Ströbröd",
        "q": 200,
        "unit": "ml"
      },
      {
        "name": "Rapsolja",
        "q": 50,
        "unit": "ml"
      },
      {
        "name": "Gurka",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Gräddfil",
        "q": 150,
        "unit": "ml"
      },
      {
        "name": "Dill",
        "q": 15,
        "unit": "g"
      },
      {
        "name": "Salt",
        "q": 5,
        "unit": "ml"
      }
    ],
    "steps": [
      "Koka potatisen mjuk. Blanda tunt skivad gurka med gräddfil och hackad dill.",
      "Banka ut benfria kotletter tunt, salta och vänd i mjöl, uppvispat ägg och ströbröd.",
      "Stek i oljan på medelvärme cirka 4 minuter per sida tills gyllene och genomstekta. Servera med potatis och sallad."
    ],
    "allergens": [
      "Vete",
      "Ägg",
      "Mjölk"
    ],
    "photo": "recipes/dinner-100145.webp",
    "notes": "Matknyts vardagsversion. Kontrollera allergener på förpackningarna.",
    "cuisine": "Polen"
  },
  {
    "id": 100146,
    "title": "Gołąbki – polska kåldolmar i tomatsås",
    "minutes": 85,
    "group": "Nötkött",
    "servings": 4,
    "items": [
      {
        "name": "Vitkål",
        "q": 1000,
        "unit": "g"
      },
      {
        "name": "Nötfärs",
        "q": 500,
        "unit": "g"
      },
      {
        "name": "Ris",
        "q": 150,
        "unit": "g"
      },
      {
        "name": "Gul lök",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Rapsolja",
        "q": 20,
        "unit": "ml"
      },
      {
        "name": "Passerade tomater",
        "q": 600,
        "unit": "g"
      },
      {
        "name": "Köttbuljong",
        "q": 250,
        "unit": "ml"
      },
      {
        "name": "Salt",
        "q": 5,
        "unit": "ml"
      },
      {
        "name": "Svartpeppar",
        "q": 2,
        "unit": "ml"
      }
    ],
    "steps": [
      "Koka riset och låt svalna något. Lossa stora kålblad, förväll i 5 minuter och skär ner mittnerven.",
      "Fräs hackad lök i olja och blanda med färs, ris, salt och peppar. Fördela på bladen, vik in kanterna och rulla ihop.",
      "Lägg tätt med skarven ner i en gryta. Häll över tomater och buljong. Sjud under lock cirka 50 minuter tills kålen är mjuk och färsen genomkokt."
    ],
    "allergens": [],
    "photo": "recipes/dinner-100146.webp",
    "notes": "Matknyts vardagsversion. Kontrollera allergener på förpackningarna.",
    "cuisine": "Polen"
  },
  {
    "id": 100147,
    "title": "Butter chicken med basmatiris",
    "minutes": 35,
    "group": "Kyckling",
    "servings": 4,
    "items": [
      {
        "name": "Kycklinglårfilé",
        "q": 600,
        "unit": "g"
      },
      {
        "name": "Basmatiris",
        "q": 300,
        "unit": "g"
      },
      {
        "name": "Smör",
        "q": 40,
        "unit": "ml"
      },
      {
        "name": "Gul lök",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Vitlöksklyftor",
        "q": 3,
        "unit": "st"
      },
      {
        "name": "Ingefära",
        "q": 15,
        "unit": "ml"
      },
      {
        "name": "Garam masala",
        "q": 7,
        "unit": "g"
      },
      {
        "name": "Paprikapulver",
        "q": 10,
        "unit": "ml"
      },
      {
        "name": "Passerade tomater",
        "q": 400,
        "unit": "g"
      },
      {
        "name": "Grädde",
        "q": 200,
        "unit": "ml"
      },
      {
        "name": "Salt",
        "q": 5,
        "unit": "ml"
      }
    ],
    "steps": [
      "Koka riset enligt paketet. Bryn kycklingbitar i halva smöret och lägg åt sidan.",
      "Mjukstek hackad lök i resten av smöret. Rör ner pressad vitlök, riven ingefära och kryddorna. Tillsätt tomater och sjud 8 minuter.",
      "Mixa såsen slät. Lägg i kyckling och grädde och låt sjuda tills köttet är genomstekt, cirka 12 minuter. Servera med riset."
    ],
    "allergens": [
      "Mjölk"
    ],
    "photo": "recipes/dinner-100147.webp",
    "notes": "Matknyts vardagsversion. Kontrollera allergener på förpackningarna.",
    "cuisine": "Indien"
  },
  {
    "id": 100148,
    "title": "Feijoada med apelsin och grönkål",
    "minutes": 60,
    "group": "Fläskkött",
    "servings": 4,
    "items": [
      {
        "name": "Svarta bönor",
        "q": 700,
        "unit": "g"
      },
      {
        "name": "Fläskkarré",
        "q": 350,
        "unit": "g"
      },
      {
        "name": "Bacon",
        "q": 120,
        "unit": "g"
      },
      {
        "name": "Gul lök",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Vitlöksklyftor",
        "q": 3,
        "unit": "st"
      },
      {
        "name": "Lagerblad",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Vatten",
        "q": 450,
        "unit": "ml"
      },
      {
        "name": "Ris",
        "q": 250,
        "unit": "g"
      },
      {
        "name": "Grönkål",
        "q": 200,
        "unit": "g"
      },
      {
        "name": "Apelsin",
        "q": 320,
        "unit": "g"
      },
      {
        "name": "Rapsolja",
        "q": 15,
        "unit": "ml"
      }
    ],
    "steps": [
      "Bryn strimlat bacon och små bitar av karré. Fräs med hackad lök och vitlök.",
      "Tillsätt lagerblad, vatten och kokta avrunna bönor. Sjud under lock i 45 minuter tills köttet är mört. Mosa några bönor för fylligare sky och ta bort lagerbladen.",
      "Koka riset och fräs strimlad kål i olja. Servera till grytan med skalad apelsin i skivor."
    ],
    "allergens": [],
    "photo": "recipes/dinner-100148.webp",
    "notes": "Matknyts vardagsversion. Kontrollera allergener på förpackningarna.",
    "cuisine": "Brasilien"
  },
  {
    "id": 100149,
    "title": "Churrasco med picanha och tomatvinägrett",
    "minutes": 35,
    "group": "Nötkött",
    "servings": 4,
    "items": [
      {
        "name": "Picanha",
        "q": 650,
        "unit": "g"
      },
      {
        "name": "Ris",
        "q": 280,
        "unit": "g"
      },
      {
        "name": "Tomat",
        "q": 400,
        "unit": "g"
      },
      {
        "name": "Rödlök",
        "q": 100,
        "unit": "g"
      },
      {
        "name": "Paprika",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Persilja",
        "q": 20,
        "unit": "g"
      },
      {
        "name": "Rödvinsvinäger",
        "q": 30,
        "unit": "ml"
      },
      {
        "name": "Olivolja",
        "q": 45,
        "unit": "ml"
      },
      {
        "name": "Salt",
        "q": 6,
        "unit": "ml"
      }
    ],
    "steps": [
      "Koka riset. Finhacka tomat, rödlök, paprika och persilja. Vänd ihop med vinäger, olja och lite salt.",
      "Skär köttet med fibrerna i 2 cm tjocka skivor. Salta och grilla i het grillpanna cirka 4 minuter på varje sida till önskad stekgrad.",
      "Låt vila i 5 minuter. Skär tvärs över fibrerna och servera med vinägretten och riset."
    ],
    "allergens": [],
    "photo": "recipes/dinner-100149.webp",
    "notes": "Matknyts vardagsversion. Kontrollera allergener på förpackningarna.",
    "cuisine": "Brasilien"
  },
  {
    "id": 100150,
    "title": "Bife à parmegiana med ris och pommes",
    "minutes": 40,
    "group": "Nötkött",
    "servings": 4,
    "items": [
      {
        "name": "Lövbiff",
        "q": 500,
        "unit": "g"
      },
      {
        "name": "Ägg",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Ströbröd",
        "q": 200,
        "unit": "ml"
      },
      {
        "name": "Rapsolja",
        "q": 40,
        "unit": "ml"
      },
      {
        "name": "Tomatsås",
        "q": 350,
        "unit": "g"
      },
      {
        "name": "Mozzarella",
        "q": 200,
        "unit": "g"
      },
      {
        "name": "Ris",
        "q": 180,
        "unit": "g"
      },
      {
        "name": "Pommes frites",
        "q": 400,
        "unit": "g"
      }
    ],
    "steps": [
      "Koka ris och tillaga pommes enligt paketen. Vänd biffarna i uppvispat ägg och ströbröd.",
      "Stek i het olja cirka 2 minuter per sida. Lägg i en ugnsform och täck med varm tomatsås och skivad mozzarella.",
      "Gratinera i 225 °C cirka 8 minuter tills osten fått färg. Servera med ris och pommes."
    ],
    "allergens": [
      "Vete",
      "Ägg",
      "Mjölk"
    ],
    "photo": "recipes/dinner-100150.webp",
    "notes": "Matknyts vardagsversion. Kontrollera allergener på förpackningarna.",
    "cuisine": "Brasilien"
  },
  {
    "id": 100151,
    "title": "Coxinhas med kyckling och sallad",
    "minutes": 65,
    "group": "Kyckling",
    "servings": 4,
    "items": [
      {
        "name": "Kycklingfilé",
        "q": 350,
        "unit": "g"
      },
      {
        "name": "Kycklingbuljong",
        "q": 600,
        "unit": "ml"
      },
      {
        "name": "Vetemjöl",
        "q": 300,
        "unit": "g"
      },
      {
        "name": "Smör",
        "q": 30,
        "unit": "ml"
      },
      {
        "name": "Färskost",
        "q": 100,
        "unit": "g"
      },
      {
        "name": "Persilja",
        "q": 20,
        "unit": "g"
      },
      {
        "name": "Ägg",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Ströbröd",
        "q": 200,
        "unit": "ml"
      },
      {
        "name": "Rapsolja",
        "q": 60,
        "unit": "ml"
      },
      {
        "name": "Sallad",
        "q": 200,
        "unit": "g"
      },
      {
        "name": "Tomat",
        "q": 300,
        "unit": "g"
      }
    ],
    "steps": [
      "Sjud kycklingen i buljong tills genomkokt. Dra isär och blanda med färskost och hackad persilja.",
      "Koka upp 4 dl av buljongen för fyra portioner med smöret. Rör i mjölet och arbeta tills degen släpper från kastrullen. Låt svalna.",
      "Platta ut små degbollar, lägg fyllning i mitten och nyp ihop till droppar. Vänd i uppvispat ägg och ströbröd.",
      "Pensla med oljan och baka i 220 °C cirka 25 minuter tills gyllene och heta. Servera med sallad och tomat."
    ],
    "allergens": [
      "Mjölk",
      "Vete",
      "Ägg"
    ],
    "photo": "recipes/dinner-100151.webp",
    "notes": "Matknyts vardagsversion. Kontrollera allergener på förpackningarna.",
    "cuisine": "Brasilien"
  },
  {
    "id": 100152,
    "title": "Dagnje na buzaru – musslor med vitlök",
    "minutes": 25,
    "group": "Fisk",
    "servings": 4,
    "items": [
      {
        "name": "Blåmusslor i skal",
        "q": 1800,
        "unit": "g"
      },
      {
        "name": "Vitlöksklyftor",
        "q": 5,
        "unit": "st"
      },
      {
        "name": "Olivolja",
        "q": 45,
        "unit": "ml"
      },
      {
        "name": "Vitt vin",
        "q": 250,
        "unit": "ml"
      },
      {
        "name": "Persilja",
        "q": 30,
        "unit": "g"
      },
      {
        "name": "Ströbröd",
        "q": 40,
        "unit": "ml"
      },
      {
        "name": "Surdegsbröd",
        "q": 8,
        "unit": "st"
      }
    ],
    "steps": [
      "Skrubba färska musslor och ta bort skägget. Kasta trasiga musslor och öppna som inte sluter sig vid en lätt knackning.",
      "Fräs hackad vitlök i olja i en stor gryta. Häll i vin och musslor. Koka under lock 5–7 minuter och skaka grytan då och då.",
      "Kasta oöppnade musslor. Rör ner persilja och ströbröd i skyn, låt bubbla kort och servera med bröd."
    ],
    "allergens": [
      "Skaldjur",
      "Vete"
    ],
    "photo": "recipes/dinner-100152.webp",
    "notes": "Matknyts vardagsversion. Kontrollera allergener på förpackningarna.",
    "cuisine": "Kroatien"
  },
  {
    "id": 100153,
    "title": "Zapečeni štrukli – gratinerade ostrullar",
    "minutes": 50,
    "group": "Vegetariskt",
    "servings": 4,
    "items": [
      {
        "name": "Filodeg",
        "q": 250,
        "unit": "g"
      },
      {
        "name": "Keso",
        "q": 500,
        "unit": "g"
      },
      {
        "name": "Ägg",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Gräddfil",
        "q": 150,
        "unit": "ml"
      },
      {
        "name": "Smör",
        "q": 40,
        "unit": "ml"
      },
      {
        "name": "Grädde",
        "q": 200,
        "unit": "ml"
      },
      {
        "name": "Salt",
        "q": 3,
        "unit": "ml"
      }
    ],
    "steps": [
      "Värm ugnen till 200 °C. Rör ihop keso, ägg, salt och gräddfil.",
      "Pensla dubbla filoark med smält smör. Bred ut fyllningen, rulla ihop och skär i breda bitar.",
      "Lägg tätt i smord form. Häll över grädden och baka i 30–35 minuter tills fyllningen stannat och ytan fått färg."
    ],
    "allergens": [
      "Mjölk",
      "Vete",
      "Ägg"
    ],
    "photo": "recipes/dinner-100153.webp",
    "notes": "Matknyts vardagsversion. Kontrollera allergener på förpackningarna.",
    "cuisine": "Kroatien"
  },
  {
    "id": 100154,
    "title": "Pašticada med gnocchi",
    "minutes": 180,
    "group": "Nötkött",
    "servings": 4,
    "items": [
      {
        "name": "Fransyska",
        "q": 800,
        "unit": "g"
      },
      {
        "name": "Rapsolja",
        "q": 30,
        "unit": "ml"
      },
      {
        "name": "Gul lök",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Morötter",
        "q": 200,
        "unit": "g"
      },
      {
        "name": "Vitlöksklyftor",
        "q": 3,
        "unit": "st"
      },
      {
        "name": "Tomatpuré",
        "q": 30,
        "unit": "ml"
      },
      {
        "name": "Rödvinsvinäger",
        "q": 25,
        "unit": "ml"
      },
      {
        "name": "Rödvin",
        "q": 300,
        "unit": "ml"
      },
      {
        "name": "Köttbuljong",
        "q": 400,
        "unit": "ml"
      },
      {
        "name": "Katrinplommon",
        "q": 80,
        "unit": "g"
      },
      {
        "name": "Gnocchi",
        "q": 700,
        "unit": "g"
      }
    ],
    "steps": [
      "Bryn köttet runt om i olja och ta upp. Fräs hackad lök, morot, vitlök och tomatpuré i grytan.",
      "Tillsätt vinäger, vin, buljong och plommon. Lägg tillbaka köttet och sjud under lock i cirka 2½ timmar tills mört. Vänd då och då.",
      "Lyft upp köttet, skiva och mixa såsen slät. Värm skivorna i såsen och servera med nykokt gnocchi."
    ],
    "allergens": [
      "Vete",
      "Ägg"
    ],
    "photo": "recipes/dinner-100154.webp",
    "notes": "Matknyts vardagsversion. Kontrollera allergener på förpackningarna.",
    "cuisine": "Kroatien"
  },
  {
    "id": 100155,
    "title": "Kyckling i peka-stil med potatis",
    "minutes": 90,
    "group": "Kyckling",
    "servings": 4,
    "items": [
      {
        "name": "Kycklingklubbor",
        "q": 1200,
        "unit": "g"
      },
      {
        "name": "Potatis",
        "q": 900,
        "unit": "g"
      },
      {
        "name": "Morötter",
        "q": 300,
        "unit": "g"
      },
      {
        "name": "Gul lök",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Vitlöksklyftor",
        "q": 5,
        "unit": "st"
      },
      {
        "name": "Olivolja",
        "q": 45,
        "unit": "ml"
      },
      {
        "name": "Rosmarin",
        "q": 2,
        "unit": "g"
      },
      {
        "name": "Salt",
        "q": 6,
        "unit": "ml"
      },
      {
        "name": "Vitt vin",
        "q": 100,
        "unit": "ml"
      }
    ],
    "steps": [
      "Värm ugnen till 210 °C. Klyfta potatis och lök och skär morötterna grovt. Lägg med vitlöken i en ugnsgryta.",
      "Vänd med olja, rosmarin och salt. Lägg kycklingen ovanpå och häll vin längs kanten. Baka under lock 55 minuter.",
      "Ta av locket och rosta ytterligare 20 minuter tills kycklingen är genomstekt vid benet och potatisen är mjuk. Skeda över skyn."
    ],
    "allergens": [],
    "photo": "recipes/dinner-100155.webp",
    "notes": "Matknyts vardagsversion. Kontrollera allergener på förpackningarna.",
    "cuisine": "Kroatien"
  },
  {
    "id": 100156,
    "title": "Crni rižot – svart risotto med bläckfisk",
    "minutes": 40,
    "group": "Fisk",
    "servings": 4,
    "items": [
      {
        "name": "Risottoris",
        "q": 320,
        "unit": "g"
      },
      {
        "name": "Bläckfiskringar",
        "q": 500,
        "unit": "g"
      },
      {
        "name": "Bläckfiskbläck",
        "q": 8,
        "unit": "g"
      },
      {
        "name": "Fiskbuljong",
        "q": 1100,
        "unit": "ml"
      },
      {
        "name": "Gul lök",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Vitlöksklyftor",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Olivolja",
        "q": 40,
        "unit": "ml"
      },
      {
        "name": "Vitt vin",
        "q": 100,
        "unit": "ml"
      },
      {
        "name": "Persilja",
        "q": 20,
        "unit": "g"
      }
    ],
    "steps": [
      "Värm buljongen. Fräs finhackad lök och vitlök i halva oljan. Vänd ner riset och låt vinet koka in.",
      "Rör ner bläcket och tillsätt varm buljong en slev i taget under omrörning tills riset är krämigt med lätt tuggmotstånd, cirka 20 minuter.",
      "Stek tinade naturella bläckfiskringar i resten av oljan tills genomlagade. Vänd ner i riset och toppa med persilja."
    ],
    "allergens": [
      "Fisk",
      "Skaldjur"
    ],
    "photo": "recipes/dinner-100156.webp",
    "notes": "Matknyts vardagsversion. Kontrollera allergener på förpackningarna.",
    "cuisine": "Kroatien"
  },
  {
    "id": 100157,
    "title": "Nasi goreng med kyckling och stekt ägg",
    "minutes": 25,
    "group": "Kyckling",
    "servings": 4,
    "items": [
      {
        "name": "Kokt ris",
        "q": 800,
        "unit": "g"
      },
      {
        "name": "Kycklingfilé",
        "q": 400,
        "unit": "g"
      },
      {
        "name": "Ägg",
        "q": 4,
        "unit": "st"
      },
      {
        "name": "Kecap manis",
        "q": 60,
        "unit": "ml"
      },
      {
        "name": "Vitlöksklyftor",
        "q": 3,
        "unit": "st"
      },
      {
        "name": "Gul lök",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Chili",
        "q": 10,
        "unit": "g"
      },
      {
        "name": "Rapsolja",
        "q": 40,
        "unit": "ml"
      },
      {
        "name": "Gurka",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Tomat",
        "q": 300,
        "unit": "g"
      }
    ],
    "steps": [
      "Stek äggen i lite olja och lägg åt sidan. Skiva gurka och tomat.",
      "Fräs hackad lök, vitlök och chili i resten av oljan. Tillsätt små kycklingbitar och stek igenom.",
      "Woka riset i omgångar med kyckling och söt soja tills rykande varmt. Toppa med ägg och servera grönsakerna till."
    ],
    "allergens": [
      "Ägg",
      "Soja",
      "Vete"
    ],
    "photo": "recipes/dinner-100157.webp",
    "notes": "Matknyts vardagsversion. Kontrollera allergener på förpackningarna.",
    "cuisine": "Indonesien"
  },
  {
    "id": 100158,
    "title": "Sate ayam med jordnötssås",
    "minutes": 35,
    "group": "Kyckling",
    "servings": 4,
    "items": [
      {
        "name": "Kycklinglårfilé",
        "q": 600,
        "unit": "g"
      },
      {
        "name": "Kecap manis",
        "q": 60,
        "unit": "ml"
      },
      {
        "name": "Lime",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Jordnötssmör",
        "q": 120,
        "unit": "g"
      },
      {
        "name": "Kokosmjölk",
        "q": 200,
        "unit": "ml"
      },
      {
        "name": "Vitlöksklyftor",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Ris",
        "q": 280,
        "unit": "g"
      },
      {
        "name": "Gurka",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Rapsolja",
        "q": 15,
        "unit": "ml"
      }
    ],
    "steps": [
      "Koka riset. Sjud jordnötssmör, kokosmjölk, pressad vitlök och hälften av den söta sojan i 5 minuter. Smaka av med lime.",
      "Skär kycklingen i små bitar. Vänd med olja och resten av sojan och trä på spett.",
      "Stek runt om på medelvärme i cirka 12 minuter tills genomstekt. Servera med såsen, ris, gurka och limeklyftor."
    ],
    "allergens": [
      "Jordnötter",
      "Soja",
      "Vete"
    ],
    "photo": "recipes/dinner-100158.webp",
    "notes": "Matknyts vardagsversion. Kontrollera allergener på förpackningarna.",
    "cuisine": "Indonesien"
  },
  {
    "id": 100159,
    "title": "Rendang med nötkött och kokos",
    "minutes": 165,
    "group": "Nötkött",
    "servings": 4,
    "items": [
      {
        "name": "Grytbitar av nöt",
        "q": 800,
        "unit": "g"
      },
      {
        "name": "Kokosmjölk",
        "q": 800,
        "unit": "ml"
      },
      {
        "name": "Gul lök",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Chili",
        "q": 20,
        "unit": "g"
      },
      {
        "name": "Vitlöksklyftor",
        "q": 4,
        "unit": "st"
      },
      {
        "name": "Ingefära",
        "q": 30,
        "unit": "ml"
      },
      {
        "name": "Citrongräs",
        "q": 40,
        "unit": "g"
      },
      {
        "name": "Gurkmeja",
        "q": 3,
        "unit": "g"
      },
      {
        "name": "Salt",
        "q": 6,
        "unit": "ml"
      },
      {
        "name": "Rapsolja",
        "q": 20,
        "unit": "ml"
      },
      {
        "name": "Ris",
        "q": 300,
        "unit": "g"
      }
    ],
    "steps": [
      "Mixa lök, chili, vitlök, riven ingefära och gurkmeja. Fräs pastan i olja i en gryta i 5 minuter.",
      "Vänd i köttet, bankat citrongräs, salt och kokosmjölk. Sjud med locket på glänt cirka 2 timmar tills köttet är mört.",
      "Koka riset. Ta av locket på grytan och rör ofta tills såsen är mörk och tätt omsluter köttet. Ta bort citrongräset och servera."
    ],
    "allergens": [],
    "photo": "recipes/dinner-100159.webp",
    "notes": "Matknyts vardagsversion. Kontrollera allergener på förpackningarna.",
    "cuisine": "Indonesien"
  },
  {
    "id": 100160,
    "title": "Soto ayam – gul kycklingsoppa med nudlar",
    "minutes": 40,
    "group": "Kyckling",
    "servings": 4,
    "items": [
      {
        "name": "Kycklingfilé",
        "q": 500,
        "unit": "g"
      },
      {
        "name": "Kycklingbuljong",
        "q": 1400,
        "unit": "ml"
      },
      {
        "name": "Risnudlar",
        "q": 250,
        "unit": "g"
      },
      {
        "name": "Ägg",
        "q": 4,
        "unit": "st"
      },
      {
        "name": "Gurkmeja",
        "q": 3,
        "unit": "g"
      },
      {
        "name": "Ingefära",
        "q": 20,
        "unit": "ml"
      },
      {
        "name": "Vitlöksklyftor",
        "q": 3,
        "unit": "st"
      },
      {
        "name": "Citrongräs",
        "q": 40,
        "unit": "g"
      },
      {
        "name": "Lime",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Salladslök",
        "q": 60,
        "unit": "g"
      },
      {
        "name": "Rapsolja",
        "q": 15,
        "unit": "ml"
      }
    ],
    "steps": [
      "Fräs gurkmeja, riven ingefära och pressad vitlök i olja. Tillsätt buljong och bankat citrongräs.",
      "Sjud kycklingen i buljongen cirka 20 minuter tills genomkokt. Dra isär köttet och ta bort citrongräset.",
      "Hårdkoka och halvera äggen. Tillaga nudlarna enligt paketet. Fördela nudlar, kyckling och ägg i skålar. Häll på het buljong och toppa med salladslök och lime."
    ],
    "allergens": [
      "Ägg"
    ],
    "photo": "recipes/dinner-100160.webp",
    "notes": "Matknyts vardagsversion. Kontrollera allergener på förpackningarna.",
    "cuisine": "Indonesien"
  },
  {
    "id": 100161,
    "title": "Paprikás csirke med äggnudlar",
    "minutes": 35,
    "group": "Kyckling",
    "servings": 4,
    "items": [
      {
        "name": "Kycklinglårfilé",
        "q": 600,
        "unit": "g"
      },
      {
        "name": "Gul lök",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Paprikapulver",
        "q": 25,
        "unit": "ml"
      },
      {
        "name": "Kycklingbuljong",
        "q": 300,
        "unit": "ml"
      },
      {
        "name": "Gräddfil",
        "q": 200,
        "unit": "ml"
      },
      {
        "name": "Vetemjöl",
        "q": 15,
        "unit": "g"
      },
      {
        "name": "Smör",
        "q": 25,
        "unit": "ml"
      },
      {
        "name": "Äggnudlar",
        "q": 320,
        "unit": "g"
      }
    ],
    "steps": [
      "Mjukstek hackad lök i smör. Dra av värmen och rör i sött paprikapulver. Häll genast i buljongen.",
      "Tillsätt kyckling i bitar och sjud cirka 18 minuter tills genomstekt. Koka nudlarna enligt paketet.",
      "Vispa ihop gräddfil och mjöl med lite varm sky. Rör ner i grytan, sjud försiktigt 4 minuter och servera med nudlarna."
    ],
    "allergens": [
      "Mjölk",
      "Vete",
      "Ägg"
    ],
    "photo": "recipes/dinner-100161.webp",
    "notes": "Matknyts vardagsversion. Kontrollera allergener på förpackningarna.",
    "cuisine": "Ungern"
  },
  {
    "id": 100162,
    "title": "Pörkölt – ungersk fläskgryta med makaroner",
    "minutes": 80,
    "group": "Fläskkött",
    "servings": 4,
    "items": [
      {
        "name": "Fläskkarré",
        "q": 650,
        "unit": "g"
      },
      {
        "name": "Gul lök",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Paprika",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Tomat",
        "q": 250,
        "unit": "g"
      },
      {
        "name": "Paprikapulver",
        "q": 25,
        "unit": "ml"
      },
      {
        "name": "Vitlöksklyftor",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Rapsolja",
        "q": 30,
        "unit": "ml"
      },
      {
        "name": "Salt",
        "q": 5,
        "unit": "ml"
      },
      {
        "name": "Vatten",
        "q": 250,
        "unit": "ml"
      },
      {
        "name": "Makaroner",
        "q": 320,
        "unit": "g"
      }
    ],
    "steps": [
      "Mjukstek hackad lök i olja. Tillsätt tärnad karré och bryn lätt.",
      "Ta från värmen och rör ner paprikapulver, hackad vitlök, paprika, tomater, salt och vatten.",
      "Sjud under lock en timme tills köttet är mört. Koka utan lock mot slutet tills såsen är tjock. Servera med nykokta makaroner."
    ],
    "allergens": [
      "Vete"
    ],
    "photo": "recipes/dinner-100162.webp",
    "notes": "Matknyts vardagsversion. Kontrollera allergener på förpackningarna.",
    "cuisine": "Ungern"
  },
  {
    "id": 100163,
    "title": "Lángos med vitlök och ost",
    "minutes": 80,
    "group": "Vegetariskt",
    "servings": 4,
    "items": [
      {
        "name": "Vetemjöl",
        "q": 400,
        "unit": "g"
      },
      {
        "name": "Jäst",
        "q": 20,
        "unit": "g"
      },
      {
        "name": "Vatten",
        "q": 260,
        "unit": "ml"
      },
      {
        "name": "Salt",
        "q": 5,
        "unit": "ml"
      },
      {
        "name": "Rapsolja",
        "q": 150,
        "unit": "ml"
      },
      {
        "name": "Vitlöksklyftor",
        "q": 3,
        "unit": "st"
      },
      {
        "name": "Gräddfil",
        "q": 200,
        "unit": "ml"
      },
      {
        "name": "Ost",
        "q": 160,
        "unit": "g"
      }
    ],
    "steps": [
      "Lös jästen i ljummet vatten. Knåda med mjöl och salt i 8 minuter. Täck och jäs 45 minuter.",
      "Dela i en bit per portion och dra ut till tunna ovaler med oljade händer. Blanda pressad vitlök med lite av oljan.",
      "Stek i resten av oljan i en liten panna på medelvärme cirka 3 minuter per sida tills gyllene och genombakade. Låt rinna av. Pensla med vitlöksolja och toppa med gräddfil och riven ost."
    ],
    "allergens": [
      "Mjölk",
      "Vete"
    ],
    "photo": "recipes/dinner-100163.webp",
    "notes": "Matknyts vardagsversion. Kontrollera allergener på förpackningarna.",
    "cuisine": "Ungern"
  },
  {
    "id": 100164,
    "title": "Lecsó med paprika och rökt korv",
    "minutes": 35,
    "group": "Fläskkött",
    "servings": 4,
    "items": [
      {
        "name": "Paprika",
        "q": 5,
        "unit": "st"
      },
      {
        "name": "Tomat",
        "q": 600,
        "unit": "g"
      },
      {
        "name": "Gul lök",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Chorizo",
        "q": 350,
        "unit": "g"
      },
      {
        "name": "Paprikapulver",
        "q": 10,
        "unit": "ml"
      },
      {
        "name": "Rapsolja",
        "q": 20,
        "unit": "ml"
      },
      {
        "name": "Surdegsbröd",
        "q": 8,
        "unit": "st"
      }
    ],
    "steps": [
      "Bryn skivad rökt chorizo i olja och lägg åt sidan. Mjukstek skivad lök i samma panna.",
      "Strimla paprikan och fräs med löken i 5 minuter. Tillsätt paprikapulver och hackade tomater.",
      "Lägg tillbaka korven. Sjud i 20 minuter tills korven är genomlagad och paprikan mjuk. Servera med bröd."
    ],
    "allergens": [
      "Vete"
    ],
    "photo": "recipes/dinner-100164.webp",
    "notes": "Matknyts vardagsversion. Kontrollera allergener på förpackningarna.",
    "cuisine": "Ungern"
  },
  {
    "id": 100165,
    "title": "Adjaruli khachapuri – ostbröd med ägg",
    "minutes": 35,
    "group": "Vegetariskt",
    "servings": 4,
    "items": [
      {
        "name": "Pizzadeg",
        "q": 600,
        "unit": "g"
      },
      {
        "name": "Mozzarella",
        "q": 300,
        "unit": "g"
      },
      {
        "name": "Fetaost",
        "q": 150,
        "unit": "g"
      },
      {
        "name": "Ägg",
        "q": 4,
        "unit": "st"
      },
      {
        "name": "Smör",
        "q": 30,
        "unit": "ml"
      }
    ],
    "steps": [
      "Värm ugnen till 230 °C. Dela degen i en bit per portion och kavla ut ovaler. Rulla långsidorna inåt och nyp ihop ändarna till båtar.",
      "Fyll med riven mozzarella och smulad fetaost. Grädda cirka 15 minuter tills kanterna fått färg.",
      "Gör en grop i osten och knäck ett ägg i varje. Baka ytterligare 6–9 minuter tills vitan stelnat. Toppa med smör."
    ],
    "allergens": [
      "Vete",
      "Mjölk",
      "Ägg"
    ],
    "photo": "recipes/dinner-100165.webp",
    "notes": "Matknyts vardagsversion. Kontrollera allergener på förpackningarna.",
    "cuisine": "Georgien"
  },
  {
    "id": 100166,
    "title": "Khinkali – georgiska färsknyten",
    "minutes": 75,
    "group": "Nötkött",
    "servings": 4,
    "items": [
      {
        "name": "Vetemjöl",
        "q": 500,
        "unit": "g"
      },
      {
        "name": "Vatten",
        "q": 400,
        "unit": "ml"
      },
      {
        "name": "Nötfärs",
        "q": 500,
        "unit": "g"
      },
      {
        "name": "Gul lök",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Koriander",
        "q": 20,
        "unit": "g"
      },
      {
        "name": "Salt",
        "q": 8,
        "unit": "ml"
      },
      {
        "name": "Svartpeppar",
        "q": 5,
        "unit": "ml"
      }
    ],
    "steps": [
      "Knåda mjölet med två tredjedelar av vattnet och halva saltet. Vila övertäckt 25 minuter.",
      "Blanda färsen med finhackad lök, koriander, resten av saltet och hälften av pepparn. Arbeta in resten av vattnet lite i taget.",
      "Kavla degen tunt till rundlar på 13 cm. Lägg färs i mitten, vecka kanterna uppåt och vrid ihop till täta små påsar.",
      "Koka i omgångar cirka 12 minuter tills färsen är genomkokt. Lyft med hålslev och strö på resten av pepparn."
    ],
    "allergens": [
      "Vete"
    ],
    "photo": "recipes/dinner-100166.webp",
    "notes": "Matknyts vardagsversion. Kontrollera allergener på förpackningarna.",
    "cuisine": "Georgien"
  },
  {
    "id": 100167,
    "title": "Mtsvadi – grillspett med rödlök",
    "minutes": 35,
    "group": "Fläskkött",
    "servings": 4,
    "items": [
      {
        "name": "Fläskkarré",
        "q": 700,
        "unit": "g"
      },
      {
        "name": "Rödlök",
        "q": 180,
        "unit": "g"
      },
      {
        "name": "Rödvinsvinäger",
        "q": 30,
        "unit": "ml"
      },
      {
        "name": "Salt",
        "q": 6,
        "unit": "ml"
      },
      {
        "name": "Svartpeppar",
        "q": 3,
        "unit": "ml"
      },
      {
        "name": "Tunnbröd",
        "q": 4,
        "unit": "st"
      },
      {
        "name": "Tomat",
        "q": 400,
        "unit": "g"
      },
      {
        "name": "Persilja",
        "q": 20,
        "unit": "g"
      }
    ],
    "steps": [
      "Skiva rödlöken tunt och vänd med vinäger och lite salt. Hacka tomater och persilja.",
      "Skär karrén i 3 cm stora bitar och trä på metallspett. Krydda med resten av saltet och peppar.",
      "Grilla cirka 15 minuter, vänd ofta och kontrollera att köttet är genomstekt. Servera på varma bröd med lök, tomat och persilja."
    ],
    "allergens": [
      "Vete"
    ],
    "photo": "recipes/dinner-100167.webp",
    "notes": "Matknyts vardagsversion. Kontrollera allergener på förpackningarna.",
    "cuisine": "Georgien"
  },
  {
    "id": 100168,
    "title": "Chakhokhbili – georgisk kycklinggryta",
    "minutes": 45,
    "group": "Kyckling",
    "servings": 4,
    "items": [
      {
        "name": "Kycklinglårfilé",
        "q": 700,
        "unit": "g"
      },
      {
        "name": "Gul lök",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Krossade tomater",
        "q": 600,
        "unit": "g"
      },
      {
        "name": "Vitlöksklyftor",
        "q": 4,
        "unit": "st"
      },
      {
        "name": "Chili",
        "q": 10,
        "unit": "g"
      },
      {
        "name": "Koriander",
        "q": 30,
        "unit": "g"
      },
      {
        "name": "Rapsolja",
        "q": 20,
        "unit": "ml"
      },
      {
        "name": "Salt",
        "q": 5,
        "unit": "ml"
      },
      {
        "name": "Surdegsbröd",
        "q": 8,
        "unit": "st"
      }
    ],
    "steps": [
      "Bryn stora kycklingbitar i olja i en gryta. Lägg åt sidan och stek skivad lök mjuk i samma gryta.",
      "Tillsätt tomater, hackad chili, salt och kyckling. Sjud under lock cirka 25 minuter tills köttet är genomstekt.",
      "Rör ner pressad vitlök och hackad koriander. Låt vila under lock några minuter och servera med bröd."
    ],
    "allergens": [
      "Vete"
    ],
    "photo": "recipes/dinner-100168.webp",
    "notes": "Matknyts vardagsversion. Kontrollera allergener på förpackningarna.",
    "cuisine": "Georgien"
  },
  {
    "id": 100169,
    "title": "Mac and cheese med cheddar",
    "minutes": 25,
    "group": "Vegetariskt",
    "servings": 4,
    "items": [
      {
        "name": "Makaroner",
        "q": 360,
        "unit": "g"
      },
      {
        "name": "Smör",
        "q": 35,
        "unit": "ml"
      },
      {
        "name": "Vetemjöl",
        "q": 25,
        "unit": "g"
      },
      {
        "name": "Mjölk",
        "q": 550,
        "unit": "ml"
      },
      {
        "name": "Cheddarost",
        "q": 220,
        "unit": "g"
      },
      {
        "name": "Salt",
        "q": 3,
        "unit": "ml"
      },
      {
        "name": "Svartpeppar",
        "q": 2,
        "unit": "ml"
      }
    ],
    "steps": [
      "Koka makaronerna precis mjuka och låt rinna av. Riv cheddarn.",
      "Smält smöret och vispa ner mjölet. Tillsätt mjölken lite i taget under vispning och sjud 5 minuter.",
      "Ta från värmen och rör ner osten i omgångar. Vänd i makaronerna och smaka av med salt och peppar."
    ],
    "allergens": [
      "Vete",
      "Mjölk"
    ],
    "photo": "recipes/dinner-100169.webp",
    "notes": "Matknyts vardagsversion. Kontrollera allergener på förpackningarna.",
    "cuisine": "USA"
  },
  {
    "id": 100170,
    "title": "Buffalo wings med ädelostdipp och selleri",
    "minutes": 55,
    "group": "Kyckling",
    "servings": 4,
    "items": [
      {
        "name": "Kycklingvingar",
        "q": 1400,
        "unit": "g"
      },
      {
        "name": "Rapsolja",
        "q": 20,
        "unit": "ml"
      },
      {
        "name": "Salt",
        "q": 5,
        "unit": "ml"
      },
      {
        "name": "Stark chilisås",
        "q": 100,
        "unit": "ml"
      },
      {
        "name": "Smör",
        "q": 60,
        "unit": "ml"
      },
      {
        "name": "Ädelost",
        "q": 100,
        "unit": "g"
      },
      {
        "name": "Gräddfil",
        "q": 200,
        "unit": "ml"
      },
      {
        "name": "Bladselleri",
        "q": 300,
        "unit": "g"
      },
      {
        "name": "Potatis",
        "q": 700,
        "unit": "g"
      }
    ],
    "steps": [
      "Värm ugnen till 220 °C. Vänd vingar och potatisklyftor i olja och salt. Rosta på separata plåtar i 40–45 minuter. Byt plats och vänd efter halva tiden.",
      "Mosa ädelosten i gräddfilen. Skär sellerin i stavar och blanda chilisåsen med smält smör.",
      "Kontrollera att vingarna är genomstekta vid benet. Vänd dem i den starka såsen och servera med potatis, selleri och dipp."
    ],
    "allergens": [
      "Mjölk"
    ],
    "photo": "recipes/dinner-100170.webp",
    "notes": "Matknyts vardagsversion. Innehåller selleri. Kontrollera allergener på förpackningarna.",
    "cuisine": "USA"
  },
  {
    "id": 100171,
    "title": "Pulled pork med coleslaw i bröd",
    "minutes": 235,
    "group": "Fläskkött",
    "servings": 4,
    "items": [
      {
        "name": "Fläskkarré",
        "q": 900,
        "unit": "g"
      },
      {
        "name": "Rökt paprikapulver",
        "q": 15,
        "unit": "ml"
      },
      {
        "name": "Salt",
        "q": 6,
        "unit": "ml"
      },
      {
        "name": "Vatten",
        "q": 200,
        "unit": "ml"
      },
      {
        "name": "Barbecuesås",
        "q": 160,
        "unit": "ml"
      },
      {
        "name": "Vitkål",
        "q": 300,
        "unit": "g"
      },
      {
        "name": "Morötter",
        "q": 120,
        "unit": "g"
      },
      {
        "name": "Majonnäs",
        "q": 90,
        "unit": "g"
      },
      {
        "name": "Äppelcidervinäger",
        "q": 20,
        "unit": "ml"
      },
      {
        "name": "Hamburgerbröd",
        "q": 4,
        "unit": "st"
      }
    ],
    "steps": [
      "Gnid karrén med paprika och salt. Lägg i ugnsgryta med vatten och hälften av såsen. Baka med lock vid 150 °C i cirka 3½ timmar tills köttet lätt går att dra isär.",
      "Strimla kål och riv morötter. Krama ihop med vinäger och vänd i majonnäs. Ställ kallt.",
      "Dra isär köttet med två gafflar och blanda med lite sky och resten av såsen. Servera i rostade bröd med coleslaw."
    ],
    "allergens": [
      "Vete",
      "Ägg",
      "Senap",
      "Sesam"
    ],
    "photo": "recipes/dinner-100171.webp",
    "notes": "Matknyts vardagsversion. Kontrollera allergener på förpackningarna.",
    "cuisine": "USA"
  },
  {
    "id": 100172,
    "title": "Bánh mì med fläsk och picklad morot",
    "minutes": 35,
    "group": "Fläskkött",
    "servings": 4,
    "items": [
      {
        "name": "Baguette",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Fläskkarré",
        "q": 500,
        "unit": "g"
      },
      {
        "name": "Soja",
        "q": 40,
        "unit": "ml"
      },
      {
        "name": "Vitlöksklyftor",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Rapsolja",
        "q": 15,
        "unit": "ml"
      },
      {
        "name": "Morötter",
        "q": 200,
        "unit": "g"
      },
      {
        "name": "Risvinäger",
        "q": 50,
        "unit": "ml"
      },
      {
        "name": "Socker",
        "q": 20,
        "unit": "ml"
      },
      {
        "name": "Gurka",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Majonnäs",
        "q": 80,
        "unit": "g"
      },
      {
        "name": "Koriander",
        "q": 20,
        "unit": "g"
      }
    ],
    "steps": [
      "Rör ihop vinäger och socker. Vänd ner strimlad morot och låt dra 15 minuter.",
      "Skiva karrén tunt och blanda med soja och pressad vitlök. Stek i het olja i omgångar tills genomstekt med knapriga kanter.",
      "Värm baguetten och skär i portionsbitar. Öppna på längden och fyll med majonnäs, kött, avrunnen morot, gurkstavar och koriander."
    ],
    "allergens": [
      "Vete",
      "Ägg",
      "Soja",
      "Senap"
    ],
    "photo": "recipes/dinner-100172.webp",
    "notes": "Matknyts vardagsversion. Kontrollera allergener på förpackningarna.",
    "cuisine": "Vietnam"
  },
  {
    "id": 100173,
    "title": "Bún chả med risnudlar och örter",
    "minutes": 35,
    "group": "Fläskkött",
    "servings": 4,
    "items": [
      {
        "name": "Fläskfärs",
        "q": 500,
        "unit": "g"
      },
      {
        "name": "Schalottenlök",
        "q": 70,
        "unit": "g"
      },
      {
        "name": "Fisksås",
        "q": 60,
        "unit": "ml"
      },
      {
        "name": "Socker",
        "q": 40,
        "unit": "ml"
      },
      {
        "name": "Lime",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Vatten",
        "q": 150,
        "unit": "ml"
      },
      {
        "name": "Vitlöksklyftor",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Risnudlar",
        "q": 300,
        "unit": "g"
      },
      {
        "name": "Mynta",
        "q": 20,
        "unit": "g"
      },
      {
        "name": "Sallad",
        "q": 200,
        "unit": "g"
      },
      {
        "name": "Rapsolja",
        "q": 15,
        "unit": "ml"
      }
    ],
    "steps": [
      "Blanda färsen med finhackad lök, en tredjedel av fisksåsen och en fjärdedel av sockret. Forma små platta biffar.",
      "Lös resten av sockret i ljummet vatten. Tillsätt resten av fisksåsen, limejuice och hackad vitlök. Tillaga nudlarna enligt paketet.",
      "Stek biffarna i olja cirka 5 minuter per sida tills genomstekta. Servera med dippsåsen, nudlar, mynta och salladsblad."
    ],
    "allergens": [
      "Fisk"
    ],
    "photo": "recipes/dinner-100173.webp",
    "notes": "Matknyts vardagsversion. Kontrollera allergener på förpackningarna.",
    "cuisine": "Vietnam"
  },
  {
    "id": 100174,
    "title": "Gỏi cuốn – färska vårrullar med räkor",
    "minutes": 35,
    "group": "Fisk",
    "servings": 4,
    "items": [
      {
        "name": "Rispapper",
        "q": 160,
        "unit": "g"
      },
      {
        "name": "Räkor",
        "q": 400,
        "unit": "g"
      },
      {
        "name": "Risnudlar",
        "q": 200,
        "unit": "g"
      },
      {
        "name": "Gurka",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Morötter",
        "q": 150,
        "unit": "g"
      },
      {
        "name": "Sallad",
        "q": 120,
        "unit": "g"
      },
      {
        "name": "Mynta",
        "q": 20,
        "unit": "g"
      },
      {
        "name": "Jordnötssmör",
        "q": 100,
        "unit": "g"
      },
      {
        "name": "Soja",
        "q": 30,
        "unit": "ml"
      },
      {
        "name": "Lime",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Vatten",
        "q": 80,
        "unit": "ml"
      }
    ],
    "steps": [
      "Tillaga nudlarna enligt paketet och skölj kalla. Strimla gurka, morot och sallad. Dela kokta skalade räkor på längden.",
      "Doppa ett rispapper i taget i ljummet vatten. Lägg på grönsaker, nudlar, mynta och räkor. Vik in sidorna och rulla tätt.",
      "Vispa ihop jordnötssmör, soja, pressad lime och varmt vatten. Servera rullarna direkt med dippen."
    ],
    "allergens": [
      "Skaldjur",
      "Jordnötter",
      "Soja",
      "Vete"
    ],
    "photo": "recipes/dinner-100174.webp",
    "notes": "Matknyts vardagsversion. Kontrollera allergener på förpackningarna.",
    "cuisine": "Vietnam"
  },
  {
    "id": 100175,
    "title": "Bánh xèo – frasiga räkpannkakor",
    "minutes": 45,
    "group": "Fisk",
    "servings": 4,
    "items": [
      {
        "name": "Rismjöl",
        "q": 220,
        "unit": "g"
      },
      {
        "name": "Kokosmjölk",
        "q": 250,
        "unit": "ml"
      },
      {
        "name": "Vatten",
        "q": 350,
        "unit": "ml"
      },
      {
        "name": "Gurkmeja",
        "q": 3,
        "unit": "g"
      },
      {
        "name": "Salladslök",
        "q": 50,
        "unit": "g"
      },
      {
        "name": "Räkor",
        "q": 350,
        "unit": "g"
      },
      {
        "name": "Böngroddar",
        "q": 250,
        "unit": "g"
      },
      {
        "name": "Rapsolja",
        "q": 60,
        "unit": "ml"
      },
      {
        "name": "Sallad",
        "q": 200,
        "unit": "g"
      },
      {
        "name": "Lime",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Fisksås",
        "q": 40,
        "unit": "ml"
      },
      {
        "name": "Socker",
        "q": 15,
        "unit": "ml"
      }
    ],
    "steps": [
      "Vispa rismjöl, kokosmjölk, gurkmeja, skivad salladslök och det mesta av vattnet. Vila 15 minuter. Rör ihop resten av vattnet med limejuice, fisksås och socker.",
      "Stek böngroddarna ordentligt i lite olja. Häll ett tunt lager smet i en het oljad panna och stek tills kanten är frasig.",
      "Lägg på groddar och kokta skalade räkor. Vik ihop när smeten stelnat och fyllningen är varm. Upprepa och servera med salladsblad och dippen."
    ],
    "allergens": [
      "Fisk",
      "Skaldjur"
    ],
    "photo": "recipes/dinner-100175.webp",
    "notes": "Matknyts vardagsversion. Kontrollera allergener på förpackningarna.",
    "cuisine": "Vietnam"
  },
  {
    "id": 100176,
    "title": "Bulgogi med sesam och ris",
    "minutes": 35,
    "group": "Nötkött",
    "servings": 4,
    "items": [
      {
        "name": "Lövbiff",
        "q": 550,
        "unit": "g"
      },
      {
        "name": "Päron",
        "q": 150,
        "unit": "g"
      },
      {
        "name": "Soja",
        "q": 60,
        "unit": "ml"
      },
      {
        "name": "Sesamolja",
        "q": 20,
        "unit": "ml"
      },
      {
        "name": "Vitlöksklyftor",
        "q": 3,
        "unit": "st"
      },
      {
        "name": "Salladslök",
        "q": 60,
        "unit": "g"
      },
      {
        "name": "Sesamfrön",
        "q": 15,
        "unit": "g"
      },
      {
        "name": "Ris",
        "q": 300,
        "unit": "g"
      },
      {
        "name": "Rapsolja",
        "q": 15,
        "unit": "ml"
      }
    ],
    "steps": [
      "Riv päronet och blanda med soja, sesamolja och pressad vitlök. Strimla köttet tunt och marinera kallt 15 minuter.",
      "Koka riset. Skiva salladslöken och rosta sesamfröna i torr panna.",
      "Lyft köttet ur marinaden och stek i het rapsolja i små omgångar tills brynt. Vänd ner löken och servera med ris och sesam."
    ],
    "allergens": [
      "Sesam",
      "Soja",
      "Vete"
    ],
    "photo": "recipes/dinner-100176.webp",
    "notes": "Matknyts vardagsversion. Kontrollera allergener på förpackningarna.",
    "cuisine": "Sydkorea"
  },
  {
    "id": 100177,
    "title": "Dakgangjeong – krispig koreansk kyckling",
    "minutes": 35,
    "group": "Kyckling",
    "servings": 4,
    "items": [
      {
        "name": "Kycklinglårfilé",
        "q": 600,
        "unit": "g"
      },
      {
        "name": "Majsstärkelse",
        "q": 70,
        "unit": "g"
      },
      {
        "name": "Rapsolja",
        "q": 60,
        "unit": "ml"
      },
      {
        "name": "Gochujang",
        "q": 40,
        "unit": "g"
      },
      {
        "name": "Soja",
        "q": 30,
        "unit": "ml"
      },
      {
        "name": "Honung",
        "q": 56,
        "unit": "g"
      },
      {
        "name": "Risvinäger",
        "q": 20,
        "unit": "ml"
      },
      {
        "name": "Vitlöksklyftor",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Sesamfrön",
        "q": 15,
        "unit": "g"
      },
      {
        "name": "Ris",
        "q": 300,
        "unit": "g"
      }
    ],
    "steps": [
      "Koka riset. Sjud gochujang, soja, honung, risvinäger och pressad vitlök till en blank sås i en liten kastrull.",
      "Skär kycklingen i små bitar och vänd i stärkelsen. Stek i olja i omgångar tills frasig och helt genomstekt.",
      "Vänd snabbt kycklingen i den varma såsen. Strö över rostade sesamfrön och servera med ris."
    ],
    "allergens": [
      "Soja",
      "Vete",
      "Sesam"
    ],
    "photo": "recipes/dinner-100177.webp",
    "notes": "Matknyts vardagsversion. Kontrollera allergener på förpackningarna.",
    "cuisine": "Sydkorea"
  },
  {
    "id": 100178,
    "title": "Japchae med biff och glasnudlar",
    "minutes": 35,
    "group": "Nötkött",
    "servings": 4,
    "items": [
      {
        "name": "Sötpotatisnudlar",
        "q": 300,
        "unit": "g"
      },
      {
        "name": "Lövbiff",
        "q": 350,
        "unit": "g"
      },
      {
        "name": "Spenat",
        "q": 150,
        "unit": "g"
      },
      {
        "name": "Champinjoner",
        "q": 200,
        "unit": "g"
      },
      {
        "name": "Paprika",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Morötter",
        "q": 150,
        "unit": "g"
      },
      {
        "name": "Soja",
        "q": 60,
        "unit": "ml"
      },
      {
        "name": "Sesamolja",
        "q": 30,
        "unit": "ml"
      },
      {
        "name": "Socker",
        "q": 20,
        "unit": "ml"
      },
      {
        "name": "Rapsolja",
        "q": 30,
        "unit": "ml"
      }
    ],
    "steps": [
      "Tillaga nudlarna enligt paketet och låt rinna av. Rör ihop soja, sesamolja och socker.",
      "Strimla biff, paprika och morot och skiva svampen. Stek köttet hastigt i halva rapsoljan och ta upp.",
      "Woka grönsaker och svamp i resten av oljan. Vänd ner spenaten sist och blanda med nudlar, kött och sås. Värm igenom."
    ],
    "allergens": [
      "Soja",
      "Vete",
      "Sesam"
    ],
    "photo": "recipes/dinner-100178.webp",
    "notes": "Matknyts vardagsversion. Kontrollera allergener på förpackningarna.",
    "cuisine": "Sydkorea"
  },
  {
    "id": 100179,
    "title": "Kimchi jjigae med fläsk och tofu",
    "minutes": 35,
    "group": "Fläskkött",
    "servings": 4,
    "items": [
      {
        "name": "Kimchi",
        "q": 400,
        "unit": "g"
      },
      {
        "name": "Fläskkarré",
        "q": 350,
        "unit": "g"
      },
      {
        "name": "Tofu",
        "q": 300,
        "unit": "g"
      },
      {
        "name": "Gochujang",
        "q": 20,
        "unit": "g"
      },
      {
        "name": "Vitlöksklyftor",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Vatten",
        "q": 700,
        "unit": "ml"
      },
      {
        "name": "Salladslök",
        "q": 60,
        "unit": "g"
      },
      {
        "name": "Ris",
        "q": 280,
        "unit": "g"
      },
      {
        "name": "Rapsolja",
        "q": 15,
        "unit": "ml"
      }
    ],
    "steps": [
      "Koka riset. Skiva köttet tunt och bryn i en gryta med olja. Fräs hackad vitlök och kimchi med köttet i 4 minuter.",
      "Rör ner gochujang och vatten. Sjud under lock 20 minuter tills köttet är genomlagat.",
      "Lägg skivad tofu ovanpå och sjud 5 minuter till. Strö på skivad salladslök och servera riset vid sidan."
    ],
    "allergens": [
      "Soja",
      "Fisk",
      "Skaldjur",
      "Vete"
    ],
    "photo": "recipes/dinner-100179.webp",
    "notes": "Matknyts vardagsversion. Kontrollera allergener på förpackningarna.",
    "cuisine": "Sydkorea"
  },
  {
    "id": 100180,
    "title": "Vegansk borsjtj med rödbetor och vitkål",
    "group": "Vegetariskt",
    "vegan": true,
    "servings": 4,
    "minutes": 35,
    "items": [
      {
        "name": "Gul lök",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Rapsolja",
        "q": 30,
        "unit": "ml"
      },
      {
        "name": "Rödbetor",
        "q": 400,
        "unit": "g"
      },
      {
        "name": "Vitkål",
        "q": 200,
        "unit": "g"
      },
      {
        "name": "Morötter",
        "q": 160,
        "unit": "g"
      },
      {
        "name": "Potatis",
        "q": 400,
        "unit": "g"
      },
      {
        "name": "Tomatpuré",
        "q": 30,
        "unit": "ml"
      },
      {
        "name": "Vatten",
        "q": 1200,
        "unit": "ml"
      },
      {
        "name": "Äppelcidervinäger",
        "q": 15,
        "unit": "ml"
      },
      {
        "name": "Persilja",
        "q": 15,
        "unit": "g"
      },
      {
        "name": "Salt",
        "q": 5,
        "unit": "ml"
      }
    ],
    "steps": [
      "Hacka löken. Skala och grovriv rödbetor och morötter. Strimla vitkålen och skär potatisen i små tärningar.",
      "Fräs löken mjuk i rapsoljan i en stor gryta. Rör ner rödbetor, morötter och tomatpuré och fräs i 3 minuter.",
      "Tillsätt vitkål, potatis, vatten och salt. Sjud under lock i 15–20 minuter tills potatisen är mjuk.",
      "Smaka av med äppelcidervinäger och strö över hackad persilja."
    ],
    "allergens": [],
    "photo": "recipes/dinner-100180.webp",
    "notes": "Strimla vitkålen tunt så att den mjuknar samtidigt som potatisen."
  },
  {
    "id": 100181,
    "title": "Kikärtssoppa med nötbringa",
    "group": "Kött",
    "servings": 4,
    "minutes": 210,
    "items": [
      {
        "name": "Kikärtor",
        "q": 720,
        "unit": "g"
      },
      {
        "name": "Nötbringa",
        "q": 500,
        "unit": "g"
      },
      {
        "name": "Vatten",
        "q": 1500,
        "unit": "ml"
      },
      {
        "name": "Gul lök",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Morötter",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Potatis",
        "q": 2,
        "unit": "st"
      },
      {
        "name": "Rapsolja",
        "q": 15,
        "unit": "ml"
      },
      {
        "name": "Paprikapulver",
        "q": 7.5,
        "unit": "ml"
      },
      {
        "name": "Lagerblad",
        "q": 1,
        "unit": "st"
      },
      {
        "name": "Svartpepparkorn",
        "q": 5,
        "unit": "st"
      },
      {
        "name": "Salt",
        "q": 2,
        "unit": "ml"
      },
      {
        "name": "Persilja",
        "q": 10,
        "unit": "g"
      }
    ],
    "steps": [
      "Häll av och skölj kikärtorna. För torkade kikärtor, blötlägg över natten i 8–12 timmar. Skölj och koka i nytt vatten i 45–90 minuter tills de är mjuka medan köttet sjuder.",
      "Täck nötbringan med kallt vatten. Koka upp och skumma av. Tillsätt lagerblad och pepparkorn. Sjud i 2½–3 timmar tills köttet är mört. Lyft upp köttet, skär i munsbitar och sila buljongen.",
      "Hacka löken och tärna morötter och potatis. Fräs löken mjuk i oljan i 5 minuter. Fräs morötterna i ytterligare 2 minuter. Rör ner milt paprikapulver och häll genast på buljongen.",
      "Sjud potatisen i buljongen i 10 minuter. Lägg i kikärtor och kött. Sjud i ytterligare 5–10 minuter tills potatisen är mjuk.",
      "Smaka av med salt och strö över hackad persilja. Mosa gärna en slev kikärtor i grytan för fylligare soppa."
    ],
    "allergens": [],
    "photo": "recipes/dinner-100181.webp",
    "notes": "Kikärtor anges i avrunnen vikt. Till fyra stora eller sex mindre portioner går det åt tre burkar à 400 g eller 300 g torkade kikärtor. Smör kan ersätta oljan om du tål mjölk."
  }
]
const sideDB = {
  "ingredients": {
    "Kokt ris": {
      "grams": 100,
      "aliases": [
        "ris",
        "kokt jasminris",
        "kokt basmatiris"
      ],
      "label": "ris",
      "step": "Värm det redan kokta riset med lite vatten under lock. Rör om tills riset är rykande varmt och servera direkt."
    },
    "Kokt potatis": {
      "grams": 175,
      "aliases": [
        "potatis",
        "kokta potatisar",
        "kokta potatis"
      ],
      "label": "varm potatis",
      "step": "Skär den kokta potatisen i bitar. Värm under lock med en skvätt vatten tills potatisen är genomvarm och servera."
    },
    "Kokt pasta": {
      "grams": 150,
      "aliases": [
        "pasta",
        "kokt spaghetti",
        "kokt fusilli"
      ],
      "label": "pasta",
      "allergens": [
        "Vete",
        "Ägg"
      ],
      "step": "Vänd ner den redan kokta pastan i såsen och värm under omrörning tills allt är genomvarmt."
    }
  },
  "recipes": {
    "2": {
      "side": "Ris",
      "dropFirst": true,
      "options": [
        {
          "use": "Kokt potatis",
          "title": "Kyckling med varm potatis och morötter",
          "step": "Dela den kokta potatisen och värm under lock med lite vatten tills den är genomvarm. Servera med kycklingen och morötterna."
        },
        {
          "use": "Kokt ris",
          "title": "Kyckling med uppvärmt ris",
          "step": "Värm riset med lite vatten under lock och rör om tills det är rykande varmt. Servera med kycklingen."
        }
      ]
    },
    "9": {
      "side": "Ris",
      "main": [],
      "options": [
        {
          "use": "Kokt ris",
          "title": "Stekt ris med grönsaker på risrester",
          "step": "Stek hackad lök och rivna morötter. Vänd ner det kokta riset och stek under omrörning tills det är rykande varmt."
        }
      ]
    },
    "100012": {
      "side": "Ris",
      "sideStep": 0,
      "baseTitle": "Biff stroganoff",
      "alternatives": [
        "Kokt ris",
        "Kokt potatis",
        "Kokt pasta",
        "Potatis",
        "Pasta",
        "Basmatiris",
        "Jasminris"
      ]
    },
    "100013": {
      "side": "Potatis",
      "sideStep": 2,
      "baseTitle": "Ugnsstekt rostbiff",
      "alternatives": [
        "Kokt potatis",
        "Kokt ris",
        "Ris",
        "Basmatiris",
        "Couscous"
      ]
    },
    "100019": {
      "side": "Potatis",
      "main": [
        "Sätt ugnen på 200 °C. Lägg laxen i en form, krydda och pressa över lite citron.",
        "Tillaga laxen i ugnen tills den är klar, cirka 15–20 minuter beroende på tjocklek. Gör tillbehöret under tiden."
      ],
      "options": [
        {
          "use": "Kokt ris",
          "title": "Lax med citronstekt ris",
          "minutes": 25,
          "step": "Stek det kokta riset i oljan under omrörning tills det är rykande varmt. Smaka av med citronsaft och servera med laxen."
        },
        {
          "use": "Kokt potatis",
          "title": "Lax med citronstekt potatis",
          "minutes": 25,
          "step": "Skiva den kokta potatisen. Stek i oljan tills skivorna är gyllene och genomvarma. Pressa över citron och servera med laxen."
        }
      ]
    },
    "100020": {
      "side": "Potatis",
      "sideStep": 0,
      "baseTitle": "Lax i krämig dillsås",
      "alternatives": [
        "Kokt potatis",
        "Kokt ris",
        "Ris",
        "Jasminris",
        "Basmatiris",
        "Couscous"
      ]
    },
    "100023": {
      "side": "Pasta",
      "sideStep": 0,
      "baseTitle": "Krämig kyckling och champinjoner",
      "alternatives": [
        "Kokt pasta",
        "Kokt ris",
        "Kokt potatis",
        "Potatis",
        "Ris",
        "Jasminris",
        "Basmatiris"
      ]
    },
    "100024": {
      "side": "Basmatiris",
      "sideStep": 0,
      "baseTitle": "Krämig kycklingcurry",
      "alternatives": [
        "Kokt ris",
        "Kokt potatis",
        "Ris",
        "Jasminris",
        "Couscous",
        "Potatis"
      ]
    },
    "100028": {
      "side": "Jasminris",
      "dropFirst": true,
      "options": [
        {
          "use": "Kokt ris",
          "title": "Thaiköttbullar med uppvärmt ris",
          "step": "Värm det kokta riset med en skvätt vatten under lock. Rör om tills allt är rykande varmt. Servera med curryn."
        }
      ]
    },
    "100030": {
      "side": "Spaghetti",
      "dropLast": true,
      "options": [
        {
          "use": "Kokt pasta",
          "title": "Köttbullar med pasta i tomatsås",
          "step": "Vänd ner den kokta pastan i tomatsåsen och värm tills hela rätten är rykande varm. Toppa med persilja."
        },
        {
          "use": "Kokt potatis",
          "title": "Köttbullar med potatis i tomatsås",
          "step": "Tärna den kokta potatisen och låt den bli genomvarm i tomatsåsen. Toppa med persilja."
        }
      ]
    },
    "100056": {
      "side": "Potatis",
      "baseTitle": "Fläskkarré i krämig äppel- och dijonsås",
      "sideStep": 0,
      "alternatives": [
        "Kokt potatis",
        "Kokt ris",
        "Ris",
        "Basmatiris"
      ]
    },
    "100057": {
      "side": "Potatis",
      "baseTitle": "Långkokt nötkött med ben, morötter och tomat",
      "sideStep": 4,
      "alternatives": [
        "Kokt potatis",
        "Kokt pasta",
        "Pasta",
        "Ris",
        "Kokt ris"
      ]
    },
    "100058": {
      "side": "Ris",
      "sideStep": 0,
      "baseTitle": "Korvstroganoff",
      "alternatives": [
        "Kokt ris",
        "Kokt potatis",
        "Potatis",
        "Jasminris",
        "Basmatiris"
      ]
    },
    "100060": {
      "side": "Potatis",
      "sideStep": 0,
      "baseTitle": "Ugnstorsk i citronsås",
      "alternatives": [
        "Kokt potatis",
        "Kokt ris",
        "Ris"
      ]
    },
    "100063": {
      "side": "Ris",
      "sideStep": 0,
      "baseTitle": "Fläskfilé i svampsås",
      "alternatives": [
        "Kokt ris",
        "Kokt potatis",
        "Potatis",
        "Jasminris",
        "Basmatiris"
      ]
    },
    "100064": {
      "side": "Basmatiris",
      "sideStep": 0,
      "baseTitle": "Palak halloumi",
      "alternatives": [
        "Kokt ris",
        "Kokt potatis",
        "Potatis",
        "Jasminris",
        "Ris"
      ]
    },
    "100067": {
      "side": "Ris",
      "sideStep": 0,
      "baseTitle": "Flygande Jakob",
      "alternatives": [
        "Kokt ris",
        "Kokt potatis",
        "Potatis",
        "Jasminris",
        "Basmatiris"
      ]
    },
    "100068": {
      "side": "Basmatiris",
      "sideStep": 0,
      "baseTitle": "Chana masala",
      "alternatives": [
        "Kokt ris",
        "Ris",
        "Jasminris"
      ]
    },
    "100081": {
      "side": "Ris",
      "sideStep": 0,
      "baseTitle": "Chili sin carne",
      "alternatives": [
        "Kokt ris",
        "Jasminris",
        "Basmatiris"
      ]
    },
    "100084": {
      "side": "Jasminris",
      "sideStep": 0,
      "baseTitle": "Grön thaicurry",
      "alternatives": [
        "Kokt ris",
        "Ris",
        "Basmatiris"
      ]
    },
    "100085": {
      "side": "Ris",
      "sideStep": 0,
      "baseTitle": "Bibimbap",
      "alternatives": [
        "Kokt ris",
        "Jasminris",
        "Basmatiris"
      ]
    },
    "100086": {
      "side": "Ris",
      "sideStep": 0,
      "baseTitle": "Japansk katsucurry",
      "alternatives": [
        "Kokt ris",
        "Jasminris",
        "Basmatiris"
      ]
    },
    "100087": {
      "side": "Ris",
      "sideStep": 0,
      "baseTitle": "Kung pao-tofu",
      "alternatives": [
        "Kokt ris",
        "Jasminris",
        "Basmatiris"
      ]
    },
    "100089": {
      "side": "Ris",
      "sideStep": 0,
      "baseTitle": "Västafrikanskt inspirerad jordnötsgryta",
      "alternatives": [
        "Kokt ris",
        "Jasminris",
        "Basmatiris"
      ]
    },
    "100095": {
      "side": "Basmatiris",
      "sideStep": 0,
      "baseTitle": "Rajma masala",
      "alternatives": [
        "Kokt ris",
        "Ris",
        "Jasminris"
      ]
    },
    "100099": {
      "side": "Ris",
      "sideStep": 0,
      "baseTitle": "Mapo tofu",
      "alternatives": [
        "Kokt ris",
        "Basmatiris",
        "Jasminris"
      ]
    },
    "100101": {
      "side": "Ris",
      "sideStep": 0,
      "baseTitle": "Filippinsk tofu adobo",
      "alternatives": [
        "Kokt ris",
        "Basmatiris",
        "Jasminris"
      ]
    },
    "100103": {
      "side": "Ris",
      "sideStep": 0,
      "baseTitle": "Kubanska svarta bönor",
      "alternatives": [
        "Kokt ris",
        "Basmatiris",
        "Jasminris"
      ]
    },
    "100105": {
      "side": "Ris",
      "sideStep": 0,
      "baseTitle": "Brasiliansk moqueca",
      "alternatives": [
        "Kokt ris",
        "Basmatiris",
        "Jasminris"
      ]
    }
  },
  "pantry": {
    "Ris": {
      "grams": 70,
      "label": "ris",
      "step": "Koka riset enligt anvisningen på förpackningen. Låt det vila under lock medan du gör klart resten."
    },
    "Basmatiris": {
      "grams": 70,
      "label": "basmatiris",
      "step": "Koka basmatiriset enligt anvisningen på förpackningen. Låt det vila under lock till servering."
    },
    "Jasminris": {
      "grams": 70,
      "label": "jasminris",
      "step": "Koka jasminriset enligt anvisningen på förpackningen och håll det varmt under lock."
    },
    "Potatis": {
      "grams": 200,
      "label": "kokt potatis",
      "step": "Skala potatisen, dela den i jämnstora bitar och koka i lättsaltat vatten tills den är mjuk, cirka 15–20 minuter. Häll av vattnet."
    },
    "Pasta": {
      "grams": 80,
      "label": "pasta",
      "allergens": [
        "Vete",
        "Ägg"
      ],
      "step": "Koka pastan i saltat vatten enligt tiden på förpackningen. Häll av vattnet när pastan är klar."
    },
    "Couscous": {
      "grams": 70,
      "label": "couscous",
      "allergens": [
        "Vete"
      ],
      "step": "Tillaga couscous enligt anvisningen på förpackningen. Fluffa upp kornen med en gaffel före servering."
    }
  }
}
