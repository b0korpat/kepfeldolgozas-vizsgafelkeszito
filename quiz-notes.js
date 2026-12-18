/* További felismerési feladatok az oktatói diák alapján. */
quiz.push(...[
  {
    "day": 1,
    "topics": [
      "1-0"
    ],
    "answer": "1D konvolúció mátrix-vektor szorzásként. Az egyik jelsorozat időben eltolt, megfordított példányai alkotják a diagonálisan állandó Toeplitz-mátrixot. Minden sor skalárszorzata ad egy kimeneti elemet. A teljes lineáris konvolúció mérete M+N−1; képszűrésnél peremkezeléssel és vágással az eredeti méret is megtartható.",
    "ref": "07 · 013. dia · kivágott részlet",
    "id": 108,
    "img": "img/q108.jpg",
    "supplement": true
  },
  {
    "day": 1,
    "topics": [
      "1-6"
    ],
    "answer": "Marr–Hildreth éldetektor. Különböző szigmájú LoG-maszkokkal konvolváljuk az eredetit; az előjeles válaszban azokat a pontokat keressük, ahol pozitív és negatív érték is van a környezetben (nullaátmenet). A jobb szélső alsó kép közös nullaátmeneteket mutat. Nagyobb szigma simább, kevesebb finom éllel; szűrés nélkül a második derivált zajérzékeny.",
    "ref": "10 · 034. dia · kivágott részlet",
    "id": 109,
    "img": "img/q109.jpg",
    "supplement": true
  },
  {
    "day": 2,
    "topics": [
      "2-1"
    ],
    "answer": "Egydimenziós DFT mátrixos alakja: a bemeneti f vektor minden eleme egy mintavételi érték, a mátrix elemei komplex egységgyökök hatványai; a kimenet F a frekvencia-együtthatók vektora. Minden sor egy bázisfüggvénnyel képzett skalárszorzás. A transzformáció invertálható, gyors kiszámítására FFT használható. A frekvenciaindexek periodikusak, ezért középre rendezve láthatók jól a negatív és pozitív frekvenciák.",
    "ref": "13 · 026. dia · kivágott részlet",
    "id": 110,
    "img": "img/q110.jpg",
    "supplement": true
  },
  {
    "day": 2,
    "topics": [
      "2-4"
    ],
    "answer": "Butterworth-felüláteresztő. A 3D felület középen mély, kívül magas: kis frekvenciákat elnyom, nagyokat átenged. A D0 a határfrekvencia, n a szűrő rendje; nagyobb n meredekebb átmenetet eredményez. Élek, finom részletek kiemelése; a zajt is erősítheti. Éles átmenetnél csengés jelentkezhet.",
    "ref": "14 · 027. dia · kivágott részlet",
    "id": 111,
    "img": "img/q111.jpg",
    "supplement": true
  },
  {
    "day": 3,
    "topics": [
      "3-1"
    ],
    "answer": "Dinamikus (lokális) küszöbölés. Balra egyenetlenül megvilágított szöveg, középen globális küszöbölés miatt részletek vesznek el, jobbra mozgó ablak átlagából számított helyi küszöb: T(x,y)=ablakátlag−C. k az ablakméret, C egy konstans. Jobb egyenetlen világításnál, de ablakméretre és zajra érzékeny.",
    "ref": "11 · 051. dia · kivágott részlet",
    "id": 112,
    "img": "img/q112.jpg",
    "supplement": true
  },
  {
    "day": 3,
    "topics": [
      "3-1"
    ],
    "answer": "Otsu küszöbkeresése. A lehetséges küszöbökhöz bináris képeket, osztályhisztogramokat és statisztikákat számítunk. A két osztály súlyozott belső varianciája ott a legkisebb, ahol a kiválasztott küszöb a legjobban elkülöníti az előteret és hátteret (ekvivalens: osztályok közötti variancia maximuma). Automatikus, de átfedő intenzitásoknál hibázhat.",
    "ref": "11 · 063. dia · kivágott részlet",
    "id": 113,
    "img": "img/q113.jpg",
    "supplement": true
  },
  {
    "day": 3,
    "topics": [
      "3-6"
    ],
    "answer": "Csillagszerű objektum. Van legalább egy belső pont, amelyből az alakzat minden pontja belátható; az onnan induló sugarak a határt egyszer metszik. Az összes ilyen pont halmaza a mag. Minden konvex alakzat csillagszerű, fordítva nem feltétlenül. Alakleírásban használható.",
    "ref": "16 · 039. dia · kivágott részlet",
    "id": 114,
    "img": "img/q114.jpg",
    "supplement": true
  },
  {
    "day": 3,
    "topics": [
      "3-6"
    ],
    "answer": "Konkavitási fa. A gyökér az eredeti alakzat. Az első szinten a konvex burok és az eredeti alakzat különbségének összefüggő alakzatai vannak; ezekre rekurzívan ismételjük az eljárást. A levelek konvexek. A fa bemélyedések hierarchiájával jellemzi az alakot. Összehasonlításhoz használható; finom bemélyedésekre érzékeny.",
    "ref": "16 · 063. dia · kivágott részlet",
    "id": 115,
    "img": "img/q115.jpg",
    "supplement": true
  },
  {
    "day": 3,
    "topics": [
      "3-7"
    ],
    "answer": "Törésköltség. A bináris kép egymás melletti oszlopait vizsgáljuk: egy oszlop határán megszámoljuk, hány sorban van mindkét szomszédos pixel az objektumhoz rendelve (1). Kis költségű határ mentén kevesebb kapcsolatot vágunk át — összetapadt betűk szétválasztásánál hasznos. A minimális költség nem mindig az igazi karakterhatár.",
    "ref": "16 · 071. dia · kivágott részlet",
    "id": 116,
    "img": "img/q116.jpg",
    "supplement": true
  },
  {
    "day": 3,
    "topics": [
      "3-8"
    ],
    "answer": "Invariáns momentumok, Hu-alakjellemzők. Az ábrán az objektum több geometriai változata és hasonló jellemzőszámai láthatók. Központi és normalizált momentumok segítségével eltolás-, skála- és forgatásinvariáns leírók képezhetők. A hetedik Hu-momentum tükrözésnél előjelet válthat. Diszkrét képen közelítő egyezés; alak-összehasonlításra jó.",
    "ref": "16 · 101. dia · kivágott részlet",
    "id": 117,
    "img": "img/q117.jpg",
    "supplement": true
  },
  {
    "day": 3,
    "topics": [
      "3-11"
    ],
    "answer": "Transzformációs kódolás utáni együttható-csökkentés. Balra zónás maszk: fix helyzetű együtthatók maradnak meg (jellemzően kis frekvenciák). Középen küszöbös maszk: az amplitúdó alapján tartjuk meg a nagy együtthatókat. Jobbra bit-allokálás: a fontosabb együtthatók több bitet kapnak. Cél a kisebb méret, ár a rekonstrukciós hiba.",
    "ref": "18 · 025. dia · kivágott részlet",
    "id": 118,
    "img": "img/q118.jpg",
    "supplement": true
  },
  {
    "day": 3,
    "topics": [
      "3-11"
    ],
    "answer": "8×8-as DCT bázisképek: 64 különböző, vízszintes és függőleges koszinuszminta. A bal felső az állandó (DC); a jobb és alsó irányban nőnek a térbeli frekvenciák. Egy 8×8 blokk e minták súlyozott összegével áll elő. JPEG-ben a DCT koncentrálja az energiát; a veszteség a kvantálásból keletkezik.",
    "ref": "18 · 015. dia · kivágott részlet",
    "id": 119,
    "img": "img/q119.jpg",
    "supplement": true
  }
]);
