const days = [
  {
    "title": "Alapok és képjavítás",
    "date": "12.11. · Péntek",
    "time": "3–4 óra",
    "intro": "Ma megértjük, hogyan lesz a valóságból pixelek tömbje, és hogyan változtatjuk meg a pixelek értékét. Itt még nincs szükség komoly matematikára.",
    "review": "Kezdd a pixel és a képfunkció fogalmával. Ezután a mintavétel, kvantálás, képműveletek és hisztogram következik. A vizsgaképek az adott fogalmak után jönnek.",
    "topics": [
      [
        "01",
        "Mi az a digitális kép?",
        "15–23, 44–52",
        "Digitális képnek nevezzük a számítógépben tárolt képet. A pixelek sorokba és oszlopokba rendeződnek. Az f(x,y) függvény megmondja, milyen értékű pixel található az x-edik oszlopban és az y-adik sorban. Nyolcbites szürkeárnyalatos képen ez egy 0 és 255 közötti egész szám. Színes RGB-képen ugyanazon a helyen három értéket tárolunk. Mind a pixelpozíciók, mind a lehetséges értékek száma véges. A képfeldolgozás új képet készít a bemenetből, a képanalízis viszont információt nyer belőle.",
        "Például f(100,50)=128: a 100. oszlopban és az 50. sorban a pixel középszürke. Egy 320×240-es képnek 76 800 pixele van. Elmosott fotó élesítése képfeldolgozás, az autók megszámlálása képanalízis.",
        "Mi a különbség a képfeldolgozás és a gépi látás között?",
        "01-016"
      ],
      [
        "03",
        "Képek típusai",
        "2–10, 69–89",
        "Nem minden kép hagyományos fénykép. A képeket csoportosíthatjuk a dimenziójuk, a mérés fizikai módja és a tárolt értékek alapján. Egy szürke kép minden pixeléhez egy szám tartozik, RGB-képnél három, indexelt képnél pedig egy palettasorszám. Egy bináris kép csak két értéket használ. Térbeli képnél a képpontnak három térbeli koordinátája van, videónál az idő is számít.",
        "RGB (186,22,12) vöröses. Indexelt képnél a 4-es pixelérték a paletta 4. bejegyzését jelenti. 8 biten 256 érték tárolható.",
        "Miben különbözik egy szürkeárnyalatos, RGB és indexelt kép?",
        "03-086"
      ],
      [
        "04",
        "Mintavételezés: hol mérünk?",
        "3–10, 35–57",
        "A mintavétel azt határozza meg, HOL mérjük meg a valós képet. Képzelj el egy rácsot a fotón: minden rácspontban egy pixel értékét mérjük. Sűrűbb rács több részletet őriz meg, de több adatot kell tárolni. Ha ritkán mérünk, finom vonalak eltűnhetnek vagy hamis csíkozás jelenhet meg. Ezt aliasingnak nevezzük; a moiré a hamis mintázat egyik látható példája.",
        "Egy csíkos póló ritka pixelekkel fényképezve furcsa hullámos mintát mutathat. Nem az eredeti tárgy ilyen.",
        "Mi okozza a moiré-effektust?",
        "04-042"
      ],
      [
        "04",
        "Kvantálás: milyen értékeket mérünk?",
        "58–67, 74–85",
        "A kvantálás azt határozza meg, MILYEN számot tárolhatunk egy pixelben. A mért értéket a megengedett intenzitásszintek egyikére kerekítjük. Nyolc bit 256 szintet ad, egy bit csak kettőt. Ha kevés szintet használunk, a kép kisebb adatmennyiségű lehet, de a finom átmenetek lépcsőssé válnak. A tényleges és kerekített érték eltérése a kvantálási hiba.",
        "0–255 helyett csak 0,85,170,255 szint: 120 értékből 85 lesz. Nem a pixelek számát csökkentettük, hanem az árnyalatokét.",
        "Mi a mintavételezés és a kvantálás közötti különbség?",
        "04-061"
      ],
      [
        "05",
        "Képműveletek és több kép",
        "2–23",
        "A pontoperáció csak egyetlen pixel értékét változtatja meg. A lokális művelet a szomszédokat is figyelembe veszi, a globális művelet az egész képből gyűjthet információt. Képeket egymással is összeadhatunk, átlagolhatunk vagy kivonhatunk. A bináris maszkkal szorzás kiválasztja a fontos képrészt. Az alpha-blending két képet arányosan összekever. Több kép kombinálása előtt fontos, hogy az azonos objektumok azonos helyre kerüljenek (regisztráció).",
        "Háttérkép kivonása egy új képből kiemelheti a mozgó autót. A maszk 0 értéke eltakarja, 1 megtartja a pixelt.",
        "Miért kell két képet regisztrálni az összeadás előtt?",
        ""
      ],
      [
        "05",
        "Pontoperációk: fényesség, gamma, negatív",
        "24–45",
        "Pontoperációval minden pixel régi értékéből új értéket számolunk ugyanazzal a szabállyal. A negatív megfordítja a világosságot, a világosítás hozzáad egy értéket, a gamma és a logaritmikus művelet eltérően változtatja a sötét és világos tartományt. A kontraszt széthúzása növeli a tónuskülönbségeket. Álszínezéssel egy intenzitáshoz színt rendelünk. A LUT előre tárolja az átalakítás eredményeit.",
        "r=0,25 és γ=0,5 esetén s=0,5: a sötét pixel világosabb. Röntgenfelvétel negatívja más részleteket tehet feltűnővé.",
        "Mit csinál a gamma korrekció?",
        "05-038"
      ],
      [
        "05",
        "Küszöbölés és bitsíkok",
        "46–62",
        "Küszöbölésnél egy határérték alapján döntjük el, melyik csoportba tartozik a pixel. Például a sötét pixeleket háttérnek, a világosakat objektumnak jelöljük. Több határral több osztályt is létrehozhatunk. A bitsík más elv: egy nyolcbites pixel mindegyik bitjéből külön bináris képet készítünk. A nagy helyiértékű biteken általában az alakzatok látszanak, a kis helyiértékűeken finom eltérések.",
        "T=128 esetén 90→0, 170→1. A 173 binárisan 10101101; a felső bitsíkja 1.",
        "Mire jó a bitsík kiemelése?",
        "05-047"
      ],
      [
        "06",
        "Hisztogram: hogyan oszlanak el az értékek?",
        "2–20",
        "A hisztogram egy darabszámgrafikon: megmondja, hány pixel rendelkezik az adott intenzitással. Ha a legtöbb érték a bal oldalon van, a kép sötét; ha jobbra, világos. Ha a pixelek kis tartományba tömörülnek, gyakran gyenge a kontraszt. A normalizált hisztogram darabszám helyett arányt mutat, a kumulatív hisztogram pedig az adott értékig összegzi ezeket. Egyetlen hisztogramból nem tudjuk meg a pixelek helyét.",
        "A [0,0,1,3] kép h=[2,1,0,1]; p=[0,5;0,25;0;0,25]. Egy teljesen más elrendezésű kép hisztogramja ugyanez lehet.",
        "Mit nem tudunk megállapítani a hisztogramból?",
        "06-015"
      ],
      [
        "06",
        "Hisztogram széthúzás, kiegyenlítés, illesztés",
        "21–67",
        "Mindhárom eljárás az intenzitások újraelosztásával dolgozik. A széthúzás a legkisebb és legnagyobb értéket távolabb viszi egymástól. A kiegyenlítés a gyakoriság alapján úgy változtatja az intenzitásokat, hogy a részletek jobban elkülönülhessenek. Az illesztés egy előre megadott hisztogramhoz közelít. Lokális kiegyenlítésnél a kisebb környezetekhez külön alkalmazkodunk, ami árnyékos területen hasznos, de zajt is erősíthet.",
        "Ha a kép csak 80–150 értékeket tartalmaz, széthúzással 80→0 és 150→255. Kiegyenlítésnél nem egyszerű lineáris átskálázás történik.",
        "Mi a különbség széthúzás és kiegyenlítés között?",
        "06-025"
      ]
    ]
  },
  {
    "title": "Konvolúció, szűrés és élek",
    "date": "12.12. · Szombat",
    "time": "3–4 óra",
    "intro": "Ma a pixeleket már nem külön-külön nézzük. A szomszédság alapján simítunk, zajt törlünk, majd éleket és sarkokat keresünk.",
    "review": "20–30 perc: magyarázd el kép nélkül a mintavételt, kvantálást, gamma korrekciót és hisztogramot.",
    "topics": [
      [
        "07",
        "Konvolúció: egy mozgó maszk",
        "2–31",
        "Konvolúcióval a pixel környezetéből számítjuk az új értékét. Egy kis súlymátrixot, azaz kernelt helyezünk a képre. Az egymásra eső értékeket összeszorozzuk és összeadjuk, majd a maszkot továbbcsúsztatjuk. A matematikai konvolúció megfordítja a maszkot, a korreláció nem. A széleken hiányozhatnak a szomszédok, ezért valamilyen peremkezelést használunk. A maszk mérete és súlyai határozzák meg, hogy simítunk vagy például éleket keresünk.",
        "[2,4,6] és [1/3,1/3,1/3] esetén az új középső érték 4. Nagy maszk nagy költségű; szeparálható maszknál két 1D lépés elég.",
        "Hogyan számolsz ki egy pixelt a maszkból? Mi a peremprobléma?",
        "07-024"
      ],
      [
        "08",
        "Zajok és átlagoló szűrő",
        "2–23",
        "A zaj olyan intenzitásváltozás, amely nem a tárgy valódi részlete. A só-bors zaj elszórt fekete-fehér pontokat, a Gauss-zaj szemcsézettséget okoz; a Poisson-zaj a fotonok mérésének természetes ingadozásából származik. Átlagoló szűrésnél minden pixel helyére a környezete átlagát írjuk. Ez csökkenti a zajt, viszont az igazi éleket és apró részleteket is elmossa.",
        "[10,10,250] átlaga 90: a hibás pixel szétkenődik.",
        "Miért homályosítja el az éleket az átlagoló szűrő?",
        "08-020"
      ],
      [
        "08",
        "Gauss-szűrés",
        "23–25, 31–34, 38–44",
        "A Gauss-szűrés az átlagolás súlyozott változata: a közeli pixelek többet számítanak. A szigma azt szabályozza, milyen távolságig kapnak jelentős súlyt a szomszédok. Nagyobb szigma erősebb simítást, szélesebb elmosást jelent. Két egydimenziós lépéssel is elvégezhető, ami gyorsabb lehet.",
        "3×3 súly: [1,2,1;2,4,2;1,2,1]/16. Középső pixel nagyobb súlyt kap.",
        "Miben különbözik a Gauss az egyszerű átlagtól?",
        "08-039"
      ],
      [
        "08",
        "Medián, rank és morfológia",
        "45–77",
        "A mediánszűrés a környezet számait sorba rendezi, majd a középsőt választja. Ezért a ritka kiugró zajérték nem húzza el az eredményt, mint az átlagolásnál. A rank szűrő a rendezett sorozat másik elemét is választhatja. A minimumszűrő (erózió) zsugorítja, a maximumszűrő (dilatáció) növeli a világos részeket. A nyitás kis világos foltokat, a zárás kis sötét lyukakat tüntethet el.",
        "[10,10,250] mediánja 10. Fehér folt fekete háttéren erózióval kisebb lesz.",
        "Melyik szűrőt választod só-bors zajhoz, és miért?",
        "08-072"
      ],
      [
        "09",
        "Pontok, vonalak, élek",
        "2–20",
        "Jellemződetektálásnál fontos képrészleteket keresünk. Egy izolált pont kiugrik a környezetéből. A vonal egy keskeny, elnyújtott részlet. Az él két különböző intenzitású tartomány határa. A különböző alakú és irányú maszkok az ilyen változásokra nagy válaszértéket adnak. Az élprofil azt mutatja, hogyan változik a fényesség, amikor a határon áthaladunk.",
        "Egy sötét háttéren húzódó világos vonalnál két határél és a vonal középvonala nem ugyanaz.",
        "Mitől lesz egy intenzitásváltozás él?",
        "09-018"
      ],
      [
        "09",
        "Gradiens és elsőrendű éldetektorok",
        "26–27, 30, 32–50, 53–56, 59–60",
        "A gradiens a fényesség változását méri két irányban. Nagysága megmondja, mennyire erős a változás, iránya pedig azt, merre nő a fényesség a leggyorsabban. Az él erre merőleges. A Roberts, Prewitt, Sobel és Frei-Chen különböző súlyú maszkokkal becsüli ezt a változást. A nagy gradiensértékű helyeket élnek jelölhetjük. A zaj viszont szintén nagy változást okozhat.",
        "Gx=3, Gy=4 esetén nagyság 5. Függőleges határnál a vízszintes irányban változik az intenzitás erősen.",
        "Melyik irányba mutat a gradiens egy élnél?",
        "09-046"
      ],
      [
        "10",
        "Második derivált, Laplace és LoG",
        "2–36",
        "Az első derivált nagy értékkel jelzi a határt. A második derivált azt méri, hogyan változik maga az első változás: egy tipikus él két oldalán ellenkező előjelű. A Laplace a két irányú második deriváltból ad választ, de zajérzékeny. A LoG előbb Gauss-simítást, majd Laplace-műveletet végez egyetlen maszkkal. A Marr–Hildreth a kapott előjelváltásokból keresi az éleket.",
        "Lépcső jel: első derivált egy csúcs, második derivált pozitív majd negatív. A váltás helye az él.",
        "Miért szűrünk Gauss-szal Laplace előtt?",
        "10-023"
      ],
      [
        "10",
        "Élesítés és unsharp masking",
        "37–43",
        "Élesítésnél nem új éltérképet akarunk, hanem az eredeti képen látható részleteket erősítjük. Unsharp masking esetén először elmossuk a képet, majd ezt kivonjuk az eredetiből. A különbségben a gyors változások maradnak; ezeket visszaadjuk az eredetihez. Laplace-alapú élesítéssel is kiemelhetők a változások. A túl erős élesítés zajt és mesterséges világos-sötét sávokat okozhat.",
        "Egy elmosott fotó kivonása az eredetiből főként a gyors változásokat hagyja meg; ezek visszaadásával az élek erősebbek.",
        "Miért kell az elmosott képet kivonni az eredetiből?",
        "10-042"
      ],
      [
        "10",
        "Canny és skálatér",
        "44–59, 63–83",
        "Canny célja, hogy kevés téves, vékony és pontosan elhelyezett élt kapjunk. A Gauss-simítás csökkenti a zajt. A változások alapján megkeressük az éljelölteket, majd a nemmaximum-elnyomás egyetlen vékony élre csökkenti a vastag választ. Hiszterézisnél két küszöb van: a gyenge élpont csak akkor marad, ha erős élhez kapcsolódik. A skálatér több simítási erősségnél vizsgálja a képet, a jellemző-szintézis ezek eredményeit kombinálja.",
        "A külső kontúr erős, egy megszakadt rész gyenge, de kapcsolódik az erős élhez: a hiszterézis megtartja.",
        "Sorold fel a Canny lépéseit, és mondd el a funkciójukat.",
        "10-055"
      ],
      [
        "10",
        "Sarokdetektálás: Harris/Plessey",
        "84–86, 95–106",
        "Harris olyan pontokat keres, ahol nemcsak egy, hanem több irányban is nagy az intenzitásváltozás. Képzelj el egy kis ablakot, amelyet eltolunk: egyszínű részen alig változik, élen az egyik irányban változik, saroknál minden irányban. A gradiensadatokból összeállított mátrix két főirányú változását vizsgáljuk. Erős sarokválaszokat küszöbölünk és helyi maximumokat tartunk meg. Sarokpontokkal például két képen ugyanazt a helyet találhatjuk meg.",
        "Egy sakktábla celláinak találkozásánál vízszintes és függőleges eltolás is nagy eltérést hoz.",
        "Hogyan különíti el Harris az élt a saroktól?",
        "10-101"
      ]
    ]
  },
  {
    "title": "Fourier és frekvenciatér",
    "date": "12.13. · Vasárnap",
    "time": "3–4 óra",
    "intro": "Ma a képet nem pixelek, hanem hullámok összességeként értelmezzük. Ez a legmatematikusabb nap; a szemlélet legyen előbb, a képletek utána.",
    "review": "20–30 perc: konvolúció, Gauss vs. medián, gradiens, LoG, Canny. Az első napból 3 rövid kérdés.",
    "topics": [
      [
        "13",
        "Komplex számok, bázisok",
        "3–23",
        "Képzelj el egy csíkos képet: ha a világos és sötét csíkok ritkák, alacsony a térbeli frekvencia; ha sűrűn váltakoznak, magas. A Fourier-transzformáció egy módszer arra, hogy egy képet egyszerű, eltérő frekvenciájú hullámokra bontsunk. A hullámokból az eredeti kép újra összeállítható. Képzelj el különböző sűrűségű és irányú csíkmintákat. Ezekből megfelelő arányban összerakható egy kép. A komplex számok arra jók, hogy egy hullám erősségét és fázisát, vagyis eltolását egyetlen számban tároljuk. Az Euler-formula kapcsolatot teremt a komplex számok és a szinusz-koszinusz hullámok között. Nem a képlet levezetése a lényeg, hanem hogy a bázisminták kombinációjaként gondolunk a képre.",
        "Egy hang egyszerre tartalmazhat 100 és 300 Hz-es hullámot; két csúcs jelenik meg a spektrumban. A képben hasonlóan térbeli ismétlődést vizsgálunk.",
        "Mit jelent a frekvencia egy állóképnél?",
        "13-050"
      ],
      [
        "13",
        "Diszkrét Fourier-transzformáció (DFT), inverze és FFT",
        "24–49, 56–57",
        "A DFT a kép pixeleiből megmondja, mennyi van az egyes frekvenciájú bázismintákból. Ezeket a mennyiségeket komplex együtthatók tárolják. Az IDFT ugyanezekből a számokból visszaállítja a képet. Kétdimenziós képnél soronként és oszloponként külön dolgozhatunk. Az FFT nem másik transzformáció, hanem gyorsabb módszer a DFT eredményének kiszámítására.",
        "Egy konstans jel csak DC komponenst tartalmaz. Egy gyorsan váltakozó világos-sötét csík magas frekvenciájú.",
        "Az FFT más eredményt ad, mint a DFT?",
        ""
      ],
      [
        "13",
        "Spektrum, amplitúdó és fázis",
        "50–81",
        "A spektrumban már nem a fotó egyes pixeleit látjuk, hanem az egyes hullámminták erősségét. Az amplitúdó megmondja, mennyi van a mintából, a fázis megmondja annak eltolását. A középre rendezett képen a kép átlagos értékéhez tartozó DC-komponens középen van. A gyors, sűrű változások távolabb jelennek meg. A valós kép spektruma szimmetrikus; a kép eltolása főként a fázist, a forgatása a spektrum irányát változtatja.",
        "Vízszintes csíkok függőleges irányban ismétlődnek, ezért a frekvenciaképen függőleges irányú csúcsok láthatók.",
        "Miért nem elegendő a magnitúdó az eredeti kép visszaállításához?",
        "13-070"
      ],
      [
        "14",
        "Szűrés frekvenciatérben",
        "2–21, 45–53",
        "Frekvenciaszűrésnél először Fourier-transzformáljuk a képet, majd a spektrumot egy maszkkal megszorozzuk. Ezután az inverz transzformációval térünk vissza a képtérbe. Az aluláteresztő a lassú változásokat hagyja meg, ezért simít. A felüláteresztő a gyors változásokat tartja meg, ezért részleteket és éleket emel ki. Sávszűrő egy kiválasztott tartományt tart meg vagy nyom el.",
        "Az aluláteresztő frekvenciamaszk középen világos kör, körülötte fekete; a felüláteresztő ennek fordítottja (középre tolt spektrumnál).",
        "Melyik maszk simít, és miért?",
        "14-009"
      ],
      [
        "14",
        "Ideális, Butterworth és Gauss",
        "22–38",
        "Az ideális, Butterworth és Gauss szűrő között az a fő különbség, milyen hirtelen engedik el a határfrekvencián túli komponenseket. Az ideális élesen levágja őket, ezért mesterséges hullámzás jelenhet meg az élek körül. A Butterworth meredeksége szabályozható, a Gauss átmenete nagyon sima. A határfrekvencia megmondja, mekkora frekvenciatartományt engedünk át. A felüláteresztő a megfelelő aluláteresztő komplementere lehet.",
        "Éles frekvenciavágás után az élek mellett hullámok jelenhetnek meg. Gauss átmenettel kevésbé feltűnő.",
        "Miért nem mindig az ideális szűrő a legjobb?",
        "14-036"
      ],
      [
        "14",
        "Képhelyreállítás: periodikus zaj",
        "39–44",
        "Az ismétlődő zaj gyakran szabályos csíkként látszik a fotón, és szimmetrikus fényes pontokként a Fourier-spektrumban. A zavaró pontokat egy célzott maszkkal elnyomjuk, majd az inverz Fourier-transzformációval visszaállítjuk a fotót. A túl nagy maszkkal az eredeti kép hasznos frekvenciáit is eltávolíthatjuk.",
        "Egy fotón ferde, ismétlődő csíkot látunk. A spektrumban pár szimmetrikus pont eltakarása után a csíkozás csökken.",
        "Hogyan távolítasz el periodikus zajt a frekvenciatérben?",
        "14-040"
      ],
      [
        "15",
        "Konvolúciós és korrelációs tétel",
        "2–30",
        "A konvolúciós tétel szerint ugyanazt a szűrést kétféleképp végezhetjük. A képtérben egy maszkot csúsztatunk, a frekvenciatérben a kép és a maszk transzformáltjait pontonként összeszorozzuk, majd visszatranszformálunk. Nagy maszk esetén az FFT-s megoldás gyorsabb lehet. A korrelációhoz az egyik spektrum komplex konjugáltját használjuk. A nullákkal történő kitöltés megakadályozhatja a szélek nem kívánt körbefordulását.",
        "Száz pixeles maszk csúsztatása lassú; a kép és a kernel FFT-je, szorzásuk és inverz FFT gyorsabb lehet.",
        "Mondd el a konvolúciós tételt saját szavaiddal.",
        "15-018"
      ],
      [
        "15",
        "Mintavételi tétel, sinc, aliasing",
        "31–71",
        "A mintavételi tétel azt mondja meg, milyen sűrűn kell mintát venni, hogy a jel visszaállítható legyen. A mintavétel frekvenciatérben ismétlődő spektrummásolatokat hoz létre. Ha a minták túl ritkák, ezek átfednek, és hamis frekvenciák keletkeznek: ez az aliasing. A mintavételi frekvenciának legalább a jel legnagyobb frekvenciájának kétszerese kell legyen az ideális feltételek mellett. A sinc-interpoláció elméleti rekonstrukciót tesz lehetővé. Ritkítás előtt ezért simítunk.",
        "10 Hz-es jelhez elvileg 20 Hz fölötti mintavétel kell; 12 Hz esetén hamis alacsony frekvenciájúnak tűnhet.",
        "Miért kell a ritkítás előtt simítani a képet?",
        "15-049"
      ]
    ]
  },
  {
    "title": "Szegmentálás, alak és tömörítés",
    "date": "12.14. · Hétfő",
    "time": "4–5 óra",
    "intro": "Ma három kapcsolódó feladat: megtalálni az objektumokat, leírni az alakjukat, majd kevés bittel tárolni a képet.",
    "review": "20–30 perc: Fourier, alul- és felüláteresztés, konvolúciós tétel, Nyquist. Tarts hosszabb szünetet a szegmentálás és a kódolás között.",
    "topics": [
      [
        "11",
        "Mi a szegmentálás? Hogyan mérjük?",
        "2–30",
        "Szegmentálásnál a képet egymást nem átfedő, összetartozó részekre osztjuk, például objektumra és háttérre. A jó eredményt a helyes, kézzel megadott referencia alapján ellenőrizhetjük. Külön számoljuk a helyesen megtalált előtérpixeleket, a téves találatokat, a kihagyott objektumpixeleket és a helyes háttérpixeleket. A precision azt mondja meg, a találatok közül mennyi helyes; a recall azt, a valódi objektumból mennyit találtunk meg. A Dice és Jaccard az átfedést vizsgálja.",
        "TP=8, FP=2, FN=2: precision és recall 0,8; Dice=0,8; Jaccard=8/12.",
        "Mi a különbség precision és recall között?",
        ""
      ],
      [
        "11",
        "Küszöbölési módszerek",
        "31–51, 53–54, 58–68",
        "A küszöbölés intenzitás alapján választja szét a pixeleket. Globális módszernél mindenhova ugyanaz a határérték érvényes; adaptív vagy dinamikus módszernél a helyi megvilágításhoz igazítjuk. A p-edrész módszer akkor hasznos, ha előre tudjuk az objektum várható területarányát. Otsu automatikusan olyan küszöböt keres, amelynél a két csoport belül minél egységesebb és egymástól minél eltérőbb. A küszöbölés nem garantál összefüggő objektumokat.",
        "Árnyékos papírlapnál egy küszöb a világos részen jó, az árnyékban hibázik. Lokális érték helyenként igazodik.",
        "Hogyan választ az Otsu küszöbértéket?",
        "11-046"
      ],
      [
        "12",
        "Él-alapú szegmentálás és Hough",
        "2–46",
        "Él-alapú szegmentálásnál a már megtalált élpontokból próbáljuk felépíteni az objektum határát. Az élkapcsolás a megszakadásokat köti össze. Hough-transzformációnál minden élpont szavaz azokra az egyenesekre vagy körökre, amelyek áthaladhatnak rajta. Ha sok pont ugyanarra a geometriai alakra szavaz, annak a paraméterei a szavazati térben csúcsot alkotnak. Akkor is találhat egyenest, ha a határ hiányos.",
        "Három közel egy egyenesre eső pont görbéi a Hough-térben közös helyen metszik egymást.",
        "Miért talál meg Hough részben megszakadt egyenest?",
        "12-019"
      ],
      [
        "12",
        "Régió-alapú szegmentálás",
        "47–66",
        "A régió-alapú szegmentálás nem a határokat, hanem a hasonló szomszédos pixeleket keresi. Régiónövelésnél egy kezdőpixelből bővítjük a területet. Régióegyesítésnél a hasonló szomszédos darabokat összekötjük. Szétválasztásnál egy nem homogén nagy területet kisebb részekre bontunk; split-and-merge esetén ezt a két megközelítést kombináljuk. A választott hasonlósági feltétel és kezdőpont meghatározza az eredményt.",
        "10,11,12 intenzitású összefüggő pixeleket egy régióba engedünk, a 100 értékű pixel már nem kerül bele.",
        "Miben tér el a régiónövelés és a szétválasztás?",
        "12-050"
      ],
      [
        "12",
        "Mintaillesztés és képpiramis",
        "67–88",
        "Mintaillesztésnél egy ismert kis képet, a sablont keressük egy nagyobb képen. A lehetséges helyekre csúsztatjuk, és mindenhol mérjük a hasonlóságot. Különbségalapú mérésnél kis érték, korrelációnál nagy érték jelenti a jó egyezést. A normalizált keresztkorreláció kevésbé érzékeny a megvilágításra. Képpiramisnál előbb kis felbontásban keresünk, majd csak a valószínű helyeknél pontosítunk.",
        "Egy kis logót keresünk nagy képen: a korrelációs térkép csúcsa a logó helye.",
        "Miért gyorsít a piramis alapú keresés?",
        "12-078"
      ],
      [
        "16",
        "Alakleírás és lánckód",
        "4–22, 28–35",
        "A szegmentálás után az objektum alakját számszerűen vagy kódsorozattal írjuk le, hogy felismerhető legyen. A lánckód a határ mentén tett lépések irányát tárolja, négy vagy nyolc lehetséges iránnyal. A kezdőpont és az elforgatás hatását megfelelő normalizálással csökkenthetjük. A kerület és a terület arányából olyan jellemzők számolhatók, mint a kompaktság és a cirkularitás: utóbbi megmondja, mennyire hasonlít az alak egy körhöz.",
        "Egy négyzet lépései jobbra, lefelé, balra, felfelé. A kör 1 cirkularitású, egy csillag sok határvonallal kis cirkularitású.",
        "Hogyan tárolható tömören egy kontúr?",
        "16-016"
      ],
      [
        "16",
        "Kontúrfüggvények és alakméretek",
        "36–40, 44–47, 51–65",
        "Az alakból többféle geometriai jellemzőt mérhetünk. A kontúrfüggvény a határpontok helyét írja le; a görbület megmutatja, mennyire kanyarodik a határ. A befoglaló téglalap a tárgyat körülvevő doboz, a rektangularitás azt méri, mennyire tölti ki. A fő- és melléktengely arányából az alak megnyúlására következtethetünk. A konvex burok egy feszes gumiszalaghoz hasonlítható, amely áthidalja a bemélyedéseket.",
        "Mintha gumiszalagot feszítenénk egy csillag köré: a szalag a konvex burkot adja.",
        "Miért nem egyenlő a tárgy a konvex burkával?",
        "16-059"
      ],
      [
        "16",
        "Topológia, vetületek, váz",
        "66–73, 76–88",
        "A vetület az előtérpixelek soronkénti vagy oszloponkénti összege. Például betűk közötti üres helyeket mutathat meg. A törésköltség megmutatja, hány kapcsolatot vágunk el egy helyen. Az Euler-szám a komponensek száma mínusz a lyukak száma: nem az alak konkrét méretét, hanem a topológiáját írja le. A szomszédsági fa a régiók kapcsolatát, a váz az objektum belső középvonalát és elágazásait adja meg.",
        "B betű egy komponens és két lyuk: Euler-száma −1. Egy gyűrű vázának alakja zárt kör.",
        "Hogyan számolod ki az Euler-számot?",
        "16-073"
      ],
      [
        "16",
        "Momentumok és Fourier-alakleírás",
        "89–115",
        "A momentumok az objektum pixeleinek elhelyezkedését összegzik. A nyers momentumokból megkapható a terület és a súlypont. A centrális momentumok a súlyponthoz képest mérnek, így eltolásnál nem változnak. A normalizálás a méretváltozás hatását csökkenti, Hu kombinációi a forgatást is kezelik. Fourier-alakleírásnál a kontúrt hullámkomponensekre bontjuk: kevés komponens a nagy formát, több a részleteket adja. Az invariáns jellemző célja, hogy ugyanazt az alakot eltérő helyzetben is felismerjük.",
        "Ha csak kevés Fourier-együtthatót tartunk meg, az alapforma felismerhető, de kisimulnak a finom részletek.",
        "Mit jelent, hogy egy alakleíró forgatás-invariáns?",
        "16-109"
      ],
      [
        "17",
        "Redundancia és entrópia",
        "3–10, 12–31, 41",
        "A tömörítés célja, hogy ugyanazt vagy közel ugyanazt az információt kevesebb bittel tároljuk. A kódolási redundancia abból adódik, hogy gyakori értékek feleslegesen hosszú kódot kapnak. A pixelek közti redundancia a szomszédos értékek hasonlósága. A pszichovizuális redundancia az ember számára kevésbé észrevehető részletekben rejlik. Az entrópia a következő szimbólum bizonytalanságát méri; kisebb entrópia esetén általában kevesebb bit elég. A veszteségmentes tömörítés pontos, a veszteséges csak közelítő visszaállítást ad.",
        "100 KB → 25 KB: C=4, redundancia 75%. Két egyformán gyakori jel entrópiája 1 bit.",
        "Miért lehet egy gyakori pixeleket tartalmazó képet hatékonyabban kódolni?",
        "17-041"
      ],
      [
        "17",
        "Veszteségmentes kódolás",
        "30–31, 41, 67–79, 87–91",
        "Veszteségmentes kódolás után pontosan az eredeti képet kapjuk vissza. A Huffman gyakori szimbólumokhoz rövidebb, ritkábbakhoz hosszabb, egyértelmű kódot rendel. A delta-kódolás két szomszédos érték különbségét tárolja. A Gray-kód egymást követő számoknál csak egy bitet változtat. A futamhosszkódolás az azonos értékek ismétlődését tömöríti, a konstans terület és négyes fa homogén blokkokkal dolgozik. A predikció egy korábbi pixelből becslést készít, és csak a pontos eltérést tárolja.",
        "0000011100 → (0,5),(1,3),(0,2). Pixelek 100,101,103 → 100,+1,+2. Ezekből visszaáll az eredeti.",
        "Hogyan működik a futamhossz-kódolás és mikor hatékony?",
        "17-078"
      ],
      [
        "18",
        "Veszteséges transzformáció és JPEG",
        "2–52",
        "A veszteséges tömörítésnél tudatosan elhagyunk kevésbé fontos képi információt. A DCT és Walsh–Hadamard a képet egyszerű alapminták kombinációjaként ábrázolja. JPEG-nél a képet 8×8-as blokkokra osztjuk, DCT-vel transzformáljuk, majd az együtthatókat kvantáljuk, azaz osztjuk és kerekítjük. Itt történik a veszteség. A megmaradt számokat cikkcakk sorrendbe rendezzük és veszteségmentesen kódoljuk. Dekódoláskor visszaállítjuk a közelítő képet; túl erős tömörítésnél blokkhatárok és elmosódott részletek jelenhetnek meg.",
        "Egy homogén 8×8 blokk DCT-jében főként a DC együttható marad. A finom részletek együtthatói nagy osztó miatt nullává válhatnak.",
        "Melyik JPEG-lépés veszteséges, és miért blokkosodik a kép?",
        "18-031"
      ]
    ]
  },
  {
    "title": "Teljes ismétlés és próbavizsga",
    "date": "12.15. · Kedd",
    "time": "3–4 óra",
    "intro": "Ma nincs új anyag. Az a cél, hogy jegyzet nélkül, 30–60 másodpercben érthetően beszélj bármelyik fő fogalomról.",
    "review": "Először az összes korábbi nap áttekintése, aztán próbavizsga, végül csak a bizonytalan pontok javítása.",
    "topics": []
  }
];
const quiz = [
  {
    "day": 0,
    "answer": "Negálás / invertálás. A világos és sötét intenzitások felcserélődnek. 8 biten s=255−r. Azonos geometria és hisztogram tükröződés. Pontoperáció.",
    "ref": "05 • 31. dia",
    "id": 1,
    "img": "img/q01.jpg"
  },
  {
    "day": 0,
    "answer": "Hisztogram széthúzása. Az eredeti értékei keskeny tartományba tömörülnek, az eredmény intenzitásai szélesebb tartományt fednek le. Lineáris átskálázás; a kontraszt nő.",
    "ref": "06 • 25. dia",
    "id": 2,
    "img": "img/q02.jpg"
  },
  {
    "day": 1,
    "answer": "Mediánszűrés só-bors zaj ellen. A szomszédság rendezett értékei közül a középsőt választjuk. Nemlineáris; a szélsőséges zajt elnyomja, az éleket jobban őrizheti, mint az átlagoló.",
    "ref": "08 • 54. dia",
    "id": 3,
    "img": "img/q03.jpg"
  },
  {
    "day": 1,
    "answer": "Unsharp masking (élesítés). Az eredeti kép elmosott változatát kivonjuk, a kapott részletképet visszaadjuk az eredetihez. A határok erősebbek.",
    "ref": "10 • 42. dia",
    "id": 4,
    "img": "img/q04.jpg"
  },
  {
    "day": 2,
    "answer": "2D Fourier-transzformáció. Balra képtér, jobbra a spektrum nagysága; a közép alacsony frekvenciák, a távolabbi részek magasabbak. A visszaállításhoz fázisra is szükség van.",
    "ref": "13 • 81. dia",
    "id": 5,
    "img": "img/q05.jpg"
  },
  {
    "day": 2,
    "answer": "Periodikus zaj eltávolítása frekvenciatérben. Az ismétlődő zaj spektrális csúcsokként jelenik meg. A megfelelő frekvenciákat maszkoljuk, majd IDFT-vel rekonstruáljuk a képet.",
    "ref": "14 • 40. dia",
    "id": 6,
    "img": "img/q06.jpg"
  },
  {
    "day": 3,
    "answer": "Szegmentálás küszöböléssel (a konkrét példában Otsu). A szürkeárnyalatos pixelekből bináris kép lesz. Otsu a súlyozott osztályon belüli varianciát minimalizálja. A módszer neve önmagában nem következik az eredményből.",
    "ref": "11 • 64. dia",
    "id": 7,
    "img": "img/q07.jpg"
  },
  {
    "day": 3,
    "answer": "Konvex burok. A legkisebb konvex alakzat, amely az egész objektumot tartalmazza; a kék bemélyedések a konvex kiegészítés. Használható alak jellemzésére.",
    "ref": "16 • 59. dia",
    "id": 8,
    "img": "img/q08.jpg"
  },
  {
    "day": 3,
    "answer": "JPEG tömörítési blokkosodás. A 8×8 blokkok független DCT és kvantálás után látható határokat mutathatnak. Erősebb kvantálás több veszteség, kisebb fájl.",
    "ref": "18 • 52. dia",
    "id": 9,
    "img": "img/q09.jpg"
  },
  {
    "day": 3,
    "answer": "Hough-transzformáció egyenes detektálására. Minden élpont egy görbe a paramétertérben; közös metszés/csúcs az ugyanazon egyeneshez tartozó pontok szavazata. ρ=x cosθ+y sinθ.",
    "ref": "12 • 19. dia",
    "id": 10,
    "img": "img/q10.jpg"
  }
];
const overview = [
  [
    "01",
    "Bevezetés",
    "A digitális képen minden pixelnek van helye (oszlop, sor) és értéke (pl. szürkeárnyalat)."
  ],
  [
    "03",
    "Képtípusok",
    "A kép tárolhat egy vagy több értéket pixelenként, és különböző eszközök mérhetik."
  ],
  [
    "04",
    "Digitalizálás",
    "A mintavétel kijelöli a pixelpozíciókat. A kvantálás megadja, milyen értékeket tárolhatunk."
  ],
  [
    "05",
    "Pontművelet",
    "Egy pixel értékéből egy szabály segítségével új értéket készítünk, például világosítjuk."
  ],
  [
    "06",
    "Hisztogram",
    "Megszámoljuk, hány pixel tartozik az egyes intenzitásokhoz. Ez segíthet kontrasztot javítani."
  ],
  [
    "07",
    "Konvolúció",
    "Egy kis súlymátrixot csúsztatunk a képen, a környező pixelekből számítjuk ki az új értéket."
  ],
  [
    "08",
    "Szűrés",
    "A szűrés csökkentheti a zajt, de az igazi apró részleteket is eltüntetheti."
  ],
  [
    "09",
    "Jellemzők I.",
    "A fényesség változását mérjük, hogy megtaláljuk a fontos határokat."
  ],
  [
    "10",
    "Jellemzők II.",
    "Az éleket pontosítjuk, a részleteket erősítjük, és sarkokat keresünk."
  ],
  [
    "11",
    "Szegmentálás I.",
    "A képet összetartozó területekre osztjuk, például háttérre és objektumra."
  ],
  [
    "12",
    "Szegmentálás II.",
    "A határok vagy hasonló szomszédok alapján objektumokat keresünk; ismert mintát is felismerhetünk."
  ],
  [
    "13",
    "Fourier",
    "A képet egyszerű, eltérő irányú és sűrűségű hullámminták összegeként írjuk le."
  ],
  [
    "14",
    "Frekvenciaszűrés",
    "A kiválasztott frekvenciák erősítésével vagy elnyomásával simíthatunk és élesíthetünk."
  ],
  [
    "15",
    "Tételek",
    "A konvolúció frekvenciatérben szorzássá alakítható. A mintavételi tétel megmondja, elég sűrű-e a mintavétel."
  ],
  [
    "16",
    "Alakleírás",
    "Az objektum alakját például kontúrral, területtel, tengelyekkel, vázzal és momentumokkal jellemezzük."
  ],
  [
    "17",
    "Veszteségmentes kódolás",
    "Kevesebb bittel tárolunk úgy, hogy dekódoláskor pontosan visszakapjuk az eredeti képet."
  ],
  [
    "18",
    "Veszteséges kódolás",
    "Kevesebb bittel tárolunk, mert a kevésbé fontos részleteket elhagyjuk. A JPEG erre példa."
  ]
];
