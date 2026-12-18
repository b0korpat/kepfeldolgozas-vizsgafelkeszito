const glossaryGroups = [
 [
  "Vizsgán előfordult és hozzá közvetlenül kapcsolódó témák",
  [
   [
    "Fourier-transzformáció (DFT)",
    "Csíkozott szinuszos bázisképek; az eredeti kép mellett középen világos, kifelé sötét spektrum.",
    "A képet térbeli frekvenciakomponensekre bontja."
   ],
   [
    "Inverz Fourier-transzformáció (IDFT)",
    "Spektrumból visszakapott fotó, illetve súlyozott bázisképek összege.",
    "A frekvencia-együtthatókból rekonstruálja a képet."
   ],
   [
    "Gyors Fourier-transzformáció (FFT)",
    "Pillangóháló, páros/páratlan indexű ágak; O(M log M) a DFT O(M²) helyett.",
    "Ugyanazt a DFT-t hatékonyabban számítja ki."
   ],
   [
    "Fourier-bázisképek",
    "Vízszintes, függőleges és ferde periodikus csíkok; eltérő sűrűségek.",
    "A kép különböző frekvenciájú és irányú építőelemei."
   ],
   [
    "Amplitúdó / magnitúdóspektrum",
    "Fekete háttérben fényes csúcsok; középen a DC a középre tolt spektrumban.",
    "A frekvenciakomponensek erősségét mutatja."
   ],
   [
    "Fázisspektrum",
    "Szemcsésnek tűnő fáziskép; fáziscsere után más fotó szerkezete látszik.",
    "A komponensek térbeli elhelyezkedéséhez, a kép szerkezetéhez ad információt."
   ],
   [
    "Konvolúciós tétel",
    "Gyümölcsös fotó * kis folt = elmosott fotó; alsó sorban spektrumok pontonkénti szorzása.",
    "A térbeli konvolúciót Fourier-térbeli szorzással helyettesíti (megfelelő peremkezeléssel)."
   ],
   [
    "Konvolúció",
    "Csúszó számmátrix; szomszédos pixelek súlyozott összege, f*g.",
    "Lokális szűrést valósít meg a megfordított maszk alkalmazásával."
   ],
   [
    "Toeplitz-mátrix (1D konvolúció)",
    "Azonos átlók menti elemek, eltolva ismétlődő sorok, háromszögletes nulla tartomány.",
    "A konvolúciót mátrix-vektor szorzássá alakítja."
   ],
   [
    "Korreláció",
    "f(x) ⊗ g(x) = konjugált, tükrözött f konvolúciója g-vel; eltolással változó csúcsok.",
    "Jelek hasonlóságát méri különböző eltolásoknál."
   ],
   [
    "Keresztkorreláció (2D)",
    "Kis tigrises minta, teljes fotó és a találati térképen fényes csúcs.",
    "A minta előfordulási helyét keresi egy képen."
   ],
   [
    "Normalizált keresztkorreláció",
    "Színes 3D találati felület vagy szürke találattérkép egy markáns maximummal.",
    "Fényesség- és skálakülönbségekre kevésbé érzékeny mintaegyezést mér."
   ],
   [
    "Korrelációs tétel",
    "Fourier-képek szorzása komplex konjugálttal, majd inverz transzformáció.",
    "A korrelációt hatékonyan frekvenciatérben számítja."
   ],
   [
    "Butterworth-felüláteresztő szűrő",
    "3D tölcsér, középen 0, széleken 1; eredményben élek és finom részletek.",
    "A lassú változásokat elnyomja, a magas frekvenciákat átengedi."
   ],
   [
    "Butterworth-aluláteresztő szűrő",
    "Lekerekített plató, a rend növelésével egyre meredekebb perem; elmosott fotó.",
    "A magas frekvenciák csillapításával simít; a rend az átmenet meredekségét szabályozza."
   ],
   [
    "Gauss-aluláteresztő frekvenciaszűrő",
    "Színes 3D harang vagy fekete alapon fokozatos fehér közép; elmosott betűk.",
    "Lágy frekvenciaátmenettel simít, az ideális vágásra jellemző gyűrűződés nélkül."
   ],
   [
    "Gauss-függvény",
    "1D szimmetrikus harang, 2D körszimmetrikus domb; σ változásával szélesedik.",
    "Súlyozást és skála-paramétert ad a simításhoz."
   ],
   [
    "Gauss-szűrés (képtér)",
    "Középen nagy, kifelé csökkenő pozitív maszksúlyok; lágyan elmosott kép.",
    "Súlyozott átlagolással csökkenti a zajt és az apró részleteket."
   ],
   [
    "Gauss-zaj",
    "Az egész fotón szórt, finom világos-sötét szemcsézettség; harang alakú zajhisztogram.",
    "Additív, normális eloszlású véletlen intenzitászajt modellez."
   ],
   [
    "Só-bors zaj",
    "Elszórt, feltűnően fekete és fehér pontok az eredeti fotón.",
    "Impulzusszerű hibás pixeleket modellez."
   ],
   [
    "Mediánszűrés",
    "Zajos fotóból eltűnnek a fekete-fehér pöttyök, az élek viszonylag épek.",
    "A szomszédság rendezett értékeinek középső elemével eltávolítja az impulzuszajt."
   ],
   [
    "Átlagszűrés",
    "3×3 egyforma 1/9 súly; a 90-es négyzet szélein 10,20,30… és elmosódás.",
    "Szomszédsági átlaggal simítja a képet, az éleket is tompítva."
   ],
   [
    "Laplace-operátor (Laplacian)",
    "∇²f, pozitív/negatív élsávok, középső együttható ±4 vagy ±8; a homogén rész nulla.",
    "A második térbeli deriválttal kiemeli az intenzitásváltozásokat."
   ],
   [
    "LoG (Laplacian of Gaussian)",
    "Mexikói kalap, középső csúcs és ellentétes előjelű gyűrű; ∇²(G*f)=(∇²G)*f.",
    "Gauss-simítást és Laplace-műveletet egyetlen konvolúcióban egyesít."
   ],
   [
    "Marr–Hildreth-éldetektor",
    "Sakktábla különböző σ értékkel, előjeles LoG-képek, majd vékony nullaátmeneti élképek.",
    "Simítás után a második derivált előjelváltásai alapján keres éleket."
   ],
   [
    "Canny-éldetektor",
    "Einstein-portré: simítás, gradiens, vastag majd vékony élek, végül összefüggő kontúrok.",
    "Zajszűrés, gradiens, nemmaximum-elnyomás és hiszterézis segítségével detektál éleket."
   ],
   [
    "Nemmaximum-elnyomás (NMS)",
    "A széles, szürke élsávból vékony vonal marad; a gradiensirány két szomszédját hasonlítják.",
    "A gradiens helyi maximumait megtartva vékonyítja az éleket."
   ],
   [
    "Hiszterézis-küszöbölés",
    "Két küszöb t₀,t₁; a gyenge, de erős élhez kapcsolódó szakasz megmarad.",
    "Összeköti a megbízható élszakaszokat és eldobja a magányos gyenge válaszokat."
   ],
   [
    "Gradiens (első derivált)",
    "fₓ és fᵧ előjeles képei, függőleges és vízszintes élek; nyilak merőlegesek az élre.",
    "Az intenzitásváltozás nagyságát és irányát méri."
   ],
   [
    "Harris/Plessey-sarokdetektor",
    "Kis ablak sík részen, élen és saroknál; saroknál minden irányú eltolás nagy eltérést ad.",
    "Két irányban jelentősen változó képpontokat keres."
   ],
   [
    "Whittaker–Shannon-mintavételezési tétel",
    "Sávhatárolt spektrum periodikus másolatai; elég sűrű mintánál nincs átfedés; Δx ≤ 1/(2w).",
    "Megadja az elvileg torzításmentes visszaállításhoz szükséges mintavételi sűrűséget."
   ],
   [
    "Sávhatárolt függvény",
    "Spektrum a ±w határokon kívül nulla.",
    "A jel maximális frekvenciáját határolja a mintavételezéshez."
   ],
   [
    "Aliasing (álcázás)",
    "Átfedő spektrummásolatok; ritka mintákból hamis, lassabb hullám.",
    "Az alulmintavételezésből eredő frekvencia-tévesztést írja le."
   ],
   [
    "Moiré-effektus",
    "Eltolt koncentrikus kék körök, átlós hullámok; csíkos ing új mintázata.",
    "Közeli periodikus minták találkozásából vagy mintavételi hibából eredő ál-mintázat."
   ],
   [
    "Ideális sávletiltó szűrő",
    "Fehér frekvenciamaszkon fekete körgyűrű; rácszajos holdfotó szűrés után.",
    "Egy kiválasztott frekvenciasáv elnyomásával távolít el periodikus zajt."
   ],
   [
    "Ideális aluláteresztő szűrő",
    "Éles szélű fehér korong fekete háttéren; elmosás, esetleg gyűrűződés.",
    "Egy határfrekvencia alatt átenged, felette mindent elnyom."
   ],
   [
    "Ideális felüláteresztő szűrő",
    "Fekete korong középen, fehér környezet; sötét képen világos részletek.",
    "A DC-t és az alacsony frekvenciákat eltávolítja."
   ],
   [
    "Gamma-korrekció",
    "Az átló fölötti/alatti hatványgörbe; monitoros szürkeátmenet előtte és utána.",
    "Nemlineárisan változtatja az intenzitásokat, illetve kompenzálja a kijelző válaszát."
   ],
   [
    "Normál hisztogram",
    "Rizsszemes kép melletti oszlopdiagram; x=intenzitás, y=gyakoriság.",
    "Megadja az egyes szürkeszintek előfordulási gyakoriságát."
   ],
   [
    "Akkumulált hisztogram (CDF)",
    "Egymásra rakódó színes oszlopok; monoton nemcsökkenő görbe, normalizálva 1-ben végződik.",
    "Az adott intenzitásig összegzi a gyakoriságokat."
   ],
   [
    "Hisztogram-kiegyenlítés",
    "Eredeti és új intenzitás-táblázat; a CDF meredek részei nagyobb kimeneti tartományt kapnak.",
    "Kumulatív gyakoriságok alapján javítja a kontrasztot."
   ],
   [
    "Lokális hisztogram-kiegyenlítés",
    "Öt sötét négyzet: középen globális HK, jobb szélen 7×7-es helyi HK, világosabb belső részek.",
    "Mozgó ablak helyi CDF-jével hangsúlyozza a kis területek tónuseltéréseit."
   ],
   [
    "Lokális hisztogram",
    "Egy fotó két kijelölt régiója mellett külön oszlopdiagram.",
    "Kizárólag a kijelölt képrész intenzitáseloszlását méri."
   ],
   [
    "Kvantálás",
    "Folytonos jel egyre durvább lépcsői; 32,16,8 szint vagy csökkentett színpaletta.",
    "Véges számú megengedett értékre kerekíti a mért intenzitást vagy színt."
   ],
   [
    "Dithering",
    "Macskafotó 16 színnel: sávos helyett szemcsés, de finomabbnak látszó átmenet.",
    "Elosztott kvantálási hibával kevésbé feltűnővé teszi a hamis kontúrokat."
   ],
   [
    "Bitsíkkiemelés",
    "Bankjegy és 8 fekete-fehér kép; a magas helyiértékű biteken felismerhető szerkezet.",
    "A pixel bináris értékének egyes bitjeit külön képekben ábrázolja."
   ],
   [
    "Gray-kód",
    "Gyermekfotó mellett bináris és Gray-bitsíkok; eltérő homogén régiók.",
    "Egymást követő kódszavaknál egyetlen bit változásával csökkenti az átmeneteket."
   ],
   [
    "Entrópia (Shannon)",
    "H = −Σp log₂p; valószínűségek táblázata, egyenletes eloszlásnál maximum.",
    "Egy forrás szimbólumonkénti átlagos információtartalmát méri."
   ],
   [
    "Shannon-féle kódolási tétel",
    "Entrópia és átlagos kódhossz összevetése; H mint elméleti alsó határ.",
    "Megadja a veszteségmentes kódolás átlagos kódhosszának elméleti alsó határát."
   ],
   [
    "DCT (diszkrét koszinusztranszformáció)",
    "4×4 vagy 8×8 koszinuszos, szürke csíkos bázisképek; bal felül konstans DC.",
    "Valós koszinuszos együtthatókba koncentrálja a kép energiáját tömörítéshez."
   ],
   [
    "Szegmentálás jósága (TP,TN,FP,FN)",
    "Sárga háttér, kék átfedés, zöld és piros többlet/hiány a két maszk között.",
    "Referencia alapján méri a szegmentálás helyes és hibás képpontjait."
   ],
   [
    "Dinamikus (lokális) küszöbölés",
    "Egyenetlenül megvilágított szöveg; globális változat olvashatatlan, helyi változat olvasható; k=7,C=7.",
    "Minden pixelhez a környezetéből számít saját küszöbértéket."
   ],
   [
    "Otsu-módszer",
    "T=0…5 próbaküszöbök, két osztály hisztogramjai, átlagai és varianciái.",
    "Automatikusan választ küszöböt az osztályok közötti variancia maximalizálásával."
   ],
   [
    "Hough-transzformáció (kör)",
    "Képtérben pontok; a 3D (a,b,r) Hough-térben kúpok, közös metszés.",
    "Szavazással meghatározza a kör középpontját és sugarát."
   ],
   [
    "Csillagszerű objektum",
    "Zöld szabálytalan alak, belső kék pontból sugarak a határig, minden irányban egy kilépés.",
    "Olyan alak leírása, amely egy belső pontból minden határpontja felé belátható."
   ],
   [
    "Konkavitási fa",
    "Konvex burok és az eredeti alak közti bemélyedések, majd azok rekurzív faábrája.",
    "Hierarchikusan leírja a nem konvex alakok bemélyedéseit."
   ],
   [
    "Hu-invariáns momentumok",
    "φ₁…φ₇ táblázat eredeti, elforgatott, eltolt, átméretezett alakokhoz.",
    "Eltolás-, méret- és forgatásinvariáns alakjellemzőket ad; tükrözésnél a hetedik előjele változhat."
   ],
   [
    "Fourier-alakleírás",
    "Alak kontúrja, komplex kontúrjel és különböző számú együtthatóval visszaépített alak.",
    "A határvonal periodikus jelének Fourier-együtthatóival reprezentál alakot."
   ],
   [
    "Lánckód (chain code)",
    "Rácsvonalas kontúr, 4 vagy 8 irányt jelölő nyilak és számsor.",
    "A határ menti elemi elmozdulásokkal kódolja a kontúrt."
   ],
   [
    "Törésköltség (break cost)",
    "Betűket függőleges vonalakkal vágó ábra; alul a vágott kapcsolatok számát mutató görbe.",
    "A karakterek szétválasztásához olyan vágási helyet keres, ahol kevés kapcsolat szakad."
   ],
   [
    "PET (pozitronemissziós tomográfia)",
    "Gyűrűs berendezés vagy a radioaktív jelölő eloszlását mutató funkcionális metszet; önmagában a készülék nem döntő.",
    "Annihilációból származó gammafotonok érzékelésével funkcionális képet készít."
   ],
   [
    "Walsh–Hadamard-transzformáció",
    "Fekete-fehér, négyszögletes ±1 bázisminták, nem sima szinuszos átmenet.",
    "Ortogonalitáson alapuló, egyszerű összeadás-kivonás jellegű transzformáció."
   ],
   [
    "RLE / futamhossz-kódolás",
    "Ismétlődő pixelek (pl. 00000111) → érték–hossz párok vagy váltakozó futamhosszak.",
    "Az azonos értékek összefüggő futamait tömören tárolja."
   ],
   [
    "Zónás maszk",
    "DCT együtthatómátrix bal felső része 1, előre meghatározott többi hely 0.",
    "Fix frekvenciazónában lévő együtthatókat tart meg."
   ],
   [
    "Küszöbös maszk",
    "Együtthatómátrixban szabálytalanul szétszórt 1-esek a nagy abszolút értékek helyén.",
    "Az értékük alapján jelentős együtthatókat tartja meg."
   ],
   [
    "Bit-allokációs maszk",
    "Mátrixban 0,1,2… bitszámok; gyakran bal felül nagyobb bitmélység.",
    "A fontosabb együtthatókra több kódolási bitet oszt."
   ],
   [
    "Kerület / terület lánckódból",
    "4/8 irányú kontúrlépések; 8-as lánckódnál trapézokra bontott terület.",
    "A kódolt határból geometriai méreteket számít."
   ],
   [
    "Autokorreláció",
    "Ugyanaz a jel kétszer, a korreláció szimmetrikus, nullánál erős csúcs.",
    "Periodicitást és a jel önmagával való hasonlóságát vizsgálja."
   ],
   [
    "DC-komponens",
    "Középre tolt spektrum legközépső pontja, konstans Fourier-bázis.",
    "A kép átlagos intenzitásához tartozó nulla frekvenciát adja."
   ]
  ]
 ],
 [
  "További vizsgaanyag – a fenti után",
  [
   [
    "DFT mátrix-reprezentáció",
    "Komplex egységgyökök hatványaiból álló négyzetes mátrix; M=2,4,8.",
    "A diszkrét Fourier-transzformációt lineáris mátrixszorzással írja le."
   ],
   [
    "Frekvenciaspektrum középre tolása",
    "Ugyanaz a spektrum a sarkokban vagy középen lévő fényes DC-csúccsal.",
    "Megkönnyíti az alacsony és magas frekvenciák vizuális elkülönítését."
   ],
   [
    "Szeparálhatóság",
    "2D művelet helyett két 1D művelet: sorok, majd oszlopok.",
    "A 2D DFT vagy bizonyos szűrők számítását egyszerűsíti."
   ],
   [
    "Dirac-delta",
    "Egyetlen nyíl/impulzus; konvolúcióban a jel változatlan vagy eltolt.",
    "Ideális impulzusként modellezi a mintavételt és az eltolást."
   ],
   [
    "Dirac-fésű / Dirac-kefe",
    "Egyenletes nyilak sorozata, 2D-ben pontrács; Fourier-képben is periodikus rács.",
    "A szabályos mintavételt matematikailag modellezi."
   ],
   [
    "Sinc-függvény",
    "Nagy központi maximum, váltakozó előjelű lecsengő hullámok.",
    "Ideális sávhatárolt jel visszaállításának interpolációs függvénye."
   ],
   [
    "Dobozfüggvény",
    "Téglalap alakú, éles szélű függvény; Fourier-párja sinc.",
    "A frekvenciaspektrum egy kiválasztott tartományát engedi át."
   ],
   [
    "Nyquist-határ",
    "Két minta egy leggyorsabb periódusra; spektrummásolatok éppen összeérnek.",
    "Az aliasing nélküli mintavételezés kritikus frekvenciahatára."
   ],
   [
    "Anti-aliasing",
    "Ritkítás előtti simítás; kevesebb hamis csík és recés kontúr.",
    "Az új mintavételi sűrűséghez túl magas frekvenciákat előzetesen csillapítja."
   ],
   [
    "Notch szűrés",
    "A spektrumon szimmetrikus fényes zajcsúcsok helyén kis sötét lyukak.",
    "Célzottan eltávolít meghatározott periodikus zajkomponenseket."
   ],
   [
    "Sáváteresztő szűrő",
    "Fekete maszkon világos körgyűrű.",
    "Csak egy kiválasztott frekvenciasávot enged át."
   ],
   [
    "Gauss-felüláteresztő szűrő",
    "Sima, mély középső völgy, fokozatosan magasodó szélek.",
    "Lágy átmenettel nyomja el a lassú változásokat."
   ],
   [
    "Gyűrűződés (ringing)",
    "Éles határ mellett mesterséges, párhuzamos vagy koncentrikus hullámok.",
    "A hirtelen frekvenciavágás jellegzetes mellékhatása."
   ],
   [
    "Uniform mintavételezés",
    "Egyforma távolságú pixelek, szabályos rács.",
    "Egyenletes térbeli pozíciókban vesz mintákat."
   ],
   [
    "Adaptív mintavételezés",
    "Részletgazdag részen sűrűbb, homogén részen ritkább mintapontok.",
    "A helyi képrészletekhez igazítja a mintavétel sűrűségét."
   ],
   [
    "Megszaladás (overflow)",
    "Túl nagy érték után az intenzitás váratlanul visszaugrik a skála elejére.",
    "A numerikus ábrázolási tartomány túllépésének hibája."
   ],
   [
    "Uniform kvantálás",
    "Egyenlő szélességű intenzitási intervallumok vagy szabályos színtércellák.",
    "Azonos lépésközzel osztja fel az értéktartományt."
   ],
   [
    "Nem uniform kvantálás",
    "Eltérő szélességű intervallumok; sűrűbb szintek a gyakori színek közelében.",
    "A szinteket a jel vagy a színek eloszlásához igazítja."
   ],
   [
    "Hamis kontúr",
    "Sima égbolt/arc helyett látható szürke vagy színes lépcsők, sávhatárok.",
    "A túl kevés kvantálási szintből származó mesterséges határ."
   ],
   [
    "Halftone",
    "Eltérő lokális sűrűségű vagy méretű fekete-fehér pontok.",
    "Kevés tényleges színnel különböző árnyalatok érzetét kelti."
   ],
   [
    "Digitális kép",
    "Sor-oszlopos pixeltömb, f(x,y), egy-egy szám vagy színvektor.",
    "Diszkrét térbeli minták és diszkrét értékek tárolása."
   ],
   [
    "Bináris kép",
    "Csak fekete-fehér (0/1) alakok vagy maszkok.",
    "Két lehetséges állapotot tárol pixelenként."
   ],
   [
    "Szürkeárnyalatos kép",
    "Fekete–fehér közötti tónusok, egyetlen intenzitástömb.",
    "Egy intenzitásértékkel ábrázolja az egyes pixeleket."
   ],
   [
    "RGB-kép",
    "Három külön R,G,B szürke csatorna vagy belőlük összerakott színes kép.",
    "Három csatornával adja meg a pixel színét."
   ],
   [
    "Indexelt (palettás) kép",
    "Számindexekből álló rács és külön színtábla.",
    "A színsorszámok tárolásával közös palettából állítja elő a színeket."
   ],
   [
    "Voxel / 3D kép",
    "Szeletek vagy kis térfogati kockák egymáson.",
    "A térbeli mérési értékeket három koordinátával tárolja."
   ],
   [
    "CT (komputertomográfia)",
    "Szürke anatómiai metszetek, csont általában világos; elnyelési skála.",
    "Röntgenelnyelésből keresztmetszeti anatómiai képet rekonstruál."
   ],
   [
    "MRI",
    "Különféle szöveti kontrasztú anatómiai metszetek; a megjelenés felvételfüggő.",
    "Mágneses tér és rádiófrekvenciás jelek segítségével alkot képet."
   ],
   [
    "Álszínezés",
    "Szürke vagy hőmérsékleti adatból szivárványszínű térkép, jelmagyarázattal.",
    "Intenzitáshoz mesterséges színt rendel az eltérések kiemelésére."
   ],
   [
    "Pontoperáció",
    "Régi intenzitás → új intenzitás grafikon vagy táblázat, a szomszédoktól függetlenül.",
    "Azonos leképezéssel pixelenként módosítja a képet."
   ],
   [
    "LUT (lookup table)",
    "Régi pixelkódhoz rendelt új értékek táblázata.",
    "Előre kiszámított értékekkel gyorsítja a pontoperációt."
   ],
   [
    "Negatív / inverzió",
    "Fekete-fehér felcserélődik; csökkenő átló; s=255−r.",
    "Megfordítja az intenzitásskálát."
   ],
   [
    "Fényességállítás",
    "Az átló fel vagy le tolódik; a széleken levágás lehet.",
    "Konstans hozzáadásával vagy kivonásával világosít/sötétít."
   ],
   [
    "Logaritmikus leképezés",
    "A sötét értékeknél meredek, a világosaknál ellaposodó görbe.",
    "Kiemeli a kis intenzitások különbségeit, a nagyokat összenyomja."
   ],
   [
    "Kontraszt széthúzása",
    "Szűk hisztogram szélesebbé válik; min→0, max→255, vagy S-alakú tónusgörbe.",
    "Nagyobb intenzitástartományba képezi a tónusokat."
   ],
   [
    "Hisztogram-illesztés (specifikáció)",
    "Bemeneti és célhisztogram, átalakítás után a kimenet a célhoz közelít.",
    "Egy meghatározott eloszlásra illeszti az intenzitásokat."
   ],
   [
    "Normalizált hisztogram",
    "Oszlopok gyakoriság helyett arányban; összegük 1.",
    "Méretfüggetlen intenzitás-eloszlást ad."
   ],
   [
    "RGB-hisztogram",
    "Három külön színes eloszlásgrafikon R,G,B szerint.",
    "Az egyes színcsatornák tónuseloszlását mutatja."
   ],
   [
    "Maszkolás",
    "Eredeti fotó × fekete-fehér maszk = kiválasztott képrész.",
    "A kijelölt régió pixeleit megőrzi, a többit eltakarja."
   ],
   [
    "Alpha-blending",
    "Két kép áttetsző, egymásra fektetett változata.",
    "Az A és B képet α illetve 1−α arányban keveri."
   ],
   [
    "Regisztráció",
    "Két elcsúszott/elforgatott felvétel, majd fedésbe igazított objektumok.",
    "Az azonos valós pontokat azonos képkoordinátára igazítja."
   ],
   [
    "Képkivonás",
    "Két egymást követő kamerakép különbségében a mozgó tárgy látszik.",
    "Az egymáshoz igazított felvételek változásait emeli ki."
   ],
   [
    "Képátlagolás",
    "Több zajos felvétel → tisztább, azonos szerkezetű kép.",
    "Több regisztrált kép átlagával csökkenti a véletlen zajt."
   ],
   [
    "Lokális művelet",
    "Mozgó ablak a képen, középső pixel új értéke.",
    "A szomszédság alapján számít új pixelértéket."
   ],
   [
    "Globális művelet",
    "A teljes kép vagy teljes hisztogram felhasználása.",
    "Az egész kép információjára épít (pl. Fourier-transzformáció)."
   ],
   [
    "Szegmentálás",
    "Eredeti fotó mellett színes régiók vagy bináris objektummaszk.",
    "Összetartozó képrészekre bontja a képet."
   ],
   [
    "Globális / egyszerű küszöbölés",
    "Hisztogramon egy T határ, az eredmény bináris sziluett.",
    "Egyetlen intenzitásküszöbbel választja szét a pixeleket."
   ],
   [
    "Sávos küszöbölés",
    "Két küszöb között fehér, kívül fekete eredmény.",
    "Kiválasztja egy intenzitásintervallum pixeleit."
   ],
   [
    "Többsávos küszöbölés",
    "Több intenzitáshatár, eltérő szürke vagy színes címkék.",
    "Több osztályra osztja az intenzitásokat."
   ],
   [
    "Kitakaró küszöbölés",
    "Csak egy kiválasztott intenzitási sáv változik konstansra; másutt eredeti tónus.",
    "Egy tartományt elfed a többi érték megtartásával."
   ],
   [
    "Adaptív küszöbölés",
    "A képet részterületekre osztják; eltérő küszöbök a sötét és világos blokkokhoz.",
    "A helyi megvilágításhoz igazítja a területenkénti küszöböt."
   ],
   [
    "p-edrészes küszöbölés",
    "Hisztogramon olyan T, amely az előírt pixelarányt választja ki.",
    "Az előtér ismert/becsült területarányából állítja be a küszöböt."
   ],
   [
    "Rank-szűrő",
    "A maszk alatti intenzitások rendezve, egy adott sorszámú elem kiválasztva.",
    "Rendezésen alapuló nemlineáris szűrést végez."
   ],
   [
    "Súlyozott medián",
    "A szomszédok értékei eltérő gyakorisággal szerepelnek a rendezésben.",
    "A mediánra gyakorolt hatást súlyokkal szabályozza."
   ],
   [
    "Dilatáció (maximumszűrő)",
    "Világos objektum megvastagszik, apró fekete lyukak zsugorodnak.",
    "A világos előteret a strukturáló elemmel kiterjeszti."
   ],
   [
    "Erózió (minimumszűrő)",
    "Világos objektum elvékonyodik, apró fehér foltok eltűnnek.",
    "A világos előteret a strukturáló elemmel zsugorítja."
   ],
   [
    "Morfológiai nyitás",
    "Erózió majd dilatáció; apró előtérfoltok eltűnnek.",
    "Eltávolítja a kicsi világos alakzatokat, a nagyokat közel megőrzi."
   ],
   [
    "Morfológiai zárás",
    "Dilatáció majd erózió; szűk rések, apró sötét lyukak bezáródnak.",
    "Összezárja a közeli előtérrészeket és kitölti a kis réseket."
   ],
   [
    "Strukturáló elem",
    "Kis kereszt, négyzet vagy korong egy bináris alak fölött.",
    "Megadja a morfológiai művelet alakját és környezetét."
   ],
   [
    "Pontdetektálás",
    "Egy kiugró pont a homogén háttérben; középen nagy, körötte negatív maszksúly.",
    "Izolált intenzitáskiugrásokat keres."
   ],
   [
    "Vonaldetektálás",
    "Külön maszkok vízszintes, függőleges, ±45° vonalakra.",
    "Meghatározott irányú vékony vonalakat emel ki."
   ],
   [
    "Élprofil",
    "Lépcső, lejtő vagy vékony vonal intenzitásmetszete; deriváltcsúcs.",
    "Az intenzitásváltozás helyét és alakját jellemzi."
   ],
   [
    "Roberts-operátor",
    "Két 2×2-es átlós különbségi maszk.",
    "Elsőrendű deriválást közelít kis környezetben."
   ],
   [
    "Prewitt-operátor",
    "Két 3×3-as maszk, −1,0,+1 sorok vagy oszlopok.",
    "A vízszintes és függőleges gradienst becsüli."
   ],
   [
    "Sobel-operátor",
    "3×3-as deriváló maszk, középső sor/oszlop kétszeres súlyú.",
    "A gradienst enyhe irányfüggetlenebb simítással közelíti."
   ],
   [
    "Scharr-operátor",
    "Sobelhez hasonló maszk, jellemzően 3 és 10 súlyok.",
    "A diszkrét gradiens forgásirány szerinti pontosságát javítja."
   ],
   [
    "Iránytű-operátorok (Kirsch, Robinson, Prewitt)",
    "Nyolc elforgatott 3×3-as maszk, legnagyobb irányválasz kiválasztása.",
    "Az él irányát és erősségét több irány kipróbálásával becsüli."
   ],
   [
    "Frei–Chen-operátor",
    "3×3-as maszkokban √2 súlyok, külön irányválaszok.",
    "A gradiens és egyéb lokális jellemzők irányfüggését kezeli."
   ],
   [
    "Nullaátmenet (zero crossing)",
    "Előjeles deriváltgörbe a nulla vonalon áthalad, pozitív és negatív szomszédok.",
    "A második derivált jele alapján kijelöli az él helyét."
   ],
   [
    "Unsharp masking",
    "Eredeti mínusz elmosott kép = részletmaszk; ezt visszaadják.",
    "Kiemeli a gyors intenzitásváltozásokat és élesíti a fotót."
   ],
   [
    "High-boost élesítés",
    "Eredeti kép súlyozott összege a részletmaszkkal; erősebb kontúrok.",
    "Az élesítés erősségét az eredeti/részlet arányával szabályozza."
   ],
   [
    "Skálatér",
    "Ugyanaz a jel vagy kép több σ értéknél, egyre kevesebb apró jellemzővel.",
    "Különböző méretű struktúrákat több simítási skálán vizsgál."
   ],
   [
    "Gauss-piramis / képpiramis",
    "Egyre kisebb, simított képek egymás fölött.",
    "Többfelbontású reprezentációt ad a gyors kereséshez és elemzéshez."
   ],
   [
    "Moravec-sarokdetektor",
    "Egy kis ablak több diszkrét irányban eltolva; a sarok minden tesztelt irányban változik.",
    "Lokális eltolási különbségekkel keres sarokpontokat."
   ],
   [
    "Struktúratenzor",
    "2×2-es mátrix, két sajátérték; mindkettő nagy a saroknál.",
    "A helyi intenzitásváltozás két fő irányát jellemzi."
   ],
   [
    "Él-alapú szegmentálás",
    "Éltérkép töredékes vonalaiból összekötött zárt körvonal.",
    "A határvonalakból különíti el az objektumokat."
   ],
   [
    "Él-kapcsolás / él-korrekció",
    "Megszakított élrészletek összefűzése, apró ágak eltávolítása.",
    "A töredékes éltérképből összefüggőbb kontúrokat készít."
   ],
   [
    "Élrelaxáció",
    "Szomszédos élirányok és pontok iteratívan erősödnek vagy gyengülnek.",
    "A helyi él-kompatibilitás alapján javítja az éltérképet."
   ],
   [
    "Hough-transzformáció (egyenes)",
    "Képpontok a képtérben; ρ–θ térben metsző szinuszgörbék.",
    "A paramétertér szavazási maximumából egyeneseket detektál."
   ],
   [
    "Régiónövelés (region growing)",
    "Magpontból fokozatosan terjedő színes terület a hasonló szomszédok felé.",
    "Hasonlósági feltétel szerint épít összefüggő régiókat."
   ],
   [
    "Régióegyesítés",
    "Kis foltok határainak eltűnése, hasonló szomszédos területek összeolvadnak.",
    "Egységesebb, nagyobb régiókat képez."
   ],
   [
    "Régiószétválasztás (split)",
    "Nagy négyzetből négy kisebb, heterogén részek további osztása.",
    "A nem homogén régiókat kisebb homogén részekre bontja."
   ],
   [
    "Split and merge",
    "Négyfa jellegű felosztás, majd szomszédos azonos régiók összevonása.",
    "Szétválasztással és egyesítéssel alakít ki egységes régiókat."
   ],
   [
    "Mintaillesztés (template matching)",
    "Kis sablon csúszik a nagy képen, találati térkép csúcsai a mintáknál.",
    "Ismert alakzatot vagy részletet lokalizál a képen."
   ],
   [
    "SAD/SSD illesztési kritérium",
    "Kis minta és képrész különbségei; minimum a jó egyezésnél.",
    "Abszolút vagy négyzetes különbségek összegével mér eltérést."
   ],
   [
    "Hierarchikus illesztés",
    "Kis felbontású képen durva találat, nagyobb felbontáson finomítás.",
    "Képpiramis használatával gyorsítja a keresést."
   ],
   [
    "Dice-együttható",
    "Két egymásra helyezett maszk közös területe; 0 és 1 közti érték.",
    "Kétszeres átfedést viszonyít a két maszk összterületéhez."
   ],
   [
    "Jaccard-index / IoU",
    "Két átfedő alak metszete és uniója.",
    "A metszet és unió arányával méri a szegmentáció egyezését."
   ],
   [
    "Precision / recall",
    "TP, FP, FN felosztás; két külön pontossági arány.",
    "A pozitív találatok helyességét és a valódi objektum lefedését méri."
   ],
   [
    "4- és 8-szomszédság",
    "Pixel körül kereszt alakú négy vagy a teljes nyolc szomszéd.",
    "Meghatározza az összefüggőség és kontúrkövetés kapcsolatait."
   ],
   [
    "Összefüggő komponens",
    "Különálló előtérfoltok külön sorszámmal vagy színnel.",
    "Összekapcsolt pixelek csoportjait azonosítja."
   ],
   [
    "Euler-szám",
    "Több különálló alak, bennük lyukak; komponensek száma mínusz lyukak száma.",
    "Topológiai jellemzőt ad a síkbeli alakzatról."
   ],
   [
    "Szomszédsági fa",
    "Egymásba ágyazott régiók és lyukak hierarchikus faábrája.",
    "A régiók tartalmazási/szomszédsági kapcsolatait írja le."
   ],
   [
    "Váz / vázközépvonal (skeleton)",
    "Vastag alakzat belsejében vékony elágazó középvonal, esetleg gráf.",
    "Az alak szerkezetét tömör középvonalas reprezentációval őrzi meg."
   ],
   [
    "Vetület (projection)",
    "Betűk alatt oszlopmagasságok, mellettük vízszintes összegek.",
    "Sor- vagy oszlopösszegekkel megmutatja az alak eloszlását."
   ],
   [
    "Súlypont (centroid)",
    "Egy belső pont az alakzat geometriai középpontján.",
    "A pixelkoordináták súlyozott átlagával jellemzi a helyzetet."
   ],
   [
    "Bounding box (befoglaló téglalap)",
    "A sziluett köré rajzolt, azt szorosan körbefogó téglalap.",
    "Az alak helyét és kiterjedését egyszerű téglalappal írja le."
   ],
   [
    "Konvex burok (convex hull)",
    "Bemélyedéseken áthúzott egyenesek, kifeszített gumiszalag az alak körül.",
    "Megadja az alakot tartalmazó legkisebb konvex halmazt."
   ],
   [
    "Konvex kiegészítés",
    "A konvex burok és a sziluett közti kiszínezett bemélyedések.",
    "A hiányzó területekkel az alak konkavitásait írja le."
   ],
   [
    "Körszerűség (cirkularitás)",
    "Kör, nyújtott vagy szabálytalan alak, mellettük kerület/terület arány.",
    "A körhöz való hasonlóságot méri (pl. 4πA/P²)."
   ],
   [
    "Kompaktság",
    "Azonos területű, eltérő kerületű alakokat hasonlítanak össze.",
    "A kerület és terület viszonyával az alak tömörségét jellemzi."
   ],
   [
    "Rektangularitás",
    "Sziluett a befoglaló téglalapban, kitöltöttség aránya.",
    "A téglalapszerűséget az alak és a befoglaló téglalap területéből méri."
   ],
   [
    "Excentricitás",
    "Ellipszis, hosszú és rövid tengely; megnyúlt alakok.",
    "Az alak megnyúltságát jellemzi."
   ],
   [
    "Fő- és melléktengely",
    "Alakban két merőleges tengely a súlyponton keresztül.",
    "A legnagyobb és legkisebb kiterjedés fő irányait jellemzi."
   ],
   [
    "Átmérő",
    "Két legtávolabbi kontúrpont között egy hosszú szakasz.",
    "Az alak maximális ponttávolságát méri."
   ],
   [
    "Normalizált lánckód",
    "Iránykódok elforgatása, ciklikus eltolása vagy iránykülönbségek számsora.",
    "Csökkenti a kezdőpont és orientáció hatását az alakleírásra."
   ],
   [
    "Parametrikus kontúr",
    "x(t), y(t) függvények vagy zárt görbe t paraméterrel.",
    "A határvonalat egyváltozós koordinátafüggvényekként írja le."
   ],
   [
    "Görbület",
    "Kontúr menti csúcsok, inflexiós pontok; görbületgrafikon.",
    "A határ lokális irányváltozását jellemzi."
   ],
   [
    "Hajlítási energia (bending energy)",
    "Kontúr görbületének négyzetéből számolt érték; éles fordulók erősen számítanak.",
    "Az alakhatár hajlítottságát méri."
   ],
   [
    "Particionált kontúr / poligon-közelítés",
    "Görbe határ helyett töröttvonal és kiválasztott csúcspontok.",
    "Kevesebb geometriai elemmel közelíti az alakhatárt."
   ],
   [
    "Nyers momentumok",
    "mₚq jelölés, pixelkoordináták hatványai; m₀₀ terület bináris alaknál.",
    "Az alak térbeli eloszlásából geometriai jellemzőket számít."
   ],
   [
    "Centrális momentumok",
    "Koordinátákból kivont súlypont, középre igazított alak.",
    "Az eltolás hatását kiküszöbölve írja le az alakot."
   ],
   [
    "Normalizált centrális momentumok",
    "Azonos alak különböző méretben, összevethető momentumértékek.",
    "A centrális momentumokat méretfüggetlenné teszi."
   ],
   [
    "Veszteségmentes kódolás",
    "Eredeti → rövidebb kód → bitpontosan azonos kép.",
    "Információvesztés nélkül csökkenti a tárolást."
   ],
   [
    "Veszteséges kódolás",
    "Kisebb fájlból visszaállított kép eltérésekkel.",
    "Kevésbé fontos információ elhagyásával nagyobb tömörítést ér el."
   ],
   [
    "Kódolási redundancia",
    "Gyakori szimbólum hosszú fix kóddal, rövidebb változó kóddal összevetve.",
    "A feleslegesen hosszú jelreprezentációt azonosítja."
   ],
   [
    "Képpontok közötti redundancia",
    "Nagy homogén terület vagy egymáshoz hasonló szomszédos értékek.",
    "A pixelek közti ismétlődő információt használja ki tömörítéshez."
   ],
   [
    "Pszichovizuális redundancia",
    "Alig érzékelhető részletek elhagyása, hasonló vizuális eredmény.",
    "Az emberi látás számára kevésbé fontos információt használja ki."
   ],
   [
    "Huffman-kód",
    "Valószínűségekkel címkézett bináris fa, 0/1 ágak, gyakori jelek rövid kódja.",
    "Prefixmentes változó hosszúságú kódot állít elő."
   ],
   [
    "2D futamhossz / RAC",
    "Egymás alatti sorok hasonló határpozíciói, sorok közti eltolások.",
    "A sorok közti ismétlődést használja ki bináris képeknél."
   ],
   [
    "Quadtree (négyfa) kódolás",
    "Négyzetet négy részre osztó rács és 4 ágú fa; egyszínű részen megáll.",
    "Hierarchikusan kódolja a homogén területeket."
   ],
   [
    "CAC (konstans terület kódolás)",
    "Azonos méretű blokkok: tiszta fehér, tiszta fekete, vegyes; rövid 0/10/11 kódok.",
    "Az egyszínű blokkokat röviden, a vegyeseket külön tartalommal tárolja."
   ],
   [
    "Delta-kódolás",
    "Intenzitássor helyett egymás utáni különbségek, gyakran sok kis szám vagy nulla.",
    "Szomszédos értékek különbségét kódolja."
   ],
   [
    "Prediktív kódolás",
    "Becsült érték a korábbi pixelekből, külön hibajel.",
    "Az előrejelzési eltérést kódolva csökkenti a redundanciát."
   ],
   [
    "Aritmetikai kódolás",
    "Egyre szűkülő, valószínűségek szerint felosztott intervallum.",
    "Egy szimbólumsorozatot egy intervallumba kódol."
   ],
   [
    "LZW (Lempel–Ziv–Welch)",
    "Bővülő szótártábla, ismétlődő sorozatokhoz számozott kódok.",
    "Ismétlődő szimbólumsorozatokat szótárindexszel helyettesít."
   ],
   [
    "CCITT faxkódolás",
    "Fekete-fehér dokumentumsorok, futamhossz-kódok és sorok közti kapcsolatok.",
    "Bináris dokumentumképeket tömörít szabványos kódokkal."
   ],
   [
    "Transzformációs kódolás",
    "Képblokk → bázis-együtthatók → ritkított/kvantált együtthatók → rekonstrukció.",
    "A képenergiát koncentráló transzformációval könnyíti a tömörítést."
   ],
   [
    "JPEG",
    "8×8 képrészletek, DCT, kvantálótábla, zigzag, kódolás; erős tömörítésnél blokkok.",
    "DCT-alapú veszteséges állóképtömörítést végez."
   ],
   [
    "JPEG kvantálótábla",
    "8×8 számmátrix; általában nagyobb osztók a magas frekvenciáknál.",
    "A DCT-együtthatók pontosságát csökkenti és sok nullát hoz létre."
   ],
   [
    "Zigzag bejárás",
    "8×8 mátrixon átlós cikkcakk út a bal felső elemtől.",
    "Az alacsony frekvenciájú együtthatókat előre, a várható nullákat hátra rendezi."
   ],
   [
    "Blokkosodás (blocking)",
    "A fotón négyzetes 8×8 határok látszanak, eltérő blokktónusokkal.",
    "Az erős JPEG-kvantálás jellegzetes hibája."
   ],
   [
    "JPEG 2000",
    "Hullámocska-alapú, többfelbontású részletképek; nem klasszikus 8×8 blokk-DCT.",
    "Wavelet-transzformációval tömöríti az állóképet."
   ],
   [
    "MPEG",
    "Egymást követő videóképkockák, mozgásvektorok és különbségi képek.",
    "A térbeli és időbeli redundanciát kihasználva tömörít videót."
   ],
   [
    "Kontraszt",
    "Alacsony kontrasztnál szűk hisztogram; erős kontrasztnál távoli világos és sötét tónusok.",
    "A kép tónusai közötti különbséget jellemzi."
   ],
   [
    "Elsőrendű statisztika",
    "Két eltérő elrendezésű kép azonos hisztogrammal.",
    "A pixelek gyakoriságát a térbeli kapcsolatok nélkül jellemzi."
   ],
   [
    "Monokróm kép",
    "Egyetlen szín eltérő világosságú árnyalatai, például zöld.",
    "Egyetlen szín tónusaival jelenít meg adatot."
   ],
   [
    "Hőkamera (infravörös)",
    "Hőtérkép, jelmagyarázat az eltérő hőérzet/térbeli sugárzás mellett.",
    "Infravörös sugárzásból alkot képet."
   ],
   [
    "Radar",
    "Visszavert mikrohullámokból készült táj- vagy objektumkép.",
    "Mikrohullámú visszaverődést mér képalkotáshoz."
   ],
   [
    "Képanalízis (gépi látás)",
    "Kép → előfeldolgozás → szegmentálás → jellemzők → osztályozás.",
    "Képből mérhető információt, felismerést vagy döntést nyer."
   ],
   [
    "Képfeldolgozás",
    "Kiindulási fotó nyíllal módosított, javított fotóhoz.",
    "Bemeneti képből új képet állít elő."
   ],
   [
    "Képfúzió",
    "Két regisztrált, eltérő információt hordozó kép közös eredménye.",
    "Több kép hasznos információit egyesíti."
   ],
   [
    "Abszolút differencia",
    "Kivonás után minden eltérés nemnegatív, a változatlan háttér fekete.",
    "A pixelérték-különbség nagyságát méri előjeltől függetlenül."
   ],
   [
    "Módosított környezeti átlagolás",
    "A középső pixelhez hasonló szomszédokból képzett átlag.",
    "Az éleken átnyúló simítást mérsékli a feltételes átlagolással."
   ],
   [
    "Lineáris szűrés",
    "Fix súlymátrix és a szomszédság elemenkénti szorzatai összegezve.",
    "Lineáris kombinációval számít új intenzitást."
   ],
   [
    "Nemlineáris szűrés",
    "Rendezés, minimum/maximum vagy medián, nem súlyozott összeg.",
    "Nemlineáris szabállyal módosítja a pixeleket."
   ],
   [
    "Peremkezelés",
    "A kép szélén túllógó konvolúciós ablak, nullával vagy tükrözve kitöltve.",
    "A képen kívüli minták kezelését határozza meg."
   ],
   [
    "Tömörítési arány",
    "Eredeti és tömörített bitmennyiség egymás mellett.",
    "A tárhelycsökkenést számszerűsíti."
   ],
   [
    "Átlagos kódhossz",
    "Szimbólumgyakoriság és kódszóhossz táblázata.",
    "A kódszavak várható bithosszát méri."
   ],
   [
    "Prefixkód",
    "Bináris fa levelei; egyik kódszó sem másik kódszó kezdete.",
    "Egyértelmű, elválasztó nélküli dekódolást biztosít."
   ],
   [
    "Kvantálási hiba",
    "Folytonos jel és lépcsőzetes közelítése közötti eltérések.",
    "Az eredeti és kerekített érték különbségét méri."
   ]
  ]
 ]
];
