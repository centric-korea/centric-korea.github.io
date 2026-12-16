const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const tabs=document.getElementById('tabs'), view=document.getElementById('view');
function card(r,latest){
  const body=`<p class="summary">${esc(r.summary)}</p>
   <ul>${r.highlights.map(h=>`<li>${esc(h)}</li>`).join('')}</ul>
   ${r.note?`<p class="note">${esc(r.note)}</p>`:''}
   <ul class="files">${r.files.map(f=>`<li><div>${esc(f.name)} <span class="size">${esc(f.size||'')}</span></div><a class="btn" href="${esc(f.file)}" target="_blank" rel="noopener">${/\.pdf$/i.test(f.file)?'PDF 보기':'다운로드'}</a></li>`).join('')}</ul>`;
  const head=`<span class="tag">v${esc(r.version)}</span> ${latest?'<span class="tag latest">최신</span> ':''}<span class="date">${esc(r.date)} · ${esc(r.kind||'')}</span>`;
  return latest?`<article class="item"><h3>${head}</h3>${body}</article>`
               :`<details class="item"><summary>${head}</summary>${body}</details>`;
}
function show(id){
  const p=PRODUCTS.find(x=>x.id===id)||PRODUCTS[0];
  tabs.innerHTML=PRODUCTS.map(x=>`<button class="tab${x.id===p.id?' on':''}" data-id="${x.id}">${esc(x.name)}</button>`).join('');
  view.innerHTML=`<h2>${esc(p.full)}</h2>`+p.releases.map((r,i)=>card(r,i===0)).join('');
  tabs.querySelectorAll('button').forEach(b=>b.onclick=()=>{location.hash=b.dataset.id;});
}
const route=()=>show(location.hash.slice(1));
window.addEventListener('hashchange',route);route();
