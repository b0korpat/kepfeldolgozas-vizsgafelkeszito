/* Felismerési feladatok az oktatói diák alapján. */
quiz.push(...[
  {
    "day": 0,
    "topics": [
      "0-2"
    ],
    "answer": "Moiré-effektus. A két, egymáshoz képest eltolódó koncentrikus kört tartalmazó periodikus minta helyenként felerősíti, máshol gyengíti egymást, emiatt látszólag új, durvább mintázat jelenik meg. Túl ritka mintavételkor is előfordulhat. Előzetes aluláteresztő szűréssel és sűrűbb mintavétellel csökkenthető.",
    "ref": "04 · 045. dia · kivágott részlet",
    "id": 120,
    "img": "img/q120.jpg",
    "supplement": true
  },
  {
    "day": 0,
    "topics": [
      "0-5"
    ],
    "answer": "Gamma-korrekció a monitor nemlineáris válaszának kompenzálására. Fent a lineáris szürkeátmenet a monitoron túl sötét; lent a bemenetet előzetesen világosítják, így a kijelzett átmenet a megfelelőhöz közelít. Normalizált bemenetnél az r^(1/gamma_monitor) előkorrekció ellensúlyozza a monitor r^gamma_monitor válaszát. Pontoperáció; túl erős korrekció zajt, tónusvesztést okozhat.",
    "ref": "05 · 038. dia · kivágott részlet",
    "id": 121,
    "img": "img/q121.jpg",
    "supplement": true
  },
  {
    "day": 0,
    "topics": [
      "0-7"
    ],
    "answer": "Normál és akkumulált hisztogram: a felső grafikon megadja, hány pixel tartozik egy szürkeszinthez, az alsó az adott szintig összegzett gyakoriságot. A kumulatív görbe nem csökkenhet; a normalizált görbe 1-ig emelkedik. Küszöb meghatározására és hisztogram-kiegyenlítésre használható. A kép térbeli szerkezetét egyik sem tárolja.",
    "ref": "06 · 010. dia · kivágott részlet",
    "id": 122,
    "img": "img/q122.jpg",
    "supplement": true
  },
  {
    "day": 1,
    "topics": [
      "1-1"
    ],
    "answer": "Átlagolós szűrés 3×3-as maszkkal. A szomszédság kilenc intenzitásának átlagát számítjuk; a maszk minden eleme 1/9. A 90-es magányos pixel 10-es értékekké terül szét, a sötét hiba enyhül. Az élek is elmosódnak, így a medián jobb lehet impulzuszajra.",
    "ref": "08 · 016. dia · kivágott részlet",
    "id": 123,
    "img": "img/q123.jpg",
    "supplement": true
  },
  {
    "day": 1,
    "topics": [
      "1-5"
    ],
    "answer": "Gradienskomponensek: balra eredeti kézírás (73), középen x szerinti első derivált, jobbra y szerinti első derivált. Az x irányú változás függőlegeshez közeli, az y irányú vízszinteshez közeli éleket emel ki. Előjeles eredmény: a világos és sötét válasz a változás irányát jelzi; egyenletes területen a derivált közel nulla. Magnitúdóból él erőssége, komponensekből iránya.",
    "ref": "09 · 033. dia · kivágott részlet",
    "id": 124,
    "img": "img/q124.jpg",
    "supplement": true
  },
  {
    "day": 1,
    "topics": [
      "1-6"
    ],
    "answer": "LoG diszkrét közelítése 5×5-ös maszkkal. Középen 16, körülötte negatív súlyok, az összeg nulla. A Gauss-simítás és a második derivált egy maszkba kerül. Az előjeles válaszban a nullaátmenetek éljelöltek. A választott maszk és szigma befolyásolja a zajérzékenységet.",
    "ref": "10 · 025. dia · kivágott részlet",
    "id": 125,
    "img": "img/q125.jpg",
    "supplement": true
  },
  {
    "day": 1,
    "topics": [
      "1-6"
    ],
    "answer": "LoG-konvolúció egy lépésben: ∇²(G*f)=(∇²G)*f. Bal oldalon először Gauss-simítás, majd Laplace; jobb oldalon a Gauss Laplace-transzformáltjával egyetlen konvolúció. A két eredmény a megfelelő feltételek mellett azonos. A 2 az 1-ben tárgyak erre emlékeztetnek. Marr–Hildreth éldetektálásnál utána nullaátmeneteket keresünk.",
    "ref": "10 · 030. dia · kivágott részlet",
    "id": 126,
    "img": "img/q126.jpg",
    "supplement": true
  },
  {
    "day": 3,
    "topics": [
      "3-0"
    ],
    "answer": "Szegmentálás jóságának mérése: a valódi alak és a becsült alak átfedését mutatja. Kék = helyes előtér (TP), sárga = helyes háttér (TN), bíbor = tévesen előtér (FP), zöld = kihagyott objektumpixel (FN). Ezekből pl. érzékenység, pontosság és Dice számítható. A puszta pontosság nagy háttér esetén félrevezető lehet.",
    "ref": "11 · 022. dia · kivágott részlet",
    "id": 127,
    "img": "img/q127.jpg",
    "supplement": true
  },
  {
    "day": 3,
    "topics": [
      "3-1"
    ],
    "answer": "Dinamikus (lokális) küszöbölés: T(x,y) az adott pixel k×k környezetének átlaga mínusz C. A küszöb pixelenként változik. Egyenetlen megvilágítású szövegnél ezért a sötét oldal és a világos oldal egyaránt megfelelő küszöböt kaphat. Az ablakméret és C rossz választása eltüntethet részleteket vagy zajt hagyhat.",
    "ref": "11 · 050. dia · kivágott részlet",
    "id": 128,
    "img": "img/q128.jpg",
    "supplement": true
  },
  {
    "day": 3,
    "topics": [
      "3-4"
    ],
    "answer": "2D mintaillesztés keresztkorrelációval: balra a kis tigrisminta, fent jobbra a keresendő kép, lent a hasonlósági eredmény. A mintát végigcsúsztatjuk a képen, és minden eltoláshoz egyezési értéket számolunk. A világos csúcs a valószínű találat. Méret- és elforgatásváltozásra érzékeny; normalizálás segíthet intenzitásváltozás ellen.",
    "ref": "12 · 078. dia · kivágott részlet",
    "id": 129,
    "img": "img/q129.jpg",
    "supplement": true
  },
  {
    "day": 3,
    "topics": [
      "3-9"
    ],
    "answer": "Entrópia: a forrás szimbólumai a_j, előfordulási valószínűségük P(a_j). H(S)=-Σ p_j log₂(p_j), az átlagos információtartalom bit/szimbólumban. Egyenlő gyakoriságú szimbólumoknál nagyobb, nagyon kiszámítható forrásnál kisebb. Shannon tétele szerint az átlagos bináris kódhossz nem lehet kisebb az entrópiánál az adott forrásmodellben.",
    "ref": "17 · 020. dia · kivágott részlet",
    "id": 130,
    "img": "img/q130.jpg",
    "supplement": true
  },
  {
    "day": 3,
    "topics": [
      "3-8"
    ],
    "answer": "Invariáns momentumok geometriai transzformációknál. Az eredeti, eltolt, átméretezett, tükrözött és elforgatott képhez tartozó hét alakjellemző számértékei láthatók. Központosítással és normalizálással eltolással, skálával és forgatással szemben invariáns leírók nyerhetők; a hetedik Hu-momentum tükrözéskor előjelet válthat. Diszkrét képen csak közel egyenlő értékeket várunk.",
    "ref": "16 · 100. dia · kivágott részlet",
    "id": 131,
    "img": "img/q131.jpg",
    "supplement": true
  },
  {
    "day": 3,
    "topics": [
      "3-6"
    ],
    "answer": "Területszámítás 8-as lánckódból: a kontúr lépései alatti előjeles trapézterületeket összegezzük. A vízszintes vagy átlós lépés x irányú vetülete egységnyi, a jobbra haladó és balra haladó lépések ellentétes előjelűek, a függőlegesek hozzájárulása 0. Az abszolút összeg a zárt sokszög területe az adott koordináta- és kontúrkonvencióban.",
    "ref": "16 · 029. dia · kivágott részlet",
    "id": 132,
    "img": "img/q132.jpg",
    "supplement": true
  },
  {
    "day": 3,
    "topics": [
      "3-10"
    ],
    "answer": "Gray-kóddal ábrázolt bitsíkok. Balra 8 bites eredeti kép, jobbra a bináris és Gray-kódolás bitpozíciónkénti képei. Gray-kódnál szomszédos intenzitások között csak egy bit változik; ezért kisebb lehet a hamis kontúrok száma az egyes bitsíkokban. Ez önmagában nem tömörítés; azonos bitszám szükséges.",
    "ref": "17 · 072. dia · kivágott részlet",
    "id": 133,
    "img": "img/q133.jpg",
    "supplement": true
  },
  {
    "day": 2,
    "topics": [
      "2-6"
    ],
    "answer": "Konvolúciós tétel: a képtérbeli konvolúció Fourier-transzformáltja a két Fourier-transzformált pontonkénti szorzata. A szorzat inverz Fourier-transzformáltja a konvolúció. Nagy maszkoknál FFT-vel hatékony lehet; a lineáris konvolúcióhoz a méretezés és peremkezelés fontos.",
    "ref": "15 · 015. dia · kivágott részlet",
    "id": 134,
    "img": "img/q134.jpg",
    "supplement": true
  },
  {
    "day": 2,
    "topics": [
      "2-7"
    ],
    "answer": "w-vel sávhatárolt függvény: a Fourier-transzformált értéke nulla a [-w,w] intervallumon kívül. Balra folytonos jel, jobbra határolt tartományú spektrum. Ideális feltételek mellett a megfelelően sűrű mintákból visszaállítható, ha Δx≤1/(2w), vagyis a mintavételi frekvencia legalább 2w. Ritkábban aliasing keletkezhet.",
    "ref": "15 · 058. dia · kivágott részlet",
    "id": 135,
    "img": "img/q135.jpg",
    "supplement": true
  },
  {
    "day": 3,
    "topics": [
      "3-9"
    ],
    "answer": "Shannon-féle kódolási tétel: H(S)≤m(S). Az entrópia az átlagos információtartalom, m a változó hosszúságú bináris kód átlagos kódhossza. Ez az adott forrásmodell veszteségmentes kódolásának alsó korlátja. A gyakori szimbólumok rövidebb kódot kaphatnak (pl. Huffman).",
    "ref": "17 · 028. dia · kivágott részlet",
    "id": 136,
    "img": "img/q136.jpg",
    "supplement": true
  },
  {
    "day": 3,
    "topics": [
      "3-10"
    ],
    "answer": "1D futamhossz-kódolás (RLE): bináris kép sorai, a kód az egymás után következő 0- és 1-futamok hosszát adja felváltva, a sor elején a nullák hosszával kezdve. Ha 1-gyel kezdődik a sor, az első futamhossz 0. EOL a sor végét jelzi. Veszteségmentes, hosszú azonos futamoknál hatékony, sűrűn váltakozó értékeknél nem.",
    "ref": "17 · 078. dia · kivágott részlet",
    "id": 137,
    "img": "img/q137.jpg",
    "supplement": true
  }
]);
