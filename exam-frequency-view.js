/* Historical priorities across learning and review views. */
const historySorted=[...historicalExamTopics].sort((a,b)=>b.total-a.total||b.years[6]-a.years[6]||b.pre-a.pre);
const historyScore=rows=>rows.length?Math.max(...rows.map(r=>r.total)):0;
const historyRecent=rows=>rows.length?Math.max(...rows.filter(r=>r.total===historyScore(rows)).map(r=>r.years[6])):0;
const historySort=(a,b)=>historyScore(b.rows)-historyScore(a.rows)||historyRecent(b.rows)-historyRecent(a.rows);
const historyTier=n=>n>=5?3:n>=2?2:n===1?1:0;
function historyStar(n,description=''){
 const tier=historyTier(n);
 if(!tier)return '';
 const label=({3:'Gyakori',2:'Többször előfordult',1:'Egyszer előfordult'})[tier];
 const info=label+' · '+n+' dokumentált előfordulás'+(description?' · '+description:'');
 return '<span class="star-priority tier-'+tier+'" title="'+esc(info)+'" aria-label="'+esc(info)+'"><span aria-hidden="true">'+'★'.repeat(tier)+'☆'.repeat(3-tier)+'</span><span class="star-count">'+n+'×</span></span>';
}
function historyLessonRows(id){return historySorted.filter(r=>r.lessons.includes(id))}
function historyLessonBadge(id){const rows=historyLessonRows(id);return historyStar(historyScore(rows),rows.map(r=>r.name+': '+r.total+'×').join('; '))}
function historyLegend(){return '<div class="priority-legend" aria-label="Vizsgagyakoriság jelmagyarázat"><strong>Vizsgagyakoriság (2020–2026):</strong><span><b class="tier-3">★★★</b> 5+ alkalom</span><span><b class="tier-2">★★☆</b> 2–4 alkalom</span><span><b class="tier-1">★☆☆</b> 1 alkalom</span><span>Csillag nélkül: nincs külön adat.</span></div>'}
function historyTheoremBadge(name){const keys={'Konvolúciós tétel':'Konvolúciós tétel','Whittaker–Shannon mintavételezési tétel':'Whittaker–Shannon mintavételi tétel','Shannon-féle kódolási tétel':'Shannon kódolási tétele'};const r=historicalExamTopics.find(r=>r.name===keys[name]);return r?historyStar(r.total,r.name):''}
function historyTags(rows){
 if(!rows.length)return '<span class="history-tag muted">Nincs külön dokumentált előfordulás</span>';
 return rows.map(r=>'<span class="history-tag '+(r.total>=5?'hot':'')+'">'+esc(r.name)+' '+historyStar(r.total)+(r.years[6]?' · 2026: '+r.years[6]+'×':'')+'</span>').join('');
}
function historyLink(r,view){
 if(view==='review')return r.lessons.length?'#review-'+r.lessons[0]:null;
 if(r.cards.length){const e=examEntries[r.cards[0]];return '#exam-'+e.g+'-'+e.j}
 return r.lessons.length?'#exam-history-'+r.lessons[0]:null;
}
function historicalRankPanel(view){
 const line=(r,i)=>{const href=historyLink(r,view);return '<tr><td class="history-rank">'+(i+1)+'</td><th scope="row">'+(href?'<a href="'+href+'">'+esc(r.name)+'</a>':esc(r.name))+historyStar(r.total)+'</th><td><strong>'+r.total+'</strong></td><td>'+r.years[6]+'</td><td>'+r.pre+'</td></tr>'};
 const table=(rows,offset)=>'<div class="history-scroll"><table class="history-table"><thead><tr><th>#</th><th>Téma</th><th>Összes</th><th>2026</th><th>Elővizsga</th></tr></thead><tbody>'+rows.map((r,i)=>line(r,i+offset)).join('')+'</tbody></table></div>';
 return '<section class="history-panel"><div class="section-title"><h2>Vizsgaprioritás · 2020–2026</h2><span>Discord-beszámolók</span></div><p>78 témakategória · 293 dokumentált témaelőfordulás. A sorrend az összes előfordulás alapján, egyezésnél a 2026-os, majd az elővizsgás szám alapján készült. Az <b>5 vagy több</b> előfordulású téma kiemelt.</p>'+historyLegend()+table(historySorted.slice(0,20),0)+'<details class="history-more"><summary>Összes további témakategória · 58</summary>'+table(historySorted.slice(20),20)+'</details><p class="hint">Forrás: Digikép szóbeli kérdések 2020–2026.xlsx · „Gyakoriság” munkalap. Az előfordulások beszámolók, nem egyéni vizsgák vagy valószínűségek. A 2026-os és elővizsgás oszlop az összesen belüli részhalmaz. Az azonosítatlan ábra nem tanulási téma.</p></section>';
}
function historicalReview(){
 const entries=days.slice(0,4).flatMap((d,i)=>d.topics.map((t,j)=>({t,i,j,id:i+'-'+j,rows:historySorted.filter(r=>r.lessons.includes(i+'-'+j))}))).sort(historySort);
 return '<div class="section-title"><h2>Aktív felidézés · prioritási sorrend</h2><span>Mind a 39 témakör</span></div><p class="hint">A leggyakoribb kapcsolódó vizsgatéma alapján rendezve, a tananyagot nem osztottuk át. A címkék a forrásban szereplő témák különálló számai, nem összeadott értékek.</p><div class="reviewgroup history-review">'+entries.map(({t,i,j,id,rows})=>'<details id="review-'+id+'" class="history-review-item"><summary><span>'+esc(t[1])+'</span><div class="history-tags">'+historyTags(rows)+'</div><span class="hint">'+esc(t[5])+'</span></summary>'+studyText(t[3])+'<div class="review-example"><b>Példa</b>'+studyText(t[4])+'</div>'+topicVideos(i,j)+'<details><summary>Részletes magyarázat</summary>'+detail[id].map(a=>'<h4>'+esc(a[0])+'</h4>'+studyText(a[1])).join('')+'</details></details>').join('')+'</div>';
}
function historicalExamRows(e){const index=examEntries.indexOf(e);return historySorted.filter(r=>r.cards.includes(index))}
function historicalExamContent(){
 const entries=examEntries.map(e=>({e,rows:historicalExamRows(e)}));
 const additional=new Map();
 for(const r of historySorted.filter(r=>!r.cards.length))for(const lesson of r.lessons){
  if(!additional.has(lesson))additional.set(lesson,[]);
  additional.get(lesson).push(r);
 }
 for(const [lesson,rows] of additional)entries.push({lesson,rows});
 entries.sort(historySort);
 const renderEntry=x=>{
  if(x.e)return examItem(x.e);
  const [name,body,example]=examFoundationText(x.lesson);
  const related=historicalQuizOrder(quiz.filter(q=>x.rows.some(r=>r.quiz.includes(q.id))));
  return '<article class="topic exam-topic" id="exam-history-'+x.lesson+'"><div class="history-tags">'+historyTags(x.rows)+'</div><div class="heading"><h3>'+esc(name)+'</h3></div>'+studyText(body)+'<div class="example"><b>Egyszerű példa</b>'+studyText(example)+'</div><details><summary>Részletes magyarázat</summary>'+detail[x.lesson].map(a=>'<h4>'+esc(a[0])+'</h4>'+studyText(a[1])).join('')+'</details>'+(related.length?'<details><summary>Kapcsolódó gyakorlóábrák · '+related.length+'</summary>'+practice(related,true)+'</details>':'')+'</article>';
 };
 return '<div class="section-title" id="exam-priority"><h2>Vizsgatémák · gyakoriság szerint</h2><span>Elöl a leggyakoribbak</span></div><p class="hint">Egy kártya több vizsgatémát is lefedhet; a rendezés a legnagyobb külön gyakoriság alapján történik. A forrásban nem önálló tételként számolt anyag hátul marad.</p>'+entries.map(renderEntry).join('')+'<details class="reviewgroup"><summary>Előismeretek – eredeti tanulási sorrend</summary>'+examUnits.map(([name],i)=>'<h3>'+esc(name)+'</h3>'+examGroup(i).filter(x=>typeof x==='string').map(examFoundation).join('')).join('')+'</details>';
}
function historicalQuizOrder(list){return [...list].map(q=>({q,rows:historySorted.filter(r=>r.quiz.includes(q.id))})).sort(historySort).map(x=>x.q)}
function historicalQuizBadge(q){const rows=historySorted.filter(r=>r.quiz.includes(q.id));const score=historyScore(rows);return historyStar(score,'A kapcsolódó téma gyakorisága')}

