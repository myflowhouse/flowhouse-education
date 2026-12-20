/* flowhouse education academy: production dashboard and launch readiness (private, admin only).
   PRODUCTION extends the founder filming dashboard: the flowbarre 100-hour shot list keeps its status and
   video link in the same store (cert.film), so both dashboards always agree. Everything else (shoot batches,
   scripts, shot lists, crew, releases, costs, shared lessons for other programs) is saved in this browser
   only until a backend and a private video host are connected. */
window.FH = window.FH || {};
(function(FH){
'use strict';
const A = FH.A, esc = FH.esc;
const G = (path) => FH.gate('admin', path);
const opt = (v, l, cur) => `<option value="${esc(v)}" ${String(v)===String(cur)?'selected':''}>${esc(l)}</option>`;
const fld = (label, html, wide) => `<label class="ad-f ${wide?'ad-f--w':''}"><span>${label}</span>${html}</label>`;
const inp = (name, v, extra) => `<input name="${name}" value="${esc(v==null?'':v)}" ${extra||''}>`;
const ta = (name, v, rows, ph) => `<textarea name="${name}" rows="${rows||3}" ${ph?`placeholder="${esc(ph)}"`:''}>${esc(v==null?'':v)}</textarea>`;
const formData = (el) => Object.fromEntries(new FormData(el.closest('form')).entries());
const head = (crumbs, title, right) => `<div class="ad-h"><p class="ad-crumb">${crumbs.map(([h,t]) => h?`<a href="${h}">${esc(t)}</a>`:esc(t)).join(' / ')}</p><div class="ad-h__r"><h1>${esc(title)}</h1>${right||''}</div></div>`;
const page = (path, inner) => FH.shell(path, `<div class="ad">${inner}<p class="ad-store">Saved in this browser only. Other admins and devices see these records once a backend is connected.</p></div>`);
let inited = false; const ready = () => { if (!inited) { A.init(); inited = true; } };

/* ---------- production data ---------- */
const STAT = ['Not filmed','Filmed','Edited','Uploaded'];
const APPR = {'':'Not reviewed', changes:'Changes requested', approved:'Approved'};
const PRI = [['shared','1 · Shared anatomy and teaching'],['flowbarre','2 · flowbarre'],['flowformer','3 · FlowFormer'],['reformer-yin','4 · Reformer Yin'],['flowsculpt','5 · FlowSculpt']].filter(x => !A.paused(x[0])).map((x,i) => [x[0], (i+1)+' · '+x[1].replace(/^\d+ · /,'')]);
const ALLP = ['flowbarre','flowformer','reformer-yin','flowsculpt'].filter(p => !A.paused(p));
const prod = () => Object.assign({items:[], meta:{}, batches:[], releases:[], costs:[], seeded:0}, A.get('prod', {}));
const saveProd = (o) => A.set('prod', o);
const pname = (id) => (A.prog(id)||{name:id}).name;
/* shared foundational content gets one production item per unit, used by all four programs */
const seed = () => { const P = prod(); if (P.seeded) return P;
  A.FOUNDATIONS.forEach(f => { if (!P.items.find(x=>x.fd===f.id)) P.items.push({id:'pi-'+f.id, fd:f.id, title:f.t+' (shared lessons)', programs:ALLP.slice(), status:'Not filmed', url:'', len:''}); });
  P.seeded = 1; saveProd(P); return P; };
/* rows: flowbarre 100-hour shot list (synced with the filming dashboard) + academy items */
const rows = () => { const P = seed(); const out = [];
  const F = (FH.cert && FH.cert.film) ? FH.cert.film() : {};
  ((FH.cert && FH.cert.filmRows) ? FH.cert.filmRows() : []).forEach(r => { const m = P.meta[r.k]||{};
    out.push({k:r.k, cert:true, title:r.title, sub:'flowbarre 100 · Module '+r.mod, programs:(m.programs||['flowbarre']).filter(p => !A.paused(p)), status:(F[r.k]||{}).status||r.status, url:(F[r.k]||{}).url||r.url, len:(F[r.k]||{}).len||r.len,
      script:m.script!=null?m.script:r.outline.join('\n'), shots:m.shots!=null?m.shots:(r.pts||[]).join('\n'), eqDefault:r.eq, setupDefault:r.setup, m}); });
  P.items.forEach(it => { const m = P.meta[it.id]||{}; out.push({k:it.id, cert:false, item:it, title:it.title, sub:it.fd?'Shared foundations':'Academy', programs:(it.programs||[]).filter(p => !A.paused(p)), status:it.status||'Not filmed', url:it.url||'', len:it.len||'', script:m.script||'', shots:m.shots||'', m}); });
  out.forEach(r => { r.pri = r.programs.length>1 || r.item&&r.item.fd ? 'shared' : (r.programs[0]||'flowsculpt'); r.appr = r.m.appr||''; r.shoot = r.m.shoot||''; r.cost = A.money(r.m.cost); });
  return out; };
const setRow = (k, fn, certFields) => { const P = prod(); const m = (P.meta[k] = P.meta[k]||{}); const it = P.items.find(x=>x.id===k);
  const c = {}; fn(m, c); if (it) Object.assign(it, c); saveProd(P);
  if (!it && Object.keys(c).length && FH.cert) { const F = FH.cert.film(); F[k] = Object.assign(F[k]||{}, c, {at:A.today()}); FH.store.set('cert.film', F); } };
const crewName = (id) => (A.educators().find(e=>e.id===id)||{}).name || id;
const releaseOk = (P, name) => P.releases.some(r => r.name.toLowerCase()===String(name).toLowerCase() && r.signed);

/* ---------- production dashboard ---------- */
const TABS = [['list','Shot list'],['3d','3D Anatomy'],['batches','Shoot batches'],['releases','Media releases'],['costs','Costs']];
FH.route('#/admin/academy/production', (q, path) => { const g = G(path); if (g!==null) return g; ready(); FH._title = 'Production'; const P = seed();
  const qq = FH.query(); const t = qq.t||'list'; const R = rows(); const cnt = (s) => R.filter(r=>r.status===s).length;
  const tot = R.reduce((a,r)=>a+r.cost,0) + P.batches.reduce((a,b)=>a+A.money(b.cost),0) + P.costs.reduce((a,c)=>a+A.money(c.amount),0);
  let body = '';
  if (t==='list') { const fp = qq.pri||'', fs = qq.status||'', fb = qq.shoot||''; const vis = R.filter(r => (!fp||r.pri===fp) && (!fs||r.status===fs) && (!fb||r.shoot===fb));
    body = `<form class="ad-form ad-form--row">${fld('Priority', `<select data-change="prFilter" data-f="pri"><option value="">All</option>${PRI.map(([k,v])=>opt(k,v,fp)).join('')}</select>`)}${fld('Status', `<select data-change="prFilter" data-f="status"><option value="">All</option>${STAT.map(s=>opt(s,s,fs)).join('')}</select>`)}${fld('Shoot', `<select data-change="prFilter" data-f="shoot"><option value="">All</option>${P.batches.map(b=>opt(b.id,b.name,fb)).join('')}</select>`)}</form>
     ${PRI.map(([k,v]) => { const rs = vis.filter(r=>r.pri===k); if (!rs.length) return ''; return `<h2 class="ad-h2">${esc(v)} <small class="ad-mut">${rs.filter(r=>r.status==='Uploaded').length} of ${rs.length} uploaded</small></h2>
       <table class="ad-tbl"><thead><tr><th>Lesson</th><th>Programs</th><th>Shoot</th><th>Status</th><th>Approval</th><th>Video</th></tr></thead><tbody>${rs.map(r => { const b = P.batches.find(x=>x.id===r.shoot);
         return `<tr><td><a href="#/admin/academy/production/i/${encodeURIComponent(r.k)}">${esc(r.title)}</a><br><small class="ad-mut">${esc(r.sub)}${r.len?' · '+esc(r.len):''}</small></td><td><small>${r.programs.map(pname).map(esc).join(', ')}</small></td><td><small>${b?esc(b.name)+(b.date?' · '+A.fmtDate(b.date):''):'<span class="ad-mut">Not scheduled</span>'}</small></td>
           <td><select data-change="prSet" data-k="${esc(r.k)}" data-f="status">${STAT.map(s=>opt(s,s,r.status)).join('')}</select></td><td><small>${esc(APPR[r.appr])}</small></td><td>${r.url?`<a class="ad-link" href="${esc(r.url)}" target="_blank" rel="noopener">Open</a>`:'<span class="ad-mut">None</span>'}</td></tr>`; }).join('')}</tbody></table>`; }).join('')}
     <form class="ad-form ad-form--row"><h2 class="ad-h2" style="flex-basis:100%">Add a lesson to film</h2>${fld('Title', inp('title','', 'placeholder="e.g. FlowFormer footwork demonstration"'))}${ALLP.map(p=>`<label class="ad-chk"><input type="checkbox" name="p:${p}"> ${esc(pname(p))}</label>`).join('')}<button class="ad-btn ad-btn--g" type="button" data-act="prAdd">Add</button></form>
     <p class="ad-mut">Lessons used by more than one program are listed first. The flowbarre 100-hour lessons share their status and video links with the <a href="#/admin/filming">founder filming dashboard</a>. The older lesson-by-lesson <a href="#/admin/production">Production list</a> for the manual courses is still available.</p>`; }
  if (t==='batches') body = `${P.batches.map((b,i) => { const rs = R.filter(r=>r.shoot===b.id);
     return `<section class="ad-box"><form class="ad-form"><div class="ad-grid3">${fld('Batch name', inp('name', b.name))}${fld('Shoot date', `<input type="date" name="date" value="${esc(b.date||'')}">`)}${fld('Status', `<select name="status">${['Planned','Scheduled','Filmed','In editing','Complete'].map(s=>opt(s,s,b.status||'Planned')).join('')}</select>`)}${fld('Filming location', inp('loc', b.loc||'', 'placeholder="e.g. Flowhouse, Rehoboth Beach"'))}${fld('Equipment', inp('eq', b.eq||'', 'placeholder="Cameras, audio, lights, FlowFormers, barre, props"'))}${fld('Batch cost', inp('cost', b.cost||'', 'placeholder="$"'))}</div>
       <fieldset class="ad-f ad-f--w"><legend>Educators and crew</legend>${A.educators().map(e=>`<label class="ad-chk"><input type="checkbox" name="ed:${e.id}" ${(b.crew||[]).includes(e.id)?'checked':''}> ${esc(e.name)}</label>`).join('')}</fieldset>
       ${fld('Demonstration models (one per line)', ta('models', (b.models||[]).join('\n'), 2), true)}${fld('Notes', ta('notes', b.notes||'', 2), true)}
       <p class="ad-acts"><button class="ad-btn" type="button" data-act="prBatchSave" data-i="${i}">Save batch</button><span class="ad-mut">${rs.length} lessons assigned${(b.models||[]).filter(n=>!releaseOk(P,n)).length?' · <b>Missing media release: '+(b.models||[]).filter(n=>!releaseOk(P,n)).map(esc).join(', ')+'</b>':''}</span><button class="ad-link ad-danger" type="button" data-act="prBatchDel" data-i="${i}">Remove</button></p></form></section>`; }).join('')||'<p class="ad-mut">No shoot batches yet.</p>'}
    <p class="ad-acts"><button class="ad-btn" data-act="prBatchAdd">Add a shoot batch</button></p>`;
  if (t==='3d') body = FH.A3 ? FH.A3.tab(qq) : '';
  if (t==='releases') body = `<p class="ad-mut">Keep a signed media release for every educator, model and student who appears on camera. Upload the signed copy so it stays with the record.</p>
    <table class="ad-tbl"><thead><tr><th>Name</th><th>Role</th><th>Signed</th><th>Scope</th><th>File</th><th></th></tr></thead><tbody>${P.releases.map((r,i)=>`<tr><td>${esc(r.name)}</td><td>${esc(r.role||'')}</td><td>${r.signed?A.fmtDate(r.signed):'<b>Not signed</b>'}</td><td><small>${esc(r.scope||'')}</small></td><td>${r.fileId?`<a class="ad-link" href="#" data-fid="${esc(r.fileId)}" data-name="${esc(r.fname||'release')}">${esc(r.fname||'File')}</a>`:'<span class="ad-mut">None</span>'}</td><td><button class="ad-link ad-danger" data-act="prRelDel" data-i="${i}">Remove</button></td></tr>`).join('')||'<tr><td colspan="6" class="ad-mut">No releases recorded yet.</td></tr>'}</tbody></table>
    <form class="ad-form ad-form--row">${fld('Name', inp('name',''))}${fld('Role', `<select name="role">${['Educator','Demonstration model','Student','Crew'].map(x=>opt(x,x,'')).join('')}</select>`)}${fld('Date signed', '<input type="date" name="signed">')}${fld('Scope', inp('scope','', 'placeholder="e.g. Course videos and marketing"'))}${fld('Signed copy', '<input type="file" name="file">')}<button class="ad-btn ad-btn--g" type="button" data-act="prRelAdd">Add</button></form>`;
  if (t==='costs') { const bc = P.batches.filter(b=>A.money(b.cost)); const ic = R.filter(r=>r.cost);
    body = `<div class="ad-sum"><div><b>${A.usd(tot)}</b><small>Total production cost</small></div><div><b>${A.usd(bc.reduce((a,b)=>a+A.money(b.cost),0))}</b><small>Shoot batches</small></div><div><b>${A.usd(ic.reduce((a,r)=>a+r.cost,0))}</b><small>Individual lessons</small></div><div><b>${A.usd(P.costs.reduce((a,c)=>a+A.money(c.amount),0))}</b><small>Other costs</small></div></div>
    <table class="ad-tbl"><thead><tr><th>Item</th><th>Category</th><th>Date</th><th>Amount</th><th></th></tr></thead><tbody>${bc.map(b=>`<tr><td>${esc(b.name)}</td><td>Shoot batch</td><td>${A.fmtDate(b.date)}</td><td>${esc(b.cost)}</td><td></td></tr>`).join('')}${ic.map(r=>`<tr><td>${esc(r.title)}</td><td>Lesson</td><td></td><td>${A.usd(r.cost)}</td><td></td></tr>`).join('')}${P.costs.map((c,i)=>`<tr><td>${esc(c.label)}</td><td>${esc(c.cat||'')}</td><td>${A.fmtDate(c.date)}</td><td>${esc(c.amount)}</td><td><button class="ad-link ad-danger" data-act="prCostDel" data-i="${i}">Remove</button></td></tr>`).join('')||''}</tbody></table>
    <form class="ad-form ad-form--row">${fld('Item', inp('label','', 'placeholder="e.g. Editing, music licensing, equipment rental"'))}${fld('Category', `<select name="cat">${['Videography','Editing','Equipment','Models','Location','Music licensing','Other'].map(x=>opt(x,x,'')).join('')}</select>`)}${fld('Date', '<input type="date" name="date">')}${fld('Amount', inp('amount','', 'placeholder="$"'))}<button class="ad-btn ad-btn--g" type="button" data-act="prCostAdd">Add cost</button></form><p class="ad-mut">Tracking only. Educator compensation is recorded on each educator\u2019s page.</p>`; }
  FH.after(() => A.hydrate());
  const up = cnt('Uploaded');
  return page(path, head([['#/admin/academy','Academy'],[null,'Production']], 'Production dashboard', `<a class="ad-link" href="#/admin/filming">flowbarre 100 filming dashboard \u2192</a>`) +
    `<p class="ad-note"><b>Private.</b> Filming order: shared anatomy and teaching content first, then flowbarre, FlowFormer${A.paused('reformer-yin')?'':', Reformer Yin'} and FlowSculpt.</p>
    <div class="ad-sum">${STAT.map(s=>`<div><b>${cnt(s)}</b><small>${s}</small></div>`).join('')}<div><b>${R.filter(r=>r.appr==='approved').length}</b><small>Approved</small></div><div><b>${P.batches.filter(b=>b.date&&b.date>=A.today()).length}</b><small>Upcoming shoots</small></div></div>
    <div class="ad-bar"><i style="width:${R.length?Math.round(up/R.length*100):0}%"></i></div>
    <nav class="ad-tabs">${TABS.map(([k,l])=>`<a href="#/admin/academy/production?t=${k}" ${t===k?'aria-current="page"':''}>${l}</a>`).join('')}</nav>${body}`);
});
FH.changes.prFilter = (el) => { const q = Object.assign({}, FH.query(), {[el.dataset.f]:el.value}); const s = Object.entries(q).filter(([,v])=>v).map(([k,v])=>k+'='+encodeURIComponent(v)).join('&'); location.hash = '#/admin/academy/production'+(s?'?'+s:''); };
FH.changes.prSet = (el) => { setRow(el.dataset.k, (m, c) => { c[el.dataset.f] = el.value; }); FH.toast('Saved'); FH.rerender(); };
FH.acts.prAdd = (el) => { const d = formData(el); if (!d.title.trim()) return; const ps = ALLP.filter(p=>d['p:'+p]); if (!ps.length) { FH.toast('Choose at least one program'); return; } const P = prod(); P.items.push({id:A.uid('pi'), title:d.title.trim(), programs:ps, status:'Not filmed', url:'', len:''}); saveProd(P); FH.toast('Added'); FH.rerender(); };
FH.acts.prBatchAdd = () => { const P = prod(); P.batches.push({id:A.uid('sb'), name:'Shoot '+(P.batches.length+1), date:'', status:'Planned', crew:[], models:[]}); saveProd(P); FH.rerender(); };
FH.acts.prBatchSave = (el) => { const d = formData(el); const P = prod(); const b = P.batches[+el.dataset.i]; Object.assign(b, {name:d.name.trim()||b.name, date:d.date, status:d.status, loc:d.loc.trim(), eq:d.eq.trim(), cost:d.cost.trim(), notes:d.notes, models:d.models.split('\n').map(x=>x.trim()).filter(Boolean), crew:A.educators().filter(e=>d['ed:'+e.id]).map(e=>e.id)}); saveProd(P); FH.toast('Batch saved'); FH.rerender(); };
FH.acts.prBatchDel = (el) => { if (!confirm('Remove this shoot batch?')) return; const P = prod(); const b = P.batches.splice(+el.dataset.i,1)[0]; Object.values(P.meta).forEach(m => { if (m.shoot===b.id) m.shoot=''; }); saveProd(P); FH.rerender(); };
FH.acts.prRelAdd = async (el) => { const f = el.closest('form'); const d = formData(el); if (!d.name.trim()) return; let m = null; const file = f.file.files[0]; if (file) m = await A.files.put(file); const P = prod(); P.releases.push({name:d.name.trim(), role:d.role, signed:d.signed, scope:d.scope.trim(), fileId:m&&m.fileId, fname:m&&m.name}); saveProd(P); FH.rerender(); };
FH.acts.prRelDel = (el) => { const P = prod(); P.releases.splice(+el.dataset.i,1); saveProd(P); FH.rerender(); };
FH.acts.prCostAdd = (el) => { const d = formData(el); if (!d.label.trim()||!d.amount.trim()) return; const P = prod(); P.costs.push({label:d.label.trim(), cat:d.cat, date:d.date, amount:d.amount.trim()}); saveProd(P); FH.rerender(); };
FH.acts.prCostDel = (el) => { const P = prod(); P.costs.splice(+el.dataset.i,1); saveProd(P); FH.rerender(); };

/* one lesson: script, shot list, crew, location, equipment, approval, video link, cost */
FH.route('#/admin/academy/production/i/:k', (q, path) => { const g = G(path); if (g!==null) return g; ready(); const P = seed(); const r = rows().find(x=>x.k===q.k); if (!r) return null; FH._title = r.title; const m = r.m; const E = A.educators();
  const miss = (m.models||[]).filter(n=>!releaseOk(P,n));
  return page(path, head([['#/admin/academy','Academy'],['#/admin/academy/production','Production'],[null,r.sub]], r.title) +
   `<form class="ad-form"><section class="ad-box"><h2>Programs using this lesson</h2>${ALLP.map(p=>`<label class="ad-chk"><input type="checkbox" name="p:${p}" ${r.programs.includes(p)?'checked':''}> ${esc(pname(p))}</label>`).join('')}<p class="ad-mut">Tick more than one program to film it once and use it everywhere. Shared lessons move to the top of the filming order.</p></section>
    <section class="ad-box"><h2>Shoot</h2><div class="ad-grid3">${fld('Shoot batch', `<select name="shoot"><option value="">Not scheduled</option>${P.batches.map(b=>opt(b.id,b.name+(b.date?' · '+A.fmtDate(b.date):''),r.shoot)).join('')}</select>`)}${fld('Filming location', inp('loc', m.loc||'', 'placeholder="Uses the batch location if blank"'))}${fld('Equipment', inp('eq', m.eq||'', `placeholder="${esc(r.eqDefault||'Cameras, audio, FlowFormer, barre, props')}"`))}${fld('Length', inp('len', r.len||''))}${fld('Status', `<select name="status">${STAT.map(s=>opt(s,s,r.status)).join('')}</select>`)}${fld('Approval', `<select name="appr">${Object.entries(APPR).map(([k,v])=>opt(k,v,r.appr)).join('')}</select>`)}</div>
     <fieldset class="ad-f ad-f--w"><legend>Assigned educators</legend>${E.map(e=>`<label class="ad-chk"><input type="checkbox" name="ed:${e.id}" ${(m.eds||[]).includes(e.id)?'checked':''}> ${esc(e.name)}</label>`).join('')}</fieldset>
     ${fld('Demonstration models (one per line)', ta('models', (m.models||[]).join('\n'), 2), true)}${miss.length?`<p class="ad-alert">No signed media release on file for: ${miss.map(esc).join(', ')}. Add it in <a href="#/admin/academy/production?t=releases">Media releases</a>.</p>`:''}</section>
    <section class="ad-box"><h2>Script and shot list</h2>${fld('Script or talking points', ta('script', r.script, 8), true)}${fld('Shot list (one shot per line)', ta('shots', r.shots, 5, 'e.g. Wide, side angle; close-up on feet; cue to camera'), true)}${r.cert?`<p class="ad-mut">Starts from the outline in the flowbarre 100-hour lesson. Your edits are saved here; the lesson itself is unchanged.</p>`:''}</section>
    <section class="ad-box"><h2>Video and cost</h2><div class="ad-grid3">${fld('Video upload link', inp('url', r.url||'', 'placeholder="https://vimeo.com/\u2026"'))}${fld('Production cost for this lesson', inp('cost', m.cost||'', 'placeholder="$"'))}${fld('Editor', inp('editor', m.editor||''))}</div>${fld('Editing notes', ta('enotes', m.enotes||'', 3), true)}</section>
    <p class="ad-acts"><button class="ad-btn" type="button" data-act="prSave" data-k="${esc(r.k)}">Save</button>${r.cert?'':`<button class="ad-link ad-danger" type="button" data-act="prDel" data-k="${esc(r.k)}">Remove</button>`}</p></form>`);
});
FH.acts.prSave = (el) => { const d = formData(el); setRow(el.dataset.k, (m, c) => { Object.assign(m, {programs:ALLP.filter(p=>d['p:'+p]), shoot:d.shoot, loc:d.loc.trim(), eq:d.eq.trim(), appr:d.appr, eds:A.educators().filter(e=>d['ed:'+e.id]).map(e=>e.id), models:d.models.split('\n').map(x=>x.trim()).filter(Boolean), script:d.script, shots:d.shots, cost:d.cost.trim(), editor:d.editor.trim(), enotes:d.enotes}); Object.assign(c, {status:d.status, url:d.url.trim(), len:d.len.trim()}); }); FH.toast('Saved'); FH.rerender(); };
FH.acts.prDel = (el) => { if (!confirm('Remove this lesson from the production list?')) return; const P = prod(); P.items = P.items.filter(x=>x.id!==el.dataset.k); delete P.meta[el.dataset.k]; saveProd(P); location.hash = '#/admin/academy/production'; };

/* ---------- launch readiness: one private overview ---------- */
const DEC = [
  {id:'d-fs-tuition', t:'FlowSculpt public and Flowhouse instructor tuition', d:'Listed as TBD.'},
  {id:'d-manual-prices', t:'Printed manual prices', d:'Proposed prices are in the private rates file, pending production costs.'},
  {id:'d-standards', t:'Assessment standards and reassessment fee', d:'Proposed 80% pass marks, safety criteria, one complimentary reassessment, $75 after that.'},
  {id:'d-faculty', t:'Faculty appointments', d:'Proposed educator roles (in the private rates file), and your own title.'},
  {id:'d-refunds', t:'Refund policy and enrollment agreement', d:'Kept in draft until regulatory requirements are confirmed.'},
  {id:'d-foundations', t:'Shared foundational content', d:'Which existing lessons become shared modules for every program.'},
  {id:'d-anat-review', t:'Anatomy exam professional review', d:'Anatomy & Movement Science Examination (50 questions, 80% to pass) is in draft for every program. Needs a qualified reviewer before students can take it. FlowSculpt method questions still to be written.'},
  {id:'d-fb-paths', t:'flowbarre pathways: BFA review', d:'Revised syllabus adds Fully Online alongside Hybrid. Same curriculum, standards and 100 hours. Pending BFA review before it is presented as BFA-aligned.'},
  {id:'d-ry-launch', t:'Reformer Yin return', d:'Paused and hidden everywhere. Planned to come back in about three months.'},
  {id:'d-ff-curriculum', t:'FlowFormer online hours vs lesson time', d:'Check the published online study hours against the lesson time in the portal.'}
];
const DST = {open:'Open', progress:'In progress', decided:'Decided'};
FH.route('#/admin/academy/launch', (q, path) => { const g = G(path); if (g!==null) return g; ready(); FH._title = 'Launch readiness'; const ps = A.programs(); const L = A.get('launch', {}); const Pd = rows();
  const H = (pid) => ((FH.site.programs||{})[pid]||{}).hours||[]; const hv = (pid,k) => { const r = H(pid).find(x=>x.k===k); return r ? parseFloat(r.v) : null; };
  const cur = ps.map(p => { const mods = A.modules(p, {all:true}); const pub = A.modules(p); const les = A.allLessons(p); const dr = A.allLessons(p,{all:true}).filter(l=>l.status==='draft').length; const empty = pub.filter(m=>!A.lessons(m).length).length; const min = les.reduce((a,l)=>a+(+l.min||0),0); const on = hv(p.id,'Online study');
    const reqH = (p.reqs||[]).filter(q=>A.HOURCATS.includes(q.kind)).map(q=>({k:q.kind, t:q.target, pub:hv(p.id,{attendance:'In-studio contact',observation:'Observation',practice:'Personal practice',teaching:'Practice teaching'}[q.kind])}));
    const mism = reqH.filter(x => x.pub!=null && x.t!=null && +x.t!==x.pub);
    return {p, n:pub.length, all:mods.length, les:les.length, dr, empty, min, on, mism, std:A.std(p)}; });
  const vids = (pid) => { const rs = Pd.filter(r=>r.programs.includes(pid)); return {n:rs.length, up:rs.filter(r=>r.status==='Uploaded').length}; };
  const E = A.educators(); const S = A.students(); const shop = A.shop(); const C = A.compliance(); const B = FH.store.get('cert.bfa',{});
  const enr = S.map(s=>A.rec(s.id)); const paid = enr.reduce((a,r)=>a+Object.keys(r.paid||{}).length,0); const nEn = enr.reduce((a,r)=>a+Object.keys(r.enroll||{}).filter(id => !A.paused(id)).length,0);
  const tag = (ok, txt) => `<span class="ad-st ad-st--${ok?'published':'draft'}">${esc(txt)}</span>`;
  const row = (t, d, st, href) => `<li><span><b>${t}</b><small>${d}</small></span><span class="ad-acts">${st}${href?`<a class="ad-link" href="${href}">Open</a>`:''}</span></li>`;
  return page(path, head([['#/admin/academy','Academy'],[null,'Launch readiness']], 'Launch readiness') +
   `<p class="ad-note"><b>Private.</b> One view of what is ready and what is still open. Refund policies and legal agreements stay in draft until regulatory requirements are confirmed.</p>
   <section class="ad-box"><h2>Curriculum completion</h2><table class="ad-tbl"><thead><tr><th>Program</th><th>Modules</th><th>Lessons</th><th>Draft lessons</th><th>Modules without lessons</th><th>Lesson time vs online study hours</th><th>Hour targets</th><th>Standards</th></tr></thead><tbody>${cur.map(c=>`<tr><td><a href="#/admin/academy/p/${c.p.id}?t=curriculum">${esc(c.p.name)}</a>${c.p.status==='draft'?' <small class="ad-mut">(draft)</small>':''}</td><td>${c.n}${c.all!==c.n?' <small class="ad-mut">+'+(c.all-c.n)+' draft</small>':''}</td><td>${c.les}</td><td>${c.dr}</td><td>${c.empty?'<b>'+c.empty+'</b>':0}</td><td><small>${A.fmtMin(c.min)||'0 min'} of ${c.on!=null?c.on+' hours':'not set'}</small></td><td>${c.mism.length?'<b>'+c.mism.length+' differ from program page</b>':'<small>Match</small>'}</td><td>${tag(c.std.status==='final', c.std.status==='final'?'Final':'Draft')}</td></tr>`).join('')}</tbody></table>
    <p class="ad-mut">Public program pages and the student portal read module and lesson counts from this same curriculum, so they always match. Hours on the program pages come from the published program data.</p></section>
   <section class="ad-box"><h2>Video production</h2><ul class="ad-rows">${[['shared','Shared anatomy and teaching']].concat(ALLP.map(p=>[p,pname(p)])).map(([k,l]) => { const v = k==='shared' ? (rs => ({n:rs.length, up:rs.filter(r=>r.status==='Uploaded').length}))(Pd.filter(r=>r.pri==='shared')) : vids(k); return row(esc(l), v.n ? v.up+' of '+v.n+' videos uploaded' : 'No lessons on the shot list yet', tag(v.n && v.up===v.n, v.n&&v.up===v.n?'Done':v.up?'In progress':'Not started')); }).join('')}</ul><p class="ad-acts"><a class="ad-link" href="#/admin/academy/production">Production dashboard</a></p></section>
   <section class="ad-box"><h2>Educator onboarding</h2><ul class="ad-rows">${E.map(e => { const steps = [['Appointment confirmed', e.appt==='confirmed'], ['Qualifications recorded', !!(e.qual||'').trim()], ['Programs assigned', ps.some(p=>(p.educators||[]).includes(e.id))], ['Compensation approved', (e.comp||[]).some(c=>c.status==='approved')]]; const done = steps.filter(x=>x[1]).length;
      return row(esc(e.name)+(e.focus?' · '+esc(e.focus):''), steps.map(([t,ok])=>(ok?'\u2713 ':'\u25cb ')+t).join(' · '), tag(done===steps.length, done+' of '+steps.length), '#/admin/academy/educators/'+e.id); }).join('')||'<li class="ad-mut">No educators yet.</li>'}</ul></section>
   <section class="ad-box"><h2>Student portal</h2><ul class="ad-rows">
     ${row('Lessons, modules and progress', 'Working in this browser', tag(true,'Built'))}
     ${row('Module release controls', 'Dates, previous module, quiz score, assignment approval, attendance and educator approval', tag(true,'Built'))}
     ${row('Private schedules and deadlines', 'Shown to assigned students in their portal', tag(true,'Built'))}
     ${row('Student accounts and sign-in', 'Needs an authentication service', tag(false,'Needs backend'))}
     ${row('Saving progress across devices', 'Needs a database', tag(false,'Needs backend'))}
     ${row('Lesson video hosting', 'Needs a private video host', tag(false,'Needs backend'))}</ul></section>
   <section class="ad-box"><h2>Enrollment and payments</h2><ul class="ad-rows">
     ${row('Enrollments', nEn+' enrollment'+(nEn===1?'':'s')+' · '+paid+' paid in full', '', '#/admin/academy/students')}
     ${row('Tuition and payment plans', 'Full payment, or deposit plus three monthly installments with no added fees. Shown on the program pages.', tag(true,'Published'))}
     ${row('Online payments', 'Not connected. Needs a payment provider (deposits, installments, refunds).', tag(false,'Needs backend'))}
     ${row('Printed manual orders', shop.orders.length+' order request'+(shop.orders.length===1?'':'s')+' · prices '+(shop.products.some(x=>x.status==='live')?'partly live':'in draft'), tag(false,'Draft'), '#/admin/academy/shop')}
     ${row('Private studio trainings', A.partners().length+' studio'+(A.partners().length===1?'':'s')+' tracked', '', '#/admin/academy/partners')}</ul></section>
   <section class="ad-box"><h2>BFA application</h2><ul class="ad-rows">${row('flowbarre Education Partner application', 'The 100-hour allocation is confirmed. flowbarre is not a BFA Education Partner until approval arrives.'+(B.submitted?' Submitted '+A.fmtDate(B.submitted)+'.':''), tag(false,'Pending'), '#/admin/bfa')}</ul></section>
   <section class="ad-box"><h2>Regulatory requirements</h2><ul class="ad-rows">${C.items.map(x => row(esc(x.t), esc(x.notes||x.d), tag(x.status==='confirmed', ({'not-started':'Not started','in-progress':'In progress','waiting':'Waiting on a response','confirmed':'Confirmed in writing'})[x.status]||x.status), '#/admin/academy/compliance')).join('')}</ul></section>
   <section class="ad-box"><h2>Outstanding business decisions</h2><ul class="ad-rows">${DEC.concat(L.extra||[]).map(x => { const v = (L.dec||{})[x.id]||{}; return `<li><span><b>${esc(x.t)}</b><small>${esc(x.d)}${v.note?' · '+esc(v.note):''}</small></span><span class="ad-acts"><select data-change="lrDec" data-id="${x.id}">${Object.entries(DST).map(([k,l])=>opt(k,l,v.st||'open')).join('')}</select></span></li>`; }).join('')}</ul>
     <form class="ad-form ad-form--row">${fld('Add a decision', inp('t','', 'placeholder="What needs deciding"'))}${fld('Details', inp('d',''))}<button class="ad-btn ad-btn--g" type="button" data-act="lrAdd">Add</button></form></section>`);
});
FH.changes.lrDec = (el) => { const L = A.get('launch', {}); L.dec = L.dec||{}; L.dec[el.dataset.id] = Object.assign(L.dec[el.dataset.id]||{}, {st:el.value, at:A.today()}); A.set('launch', L); FH.toast('Saved'); };
FH.acts.lrAdd = (el) => { const d = formData(el); if (!d.t.trim()) return; const L = A.get('launch', {}); (L.extra = L.extra||[]).push({id:A.uid('d'), t:d.t.trim(), d:d.d.trim()}); A.set('launch', L); FH.rerender(); };
})(window.FH);
