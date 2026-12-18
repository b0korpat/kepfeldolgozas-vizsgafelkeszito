/* Új példatár – eredeti q01–q10 érintetlen. */
quiz.push(...[
  {
    "day": 0,
    "topics": [
      "0-0"
    ],
    "answer": "Digitális kép: az (x,y) egy pixel helyét jelöli, a v a pixel tárolt intenzitása. A rács és az intenzitások diszkrétek; például 8 biten 0 fekete, 255 fehér. A felbontás a pixelek számát, a bitmélység az értékszintek számát adja.",
    "ref": "01 · 016. dia · saját szemléltető ábra",
    "id": 11,
    "img": "img/q11.jpg"
  },
  {
    "day": 0,
    "topics": [
      "0-1"
    ],
    "answer": "RGB színes kép. Minden pixel három intenzitást tárol: piros, zöld, kék. 8 bit csatornánként 24 bit/pixel; több memória, de sok szín.",
    "ref": "03 · 083. dia · kivágott részlet",
    "id": 12,
    "img": "img/q12.jpg"
  },
  {
    "day": 0,
    "topics": [
      "0-1"
    ],
    "answer": "Indexelt kép: a pixel nem közvetlenül RGB-t tárol, hanem a színtábla egy sorának indexét. A 66-os értékhez a paletta megfelelő RGB hármasa tartozik. Kevés színnél kisebb tárhely, sok színnél pontatlan lehet.",
    "ref": "03 · 086. dia · kivágott részlet",
    "id": 13,
    "img": "img/q13.jpg"
  },
  {
    "day": 0,
    "topics": [
      "0-2"
    ],
    "answer": "Térbeli mintavétel: a folytonos kép helyett szabályos rácspontokon mérünk. Balról jobbra ritkább a rács; részletek vesznek el, lépcsősödés és álstruktúra jelenhet meg.",
    "ref": "04 · 042. dia · saját szemléltető ábra",
    "id": 14,
    "img": "img/q14.jpg"
  },
  {
    "day": 0,
    "topics": [
      "0-2"
    ],
    "answer": "Moiré: két finom, egymáson elforgatott rács, illetve túl ritka mintavétel hamis, nagyobb léptékű mintázatot hoz létre. Megelőzés: sűrűbb mintavétel vagy mintavétel előtti aluláteresztő szűrés.",
    "ref": "04 · 043. dia · kivágott részlet",
    "id": 15,
    "img": "img/q15.jpg"
  },
  {
    "day": 0,
    "topics": [
      "0-3"
    ],
    "answer": "Kvantálás: a pixelértékeket véges számú megengedett szintre kerekítjük. Kevesebb szint kisebb bitmélység, de erősebb sávosodás és kvantálási hiba.",
    "ref": "04 · 061. dia · saját szemléltető ábra",
    "id": 16,
    "img": "img/q16.jpg"
  },
  {
    "day": 0,
    "topics": [
      "0-3"
    ],
    "answer": "Kvantálási hiba és dithering: azonos tárgy sok árnyalattal, kevés árnyalattal, majd megfelelő zaj hozzáadásával. A zaj megtöri a hamis kontúrokat, de nem növeli a valódi bitmélységet.",
    "ref": "04 · 084. dia · kivágott részlet",
    "id": 17,
    "img": "img/q17.jpg"
  },
  {
    "day": 0,
    "topics": [
      "0-4"
    ],
    "answer": "Bináris maszkolás (képek szorzása): 1-nél az eredeti pixel megmarad, 0-nál eltűnik. Terület kiválasztása vagy háttér eltávolítása; pontatlan maszk hasznos részt is törölhet.",
    "ref": "05 · 017. dia · kivágott részlet",
    "id": 18,
    "img": "img/q18.jpg"
  },
  {
    "day": 0,
    "topics": [
      "0-5"
    ],
    "answer": "Pontoperáció átviteli függvénye: az x tengely a bemeneti, az y a kimeneti intenzitás. Az S alakú függvény nyújtja a középső tartomány kontrasztját; a lépcsős függvény küszöböl. A művelet nem nézi a szomszédokat.",
    "ref": "05 · 025. dia · kivágott részlet",
    "id": 19,
    "img": "img/q19.jpg"
  },
  {
    "day": 0,
    "topics": [
      "0-5"
    ],
    "answer": "Gamma-korrekció: nemlineáris pontoperáció. Normalizált intenzitás esetén az egynél kisebb gamma világosít, az egynél nagyobb sötétít. A tónusviszonyokat alakítja, elveszett részletet nem hoz vissza.",
    "ref": "05 · 038. dia · saját szemléltető ábra",
    "id": 20,
    "img": "img/q20.jpg"
  },
  {
    "day": 0,
    "topics": [
      "0-6"
    ],
    "answer": "Globális küszöbölés: egy T határérték alatt fekete, felette fehér (vagy fordítva). Egyszerű objektum–háttér szétválasztás, de árnyék, zaj és átfedő intenzitások zavarják.",
    "ref": "05 · 047. dia · kivágott részlet",
    "id": 21,
    "img": "img/q21.jpg"
  },
  {
    "day": 0,
    "topics": [
      "0-6"
    ],
    "answer": "Bitsíkok: egy 8 bites intenzitás minden bitpozíciójából külön bináris kép készül. A magasabb helyiértékű bitek a nagy szerkezetet, az alacsonyabbak finom részleteket vagy zajt hordoznak. Tömörítésnél és elemzésnél hasznos.",
    "ref": "05 · 060. dia · kivágott részlet",
    "id": 22,
    "img": "img/q22.jpg"
  },
  {
    "day": 0,
    "topics": [
      "0-7"
    ],
    "answer": "Hisztogram: megszámoljuk minden intenzitás előfordulását. A vízszintes tengely intenzitás, a függőleges darabszám. Csúcsok jelezhetnek domináns tartományokat; a pixelpozíciókról nem tudunk meg semmit.",
    "ref": "06 · 007. dia · kivágott részlet",
    "id": 23,
    "img": "img/q23.jpg"
  },
  {
    "day": 0,
    "topics": [
      "0-7"
    ],
    "answer": "Hisztogram és kontraszt: a keskeny tartomány kis kontraszt, a széthúzott nagyobb kontraszt. A balra tolódó hisztogram sötét, a jobbra tolódó világos képre utal. A hisztogram nem mutatja, hol vannak a pixelek.",
    "ref": "06 · 015. dia · kivágott részlet",
    "id": 24,
    "img": "img/q24.jpg"
  },
  {
    "day": 0,
    "topics": [
      "0-8"
    ],
    "answer": "Hisztogram-kiegyenlítés: a kumulatív gyakoriságból monoton átviteli függvényt képezünk, így a gyakori intenzitások jobban szétoszlanak. Automatikus kontrasztjavítás; zajt is erősíthet, az eloszlás diszkréten nem feltétlen egyenletes.",
    "ref": "06 · 037. dia · kivágott részlet",
    "id": 25,
    "img": "img/q25.jpg"
  },
  {
    "day": 0,
    "topics": [
      "0-8"
    ],
    "answer": "Hisztogram-specifikáció: a bemenet hisztogramját egy választott céleloszláshoz igazítjuk intenzitás-transzformációval. Az eredmény közelíti a kívánt tónuseloszlást, de az értékszintek diszkrétek.",
    "ref": "06 · 064. dia · kivágott részlet",
    "id": 26,
    "img": "img/q26.jpg"
  },
  {
    "day": 1,
    "topics": [
      "1-0"
    ],
    "answer": "Konvolúció: a kis maszkot a képen csúsztatjuk, minden pozíción súlyozott összeget számítunk a környezetből. Matematikai konvolúcióban a maszkot 180 fokkal elforgatjuk. A maszk súlyai határozzák meg a hatást.",
    "ref": "07 · 025. dia · kivágott részlet",
    "id": 27,
    "img": "img/q27.jpg"
  },
  {
    "day": 1,
    "topics": [
      "1-0"
    ],
    "answer": "Képhatár kezelése: nulla kitöltés (PAD), szélső pixel ismétlése (EXTEND), körbeforgatás (WRAP). Mérettartó szűrésnél a maszk kilógó elemeinek értéket kell adni. Mindegyik eltérő peremhibát okozhat.",
    "ref": "07 · 028. dia · saját szemléltető ábra",
    "id": 28,
    "img": "img/q28.jpg"
  },
  {
    "day": 1,
    "topics": [
      "1-1"
    ],
    "answer": "Zajmodellek: balról eredeti, Gauss-jellegű zaj és só-bors zaj. A Gauss zaj sok pixelt kis véletlen eltéréssel módosít, a só-bors elszórt fekete/fehér értékeket hoz létre. Szűrőt a zajhoz választunk.",
    "ref": "08 · 003. dia · kivágott részlet",
    "id": 29,
    "img": "img/q29.jpg"
  },
  {
    "day": 1,
    "topics": [
      "1-1"
    ],
    "answer": "Átlagolós simítás különböző méretű maszkokkal: a környezet számtani átlaga lesz a pixel. Nagyobb maszk jobban simít, de az éleket és finom részleteket egyre erősebben elmossa.",
    "ref": "08 · 020. dia · kivágott részlet",
    "id": 30,
    "img": "img/q30.jpg"
  },
  {
    "day": 1,
    "topics": [
      "1-2"
    ],
    "answer": "Gauss-szűrés: a középpont közeli pixelek nagyobb súlyt kapnak, a távolabbiak kisebbet. A szigma szabályozza a simítást. Jól csökkenti a véletlen zajt, viszont az éleket elmossa.",
    "ref": "08 · 039. dia · kivágott részlet",
    "id": 31,
    "img": "img/q31.jpg"
  },
  {
    "day": 1,
    "topics": [
      "1-2"
    ],
    "answer": "Gauss-maszk: a középen nagy, kifelé fokozatosan csökkenő súlyok adnak sima, irányfüggetlen átlagolást. Normalizálva a maszk összege 1. Szeparálható két egydimenziós szűrésre.",
    "ref": "08 · 031. dia · saját szemléltető ábra",
    "id": 32,
    "img": "img/q32.jpg"
  },
  {
    "day": 1,
    "topics": [
      "1-3"
    ],
    "answer": "Morfológiai szűrés: a szerkezeti elem végigjárja a képet. Erózió csökkenti a világos objektumot, dilatáció növeli; nyitás kis kiálló részeket töröl, zárás kis réseket tölt. Az eredmény függ a szerkezeti elem alakjától.",
    "ref": "08 · 074. dia · kivágott részlet",
    "id": 33,
    "img": "img/q33.jpg"
  },
  {
    "day": 1,
    "topics": [
      "1-4"
    ],
    "answer": "Vonal- és pontdetektálás lokális maszkokkal: az irányhoz illeszkedő világos sávra nagy választ ad a megfelelő pozitív és negatív súlyú maszk. A vonal iránya és az előjel számít; a zaj hamis választ adhat.",
    "ref": "09 · 011. dia · kivágott részlet",
    "id": 34,
    "img": "img/q34.jpg"
  },
  {
    "day": 1,
    "topics": [
      "1-4"
    ],
    "answer": "Élprofilok: lépcső, tető, keskeny vonal, zajos profil. Az él intenzitásváltozás; az első derivált a változás erősségét, a második derivált előjelváltása a helyet jelezheti. Zaj miatt simítás kellhet.",
    "ref": "09 · 018. dia · saját szemléltető ábra",
    "id": 35,
    "img": "img/q35.jpg"
  },
  {
    "day": 1,
    "topics": [
      "1-5"
    ],
    "answer": "Gradiens: a vízszintes és függőleges intenzitásváltozásból kiszámítható az él erőssége és iránya. A négy képen eredeti négyzet, x és y komponens, valamint a gradiens nagysága látható.",
    "ref": "09 · 035. dia · kivágott részlet",
    "id": 36,
    "img": "img/q36.jpg"
  },
  {
    "day": 1,
    "topics": [
      "1-5"
    ],
    "answer": "Roberts-operátor: két 2×2 maszkkal közelíti az átlós különbségeket. Gyors és egyszerű, de kicsi környezete miatt érzékeny a zajra.",
    "ref": "09 · 041. dia · kivágott részlet",
    "id": 37,
    "img": "img/q37.jpg"
  },
  {
    "day": 1,
    "topics": [
      "1-5"
    ],
    "answer": "Prewitt-operátor: két 3×3 maszkkal közelíti az x és y deriváltat; az egyik irányban differenciál, a másikban átlagol. A két komponensből élirány és nagyság számítható.",
    "ref": "09 · 044. dia · kivágott részlet",
    "id": 38,
    "img": "img/q38.jpg"
  },
  {
    "day": 1,
    "topics": [
      "1-5"
    ],
    "answer": "Sobel-operátor: két 3×3 deriváló maszk, a középső sor/oszlop kétszeres súlyú. A Prewitthez képest súlyozottabb lokális simítást használ. Az éleket erős válasszal jelzi, a zajra továbbra is érzékeny.",
    "ref": "09 · 046. dia · kivágott részlet",
    "id": 39,
    "img": "img/q39.jpg"
  },
  {
    "day": 1,
    "topics": [
      "1-6"
    ],
    "answer": "Második derivált és nullaátmenet: lépcsős intenzitásnál az első derivált csúcsa az élnél van, a második derivált ugyanott vált előjelet. A második derivált zajérzékeny.",
    "ref": "10 · 007. dia · kivágott részlet",
    "id": 40,
    "img": "img/q40.jpg"
  },
  {
    "day": 1,
    "topics": [
      "1-6"
    ],
    "answer": "LoG (Laplacian of Gaussian): először Gauss-simítás, majd Laplace, vagy egyetlen összetett maszk. A mexikói kalap alakú függvény pozitív és negatív tartományai jellegzetesek. Nullaátmenetekkel keresünk éleket; a szigma meghatározza a skálát.",
    "ref": "10 · 023. dia · kivágott részlet",
    "id": 41,
    "img": "img/q41.jpg"
  },
  {
    "day": 1,
    "topics": [
      "1-7"
    ],
    "answer": "Laplace-operátor: második differenciákat közelítő maszk; az egyenletes területeken közel nulla, változásoknál nagy választ ad. Az eredeti képpel kombinálva élesítésre, nullaátmenettel élkeresésre használható. Zajra érzékeny.",
    "ref": "10 · 011. dia · kivágott részlet",
    "id": 42,
    "img": "img/q42.jpg"
  },
  {
    "day": 1,
    "topics": [
      "1-8"
    ],
    "answer": "Canny lépései: simítás és gradiens, nem-maximális elnyomás a vékony élekhez, majd kétküszöbös hiszterézis: a gyenge él csak erős élhez kapcsolódva marad. Pontosabb és kevésbé zajos, paramétereket igényel.",
    "ref": "10 · 055. dia · kivágott részlet",
    "id": 43,
    "img": "img/q43.jpg"
  },
  {
    "day": 1,
    "topics": [
      "1-8"
    ],
    "answer": "Canny-éldetektálás eredménye. A körök és a belső intenzitásváltozások vékony kontúrokként látszanak. A módszer a gradienst, nem-maximális elnyomást és hiszterézist kombinálja. Egy ilyen végkép önmagában nem bizonyítja az algoritmust.",
    "ref": "10 · 074. dia · kivágott részlet",
    "id": 44,
    "img": "img/q44.jpg"
  },
  {
    "day": 1,
    "topics": [
      "1-9"
    ],
    "answer": "Harris-sarokdetektor: a kis ablakot különböző irányokba eltolva azt mérjük, hogyan változik a kép. Saroknál mindkét irányban nagy változás van; él esetén főként egy irányban. Illesztéshez használható, skálaváltozás érzékennyé teheti.",
    "ref": "10 · 101. dia · kivágott részlet",
    "id": 45,
    "img": "img/q45.jpg"
  },
  {
    "day": 2,
    "topics": [
      "2-0"
    ],
    "answer": "A 2D Fourier-bázis mintái: vízszintes, függőleges, átlós csíkozások különféle frekvenciákkal. A középső minta állandó (DC); a távolabbi minták gyorsabb változást jelentenek. Súlyozott összegükből áll össze a kép.",
    "ref": "13 · 050. dia · kivágott részlet",
    "id": 46,
    "img": "img/q46.jpg"
  },
  {
    "day": 2,
    "topics": [
      "2-1"
    ],
    "answer": "DFT/IDFT: balra egy térbeli minta, jobbra annak frekvenciatérbeli megjelenítése. A DFT hullámminták súlyaira bontja a képet, az inverz DFT visszaállítja. FFT ugyanezt gyorsabban számítja; nem önálló, más transzformáció.",
    "ref": "13 · 063. dia · kivágott részlet",
    "id": 47,
    "img": "img/q47.jpg"
  },
  {
    "day": 2,
    "topics": [
      "2-2"
    ],
    "answer": "Szinuszos csíkok és a frekvenciaspektrum: a sűrűbb csíkozás nagyobb frekvenciát ad, a csíkokra merőleges irányban. Valós képnél a spektrum konjugált szimmetriája miatt két szimmetrikus csúcs látható.",
    "ref": "13 · 078. dia · kivágott részlet",
    "id": 48,
    "img": "img/q48.jpg"
  },
  {
    "day": 2,
    "topics": [
      "2-2"
    ],
    "answer": "A spektrum magnitúdója és fázisa: magnitúdó a hullámok erőssége, fázis relatív helyzetük. Az ábrán az eredeti kép és a két spektrális reprezentáció látható. A kép helyes visszaállításához mindkettő kell.",
    "ref": "13 · 070. dia · kivágott részlet",
    "id": 49,
    "img": "img/q49.jpg"
  },
  {
    "day": 2,
    "topics": [
      "2-3"
    ],
    "answer": "Frekvenciatérbeli szűrés: a kép DFT-jén maszkot alkalmazunk, majd IDFT-vel visszatérünk képtérbe. A közép az alacsony, a távolabbi részek a nagy frekvenciákat jelölik (középre rendezett spektrum). Aluláteresztő simít, felüláteresztő kiemeli a gyors változást.",
    "ref": "14 · 009. dia · kivágott részlet",
    "id": 50,
    "img": "img/q50.jpg"
  },
  {
    "day": 2,
    "topics": [
      "2-4"
    ],
    "answer": "Ideális aluláteresztő: a határfrekvencián belül minden átmegy, azon kívül teljesen elnyomjuk. Éles frekvenciahatár, de térben csengési (ringing) műterméket okozhat.",
    "ref": "14 · 006. dia · saját szemléltető ábra",
    "id": 51,
    "img": "img/q51.jpg"
  },
  {
    "day": 2,
    "topics": [
      "2-4"
    ],
    "answer": "Butterworth aluláteresztő: fokozatos átmenet a határfrekvencia körül. A rend növelésével az átmenet meredekebb, az ideális szűrőhöz közelít. Csengés kockázata a meredekséggel nő.",
    "ref": "14 · 022. dia · saját szemléltető ábra",
    "id": 52,
    "img": "img/q52.jpg"
  },
  {
    "day": 2,
    "topics": [
      "2-4"
    ],
    "answer": "Gauss aluláteresztő: középen maximális átvitel, kifelé sima, exponenciális csökkenés. Nincs éles levágás, ezért nem okoz az ideális szűrőre jellemző csengést; elmoshat részleteket.",
    "ref": "14 · 029. dia · saját szemléltető ábra",
    "id": 53,
    "img": "img/q53.jpg"
  },
  {
    "day": 2,
    "topics": [
      "2-4"
    ],
    "answer": "Felüláteresztő szűrés: a közeli, kis frekvenciákat elnyomja, a nagyokat átengedi. Kontúrokat és finom részleteket emel ki, de nagyfrekvenciás zajt is erősíthet.",
    "ref": "14 · 036. dia · kivágott részlet",
    "id": 54,
    "img": "img/q54.jpg"
  },
  {
    "day": 2,
    "topics": [
      "2-6"
    ],
    "answer": "Konvolúciós tétel: a képtérben végzett konvolúció a Fourier-térben pontonkénti szorzásnak felel meg (megfelelő méretezéssel és peremkezeléssel). Nagy maszkhoz gyakran hatékony. Korrelációnál komplex konjugálás is szerepel.",
    "ref": "15 · 018. dia · kivágott részlet",
    "id": 55,
    "img": "img/q55.jpg"
  },
  {
    "day": 2,
    "topics": [
      "2-7"
    ],
    "answer": "Mintavételi tétel és aliasing: mintavételkor a spektrum ismétlődik. Ha a mintavételi frekvencia nem elég nagy (a legnagyobb jelfrekvencia kétszereséhez képest), a másolatok átfednek, hamis frekvenciák jelennek meg. Előzetes aluláteresztővel megelőzhető.",
    "ref": "15 · 045. dia · kivágott részlet",
    "id": 56,
    "img": "img/q56.jpg"
  },
  {
    "day": 2,
    "topics": [
      "2-7"
    ],
    "answer": "A pontokból az eredeti folytonos, megfelelően sávkorlátozott jel rekonstruálható, ha a mintavétel kellően sűrű. Ideális rekonstrukció sinc-interpoláció. Alulmintavételezéskor ugyanahhoz a mintasorhoz több különböző jel tartozhat.",
    "ref": "15 · 065. dia · kivágott részlet",
    "id": 57,
    "img": "img/q57.jpg"
  },
  {
    "day": 3,
    "topics": [
      "3-0"
    ],
    "answer": "Szegmentáció kiértékelése: A a referencia, B a becslés. Az objektumon helyesen jelölt pixel TP, téves jelölés FP, kihagyott objektumpixel FN, helyes háttér TN. Ezekből pontosság, precision, recall; Dice és Jaccard/IoU az átfedést mérik. Nagy háttérnél az accuracy félrevezethet.",
    "ref": "11 · 024. dia · saját szemléltető ábra",
    "id": 58,
    "img": "img/q58.jpg"
  },
  {
    "day": 3,
    "topics": [
      "3-1"
    ],
    "answer": "Adaptív küszöbölés: egyenetlen megvilágításnál egyetlen globális T hibásan szegmentálhat. Helyi ablak alapján eltérő T-t választunk; jobban követi az árnyékokat, de ablakméretre érzékeny.",
    "ref": "11 · 046. dia · kivágott részlet",
    "id": 59,
    "img": "img/q59.jpg"
  },
  {
    "day": 3,
    "topics": [
      "3-2"
    ],
    "answer": "Körök Hough-detektálása: élpontok szavaznak a kör középpontjára és sugarára. Az akkumulátor csúcsai a valószínű köröket jelzik. Hiányos köröknél is működhet, sok paraméternél nagy memória és számítás.",
    "ref": "12 · 044. dia · kivágott részlet",
    "id": 60,
    "img": "img/q60.jpg"
  },
  {
    "day": 3,
    "topics": [
      "3-3"
    ],
    "answer": "Régiónövelés: magpontból indulva a hasonló szomszédokat hozzáadjuk, amíg új pixel nem felel meg a homogeneitási feltételnek. Összefüggő régiót ad, a mag és a tolerancia megválasztása fontos.",
    "ref": "12 · 050. dia · kivágott részlet",
    "id": 61,
    "img": "img/q61.jpg"
  },
  {
    "day": 3,
    "topics": [
      "3-3"
    ],
    "answer": "Régiószétválasztás és összevonás: a nem homogén téglalapot kisebb blokkokra bontjuk, a hasonló szomszédos régiókat összevonjuk. A homogenitási feltétel vezérel; a blokkhatár mesterséges lehet.",
    "ref": "12 · 064. dia · kivágott részlet",
    "id": 62,
    "img": "img/q62.jpg"
  },
  {
    "day": 3,
    "topics": [
      "3-4"
    ],
    "answer": "Sablonillesztés normalizált keresztkorrelációval: kis mintát csúsztatunk a képen, minden helyen hasonlósági értéket számítunk. A korrelációs térkép csúcsa jelzi az egyezést. Eltérő méret vagy forgatás zavarhatja.",
    "ref": "12 · 078. dia · kivágott részlet",
    "id": 63,
    "img": "img/q63.jpg"
  },
  {
    "day": 3,
    "topics": [
      "3-4"
    ],
    "answer": "Képpiramis: ugyanaz a kép több felbontáson, általában simítás és ritkítás után. Durva skálán gyors keresés, finom skálán pontosítás. Az apró részletek a kis felbontáson eltűnnek.",
    "ref": "12 · 084. dia · kivágott részlet",
    "id": 64,
    "img": "img/q64.jpg"
  },
  {
    "day": 3,
    "topics": [
      "3-5"
    ],
    "answer": "Lánckód: a kontúr szomszédos pixelei közötti lépésirányokat rögzítjük 4 vagy 8 irányban. Tömör kontúrleírás, de a kezdőponttól és forgatástól függhet; normalizálható.",
    "ref": "16 · 016. dia · kivágott részlet",
    "id": 65,
    "img": "img/q65.jpg"
  },
  {
    "day": 3,
    "topics": [
      "3-5"
    ],
    "answer": "Lánckód normalizálása: ugyanaz a kontúr elforgatva vagy más kezdőponttal eltérő kódot ad. Iránykülönbségek és ciklikus normalizálás segítenek összehasonlítani. A mintavétel és méret továbbra is számít.",
    "ref": "16 · 019. dia · kivágott részlet",
    "id": 66,
    "img": "img/q66.jpg"
  },
  {
    "day": 3,
    "topics": [
      "3-6"
    ],
    "answer": "Körszerűség (cirkularitás): területet a kerület négyzetéhez viszonyítjuk; ideális körnél 1, elnyújtott vagy tagolt alaknál kisebb. Alak összehasonlítására jó, pixelrácson a kerület becslése befolyásolja.",
    "ref": "16 · 035. dia · kivágott részlet",
    "id": 67,
    "img": "img/q67.jpg"
  },
  {
    "day": 3,
    "topics": [
      "3-6"
    ],
    "answer": "Befoglaló téglalap: tengelyekkel párhuzamos vagy minimális területű elforgatott téglalap, amely lefedi az objektumot. Méret, helyzet és orientáció jellemzésére szolgál; a pontos kontúrt nem őrzi.",
    "ref": "16 · 053. dia · kivágott részlet",
    "id": 68,
    "img": "img/q68.jpg"
  },
  {
    "day": 3,
    "topics": [
      "3-6"
    ],
    "answer": "Excentricitás/megnyúltság: a fő- és melléktengely hosszának viszonya jellemzi az alak elnyúlását. Körszerű alaknál kiegyenlített, hosszúkás alaknál nagyobb az eltérés. Nem teljes alakleírás.",
    "ref": "16 · 057. dia · kivágott részlet",
    "id": 69,
    "img": "img/q69.jpg"
  },
  {
    "day": 3,
    "topics": [
      "3-7"
    ],
    "answer": "Vetület: egy sor vagy oszlop objektumpixeleit összeadjuk. A függőleges vetület minimumai segíthetnek a karakterek szétválasztásában. Az alak kétdimenziós információjának egy része elveszik.",
    "ref": "16 · 069. dia · kivágott részlet",
    "id": 70,
    "img": "img/q70.jpg"
  },
  {
    "day": 3,
    "topics": [
      "3-7"
    ],
    "answer": "Euler-szám: az összefüggő komponensek száma mínusz a lyukak száma. Topológiai jellemző; deformációra stabil, ha az összeköttetések és lyukak nem változnak. A szomszédság definíciója fontos.",
    "ref": "16 · 073. dia · kivágott részlet",
    "id": 71,
    "img": "img/q71.jpg"
  },
  {
    "day": 3,
    "topics": [
      "3-7"
    ],
    "answer": "Váz/középvonal: az objektumot vékony, topológiát lehetőleg megőrző középvonalra redukáljuk. Betűk, elágazások leírására hasznos. A zaj hamis ágakat hozhat létre.",
    "ref": "16 · 082. dia · kivágott részlet",
    "id": 72,
    "img": "img/q72.jpg"
  },
  {
    "day": 3,
    "topics": [
      "3-8"
    ],
    "answer": "Súlypont: bináris alaknál az objektumpixelek helyének átlaga, szürkeárnyalatos képnél az intenzitás súlyozhatja a pozíciókat. A momentumokból helyzetet, orientációt, elnyúlást és normalizált alakjellemzőket kapunk.",
    "ref": "16 · 091. dia · kivágott részlet",
    "id": 73,
    "img": "img/q73.jpg"
  },
  {
    "day": 3,
    "topics": [
      "3-8"
    ],
    "answer": "Fourier-alakleírás: a kontúr pontsorozatát Fourier-együtthatókra bontjuk. Kevés alacsony frekvenciájú együttható a durva alakot adja, több együttható pontosabb részleteket. Normalizálással helyzet, méret, forgatás hatása csökkenthető.",
    "ref": "16 · 109. dia · kivágott részlet",
    "id": 74,
    "img": "img/q74.jpg"
  },
  {
    "day": 3,
    "topics": [
      "3-9"
    ],
    "answer": "Entrópia: a szimbólumok valószínűségeiből számított átlagos információtartalom. Két szimbólum esetén egyenlő gyakoriságnál maximális, biztos eseménynél nulla. A veszteségmentes kódolás elméleti átlaghosszának alsó határa adott modellben.",
    "ref": "17 · 024. dia · kivágott részlet",
    "id": 75,
    "img": "img/q75.jpg"
  },
  {
    "day": 3,
    "topics": [
      "3-10"
    ],
    "answer": "Huffman-kód: a gyakoribb szimbólumok rövidebb, ritkábbak hosszabb prefixmentes kódot kapnak. A két legkisebb gyakoriság ismételt összevonásával építhető a fa. Veszteségmentes; a kódtábla tárolása is szükséges.",
    "ref": "17 · 041. dia · saját szemléltető ábra",
    "id": 76,
    "img": "img/q76.jpg"
  },
  {
    "day": 3,
    "topics": [
      "3-10"
    ],
    "answer": "Futamhossz-kódolás (RLE): az egymás melletti azonos értékeket érték–hossz párral tároljuk. Hosszú homogén sorozatoknál hatékony és veszteségmentes; zajos képnél akár nőhet is a méret.",
    "ref": "17 · 078. dia · saját szemléltető ábra",
    "id": 77,
    "img": "img/q77.jpg"
  },
  {
    "day": 3,
    "topics": [
      "3-10"
    ],
    "answer": "Prediktív kódolás: korábbi pixelekből becsüljük a következőt, majd az eltérést kódoljuk. Képen a szomszédok gyakran hasonlók, ezért a hibák eloszlása szűk. Pontos hibakódolással veszteségmentes.",
    "ref": "17 · 089. dia · kivágott részlet",
    "id": 78,
    "img": "img/q78.jpg"
  },
  {
    "day": 3,
    "topics": [
      "3-11"
    ],
    "answer": "DCT (diszkrét koszinusztranszformáció): a képrészletet koszinusz-bázisok súlyaival reprezentálja; a természetes képek energiája gyakran az alacsony frekvenciákba koncentrálódik. JPEG 8×8 blokkokon használja. A DCT önmagában nem a veszteség forrása.",
    "ref": "18 · 016. dia · kivágott részlet",
    "id": 79,
    "img": "img/q79.jpg"
  },
  {
    "day": 3,
    "topics": [
      "3-11"
    ],
    "answer": "JPEG kvantálótábla: a DCT-együtthatókat a megfelelő súlyokkal osztjuk és kerekítjük. A nagyfrekvenciás részleteket általában erősebben kvantáljuk. Sok nulla és kisebb fájl lesz, de részlet vész el; ez a veszteséges lépés.",
    "ref": "18 · 027. dia · kivágott részlet",
    "id": 80,
    "img": "img/q80.jpg"
  },
  {
    "day": 3,
    "topics": [
      "3-11"
    ],
    "answer": "JPEG hibája: az eredeti és visszaállított blokk különbsége mutatja a kvantálási hibát. DCT, kvantálás, kódolás, majd dekódolás és inverz DCT után a kép közelítő. Erős tömörítésnél részletvesztés, csengés és blokkhatár látszhat.",
    "ref": "18 · 043. dia · kivágott részlet",
    "id": 81,
    "img": "img/q81.jpg"
  },
  {
    "day": 0,
    "topics": [
      "0-4"
    ],
    "answer": "Képek kivonása: megfelelő helyre igazított két kép különbsége megmutatja, hol történt változás. A képen csak a középső pixel változott. Regisztráció nélkül elmozdulás is hamis különbségként látszhat.",
    "ref": "05 · 017. dia · saját szemléltető ábra",
    "id": 82,
    "img": "img/q82.jpg"
  },
  {
    "day": 1,
    "topics": [
      "1-3"
    ],
    "answer": "Mediánszűrés: a környezet rendezett intenzitásai közül a középsőt választjuk. Egyetlen szélsőséges pixel eltűnik, míg átlagolással környékére is szétterjedne a hatása. Rank-szűrésnél más sorszámú elem is választható (minimum, maximum).",
    "ref": "08 · 054. dia · saját szemléltető ábra",
    "id": 83,
    "img": "img/q83.jpg"
  },
  {
    "day": 2,
    "topics": [
      "2-0"
    ],
    "answer": "Komplex egységgyökök az egységkörön. Egy komplex számnak valós és képzetes része van; a körön az eltérő szögek a hullám fázisát jelölik. A DFT komplex exponenciális bázisait így lehet értelmezni.",
    "ref": "13 · 050. dia · saját szemléltető ábra",
    "id": 84,
    "img": "img/q84.jpg"
  },
  {
    "day": 2,
    "topics": [
      "2-3"
    ],
    "answer": "Sávszűrők frekvenciatérben: a gyűrű alakú átviteli maszk csak egy frekvenciasávot enged át; a komplementere ugyanazt a sávot nyomja el. Használhatók adott méretű struktúrák vagy sávos zaj kiemelésére/eltávolítására.",
    "ref": "14 · 006. dia · saját szemléltető ábra",
    "id": 85,
    "img": "img/q85.jpg"
  },
  {
    "day": 3,
    "topics": [
      "3-10"
    ],
    "answer": "Gray-kód: szomszédos egész értékek kódja csak egy bitben különbözik. A szokásos bináris kódnál 3→4 három bitet is változtat. A Gray-kód önmagában nem feltétlen csökkenti a bitmennyiséget, de a bitsíkos kódolásban hasznos.",
    "ref": "17 · 070. dia · saját szemléltető ábra",
    "id": 86,
    "img": "img/q86.jpg"
  },
  {
    "day": 3,
    "topics": [
      "3-10"
    ],
    "answer": "Konstans terület kódolása (CAC): a bináris képet blokkokra osztjuk; az egyszínű blokkok rövid kódot, a vegyesek külön kódot és pixelenkénti biteket kapnak. Nagy egyszínű felületeken hatékony; tagolt, zajos blokkoknál kevésbé.",
    "ref": "17 · 074. dia · saját szemléltető ábra",
    "id": 87,
    "img": "img/q87.jpg"
  },
  {
    "day": 1,
    "topics": [
      "1-4"
    ],
    "answer": "Pontdetektor: a középpont és környezete közti különbséget méri. Ha a középső pixel intenzitása jelentősen eltér a környezettől, a súlymátrix nagy abszolút választ ad. Zaj is kiválthat hasonló választ.",
    "ref": "09 · 011. dia · saját szemléltető ábra",
    "id": 88,
    "img": "img/q88.jpg"
  },
  {
    "day": 3,
    "topics": [
      "3-3"
    ],
    "answer": "Négy- és nyolcszomszédság. A négyes csak a közös éllel érintkező, a nyolcas az átlós pixeleket is szomszédnak tekinti. Ez régiónövelésnél és összefüggőség mérésénél eltérő eredményhez vezethet.",
    "ref": "12 · 050. dia · saját szemléltető ábra",
    "id": 89,
    "img": "img/q89.jpg"
  },
  {
    "day": 2,
    "topics": [
      "2-7"
    ],
    "answer": "Dirac-fésű: szabályosan ismétlődő impulzusok. A mintavétel a jel impulzusfésűvel szorzásaként modellezhető; a Fourier-térben emiatt ismétlődnek a spektrum példányai. Ritka mintavételnél ezek átfedhetik egymást.",
    "ref": "15 · 039. dia · kivágott részlet",
    "id": 90,
    "img": "img/q90.jpg"
  }
]);
