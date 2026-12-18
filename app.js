const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const tabs=document.getElementById('tabs'), view=document.getElementById('view');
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
function show(id){
  const p=PRODUCTS.find(x=>x.id===id)||PRODUCTS[0];
  tabs.innerHTML=PRODUCTS.map(x=>`<button class="tab${x.id===p.id?' on':''}" data-id="${x.id}">${esc(x.name)}</button>`).join('');
  view.innerHTML=`<div class="prod"><h2>${esc(p.full)}</h2>${p.folder?`<a class="btn folder" href="${esc(p.folder.url)}" target="_blank" rel="noopener">${esc(p.folder.name)}</a>`:''}</div>`+(()=>{const first=p.releases.findIndex(r=>!r.pending);return p.releases.map((r,i)=>card(r,i===first));})().join('');
  tabs.querySelectorAll('button').forEach(b=>b.onclick=()=>{location.hash=b.dataset.id;});
}
const route=()=>show(location.hash.slice(1));
window.addEventListener('hashchange',route);route();
