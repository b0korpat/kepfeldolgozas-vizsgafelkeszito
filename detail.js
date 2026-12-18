const detail = {
  "0-0": [
    [
      "Mit jelent a képfunkció?",
      "A f jelölés magát a képet jelenti. Az x az oszlop sorszáma, az y a sor sorszáma, és az f(x,y) az ott lévő pixel értéke. Egy 320×240-es képen x 1-től 320-ig, y 1-től 240-ig vehet fel egész értéket. Nyolcbites szürke képen az érték 0-tól 255-ig terjed. Ezért mondjuk, hogy a kép értelmezési tartománya (pixelpozíciók) és értékkészlete (intenzitások) véges és diszkrét."
    ],
    [
      "Bemenet és kimenet alapján",
      "Grafika: modellt adunk és képet kapunk. Feldolgozás: képet adunk és módosított képet kapunk (pl. élesítés). Analízis: képből mérés, felismerés vagy döntés készül (pl. hány sejt van a mikroszkópos felvételen)."
    ],
    [
      "A gépi látás futószalagja",
      "Képalkotás → előfeldolgozás (zaj, kontraszt, geometriai javítás) → szegmentálás (tárgy elkülönítése) → jellemzők kivonása (pl. terület, alak) → osztályozás. Például rendszámfelismerésnél először élesebb képet készítünk, aztán kivágjuk a karaktereket, végül betűként azonosítjuk őket."
    ],
    [
      "Mire jó a képfeldolgozás?",
      "Két fő cél: az embernek értelmezhetőbb kép készítése, illetve a gépi látás előkészítése. Orvosi, ipari, csillagászati és más képek mind ugyanazokra az alapműveletekre épülhetnek."
    ]
  ],
  "0-1": [
    [
      "Dimenzió",
      "A dimenzió azt jelenti, hány koordináta kell egy adat helyének megadásához. Hangnál elég az időpont, egy állóképnél két térbeli koordináta kell, a CT/MRI térfogatnál három (a térbeli pixel neve voxel). A videó képkockái az idővel változnak. Egy RGB-kép attól még kétdimenziós, hogy minden helyen három színcsatorna értékét tárolja."
    ],
    [
      "A fizikai eredet felismerése",
      "MRI: rádiófrekvenciás jel és mágneses tér; radar: mikrohullámok, visszaverődő jelek; hőkamera: infravörös sugárzás; hagyományos kamera: látható fény; UV: anyagok és felületek eltérő viselkedése; röntgen: különböző elnyelés; PET: radioaktív jelölőből származó gammafotonok. Egy tárgy különböző hullámhosszakon mást mutathat."
    ],
    [
      "Intenzitás és csatornák",
      "Bináris: két szint, pl. 0/1 maszk. Szürkeárnyalatos: jellemzően 0…255. Monokróm: egyetlen szín árnyalatai (nem feltétlenül szürke). RGB: R, G, B csatornák, 8-8-8 bit esetén 2²⁴ lehetséges kombináció. Többcsatornás kép vektorként tárolja az érzékelőértékeket."
    ],
    [
      "Palettás kép",
      "A tömb csak a paletta sorszámát tárolja. Ha a 3-as szín kék, minden 3-as pixel kéknek látszik. Ha a palettában a 3-as bejegyzést zöldre állítjuk, az összes ilyen hely zöld lesz anélkül, hogy a képtömböt átírnánk. 256 elemű palettához elegendő 8 bit/index."
    ]
  ],
  "0-2": [
    [
      "Képalkotó rendszer",
      "Energia (pl. fény) érkezik a tárgyra, visszaverődik vagy áthalad, a képalkotó berendezés érzékeli. A belső képsíkon mintavételi rács van, az értékek digitalizálásával létrejön a képtömb. A helyi fényintenzitás a pixelérték alapja."
    ],
    [
      "Uniform és adaptív mintavétel",
      "Uniform: szabályos rács, állandó Δx és Δy. Adaptív: változó mintavételi sűrűség; ahol sok részlet van, sűrűbben mérünk. A ritkább mintavétel kisebb adat, de kevesebb térbeli információ."
    ],
    [
      "Felbontás és részlet",
      "400×400 kép 160 000 mintát tartalmaz. 200×200 már csak 40 000: negyedannyi. Ha ritkítunk, a minták között lévő apró elemek eltűnhetnek. A dpi nyomtatásnál a hüvelykenkénti pontszámot jelzi."
    ],
    [
      "Aliasing és megszaladás",
      "Túl ritkán mérve a nagy frekvencia más frekvenciának álcázza magát. Finom rácsból hullámszerű moiré lehet; forgó kerék időbeli mintavételnél állónak vagy fordítva forgónak látszhat. Nem az objektum változott meg, hanem a megfigyelés mintavétele hibás."
    ]
  ],
  "0-3": [
    [
      "Diszkrét szintek",
      "Képzelj el egy csúszkát végtelen sok ponttal, de a gép csak néhány megengedett értéket tárol. A kvantálás a legközelebbi engedélyezett szintre képezi a mért intenzitást. 3 bit = 8, 4 bit = 16, 8 bit = 256 szint."
    ],
    [
      "Uniform / nem uniform",
      "Egyenletes kvantálásnál minden megengedett értékhez azonos szélességű tartomány tartozik. Nem egyenletes esetben egyes tartományokban több különböző értéket engedünk meg, mint máshol. A cél, hogy ott őrizzük meg a finom különbségeket, ahol fontosak."
    ],
    [
      "Kvantálási hiba konkrét számmal",
      "Legyen szint: 0, 10, 20, 30. A 13-as bemenet lekerekítve 10, hiba 13−10=3. A 18-as 20 lesz, hiba −2. Egyenletes, legközelebbi kvantálásnál belül a hiba abszolút értéke legfeljebb a lépésköz fele."
    ],
    [
      "Hamis kontúr és dithering",
      "Egy sima égbolt átmenete kevés szintnél széles sávokká válik. Enyhe zaj hozzáadása kvantálás előtt elosztja a hibát, így a sávok kevésbé feltűnők. Ez nem állítja vissza a valódi intenzitásokat, csak javítja az észlelt megjelenést."
    ]
  ],
  "0-4": [
    [
      "Egyképes művelet osztályai",
      "Pont: egy pixelből egy új pixel; például invertálás. Lokális: egy környezetből egy új pixel; például átlagolás. Globális: a teljes kép adatait felhasználhatja; például kiszámítjuk a teljes kép átlagos intenzitását. A hisztogramfüggő pontoperáció globális statisztikát számol, majd pixelenként alkalmazza a kapott leképezést."
    ],
    [
      "Összeadás és átlag",
      "Pontosan egymásra illesztett képeknél az átlag segíthet a véletlen zaj csökkentésében. Példa: ugyanaz a hely 99, 101, 100 → 100. Az egyszerű összeadás túlcsordulhat, ezért skálázni vagy korlátozni kell."
    ],
    [
      "Kivonás és szorzás",
      "Kivonás: az eltérés előjele is megmarad; abszolút differencia: nagyság marad. Maszkolás: f·m, ahol m=0 vagy 1. Képfúzió: két információforrást egyesítünk. Alpha 0,25 esetén A 25%-a, B 75%-a jelenik meg."
    ],
    [
      "Regisztráció",
      "Ha két felvétel kicsit elcsúszott, ugyanaz a pixelhely más valós pontot jelölhet; a kivonás hamis eltéréseket mutatna. A regisztráció egymáshoz igazítja az eltolt, forgatott vagy torzított képeket."
    ]
  ],
  "0-5": [
    [
      "Átszínező függvény és LUT",
      "Az átszínező függvény azt mondja meg, hogy a régi pixelértékből milyen új pixelértéket készítsünk. Ha a grafikon egy átlós egyenes, minden érték változatlan. A LUT (lookup table) egy táblázat, amelyben előre kiszámoljuk mind a 256 lehetséges bemeneti értékhez a kimenetet. Így minden pixelhez csak ki kell olvasnunk a megfelelő számot."
    ],
    [
      "Negatív és egyszerű fényerő",
      "s=255−r; 0↔255, 40→215. s=r+c fényesít vagy sötétít, a megengedett tartományon kívüli értékeket levágjuk. Erős világosításnál több intenzitás is 255 lesz; ott részlet veszik el."
    ],
    [
      "Logaritmus és gamma",
      "A gamma korrekció képlete s=c·r^γ. Az r az eredeti intenzitás 0 és 1 közé átskálázva, az s az új intenzitás, a γ a görbe alakját meghatározó paraméter, c pedig skálázó konstans. Ha c=1, az 1-nél kisebb gamma világosít, a nagyobb sötétít. A logaritmikus művelet a sötét árnyalatok különbségeit felerősíti, a világosakat összenyomja."
    ],
    [
      "Kontraszt és álszínezés",
      "Kontraszt széthúzása a szűk intenzitástartományt nagyobbra nyitja. Darabonként lineáris függvénynél külön tartományokat különböző meredekséggel alakítunk. Álszínezéskor az értékekhez mesterséges, könnyebben elkülöníthető színt rendelünk, pl. hőtérkép."
    ]
  ],
  "0-6": [
    [
      "Egyszerű küszöb",
      "A bináris eredmény két osztály: r≥T előtér (1), egyéb háttér (0). Az előtér sötétsége esetén fordított egyenlőtlenség. Egyetlen határ az egész képre; világításváltozásnál hibázhat."
    ],
    [
      "Intervallumok",
      "Sávos: csak L≤r≤U lesz 1. Többsávos: több küszöb segítségével több címke. Például 0…79 háttér, 80…159 szövet, 160…255 csont – szemléltető példa, nem klinikai határ."
    ],
    [
      "Bitsíkok 8 biten",
      "10000000 binárisan 128; a legfelső bit állítja elő a nagy ugrást. A 00000001 legalsó bit csak 1 értékkel módosít. Minden bitsík önálló bináris tömb; a kép visszaáll a bitsíkok 2^k súlyozott összegéből."
    ],
    [
      "Vizsgán felismerhető kép",
      "Ha egy fotó mellett fekete-fehér sziluett van, az könnyen küszöbölés. Ha ugyanarról a fotóról 8 különböző bináris kép van (felül felismerhető alak, alul zajosabb), bitsíkkiemelés. A módszernév nem mindig következik kizárólag az eredményből."
    ]
  ],
  "0-7": [
    [
      "Számolj egyet",
      "A 2×3-as kép értékei: 0,0,1,1,1,3. L=4 szint mellett h=(2,3,0,1). Összeg 6. Normalizált p=(2/6,3/6,0,1/6), akkumulált C=(2/6,5/6,5/6,1)."
    ],
    [
      "Hogyan olvassuk a grafikont?",
      "X: intenzitás, Y: előfordulások száma vagy aránya. Balra több érték → sötétebb; jobbra → világosabb; szűk csúcs → kis kontraszt; széles → változatos értékek. Több csúcs gyakran többféle régiót jelez, de nem bizonyít elkülönült objektumokat."
    ],
    [
      "Miért elsőrendű statisztika?",
      "A hisztogram csak azt számolja meg, hogy melyik intenzitás hányszor fordul elő. Nem veszi figyelembe, hogy egymás mellett vagy egymástól távol vannak-e ezek a pixelek. Ezt jelenti az elsőrendű statisztika. Két teljesen eltérő képnek is lehet azonos hisztogramja."
    ],
    [
      "RGB hisztogram",
      "A három csatornára külön-külön lehet eloszlást készíteni. Erős piros csatorna nem feltétlenül jelent teljesen vörös képet; a csatornák egymáshoz tartozása és a pixelek helye sem látszik a külön hisztogramokból."
    ]
  ],
  "0-8": [
    [
      "Széthúzás számolva",
      "Legkisebb érték 50, legnagyobb 150; 8 bitre s=255(r−50)/100. 100→127,5≈128. A hisztogram vízszintesen széthúzódik; az egyedi gyakoriság alapvetően nem változik, de kerekítés miatt összevonások lehetnek."
    ],
    [
      "Kiegyenlítés lépésről lépésre",
      "1. Számold meg a pixeleket. 2. Oszd el összes pixellel. 3. Kumuláld. 4. Szorozd L−1-gyel, kerekíts. Példa L=4, p=(0,25;0,5;0,25;0): C=(0,25;0,75;1;1); s≈(1,2,3,3). A leképezés monoton; a diszkrét eloszlás nem lesz feltétlenül egyenletes."
    ],
    [
      "Lokális változat",
      "Minden pixelhez a környezetének eloszlását használhatjuk. Az árnyékos terület saját kontrasztot kap, nem nyomja el a világos rész. Kisebb ablak több részletet emel ki, de növelheti a zajt és a számítási költséget."
    ],
    [
      "Illesztés / specifikáció",
      "Nem feltétlenül egyenletes eloszlást akarunk. A forrás kumulatív eloszlását egy kívánt hisztogram kumulatív inverzéhez igazítjuk: s=G⁻¹(T(r)). Pl. két különböző megvilágítású kép intenzitáseloszlását hasonlóvá alakítjuk."
    ]
  ],
  "1-0": [
    [
      "1D konvolúció – egyszerűen",
      "Az egyik sorozatot megfordítjuk és eltoljuk, a fedő értékeket összeszorozzuk, összegezzük. Példa f=[1,2], h=[3,4]: eredmény [3,10,8], mert 1·3, 1·4+2·3, 2·4. Ugyanez történik a polinomszorzás együtthatóinál."
    ],
    [
      "2D: egy 3×3 példa",
      "Maszk: minden elem 1/9. Környezet: [1,2,3;4,5,6;7,8,9]. Szorzás után összeg 45/9=5. Új középső pixel 5. Következő helyen újra kiszámoljuk az eredeti képből, nem a félig már módosítottból."
    ],
    [
      "Méret és perem",
      "Valid: csak ahol a kernel teljesen ráfér, kisebb eredmény. Same: a kép méretét tartjuk, kívül pótoljuk a mintákat. PAD: 0, EXTEND: szélső érték, WRAP: átcsomagolás másik oldalról. 0 padding sötét keretet okozhat, wrap hamis ismétlődést."
    ],
    [
      "Tulajdonságok és költség",
      "A konvolúció lineáris: két kép összegének szűrése ugyanaz, mint külön szűrni a képeket, majd összeadni őket. Kommutatív és asszociatív is a matematikai konvolúció. Nagy maszk számítása több szorzást igényel. Ha a maszk szeparálható, egy sorirányú és egy oszlopirányú műveletből ugyanazt az eredményt kapjuk, gyorsabban."
    ]
  ],
  "1-1": [
    [
      "Háromféle zaj az ábrán",
      "Só-bors: elszórt fekete és fehér szemcsék. Gauss: sok pixel kis, véletlen értékhibája, az egész képen szemcsézettség. Poisson: a detektált fotonok véletlen száma, az intenzitástól függ. Nem mindegyikre ugyanaz a jó megoldás."
    ],
    [
      "Az átlagoló maszk",
      "3×3 környezet 9 értékének átlaga. Az összes súly 1/9; 5×5 esetén 1/25. Egy konstans 100-as terület változatlan. Az izolált zajérték több környező pixelbe szivárog."
    ],
    [
      "Méret és kompromisszum",
      "Él két oldalán 0 és 255; az ablak mindkét oldalról tartalmaz mintát, átmeneti szürke értékek keletkeznek. Nagyobb maszk több zajt csillapít, de finom minták és kis tárgyak eltűnnek."
    ],
    [
      "Módosított átlagolás",
      "Csak akkor cseréljük ki a pixel értékét környezeti átlagára, ha |f−átlag|>T. Kicsi eltérésnél megtartjuk. Ez kevésbé változtatja meg a képet, de egy valódi él is átlépheti a küszöböt."
    ]
  ],
  "1-2": [
    [
      "Miért harang?",
      "A Gauss-maszk súlyai egy harang alakú függvényből származnak. A harang csúcsa középen van: a pixel saját értéke sokat számít, a távolabbi szomszédok egyre kevesebbet. A két dimenzióban ez egy harang alakú felszín, amely körül minden irányban ugyanúgy csökken a súly."
    ],
    [
      "Súlyozott átlag számolva",
      "Az [1,2,1]/4 maszk és [20,100,20] szomszédság: (20+200+20)/4=60. Egyszerű átlag 46,7. A Gauss jobban figyelembe veszi a középpontot."
    ],
    [
      "σ és maszkméret",
      "Nagy σ: laposabb, szélesebb harang, erősebb simítás. Kis σ: a középső súly dominál, kevésbé változik a kép. Gyakorlatban a végtelen Gauss-függvényt véges maszkra csonkoljuk és normalizáljuk."
    ],
    [
      "Szeparálhatóság",
      "G(x,y)=g(x)·g(y). Példa g=[1,2,1]/4 külső szorzata adja a 3×3 [1,2,1;2,4,2;1,2,1]/16 kernelt. Egy soron, majd egy oszlopon átlagolva ugyanaz a végeredmény, gyorsabban."
    ]
  ],
  "1-3": [
    [
      "Medián: rendezés",
      "[4,5,200,6,7] → [4,5,6,7,200] → 6. Nem számít, mennyire nagy a kiugró szám, amíg kisebbségben vannak a hibás értékek. Páros elemszámnál középső kettő átlaga a szokásos medián."
    ],
    [
      "Medián kontra átlag",
      "Egy éles fekete-fehér határt átlépő ablaknál a medián a többségi oldalt választja (0 vagy 255), míg átlag szürkével elmossa. Medián keskeny objektumokat és sarkokat is eltüntethet."
    ],
    [
      "Rank, erózió, dilatáció",
      "Rendezett lista k-adik értéke. Min: környezet legkisebb értéke (világos tárgy zsugorodik). Max: legnagyobb (világos tárgy nő). A szerkesztőelem alakja és mérete mondja meg, mely szomszédok számítanak."
    ],
    [
      "Nyitás – zárás – morfológiai szűrés",
      "Nyitás = min majd max: apró fehér pontok eltűnnek. Zárás = max majd min: kis sötét lyukak eltűnnek. A diasor morfológiai zajszűrése a négy műveletet egymás után használja: erózió, dilatáció, dilatáció, erózió. Egy nagy tárgy megközelítőleg visszakapja eredeti méretét, apró hibák nem."
    ]
  ],
  "1-4": [
    [
      "Miért pont, vonal, él?",
      "Egy apró izolált intenzitáskülönbség pont; hosszúkás hasonló pixelek vonal; két különböző régió határa él. Jellemződetektálás nem teljes szegmentálás: a talált pontokból még össze kell építeni az objektumot."
    ],
    [
      "Pontdetektor",
      "Tipikus maszk középen 8, minden szomszéd −1. Egy homogén 5-ös ablak eredménye 8·5−8·5=0. Ha középen 20 van, a válasz 160−40=120: izolált pont. Abszolút érték küszöbölhető."
    ],
    [
      "Vonaldetektor",
      "Irányfüggő lineáris maszk, például vízszintes vonalra a középső sor pozitív, felső/alsó sor negatív. Homogén területre zérus válasz. Más irányhoz másik maszk; több orientáció között a legnagyobb válasz alapján választunk."
    ],
    [
      "Élprofilok",
      "Lépcső: hirtelen váltás; rámpa: elmosott lépcső; tető: fokozatos emelkedés majd csökkenés; vonal: keskeny világos vagy sötét sáv; zaj: szabálytalan intenzitásugrássorozat. Deriváltalak alapján lehet megkülönböztetni."
    ]
  ],
  "1-5": [
    [
      "Első derivált képen",
      "1D-ben f'(x)≈f(x+1)−f(x). Ha egymás mellett 20 és 200 van, az eltérés 180. Két dimenzióban x- és y-irányú különbséget külön számolunk. Homogén tartományban mindkettő közel 0."
    ],
    [
      "Gradiens nagysága és szöge",
      "A Gx a vízszintes, a Gy a függőleges változás mértéke. A gradiens nagysága √(Gx²+Gy²), vagyis a két változást együtt nézzük; ha Gx=3 és Gy=4, a nagyság 5. Az atan2(Gy,Gx) a változás irányának szögét adja meg. Ha egy fotón függőleges határ van, a fényesség vízszintesen változik: a gradiens és az él egymásra merőleges."
    ],
    [
      "Roberts vs Prewitt vs Sobel",
      "Roberts 2×2 átlós különbség, gyors, zajérzékeny. Prewitt 3×3 (−1,0,1) oszlopok, a másik irányban transzponált. Sobel ugyanez súlyozott középső sorral/oszloppal (−2,0,2). Frei-Chen középen √2-t használ: jobb iránykiegyensúlyozás. Előjeles maszkok összege 0."
    ],
    [
      "Éltérkép előállítása",
      "Számíts Gx, Gy képet → nagyságot (és irányt) → válassz küszöböt. Erős változás fehér, gyenge fekete. Az eredmény vastag és zajos lehet; Canny következő lépései ezeket korrigálják."
    ]
  ],
  "1-6": [
    [
      "Első és második derivált",
      "1D jel [0,0,10,10,10]. Első különbségek [0,10,0,0]; második [10,−10,0]. A nagy első derivált jelzi az ugrást, második deriváltnál az előjelváltás az él helyére utal."
    ],
    [
      "Laplace-maszk",
      "4-szomszédos változat: [0,1,0;1,−4,1;0,1,0], vagy ennek negatívja. Homogén képen 0. 8-szomszédos változat: közép −8, minden más +1. A Laplace nem ad élirányt, csak összesített második deriváltat."
    ],
    [
      "Mexican hat – LoG",
      "Gauss simítás után második derivált. A LoG maszk középső része és a külső gyűrűje ellenkező előjelű. Ez egyetlen konvolúcióba összevonja a simítást és a Laplace operátort (asszociativitás). σ szabályozza, milyen részletekre érzékeny."
    ],
    [
      "Marr–Hildreth algoritmus",
      "1. Válassz σ-t. 2. Konvolválj LoG maszkkal. 3. Keresd a megfelelő erősségű előjelváltásokat. Kisebb σ: több finom, zajos él; nagyobb σ: fő kontúrok. A nullátmenetek nem mindig valódi határok."
    ]
  ],
  "1-7": [
    [
      "Laplace élesítés",
      "A sima régióban a Laplace nulla körüli, az éleknél nagy. Ha a maszk középső értéke negatív, az élesített kép gyakran f−c·∇²f. Ellenkező előjelű maszkkal összeadjuk. A cél a változások erősítése, nem bináris éltérkép."
    ],
    [
      "Unsharp masking számmal",
      "Egy pixel eredetileg 140, simított értéke 110. A részlet m=30; k=1 mellett új érték 170. Ha m=−20, a pixel sötétebbé válik. Ettől nő a lokális kontraszt az él két oldalán."
    ],
    [
      "High-boost",
      "f+k(f−g). k nagyobb értéke erősebb élesítést ad. Túlzott élesítés: halo/világos sáv a határok mellett, felerősített zaj, intenzitás-túlcsordulás. A végeredményt korlátozni kell."
    ],
    [
      "Felismerés",
      "Ha az eredeti fotó homályos, az eredmény kontúrjai élesebbek, de az objektumok megmaradnak, képélesítést látsz. Ha csak a kontúrok maradnak fekete háttéren, éldetektálás/felüláteresztés lehet."
    ]
  ],
  "1-8": [
    [
      "Canny három kritériuma",
      "Jó detektálás: ne legyen téves és kimaradt él. Pontos lokalizálás: az észlelt él a tényleges határra essen. Egyszeres észlelés: egy valódi élhez egyetlen vonal tartozzon, ne több vastag vagy széttartó válasz."
    ],
    [
      "Nemmaximum-elnyomás",
      "Egy 3 pixel vastag élsáv magnitúdói 20,100,40. A gradiens irányában szomszédokat összevetve csak 100 marad. A gyenge oldalválaszok 0-ra kerülnek. Így lesz a vastag élből vékony."
    ],
    [
      "Hiszterézis két küszöbbel",
      "T_low=30, T_high=80. 90 biztos él, 25 nem él. 50 csak akkor él, ha közvetlenül vagy gyenge pixelek láncán át kapcsolódik egy erős élhez. Iterálunk, amíg nincs új élpont. A megszakadt határ javul, önálló gyenge zaj kiesik."
    ],
    [
      "A DIASOR pontos Canny-leírása",
      "A 73. dia: Gauss-simításos skálatér, második derivált nullaátmenete a legnagyobb első derivált irányában, nemmaximum-elnyomás, hiszterézis, jellemző-szintézis. Gyakorlati Canny implementációk gyakran gradiensmagnitúdó maximumait keresik közvetlenül. Vizsgán a dia elemeit is említsd."
    ],
    [
      "Piramisszintek és szintézis",
      "A skálatér ugyanazt a jelet növekvő σ-val simítja; a piramis felbontást is csökkenthet. A jellemző-szintézis szinteken külön detektált éleket kombinál: a durvább skála lényeges többletét átvezetjük a végső reprezentációba."
    ]
  ],
  "1-9": [
    [
      "Hogyan képzeljük el?",
      "A kis négyzet ablakot valamennyivel eltoljuk. Sima területen minden eltolás kicsi változás, élen az éllel párhuzamos eltolás kicsi és merőleges nagy, sarokban bármelyik irány nagy."
    ],
    [
      "A struktúratenzor",
      "A Harris-detektor minden pixel környezetében vízszintes (Ix) és függőleges (Iy) intenzitásváltozásokat mér. Ezekből egy kis 2×2-es mátrixot, struktúratenzort állít össze. A két sajátérték azt jellemzi, mennyire erős a változás a két főirányban. Két nagy érték sarokra, egy nagy érték inkább élre utal."
    ],
    [
      "Döntés",
      "A Harris egyetlen sarkossági számba sűríti a mátrix adatait: R=det(M)−k·tr(M)². Az M az előző pontban említett mátrix, a det a determináns, a tr a főátló összege, k pedig egy beállított paraméter. A lényeg: nagy pozitív R sarokra, kicsi R sík területre, nagy negatív R élre utal."
    ],
    [
      "Végső térkép",
      "Minden pixel sarkosságát számítjuk, küszöböljük és lokális maximumokat tartunk meg. Sarokpontok egymásnak megfeleltethetők másik képen; képillesztés vagy követés."
    ]
  ],
  "2-0": [
    [
      "Komplex szám szemléletesen",
      "Egy komplex számnak valós és képzetes része van: a+bi, ahol i²=−1. Gondolj rá úgy, mint egy kétdimenziós nyílra: a hossza a hullám erősségét, a szöge a fázist (a hullám eltolását) tudja leírni. A Fourier-transzformáció számára ezért kényelmes jelölés."
    ],
    [
      "Euler-formula és egységgyökök",
      "Az e^(iθ)=cosθ+i sinθ formula azt köti össze, hogyan jelenik meg egy komplex szám szögként és szinusz-koszinusz hullámként. Az N-edik egységgyökök szabályosan elosztott pontok az egységkörön. Ezekből képezhetők a DFT hullámai."
    ],
    [
      "Mit jelent a bázis?",
      "Egy bázis olyan alapminták készlete, amelyekből megfelelő súlyokkal összeállítható a kép. A dián a vízszintes, függőleges és ferde csíkminták ilyen alapminták. A DFT a pixelekből kiszámolja a súlyokat, az IDFT ezekből újra összeállítja a képet."
    ],
    [
      "Frekvencia térben és időben",
      "Időbeli frekvencia: másodpercenkénti ciklusok. Képi/térbeli frekvencia: távolságegységenkénti ciklusok. Nagy homogén felület = alacsony frekvencia; sűrű csíkozás és éles változások = magas."
    ]
  ],
  "2-1": [
    [
      "DFT konkrét kis példa",
      "Képzelj el két pixelt 3 és 1 intenzitással. A két szám átlaga 2, az egyik ennél eggyel nagyobb, a másik eggyel kisebb. Az egyik alapminta egyszínű, a másik váltakozó. A DFT együtthatói együtt ezt a két tulajdonságot írják le, az IDFT pedig ezekből visszaadja a két eredeti számot."
    ],
    [
      "1D képletek jelentése",
      "A DFT képlete F(k)=Σ[n=0..N−1] f(n)e^(−i2πkn/N). Az f(n) az n-edik minta értéke, N a minták száma, k annak a frekvenciának az indexe, amelyet keresünk. Az F(k) eredmény azt tárolja, milyen erősen és milyen fázissal szerepel a k-adik hullám a jelben. Az IDFT ugyanezeket a hullámokat összeadja, és az eredeti mintákat kapjuk vissza."
    ],
    [
      "2D DFT",
      "Egy fotó két irányban változik, ezért a 2D DFT két frekvenciaindexet használ: F(u,v). Az u a vízszintes, a v a függőleges térbeli frekvenciát jelöli, M és N a képméretek. A képlet F(u,v)=ΣxΣy f(x,y)e^(−i2π(ux/M+vy/N)) azt számolja ki, mennyi van a fotóban az adott irányú és sűrűségű alapmintából. A számítást először sorokon, majd oszlopokon is elvégezhetjük."
    ],
    [
      "FFT gyorsítás",
      "A páros és páratlan indexű minták kisebb DFT-jét számoljuk, majd kombináljuk forgató tényezőkkel. Tipikusan 2-hatvány hosszra egyszerű. DFT O(N²), FFT O(N log₂N); N=1024-nél elméletileg ~1 millió kontra ~10 ezer nagyságrend. Nem új transzformáció."
    ]
  ],
  "2-2": [
    [
      "A DC és a középre tolás",
      "A DC-komponens az egyszínű alapmintához tartozik: a fotó átlagos világosságával függ össze. A szokásos DFT-tömbben F(0,0) a sarokban van; a megjelenítéshez gyakran középre rendezzük. Ezután a kis frekvenciák középen, a gyors intenzitásváltozásokhoz tartozó magasak távolabb láthatók."
    ],
    [
      "Magnitúdó és fázis",
      "A Fourier-együttható kétféle információt tartalmaz. A magnitúdó a hullám erőssége, a fázis azt jelzi, mennyire van eltolva a hullám. A logaritmikus megjelenítés a különböző erősségű frekvenciákat könnyebben láthatóvá teszi. Ha a fázist eldobnánk, a fotó tárgyainak elrendeződéséről is elvesztenénk információt."
    ],
    [
      "Mit látsz a Fourier-képen?",
      "Egy szinuszos rácsnak két, az origóra szimmetrikus csúcsa van (DC esetleg középen). A sűrűbb csíkozás csúcsai távolabb esnek. A csúcsok iránya a csíkokra merőleges; a kép élei a spektrumban merőleges vonalakat adhatnak."
    ],
    [
      "Tulajdonságok",
      "Linearitás: összeg transzformáltja a transzformáltak összege. Eltolás: fázist változtat, magnitúdót nem. Képi forgatás: spektrum ugyanúgy fordul. Skálázás: térben szélesebb mintázat frekvenciában szűkebb (folytonos esetben). Valós f esetén F(−u,−v)=F*(u,v)."
    ]
  ],
  "2-3": [
    [
      "Három lépés, mindig",
      "1. Fourier-transzformálod a képet. 2. A komplex spektrum minden pontját megszorzod H(u,v) maszkértékkel. 3. Inverz Fourier-transzformációval új képet kapsz. A maszk mérete egyezik a spektrummal; középre rendezés legyen következetes."
    ],
    [
      "Aluláteresztő",
      "H középen 1, távol 0. A lassú intenzitásváltozások maradnak, gyorsak eltűnnek: a kép elmosódik. Kisebb D₀ erősebb simítás, nagyobb D₀ kevésbé."
    ],
    [
      "Felüláteresztő",
      "Közép 0, külső rész 1. A DC és lassú változás eltűnik, élek és finom részletek maradnak. Ez önmagában nem feltétlenül élénk, teljes fotó; az eredetihez hozzáadva élesítés."
    ],
    [
      "Sávszűrők és ringing",
      "Sáváteresztő: csak egy gyűrű vagy kiválasztott tartomány; sávletiltó: csak egy tartományt vágunk ki. Az éles 0/1 határ frekvenciában hosszan oszcilláló képtérbeli választ eredményezhet, ezért az objektumhatár mellett mesterséges gyűrűk jelennek meg."
    ]
  ],
  "2-4": [
    [
      "Ideális szűrő",
      "Éles lépcső a D₀ határon. Könnyű definiálni és pontos frekvenciavágás, de ringing. D₀ a középtől mért sugár: kis D₀ → kevés megmaradt frekvencia, elmosódottabb kép."
    ],
    [
      "Butterworth",
      "A Butterworth H=1/(1+(D/D₀)^(2n)) képletében H a frekvencia átengedésének mértéke (0 és 1 között), D a spektrum közepétől mért távolság, D₀ a határfrekvencia, n pedig a meredekség. Nagyobb rendnél élesebb a vágás, kisebb rendnél fokozatosabb. Ez kompromisszum a pontos frekvenciaválasztás és az élek körüli hullámzás között."
    ],
    [
      "Gauss-aluláteresztő",
      "A Gauss aluláteresztő H=exp(−D²/(2D₀²)) úgy csillapítja a frekvenciákat, hogy a középponttól távolodva simán csökkenjen az átengedés. A D a középtől mért távolság, D₀ a szűrő szélessége. Nagyobb D₀ több részletet hagy meg. Az ideális szűrő éles vágásával ellentétben általában nincs erős mesterséges hullámzás."
    ],
    [
      "Komplementer felüláteresztés",
      "H_HP=1−H_LP. F·H_LP + F·H_HP=F. Inverz transzformáció lineáris: a simított és részletkép összege az eredeti."
    ]
  ],
  "2-5": [
    [
      "Miért pontok a periodikus zajból?",
      "Egy ismétlődő csíkminta közel szinuszos jel. Fourier elemzésben az energiája egy konkrét frekvenciához és annak szimmetrikus párjához koncentrálódik. A természetes kép többi információja sok frekvencián oszlik el."
    ],
    [
      "Notch szűrés menete",
      "1. A spektrumot középre rendezzük és log-magnitúdón megnézzük. 2. Megkeressük a szimmetrikus, nem kívánt csúcsokat. 3. A megfelelő helyek körül H=0 vagy fokozatos elnyomás, máshol H≈1. 4. Szorzás + IDFT."
    ],
    [
      "Miért szimmetrikusan?",
      "Valós input komplex spektruma konjugált szimmetriájú. Ha csak egyik oldalt nullázzuk, megsértjük ezt, az inverz kép komplex komponenseket tartalmazhat. Szimmetrikus maszk megőrzi a valós jelet."
    ],
    [
      "Nem minden zaj ilyen",
      "Só-bors vagy általános Gauss-zaj szélesen szétterülhet frekvenciában, nem biztos, hogy egy-két csúcsnál eltávolítható. A notch főként ismétlődő zavarokra alkalmas; túl erős elnyomás eredeti részleteket is töröl."
    ]
  ],
  "2-6": [
    [
      "A két művelet négy lépése",
      "Képtérbeli közvetlen konvolúció: g=f*h. Frekvenciatérben: F=DFT(f), H=DFT(h), G=F·H, g=IDFT(G). A két eredmény a megfelelő határfeltételek mellett ugyanaz. Nem ugyanaz, mint a képtérbeli egyszerű pixelenkénti szorzás."
    ],
    [
      "Körkörös vs lineáris",
      "DFT periodikusnak tekinti a véges tömböt. Körkörös konvolúcióban ami kilóg, átfordul a másik oldalra. Lineáris eredményhez 1D-ben legalább N+K−1 hosszra nullázzuk mindkét sorozatot, 2D-ben mindkét irányban, aztán a kívánt részt kivágjuk."
    ],
    [
      "Korrelációs tétel",
      "A keresztkorreláció frekvenciatérben az egyik transzformált komplex konjugáltjának és a másiknak a szorzata (a definíciótól függ, melyik a konjugált). Hasznos mintaillesztésnél, mert eltolásonként ad hasonlóságot."
    ],
    [
      "Mikor éri meg?",
      "3×3 kernel esetén többnyire közvetlen művelet gyorsabb; nagy kernel esetén FFT csökkentheti a költséget. Gaussnál szeparálhatóság is gyorsít."
    ]
  ],
  "2-7": [
    [
      "Dirac-delta, fésű, sinc",
      "A Dirac-delta egy matematikai ideális impulzus: egyetlen helyet jelöl. A Dirac-fésű sok ilyen impulzus szabályos időközönként vagy térbeli pozíciókban; ezzel írjuk le a mintavételi rácsot. A sinc egy olyan alapfüggvény, amelynek eltolt és súlyozott példányaiból ideális esetben újra összerakható a folytonos, mintavételezett jel."
    ],
    [
      "A spektrum ismétlődése",
      "Folytonos jel szorzása fésűvel → spektrum konvolúciója fésűvel. Ez ismételt F-másolatokat hoz létre, a mintavételi frekvencia távolságában. Ha távol vannak, ideális aluláteresztő kivágja az eredeti spektrumot. Ha összeérnek, az információ keveredik."
    ],
    [
      "A diasor Nyquist-definíciója és tétel",
      "Sávhatárolt jelben nincs egy bizonyos w határnál magasabb frekvencia. A diasor ezt a határt nevezi Nyquist-frekvenciának. A mintavételnek legalább kétszer olyan gyakran kell történnie, mint a leggyorsabb hullám ismétlődése: fs≥2w. A mintavételi távolság így Δx≤1/(2w). Ha nem teljesül, az eredeti jel és a hamis frekvenciák nem különíthetők el megbízhatóan."
    ],
    [
      "Számpélda",
      "w=5 Hz, Δt=0,1 s → fs=10 Hz, elméleti határ. Δt=0,05 s → fs=20 Hz, elegendő. Δt=0,2 s → fs=5 Hz, alámintavétel. Pontos rekonstruálás csak sávhatárolt jelre és ideális feltételekkel."
    ],
    [
      "Aliasing elkerülése",
      "Ritkítás előtt aluláteresztővel eltávolítjuk azokat a komponenseket, amelyek új rácson túl magas frekvenciák lennének. Ez szándékos részletvesztés, de megakadályozza a hamis mintázatok kialakulását. A mintavételi tétel nem a kvantálásról szól."
    ]
  ],
  "3-0": [
    [
      "Szegmentálás célja",
      "A kép diszjunkt régiókra osztása úgy, hogy együtt legyenek a homogén/hasonló pixelek; a képet lefedjük. Lehet bináris előtér-háttér vagy több címke. A gépi látásban ezt követi az alakleírás és osztályozás."
    ],
    [
      "Konfúziós mátrix",
      "A konfúziós mátrix négyféle esetet különít el. TP: megtalált valódi objektumpixel. TN: helyesen háttérnek jelölt pixel. FP: tévesen objektumnak jelölt háttérpixel. FN: kihagyott objektumpixel. A precision a találatok pontosságát, a recall a megtalált valódi objektum arányát, a specificity a helyesen megtalált háttér arányát, az accuracy az összes helyes döntés arányát méri."
    ],
    [
      "Miért nem elég accuracy?",
      "Ha egy 1000 pixeles képen mindössze 10 objektumpixel van, és a gép mindent háttérnek jelöl, még mindig 99% az accuracy. Pedig egyetlen objektumpixelt sem talált meg, így a recall nulla. Az átfedést vizsgáló Dice és Jaccard jobban jelzi ezt a hibát."
    ],
    [
      "Dice és Jaccard",
      "Dice=2·metszet/(A+B); Jaccard=metszet/unió. Tökéletes egyezés 1, diszjunkt pozitív régiók 0. A volumetrikus hasonlóság méretbeli egyezést, nem feltétlenül térbeli átfedést mér. Pl. két egyforma területű, különálló objektum VS=1, Dice=0."
    ]
  ],
  "3-1": [
    [
      "Globális küszöbölés",
      "Az egész képhez egy T. Jó, ha objektum és háttér jól elkülönülő intenzitású. A hisztogram két csúcsa között választhatunk határt. Olcsó, gyors, de nem érzékeli a helyi változó megvilágítást."
    ],
    [
      "p-edrészes küszöb",
      "Ha tudjuk, hogy a sötét betűk a lap kb. 10%-át foglalják el, a kumulatív hisztogramnál azt a T-t keressük, ahol elérjük a 10%-ot. A legalsó intenzitású pixelek lesznek előtér. Feltétel: helyes előzetes területarány."
    ],
    [
      "Adaptív vs dinamikus",
      "A diasor adaptív: részképekre külön küszöb, akár interpolációval. Dinamikus: minden helyhez T(x,y)=lokális átlag−C. Ha átlag 180 és C=15, T=165; sötét betű 130 alatta van. A lokális ablak mérete hatással van a részletekre."
    ],
    [
      "Otsu algoritmus",
      "Otsu minden lehetséges küszöbértéket kipróbál. Minden küszöb kettéosztja a hisztogramot: háttérre és előtérre. A variancia azt méri, mennyire különböznek egy csoporton belül az intenzitások. Otsu azt a küszöböt választja, ahol a csoportokon belüli szóródás (arányukkal súlyozva) a legkisebb. Ez egyenértékű azzal, hogy a két csoport közötti elkülönülést maximalizálja."
    ],
    [
      "Korlát",
      "Ugyanaz az intenzitás jelenthet két egymástól távoli objektumot, vagy egy objektum különböző részei eltérő intenzitásúak lehetnek. A puszta hisztogram nem tartalmaz helyet és összeköttetést."
    ]
  ],
  "3-2": [
    [
      "Él-korrekció",
      "Téves pozitív: ott jelöl élt, ahol nincs határ. Téves negatív: a valódi él kimarad. Élrelaxáció iteratív újraértékelés: izolált erős élt eldobhatunk, két erős közötti gyengét megtarthatunk. Élkapcsolás: közeli pontok hasonló gradiensirány/nagyság alapján összekötve."
    ],
    [
      "Hough: egyenes a paramétertérben",
      "Egy egyenes normálalakja ρ=x cosθ+y sinθ. Az x és y egy képkoordináta; θ az egyenesre merőleges irány szöge, ρ az origótól mért előjeles távolság. Egyetlen élpixelen sokféle egyenes haladhat át. A Hough-térben az összes ilyen lehetőséget görbeként ábrázoljuk; amikor több pixel ugyanarra az egyenesre szavaz, a görbéik találkoznak."
    ],
    [
      "Szavazás konkrétan",
      "Az élkép minden (x,y) pontjához végigpróbáljuk θ-t, kiszámítjuk ρ-t, növeljük A(ρ,θ) értékét. Három egy egyenesre eső pont görbéi közös helyen találkoznak. A maximumot választjuk, majd az egyenest visszarajzoljuk."
    ],
    [
      "Kör detektálása",
      "Ismeretlen középpont és sugár → 3D paramétertér (a,b,r). Ismert r esetén csak a,b; egy élpixel lehetséges középpontjai r sugarú kört alkotnak. Akkumulátor csúcsai jelzik a köröket. Zajos, részben szakadt alaknál is működhet, de sok paraméter lassít."
    ]
  ],
  "3-3": [
    [
      "Régiónövelés",
      "Seed: egy biztos kezdőpixel. Vizsgáljuk az aktuális régió szomszédait. Ha |I(pixel)−I(seed)|≤T vagy a régióátlaghoz képest elég hasonló, hozzáadjuk. Ismételjük, amíg nem bővül, majd következő magpont."
    ],
    [
      "4- és 8-szomszédság",
      "4: fel, le, bal, jobb. 8: átlók is. Két átlósan érintkező azonos pixel 8-szomszédságban összefügghet, 4-ben nem. Ez megváltoztathatja a szegmensek számát."
    ],
    [
      "Régióegyesítés",
      "Sok kicsi homogén régióból indulunk (túlszegmentálás). Szomszédos hasonló darabokat egyesítünk, amíg nincs alkalmas pár. Pl. átlagintenzitásuk eltérése ≤5. Kicsi elszigetelt régiókat utófeldolgozással szomszédba olvaszthatunk."
    ],
    [
      "Szétválasztás és split/merge",
      "A teljes kép egy régió. Ha nem homogén, négy részre bontjuk, a vegyes részeket ismét tovább. A négyes fa levelei elfogadott régiók. Szimpla split mesterséges négyzetes határokat adhat, ezért az azonos szomszédokat össze is vonjuk."
    ]
  ],
  "3-4": [
    [
      "Sablon csúsztatása",
      "Keresett objektum kicsi képe h. Minden lehetséges helyen összevetjük f megfelelő ablakával. A hasonlósági térkép megmutatja, hol a legjobb az illeszkedés. A maximum vagy minimum a használt mértéktől függ."
    ],
    [
      "Különbség alapú módszerek",
      "SAD=Σ|f−h|, SSD=Σ(f−h)², maximum abszolút eltérés: minél kisebb, annál jobb. Például [1,5,3] és [1,4,3] → SAD=1, SSD=1; ugyanez eltolva fényerőben már nagyobb hibát adhat."
    ],
    [
      "Korreláció és normálás",
      "Keresztkorrelációnál a sablon és a vizsgált képrészlet megfelelő pixelértékeinek szorzatait összegezzük. Nagy érték jó egyezést jelezhet, de a világos képrészletek felé torzíthat. A normalizált változat az átlagot és a szóródást is figyelembe veszi, ezért kevésbé függ a világosságtól és kontraszttól. Az eredmény −1 és 1 közötti, az 1 erős pozitív egyezés."
    ],
    [
      "Hierarchikus keresés",
      "Piramist használunk durvától finom felbontásig. Durva képen kevés pozíció, a csúcsok környezetében finomabban keresünk. Gyorsabb lehet, de túl agresszív kicsinyítésnél a kicsi minta eltűnhet. Eltolt sablont talál, forgatásra/méretre külön kezelés kell."
    ]
  ],
  "3-5": [
    [
      "Lánckód",
      "Kontúr egy kezdőpont és iránykódok sorozata. 4-es irány: vízszintes/függőleges; 8-as átlókat is tud. Eltolás-invariáns, mert az irányok ugyanazok maradnak. Az átlók hossza √2, az ortogonális lépés 1."
    ],
    [
      "Normalizálás",
      "Más kezdőpont ciklikus permutáció. Különbségkód: egymást követő irányok modulo 4 vagy 8 különbsége. Ciklikusan forgatjuk, míg a legkisebb számot kapjuk. Ez kezdőpontfüggetlen; 90° egész többszörös forgatására is invariáns lehet, de nem tetszőleges szögre/skálára."
    ],
    [
      "Kerület és terület",
      "A kerületet a kontúr lépéseinek hosszából becsüljük. A vízszintes és függőleges lépés hossza 1, az átlóé √2. Bináris objektum területe az előtérpixelek száma."
    ],
    [
      "Kompaktság és cirkularitás",
      "P²/A körnél 4π, négyzetnél 16; kisebb érték kompaktabb (a diasor definíciója). C=4πA/P² körnél 1, hosszúkás vagy csillag alaknál kisebb. 2×2 négyzet A=4,P=8: kompaktság 16, C≈0,785."
    ]
  ],
  "3-6": [
    [
      "Parametrikus határ és görbület",
      "Kontúr pontjait x(t), y(t) függvénnyel írjuk le. Csillagszerű objektumnál megfelelő belső pontból minden sugár egy külső határt ér, így r(θ) elegendő. Görbület κ=1/r (érintőkör sugara). Éles kanyarnál nagy, egyenesnél 0. Hajlítási energia a görbületnégyzet átlagához kapcsolódik."
    ],
    [
      "Befoglaló téglalap",
      "Minimális befoglaló téglalap, rektangularitás = objektumterület/téglalapterület. Ha 12 pixelnyi tárgy doboza 20 pixel, 0,6. Téglalapnál 1. A tengelyekkel párhuzamos és a forgatott minimális doboz eltérhet."
    ],
    [
      "Fő- és melléktengely",
      "A diasor geometriai definíciója: főtengely az alak belsejében futó leghosszabb szakasz, melléktengely az erre merőleges leghosszabb szakasz. Excentricitás definíció itt d1/d2; nagy érték hosszúkás alak. Momentum-alapú változat más skálázást használ (0–1)."
    ],
    [
      "Konvex burok",
      "Konvex alakzatban bármely két pontot összekötő szakasz bent van. A minimális konvex burok a tárgyat körülölelő legkisebb ilyen forma. A burok mínusz tárgy a konvex kiegészítés; bemélyedések hierarchiája konkavitási fát ad."
    ]
  ],
  "3-7": [
    [
      "Vetületek és törésköltség",
      "Bináris kép sorai/oszlopai mentén összeadjuk az egyeseket. Szövegben az oszlopösszeg 0 lehet két betű között. Törésköltség: adott vágás két oldalán ugyanabban a sorban lévő 1-1 pixelpárok száma; kisebb költségnél kevesebb összeköttetést vágunk el."
    ],
    [
      "Komponens és lyuk",
      "Összefüggő előtér-pixelek komponensek; háttérrel körülvett belső üregek lyukak. Euler-szám C−H. Két gyűrű: 2 komponens, 2 lyuk → 0. Egy teli korong és egy gyűrű: 2−1=1. Összefüggőségi konvenció számít."
    ],
    [
      "Szomszédsági fa",
      "Hierarchikusan leírhatja, melyik terület melyik másikba ágyazódik. A külső háttérben lehet egy objektum, azon belül lyuk, a lyukban sziget. Nem a pontos kontúrt, hanem a strukturális viszonyt rögzíti."
    ],
    [
      "Váz / medial axis",
      "A tárgy belső középvonala vagy -felülete. Képzeld el, hogy a határ egyszerre befelé halad, ahol a frontok találkoznak, vázpontok keletkeznek. Más megfogalmazás: maximális beírható körök középpontjai. Vékony reprezentáció, topológia és lokális szimmetria; zaj kis hamis ágakat okozhat."
    ]
  ],
  "3-8": [
    [
      "Nyers momentumok",
      "A nyers momentumok összegekkel írják le, hogyan helyezkednek el a kép pixelei. A képlet m_pq=Σx^p y^q f(x,y); x és y a pixel koordinátája, p és q a momentum rendjét meghatározó kitevők, f(x,y) a pixel értéke. Bináris objektumnál a nulladrendű m00 a terület (az előtérpixelek száma), az elsőrendű momentumok és a terület arányából kapjuk a súlypontot."
    ],
    [
      "Centrális és normalizált",
      "A centrális momentumoknál a koordinátákat nem a kép sarkától, hanem az objektum súlypontjától mérjük. Ezért ha az objektum elmozdul, a momentum nem változik. A normalizált centrális momentum ezen felül a méretváltozás hatását is csökkenti. A Hu-momentumok ezekből állnak össze úgy, hogy a forgatás hatását is kezeljék."
    ],
    [
      "Fourier-leíró",
      "A határ K pontja komplex érték: s(k)=x(k)+iy(k). DFT-jéből a(k) együtthatók. IDFT visszaállítja a kontúrt. Csak kevés együttható megtartása a nagy formát adja, finom élek/görbék elvesznek. Eltolás főként DC-t, méret az amplitúdókat, forgatás és kezdőpont a fázist módosítja."
    ],
    [
      "Invariancia és skálatér",
      "Invariáns: valamely transzformáció után ugyanaz az alakjellemző marad. Pl. a terület skálázásra nem invariáns, a cirkularitás igen (folytonos formán). Kontúr Gauss-simítása során az inflexiós pontok eltűnhetnek; skálatér leírja, mely alakrészlet mennyire tartós."
    ]
  ],
  "3-9": [
    [
      "Miért tömörítünk?",
      "Egy 1024×1024 24 bites RGB kép 3 145 728 byte. Nem azonos az adat és információ: ugyanaz az információ többféle kóddal tárolható. Tömörítési arány C=eredeti/tömörített; relatív redundancia R=1−1/C."
    ],
    [
      "A három redundancia",
      "Kódolási: rosszul megválasztott kódhosszak. Pixelek közti: szomszédok hasonlósága (delta, predikció). Pszichovizuális: az ember bizonyos különbségeket kevésbé észlel (veszteséges kvantálás). Veszteségmentesnél az első kettőt csökkentjük, precíz visszaállítás."
    ],
    [
      "Entrópia konkrétan",
      "Az entrópia azt fejezi ki, mennyire nehéz megjósolni a következő szimbólumot. Ha mindig ugyanaz az érték jön, nincs bizonytalanság, ezért az entrópia nulla. Ha minden érték ugyanolyan valószínű, nagyobb. H=−Σp log₂p: a p az egyes szimbólumok valószínűsége. Az entrópia megmutatja, milyen kicsi lehet ideális esetben az átlagos kódhossz."
    ],
    [
      "Kódhossz, torzítás",
      "Az átlagos kódhossz az egyes kódok hosszának valószínűséggel súlyozott átlaga. Az entrópia ennek elméleti alsó korlátja megfelelő egyértelműen dekódolható bináris kódnál. Veszteséges tömörítésnél az RMS az eredeti és visszaállított pixelek eltérését összegzi; az SNR azt mutatja, mekkora a hasznos jel a hibához képest."
    ]
  ],
  "3-10": [
    [
      "Huffman elv és prefix",
      "Gyakori szimbólumnak rövid bitminta, ritkának hosszabb. Prefixkód: egyik kód sem kezdete másiknak, így határoló nélkül dekódolható. Példa A:0, B:10, C:11; AABC → 001011."
    ],
    [
      "Delta és predikció",
      "100,101,103,103 → első abszolút érték 100, majd +1,+2,0. Dekódolás egymás után összead. Általános prediktív módszer korábbi pixel(ek)ből becslést készít, e=f−f̂ értéket kódol, dekódolás f=f̂+e. A kis hiba gyakran kevesebb bittel kódolható."
    ],
    [
      "Gray-kód és bitsík",
      "Szokásos bináris 3=011 és 4=100 három bitet változtat. Gray szomszédos számoknál egy bitet változtat; g=n XOR (n>>1). Pl. 3→010, 4→110. A Gray-kód önmagában nem csökkenti a bitméretet, de bitsík-reprezentációban hasznos lehet."
    ],
    [
      "Bináris kódolások",
      "CAC: nem átfedő blokk; tiszta fehér → 0, tiszta fekete → 10, vegyes → 11 + tartalom. WBS: csak fehér blokkra 0, másra 1 + tartalom. Négyes fa homogén régiókat levélként tárol, vegyeseket négy részre oszt."
    ],
    [
      "Futamhossz",
      "0001111000 → a nullafutammal kezdve [3,4,3]; ha a sor 1-gyel indul, az első nullafutam hossza 0. Jó nagy homogén tartományokra, rossz váltakozó 010101 esetén. A futamhosszak további entrópiakódolással tömöríthetők."
    ]
  ],
  "3-11": [
    [
      "Transzformációs kódolás",
      "Ablakot (általában blokkot) bázisminták kombinációjaként tárolunk. Walsh–Hadamard alapminták ±1, DCT koszinuszos. Pontos együtthatókkal visszaállítható; veszteség akkor lép fel, amikor eldobunk vagy kerekítünk. Kis képfrekvenciákban sok energia koncentrálódhat."
    ],
    [
      "Hogyan dobunk el információt?",
      "A transzformáció után a kép már alapminták súlyaival van leírva. A zónás maszk előre megadott helyeken tartja meg az együtthatókat, a küszöbös maszk a nagy értékeket hagyja meg. Bit-allokálásnál a fontosabb együtthatók több bitet kapnak. Kvantálásnál egy értéket elosztunk a kvantálótábla megfelelő számával és kerekítünk. Visszaolvasáskor visszaszorozzuk, de a kerekítés miatt az eredeti érték nem mindig áll vissza."
    ],
    [
      "JPEG – lépésenként",
      "1. Kép felbontása 8×8 blokkokra. 2. 8 bites intenzitásból −128. 3. 2D DCT (DC bal felső, magas frekvenciák távolabb). 4. Kvantálótábla alapján osztás/kerekítés. 5. Zigzag (alacsonytól magas frekvenciák felé), DC-delta, AC futamhossz és Huffman. Színes JPEG tipikusan YCbCr-re vált, krominancia ritkítás lehetséges."
    ],
    [
      "Számoljuk a veszteséget",
      "DCT-együttható 53, kvantálóérték 10 → round(5,3)=5. Dekódolva 5·10=50, nem 53. Egy kis együttható 3/10→0, teljesen eltűnik. Inverz DCT után az eredeti csak közelítés."
    ],
    [
      "Dekódolás, blokkosodás",
      "Dekódoláskor visszafejtjük a veszteségmentes kódokat, helyükre rakjuk a frekvencia-együtthatókat, visszaszorozzuk őket a kvantálótábla értékeivel, majd az inverz DCT-vel képpé alakítjuk a blokkokat. Erős tömörítésnél a külön feldolgozott blokkok szélén eltérések láthatók: ezt nevezzük blokkosodásnak. A kis blokkok jól kezelik a lokális változásokat, de a határaik láthatóvá válhatnak."
    ]
  ]
};
const extraPics = {
  "0-0": [
    "01-052"
  ],
  "0-1": [
    "03-083"
  ],
  "0-2": [
    "04-003",
    "04-043"
  ],
  "0-3": [
    "04-084"
  ],
  "0-4": [
    "05-017"
  ],
  "0-5": [
    "05-025",
    "05-031"
  ],
  "0-6": [
    "05-060"
  ],
  "0-7": [
    "06-007"
  ],
  "0-8": [
    "06-037",
    "06-064"
  ],
  "1-0": [
    "07-025",
    "07-028",
    "07-029",
    "07-030"
  ],
  "1-1": [
    "08-003",
    "08-014"
  ],
  "1-2": [
    "08-031"
  ],
  "1-3": [
    "08-054",
    "08-074"
  ],
  "1-4": [
    "09-011"
  ],
  "1-5": [
    "09-035",
    "09-041",
    "09-044",
    "09-056"
  ],
  "1-6": [
    "10-007",
    "10-011",
    "10-033"
  ],
  "1-7": [],
  "1-8": [
    "10-046",
    "10-074"
  ],
  "1-9": [
    "10-097",
    "10-100"
  ],
  "2-0": [],
  "2-1": [
    "13-028",
    "13-056"
  ],
  "2-2": [
    "13-063",
    "13-075",
    "13-078"
  ],
  "2-3": [
    "14-006"
  ],
  "2-4": [
    "14-022",
    "14-029",
    "14-025"
  ],
  "2-5": [],
  "2-6": [],
  "2-7": [
    "15-039",
    "15-045",
    "15-065"
  ],
  "3-0": [
    "11-024",
    "11-025"
  ],
  "3-1": [
    "11-058",
    "11-064"
  ],
  "3-2": [
    "12-021",
    "12-044"
  ],
  "3-3": [
    "12-064"
  ],
  "3-4": [
    "12-075",
    "12-084"
  ],
  "3-5": [
    "16-019",
    "16-035"
  ],
  "3-6": [
    "16-053",
    "16-057",
    "16-062"
  ],
  "3-7": [
    "16-069",
    "16-082"
  ],
  "3-8": [
    "16-091",
    "16-095"
  ],
  "3-9": [
    "17-012",
    "17-024"
  ],
  "3-10": [
    "17-070",
    "17-074",
    "17-089"
  ],
  "3-11": [
    "18-016",
    "18-025",
    "18-027",
    "18-043",
    "18-052"
  ]
};
