const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const tabs=document.getElementById('tabs'), view=document.getElementById('view');
let compatCat=0;
function card(r,latest){
  const body=`<p class="summary">${esc(r.summary)}</p>
   ${r.highlights.length?`<ul class="hl">${r.highlights.map(h=>`<li>${esc(h)}</li>`).join('')}</ul>`:''}
   ${(r.details||[]).map(d=>`<details class="more"><summary>${esc(d.title)} (${d.items.length})</summary><ul>${d.items.map(i=>`<li>${esc(i)}</li>`).join('')}</ul></details>`).join('')}
   ${r.note?`<p class="note">${esc(r.note)}</p>`:''}
   <ul class="files">${(r.links||[]).map(l=>`<li><div>${esc(l.name)}</div><a class="btn ghost" href="${esc(l.url)}" target="_blank" rel="noopener">열기</a></li>`).join('')}${r.files.map(f=>`<li><div>${esc(f.name)} <span class="size">${esc(f.size||'')}</span></div><a class="btn" href="${esc(f.file)}" target="_blank" rel="noopener">${/\.pdf$/i.test(f.file)?'PDF 보기':'다운로드'}</a></li>`).join('')}</ul>`;
  const meta=[r.date,r.kind].filter(Boolean).map(esc).join(' · ');
  const head=`<span class="tag">v${esc(r.version)}</span> ${latest&&!r.pending?'<span class="tag latest">최신</span> ':''}<span class="date">${meta}</span>`;
  return (latest||r.pending)?`<article class="item"><h3>${head}</h3>${body}</article>`
               :`<details class="item"><summary>${head}</summary>${body}</details>`;
}
function compatTable(t){
  const hasNote=t.rows.some(r=>r.note);
  const head=`<tr><th scope="col">${esc(t.rowHeader||'버전')}</th>${t.columns.map(c=>`<th scope="col">${esc(c)}</th>`).join('')}${hasNote?'<th scope="col">비고</th>':''}</tr>`;
  const body=t.rows.map(r=>`<tr><th scope="row">${esc(r.label)}</th>${r.cells.map(v=>`<td class="${v?'yes':'no'}"><span class="yn" title="${v?'지원':'미지원'}" aria-label="${v?'지원':'미지원'}">${v?'✅':'❌'}</span></td>`).join('')}${hasNote?`<td class="rnote">${esc(r.note||'')}</td>`:''}</tr>`).join('');
  return `<div class="table-scroll" tabindex="0" role="region" aria-label="${esc(t.rowHeader||'호환성')} 호환성 표"><table class="compat-table"><thead>${head}</thead><tbody>${body}</tbody></table></div>${(t.notes||[]).map(n=>`<p class="compat-note">${esc(n)}</p>`).join('')}`;
}
function compatView(p){
  const c=p.compatibility;
  if(compatCat<0||compatCat>=c.categories.length) compatCat=0;
  const cat=c.categories[compatCat], multi=cat.tables.length>1;
  const intro=`PLM Connect(PLMC) 버전별 호환성입니다. 열은 PLM Connect 버전, 행은 대상 제품·운영체제 버전이며 <span class="yn-key yes">✅ 지원</span> · <span class="yn-key no">❌ 미지원</span>을 뜻합니다.${c.updated?` <span class="compat-updated">기준일 ${esc(c.updated)}</span>`:''}`;
  return `<div class="compat">
    <div class="compat-bar"><p class="compat-intro">${intro}</p>${c.source?`<a class="btn ghost" href="${esc(c.source.url)}" target="_blank" rel="noopener">${esc(c.source.name)}</a>`:''}</div>
    <div class="cat-tabs">${c.categories.map((x,i)=>`<button class="cat${i===compatCat?' on':''}" data-cat="${i}" aria-pressed="${i===compatCat}">${esc(x.name)}</button>`).join('')}</div>
    <div class="compat-body">${cat.tables.map(t=>(multi&&t.title?`<h3 class="compat-sub">${esc(t.title)}</h3>`:'')+compatTable(t)).join('')}</div>
    ${c.note?`<p class="note">${esc(c.note)}</p>`:''}
  </div>`;
}
function show(){
  const raw=location.hash.slice(1);
  let p=null, compat=false;
  if(raw.endsWith('-compat')){
    const cand=PRODUCTS.find(x=>x.id===raw.slice(0,-7)&&x.compatibility);
    if(cand){p=cand; compat=true;}
  }
  if(!p) p=PRODUCTS.find(x=>x.id===raw)||PRODUCTS[0];
  if(!p.compatibility) compat=false;
  tabs.innerHTML=PRODUCTS.map(x=>`<button class="tab${x.id===p.id?' on':''}" data-id="${x.id}">${esc(x.name)}</button>`).join('');
  tabs.querySelectorAll('button').forEach(b=>b.onclick=()=>{location.hash=b.dataset.id;});
  let html=`<div class="prod"><h2>${esc(p.full)}</h2>${p.folder?`<a class="btn folder" href="${esc(p.folder.url)}" target="_blank" rel="noopener">${esc(p.folder.name)}</a>`:''}</div>`;
  if(p.compatibility){
    html+=`<div class="subtabs" aria-label="보기 선택"><button class="subtab${compat?'':' on'}" data-sub="${p.id}" aria-pressed="${!compat}">릴리즈 노트</button><button class="subtab${compat?' on':''}" data-sub="${p.id}-compat" aria-pressed="${compat}">호환성 매트릭스</button></div>`;
  }
  if(compat) html+=compatView(p);
  else {const first=p.releases.findIndex(r=>!r.pending); html+=p.releases.map((r,i)=>card(r,i===first)).join('');}
  view.innerHTML=html;
  view.querySelectorAll('.subtab').forEach(b=>b.onclick=()=>{location.hash=b.dataset.sub;});
  view.querySelectorAll('.cat').forEach(b=>b.onclick=()=>{compatCat=+b.dataset.cat; show();});
}
const route=()=>show();
window.addEventListener('hashchange',route);route();
