let glossaryOpen = false;
function glossaryPlain(){
 return ['Fogalom neve\tVizuális mintázat\tRövid funkció',...glossaryGroups.flatMap(([label,rows])=>[label,...rows.map(row=>row.join('\t'))])].join('\n');
}
function glossaryVisual(row){
 const paths=glossaryImages[row[0]]||[];
 const pics=paths.map((path,i)=>'<button type="button" class="glossary-thumb" data-glossary-image="'+esc(path)+'" data-glossary-alt="'+esc(row[0])+'" title="Ábra nagyítása" aria-label="'+esc(row[0]+' – '+(i+1)+'. ábra nagyítása')+'"><img loading="lazy" decoding="async" src="'+esc(path)+'" alt="'+esc(row[0]+' – tananyagábra')+'"></button>').join('');
 return '<div class="glossary-visual">'+(pics?'<div class="glossary-pics">'+pics+'</div>':'')+'<span>'+esc(row[1])+'</span></div>';
}
function glossaryRows(query=''){
 const norm=s=>s.toLocaleLowerCase('hu').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 const terms=norm(query).trim().split(/\s+/).filter(Boolean);
 let count=0;
 const html=glossaryGroups.map(([label,rows],i)=>{
  const found=rows.filter(row=>terms.every(term=>norm(row.join(' ')).includes(term)));
  count+=found.length;
  return found.length?'<tbody><tr class="glossary-group '+(i===0?'priority':'')+'"><th colspan="3" scope="rowgroup">'+esc(label)+' <span>'+found.length+' fogalom</span></th></tr>'+found.map(row=>'<tr><th scope="row">'+esc(row[0])+historyGlossaryBadge(row[0])+'</th><td>'+glossaryVisual(row)+'</td><td>'+esc(row[2])+'</td></tr>').join('')+'</tbody>':'';
 }).join('');
 const table=document.getElementById('glossary-table');
 table.querySelectorAll('tbody').forEach(x=>x.remove());
 table.insertAdjacentHTML('beforeend',html||'<tbody><tr><td colspan="3">Nincs találat.</td></tr></tbody>');
 document.getElementById('glossary-count').textContent=count+' / '+glossaryGroups.reduce((s,g)=>s+g[1].length,0)+' fogalom';
}
function renderGlossary(scroll=true){
 glossaryOpen=true; examOpen=false; bankOpen=false;
 try{localStorage.setItem('pixel-view','glossary')}catch{}
 document.querySelectorAll('[data-day],[data-exam]').forEach(x=>x.classList.remove('active'));
 document.querySelectorAll('[data-glossary]').forEach(x=>x.classList.add('active'));
 const count=glossaryGroups.reduce((s,g)=>s+g[1].length,0);
 main.innerHTML='<section class="hero"><div class="eyebrow">Önálló tanulónap · 6. nap</div><h1>Fogalomtár – képfelismerés</h1><p>Az összeszedett fogalom egyetlen táblázatban: név, vizuális ismertetőjegy, egy mondatos funkció. A korábbi vizsgák és a tételes jegyzet alapján fontos témák elöl vannak; a többi utána következik.</p><div class="chips"><span class="chip">'+count+' fogalom</span><span class="chip">'+glossaryGroups[0][1].length+' kiemelt</span></div></section>'+historyLegend()+'<p class="hint">Összevont vizsgakategóriáknál a közös kategória gyakorisága jelenik meg; nem önálló kérdésszám.</p><div class="glossary-controls"><label for="glossary-search">Keresés</label><div class="glossary-searchrow"><input id="glossary-search" type="search" placeholder="Fogalom, képi jel vagy funkció…" autocomplete="off"><button id="copyGlossary" class="button ghost">Táblázat másolása</button></div><div class="hint" id="glossary-count" role="status"></div><div class="hint">A kis ábrák kattintással nagyíthatók.</div></div><div class="glossary-scroll" tabindex="0" role="region" aria-label="Fogalomtáblázat"><table id="glossary-table" class="glossary-table"><thead><tr><th scope="col">Fogalom neve</th><th scope="col">Vizuális mintázat – mit látok?</th><th scope="col">Rövid funkció – mire jó?</th></tr></thead></table></div><p class="hint">A prioritás a kapott vizsgabeszámolókon, a digi tételeken és a diasorokon alapul, nem garantált kérdéssor. A Canny éldetektor; a Harris sarokdetektor. A diákban a törésköltség (break cost) elnevezés szerepel.</p><div class="bottomnav"><button class="button ghost" data-exam="1">Vizsgafókusz</button><button class="button ghost" data-day="4">Ismétlés</button></div>';
 glossaryRows();
 document.getElementById('glossary-table').addEventListener('click',e=>{
  const button=e.target.closest('[data-glossary-image]');
  if(!button)return;
  const light=document.getElementById('light');
  const img=light.querySelector('img');
  img.src=button.dataset.glossaryImage;
  img.alt=button.dataset.glossaryAlt;
  light.classList.add('open');
 });
 document.getElementById('glossary-search').addEventListener('input',e=>glossaryRows(e.target.value));
 if(scroll)window.scrollTo({top:0,behavior:'instant'});
}
