// Display-only formatting: the source learning text and clipboard remain unchanged.
const sentenceSegmenter=typeof Intl.Segmenter==='function'?new Intl.Segmenter('hu',{granularity:'sentence'}):null;
function studyChunks(text){
  const raw=sentenceSegmenter?[...sentenceSegmenter.segment(text)].map(x=>x.segment):text.match(/[^.!?]+[.!?]?\s*|[^.!?]+$/g)||[text];
  const combined=[];
  let pending='';
  for(const part of raw){
    pending+=part;
    // Keep enumerated steps, abbreviations, and math ranges together.
    if(/^\s*(?:\d+\.|pl\.|kb\.|stb\.|ill\.|ún\.)\s*$/i.test(pending)||!/[\s]$/.test(pending)&&part!==raw[raw.length-1]||/(?:\bpl\.|\bkb\.|\bill\.|\bún\.)\s*$/i.test(pending))continue;
    combined.push(pending);pending='';
  }
  if(pending)combined.push(pending);
  // Keep complete sentences intact. Breaking at semicolons or arrows can
  // separate an explanation from its subject and make it much harder to follow.
  return combined.map(x=>x.trim()).filter(Boolean);
}
const keyTerms=[
'konvolúciós tétel','mintavételi tétel','inverz Fourier-transzformáció','Fourier-transzformáció','Fourier-leírás','nemmaximum-elnyomás','jellemző-szintézis','normalizált keresztkorreláció','szomszédsági fa','konvex kiegészítés','konvex burok','szürkeárnyalatos','sávhatárolt','pontoperáció','pontművelet','globális művelet','lokális művelet','képi információ','mintavételezés','mintavétel','kvantálási hiba','kvantálás','adaptív','uniform','nem uniform','nemlineáris','lineáris','intenzitáskülönbség','intenzitásváltozás','intenzitáseloszlás','felbontás','moiré','aliasing','megszaladás','dithering','hamis kontúr','paletta','indexelt kép','képanalízis','képfeldolgozás','gépi látás','képfúzió','regisztráció','maszkolás','alpha-blending','átszínező függvény','LUT','logaritmus','gamma','negatív','invertálás','kontraszt széthúzása','hisztogram kiegyenlítés','hisztogram széthúzás','kumulatív eloszlás','akkumulált hisztogram','hisztogram','küszöbölés','küszöbérték','bitsík','konvolúció','korreláció','szeparálható','szeparálhatóság','PAD','EXTEND','WRAP','maszk','kernel','Gauss-szűrés','Gauss-simítás','Gauss-zaj','só-bors zaj','Poisson-zaj','átlagoló','súlyozott átlag','mediánszűrés','medián','rank szűrő','szerkesztőelem','erózió','dilatáció','nyitás','zárás','éltérkép','éldetektálás','gradiensmagnitúdó','gradiens','első derivált','második derivált','előjelváltás','nullaátmenet','Laplace','LoG','Marr–Hildreth','Mexican hat','Roberts','Prewitt','Sobel','Frei-Chen','unsharp masking','élesítés','high-boost','Canny','hiszterézis','skálatér','képpiramis','Harris','struktúratenzor','sajátérték','sarokpont','komplex szám','Euler-formula','egységgyök','DFT','IDFT','FFT','DC-komponens','DC','magnitúdó','amplitúdó','fázis','spektrum','szimmetria','aluláteresztő','felüláteresztő','sáváteresztő','sávletiltó','Butterworth','ringing','notch','periodikus zaj','Dirac-fésű','Dirac-delta','sinc','Nyquist-frekvencia','Nyquist','anti-alias','szegmentálás','ground truth','konfúziós mátrix','precision','recall','specificity','accuracy','Dice','Jaccard','volumetrikus hasonlóság','Otsu','p-edrész','élrelaxáció','élkapcsolás','Hough-transzformáció','Hough-tér','akkumulátor','régiónövelés','régióegyesítés','szétválasztás','split-and-merge','homogenitás','mintaillesztés','keresztkorreláció','SAD','SSD','lánckód','különbségkód','kerület','kompaktság','cirkularitás','görbület','hajlítási energia','befoglaló téglalap','rektangularitás','főtengely','melléktengely','excentricitás','konkavitási fa','törésköltség','Euler-szám','vázgráf','váz','momentum','súlypont','invariáns','Hu-momentum','redundancia','entrópia','kódhossz','tömörítési arány','veszteségmentes','veszteséges','Huffman','prefixkód','aritmetikai kódolás','LZW','delta kódolás','predikció','Gray-kód','futamhossz','CAC','WBS','négyes fa','RMS','SNR','Walsh–Hadamard','DCT','JPEG','kvantálótábla','cikkcakk','zigzag','blokkosodás','dekvantálás'
].sort((a,b)=>b.length-a.length);
const regexEscape=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const kwRe=new RegExp('(?<![\\p{L}\\p{N}])(?:'+keyTerms.map(regexEscape).join('|')+')[\\p{L}–-]*(?![\\p{L}\\p{N}])','giu');
const mathKeys=Object.keys(renderedMath).sort((a,b)=>b.length-a.length);
function latexImage(source){const m=renderedMath[source];return '<span class="math-inline" title="'+esc(source)+'"><img loading="lazy" src="math/'+m.file+'" alt="'+esc(source)+'" style="width:'+m.w+'em;vertical-align:-'+m.d+'em" /></span>'; }
function markedText(s){
  const ranges=[];
  const push=(start,end,type)=>{if(start>=0&&end>start&&!ranges.some(r=>start<r.end&&end>r.start)){ranges.push({start,end,type});return true}return false};
  // Prefer manually verified LaTeX expressions over heuristic numeric highlights.
  for(const key of mathKeys){
    let from=0,at;
    while((at=s.indexOf(key,from))!==-1){
      from=at+key.length;
      const before=s[at-1]||'',after=s[from]||'';
      if(/[\p{L}\p{N}_]/u.test(before)&&/^[\p{L}\p{N}_]/u.test(key))continue;
      if(/[\p{L}\p{N}_]/u.test(after)&&/[\p{L}\p{N}_]$/u.test(key))continue;
      push(at,from,'latex');
    }
  }
  // Find complete mathematical expressions, preserving decimal commas,
  // nested brackets, summation limits and exponent notation.
  for(const m of s.matchAll(/(?<![\p{L}\p{N}_])\d+(?:[.,]\d+)?(?:\s*[×·\/\^−+]\s*\d+(?:[.,]\d+)?)+(?:\s*[=≤≥≈]\s*\d+(?:[.,]\d+)?)?/gu))push(m.index,m.index+m[0].length,'formula');
  const rel=/(?<![\p{L}\p{N}])(?:(?:[\p{L}∇ρΔσμγθξ][\p{L}\p{N}_₀₁₂₃²³′']*|\|[^|]{1,30}\|)(?:\([^)]{1,35}\))?(?:\s*\^\s*[\w²³]+)?|\d+(?:[.,]\d+)?(?:\s*bit)?)\s*(?:=|≤|≥|≈|≠|<|>)\s*/gu;
  for(const m of s.matchAll(rel)){
    let depth=0,end=m.index+m[0].length;
    const limit=Math.min(s.length,end+130);
    for(let i=end;i<limit;i++){
      const c=s[i],prev=s[i-1]||'',next=s[i+1]||'';
      if(!depth){
        if(';:!?→'.includes(c)||c===','&&!( /[0-9]/.test(prev)&&/[0-9]/.test(next)))break;
        if(c==='.'&&!( /[0-9]/.test(prev)&&/[0-9]/.test(next))&&prev!=='.'&&next!=='.')break;
        if(/\s/.test(c)){
          const tail=s.slice(i).trimStart();
          if(!tail||/^(?:[\p{L}]{2,}(?:[-–][\p{L}]+)?)(?=[\s,.;:!?]|$)/u.test(tail))break;
        }
      }
      if('([{'.includes(c))depth++;
      if(')]}'.includes(c)){if(!depth)break;depth--;}
      end=i+1;
    }
    const expr=s.slice(m.index,end).trimEnd();
    if(expr.length>m[0].trimEnd().length)push(m.index,m.index+expr.length,'formula');
  }
  for(const m of s.matchAll(/\d+(?:[.,]\d+)?(?:\s*[×·\/\^−+]\s*\d+(?:[.,]\d+)?)+/gu))push(m.index,m.index+m[0].length,'formula');
  const lead=s.match(/^(?:\d+\.\s+)?[^:;.!?=<>]{2,44}:/u);
  if(lead)push(0,lead[0].length,'strong');
  let n=0;
  for(const m of s.matchAll(kwRe)){if(n>=3)break;if(push(m.index,m.index+m[0].length,'strong'))n++;}
  // Highlight important contrasts even when no technical noun is present.
  if(n<2){for(const m of s.matchAll(/\b(?:eltűnik|megmarad|nagyobb|kisebb|változatlan|gyorsabb|lassabb|nemlineáris|veszteséges|veszteségmentes)\b/giu)){if(n>=2)break;if(push(m.index,m.index+m[0].length,'strong'))n++;}}
  let out='',pos=0;
  for(const r of ranges.sort((a,b)=>a.start-b.start)){out+=esc(s.slice(pos,r.start));out+=r.type==='latex'?latexImage(s.slice(r.start,r.end)):r.type==='formula'?'<span class="formula">'+esc(s.slice(r.start,r.end))+'</span>':'<strong>'+esc(s.slice(r.start,r.end))+'</strong>';pos=r.end;}
  return out+esc(s.slice(pos));
}
function studyText(text){
  const chunks=studyChunks(text);
  return '<ul class="study-list">'+chunks.map(c=>'<li'+(c.startsWith('→')?' class="flow-step"':'')+'>'+markedText(c)+'</li>').join('')+'</ul>';
}
