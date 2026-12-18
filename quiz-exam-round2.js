/* Felismerési feladatok az oktatói ábrák alapján. */
quiz.push(...[
  {
    "day": 1,
    "topics": [
      "1-8"
    ],
    "answer": "Canny – a négy kép sorrendben: bal felső az eredeti Einstein-fotó, jobb felső az élmagnitúdó (a simított képen vett gradiens hossza). Bal alsó a nemmaximum-elnyomás: a gradiens irányában a két szomszédhoz hasonlítjuk az élerősséget, csak lokális maximum marad (vékony él). Jobb alsó hiszterézis: a felső küszöb fölött biztos él, az alsó alatt nem él; a köztes tartományban csak erős élhez kapcsolódó gyenge pontok maradnak. Cél: kevés zaj, vékony és összefüggő élek.",
    "ref": "10 · 056. dia · kivágott részlet",
    "id": 138,
    "img": "img/q138.jpg",
    "supplement": true
  },
  {
    "day": 0,
    "topics": [
      "0-3"
    ],
    "answer": "Kvantálási hiba csökkentése ditheringgel: balra true-color macska, középen 16 színnel kvantált kép, jobbra szintén 16 szín, de ditheringgel. A középsőn éles hamis tónushatárok jelennek meg, a jobb oldalon apró színváltásokkal eloszlik a hiba. Nem lesz több tárolt szín, csak természetesebbnek látszó átmenet, cserébe szemcsézettség.",
    "ref": "04 · 085. dia · kivágott részlet",
    "id": 139,
    "img": "img/q139.jpg",
    "supplement": true
  },
  {
    "day": 3,
    "topics": [
      "3-2"
    ],
    "answer": "Körvonal detektálása Hough-transzformációval ismeretlen sugár esetén. Balra képtérbeli élpontok, jobbra mindegyik ponthoz tartozó kúp az (a,b,r) paramétertérben. (x-a)²+(y-b)²=r², ahol (a,b) a középpont és r a sugár. Egy pont több lehetséges körre szavaz; a kúpok közös metszése, az akkumulátor maximuma jelzi a kört. Ismert r-nél elég 2D paramétertér. Zaj és sok paraméter növeli a költséget.",
    "ref": "12 · 039. dia · kivágott részlet",
    "id": 140,
    "img": "img/q140.jpg",
    "supplement": true
  },
  {
    "day": 2,
    "topics": [
      "2-5"
    ],
    "answer": "Ideális sávletiltó szűrő: bal felső periodikusan zajos holdfelszíni kép, jobb felső a spektrum, bal alsó gyűrű alakú frekvenciamaszk, jobb alsó a szűrt kép. A gyűrűn belüli keskeny sáv 0, azon kívül 1. DFT → pontonkénti szorzás → IDFT. A zaj jellegzetes frekvenciasávját elnyomja, de ugyanazon sáv hasznos részletei is eltűnhetnek; az éles határ csengést okozhat.",
    "ref": "14 · 020. dia · kivágott részlet",
    "id": 141,
    "img": "img/q141.jpg",
    "supplement": true
  },
  {
    "day": 2,
    "topics": [
      "2-6"
    ],
    "answer": "Korreláció: a két jel hasonlóságát méri az eltolás függvényében. A diasor definíciója szerint f ⊗ g = konvolúció a megfordított, komplex konjugált f-fel és g-vel. A felülvonás komplex konjugálás, a csillag konvolúció. f=g esetén autokorreláció, különböző jeleknél keresztkorreláció. Mintaillesztésnél a maximum az egyezés helyét mutatja.",
    "ref": "15 · 006. dia · kivágott részlet",
    "id": 142,
    "img": "img/q142.jpg",
    "supplement": true
  },
  {
    "day": 3,
    "topics": [
      "3-11"
    ],
    "answer": "DCT – 4×4-es blokk 16 bázisképe. Bal felső az állandó DC minta, jobbra a vízszintes, lefelé a függőleges változás frekvenciája nő. Szürkeárnyalatos koszinuszminták, nem pusztán ±1 értékűek (szemben a Walsh–Hadamard-bázissal). Egy blokk a minták súlyozott összegéből áll. A JPEG 8×8-as DCT-t használ; a transzformáció önmagában visszafordítható, veszteség a kvantálásból keletkezik.",
    "ref": "18 · 014. dia · kivágott részlet",
    "id": 143,
    "img": "img/q143.jpg",
    "supplement": true
  },
  {
    "day": 2,
    "topics": [
      "2-6"
    ],
    "answer": "Konvolúció és korreláció számításigénye a 15. diasor szerint: két M-elemű 1D sorozat közvetlen konvolúciója O(M²), mert M nagyságrendű kimeneti helyen M nagyságrendű szorzás és összegzés kell. FFT-vel mindkét jel transzformációja O(M log₂M), a frekvenciák pontonkénti szorzása O(M), az inverz FFT O(M log₂M). Összesen O(M log₂M). Lineáris konvolúcióhoz legalább 2M−1 hosszra nullázzuk a jeleket; az aszimptotikus rend nem változik. Kis maszk esetén nem feltétlen gyorsabb.",
    "ref": "15 · 017. dia · kivágott részlet",
    "id": 144,
    "img": "img/q144.jpg",
    "supplement": true
  },
  {
    "day": 2,
    "topics": [
      "2-4"
    ],
    "answer": "Gauss aluláteresztő frekvenciamaszk 3D felülete: harang alakú, középen nagy átvitel (kis frekvenciák), kifelé fokozatosan csökken (nagy frekvenciák). A kép Fourier-transzformáltjával pontonként szorozzuk, majd inverz transzformáljuk. A finom részleteket, éleket és nagyfrekvenciás zajt gyengíti, így simít. A frekvenciatérbeli Gauss-maszk nem ugyanaz a tömb, mint a képtérbeli Gauss-konvolúciós maszk; nincs éles levágás.",
    "ref": "14 · 029–030. dia témája · korábbi előadásábra kivágása",
    "id": 145,
    "img": "img/q145.jpg",
    "supplement": true
  }
]);
