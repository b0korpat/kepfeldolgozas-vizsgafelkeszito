/* A hallgatói jegyzet időbélyegei – a napok tematikája szerint. */
const lecturePlaylist = "https://www.youtube.com/playlist?list=PLegYjU5Xk1AeES6cwf3I_2uS72vvjraLO";
const lectureClips = [
 [
  [3,"28:00","Moiré-minta effektus","q15"],
  [6,"24:10","Gamma-korrekció","q20, q99"],
  [6,"40:20","Normál hisztogram","q23, q24"],
  [6,"41:38","Akkumulált hisztogram","q25"],
  [6,"58:18","Lokális hisztogram-kiegyenlítés","q98, q100"]
 ],
 [
  [5,"23:00","1D konvolúció – mátrix-vektor szorzás","q27, q108"],
  [7,"24:30","Mediánszűrés","q03, q83"],
  [8,"13:25","Gradiens komponensei","q36, q103"],
  [8,"27:57","Gradiensalapú éldetektálás","q37–q39"],
  [8,"41:07","Laplace-operátor","q40, q42"],
  [8,"48:45","LoG diszkrét közelítése","q41, q109"],
  [8,"49:48","Konvolúció LoG-függvénnyel","q41, q109"],
  [8,"52:10","Marr–Hildreth éldetektor","q109"],
  [9,"1:30","Canny-éldetektálás","q43, q44, q102"],
  [9,"31:00","Harris/Plessey sarokdetektor","q45"]
 ],
 [
  [4,"22:30","Diszkrét Fourier-transzformáció (DFT)","q46, q47, q104, q110"],
  [5,"35:23","Korreláció","q55, q63"],
  [5,"43:47","Példa a konvolúciós tételre","q55"],
  [7,"48:34","Példa a konvolúciós tételre","q55"],
  [7,"1:01:28","Butterworth-aluláteresztő szűrő","q52"],
  [7,"1:04:06","Butterworth-felüláteresztő szűrő","q111"],
  [7,"1:04:26","Gauss-aluláteresztő szűrő","q53"],
  [7,"1:07:10","Gauss-aluláteresztő frekvenciatérben","q53, q55"]
 ],
 [
  [9,"57:00","Szegmentálás jóságának mérése","q58"],
  [9,"1:06:50","Szegmentálás alapmódszerei","q58–q64"],
  [9,"1:16:19","Dinamikus küszöbölés","q112"],
  [10,"0:00","Otsu módszere","q07, q113"],
  [10,"1:12:23","2D mintaillesztési példa (keresztkorreláció)","q63"],
  [11,"21:30","Entrópia","q75"],
  [11,"45:30","Gray-kód","q86"],
  [11,"53:10","1D futamhossz","q77"],
  [11,"1:17:00","Walsh–Hadamard transzformáció","q107"],
  [11,"1:18:20","DCT","q79, q119"],
  [11,"1:23:40","Maszkolás és bit-allokálás","q118"]
 ]
];
// A lejátszási lista tényleges sorrendje; az utolsó videó címe 12. előadás.
const lectureVideoIds = [null,"g3uTSor_Hgo","3IZs841xSLI","toiPjXHvtVk","9O-UnH8gLEY","8K4X2AlJyjw","vrMX5__LINE","7T34qhAXpfE","emu-Zq8D9DU","UEndf-mh8EE","pjGEJP20qgA","1gKuOSb-ACQ"];
const lectureClipTopicIds = [
 ["0-2","0-5","0-7","0-8","0-8"],
 ["1-0","1-3","1-5","1-5","1-6","1-6","1-6","1-6","1-8","1-9"],
 ["2-1","2-6","2-6","2-6","2-4","2-4","2-4","2-3"],
 ["3-0","3-0","3-1","3-1","3-4","3-9","3-10","3-10","3-11","3-11","3-11"]
];
function lectureClipUrl(clip) {
 const seconds=clip[1].split(":").reduce((n,v)=>n*60+Number(v),0);
 return "https://www.youtube.com/watch?v="+lectureVideoIds[clip[0]]+"&t="+seconds+"s";
}
function lectureClipLabel(clip) {
 return clip[0]===11?"12. előadás (a lista 11. videója) · ellenőrizd a témát":clip[0]+". előadás";
}
const examTheorems = [
 {day:2,name:"Konvolúciós tétel",source:"15. diasor · 14–15. dia",statement:"A képtérben végzett konvolúció megfelel a Fourier-transzformáltak pontonkénti szorzásának a frekvenciatérben. Inverz Fourier-transzformációval megkapjuk az eredményt.",meaning:"A nagy maszkoknál sokszor gyorsabb FFT-vel transzformálni, szorozni, majd visszatranszformálni. A peremkezelés és a méret megfelelő megválasztása fontos. q55."},
 {day:2,name:"Whittaker–Shannon mintavételezési tétel",source:"15. diasor · 64., 71. dia",statement:"A diasor szerint a w-vel sávhatárolt 1D folytonos jel akkor állítható vissza a mintavételezett diszkrét jelből, ha a mintavételi lépték Δx ≤ 1/(2w). Képnél mindkét irányban teljesülnie kell a feltételnek.",meaning:"Legalább a legnagyobb frekvencia kétszeresével kell mintát venni (a határesetben a tétel feltételei számítanak). Ritkább mintavételnél a spektrummásolatok átfednek, ezért hamis mintázatok keletkezhetnek. q56, q57, q90."},
 {day:3,name:"Shannon-féle kódolási tétel",source:"17. diasor · 28. dia",statement:"Legyen S egy H(S) entrópiájú információforrás. A változó hosszúságú bináris kódolás átlagos kódhossza m(S) legalább H(S), vagyis H(S) ≤ m(S).",meaning:"Az entrópia az átlagos információtartalom. A veszteségmentes kódolás átlagosan nem vihető e határ alá az adott forrásmodellben. Gyakori szimbólumhoz rövidebb kód rendelhető. q75, q76."}
];
const docDetails={
 "0-2":[["Gyors felismerés – moiré","Két hasonló sűrűségű periodikus rács egymásra helyezésekor nagyobb léptékű hullámok jelenhetnek meg. A minta a rácsok szögétől és osztásától függ. Digitalizáláskor alulmintavételezés is eredményezhet ugyanilyen hamis mintát. Gondolj a csíkos ingre a monitoron. q15."]],
 "0-8":[["Hasznos megkülönböztetés","A hisztogram széthúzása a teljes intenzitástartományt nyújtja. A kiegyenlítés a gyakoriságok kumulatív összegéből számítja a leképezést, a specifikáció egy előre megadott céleloszláshoz igazít. A lokális kiegyenlítés kis mozgó ablak hisztogramját használja. Az eredmény színes képnél a világossági csatornán kezelve kevesebb színeltolódást okozhat."]],
 "1-0":[["Konvolúció és a mátrix","A konvolúció egyik értelmezése a megfordított jel csúsztatása és a szorzatok összeadása. A mátrixos ábrázolásban az eltolt értékek soronként jelennek meg; ugyanaz az érték van a megfelelő átlók mentén. A végeredmény teljes lineáris 1D esetben M+N−1 elemű, de képszűrésnél megmaradhat az eredeti képméret. q108."]],
 "1-6":[["Marr–Hildreth – mit kell felismerni?","A LoG egyesíti a Gauss-simítást és a Laplace-operátort. A nullaátmenetnél egy kis környezetben pozitív és negatív érték is van; ez a módszer éljelöltje. Különböző szigmával a közös nullaátmenetek stabilabb éleket jelezhetnek. Nem minden nullaátmenet valódi objektumhatár. q109."]],
 "1-9":[["Háromféle pont a Harris-detektorban","Sima területen az ablak eltolásakor bármely irányban kicsi a változás. Élen az él mentén kicsi, arra merőlegesen nagy. Saroknál mindkét irányban nagy. Ezért a sarok jól használható két eltérő nézet illesztéséhez, de a detektor nem automatikusan skálafüggetlen. q45."]],
 "2-1":[["DFT mint mátrixszorzás","A mátrix minden sora külön frekvencia bázisfüggvénye. Egy sor és az inputvektor skalárszorzata adja az adott Fourier-együtthatót. A komplex egységgyökök ismétlődése teszi lehetővé a gyors FFT-t. A magasabb index önmagában nem mindenhol jelent magasabb fizikai frekvenciát: a frekvenciaindex periodikus, origója középre tolható. q110."]],
 "2-4":[["Alul- és felüláteresztő összehasonlítása","Aluláteresztő: közép világos/magas, szélek sötétek/alacsonyak → simítás. Felüláteresztő: közép alacsony, szélek magasak → változások, élek és esetleges zaj kiemelése. Butterworthnál a rend szabályozza az átmenet meredekségét; magas rendnél csengés lehet. Gauss lágy átmenetű. q51–q54, q111."]],
 "3-1":[["Dinamikus küszöbölés és Otsu","Dinamikus módszernél pixelenként új küszöb: környezeti átlag mínusz C. Ha a bal oldal sötét, a jobb világos, az egységes globális küszöb nem biztos, hogy mindkét részen jó. Otsu ehelyett egy globális küszöböt választ az osztályon belüli súlyozott variancia minimalizálásával; a lehetséges küszöböket összehasonlítja. q112, q113."]],
 "3-4":[["Normalizált keresztkorreláció ábrája","A mintát az egész nagy képen végigcsúsztatjuk. A külön eredményképen a világos helyek jelzik a jobb egyezést; a lokális maximumok a lehetséges előfordulások. A normalizálás segít az eltérő intenzitási viszonyok kezelésében, de a méret- és forgatásváltozást nem oldja meg önállóan. q63."]],
 "3-6":[["Csillagszerű alakzat és konkavitási fa","Csillagszerű alakzatnál van olyan pont, ahonnan minden határpont belátható; az ilyen pontok együtt a magot alkotják. Konvex alakzat mindig csillagszerű, fordítva nem feltétlenül. Konkavitási fánál a gyökér az eredeti alak; a gyermekek a konvex burokból hiányzó részek, az eljárást rekurzívan folytatjuk. A levelek konvexek. q114, q115."]],
 "3-7":[["Törésköltség – betűk szétválasztása","Az egymás melletti oszlopok közös fekete/objektumpixel-párjait számoljuk. Kisebb törésköltségnél kevesebb objektumkapcsolatot vágunk át, így jó jelölt lehet egy karakterhatár. Nem azonos az oszloponkénti egyszerű vetülettel. q116."]],
 "3-8":[["Invariáns momentumok","A normalizált központi momentumokból számolt Hu-jellemzők eltolással, méretezéssel és forgatással szemben invariánsak az ideális folytonos modellben. Diszkrét képen közelítő egyezés; a hetedik Hu-jellemző tükrözésnél előjelet válthat. Ezért az alakzatokat geometriai átalakítás után is össze lehet hasonlítani. q117."]],
 "3-11":[["DCT, zónás maszk, küszöbös maszk, bit-allokálás","DCT-ben egy 8×8-as blokk 64 koszinuszminta súlyozott kombinációja; a kis frekvenciákban gyakran összpontosul az energia. Zónás maszk: fix helyzetű együtthatók megtartása; küszöbös maszk: a nagy abszolút értékű együtthatók megtartása; bit-allokálás: a fontos együtthatóknak több bit. Az utóbbi nem csak megtartásról vagy eldobásról dönt, hanem tárolási pontosságról. q118, q119."]]
};
for(const [id,items] of Object.entries(docDetails))detail[id].push(...items);
