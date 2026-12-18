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
        "name": "Pasta",
        "q": 360,
        "unit": "g"
      },
      {
        "name": "Tomatsås",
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
      "Koka pastan.",
      "Blanda med varm tomatsås och basilika."
    ],
    "allergens": [
      "Vete"
    ],
    "notes": "",
    "photo": "recipes/tomato_pasta.png"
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
    "photo": "recipes/vegetable_soup.png"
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
    "photo": "ingredients/burger.svg"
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
    "photo": "recipes/fried_rice.png"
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
    "photo": "recipes/dinner-100003.webp"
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
        "name": "Grönsaksbuljong",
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
    "photo": "recipes/dinner-100006.webp"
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
        "name": "Grönsaksbuljong",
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
      "Tillsätt avrunna bönor och buljong eller vatten. Sjud 15–20 minuter.",
      "Mosa en tredjedel av bönorna mot grytans kant. Rör ner vinäger och hackad koriander. Smaka av och servera med bröd eller georgiskt majsbröd, mchadi."
    ],
    "servings": 4,
    "id": 100010,
    "photo": "recipes/dinner-100010.webp"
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
    "title": "Biff stroganoff",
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
      }
    ],
    "notes": "Även olja, salt och svartpeppar. Servera gärna med ris eller potatismos.",
    "steps": [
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
        "Skär det ugnsstekta nötköttet tunt tvärs över fibrerna.",
        "Stek skivad lök i en panna. Rör ner tomatpuré, senap, buljong och crème fraîche. Sjud 3–5 minuter.",
        "Lägg ner strimlorna och värm försiktigt tills allt är genomvarmt."
      ]
    }
  },
  {
    "title": "Ugnsstekt rostbiff",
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
      }
    ],
    "notes": "En hel bit på 800 g–1 kg. Även salt och svartpeppar.",
    "steps": [
      "Krydda köttet. Bryn runt om i olja om du vill ha en stekyta.",
      "Stek i 125 °C med termometern i den tjockaste delen. Originalreceptet anger 60 °C för rosa kärna eller 70 °C för genomstekt. En bit på 1 kg tar cirka 1½–2 timmar beroende på form och stekgrad.",
      "Låt vila 10–15 minuter. Skär i tunna skivor tvärs över fibrerna."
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
    "photo": "recipes/dinner-100015.webp"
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
    "photo": "recipes/dinner-100016.webp"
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
    "photo": "recipes/dinner-100017.webp"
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
    "title": "Lax i krämig dillsås",
    "minutes": 25,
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
      }
    ],
    "notes": "Även dill, salt och svartpeppar. Servera gärna med kokt potatis.",
    "steps": [
      "Lägg laxen i en ugnsform. Blanda matlagningsgrädde eller vispgrädde med senap, hackad dill, salt och peppar. Häll över laxen.",
      "Tillaga i 200 °C i 15–20 minuter beroende på filéernas tjocklek. Rör ner citronsaften i såsen före servering."
    ],
    "servings": 4,
    "id": 100020,
    "photo": "recipes/dinner-100020.webp"
  },
  {
    "title": "Hel kyckling med citron och vitlök",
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
        "q": 30,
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
      }
    ],
    "notes": "En hel kyckling på 1,4–1,6 kg. Även salt och svartpeppar.",
    "steps": [
      "Torka kycklingen och gnid in den med olja, pressad vitlök, paprika, salt och peppar. Lägg citronen inuti.",
      "Stek med bröstet uppåt i 200 °C i cirka 65–85 minuter. Kontrollera att temperaturen är 82 °C i lårets tjockaste del, nära benet utan att termometern vidrör det.",
      "Låt vila i 10 minuter innan du skär upp kycklingen."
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
    "title": "Krämig kyckling med champinjoner",
    "minutes": 30,
    "group": "Kyckling",
    "icons": [
      "mushroom",
      "chicken",
      "cream"
    ],
    "allergens": [
      "Mjölk"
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
      }
    ],
    "notes": "Även olja, salt och svartpeppar. Servera med pasta, ris eller potatismos.",
    "steps": [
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
        "Stek skivade champinjoner tills vätskan kokat bort. Tillsätt hackad lök och vitlök och fräs mjukt. Häll på grädde och buljong.",
        "Sjud såsen tills den tjocknar. Vänd ner bitar av tillagad kyckling och värm tills allt är genomvarmt."
      ]
    }
  },
  {
    "title": "Krämig kycklingcurry",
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
      }
    ],
    "notes": "Även salt och svartpeppar. Citron är valfritt. Servera gärna med basmatiris.",
    "steps": [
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
  }
]
