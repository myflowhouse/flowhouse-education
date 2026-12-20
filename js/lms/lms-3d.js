/* flowhouse education: 3D Anatomy & Biomechanics for every FlowFormer and flowbarre exercise (Dec 2026).
   - Exercise pages get a toggle: Exercise Demonstration | Anatomical View.
   - The Anatomical View uses only content that already exists in the manuals (muscle roles, compensations, alignment).
     Joint actions, planes, phases and the biomechanical explanation are written by Flowhouse in Admin and stay hidden
     from students until a qualified reviewer approves them.
   - 3D animations (MP4) and interactive models (GLB/GLTF) are unpublished placeholders until real assets are uploaded,
     professionally reviewed and published. Nothing here generates anatomical assets.
   - Records: localStorage "fhe:lms.a3d" keyed "ff:<id>" / "fb:<id>". Uploads: this browser's IndexedDB (A.files). */
window.FH = window.FH || {};
(function(FH){
'use strict';
const A = FH.A, esc = FH.esc;
const X = FH.A3 = {};
X.PROGS = {ff:'FlowFormer', fb:'flowbarre'};
X.STATUS = ['Not started','Brief sent','Quoted','In production','Delivered for review','Revisions','Approved','Published'];
X.VIEWS = ['Anterior','Posterior','Lateral (left)','Lateral (right)','3/4 front','3/4 back','Superior','Joint close-up','360° orbit'];
X.DEFAULT_VIEWS = ['Lateral (left)','Anterior','3/4 front']; // proposed production default, shown as "proposed" until confirmed
const arr = (v) => v == null ? [] : Array.isArray(v) ? v.filter(Boolean) : String(v).split('\n').map(s=>s.trim()).filter(Boolean);
const clean = (s) => String(s||'').replace(/^[\u00a2\u2022·\s]+/, '').trim();
const isStab = (s) => /stabili[sz]/i.test(s);
X.moves = () => (FH.moves||[]).filter(m => m.prog==='ff' || m.prog==='fb');
X.key = (m) => m.prog+':'+m.id;
X.all = () => A.get('a3d', {});
X.blank = () => ({req:true, hl:null, joints:'', planes:'', phases:'', biomech:'', views:[], cam:'', mp4:null, mp4url:'', glb:null, glburl:'', animator:'', contact:'', status:'Not started', due:'', quote:'', notes:'', review:{status:'pending', by:'', cred:'', at:'', notes:''}, pub:false});
X.rec = (k) => { const r = X.all()[k]; const b = X.blank(); return r ? Object.assign(b, r, {review:Object.assign(b.review, r.review||{})}) : b; };
X.save = (k, f) => { const all = X.all(); const r = X.rec(k); f(r); all[k] = r; A.set('a3d', all); return r; };
/* muscle roles exactly as listed in the manual; entries the manual labels as stabilizing are grouped as stabilizers */
X.manualRoles = (m) => { const e = m.raw||{}; const P = arr(e.primary).map(clean), S = arr(e.secondary).map(clean);
  return {p:P.filter(s=>!isStab(s)), s:S.filter(s=>!isStab(s)), t:P.concat(S).filter(isStab)}; };
X.roles = (m, r) => { r = r || X.rec(X.key(m)); return r.hl ? {p:arr(r.hl.p), s:arr(r.hl.s), t:arr(r.hl.t)} : X.manualRoles(m); };
X.comps = (m) => { const e = m.raw||{}; return m.prog==='ff' ? {err:arr(e.mistakes), comp:arr(e.compensations), align:[]} : {err:[], comp:arr(e.compensations), align:arr(e.alignment)}; };
X.approved = (r) => r.review.status==='approved';
X.live = (r) => r.pub && X.approved(r) && !!(r.mp4 || r.mp4url || r.glb || r.glburl);
X.hasAsset = (r) => !!(r.mp4 || r.mp4url || r.glb || r.glburl);
X.ref = (m) => { const e = m.raw||{}; return m.prog==='ff' ? 'FlowFormer manual, Part Eight' : 'flowbarre manual '+(e.code||'')+(e.page?' (p. '+e.page+')':''); };
X.photo = (m) => m.photo || ((m.raw||{}).photos||[])[0] && m.raw.photos[0].src || '';

/* ---------- exercise page component ---------- */
X.open = (m) => (m.prog==='ff'||m.prog==='fb') ? `<div class="a3" data-k="${esc(X.key(m))}"><div class="a3__tg" role="tablist" aria-label="View"><button type="button" role="tab" aria-selected="true" data-act="a3Tab" data-v="demo">Exercise Demonstration</button><button type="button" role="tab" aria-selected="false" data-act="a3Tab" data-v="anat">Anatomical View</button></div><div class="a3__pane" data-p="demo">` : '';
X.close = (m) => (m.prog==='ff'||m.prog==='fb') ? `</div><div class="a3__pane" data-p="anat" hidden>${X.pane(m)}</div></div>` : '';
FH.acts.a3Tab = (el) => { const w = el.closest('.a3'); w.querySelectorAll('[data-act=a3Tab]').forEach(b => b.setAttribute('aria-selected', b===el ? 'true' : 'false'));
  w.querySelectorAll('.a3__pane').forEach(p => { p.hidden = p.dataset.p !== el.dataset.v; }); if (el.dataset.v==='anat') { A.hydrate(w); X.loadModels(w); } };
const ph = (t, sub) => `<div class="a3__ph"><p class="a3__ph-t">${t}</p><p class="a3__ph-s">${sub}</p></div>`;
const sec = (t, body) => `<section class="a3__sec"><h3 class="a3__h">${t}</h3>${body}</section>`;
const list = (a) => a.length ? `<ul class="a3__ul">${a.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>` : '';
const pend = (what) => `<p class="a3__pend">${what} will appear here after Flowhouse writes it and a qualified reviewer approves it.</p>`;
X.pane = (m) => { const k = X.key(m); const r = X.rec(k); const adm = FH.can && FH.can('admin'); const live = X.live(r); const showText = X.approved(r) || adm; const draftTag = (!X.approved(r) && adm) ? ' <span class="a3__tag">Admin preview · not reviewed</span>' : '';
  const R = X.roles(m, r); const C = X.comps(m);
  const vid = r.mp4url || r.mp4; const glb = r.glburl || r.glb;
  const showMedia = live || adm;
  const media = `<div class="a3__media">
    <figure class="a3__box">${showMedia && vid ? (r.mp4url ? `<video controls playsinline preload="metadata" src="${esc(r.mp4url)}"></video>` : `<video controls playsinline preload="metadata" data-fid="${esc(r.mp4.fileId)}"></video>`) + (!live?'<figcaption class="a3__tag">Unpublished · admin preview</figcaption>':'')
      : ph('3D anatomical animation', 'In production. Published once the animation is produced and professionally reviewed.')}</figure>
    <figure class="a3__box">${showMedia && glb ? `<model-viewer class="a3__mv" ${r.glburl?`src="${esc(r.glburl)}"`:`data-glb="${esc(r.glb.fileId)}"`} camera-controls touch-action="pan-y" interaction-prompt="auto" shadow-intensity="0.6" alt="Interactive anatomical model of ${esc(m.name)}"></model-viewer>` + (!live?'<figcaption class="a3__tag">Unpublished · admin preview</figcaption>':'')
      : ph('Interactive 3D model', 'Rotatable model, when available.')}</figure></div>`;
  const spots = ((FH.bodyMap||{}).muscles||{}).spots || []; const pins = []; const seen = {};
  [['p',R.p],['s',R.s],['t',R.t]].forEach(([c, L]) => L.forEach(n => { const id = FH.muscleFor && FH.muscleFor(n); const sp = id && spots.find(s=>s.m===id); if (sp && !seen[id]) { seen[id] = 1; pins.push({c, sp, n}); } }));
  const map = FH.bodyMap && pins.length ? `<figure class="a3__map"><img src="${esc(FH.bodyMap.muscles.img)}" alt="Reference muscle illustration with the muscles for ${esc(m.name)} marked" loading="lazy">${pins.map(x=>`<i class="a3__pin a3__pin--${x.c}" style="left:${x.sp.x}%;top:${x.sp.y}%" title="${esc(x.n)}"></i>`).join('')}<figcaption>Reference illustration. Markers show the general region of each muscle listed below; the 3D view replaces this once produced. ${esc(FH.anatCredit||'')}</figcaption></figure>` : '';
  const roles = `<div class="a3__roles"><div><p class="a3__lg"><i class="a3__dot a3__dot--p"></i>Primary movers</p>${list(R.p)||'<p class="a3__pend">Not listed in the manual.</p>'}</div><div><p class="a3__lg"><i class="a3__dot a3__dot--s"></i>Secondary movers</p>${list(R.s)||'<p class="a3__pend">Not listed in the manual.</p>'}</div><div><p class="a3__lg"><i class="a3__dot a3__dot--t"></i>Stabilizers</p>${list(R.t)||'<p class="a3__pend">To be confirmed in the anatomical review.</p>'}</div></div>`;
  const txt = (v, what) => showText && String(v||'').trim() ? `<div class="a3__txt">${esc(v).replace(/\n/g,'<br>')}</div>` : pend(what);
  return `<div class="a3__in"><p class="a3__eye">3D Anatomy &amp; Biomechanics${live?'':' · <span class="a3__tag">Coming soon</span>'}</p>${media}
    ${sec('Highlighted muscles', map + roles + `<p class="a3__src">Muscle roles from the ${esc(X.ref(m))}.</p>`)}
    <div class="a3__grid">${sec('Joint actions and planes of motion'+draftTag, txt([r.joints, r.planes].filter(s=>String(s||'').trim()).join('\n\n'), 'Joint actions and planes of motion'))}
    ${sec('Concentric, eccentric and isometric phases'+draftTag, txt(r.phases, 'The contraction phases'))}</div>
    ${sec('Biomechanical explanation'+draftTag, txt(r.biomech, 'The biomechanical explanation'))}
    ${sec('Common compensations and alignment errors', (C.err.length?`<p class="a3__lg">Common mistakes</p>${list(C.err)}`:'') + (C.comp.length?`<p class="a3__lg">Compensations</p>${list(C.comp)}`:'') + (C.align.length?`<p class="a3__lg">Alignment</p>${list(C.align)}`:'') || '<p class="a3__pend">Not given in the manual.</p>')}
  </div>`; };
let mvLoading = null;
X.loadModels = async (root) => { const els = [...root.querySelectorAll('model-viewer')]; if (!els.length) return;
  if (!customElements.get('model-viewer') && !mvLoading) { mvLoading = new Promise(res => { const s = document.createElement('script'); s.type = 'module'; s.src = 'https://ajax.googleapis.com/ajax/libs/model-viewer/3.5.0/model-viewer.min.js'; s.onload = res; s.onerror = res; document.head.appendChild(s); }); }
  if (mvLoading) await mvLoading;
  for (const el of els) if (el.dataset.glb && !el.getAttribute('src')) { const u = await A.files.url(el.dataset.glb); if (u) el.setAttribute('src', u); } };

/* ---------- admin: production dashboard tab ---------- */
const opt = (v, l, cur) => `<option value="${esc(v)}" ${String(v)===String(cur)?'selected':''}>${esc(l)}</option>`;
const fld = (label, html, wide) => `<label class="ad-f ${wide?'ad-f--w':''}"><span>${label}</span>${html}</label>`;
const inp = (name, v, extra) => `<input name="${name}" value="${esc(v==null?'':v)}" ${extra||''}>`;
const ta = (name, v, rows, ph) => `<textarea name="${name}" rows="${rows||3}" ${ph?`placeholder="${esc(ph)}"`:''}>${esc(v==null?'':v)}</textarea>`;
const formData = (el) => Object.fromEntries(new FormData(el.closest('form')).entries());
X.rows = () => X.moves().map(m => { const k = X.key(m); const r = X.rec(k); return {m, k, r}; });
X.tab = (qq) => { const R = X.rows(); const fp = qq.prog||'', fs = qq.st||'', fr = qq.rv||''; const vis = R.filter(x => (!fp||x.m.prog===fp) && (!fs||x.r.status===fs) && (!fr||x.r.review.status===fr));
  const req = R.filter(x=>x.r.req); const cnt = (s) => req.filter(x=>x.r.status===s).length;
  return `<p class="ad-mut">Every FlowFormer and flowbarre exercise gets a 3D Anatomy &amp; Biomechanics section. Animations and models stay unpublished placeholders until the real assets are uploaded, pass the anatomical accuracy review and are published here. Muscle roles come from the manuals; joint actions, planes, phases and the biomechanical explanation are written by Flowhouse and hidden from students until approved.</p>
   <div class="ad-sum"><div><b>${req.length}</b><small>Animations required</small></div>${['Not started','In production','Delivered for review','Published'].map(s=>`<div><b>${cnt(s)}</b><small>${s}</small></div>`).join('')}<div><b>${req.filter(x=>X.approved(x.r)).length}</b><small>Accuracy approved</small></div></div>
   <p class="ad-acts"><button class="ad-btn" data-act="a3Csv">Export shot list (CSV)</button><a class="ad-btn ad-btn--g" href="#/admin/academy/production/3d-shotlist">Printable shot list</a><a class="ad-link" href="#/admin/academy/production/3d-brief">Animator brief settings</a></p>
   <form class="ad-form ad-form--row">${fld('Method', `<select data-change="a3F" data-f="prog"><option value="">All</option>${Object.entries(X.PROGS).map(([k,v])=>opt(k,v,fp)).join('')}</select>`)}${fld('Production status', `<select data-change="a3F" data-f="st"><option value="">All</option>${X.STATUS.map(s=>opt(s,s,fs)).join('')}</select>`)}${fld('Accuracy review', `<select data-change="a3F" data-f="rv"><option value="">All</option>${opt('pending','Pending',fr)}${opt('changes','Changes requested',fr)}${opt('approved','Approved',fr)}</select>`)}</form>
   <table class="ad-tbl"><thead><tr><th>ID</th><th>Exercise</th><th>3D required</th><th>Muscles</th><th>Animator</th><th>Status</th><th>Accuracy review</th><th>Assets</th><th>Live</th></tr></thead><tbody>${vis.map(({m,k,r}) => { const R2 = X.roles(m, r);
     return `<tr><td><small>${esc(m.prog.toUpperCase())}-${esc(m.raw&&m.raw.code||m.id)}</small></td><td><a href="#/admin/academy/production/3d/${m.prog}/${encodeURIComponent(m.id)}">${esc(m.name)}</a><br><small class="ad-mut">${esc(X.PROGS[m.prog])} · ${esc(m.section||m.category||'')}</small></td><td>${r.req?'Yes':'No'}</td><td><small>${R2.p.length} primary · ${R2.s.length} secondary · ${R2.t.length} stabilizers</small></td><td><small>${esc(r.animator||'—')}</small></td><td><small>${esc(r.status)}</small></td><td><small>${({pending:'Pending',changes:'Changes requested',approved:'Approved'})[r.review.status]}</small></td><td><small>${[r.mp4||r.mp4url?'MP4':'', r.glb||r.glburl?'GLB':''].filter(Boolean).join(' · ')||'—'}</small></td><td><small>${X.live(r)?'Published':'Placeholder'}</small></td></tr>`; }).join('')}</tbody></table>`; };
FH.changes.a3F = (el) => { const q = Object.assign({}, FH.query(), {t:'3d', [el.dataset.f]:el.value}); location.hash = '#/admin/academy/production?'+Object.entries(q).filter(([,v])=>v).map(([k,v])=>k+'='+encodeURIComponent(v)).join('&'); };

const G = (path) => FH.gate('admin', path);
const head = (crumbs, title) => `<div class="ad-h"><p class="ad-crumb">${crumbs.map(([h,t]) => h?`<a href="${h}">${esc(t)}</a>`:esc(t)).join(' / ')}</p><div class="ad-h__r"><h1>${esc(title)}</h1></div></div>`;
const page = (path, inner) => FH.shell(path, `<div class="ad">${inner}<p class="ad-store">Saved in this browser only. Uploaded files stay in this browser until secure media storage is connected.</p></div>`);
FH.route('#/admin/academy/production/3d/:prog/:id', (q, path) => { const g = G(path); if (g!==null) return g; A.init && !A._i3 && (A.init(), A._i3 = 1);
  const m = FH.moveById[q.prog+':'+q.id]; if (!m || !X.PROGS[m.prog]) return null; const k = X.key(m); const r = X.rec(k); const R = X.roles(m, r); const MR = X.manualRoles(m); FH._title = m.name+' · 3D';
  FH.after(() => { A.hydrate(); X.loadModels(document); });
  const rv = r.review; const canPub = X.approved(r) && X.hasAsset(r);
  return page(path, head([['#/admin/academy','Academy'],['#/admin/academy/production?t=3d','Production · 3D Anatomy'],[null,m.name]], m.name) + `
   <p class="ad-mut">${esc(X.PROGS[m.prog])} · ID <b>${esc(m.prog.toUpperCase())}-${esc(m.raw&&m.raw.code||m.id)}</b> · ${esc(X.ref(m))} · <a href="#/movement/${m.prog}/${encodeURIComponent(m.id)}">Exercise page</a></p>
   <form class="ad-form ad-box"><h2>Brief</h2><label class="ad-chk"><input type="checkbox" name="req" ${r.req?'checked':''}> 3D animation required</label>
    <div class="ad-grid3">${fld('Primary movers to highlight', ta('hp', R.p.join('\n'), Math.max(5,R.p.length+1)))}${fld('Secondary movers', ta('hs', R.s.join('\n'), Math.max(5,R.s.length+1)))}${fld('Stabilizers', ta('ht', R.t.join('\n'), Math.max(5,R.t.length+1), 'To be confirmed'))}</div>
    <p class="ad-mut">Pre-filled from the manual (stabilizers are the entries the manual labels as stabilizing). ${r.hl?'Edited for this brief. <button class="ad-link" type="button" data-act="a3ResetHl" data-k="'+esc(k)+'">Restore manual list</button>':''}</p>
    ${fld('Joint actions', ta('joints', r.joints, 3, 'e.g. hip: extension; knee: flexion (written by Flowhouse)'), true)}${fld('Planes of motion', ta('planes', r.planes, 2), true)}${fld('Concentric, eccentric and isometric phases', ta('phases', r.phases, 3), true)}${fld('Biomechanical explanation (shown on the exercise page once approved)', ta('biomech', r.biomech, 4), true)}
    <fieldset class="ad-f ad-f--w"><legend>Required anatomical views and camera angles</legend>${X.VIEWS.map(v=>`<label class="ad-chk"><input type="checkbox" name="v:${esc(v)}" ${r.views.includes(v)?'checked':''}> ${esc(v)}</label>`).join('')}</fieldset>
    ${fld('Camera notes', inp('cam', r.cam, 'placeholder="e.g. slow orbit at the top of the movement; close-up on the knee in the lowering phase"'), true)}
    <p class="ad-acts"><button class="ad-btn" type="button" data-act="a3Save" data-k="${esc(k)}">Save brief</button></p></form>
   <form class="ad-form ad-box"><h2>Production</h2><div class="ad-grid3">${fld('Animator', inp('animator', r.animator))}${fld('Animator contact', inp('contact', r.contact))}${fld('Production status', `<select name="status">${X.STATUS.filter(s=>s!=='Published').map(s=>opt(s,s,r.status)).join('')}${r.status==='Published'?opt('Published','Published',r.status):''}</select>`)}${fld('Due', `<input type="date" name="due" value="${esc(r.due)}">`)}${fld('Quote', inp('quote', r.quote, 'placeholder="From the animator"'))}</div>
    ${fld('Production notes', ta('notes', r.notes, 2), true)}
    <div class="ad-grid3">${fld('MP4 animation upload', '<input type="file" name="mp4" accept="video/mp4">')}${fld('or hosted MP4 link', inp('mp4url', r.mp4url, 'placeholder="https://"'))}<div class="ad-f"><span>Current</span><small>${r.mp4?esc(r.mp4.name):r.mp4url?'Hosted link':'None'}</small></div>
    ${fld('GLB/GLTF 3D model upload', '<input type="file" name="glb" accept=".glb,.gltf,model/gltf-binary,model/gltf+json">')}${fld('or hosted GLB link', inp('glburl', r.glburl, 'placeholder="https://"'))}<div class="ad-f"><span>Current</span><small>${r.glb?esc(r.glb.name):r.glburl?'Hosted link':'None'}</small></div></div>
    <p class="ad-acts"><button class="ad-btn" type="button" data-act="a3Prod" data-k="${esc(k)}">Save production</button></p></form>
   <form class="ad-form ad-box"><h2>Anatomical accuracy review</h2><p class="ad-mut">The animation, model, muscle highlights, joint actions, phases and explanation must be checked by a qualified reviewer before anything is published. Editing the anatomical content after approval returns it to pending.</p>
    <div class="ad-grid3">${fld('Reviewer name', inp('by', rv.by))}${fld('Credentials', inp('cred', rv.cred, 'placeholder="e.g. DPT, PhD anatomy"'))}${fld('Review date', `<input type="date" name="at" value="${esc(rv.at)}">`)}</div>${fld('Review notes', ta('rnotes', rv.notes, 2), true)}
    <p class="ad-acts"><span class="ad-mut">Status: <b>${({pending:'Pending',changes:'Changes requested',approved:'Approved'})[rv.status]}</b></span><button class="ad-btn ad-btn--g" type="button" data-act="a3Rv" data-k="${esc(k)}" data-st="changes">Request changes</button><button class="ad-btn" type="button" data-act="a3Rv" data-k="${esc(k)}" data-st="approved">Approve anatomical accuracy</button></p></form>
   <section class="ad-box"><h2>Publishing</h2><p>${X.live(r)?'<b>Published.</b> Students see the animation and model on the exercise page.':'<b>Unpublished placeholder.</b> Students see "Coming soon".'}</p><p class="ad-acts">${X.live(r)?`<button class="ad-link ad-danger" data-act="a3Pub" data-k="${esc(k)}" data-v="0">Unpublish</button>`:`<button class="ad-btn" data-act="a3Pub" data-k="${esc(k)}" data-v="1" ${canPub?'':'disabled title="Needs an uploaded asset and an approved accuracy review"'}>Publish to the exercise page</button>`}</p></section>
   <h2 class="ad-h2">Anatomical View preview</h2><div class="a3 a3--adm">${X.pane(m)}</div>`);
});
const reReview = (r) => { if (r.review.status==='approved') { r.review.status = 'pending'; r.pub = false; if (r.status==='Published') r.status = 'Delivered for review'; } };
FH.acts.a3Save = (el) => { const d = formData(el); const k = el.dataset.k; const m = FH.moveById[k]; const MR = X.manualRoles(m);
  X.save(k, r => { const hl = {p:arr(d.hp).join('\n'), s:arr(d.hs).join('\n'), t:arr(d.ht).join('\n')}; const same = hl.p===MR.p.join('\n') && hl.s===MR.s.join('\n') && hl.t===MR.t.join('\n');
    const before = JSON.stringify([r.hl, r.joints, r.planes, r.phases, r.biomech]);
    r.req = !!d.req; r.hl = same ? null : hl; r.joints = d.joints.trim(); r.planes = d.planes.trim(); r.phases = d.phases.trim(); r.biomech = d.biomech.trim(); r.views = X.VIEWS.filter(v => d['v:'+v]); r.cam = d.cam.trim();
    if (JSON.stringify([r.hl, r.joints, r.planes, r.phases, r.biomech]) !== before) reReview(r); });
  FH.rerender(); FH.toast('Brief saved'); };
FH.acts.a3ResetHl = (el) => { X.save(el.dataset.k, r => { r.hl = null; reReview(r); }); FH.rerender(); };
FH.acts.a3Prod = async (el) => { const f = el.closest('form'); const d = formData(el); const k = el.dataset.k; const up = {};
  for (const n of ['mp4','glb']) { const file = f[n].files[0]; if (file) { if (n==='glb' && !/\.(glb|gltf)$/i.test(file.name)) { FH.toast('Models must be .glb or .gltf'); return; } try { up[n] = await A.files.put(file); } catch(e) { FH.toast('Could not save the file in this browser'); return; } } }
  for (const n of ['mp4url','glburl']) if (d[n].trim() && !/^https:\/\//i.test(d[n].trim())) { FH.toast('Links must start with https://'); return; }
  X.save(k, r => { const assetChanged = up.mp4 || up.glb || d.mp4url.trim()!==r.mp4url || d.glburl.trim()!==r.glburl; Object.assign(r, {animator:d.animator.trim(), contact:d.contact.trim(), status:d.status, due:d.due, quote:d.quote.trim(), notes:d.notes.trim(), mp4url:d.mp4url.trim(), glburl:d.glburl.trim()}); if (up.mp4) r.mp4 = up.mp4; if (up.glb) r.glb = up.glb; if (assetChanged) reReview(r); });
  FH.rerender(); FH.toast('Production saved'); };
FH.acts.a3Rv = (el) => { const d = formData(el); const k = el.dataset.k; if (el.dataset.st==='approved') { if (!d.by.trim() || !d.cred.trim() || !d.at) { FH.toast('Add the reviewer name, credentials and review date'); return; } if (!X.hasAsset(X.rec(k)) && !confirm('No animation or model has been uploaded yet. Approve the written anatomical content only?')) return; }
  X.save(k, r => { r.review = {status:el.dataset.st, by:d.by.trim(), cred:d.cred.trim(), at:d.at, notes:d.rnotes.trim()}; if (el.dataset.st!=='approved') r.pub = false; });
  FH.rerender(); FH.toast(el.dataset.st==='approved'?'Accuracy approved':'Changes requested'); };
FH.acts.a3Pub = (el) => { const k = el.dataset.k; const r = X.rec(k); if (el.dataset.v==='1' && !(X.approved(r) && X.hasAsset(r))) { FH.toast('Needs an uploaded asset and an approved review'); return; }
  X.save(k, x => { x.pub = el.dataset.v==='1'; x.status = x.pub ? 'Published' : (x.status==='Published' ? 'Approved' : x.status); }); FH.rerender(); FH.toast(el.dataset.v==='1'?'Published':'Unpublished'); };

/* ---------- animator brief + shot list export ---------- */
X.BRIEF = {
  project:'Flowhouse Education: 3D Anatomy & Biomechanics animations for the FlowFormer and flowbarre Movement Libraries',
  apparatus:'FlowFormer exercises are performed on the FlowFormer, our custom reformer developed specifically for the way we teach. Flowhouse will supply reference photography and measurements so the apparatus can be modelled accurately. flowbarre exercises use a ballet barre, mat and light props as listed per shot.',
  deliver:'Per shot: one MP4 animation (H.264). Where an interactive model is requested, one GLB (or GLTF) file. Resolution, frame rate, length, loop, background and file-size targets to be agreed in the quote.',
  colour:'Highlight colour key: primary movers, secondary movers and stabilizers in three distinguishable colours, consistent across every shot. Final palette to be agreed with Flowhouse.',
  accuracy:'All anatomy must be accurate and will be reviewed by a qualified professional before publication. Movement must follow the setup and execution in each shot exactly; Flowhouse will review form and methodology. No on-screen text unless agreed.',
  rights:'Flowhouse to own or hold an exclusive licence to all delivered files, including source files. Terms to be agreed in the quote.',
  views:'If a shot has no views listed, quote for the proposed default set: '+X.DEFAULT_VIEWS.join(', ')+' (proposed, to be confirmed by Flowhouse).'
};
X.brief = () => Object.assign({}, X.BRIEF, A.get('a3d.brief', {}));
X.shot = (m, i) => { const r = X.rec(X.key(m)); const R = X.roles(m, r); const e = m.raw||{};
  const eq = m.prog==='ff' ? [e.equipment, e.position && 'Position: '+e.position, e.spring && 'Spring: '+e.spring].filter(Boolean).join(' · ') : [e.props, e.equipment].filter(Boolean).join(' · ');
  const base = 'https://flowhouseeducation.com/';
  const photo = X.photo(m);
  return {n:i+1, id:m.prog.toUpperCase()+'-'+(e.code||m.id), name:m.name, method:X.PROGS[m.prog], section:m.section||m.category||'', req:r.req?'Yes':'No', eq,
    primary:R.p.join('; '), secondary:R.s.join('; '), stab:R.t.join('; ') || 'To be confirmed',
    joints:r.joints || 'To be specified by Flowhouse', planes:r.planes || 'To be specified by Flowhouse', phases:r.phases || 'To be specified by Flowhouse',
    views:r.views.length ? r.views.join(', ') : X.DEFAULT_VIEWS.join(', ')+' (proposed)', cam:r.cam, model:'MP4'+(r.views.includes('360° orbit')?' + GLB':' (GLB optional)'),
    setup:arr(e.setup).join(' | '), exec:arr(e.execution).join(' | '), reps:e.reps||'', ref:X.ref(m), photo: photo ? base+photo : '', status:r.status, animator:r.animator}; };
X.COLS = [['n','Shot'],['id','Exercise ID'],['name','Exercise'],['method','Method'],['section','Section'],['req','3D required'],['eq','Apparatus, props and position'],['primary','Primary movers (highlight)'],['secondary','Secondary movers (highlight)'],['stab','Stabilizers (highlight)'],['joints','Joint actions'],['planes','Planes of motion'],['phases','Contraction phases'],['views','Views and camera angles'],['cam','Camera notes'],['model','Deliverables'],['setup','Setup (manual)'],['exec','Execution (manual)'],['reps','Counts and reps'],['ref','Manual reference'],['photo','Reference photo'],['status','Production status'],['animator','Animator']];
X.shots = (all) => X.moves().filter(m => all || X.rec(X.key(m)).req).map((m,i) => X.shot(m, i));
const csvq = (v) => '"'+String(v==null?'':v).replace(/"/g,'""')+'"';
FH.acts.a3Csv = () => { const B = X.brief(); const S = X.shots();
  const lines = [[csvq('3D Animation Shot List'), csvq(B.project)].join(','), ...['apparatus','deliver','colour','accuracy','rights','views'].map(k=>[csvq(k[0].toUpperCase()+k.slice(1)), csvq(B[k])].join(',')), '', X.COLS.map(c=>csvq(c[1])).join(','), ...S.map(s => X.COLS.map(c=>csvq(s[c[0]])).join(','))];
  const blob = new Blob(['\ufeff'+lines.join('\r\n')], {type:'text/csv;charset=utf-8'}); const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'flowhouse-3d-animation-shot-list.csv'; document.body.appendChild(a); a.click(); a.remove(); FH.toast(S.length+' shots exported'); };
FH.route('#/admin/academy/production/3d-shotlist', (q, path) => { const g = G(path); if (g!==null) return g; FH._title = '3D Animation Shot List'; const B = X.brief(); const S = X.shots();
  return page(path, head([['#/admin/academy','Academy'],['#/admin/academy/production?t=3d','Production · 3D Anatomy'],[null,'Shot list']], '3D Animation Shot List') + `<p class="ad-acts"><button class="ad-btn" onclick="window.print()">Print or save as PDF</button><button class="ad-btn ad-btn--g" data-act="a3Csv">Export CSV</button></p>
   <section class="ad-box a3-brief"><h2>${esc(B.project)}</h2><dl>${[['Apparatus','apparatus'],['Deliverables','deliver'],['Highlight colours','colour'],['Accuracy and review','accuracy'],['Rights','rights'],['Views','views']].map(([l,k])=>`<dt>${l}</dt><dd>${esc(B[k])}</dd>`).join('')}</dl><p class="ad-mut">${S.length} shots: ${S.filter(s=>s.method==='FlowFormer').length} FlowFormer, ${S.filter(s=>s.method==='flowbarre').length} flowbarre.</p></section>
   ${S.map(s=>`<article class="a3-shot"><h3>${s.n}. ${esc(s.name)} <small>${esc(s.id)} · ${esc(s.method)} · ${esc(s.section)}</small></h3><dl>${X.COLS.slice(6).filter(([k])=>!['status','animator'].includes(k) && s[k]).map(([k,l])=>`<dt>${esc(l)}</dt><dd>${k==='photo'?`<a href="${esc(s[k])}">${esc(s[k])}</a>`:esc(s[k])}</dd>`).join('')}</dl></article>`).join('')}`);
});
FH.route('#/admin/academy/production/3d-brief', (q, path) => { const g = G(path); if (g!==null) return g; FH._title = 'Animator brief'; const B = X.brief();
  return page(path, head([['#/admin/academy','Academy'],['#/admin/academy/production?t=3d','Production · 3D Anatomy'],[null,'Animator brief']], 'Animator brief settings') + `<p class="ad-mut">Printed at the top of the shot list. The defaults are a starting point; edit them before sending.</p><form class="ad-form ad-box">${[['project','Project'],['apparatus','Apparatus'],['deliver','Deliverables'],['colour','Highlight colours'],['accuracy','Accuracy and review'],['rights','Rights'],['views','Views']].map(([k,l])=>fld(l, ta(k, B[k], 3), true)).join('')}<p class="ad-acts"><button class="ad-btn" type="button" data-act="a3Brief">Save</button><button class="ad-link" type="button" data-act="a3BriefRe">Restore defaults</button></p></form>`);
});
FH.acts.a3Brief = (el) => { const d = formData(el); A.set('a3d.brief', d); FH.toast('Brief saved'); FH.rerender(); };
FH.acts.a3BriefRe = () => { A.set('a3d.brief', {}); FH.rerender(); };
})(window.FH);
