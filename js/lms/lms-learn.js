/* flowhouse education academy: student learning portal (Dec 2026).
   Routes live under #/learn/<program>. Each training gets the same nine sections. */
(function(FH){
'use strict';
const A = FH.A, esc = FH.esc;
let inited = false; const ready = () => { if (!inited) { A.init(); inited = true; } };
const G = (path) => FH.gate('portal', path);
const icon = {
  play:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>',
  chev:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
  bm:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12v18l-6-4-6 4z" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',
  bmOn:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12v18l-6-4-6 4z" fill="currentColor"/></svg>',
  check:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>',
  lock:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M8 11V8a4 4 0 018 0v3" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',
  side:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h10" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
  dl:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11m0 0l-4-4m4 4l4-4M5 20h14" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>'
};
A.icon = icon;
const TABS = [['','Dashboard'],['overview','Program Overview'],['modules','Learning Modules'],['library','Movement Library'],['resources','Manuals & Resources'],['assignments','Assignments'],['hours','Training Hours'],['calendar','Training Calendar'],['community','Community'],['certification','Certification Progress']];
const ring = (pct, size) => { const r = 26, c = 2*Math.PI*r; return `<svg class="ac-ring" viewBox="0 0 64 64" width="${size||64}" height="${size||64}" aria-hidden="true"><circle cx="32" cy="32" r="${r}" fill="none" stroke="currentColor" stroke-opacity=".14" stroke-width="3"/><circle cx="32" cy="32" r="${r}" fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="${c}" stroke-dashoffset="${c*(1-pct/100)}" transform="rotate(-90 32 32)" stroke-linecap="round"/></svg>`; };
A.ring = ring;
const bar = (pct) => `<div class="ac-bar" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pct}%"></i></div>`;
A.bar = bar;
const enrolled = (pid, r) => !!(r.enroll||{})[pid] || FH.can('admin');
const canLibrary = (p, r) => { if (FH.can('admin')) return true; const e = (r.enroll||{})[p.id]; if (!e) return false; const acc = (p.library||{}).access || 'graduates'; return e.status==='active' || (acc==='graduates' && e.status==='graduated'); };

/* ---------- program shell ---------- */
const shell = (p, tab, inner, opts) => {
  opts = opts || {}; const r = A.rec(A.sid()); const pr = A.progress(p, r);
  const nav = TABS.map(([k,l]) => `<a href="#/learn/${p.id}${k?'/'+k:''}" ${tab===k?'aria-current="page"':''}>${l}</a>`).join('');
  const head = opts.big ? '' : `<div class="ac-mast"><div class="ac-mast__img"><img ${A.imgAttr(p.banner)} alt=""></div><div class="ac-mast__t"><p class="ac-eyebrow">${esc(A.KINDS[p.kind]||'')}</p><h1>${esc(p.full)}</h1></div><div class="ac-mast__p">${ring(pr.pct,52)}<span><b>${pr.pct}%</b><small>complete</small></span></div></div>`;
  return FH.shell('#/learn/'+p.id, `<div class="ac" data-prog="${esc(p.id)}">
    <p class="ac-crumb"><a href="#/portal">My Courses</a><span>/</span>${esc(p.name)}</p>
    ${head}
    <nav class="ac-nav" aria-label="${esc(p.name)} sections"><div>${nav}</div></nav>
    ${p.status==='draft'?`<p class="ac-flag">Draft program. Only educators can see it until it is published in Admin.</p>`:''}
    <div class="ac-body">${inner}</div></div>`);
};
A.shell = shell;
const progOr404 = (pid, path) => { ready(); const g = G(path); if (g !== null) return {g}; const p = A.prog(pid); if (!p || (p.status==='draft' && !FH.can('admin'))) return {g:null}; if (A.soonHidden(pid)) { location.replace('#/portal'); return {g:''}; } const r = A.rec(A.sid()); if (!enrolled(pid, r)) return {g: FH.shell(path, `<div class="ac"><h1 class="ac-h1">Not enrolled</h1><p>This training is not on your account yet. <a class="tlink" href="#/portal">Back to My Courses</a></p></div>`)}; return {p, r}; };

/* ---------- enrollment agreement + tuition (agreement must be acknowledged before paying; payments need a backend) ---------- */
const enrollCard = (p, r) => { const fin = A.agreementFinal(); const ack = (r.ack||{})[p.id]; const em = FH.site.contactEmail;
  return `<section class="ac-card ac-card--enroll"><header><h2>Enrollment agreement & tuition</h2><a href="#/policies">Training policies</a></header>
    ${!fin?`<p class="ac-muted">Your enrollment agreement is being finalized. You\u2019ll be asked to read and acknowledge it here before paying tuition.</p>`
     : ack?`<p class="ac-kv"><span>Agreement</span><b>Acknowledged ${A.fmtDate(ack.at)}</b></p>`
     : `<label class="ac-ack"><input type="checkbox" data-change="acAck" data-pid="${p.id}"> I have read and agree to the <a href="#/policies">enrollment agreement and training policies</a>.</label>`}
    <p class="ac-acts"><button class="ac-btn" disabled title="${!fin?'Available once the enrollment agreement is final':!ack?'Acknowledge the enrollment agreement first':'Online payment is not connected yet'}">Pay tuition</button></p>
    <p class="ac-note">Online payment is not connected yet. For tuition and payment plans, write to <a href="mailto:${em}">${em}</a>. Printed manuals are not included in tuition and can be ordered from Manuals & Resources.</p></section>`; };
FH.changes.acAck = (el) => { if (!el.checked || !A.agreementFinal()) return; A.editRec(A.sid(), r => { r.ack = r.ack||{}; r.ack[el.dataset.pid] = {at:A.today()}; }); FH.toast('Agreement acknowledged'); FH.rerender(); };

/* ---------- printed manual: student purchasing (orders are requests; payment needs a store backend) ---------- */
const manualShop = (p) => { const sh = A.shop(); const pr = sh.products.find(x => x.pid===p.id && x.status==='live' && A.money(x.price)); const mine = sh.orders.filter(o => o.sid===A.sid() && o.items.some(it => (sh.products.find(x=>x.id===it.prod)||{}).pid===p.id));
  const out = (x) => x.stock!=='' && x.stock!=null && +x.stock<=0;
  return `<section class="ac-card ac-card--enroll"><header><h2>Printed manual</h2></header><p class="ac-muted">Your digital manual is included in tuition. A printed copy is optional and purchased separately.</p>
   ${pr ? (out(pr) ? `<p class="ac-kv"><span>${esc(pr.title)}</span><b>Out of stock</b></p>` : `<form class="ac-order"><p class="ac-kv"><span>${esc(pr.title)}</span><b>${esc(pr.price)}</b></p>
      <div class="ac-order__g"><label>Quantity<input name="qty" type="number" min="1" value="1"></label>${sh.shipping.length?`<label>Delivery<select name="ship">${sh.shipping.map(x=>`<option value="${esc(x.name)}">${esc(x.name)}${x.price?' · '+esc(x.price):''}</option>`).join('')}</select></label>`:''}<label>Name<input name="name" required></label><label>Email<input name="email" type="email"></label><label class="ac-order__w">Shipping address<input name="addr" placeholder="Street, city, state, ZIP"></label></div>
      <p class="ac-acts"><button class="ac-btn" type="button" data-act="acOrder" data-prod="${pr.id}">Request printed manual</button></p><p class="ac-note">We\u2019ll confirm your order and payment by email from ${esc(FH.site.contactEmail)}. Online checkout is not connected yet.</p></form>`)
    : `<p class="ac-note">Printed manual ordering opens once pricing is confirmed. To be notified, write to <a href="mailto:${esc(FH.site.contactEmail)}">${esc(FH.site.contactEmail)}</a>.</p>`}
   ${mine.length?`<ul class="ac-dates">${mine.map(o=>`<li><time>${A.fmtDate(o.at)}</time><span>${o.items.map(it=>it.qty+' \u00d7 '+esc((sh.products.find(x=>x.id===it.prod)||{}).title||'')).join(', ')} · ${esc(o.status[0].toUpperCase()+o.status.slice(1))}${o.tracking?' · tracking '+esc(o.tracking):''}</span></li>`).join('')}</ul>`:''}</section>`; };
FH.acts.acOrder = (el) => { const f = el.closest('form'); const d = Object.fromEntries(new FormData(f).entries()); if (!(d.name||'').trim()) { FH.toast('Add your name'); return; }
  const sh = A.shop(); const o = {id:A.uid('ord'), at:A.today(), sid:A.sid(), name:d.name.trim(), email:(d.email||'').trim(), items:[{prod:el.dataset.prod, qty:+d.qty||1}], ship:d.ship||'', addr:(d.addr||'').trim(), status:'requested', tracking:''};
  o.total = A.orderTotal ? A.orderTotal(sh, o) : 0; sh.orders.unshift(o); A.saveShop(sh);
  const pr = sh.products.find(x=>x.id===el.dataset.prod)||{};
  location.href = 'mailto:'+FH.site.contactEmail+'?subject='+encodeURIComponent('Printed manual order: '+pr.title)+'&body='+encodeURIComponent(`${o.items[0].qty} x ${pr.title} (${pr.price})\nDelivery: ${o.ship}\nName: ${o.name}\nEmail: ${o.email}\nAddress: ${o.addr}`);
  FH.toast('Order requested'); FH.rerender(); };

/* ---------- dashboard ---------- */
FH.route('#/learn/:pid', (q, path) => { const {p, r, g} = progOr404(q.pid, path); if (!p) return g; FH._title = p.name;
  const pr = A.progress(p, r); const nx = A.resume(p, r); const cs = A.reqStatus(p, r);
  const e = (r.enroll||{})[p.id] || {}; const co = (p.cohorts||[]).find(c => c.id===e.cohort) || (p.cohorts||[])[0] || {};
  const dates = [];
  if (co.start) dates.push([co.start, 'Cohort begins']); if (co.end) dates.push([co.end, 'Cohort ends']);
  (co.deadlines||[]).forEach(d => d.date && dates.push([d.date, d.t]));
  (p.events||[]).filter(ev => !ev.cohort || ev.cohort===co.id).forEach(ev => dates.push([ev.date, ev.t]));
  A.modules(p).forEach(m => { const d = (m.release||{})[co.id]; if (d) dates.push([d, m.kicker+' opens']); });
  A.assignments(p).forEach(l => l.assignment && l.assignment.due && dates.push([l.assignment.due, A.asgTitle(l)+' due']));
  const up = dates.filter(d => d[0] >= A.today()).sort((a,b)=>a[0]<b[0]?-1:1).slice(0,5);
  const outA = A.assignments(p).filter(l => !['approved','submitted'].includes(A.subStatus(r, l.id)));
  const mods = A.modules(p);
  const hero = `<section class="ac-hero"><img class="ac-hero__img" ${A.imgAttr(p.banner)} alt=""><div class="ac-hero__in">
      <p class="ac-eyebrow">${esc(A.KINDS[p.kind]||'')}${co.name?' · '+esc(co.name):''}</p><h1>${esc(p.full)}</h1>
      ${p.tagline?`<p class="ac-hero__tag">${esc(p.tagline)}</p>`:''}
      <div class="ac-hero__row"><div class="ac-hero__pct">${ring(pr.pct,76)}<span><b>${pr.pct}%</b><small>${pr.d} of ${pr.n} lessons</small></span></div>
      ${nx?`<a class="ac-btn ac-btn--light" href="#/learn/${p.id}/l/${encodeURIComponent(nx.id)}">${pr.d?'Continue learning':'Begin the training'}<small>${esc(nx._m.kicker)} · ${esc(nx.title)}</small></a>`:''}</div></div></section>`;
  const inner = hero + `<nav class="ac-nav ac-nav--dash" aria-label="${esc(p.name)} sections"><div>${TABS.map(([k,l]) => `<a href="#/learn/${p.id}${k?'/'+k:''}" ${k===''?'aria-current="page"':''}>${l}</a>`).join('')}</div></nav>
   <div class="ac-dash">
    <section class="ac-card"><header><h2>Your schedule</h2><a href="#/learn/${p.id}/calendar">Calendar</a></header>
      ${A.locName(e.location||co.location)?`<p class="ac-kv"><span>Location</span><b>${esc(A.locName(e.location||co.location))}</b></p>`:''}
      ${co.start||co.end?`<p class="ac-kv"><span>${esc(co.name||'Cohort')}</span><b>${co.start?A.fmtDate(co.start):'Your dates will appear here'}${co.end?' – '+A.fmtDate(co.end):''}</b></p>`:`<p class="ac-kv"><span>${esc(co.name||'Cohort')}</span><b>Your dates will appear here</b></p>`}
      ${up.length?`<ul class="ac-dates">${up.map(d=>`<li><time>${A.fmtDate(d[0])}</time><span>${esc(d[1])}</span></li>`).join('')}</ul>`:`<p class="ac-muted">No upcoming deadlines yet.</p>`}</section>
    <section class="ac-card"><header><h2>Outstanding assignments</h2><a href="#/learn/${p.id}/assignments">All</a></header>
      ${outA.length?`<ul class="ac-list">${outA.slice(0,4).map(l=>`<li><a href="#/learn/${p.id}/l/${encodeURIComponent(l.id)}"><span>${esc(A.asgTitle(l))}</span><small>${esc(l._m.kicker)}${A.subStatus(r,l.id)==='returned'?' · Returned for changes':''}</small></a></li>`).join('')}</ul>${outA.length>4?`<p class="ac-muted">and ${outA.length-4} more</p>`:''}`:`<p class="ac-muted">Nothing outstanding.</p>`}</section>
    <section class="ac-card"><header><h2>Certification progress</h2><a href="#/learn/${p.id}/certification">Details</a></header>
      <div class="ac-cprog">${ring(cs.pct,58)}<span><b>${cs.items.filter(s=>s.done).length} of ${cs.items.length}</b><small>requirements complete</small></span></div>
      <ul class="ac-req ac-req--mini">${cs.items.slice(0,5).map(s=>`<li class="${s.done?'is-done':''}"><i>${s.done?icon.check:''}</i><span>${esc(s.label)}</span></li>`).join('')}</ul></section>
   </div>
   ${enrollCard(p, r)}
   <section class="ac-sec"><header class="ac-sech"><h2>Learning modules</h2><a href="#/learn/${p.id}/modules">All modules</a></header>
    <div class="ac-strip">${mods.map(m => { const mp = A.modProgress(m, r); const lk = A.locked(m, r, p.id);
      return `<a class="ac-tile" href="#/learn/${p.id}/modules?open=${esc(m.id)}"><figure><img ${A.imgAttr(m.cover)} alt="" loading="lazy">${lk?`<span class="ac-lock">${icon.lock} ${esc(lk.short)}</span>`:''}</figure><p class="ac-eyebrow">${esc(m.kicker)}</p><h3>${esc(m.title)}</h3>${mp.n?bar(mp.pct)+`<small>${mp.d}/${mp.n} lessons${mp.min?' · '+A.fmtMin(mp.min):''}</small>`:`<small>Lessons coming soon</small>`}</a>`; }).join('')}</div></section>
   ${r.fb.filter(f=>f.pid===p.id).length?`<section class="ac-sec"><header class="ac-sech"><h2>Feedback from your educator</h2></header>${r.fb.filter(f=>f.pid===p.id).slice(0,3).map(f=>`<blockquote class="ac-fb"><p>${esc(f.t)}</p><cite>${esc(f.by)} · ${A.fmtDate(f.at)}</cite></blockquote>`).join('')}</section>`:''}`;
  return shell(p, '', inner, {big:true});
});

/* ---------- program overview ---------- */
FH.route('#/learn/:pid/overview', (q, path) => { const {p, r, g} = progOr404(q.pid, path); if (!p) return g; FH._title = p.name+' overview';
  const s = (FH.site.programs||{})[p.id] || {}; const eds = A.educators().filter(e => (p.educators||[]).includes(e.id));
  const list = (h, a) => a && a.length ? `<div class="ac-ov__b"><h3>${h}</h3><ul>${a.map(x=>`<li>${esc(typeof x==='string'?x:(x.label||''))}</li>`).join('')}</ul></div>` : '';
  const mods = A.modules(p);
  return shell(p, 'overview', `<div class="ac-ov">
    <div class="ac-ov__lead">${p.overview?`<p class="ac-lede">${esc(p.overview)}</p>`:`<p class="ac-muted">The program overview will appear here once it is written in Admin.</p>`}${s.philosophy?`<p>${esc(s.philosophy)}</p>`:''}</div>
    <div class="ac-ov__grid">${list('What you\u2019ll learn', s.outcomes)}${list('How it\u2019s delivered', s.format)}
      ${s.hours&&s.hours.length?`<div class="ac-ov__b"><h3>Training hours</h3><table class="ac-t">${s.hours.map(h=>`<tr><td>${esc(h.k)}</td><td>${esc(h.v)}</td></tr>`).join('')}</table></div>`:''}
      ${eds.length?`<div class="ac-ov__b"><h3>Your educators</h3>${eds.map(e=>`<p class="ac-kv"><span>${esc(e.role||'')}</span><b>${esc(e.name)}</b></p>`).join('')}</div>`:''}</div>
    <h3 class="ac-h3">Curriculum</h3><ol class="ac-toc">${mods.map(m=>`<li><span>${esc(m.kicker)}</span><b>${esc(m.title)}</b><small>${A.lessons(m).length?A.lessons(m).length+' lessons':'Coming soon'}</small></li>`).join('')}</ol></div>`);
});

/* ---------- learning modules (expand / collapse) ---------- */
const typeLabel = (l) => A.LTYPES[l.type] || 'Lesson';
FH.route('#/learn/:pid/modules', (q, path) => { const {p, r, g} = progOr404(q.pid, path); if (!p) return g; FH._title = p.name+' modules';
  const open = A.get('open.'+p.id, null); const nx = A.resume(p, r);
  const mods = A.modules(p);
  const inner = `<div class="ac-mods__top"><p class="ac-muted">${mods.length} modules · ${A.allLessons(p).length} lessons</p><div><button class="ac-link" data-act="acModsAll" data-v="1">Expand all</button><button class="ac-link" data-act="acModsAll" data-v="0">Collapse all</button></div></div>
   <div class="ac-mods">${mods.map((m, mi) => { const stg = A.stageOf(m); const sh = mi===0 || A.stageOf(mods[mi-1])!==stg; const mp = A.modProgress(m, r); const lk = A.locked(m, r, p.id); const qo = FH.query().open; const isOpen = qo ? qo===m.id : open ? open.includes(m.id) : (nx && nx._m.id===m.id);
     const L = A.lessons(m);
     return (sh?`<p class="ac-stage"><b>${esc(A.stageName(stg))}</b><span>${mods.filter(x=>A.stageOf(x)===stg).length} modules</span></p>`:'') + `<details class="ac-mod" id="${esc(m.id)}" ${isOpen?'open':''} data-mid="${esc(m.id)}">
      <summary><figure><img ${A.imgAttr(m.cover)} alt="" loading="lazy"></figure>
        <div class="ac-mod__h"><p class="ac-eyebrow">${esc(m.kicker)}${m.sharedRef?' · Shared module':''}</p><h2>${esc(m.title)}</h2>
          <p class="ac-mod__meta">${L.length?`<span>${mp.d} of ${mp.n} lessons</span><span>${A.fmtMin(mp.min)||'Time to be set'}</span>`:'<span>Lessons coming soon</span>'}${lk?`<span class="ac-lock">${icon.lock} ${esc(lk.short)}</span>`:''}</p>
          ${L.length?`<div class="ac-mod__bar">${bar(mp.pct)}<b>${mp.pct}%</b></div>`:''}</div><i class="ac-mod__chev">${icon.chev}</i></summary>
      <div class="ac-mod__body">
        ${m.intro||m.objectives.length||m.checklist.length?`<div class="ac-mod__intro">${m.intro?`<div><h3>Introduction</h3><p>${esc(m.intro)}</p></div>`:''}${m.objectives.length?`<div><h3>Learning objectives</h3><ul>${m.objectives.map(o=>`<li>${esc(o)}</li>`).join('')}</ul></div>`:''}${m.checklist.length?`<div><h3>Completion checklist</h3><ul class="ac-check">${m.checklist.map(c=>`<li>${esc(c)}</li>`).join('')}</ul></div>`:''}</div>`:''}
        ${L.length?`<ol class="ac-lessons">${L.map((l,i)=>`<li class="${r.done[l.id]?'is-done':''}">${lk?`<span class="ac-les is-locked">`:`<a class="ac-les" href="#/learn/${p.id}/l/${encodeURIComponent(l.id)}">`}<i class="ac-les__n">${r.done[l.id]?icon.check:String(i+1).padStart(2,'0')}</i><span class="ac-les__t">${esc(l.title)}${l.note?` <em class="ac-tag">Draft</em>`:''}</span><span class="ac-les__m">${typeLabel(l)}${l.min?' · '+A.fmtMin(l.min):''}</span>${r.bm.includes(l.id)?`<i class="ac-les__bm">${icon.bmOn}</i>`:''}${lk?'</span>':'</a>'}</li>`).join('')}</ol>`:`<p class="ac-muted ac-pad">Lessons for this module haven\u2019t been added yet.</p>`}
      </div></details>`; }).join('')}</div>`;
  FH.after(() => document.querySelectorAll('.ac-mod').forEach(d => d.addEventListener('toggle', () => { const o = [...document.querySelectorAll('.ac-mod[open]')].map(x=>x.dataset.mid); A.set('open.'+p.id, o); })));
  FH.after(() => { const h = FH.query().open; if (h) { const el = document.getElementById(h); if (el) { el.open = true; setTimeout(()=>el.scrollIntoView({block:'start'}), 30); } } });
  return shell(p, 'modules', inner);
});
FH.acts.acModsAll = (el) => { document.querySelectorAll('.ac-mod').forEach(d => d.open = el.dataset.v==='1'); };

/* ---------- lesson content renderers ---------- */
const qz = (qs, key, passMark) => {
  if (!qs || !qs.length) return '';
  const r = A.rec(A.sid()); const best = (r.quiz[key]||{}).best;
  return `<form class="ac-quiz" data-k="${esc(key)}" data-pass="${passMark||80}"><h3>Knowledge check${best!=null?` <small>Best score ${best}%</small>`:''}</h3>
   ${qs.map((x,i)=>`<fieldset><legend>${i+1}. ${esc(x[0])}</legend>${(x[1]||[]).map((o,j)=>`<label><input type="radio" name="q${i}" value="${j}"> <span>${esc(o)}</span></label>`).join('')}<p class="ac-quiz__why" hidden data-a="${x[2]}">${esc(x[3]||'')}</p></fieldset>`).join('')}
   <button class="ac-btn" type="button" data-act="acQuiz">Check answers</button><p class="ac-quiz__res" aria-live="polite"></p></form>`;
};
FH.acts.acQuiz = (el) => { const f = el.closest('form'); const fs = [...f.querySelectorAll('fieldset')]; let ok = 0;
  fs.forEach((x,i) => { const w = x.querySelector('.ac-quiz__why'); const a = +w.dataset.a; const v = x.querySelector('input:checked'); const right = v && +v.value===a; if (right) ok++; x.classList.toggle('is-right', !!right); x.classList.toggle('is-wrong', !right); w.hidden = false; x.querySelectorAll('label').forEach((lb,j)=>lb.classList.toggle('is-ans', j===a)); });
  const pct = Math.round(ok/fs.length*100); const pass = pct >= +f.dataset.pass;
  A.editRec(A.sid(), r => { const pr = r.quiz[f.dataset.k]||{best:0,tries:0}; r.quiz[f.dataset.k] = {best:Math.max(pr.best,pct), last:pct, tries:pr.tries+1, at:A.today()}; });
  f.querySelector('.ac-quiz__res').textContent = `${ok} of ${fs.length} correct (${pct}%). ${pass?'Passed.':'Review the explanations and try again.'}`; };
const paras = (blocks) => (blocks||[]).map(b => `<section class="ac-read__b">${b.h?`<h2>${esc(b.h)}</h2>`:''}${(b.p||[]).map(x=>`<p class="${x.k==='lead'?'is-lead':x.k==='quote'?'is-quote':''}">${esc(x.t)}</p>`).join('')}</section>`).join('');
const custom = (t) => { if (!t) return ''; return String(t).split(/\n{2,}/).map(b => { b = b.trim(); if (/^#{1,3}\s/.test(b)) return `<h2>${esc(b.replace(/^#+\s/,''))}</h2>`; if (/^[-*]\s/m.test(b)) return `<ul>${b.split(/\n/).map(x=>`<li>${esc(x.replace(/^[-*]\s/,''))}</li>`).join('')}</ul>`; return `<p>${esc(b).replace(/\n/g,'<br>')}</p>`; }).join(''); };
A.renderBody = (p, l) => {
  const s = l.src || {}; let h = '', obj = [], checks = [], quiz = null;
  if (s.kind==='topic') { const t = FH.topics[s.ref] || {}; obj = t.obj||[]; checks = t.checks||[]; if (t.lede) h += `<p class="ac-read__lede">${esc(t.lede)}</p>`; h += (A.editorial && A.editorialFor(t.src)) ? A.editorial(t.blocks) : paras(t.blocks);
    if (t.page) h += `<p class="ac-src">From the ${esc(((FH.courses[t.src==='ff'?'flowformer':t.src==='ry'?'reformer-yin':'flowbarre'])||{}).manualName||'manual')}, ${esc(t.code||'')} p. ${t.page}</p>`; }
  else if (s.kind==='proposed') { const t = (FH.proposedLessons||{})[s.ref] || {}; obj = t.obj||[]; h += `<p class="ac-flag">Proposed draft written for this platform. Not yet approved by Flowhouse.</p>` + paras(t.blocks); }
  else if (s.kind==='cert') { const t = (FH.cert.byId||{})[s.ref] || {}; obj = t.obj||[]; h += A.editorial ? A.editorial((t.b||[]).map((b,bi) => ({h:b[0], p:b.slice(1).map((x,xi)=>({k:bi===0&&xi===0?'lead':'p', t:x}))})), {clean:true}) : (t.b||[]).map(b => `<section class="ac-read__b"><h2>${esc(b[0])}</h2>${b.slice(1).map(x=>`<p>${esc(x)}</p>`).join('')}</section>`).join('');
    if (t.take && t.take.length) h += `<aside class="ac-take"><h3>Key takeaways</h3><ul>${t.take.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></aside>`;
    if (t.refs && t.refs.length) h += `<p class="ac-src">Manual references: ${esc(t.refs.join(', '))}</p>`;
    if (t.kc && t.kc.length) quiz = t.kc; }
  else if (s.kind==='library') { const n = A.libItems(p).length; h += `<p class="ac-read__lede">The ${esc(p.name)} Movement Library holds ${n} entries with setup, cues, modifications and safety for each one. Work through it alongside this module.</p><p><a class="ac-btn" href="#/learn/${p.id}/library">Open the Movement Library</a></p>`; }
  if (l.body) h += `<div class="ac-read__custom">${custom(l.body)}</div>`;
  if (l.quiz && l.quiz.qs && l.quiz.qs.length) quiz = l.quiz.qs;
  return {h, obj, checks, quiz};
};

/* ---------- video ---------- */
const embed = (u) => { u = String(u||''); let m;
  if ((m = u.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{6,})/))) return `<iframe src="https://www.youtube-nocookie.com/embed/${m[1]}" title="Lesson video" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
  if ((m = u.match(/vimeo\.com\/(?:video\/)?(\d+)/))) return `<iframe src="https://player.vimeo.com/video/${m[1]}" title="Lesson video" allow="fullscreen; picture-in-picture" allowfullscreen></iframe>`;
  if (/\.(mp4|webm|mov|m4v)(\?|$)/i.test(u)) return `<video controls playsinline preload="metadata" src="${esc(u)}"></video>`;
  return '';
};
A.player = (l, m) => { const v = l.video || {};
  if (v.fileId) return `<div class="ac-player"><video controls playsinline preload="metadata" data-fid="${esc(v.fileId)}"></video></div>`;
  const e = v.url && embed(v.url); if (e) return `<div class="ac-player">${e}</div>`;
  return `<div class="ac-player ac-player--soon"><img ${A.imgAttr((m&&m.cover)||'')} alt=""><div><span class="ac-player__ic">${icon.play}</span><p>Video lesson coming soon</p>${v.dur?`<small>Planned length ${esc(v.dur)}</small>`:'<small>The written lesson is below</small>'}</div></div>`;
};

/* ---------- lesson page ---------- */
FH.route('#/learn/:pid/l/:lid', (q, path) => { const {p, r, g} = progOr404(q.pid, path); if (!p) return g;
  const L = A.allLessons(p); const i = L.findIndex(l => l.id===q.lid); const l = i>=0 ? L[i] : A.findLesson(p, q.lid); if (!l) return null;
  const m = l._m || A.modules(p,{all:true}).find(x=>(x.lessons||[]).some(y=>y.id===l.id)); FH._title = l.title;
  const lk = m && A.locked(m, r, p.id); if (lk && !FH.can('admin')) return shell(p, 'modules', `<div class="ac-empty">${icon.lock}<h2>This module is locked</h2><p>${esc(lk.why)}.</p><p><a class="tlink" href="#/learn/${p.id}/modules">Back to modules</a></p></div>`);
  A.editRec(A.sid(), x => { x.last[p.id] = l.id; x.lastAt = x.lastAt||{}; x.lastAt[p.id] = Date.now(); });
  const prev = L[i-1], next = L[i+1]; const done = !!r.done[l.id]; const bm = r.bm.includes(l.id);
  const B = A.renderBody(p, l); const sideOpen = A.get('side', true);
  const mods = A.modules(p);
  const side = `<aside class="ac-cur" id="acCur"><div class="ac-cur__h"><b>Curriculum</b><button class="ac-icon" data-act="acSide" aria-label="Hide curriculum">${icon.side}</button></div>
    ${mods.map(mm => { const ML = A.lessons(mm); if (!ML.length) return ''; const mp = A.modProgress(mm, r); const here = mm.id===(m&&m.id);
      return `<details ${here?'open':''}><summary><span>${esc(mm.kicker)}</span><b>${esc(mm.title)}</b><small>${mp.d}/${mp.n}</small></summary><ol>${ML.map(x=>`<li class="${x.id===l.id?'is-here':''} ${r.done[x.id]?'is-done':''}"><a href="#/learn/${p.id}/l/${encodeURIComponent(x.id)}"><i>${r.done[x.id]?icon.check:''}</i><span>${esc(x.title)}</span></a></li>`).join('')}</ol></details>`; }).join('')}</aside>`;
  const res = (l.resources||[]);
  const sub = r.subs[l.id] || null; const asg = l.assignment;
  const asgHtml = asg ? `<section class="ac-asg" id="asg"><p class="ac-eyebrow">Assignment${asg.required!==false?' · Required':''}</p><h3>${esc(asg.title||l.title)}</h3>${asg.prompt?`<p>${esc(asg.prompt)}</p>`:''}${asg.due?`<p class="ac-muted">Due ${A.fmtDate(asg.due)}</p>`:''}
     ${sub?`<div class="ac-sub ac-sub--${esc(sub.status)}"><p><b>${({submitted:'Submitted, awaiting review',approved:'Approved',returned:'Returned for changes'})[sub.status]||esc(sub.status)}</b> · ${A.fmtDate(sub.at)}</p>${sub.fb?`<blockquote>${esc(sub.fb)}<cite>${esc(sub.by||'Educator')}</cite></blockquote>`:''}</div>`:''}
     ${!sub || sub.status==='returned' ? `<form class="ac-form" data-lid="${esc(l.id)}"><label class="ac-lbl" for="asgT">Your response</label><textarea id="asgT" name="text" rows="6" placeholder="Write or paste your response">${esc(sub?sub.text:'')}</textarea>
       <label class="ac-lbl" for="asgF">Attach a file (optional)</label><input id="asgF" type="file" name="file"><p class="ac-note">Files are saved in this browser until file hosting is connected.</p>
       <button class="ac-btn" type="button" data-act="acSubmit">Submit assignment</button></form>` : ''}</section>` : '';
  const notes = (A.get('notes',{})[l.id]||'');
  const main = `<article class="ac-lesson">
    <p class="ac-eyebrow">${esc(m?m.kicker:'')} · ${esc(m?m.title:'')}</p>
    <div class="ac-lesson__h"><h1>${esc(l.title)}</h1><button class="ac-icon ac-bm ${bm?'is-on':''}" data-act="acBm" data-lid="${esc(l.id)}" aria-pressed="${bm}" aria-label="${bm?'Remove bookmark':'Bookmark this lesson'}">${bm?icon.bmOn:icon.bm}<span>${bm?'Saved':'Save'}</span></button></div>
    <p class="ac-lesson__meta"><span>${typeLabel(l)}</span>${l.video&&l.video.dur?`<span>Video ${esc(l.video.dur)}</span>`:''}${l.min?`<span>${A.fmtMin(l.min)}</span>`:''}${done?`<span class="is-done">${icon.check} Complete</span>`:''}</p>
    ${l.note?`<p class="ac-flag">${esc(l.note)}</p>`:''}
    ${A.player(l, m)}
    ${B.obj.length?`<aside class="ac-obj"><h3>In this lesson you will</h3><ul>${B.obj.map(o=>`<li>${esc(o)}</li>`).join('')}</ul></aside>`:''}
    <div class="ac-read">${B.h || '<p class="ac-muted">The written lesson will appear here.</p>'}</div>
    ${res.length?`<section class="ac-res"><h3>Downloads</h3><ul>${res.map(x=>`<li><a ${x.fileId?`data-fid="${esc(x.fileId)}" data-name="${esc(x.name)}" href="#"`:`href="${esc(x.url||'#')}" target="_blank" rel="noopener"`}>${icon.dl}<span>${esc(x.name)}</span>${x.size?`<small>${Math.round(x.size/1024)} KB</small>`:''}</a></li>`).join('')}</ul></section>`:''}
    ${B.quiz?qz(B.quiz, l.id, (l.quiz&&l.quiz.pass)||A.std(p).kc||80):''}
    ${B.checks.length?`<section class="ac-reflect"><h3>Check your understanding</h3><ol>${B.checks.map(c=>`<li>${esc(c)}</li>`).join('')}</ol></section>`:''}
    ${asgHtml}
    <section class="ac-notes"><label class="ac-lbl" for="acNote">My notes</label><textarea id="acNote" rows="3" data-input="acNote" data-lid="${esc(l.id)}" placeholder="Notes save automatically">${esc(notes)}</textarea><small class="ac-muted" id="acNoteS">${notes?'Saved':''}</small></section>
    <footer class="ac-lesson__f">
      ${prev?`<a class="ac-btn ac-btn--ghost" href="#/learn/${p.id}/l/${encodeURIComponent(prev.id)}">\u2190 Previous</a>`:'<span></span>'}
      <button class="ac-btn" data-act="acDone" data-lid="${esc(l.id)}" data-next="${next?esc(next.id):''}">${done?(next?'Continue \u2192':'Back to modules'):(next?'Mark complete & continue':'Mark complete')}</button>
      ${next?`<a class="ac-btn ac-btn--ghost" href="#/learn/${p.id}/l/${encodeURIComponent(next.id)}">Next \u2192</a>`:'<span></span>'}
    </footer>
    ${done?`<p class="ac-center"><button class="ac-link" data-act="acUndone" data-lid="${esc(l.id)}">Mark as not complete</button></p>`:''}
  </article>`;
  FH.after(() => { A.hydrate(); const h = document.querySelector('.ac-cur .is-here'); if (h) h.scrollIntoView({block:'center'}); });
  return FH.shell('#/learn/'+p.id, `<div class="ac ac--lesson ${sideOpen?'':'is-side-closed'}" data-prog="${esc(p.id)}">
    <div class="ac-lbar"><a href="#/learn/${p.id}">\u2190 ${esc(p.name)}</a><button class="ac-link" data-act="acSide">${icon.side} Curriculum</button><span class="ac-lbar__p">${A.progress(p,r).pct}% complete</span></div>
    <div class="ac-lgrid">${side}${main}</div></div>`);
});
FH.acts.acSide = () => { const on = !A.get('side', true); A.set('side', on); document.querySelector('.ac--lesson').classList.toggle('is-side-closed', !on); };
FH.acts.acBm = (el) => { let on; A.editRec(A.sid(), r => { const i = r.bm.indexOf(el.dataset.lid); if (i>=0) r.bm.splice(i,1); else r.bm.unshift(el.dataset.lid); on = i<0; }); FH.rerender(); FH.toast(on?'Lesson bookmarked':'Bookmark removed'); };
FH.acts.acDone = (el) => { const pid = el.closest('.ac').dataset.prog; const lid = el.dataset.lid; const wasDone = !!A.rec(A.sid()).done[lid];
  if (!wasDone) { A.editRec(A.sid(), r => { r.done[lid] = Date.now(); }); try { const cid = lid.slice(2); if (FH.cs && FH.cert && FH.cert.byId && FH.cert.byId[cid]) FH.cs.edit(null, r => { r.done[cid] = A.today(); }); } catch(e){} FH.toast('Lesson complete'); }
  location.hash = el.dataset.next ? '#/learn/'+pid+'/l/'+encodeURIComponent(el.dataset.next) : '#/learn/'+pid+'/modules'; };
FH.acts.acUndone = (el) => { A.editRec(A.sid(), r => { delete r.done[el.dataset.lid]; }); FH.rerender(); };
FH.changes.acNote = (el) => { const n = A.get('notes',{}); if (el.value.trim()) n[el.dataset.lid] = el.value; else delete n[el.dataset.lid]; A.set('notes', n); const s = document.getElementById('acNoteS'); if (s) s.textContent = 'Saved '+new Date().toLocaleTimeString([], {hour:'numeric', minute:'2-digit'}); };
FH.acts.acSubmit = async (el) => { const f = el.closest('form'); const text = f.text.value.trim(); const file = f.file.files[0]; if (!text && !file) { FH.toast('Add a response or a file first'); return; }
  let fm = null; if (file) { try { fm = await A.files.put(file); } catch(e){ FH.toast('That file could not be saved in this browser'); } }
  A.editRec(A.sid(), r => { const old = r.subs[f.dataset.lid]||{}; r.subs[f.dataset.lid] = {text, files: fm ? [fm] : (old.files||[]), status:'submitted', at:A.today(), history:(old.history||[]).concat(old.status?[{status:old.status, fb:old.fb, at:old.at}]:[])}; });
  FH.rerender(); FH.toast('Assignment submitted for review'); };

/* ---------- movement library ---------- */
const arr = (v) => v==null ? [] : Array.isArray(v) ? v.filter(Boolean) : String(v).split(/\s*[;\n]\s*/).filter(Boolean);
A.libItems = (p) => { const src = (p.library||{}).src; if (!src) return [];
  if (src==='ry') return (FH.ryShapes||[]).map(s => ({id:s.id, name:s.name, photo:(s.photos||[])[0]||'', category:s.kind==='Release'?'Myofascial release':'Shape', group:s.section||'', position:'', equipment:/none/i.test(s.props||'')?'FlowFormer':'FlowFormer · '+(s.props||''), difficulty:'', lede:s.lede, raw:s}));
  return (FH.moves||[]).filter(m => m.prog===src).map(m => ({id:m.id, name:m.name, photo:m.photo||'', category:m.category||m.section||'', group:(m.raw&&m.raw.muscle)||m.section||'', position:m.position||'', equipment:m.equipment||'', difficulty:m.difficulty||'', lede:(m.raw||{}).lede||'', raw:m.raw||{}, m}));
};
A.EXF = [['video','Demonstration video'],['setup','Setup'],['springs','Spring settings'],['primary','Primary muscles'],['planes','Planes of motion'],['spine','Spinal positioning'],['cues','Cueing'],['breath','Breathing'],['comp','Common compensations'],['mods','Modifications'],['prog','Progressions'],['safety','Safety considerations']];
A.exFields = (p, it) => { const r = it.raw || {}; const ov = (A.get('exov',{})[p.id]||{})[it.id] || {};
  const base = {
    setup: arr(r.setup), springs: arr([r.spring, r.springNote, r.springs].filter(Boolean)),
    primary: arr(r.primary || r.focus), planes: [], spine: arr(r.alignment),
    cues: arr(r.cues), breath: arr(r.breath), comp: arr(r.compensations || r.mistakes),
    mods: arr(r.regressions || r.options || r.variations), prog: arr(r.progressions), safety: arr(r.safety || r.contra || r.cautions)
  };
  Object.keys(ov).forEach(k => { if (k!=='video' && ov[k] && String(ov[k]).trim()) base[k] = arr(ov[k]); });
  base.video = ov.video || ''; return base; };
const FILT = [['equipment','Equipment'],['group','Muscle group'],['position','Body position'],['category','Movement category'],['difficulty','Difficulty']];
FH.route('#/learn/:pid/library', (q, path) => { const {p, r, g} = progOr404(q.pid, path); if (!p) return g; FH._title = p.name+' Movement Library';
  if (!canLibrary(p, r)) return shell(p, 'library', `<div class="ac-empty">${icon.lock}<h2>Library access has ended</h2><p>Your access to this library depends on your enrollment.</p></div>`);
  const items = A.libItems(p); if (!items.length) return shell(p, 'library', `<div class="ac-empty"><h2>Library coming soon</h2><p>Exercises for ${esc(p.name)} will appear here once they are added.</p></div>`);
  const Q = FH.query(); const s = (Q.q||'').toLowerCase();
  const opts = Object.fromEntries(FILT.map(([k]) => [k, [...new Set(items.map(i=>i[k]).filter(Boolean))].sort()]));
  const hit = items.filter(i => (!s || (i.name+' '+i.lede+' '+i.group+' '+i.category).toLowerCase().includes(s)) && FILT.every(([k]) => !Q[k] || i[k]===Q[k]));
  const sel = (k, l) => opts[k].length > 1 ? `<label class="ac-fsel"><span>${l}</span><select data-change="acLibF" data-k="${k}"><option value="">All</option>${opts[k].map(o=>`<option ${Q[k]===o?'selected':''}>${esc(o)}</option>`).join('')}</select></label>` : '';
  return shell(p, 'library', `<div class="ac-libh"><input class="ac-search" type="search" placeholder="Search ${items.length} exercises" value="${esc(Q.q||'')}" data-change="acLibQ" aria-label="Search the library"><div class="ac-filters">${FILT.map(([k,l])=>sel(k,l)).join('')}${Object.keys(Q).length?`<a class="ac-link" href="#/learn/${p.id}/library">Clear</a>`:''}</div></div>
    <p class="ac-muted">${hit.length} of ${items.length}</p>
    <div class="ac-exg">${hit.map(i=>`<a class="ac-ex" href="#/learn/${p.id}/ex/${encodeURIComponent(i.id)}"><figure>${i.photo?`<img src="${esc(i.photo)}" alt="" loading="lazy">`:'<span class="ac-ex__soon">Photo coming soon</span>'}</figure><h3>${esc(i.name)}</h3><p>${esc([i.category, i.difficulty].filter(Boolean).join(' · '))}</p></a>`).join('')}</div>`);
});
const setQ = (k, v) => { const pid = document.querySelector('.ac').dataset.prog; const Q = FH.query(); if (v) Q[k] = v; else delete Q[k]; const s = new URLSearchParams(Q).toString(); location.hash = '#/learn/'+pid+'/library'+(s?'?'+s:''); };
FH.changes.acLibF = (el) => setQ(el.dataset.k, el.value);
FH.changes.acLibQ = (el) => setQ('q', el.value.trim());
FH.route('#/learn/:pid/ex/:eid', (q, path) => { const {p, r, g} = progOr404(q.pid, path); if (!p) return g;
  if (!canLibrary(p, r)) return shell(p, 'library', `<div class="ac-empty"><h2>Library access has ended</h2></div>`);
  const items = A.libItems(p); const i = items.findIndex(x => x.id===q.eid); const it = items[i]; if (!it) return null; FH._title = it.name;
  const F = A.exFields(p, it); const vid = F.video ? (embed(F.video) || '') : '';
  const blk = (k, l) => F[k] && F[k].length ? `<section class="ac-exs"><h3>${l}</h3>${F[k].length>1?`<ul>${F[k].map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:`<p>${esc(F[k][0])}</p>`}</section>` : '';
  const facts = [['Category', it.category], ['Muscle group', it.group], ['Position', it.position], ['Equipment', it.equipment], ['Difficulty', it.difficulty], ['Hold', it.raw.hold]].filter(x=>x[1]);
  return shell(p, 'library', `<p class="ac-crumb2"><a href="#/learn/${p.id}/library">\u2190 Movement Library</a></p>
   <div class="ac-exp"><div class="ac-exp__media">${it.m&&FH.A3?FH.A3.open(it.m):''}${vid?`<div class="ac-player">${vid}</div>`:it.photo?`<img src="${esc(it.photo)}" alt="${esc(it.name)}">`:''}${!vid?`<p class="ac-note">Demonstration video coming soon.</p>`:''}${it.m&&FH.A3?FH.A3.close(it.m):''}</div>
    <div class="ac-exp__t"><p class="ac-eyebrow">${esc(p.name)} · ${esc(it.category)}</p><h1>${esc(it.name)}</h1>${it.lede?`<p class="ac-lede">${esc(it.lede)}</p>`:''}<dl class="ac-facts">${facts.map(([k,v])=>`<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
    ${FH.can('admin')?`<a class="ac-link" href="#/admin/academy/ex/${p.id}/${encodeURIComponent(it.id)}">Edit exercise fields</a>`:''}</div></div>
   <div class="ac-exbody">${blk('setup','Setup')}${blk('springs','Spring settings')}${blk('primary','Primary muscles')}${blk('planes','Planes of motion')}${blk('spine','Spinal positioning')}${blk('cues','Cueing')}${blk('breath','Breathing')}${blk('comp','Common compensations')}${blk('mods','Modifications')}${blk('prog','Progressions')}${blk('safety','Safety considerations')}</div>
   <footer class="ac-lesson__f">${items[i-1]?`<a class="ac-btn ac-btn--ghost" href="#/learn/${p.id}/ex/${encodeURIComponent(items[i-1].id)}">\u2190 ${esc(items[i-1].name)}</a>`:'<span></span>'}${items[i+1]?`<a class="ac-btn ac-btn--ghost" href="#/learn/${p.id}/ex/${encodeURIComponent(items[i+1].id)}">${esc(items[i+1].name)} \u2192</a>`:'<span></span>'}</footer>`);
});

/* ---------- manuals & resources ---------- */
FH.route('#/learn/:pid/resources', (q, path) => { const {p, r, g} = progOr404(q.pid, path); if (!p) return g; FH._title = p.name+' resources';
  const lessonRes = A.allLessons(p).flatMap(l => (l.resources||[]).map(x => Object.assign({}, x, {l})));
  const row = (x) => `<li><a ${x.fileId?`data-fid="${esc(x.fileId)}" data-name="${esc(x.name)}" href="#"`:`href="${esc(x.href||x.url||'#')}" ${/^https?:/.test(x.href||x.url||'')?'target="_blank" rel="noopener"':''}`}>${icon.dl}<span>${esc(x.name)}${x.note?`<small>${esc(x.note)}</small>`:''}${x.l?`<small>${esc(x.l._m.kicker)} · ${esc(x.l.title)}</small>`:''}</span></a></li>`;
  FH.after(() => A.hydrate());
  return shell(p, 'resources', `<div class="ac-cols"><section><h2 class="ac-h3">Manuals & program documents</h2>${(p.resources||[]).length?`<ul class="ac-dl">${p.resources.map(row).join('')}</ul>`:'<p class="ac-muted">None yet.</p>'}</section>
    <section><h2 class="ac-h3">Lesson downloads</h2>${lessonRes.length?`<ul class="ac-dl">${lessonRes.map(row).join('')}</ul>`:'<p class="ac-muted">Worksheets and handouts attached to lessons will collect here.</p>'}</section></div>${manualShop(p)}`);
});

/* ---------- assignments ---------- */
FH.route('#/learn/:pid/assignments', (q, path) => { const {p, r, g} = progOr404(q.pid, path); if (!p) return g; FH._title = p.name+' assignments';
  const L = A.assignments(p); const lab = {'not started':'Not started', submitted:'Awaiting review', approved:'Approved', returned:'Returned for changes'};
  return shell(p, 'assignments', L.length ? `<table class="ac-tbl"><thead><tr><th>Assignment</th><th>Module</th><th>Due</th><th>Status</th></tr></thead><tbody>${L.map(l => { const st = A.subStatus(r, l.id); const a = l.assignment||{};
    return `<tr><td><a href="#/learn/${p.id}/l/${encodeURIComponent(l.id)}#asg">${esc(A.asgTitle(l))}</a>${a.required===false?' <small class="ac-muted">Optional</small>':''}</td><td>${esc(l._m.kicker)}</td><td>${a.due?A.fmtDate(a.due):'—'}</td><td><span class="ac-st ac-st--${st.replace(/\s/g,'-')}">${lab[st]||st}</span></td></tr>`; }).join('')}</tbody></table>` : `<div class="ac-empty"><h2>No assignments yet</h2><p>Assignments added by your educator will appear here.</p></div>`);
});

/* ---------- training hours ---------- */
FH.route('#/learn/:pid/hours', (q, path) => { const {p, r, g} = progOr404(q.pid, path); if (!p) return g; FH._title = p.name+' training hours';
  const cats = (p.reqs||[]).filter(x => A.HOURCATS.includes(x.kind)); const logs = r.hours.filter(h => h.pid===p.id).sort((a,b)=>a.date<b.date?1:-1);
  const pw = A.pathOf(p, r); const lab = (k) => (pw && k==='attendance') ? A.PATHS[pw].ip : A.REQ[k].label.replace(/ hours$/,'');
  return shell(p, 'hours', `<div class="ac-hrs">${cats.map(c => { const ap = A.hoursBy(r, p.id, c.kind, 'approved'), pe = A.hoursBy(r, p.id, c.kind, 'pending'); const t = +c.target||0; const pct = t ? Math.min(100, Math.round(ap/t*100)) : 0;
      return `<div class="ac-hr"><p class="ac-eyebrow">${esc((pw&&c.kind==='attendance')?lab(c.kind):c.label||lab(c.kind))}</p><p class="ac-hr__n"><b>${ap}</b>${t?` / ${t} hours`:' hours'}</p>${t?bar(pct):'<p class="ac-muted">Target to be set</p>'}${pe?`<small>${pe} hours awaiting approval</small>`:''}</div>`; }).join('') || '<p class="ac-muted">No hour requirements set for this program yet.</p>'}</div>
   ${cats.length?`<form class="ac-form ac-form--row" id="acHrF"><h2 class="ac-h3">Log hours</h2>
     <label><span class="ac-lbl">Type</span><select name="cat">${cats.map(c=>`<option value="${c.kind}">${esc((pw&&c.kind==='attendance')?lab(c.kind):c.label||lab(c.kind))}</option>`).join('')}</select></label>
     <label><span class="ac-lbl">Date</span><input type="date" name="date" value="${A.today()}" max="${A.today()}"></label>
     <label><span class="ac-lbl">Hours</span><input type="number" name="h" min="0.25" step="0.25" value="1"></label>
     <label><span class="ac-lbl">Format</span><select name="fmt"><option value="in-person">In person</option><option value="online">Online, live</option><option value="recorded">Recorded video</option></select></label>
     <label><span class="ac-lbl">Who taught, observed or took part</span><input type="text" name="who" placeholder="Educator, instructor or participants"></label>
     <label><span class="ac-lbl">Participants (practice teaching)</span><input type="number" name="ppl" min="0" step="1" placeholder="Optional"></label>
     <label class="ac-wide"><span class="ac-lbl">What you did</span><input type="text" name="note" placeholder="Class, location, focus"></label>
     <label class="ac-wide"><span class="ac-lbl">Reflection</span><textarea name="refl" rows="2" placeholder="What you noticed, what you would keep or change"></textarea></label>
     <label class="ac-wide"><span class="ac-lbl">Video link (optional)</span><input type="url" name="vid" placeholder="https://"></label>
     <label class="ac-wide"><span class="ac-lbl">Evidence (optional)</span><input type="file" name="file"></label>
     <button class="ac-btn" type="button" data-act="acLogH">Submit for approval</button></form>`:''}
   <h2 class="ac-h3">Your log</h2>${logs.length?`<table class="ac-tbl"><thead><tr><th>Date</th><th>Type</th><th>Hours</th><th>Notes</th><th>Status</th></tr></thead><tbody>${logs.map(h=>`<tr><td>${A.fmtDate(h.date)}</td><td>${esc(lab(h.cat))}</td><td>${h.h}</td><td>${esc(h.note||'')}${A.logMeta(h)}${h.fb?`<br><small class="ac-muted">Educator feedback: ${esc(h.fb)}</small>`:''}</td><td><span class="ac-st ac-st--${h.status}">${({pending:'Awaiting approval',approved:'Approved',returned:'Returned'})[h.status]}</span>${h.status!=='approved'?` <button class="ac-link" data-act="acDelH" data-id="${h.id}">Remove</button>`:''}</td></tr>`).join('')}</tbody></table>`:'<p class="ac-muted">No hours logged yet.</p>'}`);
});
A.logMeta = (h) => { const F = {'in-person':'In person', online:'Online, live', recorded:'Recorded video'}; const bits = [h.fmt&&F[h.fmt], h.who, h.ppl!==''&&h.ppl!=null?h.ppl+' participants':''].filter(Boolean).map(esc).join(' · ');
  return (bits?`<br><small class="ac-muted">${bits}</small>`:'')+(h.refl?`<br><small>${esc(h.refl)}</small>`:'')+(h.vid?`<br><a class="ac-link" href="${esc(h.vid)}" target="_blank" rel="noopener">Video</a>`:''); };
FH.acts.acLogH = async (el) => { const f = el.closest('form'); const pid = el.closest('.ac').dataset.prog; const h = parseFloat(f.h.value); if (!(h>0) || !f.date.value) { FH.toast('Add a date and hours'); return; }
  let fm = null; const file = f.file.files[0]; if (file) { try { fm = await A.files.put(file); } catch(e){} }
  A.editRec(A.sid(), r => r.hours.push({id:A.uid('h'), pid, cat:f.cat.value, date:f.date.value, h, note:f.note.value.trim(), fmt:f.fmt.value, who:f.who.value.trim(), ppl:f.ppl.value===''?'':+f.ppl.value, refl:f.refl.value.trim(), vid:/^https?:\/\//i.test(f.vid.value.trim())?f.vid.value.trim():'', file:fm, status:'pending', at:A.today()}));
  FH.rerender(); FH.toast('Hours submitted for approval'); };
FH.acts.acDelH = (el) => { A.editRec(A.sid(), r => { r.hours = r.hours.filter(h => h.id!==el.dataset.id); }); FH.rerender(); };

/* ---------- training calendar ---------- */
FH.route('#/learn/:pid/calendar', (q, path) => { const {p, r, g} = progOr404(q.pid, path); if (!p) return g; FH._title = p.name+' calendar';
  const e = (r.enroll||{})[p.id] || {}; const co = (p.cohorts||[]).find(c => c.id===e.cohort) || (p.cohorts||[])[0] || {};
  const ev = [];
  if (co.start) ev.push({d:co.start, t:(co.name||'Cohort')+' begins', k:'Cohort'}); if (co.end) ev.push({d:co.end, t:(co.name||'Cohort')+' ends', k:'Cohort'});
  (co.deadlines||[]).forEach(x => x.date && ev.push({d:x.date, t:x.t, k:'Deadline'}));
  (p.events||[]).filter(x => !x.cohort || x.cohort===co.id).forEach(x => ev.push({d:x.date, t:x.t, k:'In studio', time:x.time, where:x.where}));
  A.modules(p).forEach(m => { const d = (m.release||{})[co.id]; if (d) ev.push({d, t:m.kicker+': '+m.title+' opens', k:'Release'}); });
  A.assignments(p).forEach(l => l.assignment && l.assignment.due && ev.push({d:l.assignment.due, t:A.asgTitle(l)+' due', k:'Assignment'}));
  ev.sort((a,b) => a.d<b.d?-1:1);
  const by = {}; ev.forEach(x => { const k = x.d.slice(0,7); (by[k] = by[k] || []).push(x); });
  const mname = (k) => new Date(k+'-15T12:00:00').toLocaleDateString('en-US',{month:'long', year:'numeric'});
  return shell(p, 'calendar', `<p class="ac-muted">Your private training schedule. Only students in your cohort see these dates.</p><p class="ac-kv"><span>Your cohort</span><b>${esc(co.name||'To be assigned')}${co.start?' · '+A.fmtDate(co.start):''}</b></p>${A.locName(e.location||co.location)?`<p class="ac-kv"><span>Location</span><b>${esc(A.locName(e.location||co.location))}</b></p>`:''}
   ${ev.length?Object.entries(by).map(([k, xs]) => `<section class="ac-cal"><h2>${mname(k)}</h2><ul>${xs.map(x => { const d = new Date(x.d+'T12:00:00'); const past = x.d < A.today();
     return `<li class="${past?'is-past':''}"><time><b>${d.getDate()}</b><span>${d.toLocaleDateString('en-US',{weekday:'short'})}</span></time><div><p class="ac-eyebrow">${esc(x.k)}</p><h3>${esc(x.t)}</h3>${x.time||x.where?`<p class="ac-muted">${esc([x.time,x.where].filter(Boolean).join(' · '))}</p>`:''}</div></li>`; }).join('')}</ul></section>`).join('') : `<div class="ac-empty"><h2>Your schedule will appear here</h2><p>Your training days, deadlines and module release dates appear here once they are scheduled for your cohort.</p></div>`}`);
});

/* ---------- community ---------- */
FH.route('#/learn/:pid/community', (q, path) => { const {p, r, g} = progOr404(q.pid, path); if (!p) return g; FH._title = p.name+' community';
  const posts = A.get('posts.'+p.id, []); const me = FH.state.name || 'You';
  return shell(p, 'community', `<p class="ac-flag">Setup still required: posts are saved in this browser only. Your cohort will see them once accounts and a database are connected.</p>
   <form class="ac-form ac-post"><label class="ac-lbl" for="acPost">Start a conversation with your cohort</label><textarea id="acPost" rows="3" name="t" placeholder="Ask a question, share a cue that worked, or post a win"></textarea><button class="ac-btn" type="button" data-act="acPost">Post</button></form>
   ${posts.length?posts.map(x=>`<article class="ac-thread"><header><b>${esc(x.by)}</b><time>${A.fmtDate(x.at)}</time></header><p>${esc(x.t)}</p>${(x.re||[]).map(y=>`<div class="ac-reply"><header><b>${esc(y.by)}</b><time>${A.fmtDate(y.at)}</time></header><p>${esc(y.t)}</p></div>`).join('')}
     <form class="ac-replyf"><input type="text" name="t" placeholder="Reply" aria-label="Reply"><button class="ac-link" type="button" data-act="acReply" data-id="${x.id}">Reply</button></form></article>`).join(''):'<p class="ac-muted">No posts yet.</p>'}`);
});
FH.acts.acPost = (el) => { const f = el.closest('form'); const t = f.t.value.trim(); if (!t) return; const pid = el.closest('.ac').dataset.prog; const ps = A.get('posts.'+pid, []); ps.unshift({id:A.uid('p'), by:FH.state.name||'You', t, at:A.today(), re:[]}); A.set('posts.'+pid, ps); FH.rerender(); };
FH.acts.acReply = (el) => { const f = el.closest('form'); const t = f.t.value.trim(); if (!t) return; const pid = el.closest('.ac').dataset.prog; const ps = A.get('posts.'+pid, []); const x = ps.find(y=>y.id===el.dataset.id); if (x) (x.re = x.re||[]).push({by:FH.state.name||'You', t, at:A.today()}); A.set('posts.'+pid, ps); FH.rerender(); };

/* ---------- certification progress ---------- */
/* ---------- Anatomy & Movement Science Examination ---------- */
FH.route('#/learn/:pid/anatomy-exam', (q, path) => { const {p, r, g} = progOr404(q.pid, path); if (!p) return g; FH._title = 'Anatomy & Movement Science Examination';
  const ex = A.examCfg(p), E = FH.anatExam || {sections:[]}; const adm = FH.can('admin'); const at = A.examAttempts(r, p.id); const qs = A.examQs(p.id); const ok = A.examReady(p.id);
  const open = ex.status==='approved' && ok; const sec = (k) => (E.sections.find(x=>x[0]===k)||[k,k])[1];
  const hist = at.length ? `<h2 class="ac-h3">Your saved results</h2><table class="ac-tbl"><thead><tr><th>Date</th><th>Score</th><th>By section</th><th>Status</th></tr></thead><tbody>${at.slice().reverse().map(a=>`<tr><td>${A.fmtDate(a.at)}${a.preview?' <small class="ac-muted">(admin preview)</small>':''}</td><td><b>${a.score}%</b> <small class="ac-muted">${a.correct} of ${a.total}</small></td><td><small>${Object.entries(a.bySec).map(([k,b])=>esc(sec(k))+' '+b.c+'/'+b.n).join(' · ')}</small></td><td><span class="ac-st ac-st--${a.status}">${({submitted:'Awaiting educator review',approved:a.score>=ex.pass?'Passed, approved':'Reviewed, not passed',returned:'Returned'})[a.status]}</span>${a.fb?`<br><small class="ac-muted">Feedback: ${esc(a.fb)}</small>`:''}</td></tr>`).join('')}</tbody></table>` : '';
  const intro = `<section class="ac-exam__intro"><p class="ac-eyebrow">Required for certification</p><h2>Anatomy &amp; Movement Science Examination</h2><p>${E.n||50} questions · ${ex.pass}% to pass · reviewed and approved by your educator</p><p class="ac-muted">A standalone examination, separate from the ${esc(p.name)} written examination and the practical teaching examination. All three must be passed before certification. It covers anatomical diagrams and muscle identification, skeletal anatomy, muscle actions, biomechanics and planes of motion, applied exercise analysis and anatomy specific to ${esc(p.name)}.</p></section>`;
  if (!open && !adm) return shell(p, 'certification', `<div class="ac-exam">${intro}<div class="ac-note"><p><b>Not yet open.</b> The examination content is being professionally reviewed. It opens here once it has been approved, and your educator will let you know.</p></div>${hist}</div>`);
  const pending = at.find(a => a.status==='submitted' && !a.preview); const passed = at.find(a => a.status==='approved' && a.score>=ex.pass && !a.preview);
  const form = (pending && !adm) ? `<div class="ac-note"><p><b>Submitted ${A.fmtDate(pending.at)}.</b> Your result is saved and is waiting for your educator to review and approve it.</p></div>` : passed && !adm ? `<div class="ac-note"><p><b>Passed.</b> Approved ${A.fmtDate(passed.rAt||passed.at)}.</p></div>` :
   `<form class="ac-exam__f" id="acExF">${E.sections.map(([k,l]) => { const list = qs.filter(x=>x.sec===k); if (!list.length) return ''; return `<fieldset class="ac-exam__sec"><legend>${esc(l)}</legend>${list.map(x => { const n = qs.indexOf(x)+1; const sp = x.type==='diagram' && ((FH.bodyMap||{}).muscles||{spots:[]}).spots.find(s=>s.m===x.spot);
     return `<div class="ac-exam__q">${sp?`<figure class="ac-exam__fig"><img src="${esc(FH.bodyMap.muscles.img)}" alt="Muscle diagram with a numbered marker"><i style="left:${sp.x}%;top:${sp.y}%">${n}</i></figure>`:''}<p><b>${n}.</b> ${esc(x.q)}</p>${A.examOrder(x).map(i=>`<label class="ac-exam__o"><input type="radio" name="${esc(x.id)}" value="${i}"> ${esc(x.o[i])}</label>`).join('')}</div>`; }).join('')}</fieldset>`; }).join('')}
     <p class="ac-muted">Answer every question, then submit. Your result is saved to your portal and sent to your educator for review.</p><button class="ac-btn" type="button" data-act="acExSub" data-pid="${p.id}">Submit examination</button></form>`;
  return shell(p, 'certification', `<div class="ac-exam">${intro}${!open?`<div class="ac-note ac-note--draft"><p><b>Admin preview · Draft.</b> ${ok?'Question content is pending professional review. Students cannot open this examination until it is approved in Admin.':'Some method-specific questions are still to be written. Students cannot open this examination yet.'} Preview attempts are saved but never count toward certification.</p></div>`:''}${ok||open?form:''}${hist}</div>`);
});
FH.acts.acExSub = (el) => { const f = el.closest('form'); const pid = el.dataset.pid; const qs = A.examQs(pid); const ans = {}; let miss = 0;
  qs.forEach(q => { const c = f.querySelector(`input[name="${CSS.escape(q.id)}"]:checked`); if (c) ans[q.id] = +c.value; else miss++; });
  if (miss && !confirm(miss+' question'+(miss>1?'s are':' is')+' unanswered and will be marked incorrect. Submit anyway?')) return;
  const p = A.prog(pid); const gr = A.examGrade(pid, ans); const preview = A.examCfg(p).status!=='approved';
  A.editRec(A.sid(), r => { r.exam = r.exam||{}; (r.exam[pid] = r.exam[pid]||[]).push(Object.assign({id:A.uid('ex'), at:A.today(), ans, status:'submitted', preview}, gr)); });
  FH.rerender(); window.scrollTo(0,0); FH.toast('Examination submitted: '+gr.score+'%'); };

/* ---------- remote practical assessment: video submission ---------- */
FH.route('#/learn/:pid/practical-video', (q, path) => { const {p, r, g} = progOr404(q.pid, path); if (!p) return g; FH._title = 'Practical assessment video';
  const pw = A.pathOf(p, r); const vs = A.pracVids(r, p.id).slice().reverse();
  FH.after(() => A.hydrate());
  return shell(p, 'certification', `<div class="ac-exam"><section class="ac-exam__intro"><p class="ac-eyebrow">${pw?esc(A.PATHS[pw].label)+' pathway':'Practical assessment'}</p><h2>Practical assessment video</h2><p class="ac-muted">${pw==='online'?'On the Fully Online pathway your practical teaching examination is assessed remotely. Record the class your educator has set, with live participants and music, and submit it here. Your educator scores it against the same standards as an in-person assessment and leaves feedback.':'Use this page only if your educator has arranged a remote practical assessment. Your educator scores the video against the same standards as an in-person assessment and leaves feedback.'}</p></section>
   <form class="ac-form ac-form--row"><h2 class="ac-h3">Submit a video</h2><label class="ac-wide"><span class="ac-lbl">Video link (unlisted YouTube, Vimeo, Google Drive, Dropbox)</span><input type="url" name="url" placeholder="https://"></label><label class="ac-wide"><span class="ac-lbl">Or upload a file</span><input type="file" name="file" accept="video/*"></label><label class="ac-wide"><span class="ac-lbl">Notes for your educator</span><input type="text" name="note" placeholder="Class length, participants, anything to know"></label><button class="ac-btn" type="button" data-act="acPracSub" data-pid="${p.id}">Submit for assessment</button></form>
   <h2 class="ac-h3">Your submissions</h2>${vs.length?`<table class="ac-tbl"><thead><tr><th>Date</th><th>Video</th><th>Status</th></tr></thead><tbody>${vs.map(v=>`<tr><td>${A.fmtDate(v.at)}</td><td>${v.url?`<a class="ac-link" href="${esc(v.url)}" target="_blank" rel="noopener">Open link</a>`:''}${v.file?`<a data-fid="${esc(v.file.fileId)}" data-name="${esc(v.file.name)}" href="#">${esc(v.file.name)}</a>`:''}${v.note?`<br><small class="ac-muted">${esc(v.note)}</small>`:''}</td><td><span class="ac-st ac-st--${v.status==='reviewed'?'approved':v.status}">${({submitted:'Awaiting review',reviewed:'Reviewed',returned:'Returned, please resubmit'})[v.status]}</span>${v.fb?`<blockquote class="ac-fb"><p>${esc(v.fb)}</p><cite>${esc(v.by||'')} · ${A.fmtDate(v.rAt)}</cite></blockquote>`:''}</td></tr>`).join('')}</tbody></table>`:'<p class="ac-muted">No videos submitted yet.</p>'}
   <p class="ac-muted">Large uploads stay in this browser until secure video storage is connected. A private link is the most reliable way to submit for now.</p></div>`);
});
FH.acts.acPracSub = async (el) => { const f = el.closest('form'); const pid = el.dataset.pid; const url = f.url.value.trim(); const file = f.file.files[0];
  if (!url && !file) { FH.toast('Add a video link or file'); return; } if (url && !/^https?:\/\//i.test(url)) { FH.toast('Links must start with https://'); return; }
  let fm = null; if (file) { try { fm = await A.files.put(file); } catch(e){ FH.toast('Could not save the file in this browser'); return; } }
  A.editRec(A.sid(), r => { r.prac = r.prac||{}; (r.prac[pid] = r.prac[pid]||[]).push({id:A.uid('pv'), at:A.today(), url, file:fm, note:f.note.value.trim(), status:'submitted'}); });
  FH.rerender(); FH.toast('Video submitted for assessment'); };

FH.route('#/learn/:pid/certification', (q, path) => { const {p, r, g} = progOr404(q.pid, path); if (!p) return g; FH._title = p.name+' certification';
  const cs = A.reqStatus(p, r); const issued = (r.cert||{})[p.id];
  return shell(p, 'certification', `<div class="ac-cert">
   <div class="ac-cert__sum">${ring(cs.pct,96)}<div><h2>${cs.items.filter(s=>s.done).length} of ${cs.items.length} requirements complete</h2><p class="ac-muted">Certification is tracked separately from your online lessons. Your certificate becomes available only when every requirement is complete and approved by your educator. The Anatomy &amp; Movement Science Examination, the written examination and the practical teaching examination must all be passed.</p>${(()=>{ const pw = A.pathOf(p, r); return pw ? `<p class="ac-muted"><b>Your pathway: ${esc(A.PATHS[pw].label)}.</b> ${pw==='online'?'Your 9 hours of guided practical instruction are completed online, and your practical assessment is submitted by video.':'Your 9 hours of guided practical instruction are completed in person at the studio.'} Same curriculum, standards and total hours on both pathways.</p>` : ''; })()}${(()=>{ const sd = A.std(p); return sd.status==='final' ? `<p class="ac-muted">Passing standards: knowledge checks ${sd.kc}%, written exam ${sd.written}%, practical exam ${sd.practical}% with every safety criterion met.</p>` : `<p class="ac-muted">Passing standards for this program are being finalized and will be confirmed by your educator.</p>`; })()}</div></div>
   <ol class="ac-req">${cs.items.map(s => { const pct = s.need && typeof s.have==='number' && s.unit ? Math.min(100, Math.round(s.have/(+s.need||1)*100)) : (s.done?100:0);
     return `<li class="${s.done?'is-done':''}"><i>${s.done?icon.check:''}</i><div><h3>${esc(s.label)}</h3>${s.q.note?`<p>${esc(s.q.note)}</p>`:''}<p class="ac-muted">${esc(s.detail||s.how||'')}${s.pending?` · ${s.pending} hours awaiting approval`:''}</p>${s.unit && s.set!==false && s.need?bar(pct):''}${s.fb?`<blockquote class="ac-fb"><p>${esc(s.fb)}</p></blockquote>`:''}</div>
       <span class="ac-req__a">${s.q.kind==='coursework'?`<a class="ac-link" href="#/learn/${p.id}/modules">Lessons</a>`:A.HOURCATS.includes(s.q.kind)?`<a class="ac-link" href="#/learn/${p.id}/hours">Log hours</a>`:s.q.kind==='assignments'?`<a class="ac-link" href="#/learn/${p.id}/assignments">Assignments</a>`:s.q.kind==='anatomy'?`<a class="ac-link" href="#/learn/${p.id}/anatomy-exam">${s.done?'Results':'Examination'}</a>`:s.q.kind==='practical'&&A.pathOf(p,r)==='online'?`<a class="ac-link" href="#/learn/${p.id}/practical-video">Submit video</a>`:''}</span></li>`; }).join('')}</ol>
   <section class="ac-certcard ${issued?'is-on':''}"><p class="ac-eyebrow">Certificate</p>${issued?`<h2>Your certificate is ready</h2><p>Issued ${A.fmtDate(issued.at)} · No. ${esc(issued.no)}</p><a class="ac-btn" href="#/learn/${p.id}/certificate">View and print</a>`:`<h2>${icon.lock} Not yet available</h2><p class="ac-muted">${cs.ready?'Everything is complete. Your educator will give final approval and issue your certificate.':'Complete every requirement above to unlock your certificate.'}</p>`}</section></div>`);
});
FH.route('#/learn/:pid/certificate', (q, path) => { const {p, r, g} = progOr404(q.pid, path); if (!p) return g; const c = (r.cert||{})[p.id];
  if (!c || !A.reqStatus(p, r).complete) return shell(p, 'certification', `<div class="ac-empty">${icon.lock}<h2>Not yet available</h2><p><a class="tlink" href="#/learn/${p.id}/certification">Certification progress</a></p></div>`);
  const st = A.students().find(s => s.id===r.id) || {};
  return shell(p, 'certification', `<div class="ac-certdoc"><p class="ac-certdoc__brand">flowhouse <em>education</em>.</p><p class="ac-eyebrow">Certificate of completion</p><h1>${esc(c.name || st.name || '')}</h1><p>has completed every requirement of</p><h2>${esc(p.full)}</h2><p class="ac-muted">Issued ${A.fmtDate(c.at)} · Certificate no. ${esc(c.no)}</p><p class="ac-certdoc__sig">${esc(c.by||'')}<small>${esc(c.role||'')}</small></p></div><p class="ac-center"><button class="ac-btn" data-act="print">Print or save as PDF</button></p>`);
});
})(window.FH);
