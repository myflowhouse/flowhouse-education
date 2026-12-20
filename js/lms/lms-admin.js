/* flowhouse education academy: educator / admin dashboard (Dec 2026).
   Everything an educator needs without editing code: programs, modules, lessons, quizzes, assignments,
   cohorts and release dates, requirements, enrollment, review, feedback and certificates.
   Saved in this browser until a backend is connected (see lms-data.js). */
(function(FH){
'use strict';
const A = FH.A, esc = FH.esc;
let inited = false; const ready = () => { if (!inited) { A.init(); inited = true; } };
const G = (path) => FH.gate('admin', path);
const go = (h) => { if (location.hash === h) FH.rerender(); else location.hash = h; };
const lines = (t) => String(t||'').split('\n').map(x=>x.trim()).filter(Boolean);
const opt = (v, l, cur) => `<option value="${esc(v)}" ${String(v)===String(cur)?'selected':''}>${esc(l)}</option>`;
const fld = (label, html, wide) => `<label class="ad-f ${wide?'ad-f--w':''}"><span>${label}</span>${html}</label>`;
const inp = (name, v, extra) => `<input name="${name}" value="${esc(v==null?'':v)}" ${extra||''}>`;
const ta = (name, v, rows, ph) => `<textarea name="${name}" rows="${rows||3}" ${ph?`placeholder="${esc(ph)}"`:''}>${esc(v==null?'':v)}</textarea>`;
const formData = (el) => Object.fromEntries(new FormData(el.closest('form')).entries());
const head = (crumbs, title, right) => `<div class="ad-h"><p class="ad-crumb">${crumbs.map(([h,t]) => h?`<a href="${h}">${esc(t)}</a>`:esc(t)).join(' / ')}</p><div class="ad-h__r"><h1>${esc(title)}</h1><div>${right||''}</div></div></div>`;
const page = (path, inner) => FH.shell(path, `<div class="ad">${inner}<p class="ad-store">Saved in this browser only. Students on other devices see these changes once accounts and a database are connected. Use Export to keep a copy.</p></div>`);
const pickCover = (name, cur) => `<div class="ad-cover"><img ${A.imgAttr(cur)} alt="" data-prev="${name}"><div><select name="${name}" data-change="adCover">${[cur].concat(A.photos.filter(x=>x!==cur)).filter(Boolean).map(x=>opt(x, /^file-/.test(x)?'Uploaded photo':x.split('/').pop(), cur)).join('')}</select><label class="ad-up">Upload photo<input type="file" accept="image/*" data-change="adCoverUp" data-for="${name}" hidden></label></div></div>`;
FH.changes.adCover = (el) => { const i = el.closest('.ad-cover').querySelector('img'); i.removeAttribute('data-fid'); i.src = el.value; };
FH.changes.adCoverUp = async (el) => { const f = el.files[0]; if (!f) return; const m = await A.files.put(f); const s = el.closest('.ad-cover').querySelector('select'); s.insertAdjacentHTML('afterbegin', opt(m.fileId, 'Uploaded: '+m.name, m.fileId)); s.value = m.fileId; const i = el.closest('.ad-cover').querySelector('img'); i.dataset.fid = m.fileId; A.hydrate(i.parentElement); FH.toast('Photo uploaded'); };

/* admin sidebar: add the Academy section */
const side = FH.sideNav;
FH.sideNav = (route) => { const s = side(route); if (!FH.can('admin')) return s;
  const cur = (h) => (location.hash||'').split('?')[0]===h || ((location.hash||'').startsWith(h+'/') && h!=='#/admin/academy') ? 'aria-current="page"' : '';
  const L = (h,t) => `<a href="${h}" ${cur(h)}>${t}</a>`;
  return s.replace('<h6>Admin</h6>', `<h6>Academy</h6>${L('#/admin/academy','Programs')}${L('#/admin/academy/review','Review queue')}${L('#/admin/academy/students','Students')}${L('#/admin/academy/shared','Shared modules')}${L('#/admin/academy/educators','Educators')}${L('#/admin/academy/settings','Enrollment settings')}<h6>Admin</h6>`); };

/* ---------- programs ---------- */
FH.route('#/admin/academy', (q, path) => { const g = G(path); if (g!==null) return g; ready(); FH._title = 'Academy';
  const ps = A.programs(); const pend = queue().length;
  return page(path, head([['#/admin','Admin'],[null,'Academy']], 'Academy programs', `<button class="ad-btn" data-act="adNewProg">New program</button>`) +
   `${pend?`<a class="ad-alert" href="#/admin/academy/review">${pend} item${pend>1?'s':''} waiting for review \u2192</a>`:''}
   <div class="ad-progs">${ps.map(p => { const n = A.allLessons(p,{all:true}).length; const st = A.students().filter(s => (A.rec(s.id).enroll||{})[p.id]).length;
     return `<article class="ad-prog"><img ${A.imgAttr(p.cover||p.banner)} alt=""><div><p class="ad-eye">${esc(A.KINDS[p.kind]||p.kind)} · <span class="ad-st ad-st--${p.status}">${p.status==='draft'?'Draft':'Published'}</span></p><h2>${esc(p.full)}</h2><p class="ad-mut">${(p.modules||[]).length} modules · ${n} lessons · ${st} enrolled</p>
       <p class="ad-acts"><a class="ad-btn" href="#/admin/academy/p/${p.id}">Edit</a><a class="ad-link" href="#/learn/${p.id}">View as student</a><button class="ad-link" data-act="adDupProg" data-pid="${p.id}">Duplicate</button></p></div></article>`; }).join('')}</div>
   <section class="ad-box"><h2>Backup</h2><p class="ad-mut">Export every program, record and setting from this browser as a file, or bring one back in.</p><p class="ad-acts"><button class="ad-btn ad-btn--g" data-act="adExport">Export</button><label class="ad-btn ad-btn--g">Import<input type="file" accept="application/json" data-change="adImport" hidden></label><button class="ad-link ad-danger" data-act="adReset">Reset curriculum to the manuals</button></p></section>`);
});
FH.acts.adNewProg = () => { FH.modal(`<h2 class="h3">New program</h2><form class="ad-form mt">${fld('Name', inp('name','', 'required placeholder="FlowSculpt"'))}${fld('Full title', inp('full','', 'placeholder="FlowSculpt Instructor Training"'))}${fld('Type', `<select name="kind">${Object.entries(A.KINDS).map(([k,v])=>opt(k,v,'training')).join('')}</select>`)}${fld('Start from', `<select name="frame"><option value="frame">The Flowhouse framework (Orientation + Modules 01–09, empty)</option><option value="blank">Blank</option></select>`)}<button class="ad-btn" data-act="adNewProgGo" type="button">Create as draft</button></form>`); };
FH.acts.adNewProgGo = (el) => { const d = formData(el); if (!d.name.trim()) { FH.toast('Add a name'); return; } const ps = A.programs(); let id = A.slug(d.name); while (ps.find(p=>p.id===id)) id += '-2';
  const p = {id, name:d.name.trim(), full:(d.full||d.name).trim(), kind:d.kind, status:'draft', banner:'img/photo/studio-real-wide.jpg', cover:'img/photo/studio-real-wide.jpg', tagline:'', overview:'', educators:['sam'], library:{src:null, access:'graduates'}, cohorts:[{id:id+'-c1', name:'First cohort', start:'', end:'', deadlines:[]}], events:[], resources:[], reqs:[{id:'q-cw', kind:'coursework', target:100},{id:'q-ap', kind:'approval'}],
    modules: d.frame==='frame' ? A.FRAME.map(([key,k,t]) => ({id:id+'-'+key, key, kicker:k, title:t, cover:'img/photo/studio-real-wide.jpg', intro:'', objectives:[], checklist:[], status:'draft', release:{}, lessons:[]})) : []};
  ps.push(p); A.saveProgs(ps); FH.acts.closeModal(); go('#/admin/academy/p/'+id); FH.toast('Program created as a draft'); };
FH.acts.adDupProg = (el) => { const ps = A.programs(); const src = ps.find(p=>p.id===el.dataset.pid); const c = A.clone(src); c.id = src.id+'-copy'; while (ps.find(p=>p.id===c.id)) c.id += '-2'; c.name += ' (copy)'; c.full += ' (copy)'; c.status = 'draft';
  c.modules.forEach(m => { m.id = c.id+'-'+(m.key||A.uid('m')); m.release = {}; }); c.cohorts = [{id:c.id+'-c1', name:'First cohort', start:'', end:'', deadlines:[]}]; c.events = [];
  ps.push(c); A.saveProgs(ps); FH.rerender(); FH.toast('Duplicated as a draft. Lessons keep the same content links.'); };
FH.acts.adExport = () => { const b = new Blob([JSON.stringify(A.exportAll(), null, 1)], {type:'application/json'}); const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'flowhouse-academy-'+A.today()+'.json'; a.click(); };
FH.changes.adImport = (el) => { const f = el.files[0]; if (!f) return; f.text().then(t => { try { A.importAll(JSON.parse(t)); FH.toast('Imported'); FH.rerender(); } catch(e){ FH.toast('That file could not be read'); } }); };
FH.acts.adReset = () => { if (!confirm('Replace every program, module and lesson with the versions built from the manuals? Student records stay.')) return; A.resetContent(); FH.rerender(); FH.toast('Curriculum reset'); };

/* ---------- program editor ---------- */
const PT = [['details','Details'],['curriculum','Curriculum'],['cohorts','Cohorts & calendar'],['reqs','Certification requirements'],['students','Students'],['library','Library & resources']];
FH.route('#/admin/academy/p/:pid', (q, path) => { const g = G(path); if (g!==null) return g; ready(); const p = A.prog(q.pid); if (!p) return null; FH._title = p.name+' · Academy';
  const t = FH.query().t || 'details'; let body = '';
  if (t==='details') body = `<form class="ad-form">${fld('Name', inp('name',p.name))}${fld('Full title', inp('full',p.full))}${fld('Type', `<select name="kind">${Object.entries(A.KINDS).map(([k,v])=>opt(k,v,p.kind)).join('')}</select>`)}${fld('Status', `<select name="status">${opt('draft','Draft (educators only)',p.status)}${opt('published','Published',p.status)}</select>`)}
     ${fld('Tagline', inp('tagline',p.tagline), true)}${fld('Program overview', ta('overview',p.overview,4), true)}
     ${fld('Banner photo', pickCover('banner', p.banner), true)}${fld('Card photo', pickCover('cover', p.cover), true)}
     <fieldset class="ad-f ad-f--w"><legend>Educators</legend>${A.educators().map(e=>`<label class="ad-chk"><input type="checkbox" name="ed:${e.id}" ${(p.educators||[]).includes(e.id)?'checked':''}> ${esc(e.name)}</label>`).join('')}</fieldset>
     <button class="ad-btn" type="button" data-act="adSaveProg" data-pid="${p.id}">Save</button></form>`;
  if (t==='curriculum') body = curriculum(p);
  if (t==='cohorts') body = cohorts(p);
  if (t==='reqs') body = reqs(p);
  if (t==='students') body = students(p);
  if (t==='library') body = `<form class="ad-form">${fld('Movement Library source', `<select name="src">${opt('','None yet',p.library.src)}${opt('ff','FlowFormer exercises',p.library.src)}${opt('fb','flowbarre exercises',p.library.src)}${opt('ry','Reformer Yin shapes',p.library.src)}</select>`)}${fld('Who keeps access', `<select name="access">${opt('graduates','Enrolled students and graduates',p.library.access)}${opt('enrolled','Enrolled students only',p.library.access)}</select>`)}<button class="ad-btn" type="button" data-act="adSaveLib" data-pid="${p.id}">Save</button></form>
     <h2 class="ad-h2">Manuals & program documents</h2><ul class="ad-rows">${(p.resources||[]).map((r,i)=>`<li><span><b>${esc(r.name)}</b><small>${esc(r.note||r.href||(r.fileId?'Uploaded file':''))}</small></span><button class="ad-link ad-danger" data-act="adDelRes" data-pid="${p.id}" data-i="${i}">Remove</button></li>`).join('')}</ul>
     <form class="ad-form ad-form--row">${fld('Title', inp('name',''))}${fld('Link (optional)', inp('href','', 'placeholder="https://"'))}${fld('Or upload', '<input type="file" name="file">')}<button class="ad-btn ad-btn--g" type="button" data-act="adAddRes" data-pid="${p.id}">Add</button></form>`;
  FH.after(() => A.hydrate());
  return page(path, head([['#/admin/academy','Academy'],[null,p.name]], p.full, `<a class="ad-link" href="#/learn/${p.id}">View as student \u2192</a>`) +
   `<nav class="ad-tabs">${PT.map(([k,l])=>`<a href="#/admin/academy/p/${p.id}?t=${k}" ${t===k?'aria-current="page"':''}>${l}</a>`).join('')}</nav>${body}`);
});
FH.acts.adSaveProg = (el) => { const d = formData(el); A.editProg(el.dataset.pid, p => { ['name','full','kind','status','tagline','overview','banner','cover'].forEach(k => p[k] = d[k]); p.educators = A.educators().filter(e => d['ed:'+e.id]).map(e=>e.id); }); FH.toast('Saved'); FH.rerender(); };
FH.acts.adSaveLib = (el) => { const d = formData(el); A.editProg(el.dataset.pid, p => { p.library = {src:d.src||null, access:d.access}; }); FH.toast('Saved'); };
FH.acts.adAddRes = async (el) => { const f = el.closest('form'); const d = formData(el); const file = f.file.files[0]; if (!d.name.trim() && !file) return; let m = null; if (file) m = await A.files.put(file);
  A.editProg(el.dataset.pid, p => p.resources.push(Object.assign({id:A.uid('r'), name:d.name.trim()||file.name, href:d.href.trim()}, m||{}))); FH.rerender(); };
FH.acts.adDelRes = (el) => { A.editProg(el.dataset.pid, p => p.resources.splice(+el.dataset.i,1)); FH.rerender(); };

/* curriculum list */
const curriculum = (p) => { const mods = p.modules||[]; const cos = p.cohorts||[];
  return `<p class="ad-mut">Drag order with the arrows. Draft modules and lessons are hidden from students. Release dates are set per cohort inside each module.</p>
   <ol class="ad-mods">${mods.map((m0,i) => { const m = A.modules({modules:[m0]},{all:true})[0]; const L = m.lessons||[];
     return `<li class="ad-mod"><img ${A.imgAttr(m.cover)} alt=""><div class="ad-mod__t"><p class="ad-eye">${esc(m.kicker)} ${m0.sharedRef?'· <b>Shared</b>':''} · <span class="ad-st ad-st--${m0.status||'published'}">${m0.status==='draft'?'Draft':'Published'}</span></p><h3><a href="#/admin/academy/p/${p.id}/m/${m0.id}">${esc(m.title)}</a></h3><p class="ad-mut">${L.length} lessons${L.filter(l=>l.status==='draft').length?' · '+L.filter(l=>l.status==='draft').length+' draft':''}${cos.map(c=>(m0.release||{})[c.id]?' · '+esc(c.name)+' opens '+A.fmtDate(m0.release[c.id]):'').join('')}</p></div>
       <div class="ad-mod__a"><button class="ad-ic" data-act="adMvMod" data-pid="${p.id}" data-i="${i}" data-d="-1" aria-label="Move up" ${i?'':'disabled'}>\u2191</button><button class="ad-ic" data-act="adMvMod" data-pid="${p.id}" data-i="${i}" data-d="1" aria-label="Move down" ${i<mods.length-1?'':'disabled'}>\u2193</button><a class="ad-link" href="#/admin/academy/p/${p.id}/m/${m0.id}">Edit</a><button class="ad-link" data-act="adDupMod" data-pid="${p.id}" data-i="${i}">Duplicate</button><button class="ad-link ad-danger" data-act="adDelMod" data-pid="${p.id}" data-i="${i}">Delete</button></div></li>`; }).join('')}</ol>
   <p class="ad-acts"><button class="ad-btn" data-act="adAddMod" data-pid="${p.id}">Add module</button>${A.shared().length?`<select data-change="adInsShared" data-pid="${p.id}"><option value="">Insert a shared module\u2026</option>${A.shared().map(s=>opt(s.id, s.title,'')).join('')}</select>`:''}</p>`; };
FH.acts.adMvMod = (el) => { A.editProg(el.dataset.pid, p => { const i = +el.dataset.i, j = i + +el.dataset.d; [p.modules[i], p.modules[j]] = [p.modules[j], p.modules[i]]; }); FH.rerender(); };
FH.acts.adDupMod = (el) => { A.editProg(el.dataset.pid, p => { const m = A.clone(p.modules[+el.dataset.i]); m.id = A.uid(p.id+'-m'); m.title += ' (copy)'; m.status = 'draft'; (m.lessons||[]).forEach(l => l.id = A.uid('L')); p.modules.splice(+el.dataset.i+1, 0, m); }); FH.rerender(); FH.toast('Module duplicated as a draft'); };
FH.acts.adDelMod = (el) => { if (!confirm('Delete this module and its lessons from this program?')) return; A.editProg(el.dataset.pid, p => p.modules.splice(+el.dataset.i,1)); FH.rerender(); };
FH.acts.adAddMod = (el) => { let id; A.editProg(el.dataset.pid, p => { id = A.uid(p.id+'-m'); p.modules.push({id, kicker:'Module '+String(p.modules.length).padStart(2,'0'), title:'New module', cover:'img/photo/studio-real-wide.jpg', intro:'', objectives:[], checklist:[], status:'draft', release:{}, lessons:[]}); }); go('#/admin/academy/p/'+el.dataset.pid+'/m/'+id); };
FH.changes.adInsShared = (el) => { if (!el.value) return; const s = A.shared().find(x=>x.id===el.value); A.editProg(el.dataset.pid, p => p.modules.push({id:A.uid(p.id+'-m'), sharedRef:s.id, kicker:s.kicker, status:'published', release:{}})); FH.rerender(); FH.toast('Shared module added. Edits to it update every program that uses it.'); };

/* module editor */
const findMod = (p, mid) => (p.modules||[]).find(m => m.id===mid);
FH.route('#/admin/academy/p/:pid/m/:mid', (q, path) => { const g = G(path); if (g!==null) return g; ready(); const p = A.prog(q.pid); if (!p) return null; const m0 = findMod(p, q.mid); if (!m0) return null;
  const sh = m0.sharedRef ? A.shared().find(s=>s.id===m0.sharedRef) : null; const m = sh || m0; FH._title = m.title;
  const L = m.lessons||[];
  FH.after(() => A.hydrate());
  return page(path, head([['#/admin/academy','Academy'],['#/admin/academy/p/'+p.id+'?t=curriculum',p.name],[null,m0.kicker||m.kicker]], m.title, sh?'':`<button class="ad-link" data-act="adToShared" data-pid="${p.id}" data-mid="${m0.id}">Save to shared modules</button>`) +
   (sh?`<p class="ad-alert">This is a shared module. Changes here update every program that uses it.</p>`:'') +
   `<form class="ad-form">${fld('Label', inp('kicker', m0.kicker||m.kicker))}${fld('Title', inp('title', m.title))}${fld('Status in this program', `<select name="status">${opt('published','Published',m0.status)}${opt('draft','Draft',m0.status)}</select>`)}
    ${fld('Cover photo', pickCover('cover', m.cover), true)}${fld('Introduction', ta('intro', m.intro, 4), true)}
    ${fld('Learning objectives (one per line)', ta('objectives', (m.objectives||[]).join('\n'), 4), true)}${fld('Completion checklist (one per line)', ta('checklist', (m.checklist||[]).join('\n'), 3), true)}
    <fieldset class="ad-f ad-f--w"><legend>Release date by cohort (blank opens right away)</legend><div class="ad-grid3">${(p.cohorts||[]).map(c=>fld(esc(c.name), `<input type="date" name="rel:${c.id}" value="${esc((m0.release||{})[c.id]||'')}">`)).join('')}</div></fieldset>
    <button class="ad-btn" type="button" data-act="adSaveMod" data-pid="${p.id}" data-mid="${m0.id}">Save module</button></form>
   <h2 class="ad-h2">Lessons</h2><ol class="ad-les">${L.map((l,i)=>`<li><span class="ad-les__n">${String(i+1).padStart(2,'0')}</span><span class="ad-les__t"><a href="#/admin/academy/p/${p.id}/l/${encodeURIComponent(l.id)}">${esc(l.title)}</a><small>${esc(A.LTYPES[l.type]||l.type)}${l.min?' · '+l.min+' min':''}${l.assignment?' · Assignment':''}${l.quiz&&l.quiz.qs&&l.quiz.qs.length?' · Quiz':''} · <span class="ad-st ad-st--${l.status}">${l.status==='draft'?'Draft':'Published'}</span></small></span>
     <span class="ad-mod__a"><button class="ad-ic" data-act="adMvL" data-pid="${p.id}" data-mid="${m0.id}" data-i="${i}" data-d="-1" ${i?'':'disabled'} aria-label="Move up">\u2191</button><button class="ad-ic" data-act="adMvL" data-pid="${p.id}" data-mid="${m0.id}" data-i="${i}" data-d="1" ${i<L.length-1?'':'disabled'} aria-label="Move down">\u2193</button><button class="ad-link" data-act="adDupL" data-pid="${p.id}" data-mid="${m0.id}" data-i="${i}">Duplicate</button><button class="ad-link ad-danger" data-act="adDelL" data-pid="${p.id}" data-mid="${m0.id}" data-i="${i}">Delete</button></span></li>`).join('')}</ol>
   <p class="ad-acts"><button class="ad-btn" data-act="adAddL" data-pid="${p.id}" data-mid="${m0.id}">Add lesson</button></p>`);
});
/* edit the module itself, or the shared copy when it is linked */
const editMod = (pid, mid, fn) => { const p = A.prog(pid); const m0 = findMod(p, mid);
  if (m0 && m0.sharedRef) { const sh = A.shared(); const s = sh.find(x=>x.id===m0.sharedRef); fn(s, m0); A.set('shared', sh); A.editProg(pid, pp => Object.assign(findMod(pp, mid), {kicker:m0.kicker, status:m0.status, release:m0.release})); }
  else A.editProg(pid, pp => { const m = findMod(pp, mid); fn(m, m); }); };
FH.acts.adSaveMod = (el) => { const d = formData(el); const p = A.prog(el.dataset.pid);
  editMod(el.dataset.pid, el.dataset.mid, (m, m0) => { m.title = d.title; m.cover = d.cover; m.intro = d.intro; m.objectives = lines(d.objectives); m.checklist = lines(d.checklist); m0.kicker = d.kicker; m.kicker = m.kicker || d.kicker; m0.status = d.status; m0.release = {}; (p.cohorts||[]).forEach(c => { if (d['rel:'+c.id]) m0.release[c.id] = d['rel:'+c.id]; }); });
  FH.toast('Module saved'); FH.rerender(); };
FH.acts.adMvL = (el) => { editMod(el.dataset.pid, el.dataset.mid, m => { const i = +el.dataset.i, j = i + +el.dataset.d; [m.lessons[i], m.lessons[j]] = [m.lessons[j], m.lessons[i]]; }); FH.rerender(); };
FH.acts.adDupL = (el) => { editMod(el.dataset.pid, el.dataset.mid, m => { const l = A.clone(m.lessons[+el.dataset.i]); l.id = A.uid('L'); l.title += ' (copy)'; l.status = 'draft'; m.lessons.splice(+el.dataset.i+1, 0, l); }); FH.rerender(); };
FH.acts.adDelL = (el) => { if (!confirm('Delete this lesson?')) return; editMod(el.dataset.pid, el.dataset.mid, m => m.lessons.splice(+el.dataset.i,1)); FH.rerender(); };
FH.acts.adAddL = (el) => { const id = A.uid('L'); editMod(el.dataset.pid, el.dataset.mid, m => { m.lessons = m.lessons||[]; m.lessons.push({id, title:'New lesson', type:'reading', min:10, src:{kind:'custom'}, body:'', status:'draft', resources:[]}); }); go('#/admin/academy/p/'+el.dataset.pid+'/l/'+encodeURIComponent(id)); };
FH.acts.adToShared = (el) => { const p = A.prog(el.dataset.pid); const m0 = findMod(p, el.dataset.mid); const sh = A.shared(); const s = Object.assign(A.clone(m0), {id:A.uid('sh')}); delete s.release; sh.push(s); A.set('shared', sh);
  A.editProg(p.id, pp => { const m = findMod(pp, m0.id); Object.keys(m).forEach(k => { if (!['id','kicker','status','release'].includes(k)) delete m[k]; }); m.sharedRef = s.id; }); FH.rerender(); FH.toast('Saved to shared modules. Insert it into any program from Curriculum.'); };

/* lesson editor */
const locate = (p, lid) => { for (const m0 of (p.modules||[])) { const m = m0.sharedRef ? A.shared().find(s=>s.id===m0.sharedRef) : m0; const i = ((m&&m.lessons)||[]).findIndex(l=>l.id===lid); if (i>=0) return {m0, m, i, l:m.lessons[i]}; } return null; };
FH.route('#/admin/academy/p/:pid/l/:lid', (q, path) => { const g = G(path); if (g!==null) return g; ready(); const p = A.prog(q.pid); if (!p) return null; const at = locate(p, q.lid); if (!at) return null; const {l, m0, m} = at; FH._title = l.title;
  const s = l.src||{kind:'custom'}; const qz = (l.quiz&&l.quiz.qs)||[]; const asg = l.assignment||null; const v = l.video||{};
  const srcNote = {topic:'Written content comes from the training manual. Anything you add below appears after it.', cert:'Written content and knowledge check come from the flowbarre 100-hour course. Anything you add below appears after it.', proposed:'Written content is a proposed draft, not yet approved. Publish only once it has been reviewed.', library:'This lesson links to the program\u2019s Movement Library.', custom:''}[s.kind]||'';
  FH.after(() => A.hydrate());
  return page(path, head([['#/admin/academy','Academy'],['#/admin/academy/p/'+p.id+'?t=curriculum',p.name],['#/admin/academy/p/'+p.id+'/m/'+m0.id, m0.kicker||m.kicker],[null,'Lesson']], l.title, `<a class="ad-link" href="#/learn/${p.id}/l/${encodeURIComponent(l.id)}">Preview \u2192</a>`) +
   `<form class="ad-form" id="adL">${fld('Title', inp('title', l.title), true)}${fld('Type', `<select name="type">${Object.entries(A.LTYPES).map(([k,x])=>opt(k,x,l.type)).join('')}</select>`)}${fld('Estimated minutes', inp('min', l.min, 'type="number" min="0"'))}${fld('Status', `<select name="status">${opt('published','Published',l.status)}${opt('draft','Draft (hidden from students)',l.status)}</select>`)}
    <fieldset class="ad-f ad-f--w"><legend>Video</legend><div class="ad-grid3">${fld('Video link (YouTube, Vimeo or .mp4)', inp('vurl', v.url, 'placeholder="https://"'))}${fld('Length shown to students', inp('vdur', v.dur, 'placeholder="12 min"'))}${fld('Or upload a video', `<input type="file" accept="video/*" name="vfile">`)}</div>${v.fileId?`<p class="ad-mut">Uploaded video attached. <button class="ad-link ad-danger" type="button" data-act="adRmVid" data-pid="${p.id}" data-lid="${esc(l.id)}">Remove</button></p>`:''}<p class="ad-note">Uploaded videos stay in this browser. For students, use a video host link once one is set up.</p></fieldset>
    ${srcNote?`<p class="ad-alert">${srcNote}</p>`:''}
    ${fld('Written content'+(s.kind==='custom'?'':' (added after the manual content)'), ta('body', l.body, 10, 'Blank lines start a new paragraph. Start a line with # for a heading, or - for a list.'), true)}
    <fieldset class="ad-f ad-f--w"><legend>Downloads</legend><ul class="ad-rows">${(l.resources||[]).map((r,i)=>`<li><span><b>${esc(r.name)}</b><small>${r.fileId?'Uploaded file':esc(r.url||'')}</small></span><button class="ad-link ad-danger" type="button" data-act="adDelLRes" data-pid="${p.id}" data-lid="${esc(l.id)}" data-i="${i}">Remove</button></li>`).join('')}</ul><div class="ad-grid3">${fld('Title', inp('rname',''))}${fld('Link', inp('rurl','','placeholder="https://"'))}${fld('Or upload (PDF, worksheet)', '<input type="file" name="rfile">')}</div></fieldset>
    <fieldset class="ad-f ad-f--w"><legend>Quiz ${s.kind==='cert'?'(replaces the course knowledge check if you add questions)':''}</legend>
      ${fld('Pass mark %', inp('pass', (l.quiz&&l.quiz.pass)||80, 'type="number" min="0" max="100"'))}
      <div id="adQs">${qz.map((x,i)=>qRow(x,i)).join('')}</div><button class="ad-link" type="button" data-act="adAddQ">+ Add question</button></fieldset>
    <fieldset class="ad-f ad-f--w"><legend><label class="ad-chk"><input type="checkbox" name="hasAsg" ${asg?'checked':''}> This lesson has an assignment</label></legend><div class="ad-grid3">${fld('Assignment title', inp('atitle', asg&&asg.title))}${fld('Due date', `<input type="date" name="adue" value="${esc((asg&&asg.due)||'')}">`)}${fld('Required for certification', `<select name="areq">${opt('1','Required',asg&&asg.required===false?'0':'1')}${opt('0','Optional',asg&&asg.required===false?'0':'1')}</select>`)}</div>${fld('Instructions', ta('aprompt', asg&&asg.prompt, 3), true)}</fieldset>
    <p class="ad-acts"><button class="ad-btn" type="button" data-act="adSaveL" data-pid="${p.id}" data-lid="${esc(l.id)}">Save lesson</button></p></form>`);
});
const qRow = (x, i) => `<div class="ad-q" data-q>${fld('Question', `<input data-k="q" value="${esc(x[0]||'')}">`, true)}${fld('Answers (one per line)', `<textarea data-k="o" rows="3">${esc((x[1]||[]).join('\n'))}</textarea>`)}${fld('Correct answer number', `<input data-k="a" type="number" min="1" value="${(+x[2]||0)+1}">`)}${fld('Explanation', `<input data-k="w" value="${esc(x[3]||'')}">`, true)}<button class="ad-link ad-danger" type="button" data-act="adRmQ">Remove question</button></div>`;
FH.acts.adAddQ = () => document.getElementById('adQs').insertAdjacentHTML('beforeend', qRow(['',[],0,''], 0));
FH.acts.adRmQ = (el) => el.closest('[data-q]').remove();
const editLesson = (pid, lid, fn) => { const p = A.prog(pid); const at = locate(p, lid); editMod(pid, at.m0.id, m => fn(m.lessons[at.i])); };
FH.acts.adSaveL = async (el) => { const f = el.closest('form'); const d = formData(el);
  const qs = [...f.querySelectorAll('[data-q]')].map(x => [x.querySelector('[data-k=q]').value.trim(), lines(x.querySelector('[data-k=o]').value), Math.max(0, (+x.querySelector('[data-k=a]').value||1)-1), x.querySelector('[data-k=w]').value.trim()]).filter(x => x[0] && x[1].length);
  const vf = f.vfile.files[0], rf = f.rfile.files[0]; const vm = vf ? await A.files.put(vf) : null; const rm = rf ? await A.files.put(rf) : null;
  editLesson(el.dataset.pid, el.dataset.lid, l => { l.title = d.title; l.type = d.type; l.min = +d.min||0; l.status = d.status; l.body = d.body;
    l.video = Object.assign({}, l.video||{}, {url:d.vurl.trim(), dur:d.vdur.trim()}); if (vm) l.video.fileId = vm.fileId;
    l.quiz = qs.length ? {pass:+d.pass||80, qs} : null;
    l.assignment = d.hasAsg ? Object.assign({}, l.assignment||{}, {title:d.atitle.trim(), prompt:d.aprompt.trim(), due:d.adue, required:d.areq==='1'}) : null;
    l.resources = l.resources||[]; if (d.rname.trim() || d.rurl.trim() || rm) l.resources.push(Object.assign({id:A.uid('r'), name:d.rname.trim()||(rm&&rm.name)||d.rurl, url:d.rurl.trim()}, rm||{}));
    if (l.note && d.status==='published') delete l.note; });
  FH.toast('Lesson saved'); FH.rerender(); };
FH.acts.adRmVid = (el) => { editLesson(el.dataset.pid, el.dataset.lid, l => { delete l.video.fileId; }); FH.rerender(); };
FH.acts.adDelLRes = (el) => { editLesson(el.dataset.pid, el.dataset.lid, l => l.resources.splice(+el.dataset.i,1)); FH.rerender(); };

/* cohorts, deadlines and studio days */
const cohorts = (p) => `<p class="ad-mut">Cohort dates, locations and deadlines are private: only students assigned to a cohort see them, in their portal. Add or rename training locations in <a href="#/admin/academy/settings">Enrollment settings</a>.</p><div class="ad-cos">${(p.cohorts||[]).map((c,i)=>`<form class="ad-form ad-box"><div class="ad-grid3">${fld('Cohort name', inp('name',c.name))}${fld('Start', `<input type="date" name="start" value="${esc(c.start||'')}">`)}${fld('End', `<input type="date" name="end" value="${esc(c.end||'')}">`)}</div>
   <div class="ad-grid3">${fld('Training location', `<select name="location"><option value="">Not set</option>${A.locations().map(l=>opt(l.id,l.name,c.location)).join('')}</select>`)}${fld('Capacity (seats)', inp('capacity', c.capacity, 'type="number" min="0" placeholder="No limit set"'))}${fld('Enrolled', `<input value="${A.seatsTaken(p,c.id)}${c.capacity?' of '+esc(c.capacity):''}" disabled>`)}</div>
   ${fld('Deadlines (one per line: YYYY-MM-DD, what is due)', ta('deadlines', (c.deadlines||[]).map(x=>x.date+', '+x.t).join('\n'), 3, '2027-01-31, Class plan due'), true)}
   <p class="ad-acts"><button class="ad-btn" type="button" data-act="adSaveCo" data-pid="${p.id}" data-i="${i}">Save cohort</button>${(p.cohorts||[]).length>1?`<button class="ad-link ad-danger" type="button" data-act="adDelCo" data-pid="${p.id}" data-i="${i}">Delete</button>`:''}</p></form>`).join('')}</div>
   <p class="ad-acts"><button class="ad-btn ad-btn--g" data-act="adAddCo" data-pid="${p.id}">Add cohort</button></p>
   <h2 class="ad-h2">In-studio training days</h2><ul class="ad-rows">${(p.events||[]).map((e,i)=>`<li><span><b>${esc(e.t)}</b><small>${A.fmtDate(e.date)}${e.time?' · '+esc(e.time):''}${e.where?' · '+esc(e.where):''} · ${esc(((p.cohorts||[]).find(c=>c.id===e.cohort)||{name:'All cohorts'}).name)}</small></span><button class="ad-link ad-danger" data-act="adDelEv" data-pid="${p.id}" data-i="${i}">Remove</button></li>`).join('')||'<li class="ad-mut">None yet.</li>'}</ul>
   <form class="ad-form ad-form--row">${fld('What', inp('t',''))}${fld('Date', '<input type="date" name="date">')}${fld('Time', inp('time','', 'placeholder="12:00 PM – 5:00 PM"'))}${fld('Where', `<select name="where">${A.locations().map(l=>opt(l.name,l.name,'')).join('')}</select>`)}${fld('Cohort', `<select name="cohort"><option value="">All cohorts</option>${(p.cohorts||[]).map(c=>opt(c.id,c.name,'')).join('')}</select>`)}<button class="ad-btn ad-btn--g" type="button" data-act="adAddEv" data-pid="${p.id}">Add</button></form>`;
FH.acts.adSaveCo = (el) => { const d = formData(el); A.editProg(el.dataset.pid, p => { const c = p.cohorts[+el.dataset.i]; c.name = d.name; c.start = d.start; c.end = d.end; c.location = d.location||''; c.capacity = d.capacity===''?'':Math.max(0, parseInt(d.capacity,10)||0); c.deadlines = lines(d.deadlines).map(x => { const m = x.match(/^(\d{4}-\d{2}-\d{2})\s*,?\s*(.*)$/); return m ? {date:m[1], t:m[2]} : null; }).filter(Boolean); }); FH.toast('Cohort saved'); FH.rerender(); };
FH.acts.adAddCo = (el) => { A.editProg(el.dataset.pid, p => p.cohorts.push({id:A.uid(p.id+'-c'), name:'New cohort', start:'', end:'', deadlines:[]})); FH.rerender(); };
FH.acts.adDelCo = (el) => { if (!confirm('Delete this cohort?')) return; A.editProg(el.dataset.pid, p => p.cohorts.splice(+el.dataset.i,1)); FH.rerender(); };
FH.acts.adAddEv = (el) => { const d = formData(el); if (!d.t.trim() || !d.date) { FH.toast('Add a title and date'); return; } A.editProg(el.dataset.pid, p => p.events.push({id:A.uid('e'), t:d.t.trim(), date:d.date, time:d.time.trim(), where:d.where.trim(), cohort:d.cohort})); FH.rerender(); };
FH.acts.adDelEv = (el) => { A.editProg(el.dataset.pid, p => p.events.splice(+el.dataset.i,1)); FH.rerender(); };

/* certification requirements */
const reqs = (p) => `<p class="ad-mut">Certification is tracked separately from lesson completion. Add only the requirements this program actually has, and leave a target blank until it is decided.</p>
  <form class="ad-form"><table class="ad-tbl"><thead><tr><th>Requirement</th><th>Target</th><th>Note shown to students</th><th></th></tr></thead><tbody>${(p.reqs||[]).map((q,i)=>`<tr data-r="${i}"><td><b>${esc((A.REQ[q.kind]||{}).label||q.kind)}</b><br><input name="label:${i}" value="${esc(q.label||'')}" placeholder="Custom label (optional)"></td>
   <td>${q.kind==='coursework'?`<input name="target:${i}" type="number" value="${esc(q.target==null?'':q.target)}" min="0" max="100"> %`:A.HOURCATS.includes(q.kind)?`<input name="target:${i}" type="number" step="0.5" value="${esc(q.target==null?'':q.target)}" placeholder="Not set"> hours`:'<span class="ad-mut">Pass / approve</span>'}</td>
   <td><textarea name="note:${i}" rows="2">${esc(q.note||'')}</textarea></td><td><button class="ad-link ad-danger" type="button" data-act="adDelReq" data-pid="${p.id}" data-i="${i}">Remove</button></td></tr>`).join('')}</tbody></table>
  <p class="ad-acts"><button class="ad-btn" type="button" data-act="adSaveReqs" data-pid="${p.id}">Save requirements</button><select data-change="adAddReq" data-pid="${p.id}"><option value="">Add a requirement\u2026</option>${Object.entries(A.REQ).filter(([k])=>!(p.reqs||[]).some(q=>q.kind===k)).map(([k,v])=>opt(k,v.label,'')).join('')}</select></p></form>`;
FH.acts.adSaveReqs = (el) => { const d = formData(el); A.editProg(el.dataset.pid, p => p.reqs.forEach((q,i) => { q.label = (d['label:'+i]||'').trim(); q.note = (d['note:'+i]||'').trim(); if ('target:'+i in d) q.target = d['target:'+i]==='' ? null : +d['target:'+i]; })); FH.toast('Requirements saved'); };
FH.acts.adDelReq = (el) => { A.editProg(el.dataset.pid, p => p.reqs.splice(+el.dataset.i,1)); FH.rerender(); };
FH.changes.adAddReq = (el) => { if (!el.value) return; const order = Object.keys(A.REQ); A.editProg(el.dataset.pid, p => { p.reqs.push({id:A.uid('q'), kind:el.value}); p.reqs.sort((a,b)=>order.indexOf(a.kind)-order.indexOf(b.kind)); }); FH.rerender(); };

/* enrollment */
const students = (p) => { const S = A.students();
  return `<table class="ad-tbl"><thead><tr><th>Student</th><th>Cohort</th><th>Location</th><th>Status</th><th>Lessons</th><th>Certification</th><th></th></tr></thead><tbody>${S.map(s => { const r = A.rec(s.id); const e = r.enroll[p.id];
    if (!e) return `<tr><td>${esc(s.name)}</td><td colspan="5" class="ad-mut">Not enrolled</td><td><button class="ad-link" data-act="adEnroll" data-pid="${p.id}" data-sid="${s.id}">Enroll</button></td></tr>`;
    const pr = A.progress(p, r), cs = A.reqStatus(p, r);
    return `<tr><td><a href="#/admin/academy/s/${s.id}?p=${p.id}">${esc(s.name)}</a></td><td><select data-change="adCohort" data-pid="${p.id}" data-sid="${s.id}">${(p.cohorts||[]).map(c=>opt(c.id,c.name+(c.capacity?' ('+A.seatsTaken(p,c.id)+'/'+c.capacity+')':''),e.cohort)).join('')}</select></td><td>${esc(A.locName(e.location||((p.cohorts||[]).find(c=>c.id===e.cohort)||{}).location)||'Not set')}</td>
      <td><select data-change="adEnSt" data-pid="${p.id}" data-sid="${s.id}">${opt('active','Active',e.status)}${opt('graduated','Graduated',e.status)}${opt('paused','Paused',e.status)}${opt('withdrawn','Withdrawn',e.status)}</select></td><td>${pr.pct}%</td><td>${cs.items.filter(x=>x.done).length}/${cs.items.length}</td><td><button class="ad-link ad-danger" data-act="adUnenroll" data-pid="${p.id}" data-sid="${s.id}">Remove</button></td></tr>`; }).join('')}</tbody></table>
   <p class="ad-acts"><a class="ad-link" href="#/admin/academy/students">Add students \u2192</a></p>`; };
FH.acts.adEnrollIn = (el) => { const d = formData(el); const p = A.prog(d.pid); if (!p) return; const c = (p.cohorts||[])[0]||{}; A.editRec(el.dataset.sid, r => { r.enroll[p.id] = {cohort:c.id, location:c.location||'', status:'active', at:A.today()}; }); go('#/admin/academy/s/'+el.dataset.sid+'?p='+p.id); FH.toast('Enrolled'); };
FH.acts.adEnroll = (el) => { const p = A.prog(el.dataset.pid); A.editRec(el.dataset.sid, r => { r.enroll[p.id] = {cohort:(p.cohorts[0]||{}).id, status:'active', at:A.today()}; }); FH.rerender(); };
FH.acts.adUnenroll = (el) => { if (!confirm('Remove this student from the program? Their records are kept.')) return; A.editRec(el.dataset.sid, r => { delete r.enroll[el.dataset.pid]; }); FH.rerender(); };
const full = (p, cid, sid) => { const c = (p.cohorts||[]).find(x=>x.id===cid)||{}; const mine = ((A.rec(sid).enroll||{})[p.id]||{}).cohort===cid; return c.capacity && !mine && A.seatsTaken(p, cid) >= +c.capacity; };
FH.changes.adCohort = (el) => { const p = A.prog(el.dataset.pid); if (full(p, el.value, el.dataset.sid) && !confirm('This cohort is at capacity. Assign anyway?')) { FH.rerender(); return; } const c = (p.cohorts||[]).find(x=>x.id===el.value)||{}; A.editRec(el.dataset.sid, r => { r.enroll[el.dataset.pid].cohort = el.value; r.enroll[el.dataset.pid].location = c.location||''; }); FH.toast('Cohort updated'); FH.rerender(); };
FH.changes.adLoc = (el) => { A.editRec(el.dataset.sid, r => { r.enroll[el.dataset.pid].location = el.value; }); FH.toast('Location updated'); };
FH.changes.adEnSt = (el) => { A.editRec(el.dataset.sid, r => { r.enroll[el.dataset.pid].status = el.value; }); FH.toast('Status updated'); };

/* ---------- students ---------- */
FH.route('#/admin/academy/students', (q, path) => { const g = G(path); if (g!==null) return g; ready(); FH._title = 'Students';
  const ps = A.programs();
  return page(path, head([['#/admin/academy','Academy'],[null,'Students']], 'Students') +
   `<table class="ad-tbl"><thead><tr><th>Name</th><th>Email</th><th>Programs</th></tr></thead><tbody>${A.students().map(s => { const r = A.rec(s.id); return `<tr><td><a href="#/admin/academy/s/${s.id}">${esc(s.name)}</a></td><td>${esc(s.email||'')}</td><td>${Object.keys(r.enroll).map(pid => esc((ps.find(p=>p.id===pid)||{name:pid}).name)).join(', ')||'<span class="ad-mut">None</span>'}</td></tr>`; }).join('')}</tbody></table>
   <form class="ad-form ad-form--row"><h2 class="ad-h2">Add a student</h2>${fld('Name', inp('name',''))}${fld('Email', inp('email','', 'type="email"'))}${fld('Enroll in', `<select name="pid"><option value="">Not yet</option>${ps.map(p=>opt(p.id,p.name,'')).join('')}</select>`)}<button class="ad-btn" type="button" data-act="adAddStu">Add</button></form>
   <p class="ad-note">Students added here exist in this browser only. Real student accounts and sign-in need the backend.</p>`);
});
FH.acts.adAddStu = (el) => { const d = formData(el); if (!d.name.trim()) return; const S = A.students(); const id = A.uid('s'); S.push({id, name:d.name.trim(), email:d.email.trim()}); A.set('students', S);
  if (d.pid) { const p = A.prog(d.pid); A.editRec(id, r => { r.enroll[p.id] = {cohort:(p.cohorts[0]||{}).id, status:'active', at:A.today()}; }); } FH.rerender(); FH.toast('Student added'); };

FH.route('#/admin/academy/s/:sid', (q, path) => { const g = G(path); if (g!==null) return g; ready(); const s = A.students().find(x=>x.id===q.sid); if (!s) return null; FH._title = s.name;
  const r = A.rec(s.id); const pids = Object.keys(r.enroll); const pid = FH.query().p || pids[0]; const p = pid && A.prog(pid);
  if (!p) return page(path, head([['#/admin/academy/students','Students'],[null,s.name]], s.name) + '<p class="ad-mut">Not enrolled in any program.</p>');
  const pr = A.progress(p, r), cs = A.reqStatus(p, r); const issued = r.cert[p.id];
  const asg = A.assignments(p); const logs = r.hours.filter(h=>h.pid===p.id);
  return page(path, head([['#/admin/academy/students','Students'],[null,s.name]], s.name, pids.length>1?`<select data-change="adStuP" data-sid="${s.id}">${pids.map(x=>opt(x,(A.prog(x)||{name:x}).name,pid)).join('')}</select>`:'') +
   `<section class="ad-box"><h2>Program, location & cohort</h2><form class="ad-form ad-form--row">${fld('Cohort', `<select data-change="adCohort" data-pid="${p.id}" data-sid="${s.id}">${(p.cohorts||[]).map(c=>opt(c.id,c.name+(c.capacity?' ('+A.seatsTaken(p,c.id)+'/'+c.capacity+')':''),r.enroll[p.id].cohort)).join('')}</select>`)}${fld('Training location', `<select data-change="adLoc" data-pid="${p.id}" data-sid="${s.id}"><option value="">Not set</option>${A.locations().map(l=>opt(l.id,l.name,r.enroll[p.id].location||((p.cohorts||[]).find(c=>c.id===r.enroll[p.id].cohort)||{}).location)).join('')}</select>`)}${fld('Status', `<select data-change="adEnSt" data-pid="${p.id}" data-sid="${s.id}">${opt('active','Active',r.enroll[p.id].status)}${opt('graduated','Graduated',r.enroll[p.id].status)}${opt('paused','Paused',r.enroll[p.id].status)}${opt('withdrawn','Withdrawn',r.enroll[p.id].status)}</select>`)}</form>
     ${A.programs().filter(x=>!r.enroll[x.id]).length?`<form class="ad-form ad-form--row">${fld('Enroll in another program', `<select name="pid">${A.programs().filter(x=>!r.enroll[x.id]).map(x=>opt(x.id,x.name,'')).join('')}</select>`)}<button class="ad-btn ad-btn--g" type="button" data-act="adEnrollIn" data-sid="${s.id}">Enroll</button></form>`:''}
     <p class="ad-mut">Enrollment agreement: ${((r.ack||{})[p.id])?'acknowledged '+A.fmtDate(r.ack[p.id].at):A.agreementFinal()?'not yet acknowledged':'draft, not yet open for signing'}.</p></section>
   <div class="ad-sum"><div><b>${pr.pct}%</b><small>Lessons · ${pr.d} of ${pr.n}</small></div><div><b>${cs.items.filter(x=>x.done).length}/${cs.items.length}</b><small>Certification requirements</small></div><div><b>${issued?'Issued':cs.ready?'Ready':'In progress'}</b><small>Certificate</small></div></div>
   <h2 class="ad-h2">Certification</h2><ul class="ad-rows">${cs.items.map(x => { const k = x.q.kind; let act = '';
     if (k==='written' || k==='practical') { const a = ((r.assess||{})[p.id]||{})[x.q.id]; act = `<button class="ad-btn ad-btn--s" data-act="adAssess" data-sid="${s.id}" data-pid="${p.id}" data-q="${x.q.id}" data-st="passed">Mark passed</button><button class="ad-link" data-act="adAssess" data-sid="${s.id}" data-pid="${p.id}" data-q="${x.q.id}" data-st="retake">Needs retake</button>`; if (a && a.status==='passed') act = `<button class="ad-link" data-act="adAssess" data-sid="${s.id}" data-pid="${p.id}" data-q="${x.q.id}" data-st="">Undo</button>`; }
     if (k==='approval') act = r.approval[p.id] ? `<button class="ad-link" data-act="adApprove" data-sid="${s.id}" data-pid="${p.id}" data-v="0">Withdraw approval</button>` : `<button class="ad-btn ad-btn--s" data-act="adApprove" data-sid="${s.id}" data-pid="${p.id}" data-v="1" ${cs.ready?'':'disabled title="Every other requirement must be complete first"'}>Give final approval</button>`;
     return `<li class="${x.done?'is-done':''}"><span><b>${x.done?'\u2713 ':''}${esc(x.label)}</b><small>${esc(x.detail||'')}${x.pending?' · '+x.pending+' hours pending':''}</small></span><span class="ad-acts">${act}</span></li>`; }).join('')}</ul>
   <section class="ad-box"><h2>Certificate</h2>${issued?`<p>Issued ${A.fmtDate(issued.at)} · No. ${esc(issued.no)} · signed ${esc(issued.by)}</p><p class="ad-acts"><a class="ad-link" href="#/learn/${p.id}/certificate">View</a><button class="ad-link ad-danger" data-act="adRevoke" data-sid="${s.id}" data-pid="${p.id}">Revoke</button></p>`
     : cs.complete ? `<form class="ad-form ad-form--row">${fld('Name on certificate', inp('name', s.name==='You (this browser)'?'':s.name))}${fld('Signed by', `<select name="by">${A.educators().filter(e=>(p.educators||[]).includes(e.id)).map(e=>opt(e.id,e.name,'sam')).join('')}</select>`)}<button class="ad-btn" type="button" data-act="adIssue" data-sid="${s.id}" data-pid="${p.id}">Issue certificate</button></form>` : `<p class="ad-mut">Available to issue once every requirement, including final approval, is complete.</p>`}</section>
   <h2 class="ad-h2">Assignments</h2><ul class="ad-rows">${asg.map(l => { const sub = r.subs[l.id]; return `<li><span><b>${esc(A.asgTitle(l))}</b><small>${esc(l._m.kicker)} · ${sub?esc(sub.status)+' '+A.fmtDate(sub.at):'Not started'}</small></span>${sub&&sub.status==='submitted'?`<a class="ad-link" href="#/admin/academy/review">Review</a>`:''}</li>`; }).join('')||'<li class="ad-mut">None.</li>'}</ul>
   <h2 class="ad-h2">Hours</h2><ul class="ad-rows">${logs.map(h=>`<li><span><b>${h.h} h · ${esc((A.REQ[h.cat]||{}).label||h.cat)}</b><small>${A.fmtDate(h.date)} · ${esc(h.note||'')} · ${esc(h.status)}</small></span></li>`).join('')||'<li class="ad-mut">None logged.</li>'}</ul>
   <form class="ad-form"><h2 class="ad-h2">Send individual feedback</h2>${ta('t','',3,'Shown on the student\u2019s dashboard for this program')}<p class="ad-acts"><button class="ad-btn" type="button" data-act="adFb" data-sid="${s.id}" data-pid="${p.id}">Send</button></p></form>
   ${r.fb.filter(f=>f.pid===p.id).map(f=>`<blockquote class="ad-fb">${esc(f.t)}<cite>${esc(f.by)} · ${A.fmtDate(f.at)}</cite></blockquote>`).join('')}`);
});
const me = () => { const e = A.educators()[0]||{name:'Educator'}; return e.name; };
FH.changes.adStuP = (el) => go('#/admin/academy/s/'+el.dataset.sid+'?p='+el.value);
FH.acts.adAssess = (el) => { A.editRec(el.dataset.sid, r => { r.assess[el.dataset.pid] = r.assess[el.dataset.pid]||{}; if (!el.dataset.st) delete r.assess[el.dataset.pid][el.dataset.q]; else r.assess[el.dataset.pid][el.dataset.q] = {status:el.dataset.st, at:A.today(), by:me()}; }); FH.rerender(); };
FH.acts.adApprove = (el) => { A.editRec(el.dataset.sid, r => { if (el.dataset.v==='1') r.approval[el.dataset.pid] = {by:me(), at:A.today()}; else delete r.approval[el.dataset.pid]; }); FH.rerender(); };
FH.acts.adIssue = (el) => { const d = formData(el); const e = A.educators().find(x=>x.id===d.by)||{}; if (!d.name.trim()) { FH.toast('Add the name for the certificate'); return; }
  A.editRec(el.dataset.sid, r => { r.cert[el.dataset.pid] = {at:A.today(), no:'FHE-'+el.dataset.pid.slice(0,2).toUpperCase()+'-'+Date.now().toString(36).toUpperCase().slice(-6), name:d.name.trim(), by:e.name||'', role:e.role||''}; r.enroll[el.dataset.pid].status = 'graduated'; }); FH.rerender(); FH.toast('Certificate issued'); };
FH.acts.adRevoke = (el) => { if (!confirm('Revoke this certificate?')) return; A.editRec(el.dataset.sid, r => { delete r.cert[el.dataset.pid]; }); FH.rerender(); };
FH.acts.adFb = (el) => { const d = formData(el); if (!d.t.trim()) return; A.editRec(el.dataset.sid, r => r.fb.unshift({pid:el.dataset.pid, t:d.t.trim(), by:me(), at:A.today()})); FH.rerender(); FH.toast('Feedback sent'); };

/* ---------- enrollment settings: private rates, locations, printed manuals, agreement ----------
   Nothing private is written into the site code (it is public). These values are kept in this browser
   only, so they stay off the website. A backend is needed before other admins or devices can see them. */
FH.route('#/admin/academy/settings', (q, path) => { const g = G(path); if (g!==null) return g; ready(); FH._title = 'Enrollment settings';
  const st = A.settings(); const ps = A.programs(); const P = FH.site.policies||{};
  const tiers = st.partner||[];
  return page(path, head([['#/admin/academy','Academy'],[null,'Enrollment settings']], 'Enrollment settings') +
   `<p class="ad-note"><b>Private.</b> Rates on this page never appear on the public site and are not stored in the site code. They are saved in this browser only until a backend is connected, so use Export on the Programs page to keep a copy.</p>
   <section class="ad-box"><h2>Flowhouse instructor rate</h2><p class="ad-mut">Internal tuition for the Flowhouse team. Not publicly displayed.</p><form class="ad-form ad-form--row">${fld('Team tuition rate', inp('teamRate', st.teamRate, 'placeholder="$"'))}${fld('Applies to', inp('teamApplies', st.teamApplies||'', 'placeholder="All trainings"'))}<button class="ad-btn" type="button" data-act="adSetTeam">Save</button></form></section>
   <section class="ad-box"><h2>Studio partner pricing</h2><p class="ad-mut">Preferred group tuition for partner studios. Shared privately with each studio, never shown on the website. Private on-location trainings can be quoted individually.</p>
    <table class="ad-tbl"><thead><tr><th>Program</th><th>Tier</th><th>Per-instructor tuition</th><th></th></tr></thead><tbody>${tiers.map((t,i)=>`<tr><td>${esc((ps.find(p=>p.id===t.pid)||{name:t.pid||'Any'}).name)}</td><td>${esc(t.tier)}</td><td>${esc(t.price)}</td><td><button class="ad-link ad-danger" data-act="adDelTier" data-i="${i}">Remove</button></td></tr>`).join('')||'<tr><td colspan="4" class="ad-mut">No partner pricing entered yet.</td></tr>'}</tbody></table>
    <form class="ad-form ad-form--row">${fld('Program', `<select name="pid">${ps.map(p=>opt(p.id,p.name,'')).join('')}</select>`)}${fld('Tier', inp('tier','', 'placeholder="e.g. 1\u20134 instructors"'))}${fld('Tuition', inp('price','', 'placeholder="$"'))}<button class="ad-btn ad-btn--g" type="button" data-act="adAddTier">Add</button></form>
    <form class="ad-form">${fld('Notes for partner quotes', ta('partnerNote', st.partnerNote||'', 2, 'e.g. Private on-location trainings: custom quote'), true)}<p class="ad-acts"><button class="ad-btn ad-btn--g" type="button" data-act="adSetNote">Save note</button></p></form></section>
   <section class="ad-box"><h2>Training locations</h2><p class="ad-mut">Used for cohorts, in-studio days and student assignments. Set capacity per cohort under each program\u2019s Cohorts & calendar tab.</p>
    <ul class="ad-rows">${A.locations().map((l,i)=>`<li><span><b>${esc(l.name)}</b><small>${l.kind==='partner'?'Partner studio':'Flowhouse'} · ${ps.reduce((n,p)=>n+(p.cohorts||[]).filter(c=>c.location===l.id).length,0)} cohorts</small></span>${A.locations().length>1?`<button class="ad-link ad-danger" data-act="adDelLoc" data-i="${i}">Remove</button>`:''}</li>`).join('')}</ul>
    <form class="ad-form ad-form--row">${fld('Location name', inp('name','', 'placeholder="Studio name, city"'))}${fld('Type', `<select name="kind">${opt('partner','Partner studio','partner')}${opt('flowhouse','Flowhouse','')}</select>`)}<button class="ad-btn ad-btn--g" type="button" data-act="adAddLoc">Add location</button></form></section>
   <section class="ad-box"><h2>Cohort capacity</h2><table class="ad-tbl"><thead><tr><th>Program</th><th>Cohort</th><th>Location</th><th>Enrolled</th><th>Capacity</th></tr></thead><tbody>${ps.flatMap(p=>(p.cohorts||[]).map(c=>`<tr><td>${esc(p.name)}</td><td><a href="#/admin/academy/p/${p.id}?t=cohorts">${esc(c.name)}</a></td><td>${esc(A.locName(c.location)||'Not set')}</td><td>${A.seatsTaken(p,c.id)}</td><td>${c.capacity?esc(c.capacity):'<span class="ad-mut">Not set</span>'}</td></tr>`)).join('')}</tbody></table></section>
   <section class="ad-box"><h2>Printed manuals</h2><p class="ad-mut">Printed manuals are not included in tuition. Ordering on the website needs a store or checkout to be connected. Until then the site tells students to email ${esc(FH.site.contactEmail)}.</p></section>
   <section class="ad-box"><h2>Training policies & enrollment agreement</h2><p>Status: <b>${P.status==='final'?'Approved and published':'Draft, not public'}</b></p><p class="ad-mut">${P.status==='final'?'Students must acknowledge the agreement before paying tuition.':'Students see the policy topics only. The enrollment agreement can\u2019t be acknowledged, and tuition can\u2019t be paid, until you approve the wording.'} ${esc(P.review||'')}</p><p class="ad-acts"><a class="ad-btn ad-btn--g" href="#/policies">Review the draft</a></p></section>`);
});
const setS = (fn) => { const st = A.settings(); fn(st); A.saveSettings(st); FH.toast('Saved'); FH.rerender(); };
FH.acts.adSetTeam = (el) => { const d = formData(el); setS(st => { st.teamRate = d.teamRate.trim(); st.teamApplies = d.teamApplies.trim(); }); };
FH.acts.adSetNote = (el) => { const d = formData(el); setS(st => { st.partnerNote = d.partnerNote.trim(); }); };
FH.acts.adAddTier = (el) => { const d = formData(el); if (!d.tier.trim() || !d.price.trim()) { FH.toast('Add a tier and a price'); return; } setS(st => { st.partner = (st.partner||[]).concat([{pid:d.pid, tier:d.tier.trim(), price:d.price.trim()}]); }); };
FH.acts.adDelTier = (el) => setS(st => { st.partner.splice(+el.dataset.i,1); });
FH.acts.adAddLoc = (el) => { const d = formData(el); if (!d.name.trim()) return; const L = A.locations(); L.push({id:A.uid('loc'), name:d.name.trim(), kind:d.kind}); A.saveLocations(L); FH.toast('Location added'); FH.rerender(); };
FH.acts.adDelLoc = (el) => { if (!confirm('Remove this location? Cohorts using it will show "Not set".')) return; const L = A.locations(); L.splice(+el.dataset.i,1); A.saveLocations(L); FH.rerender(); };

/* ---------- review queue ---------- */
const queue = () => { const out = []; const ps = A.programs();
  A.students().forEach(s => { const r = A.rec(s.id);
    Object.entries(r.subs).forEach(([lid, sub]) => { if (sub.status!=='submitted') return; const p = ps.find(pp => A.findLesson(pp, lid)); if (p) out.push({type:'asg', s, r, p, l:A.findLesson(p, lid), sub}); });
    r.hours.filter(h => h.status==='pending').forEach(h => out.push({type:'hrs', s, r, p:ps.find(pp=>pp.id===h.pid)||{name:h.pid,id:h.pid}, h})); });
  return out; };
FH.route('#/admin/academy/review', (q, path) => { const g = G(path); if (g!==null) return g; ready(); FH._title = 'Review queue'; const Q = queue();
  FH.after(() => A.hydrate());
  return page(path, head([['#/admin/academy','Academy'],[null,'Review queue']], 'Review queue') + (Q.length ? Q.map(x => x.type==='asg' ?
    `<form class="ad-box ad-rev"><p class="ad-eye">Assignment · ${esc(x.p.name)} · ${esc(x.s.name)} · ${A.fmtDate(x.sub.at)}</p><h2>${esc(A.asgTitle(x.l))}</h2>${x.sub.text?`<div class="ad-subtext">${esc(x.sub.text).replace(/\n/g,'<br>')}</div>`:''}${(x.sub.files||[]).map(f=>`<p><a data-fid="${esc(f.fileId)}" data-name="${esc(f.name)}" href="#">${esc(f.name)}</a></p>`).join('')}
      ${fld('Feedback', ta('fb','',3), true)}<p class="ad-acts"><button class="ad-btn" type="button" data-act="adRevA" data-sid="${x.s.id}" data-lid="${esc(x.l.id)}" data-st="approved">Approve</button><button class="ad-btn ad-btn--g" type="button" data-act="adRevA" data-sid="${x.s.id}" data-lid="${esc(x.l.id)}" data-st="returned">Return for changes</button></p></form>`
   : `<form class="ad-box ad-rev"><p class="ad-eye">Hours · ${esc(x.p.name)} · ${esc(x.s.name)}</p><h2>${x.h.h} hours · ${esc((A.REQ[x.h.cat]||{}).label||x.h.cat)}</h2><p>${A.fmtDate(x.h.date)}${x.h.note?' · '+esc(x.h.note):''}</p>${x.h.file?`<p><a data-fid="${esc(x.h.file.fileId)}" data-name="${esc(x.h.file.name)}" href="#">${esc(x.h.file.name)}</a></p>`:''}
      ${fld('Note (optional)', inp('fb',''), true)}<p class="ad-acts"><button class="ad-btn" type="button" data-act="adRevH" data-sid="${x.s.id}" data-id="${x.h.id}" data-st="approved">Approve hours</button><button class="ad-btn ad-btn--g" type="button" data-act="adRevH" data-sid="${x.s.id}" data-id="${x.h.id}" data-st="returned">Return</button></p></form>`).join('')
   : `<p class="ad-mut">Nothing waiting. Submitted assignments and logged hours appear here.</p>`));
});
FH.acts.adRevA = (el) => { const d = formData(el); A.editRec(el.dataset.sid, r => { const s = r.subs[el.dataset.lid]; s.status = el.dataset.st; s.fb = d.fb.trim(); s.by = me(); s.reviewed = A.today(); }); FH.rerender(); FH.toast(el.dataset.st==='approved'?'Approved':'Returned with feedback'); };
FH.acts.adRevH = (el) => { const d = formData(el); A.editRec(el.dataset.sid, r => { const h = r.hours.find(x=>x.id===el.dataset.id); h.status = el.dataset.st; h.fb = d.fb.trim(); h.by = me(); }); FH.rerender(); FH.toast('Hours '+(el.dataset.st==='approved'?'approved':'returned')); };

/* ---------- shared modules ---------- */
FH.route('#/admin/academy/shared', (q, path) => { const g = G(path); if (g!==null) return g; ready(); FH._title = 'Shared modules'; const sh = A.shared(); const ps = A.programs();
  return page(path, head([['#/admin/academy','Academy'],[null,'Shared modules']], 'Shared modules') + `<p class="ad-mut">Write a foundational module once, such as anatomy or teaching skills, and use it in several programs. Open any module in a program and choose "Save to shared modules", then insert it into other programs from their Curriculum tab.</p>
   <ul class="ad-rows">${sh.map(s => { const used = ps.filter(p => (p.modules||[]).some(m=>m.sharedRef===s.id)); const first = used[0]; const m = first && first.modules.find(x=>x.sharedRef===s.id);
     return `<li><span><b>${esc(s.title)}</b><small>${(s.lessons||[]).length} lessons · used in ${used.map(p=>esc(p.name)).join(', ')||'no programs'}</small></span>${m?`<a class="ad-link" href="#/admin/academy/p/${first.id}/m/${m.id}">Edit</a>`:''}</li>`; }).join('')||'<li class="ad-mut">No shared modules yet.</li>'}</ul>`);
});

/* ---------- educators ---------- */
FH.route('#/admin/academy/educators', (q, path) => { const g = G(path); if (g!==null) return g; ready(); FH._title = 'Educators'; const E = A.educators(); const ps = A.programs();
  return page(path, head([['#/admin/academy','Academy'],[null,'Educators']], 'Educators') + `<form class="ad-form"><table class="ad-tbl"><thead><tr><th>Name</th><th>Role</th><th>Email</th><th>Programs</th></tr></thead><tbody>${E.map((e,i)=>`<tr><td><input name="name:${i}" value="${esc(e.name)}"></td><td><input name="role:${i}" value="${esc(e.role||'')}"></td><td><input name="email:${i}" value="${esc(e.email||'')}"></td><td>${ps.map(p=>`<label class="ad-chk"><input type="checkbox" name="p:${i}:${p.id}" ${(p.educators||[]).includes(e.id)?'checked':''}> ${esc(p.name)}</label>`).join('')}</td></tr>`).join('')}</tbody></table>
   <p class="ad-acts"><button class="ad-btn" type="button" data-act="adSaveEd">Save</button><button class="ad-btn ad-btn--g" type="button" data-act="adAddEd">Add educator</button></p></form>`);
});
FH.acts.adSaveEd = (el) => { const d = formData(el); const E = A.educators(); E.forEach((e,i) => { e.name = d['name:'+i]; e.role = d['role:'+i]; e.email = d['email:'+i]; }); A.set('educators', E);
  const ps = A.programs(); ps.forEach(p => { p.educators = E.filter((e,i) => d['p:'+i+':'+p.id]).map(e=>e.id); }); A.saveProgs(ps); FH.toast('Educators saved'); };
FH.acts.adAddEd = () => { const E = A.educators(); E.push({id:A.uid('ed'), name:'New educator', role:'', email:''}); A.set('educators', E); FH.rerender(); };

/* ---------- movement library: extra exercise fields ---------- */
FH.route('#/admin/academy/ex/:pid/:eid', (q, path) => { const g = G(path); if (g!==null) return g; ready(); const p = A.prog(q.pid); if (!p) return null; const it = A.libItems(p).find(x=>x.id===q.eid); if (!it) return null; FH._title = it.name;
  const ov = (A.get('exov',{})[p.id]||{})[it.id]||{}; const F = A.exFields(p, it);
  return page(path, head([['#/admin/academy','Academy'],['#/admin/academy/p/'+p.id+'?t=library',p.name],[null,'Exercise']], it.name, `<a class="ad-link" href="#/learn/${p.id}/ex/${encodeURIComponent(it.id)}">View \u2192</a>`) +
   `<p class="ad-mut">Fields from the manual are shown as placeholders. Anything you type replaces that field for students. Leave a field blank to keep the manual\u2019s version (or nothing, if the manual has none).</p>
   <form class="ad-form">${A.EXF.map(([k,l]) => fld(l+(k==='video'?' link':'')+' <small>(one point per line)</small>', k==='video'?inp('video', ov.video, 'placeholder="https://"'):`<textarea name="${k}" rows="3" placeholder="${esc((F[k]||[]).join('\n')||'Not in the manual yet')}">${esc(ov[k]||'')}</textarea>`, true)).join('')}
   <button class="ad-btn" type="button" data-act="adSaveEx" data-pid="${p.id}" data-eid="${esc(it.id)}">Save</button></form>`);
});
FH.acts.adSaveEx = (el) => { const d = formData(el); const all = A.get('exov',{}); all[el.dataset.pid] = all[el.dataset.pid]||{}; const o = {}; A.EXF.forEach(([k]) => { if ((d[k]||'').trim()) o[k] = d[k].trim(); }); all[el.dataset.pid][el.dataset.eid] = o; A.set('exov', all); FH.toast('Saved'); };
})(window.FH);
