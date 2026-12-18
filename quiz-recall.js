/* Ellenőrzött kiegészítések a korábbi vizsgajegyzetek alapján. */
quiz.push(...[
  {
    "day": 0,
    "topics": [
      "0-1"
    ],
    "answer": "PET – Positron Emission Tomography (pozitronemissziós tomográfia). Nukleáris medicinában használják: radioaktív nyomjelző anyag eloszlását mérjük. A pozitron és elektron megsemmisülésekor két, közel ellentétes irányú gammafoton keletkezik; a detektorok jelzik ezeket. Funkcionális/anyagcsere-információt ad, nem elsősorban anatómiai képet. Ionizáló sugárzást alkalmaz; a berendezés alakjából önmagában nem biztos a felismerés.",
    "ref": "03 · 050. dia · kivágott részlet",
    "id": 91,
    "img": "img/q91.jpg",
    "supplement": true
  },
  {
    "day": 0,
    "topics": [
      "0-1"
    ],
    "answer": "CT–PET–PET/CT. Balra CT: röntgensugárzás elnyeléséből anatómiai kép. Középen PET: nyomjelző gammafotonjaiból funkcionális kép, az aktivitás eloszlása látszik. Jobbra a kettő térben összeillesztve: az aktivitás helyét az anatómián is azonosíthatjuk. A képek külleme támpont, nem minden esetben döntő.",
    "ref": "03 · 052. dia · kivágott részlet",
    "id": 92,
    "img": "img/q92.jpg",
    "supplement": true
  },
  {
    "day": 0,
    "topics": [
      "0-3"
    ],
    "answer": "Halftone (féltónusos kép): csak fekete és fehér jelekből áll, a pontsűrűség és a fekete–fehér arány azonban szürkeárnyalatot kelt. Közelről pontok, távolról folyamatos tónus látszik. Nyomtatásban hasznos, a kis helyi részletek elveszhetnek. Nem azonos az egyszerű globális küszöböléssel.",
    "ref": "04 · 065. dia · kivágott részlet",
    "id": 93,
    "img": "img/q93.jpg",
    "supplement": true
  },
  {
    "day": 0,
    "topics": [
      "0-3"
    ],
    "answer": "Uniform és nem uniform színkvantálás. Balra az eredeti true-color kép, mellette két 8 színű változat. Uniform: egyforma méretű régiókra osztjuk az RGB színteret. Nem uniform: a képben gyakori színekhez igazítjuk a palettát. Ugyanannyi tárolható szín mellett a képfüggő paletta sokszor jobb, de előre elemezni kell a képet.",
    "ref": "04 · 081. dia · kivágott részlet",
    "id": 94,
    "img": "img/q94.jpg",
    "supplement": true
  },
  {
    "day": 0,
    "topics": [
      "0-5"
    ],
    "answer": "LUT (look-up table, keresőtábla): minden bemeneti pixelértékhez előre hozzárendelünk egy új értéket. Itt 0→255, 1→254 stb., tehát invertálás történik. 8 bites képnél 256 bejegyzés. Gyors pontoperációt tesz lehetővé, nem a szomszédos pixelekből számol.",
    "ref": "05 · 027. dia · kivágott részlet",
    "id": 95,
    "img": "img/q95.jpg",
    "supplement": true
  },
  {
    "day": 0,
    "topics": [
      "0-5"
    ],
    "answer": "Álszínezés (pseudo coloring). A szürkeárnyalatos intenzitáshoz mesterséges RGB-színt rendelünk, hogy jól elkülönüljön a különböző értéktartomány. Például hőtérkép vagy orvosi kép. A szín nem a tárgy eredeti színe, és nem ad új mért információt.",
    "ref": "05 · 032. dia · kivágott részlet",
    "id": 96,
    "img": "img/q96.jpg",
    "supplement": true
  },
  {
    "day": 0,
    "topics": [
      "0-6"
    ],
    "answer": "Intervallumos küszöbölés: a két határérték közötti intenzitásokból lesznek az objektumpixelek, az ezeken kívüliekből háttér. A képek különböző T küszöbök és adott intenzitási sáv alapján különböző részleteket választanak ki. Hasznos, ha a tárgy nem egyszerűen a legvilágosabb vagy legsötétebb rész. Zaj és átfedő intenzitások ronthatják.",
    "ref": "05 · 052. dia · kivágott részlet",
    "id": 97,
    "img": "img/q97.jpg",
    "supplement": true
  },
  {
    "day": 0,
    "topics": [
      "0-7"
    ],
    "answer": "Lokális hisztogram: a kijelölt kis képrészek intenzitáseloszlása eltérő. A vízszintes tengely a szürkeszint, a függőleges a gyakoriság. Az egész kép hisztogramjából nem látszik, melyik részen milyen az eloszlás; a lokális leírás ezt részben megoldja. Helyi kontrasztjavításhoz és szegmentáláshoz használható.",
    "ref": "06 · 049. dia · kivágott részlet",
    "id": 98,
    "img": "img/q98.jpg",
    "supplement": true
  },
  {
    "day": 0,
    "topics": [
      "0-5"
    ],
    "answer": "Logaritmikus és gamma-transzformáció összehasonlítása. A bal szélső a változatlan (lineáris) leképezés; a logaritmikus a kis intenzitások közti különbségeket felerősíti, nagyokat összenyomja. Gamma<1 világosít, gamma>1 sötétít normalizált intenzitásoknál. Mind pontoperáció, ezért ugyanazt a bemeneti értéket ugyanúgy alakítják át.",
    "ref": "05 · 041. dia · kivágott részlet",
    "id": 99,
    "img": "img/q99.jpg",
    "supplement": true
  },
  {
    "day": 0,
    "topics": [
      "0-8"
    ],
    "answer": "Globális és lokális hisztogram-kiegyenlítés összevetése. Balra eredeti, középen teljes képre számított kiegyenlítés, jobbra mozgó ablak hisztogramjából helyileg meghatározott transzformáció. Helyi módszer láthatóvá tehet apró, eltérően megvilágított struktúrákat, de a zajt is erősítheti. Az ablakméret fontos.",
    "ref": "06 · 058. dia · kivágott részlet",
    "id": 100,
    "img": "img/q100.jpg",
    "supplement": true
  },
  {
    "day": 0,
    "topics": [
      "0-6"
    ],
    "answer": "Kitakaró küszöbölés: egy megadott intenzitástartományba tartozó pixeleket konstansra állítunk, a többi értéket megtartjuk. Ellentétben a binarizáló küszöböléssel nem szükségszerűen lesz bináris a kimenet. Bizonyos intenzitású részletek elrejtésére használható; valódi információt is eltüntethet.",
    "ref": "05 · 054. dia · kivágott részlet",
    "id": 101,
    "img": "img/q101.jpg",
    "supplement": true
  },
  {
    "day": 1,
    "topics": [
      "1-8"
    ],
    "answer": "Canny különböző Gauss-simítási skálákon. Kis szigma mellett több finom részlet és zaj is élként marad; nagy szigma mellett a fő kontúrok dominálnak. A szigma a simítás mértéke. A Canny éldetektor nemmaximum-elnyomással vékonyít, kétküszöbös hiszterézissel összefüggő éleket tart meg. A nagy simítás hasznos éleket is eltüntethet.",
    "ref": "10 · 082. dia · kivágott részlet",
    "id": 102,
    "img": "img/q102.jpg",
    "supplement": true
  },
  {
    "day": 1,
    "topics": [
      "1-5"
    ],
    "answer": "Gradiens iránya és magnitúdója. A vízszintes és függőleges parciális deriváltból áll a vektor, a hossza a változás erősségét, az iránya a legmeredekebb intenzitás-növekedés irányát jelzi. Az él iránya erre merőleges. A szög megértése fontosabb az arctan képlet bemagolásánál.",
    "ref": "09 · 036. dia · kivágott részlet",
    "id": 103,
    "img": "img/q103.jpg",
    "supplement": true
  },
  {
    "day": 2,
    "topics": [
      "2-0"
    ],
    "answer": "Lineáris transzformáció és inverze. Az eredeti jel f(x), a w(x,X) a transzformáció bázisfüggvénye, F(X) a megfelelő együttható, az inverz bázissal w′(x,X) visszaállítjuk a jelet. Fourier esetében hullámbázisok szerepelnek. Olyan, mint egy recept: a bázis a hozzávaló, az együttható a mennyiség. A konkrét képlet normalizálása konvenciótól függhet.",
    "ref": "13 · 017. dia · kivágott részlet",
    "id": 104,
    "img": "img/q104.jpg",
    "supplement": true
  },
  {
    "day": 2,
    "topics": [
      "2-2"
    ],
    "answer": "A Fourier magnitúdóspektrum tulajdonságai. Felül képtérbeli alakzatok, alul a spektrumuk. Elforgatás a spektrumot is elforgatja; eltolás csak a fázist változtatja (a magnitúdót nem); nyújtásnál a frekvenciatérben reciprok skálázás; linearitásnál a transzformáltak összeadódnak. Az élekhez merőleges frekvenciaminták tartoznak.",
    "ref": "13 · 075. dia · kivágott részlet",
    "id": 105,
    "img": "img/q105.jpg",
    "supplement": true
  },
  {
    "day": 3,
    "topics": [
      "3-10"
    ],
    "answer": "4-fa (quadtree) kódolás bináris képre. Az egész képet négy részre osztjuk; a homogén fekete vagy fehér blokkok levelek, a vegyeseket tovább bontjuk. Egyszerű, nagy egyszínű területeknél tömör lehet, zajos vagy aprólékos képnél sok csomópont kell. A képet a fa alapján veszteség nélkül visszaállíthatjuk.",
    "ref": "17 · 076. dia · kivágott részlet",
    "id": 106,
    "img": "img/q106.jpg",
    "supplement": true
  },
  {
    "day": 3,
    "topics": [
      "3-11"
    ],
    "answer": "Walsh–Hadamard transzformáció bázisképei: csak +1 és −1 értékű, különböző mintázatú bázisok. A bemeneti blokk ezek súlyozott összegével reprezentálható. Gyors, egyszerű műveletekkel számítható, de a természetes képek tömörítésénél a DCT gyakran jobban koncentrálja az energiát. A transzformáció önmagában nem veszteséges.",
    "ref": "18 · 011. dia · kivágott részlet",
    "id": 107,
    "img": "img/q107.jpg",
    "supplement": true
  }
]);