function historicalExamPracticeList(){return historicalQuizOrder(quiz.filter(q=>examIds.has(q.id)||historySorted.some(r=>r.quiz.includes(q.id))))}

const historyGlossaryMap={
 "Fourier-transzformáció (DFT)": "Fourier-transzformáció (DFT/FFT)",
 "Inverz Fourier-transzformáció (IDFT)": "Fourier-transzformáció (DFT/FFT)",
 "Gyors Fourier-transzformáció (FFT)": "Fourier-transzformáció (DFT/FFT)",
 "Gradiens (első derivált)": "Gradiens",
 "LoG (Laplacian of Gaussian)": "LoG",
 "Canny-éldetektor": "Canny",
 "Konvolúciós tétel": "Konvolúciós tétel",
 "Entrópia (Shannon)": "Entrópia",
 "Korreláció": "Korreláció / mintaillesztés",
 "Keresztkorreláció (2D)": "Korreláció / mintaillesztés",
 "Normalizált keresztkorreláció": "Korreláció / mintaillesztés",
 "Mintaillesztés (template matching)": "Korreláció / mintaillesztés",
 "Marr–Hildreth-éldetektor": "Marr–Hildreth",
 "Butterworth-felüláteresztő szűrő": "Butterworth-szűrés",
 "Butterworth-aluláteresztő szűrő": "Butterworth-szűrés",
 "Laplace-operátor (Laplacian)": "Laplace-operátor",
 "RLE / futamhossz-kódolás": "Futamhossz-kódolás (RLE)",
 "2D futamhossz / RAC": "Futamhossz-kódolás (RLE)",
 "DCT (diszkrét koszinusztranszformáció)": "JPEG / DCT",
 "JPEG": "JPEG / DCT",
 "Konvolúció": "Konvolúció",
 "Toeplitz-mátrix (1D konvolúció)": "Konvolúció",
 "Shannon-féle kódolási tétel": "Shannon kódolási tétele",
 "Csillagszerű objektum": "Csillagszerű objektum",
 "Moiré-effektus": "Moiré-minta",
 "Gauss-aluláteresztő frekvenciaszűrő": "Gauss-szűrés",
 "Gauss-szűrés (képtér)": "Gauss-szűrés",
 "Gauss-felüláteresztő szűrő": "Gauss-szűrés",
 "Gray-kód": "Gray-kód",
 "Otsu-módszer": "Otsu-küszöbölés",
 "Whittaker–Shannon-mintavételezési tétel": "Whittaker–Shannon mintavételi tétel",
 "Bitsíkkiemelés": "Bitsíkok",
 "Fourier-alakleírás": "Fourier-alakleírás",
 "Gamma-korrekció": "Gamma-korrekció",
 "Hisztogram-kiegyenlítés": "Hisztogramkiegyenlítés",
 "Lokális hisztogram-kiegyenlítés": "Hisztogramkiegyenlítés",
 "Konkavitási fa": "Konvex burok és konkavitási fa",
 "Konvex burok (convex hull)": "Konvex burok és konkavitási fa",
 "Kvantálás": "Kvantálás",
 "Uniform kvantálás": "Kvantálás",
 "Nem uniform kvantálás": "Kvantálás",
 "Uniform mintavételezés": "Mintavételezés",
 "Adaptív mintavételezés": "Mintavételezés",
 "Hu-invariáns momentumok": "Momentumok",
 "Nyers momentumok": "Momentumok",
 "Centrális momentumok": "Momentumok",
 "Normalizált centrális momentumok": "Momentumok",
 "PET (pozitronemissziós tomográfia)": "PET",
 "Szegmentálás": "Szegmentálás (általános)",
 "Dinamikus (lokális) küszöbölés": "Dinamikus küszöbölés",
 "Adaptív küszöbölés": "Dinamikus küszöbölés",
 "Hough-transzformáció (kör)": "Hough-transzformáció",
 "Hough-transzformáció (egyenes)": "Hough-transzformáció",
 "Törésköltség (break cost)": "Törés költsége",
 "Átlagszűrés": "Átlagszűrés",
 "CT (komputertomográfia)": "CT",
 "Dithering": "Dithering",
 "Halftone": "Halftone",
 "MRI": "MR / MRI",
 "Pontoperáció": "Pontoperációk (általános)",
 "Harris/Plessey-sarokdetektor": "Sarokdetektálás",
 "Moravec-sarokdetektor": "Sarokdetektálás",
 "Sobel-operátor": "Sobel",
 "Szegmentálás jósága (TP,TN,FP,FN)": "Szegmentálás kiértékelése",
 "Dice-együttható": "Szegmentálás kiértékelése",
 "Jaccard-index / IoU": "Szegmentálás kiértékelése",
 "Precision / recall": "Szegmentálás kiértékelése",
 "Walsh–Hadamard-transzformáció": "Walsh–Hadamard",
 "Lánckód (chain code)": "8-as lánckód",
 "Alpha-blending": "Alfa-keverés",
 "Álszínezés": "Álszínezés",
 "Zónás maszk": "Bitallokáció és maszkolás",
 "Küszöbös maszk": "Bitallokáció és maszkolás",
 "Bit-allokációs maszk": "Bitallokáció és maszkolás",
 "Normál hisztogram": "Hisztogram",
 "Akkumulált hisztogram (CDF)": "Hisztogram",
 "Lokális hisztogram": "Hisztogram",
 "Normalizált hisztogram": "Hisztogram",
 "RGB-hisztogram": "Hisztogram",
 "Hisztogram-illesztés (specifikáció)": "Hisztogramspecifikáció",
 "Kontraszt széthúzása": "Hisztogramszéthúzás",
 "Hőkamera (infravörös)": "Infravörös képalkotás",
 "Kompaktság": "Kompaktság",
 "Globális / egyszerű küszöbölés": "Küszöbölés (általános)",
 "Sávos küszöbölés": "Küszöbölés (általános)",
 "Többsávos küszöbölés": "Küszöbölés (általános)",
 "Kitakaró küszöbölés": "Küszöbölés (általános)",
 "Logaritmikus leképezés": "Logaritmikus transzformáció",
 "Mediánszűrés": "Mediánszűrés",
 "Negatív / inverzió": "Negálás",
 "Indexelt (palettás) kép": "Paletta és indexkép",
 "Parametrikus kontúr": "Parametrikus kontúr",
 "Régiónövelés (region growing)": "Régiónövelés",
 "p-edrészes küszöbölés": "Területarányos küszöbölés (1/p)",
 "Váz / vázközépvonal (skeleton)": "Váz"
};
function historyGlossaryBadge(name){const source=historyGlossaryMap[name];const row=historicalExamTopics.find(r=>r.name===source);return row?historyStar(row.total,row.name):""}
