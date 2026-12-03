(function(){
const FH=window.FH, v=FH.v, esc=FH.esc;

/* ---------- Movement Library ---------- */
const FILTERS = [
  ['format','Class format'],['equipment','Equipment'],['muscle','Muscle group'],['difficulty','Difficulty'],
  ['position','Body position'],['pattern','Movement pattern'],['spring','Spring resistance'],['category','Category']
];
const eqKey = e => { const s=(e.equipment||'').toLowerCase(); const o=[];
  if(s.includes('flowformer')) o.push('FlowFormer'); if(s.includes('strap')) o.push('Straps'); if(s.includes('platform')) o.push('Front platform');
  if(s.includes('box')) o.push('Long box'); if(s.includes('barre')) o.push('Barre'); if(s.includes('ball')) o.push('Ball'); if(s.includes('weight')) o.push('Hand weights'); if(s.includes('mat')) o.push('Mat');
  return o.length?o:[e.equipment]; };
const valsOf = (e,k)=> k==='equipment'? eqKey(e) : [e[k]].filter(Boolean);
const lib = { q:'', f:{}, saved:false };
function options(k){ const set=new Map(); FH.allExercises.forEach(e=>valsOf(e,k).forEach(x=>set.set(x,(set.get(x)||0)+1)));
  const order=['Foundation','Intermediate','Advanced','Light','Light–medium','Medium','Heavy','Varies','None'];
  return [...set.entries()].sort((a,b)=>{ const ia=order.indexOf(a[0]), ib=order.indexOf(b[0]); if(ia>-1||ib>-1) return (ia<0?99:ia)-(ib<0?99:ib); return k==='format'?0:a[0].localeCompare(b[0]); }); }
function match(e){
  if(lib.saved && !FH.s.saved.includes(e.id)) return false;
  for(const k in lib.f){ const sel=lib.f[k]; if(sel && sel.length && !valsOf(e,k).some(x=>sel.includes(x))) return false; }
  if(lib.q){ const hay=[e.name,e.category,e.muscle,e.pattern,e.position,e.format,(e.primary||[]).join(' '),(e.secondary||[]).join(' '),e.lede].join(' ').toLowerCase(); if(!lib.q.toLowerCase().split(/\s+/).every(w=>hay.includes(w))) return false; }
  return true;
}
function results(){ const list=FH.allExercises.filter(match);
  return `<div class="between" style="margin-bottom:1.2rem;flex-wrap:wrap;gap:.8rem"><p class="small muted" aria-live="polite"><b style="color:var(--ink)">${list.length}</b> of ${FH.allExercises.length} exercises</p>${Object.values(lib.f).some(a=>a&&a.length)||lib.q||lib.saved?'<button class="link small" data-act="libclear">Clear all filters</button>':''}</div>
  ${list.length?`<div class="ex-grid">${list.map(FH.exCard).join('')}</div>`:`<div class="seq-empty" style="padding:3rem">No exercises match these filters. <button class="link" data-act="libclear">Clear filters</button></div>`}`; }
v.library = (r)=>{
  const id=r.parts[1]; if(id) return exDetail(id);
  FH._title='Movement Library';
  const q=r.query.get('q'); if(q!==null) lib.q=q;
  const mf=r.query.get('muscle'); if(mf) lib.f={muscle:[mf]};
  return `<section class="page-hero"><div class="wrap page-hero--split"><div><p class="eyebrow">Movement Library</p><h1>Every exercise,<br><span class="serif ox">taught well.</span></h1><p class="lead">${FH.allExercises.length} exercises across FlowFormer, FlowBarre, Reformer Yin, FlowBarre X and Fusion — each with setup, springs, cues, breath, progressions and programming notes.</p></div><div class="ph-img"><img src="img/ex-ed/side-plank.jpg" alt="Side plank on the FlowFormer"></div></div></section>
  <section class="sec sec--tight"><div class="wrap">
    <div class="row" style="gap:1rem;margin-bottom:1.6rem;flex-wrap:wrap"><label class="search" style="flex:1;min-width:240px">${FH.icon.search}<span class="sr">Search exercises</span><input class="in" id="libq" type="search" placeholder="Search by name, muscle or pattern" value="${esc(lib.q)}"></label><button class="chip" data-act="libsaved" aria-pressed="${lib.saved}">${FH.icon.heart.replace('<svg','<svg width="13" height="13" style="fill:currentColor"')} Saved only (${FH.s.saved.length})</button><button class="btn btn--ghost btn--sm mob-filters" data-act="libfilters">Filters</button></div>
    <div class="lib"><aside class="filters" id="filters" aria-label="Filters">${FILTERS.map(([k,l])=>`<div class="fgroup"><h6>${l}</h6><div class="opts">${options(k).map(([o,n])=>`<button class="chip" data-act="libf" data-k="${k}" data-v="${esc(o)}" aria-pressed="${!!(lib.f[k]&&lib.f[k].includes(o))}">${esc(o)} <span style="opacity:.5">${n}</span></button>`).join('')}</div></div>`).join('')}</aside>
    <div id="libres">${results()}</div></div>
    <div style="margin-top:2rem">${FH.draftNote('Exercise instruction in this library is adapted from the Flowhouse instructor manuals and is draft content awaiting Sam’s review before publishing.')}</div>
  </div></section>`;
};
function refresh(){ const el=document.getElementById('libres'); if(el) el.innerHTML=results();
  document.querySelectorAll('[data-act=libf]').forEach(b=>b.setAttribute('aria-pressed', !!(lib.f[b.dataset.k]&&lib.f[b.dataset.k].includes(b.dataset.v)))); }
FH.acts.libf = el=>{ const k=el.dataset.k, val=el.dataset.v; const a=lib.f[k]=lib.f[k]||[]; const i=a.indexOf(val); if(i>-1) a.splice(i,1); else a.push(val); refresh(); };
FH.acts.libclear = ()=>{ lib.f={}; lib.q=''; lib.saved=false; const q=document.getElementById('libq'); if(q) q.value=''; if(location.hash.includes('?')) location.hash='#/library'; else FH.rerender(); };
FH.acts.libsaved = el=>{ lib.saved=!lib.saved; el.setAttribute('aria-pressed',lib.saved); refresh(); };
FH.acts.libfilters = ()=>{ const f=document.getElementById('filters'); f.dataset.open = f.dataset.open==='true'?'false':'true'; };
document.addEventListener('input', e=>{ if(e.target.id==='libq'){ lib.q=e.target.value; refresh(); } });

/* ---------- Exercise detail ---------- */
const list = (a, ol)=> a&&a.length ? `<${ol?'ol':'ul'}>${a.map(x=>`<li>${esc(String(x).replace(/^\.\s*/,''))}</li>`).join('')}</${ol?'ol':'ul'}>` : '<p class="small muted">To be added.</p>';
function blockFor(e){ const c=(e.category+' '+e.pattern+' '+e.muscle).toLowerCase();
  if(/stretch|release|yin|restor/.test(c)) return 'Stretch'; if(/oblique|rotation|lateral/.test(c)) return 'Obliques';
  if(/arm|upper|shoulder|chest|back|push|pull/.test(c)) return 'Upper body'; if(/leg|glute|lunge|squat|lower|thigh|seat|hinge/.test(c)) return 'Lower body — left and right';
  if(/core|plank|flexion/.test(c)) return 'Center core or Core close'; return 'Arrival and mobility'; }
function exDetail(id){
  const e=FH.exById[id]; if(!e) return v.notfound(); FH._title=e.name;
  const saved=FH.s.saved.includes(e.id);
  const related=FH.allExercises.filter(x=>x.id!==e.id && (x.category===e.category || x.pattern===e.pattern)).slice(0,4);
  const anat=[]; FH.anatomy.forEach(cat=>cat.items.forEach(it=>{ if((it[2]||[]).includes(e.id)) anat.push([cat.cat,it[0]]); }));
  const all=FH.allExercises, i=all.indexOf(e), prev=all[i-1], next=all[i+1];
  return `<section class="sec sec--tight"><div class="wrap">
    <a href="#/library" class="small muted">← Movement Library</a>
    <div class="ex-hero" style="margin-top:1.6rem">
      <div class="stack-l">
        <div><p class="eyebrow">${esc(e.format)} · ${esc(e.category)}</p><h1 style="font-size:clamp(2.4rem,1.6rem + 3vw,4.2rem);margin:.4rem 0 1rem">${esc(e.name)}</h1><p class="lead">${esc(e.lede)}</p></div>
        <div class="row"><button class="btn ${saved?'btn--ink':'btn--ghost'}" data-act="exsave" data-id="${e.id}" aria-pressed="${saved}">${saved?'Saved to favorites':'Save to favorites'}</button><button class="btn btn--ox" data-act="addseq" data-id="${e.id}">Add to class sequence</button></div>
        <div class="ex-specs"><div><span class="lbl">Equipment</span><b>${esc(e.equipment)}</b></div><div><span class="lbl">Springs</span><b>${esc(e.spring)}</b></div><div><span class="lbl">Position</span><b>${esc(e.position)}</b></div><div><span class="lbl">Level</span><b>${esc(e.difficulty)}</b></div></div>
        ${FH.video(e.name+' — demonstration', 3, e.photo)}
      </div>
      <div class="stack"><div class="ex-photo"><img src="${e.photo}" alt="${esc(e.name)}"></div><p class="tiny muted">Reference photograph. Final exercise photography to be supplied by Flowhouse.</p></div>
    </div>
    <div style="margin:2.4rem 0 0">${FH.draftNote('Technical instruction, muscles, safety guidance and modifications on this page are draft content awaiting Sam’s review.')}</div>
  </div></section>
  <section class="sec sec--tight"><div class="wrap ex-body">
    <section><h4>Starting position</h4>${list(e.setup,1)}${e.springNote?`<p class="small muted" style="margin-top:.8rem"><b style="color:var(--ink)">Spring setting.</b> ${esc(e.springNote)}</p>`:''}</section>
    <section><h4>Execution</h4>${list(e.execution,1)}</section>
    <section><h4>Anatomical focus</h4><p class="small lbl" style="margin-bottom:.4rem">Primary</p><p>${(e.primary||[]).map(m=>`<a class="chip" style="margin:0 .3rem .4rem 0" href="#/library?q=${encodeURIComponent(m.split(' (')[0])}">${esc(m)}</a>`).join('')}</p><p class="small lbl" style="margin:.8rem 0 .4rem">Secondary</p><p>${(e.secondary||[]).map(m=>`<span class="chip" style="margin:0 .3rem .4rem 0">${esc(m)}</span>`).join('')}</p>
      ${anat.length?`<p class="small lbl" style="margin:.8rem 0 .4rem">Anatomy Library</p><ul>${anat.map(([c,t])=>`<li><a class="link" href="#/anatomy/${FH.slug(t)}">${esc(t)}</a> <span class="muted small">· ${esc(c)}</span></li>`).join('')}</ul>`:''}</section>
    <section><h4>Teaching cues</h4>${list(e.cues)}${e.visual&&e.visual.length?`<p class="small lbl" style="margin:1rem 0 .4rem">Visual cues</p>${list(e.visual)}`:''}</section>
    <section><h4>Breath</h4>${list(e.breath)}</section>
    <section><h4>Progressions</h4>${list(e.progressions)}</section>
    <section><h4>Regressions and modifications</h4>${list(e.regressions)}</section>
    <section><h4>Common compensations</h4>${list(e.compensations)}${e.mistakes&&e.mistakes.length?`<p class="small lbl" style="margin:1rem 0 .4rem">Common mistakes</p>${list(e.mistakes)}`:''}</section>
    <section><h4>Safety considerations</h4>${list(e.safety)}${e.contra&&e.contra.length?`<p class="small lbl" style="margin:1rem 0 .4rem">Use caution or avoid with</p>${list(e.contra.filter(x=>!/^modifications$/i.test(x)))}`:''}</section>
    <section><h4>Programming recommendations</h4><dl class="kv" style="margin-bottom:1rem"><dt>Class block</dt><dd>${blockFor(e)}</dd><dt>Format</dt><dd>${esc(e.format)}</dd><dt>Typical time</dt><dd>${e.difficulty==='Advanced'?'2–3 min':'3–4 min'}</dd><dt>Spring</dt><dd>${esc(e.spring)}</dd></dl>${list(e.tips)}</section>
    ${e.benefits&&e.benefits.length?`<section><h4>Benefits</h4>${list(e.benefits)}</section>`:''}
    ${e.handson&&e.handson.length?`<section><h4>Hands-on assists</h4>${list(e.handson)}<p class="tiny muted" style="margin-top:.6rem">Always ask permission before offering a hands-on assist.</p></section>`:''}
  </div></section>
  <section class="sec sec--soft"><div class="wrap"><div class="sec-head"><h2>Related exercises.</h2><a href="#/library" class="link arrow">Full library</a></div><div class="ex-grid">${related.map(FH.exCard).join('')}</div>
  <div class="pn" style="margin-top:3rem">${prev?`<a href="#/library/${prev.id}"><small>Previous exercise</small><b>${esc(prev.name)}</b></a>`:'<span></span>'}${next?`<a href="#/library/${next.id}"><small>Next exercise</small><b>${esc(next.name)}</b></a>`:'<span></span>'}</div></div></section>`;
}
FH.acts.exsave = el=>{ FH.acts.save(el); FH.rerender(); };
FH.acts.addseq = el=>{ const e=FH.exById[el.dataset.id]; const plans=FH.s.plans;
  FH.modal(`<div class="between"><p class="eyebrow">Add to class sequence</p><button data-act="closemodal" aria-label="Close" style="font-size:1.5rem">×</button></div><h3 style="margin:.4rem 0 1.2rem">${esc(e.name)}</h3>
  <div class="stack"><div class="field"><label for="seqPlan">Class plan</label><select class="in" id="seqPlan">${plans.map(p=>`<option value="${p.id}">${esc(p.name)}</option>`).join('')}<option value="__new">+ New plan</option></select></div>
  <div class="field"><label for="seqBlock">Block</label><select class="in" id="seqBlock"></select></div>
  <div class="g2" style="gap:1rem"><div class="field"><label for="seqMin">Minutes</label><input class="in" id="seqMin" type="number" min="0.5" step="0.5" value="3"></div><div class="field"><label for="seqSpring">Spring</label><input class="in" id="seqSpring" value="${esc(e.spring==='None'?'':e.spring)}"></div></div>
  <button class="btn btn--ink" data-act="addseqgo" data-id="${e.id}">Add to plan</button></div>`);
  const fill=()=>{ const p=plans.find(x=>x.id===document.getElementById('seqPlan').value); const blocks=p?p.blocks.map(b=>b.name):FH.sampleSequences.flowformer.blocks; const guess=blockFor(e).split(' ')[0];
    document.getElementById('seqBlock').innerHTML=blocks.map(b=>`<option${b.startsWith(guess)?' selected':''}>${esc(b)}</option>`).join(''); };
  fill(); document.getElementById('seqPlan').onchange=fill; };
FH.acts.addseqgo = el=>{ const pid=document.getElementById('seqPlan').value; let p=FH.s.plans.find(x=>x.id===pid);
  if(!p){ p=FH.newPlan('flowformer'); }
  const bn=document.getElementById('seqBlock').value; const b=p.blocks.find(x=>x.name===bn)||p.blocks[0];
  b.items.push({ex:el.dataset.id,min:+document.getElementById('seqMin').value||3,spring:document.getElementById('seqSpring').value,reps:'',note:''}); p.updated='Just now'; FH.save(); FH.closeModal();
  FH.toast(`Added to ${p.name}`); FH.go('#/programming/plan/'+p.id); };

/* ---------- Anatomy Library ---------- */
const anaState={q:''};
function anaItems(){ const out=[]; FH.anatomy.forEach((cat,ci)=>cat.items.forEach(it=>out.push({cat:cat.cat, ci, t:it[0], d:it[1], ex:it[2]||[], slug:FH.slug(it[0])}))); return out; }
FH.anaItems = anaItems;
const ANAT_ICONS = ['M32 8v48M16 20h32M20 44h24','M32 6a6 6 0 1 1 0 12a6 6 0 1 1 0-12M32 18v22M22 58l10-18l10 18M18 28h28','M14 32c8-14 28-14 36 0c-8 14-28 14-36 0z','M20 20a12 12 0 1 0 24 24','M10 50c10-30 34-30 44 0','M8 32h48M32 8v48M14 14l36 36','M12 52L32 12l20 40z','M32 12c-10 8-10 32 0 40c10-8 10-32 0-40','M32 10v44M18 22c8 4 20 4 28 0M18 42c8-4 20-4 28 0','M10 20c14 8 30 8 44 0M10 32c14 8 30 8 44 0M10 44c14 8 30 8 44 0','M20 12v40M44 12v40M20 32h24','M16 16l32 32M48 16L16 48'];
function illus(i,label){ return `<div class="illus"><svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"><path d="${ANAT_ICONS[i%ANAT_ICONS.length]}"/></svg><span>${label||'Illustration coming soon'}</span></div>`; }
v.anatomy = (r)=>{
  const slug=r.parts[1]; if(slug) return anaDetail(slug);
  FH._title='Anatomy Library';
  const q=anaState.q.toLowerCase();
  const items=anaItems();
  return `<section class="page-hero"><div class="wrap page-hero--split"><div><p class="eyebrow">Anatomy Library</p><h1>The body,<br><span class="serif ox">plainly explained.</span></h1><p class="lead">A working reference for instructors — the anatomy you need to see movement clearly and cue it well, linked throughout to the Movement Library.</p></div><div class="stack"><label class="search">${FH.icon.search}<span class="sr">Search anatomy</span><input class="in" id="anaq" type="search" placeholder="Search terms, muscles, joints" value="${esc(anaState.q)}"></label><p class="small muted">${FH.anatomy.length} categories · ${items.length} entries</p></div></div></section>
  <section class="sec sec--tight"><div class="wrap">
    ${FH.draftNote('Anatomy guidance in this library is draft content awaiting Sam’s review.')}
    <div class="tabs" style="margin:2rem 0 1rem">${FH.anatomy.map((c,i)=>`<a class="tab" href="#/anatomy#cat-${i}">${c.cat}</a>`).join('')}</div>
    <div id="anares">${anaList(q)}</div>
  </div></section>`;
};
function anaList(q){ const items=anaItems().filter(x=>!q || (x.t+' '+x.d+' '+x.cat).toLowerCase().includes(q));
  if(!items.length) return `<div class="seq-empty" style="padding:3rem">Nothing matches “${esc(q)}”.</div>`;
  return FH.anatomy.map((c,ci)=>{ const its=items.filter(x=>x.ci===ci); if(!its.length) return '';
    return `<div id="cat-${ci}" style="margin-top:3rem;scroll-margin-top:140px"><div class="sec-head" style="margin-bottom:1.2rem"><h3>${String(ci+1).padStart(2,'0')} &nbsp;${c.cat}</h3><span class="small muted">${its.length} entries</span></div><div class="g3">${its.map(x=>`<a href="#/anatomy/${x.slug}" class="tile">${illus(ci, x.cat)}<h4>${esc(x.t)}</h4><p>${esc(x.d)}</p></a>`).join('')}</div></div>`; }).join(''); }
document.addEventListener('input', e=>{ if(e.target.id==='anaq'){ anaState.q=e.target.value; document.getElementById('anares').innerHTML=anaList(anaState.q.toLowerCase()); } });

function anaDetail(slug){
  const items=anaItems(); const x=items.find(i=>i.slug===slug);
  if(!x){ // fuzzy: match by word
    const y=items.find(i=>slug.split('-').some(w=>w.length>3 && i.slug.includes(w))); if(y) return anaDetail(y.slug); return v.notfound(); }
  FH._title=x.t;
  const sib=items.filter(i=>i.ci===x.ci && i.slug!==x.slug);
  const exs=x.ex.map(id=>FH.exById[id]).filter(Boolean);
  const more = exs.length? exs : FH.allExercises.filter(e=>(e.primary||[]).concat(e.secondary||[],[e.pattern,e.muscle]).join(' ').toLowerCase().includes(x.t.toLowerCase().replace(/^the /,'').split(' ')[0])).slice(0,3);
  const lessons = Object.values(FH.lessons).filter(L=>L.type==='lesson' && (L.title+' '+L.desc).toLowerCase().includes(x.t.toLowerCase().replace(/^the /,'').split(' ')[0])).slice(0,4);
  return `<section class="sec sec--tight"><div class="wrap"><a href="#/anatomy" class="small muted">← Anatomy Library</a>
    <div class="ex-hero" style="margin-top:1.6rem"><div class="stack-l"><div><p class="eyebrow">${esc(x.cat)}</p><h1 style="font-size:clamp(2.4rem,1.6rem + 3vw,4.2rem);margin:.4rem 0 1rem">${esc(x.t)}</h1><p class="lead">${esc(x.d)}</p></div>${FH.draftNote()}
      <div class="prose"><h3>For instructors</h3><p>${esc(x.d)} In the studio, this shows up in how clients set up, how they move through the range and where they compensate as they tire. Use the linked exercises to see it in practice.</p>
      <h3>In your cueing</h3><p>Translate the anatomy into simple, physical language. Clients rarely need the name of the structure — they need a clear picture of where to move and what to feel.</p>
      <h3>Look for</h3><ul><li>How the client organizes this area during setup</li><li>Changes in quality as fatigue builds</li><li>Differences from one side to the other</li></ul></div></div>
      <div class="stack">${illus(x.ci,'Anatomical illustration coming soon')}${illus(x.ci+3,'Movement diagram coming soon')}</div></div>
  </div></section>
  ${more.length?`<section class="sec sec--tight"><div class="wrap"><div class="sec-head"><h2>In the Movement Library.</h2></div><div class="ex-grid">${more.map(FH.exCard).join('')}</div></div></section>`:''}
  ${lessons.length?`<section class="sec sec--tight"><div class="wrap"><div class="sec-head"><h2>In the Academy.</h2></div><div class="list">${lessons.map(L=>`<a class="li" style="grid-template-columns:1fr auto" href="#/learn/${L.course}/${L.id}"><span><span class="li__t">${esc(L.title)}</span><span class="li__d" style="display:block">${esc(FH.course(L.course).title)}</span></span><span class="li__m">${L.min} min</span></a>`).join('')}</div></div></section>`:''}
  <section class="sec sec--soft"><div class="wrap"><div class="sec-head"><h2>Also in ${esc(x.cat)}.</h2></div><div class="g3">${sib.map(s=>`<a href="#/anatomy/${s.slug}" class="tile">${illus(s.ci,s.cat)}<h4>${esc(s.t)}</h4><p>${esc(s.d)}</p></a>`).join('')}</div></div></section>`;
}
})();
