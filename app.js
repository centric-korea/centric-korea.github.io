const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
document.getElementById('notice-list').innerHTML=NOTICES.map(n=>
 `<div class="item"><h3>${esc(n.title)}</h3><div class="date">${esc(n.date)}</div><p>${esc(n.body)}</p></div>`).join('');
document.getElementById('release-list').innerHTML=RELEASES.map(r=>
 `<div class="item"><h3><span class="tag">v${esc(r.version)}</span></h3><div class="date">${esc(r.date)}</div><ul>${r.changes.map(c=>`<li>${esc(c)}</li>`).join('')}</ul></div>`).join('');
document.getElementById('download-list').innerHTML=DOWNLOADS.map(d=>
 `<li><div>${esc(d.name)} <span class="size">${esc(d.size)}</span></div><a class="btn" href="${esc(d.file)}" download>다운로드</a></li>`).join('');
