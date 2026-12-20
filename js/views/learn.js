/* Courses, lessons, Movement Library and exercise pages */
(function(FH){
const {esc, img, route, tag} = FH;
const pad=(n)=>typeof n==='number'?String(n).padStart(2,'0'):n;

/* ---------- video placeholder (shared) ---------- */
FH.video = (key, title, desc, thumb) => {
  const pr = (FH.store.get('prod',{})[key]||{});
  const status = pr.pub || 'Not filmed';
  const watched = FH.prog.done('vid:'+key);
  return `<div class="vid">${thumb?`<img src="${esc(thumb)}" alt="">`:''}<div class="vid__in"><span class="vid__status">Video · ${esc(status)}</span>
    <button class="vid__play" data-act="vidInfo" data-k="${esc(key)}" aria-label="About this video">${FH.icon.play}</button>
    <div><p class="vid__t">${esc(title)}</p><p class="xs" style="opacity:.8">${esc(desc||'')}</p></div></div></div>
  <div class="row row--wrap row--between mt-s xs muted"><span>Transcript and resources appear here when the video is published.</span><button class="chip ${watched?'chip--on':''}" data-act="toggleDone" data-k="vid:${esc(key)}">${watched?'Watched':'Mark watched'}</button></div>`;
};
FH.acts.vidInfo = (el) => FH.modal(`<p class="eyebrow">Video placeholder</p><h3 class="h3 mt-s">Not filmed yet</h3><p class="mt small">This lesson\u2019s video is on the production list. When it is filmed and uploaded, it will play here with a transcript, resources and completion tracking. Hosting (for example Vimeo, Mux or YouTube unlisted) has not been chosen yet.</p>${FH.can('admin')?`<a class="btn btn--sm mt" href="#/admin/production?q=${encodeURIComponent(el.dataset.k)}">Open in production list</a>`:''}`);

/* ---------- course + part ---------- */
route('#/course/:id', (p, path) => {
  const g=FH.gate('courses', path); if(g!==null) return g;
  const C=FH.courses[p.id]; if(!C) return null; FH._title=C.full;
  const pr=FH.prog.pct(C.id);
  const next=C.lessons.find(l=>!FH.prog.done(C.id+':'+l.id));
  return FH.shell(path, FH.ptitle('Course · '+esc(C.manualName), esc(C.name)+'<span class="dot">.</span>', next?`<a class="btn btn--sm" href="#/lesson/${C.id}/${next.id}">${pr.d?'Continue':'Begin'}: ${esc(next.title)}</a>`:'')+
   `<div class="grid g4"><div class="stat"><b>${C.parts.length}</b><span>parts</span></div><div class="stat"><b>${C.lessons.length}</b><span>lessons</span></div><div class="stat"><b>${pr.d}</b><span>complete</span></div><div class="stat"><b>${pr.p}%</b><span>progress</span></div></div>
   <div class="bar mt"><i style="width:${pr.p}%"></i></div>
   <div class="mt-l">${C.allParts.map(pt=>{const d=pt.lessons.filter(l=>FH.prog.done(C.id+':'+l.id)).length; const props=pt.lessons.filter(l=>l.proposed).length;
     return `<a class="chap" href="#/course/${C.id}/part/${pt.n}"><span class="chap__n">${pad(pt.n)}</span><div><div class="chap__t">${esc(pt.title)}</div><p class="chap__d">${esc(pt.intro)}</p>${props?`<p class="mt-s">${tag('proposed',props+' proposed draft'+(props>1?'s':''))}</p>`:''}</div><span class="xs muted tnum">${d}/${pt.lessons.length}</span></a>`;}).join('')}</div>`);
});
route('#/course/:id/part/:n', (p, path) => {
  const g=FH.gate('courses', path); if(g!==null) return g;
  const C=FH.courses[p.id]; if(!C) return null; const pt=C.allParts.find(x=>String(x.n)===p.n); if(!pt) return null;
  FH._title=pt.title;
  return FH.shell('#/course/'+C.id, `<p class="xs"><a class="tlink" href="#/course/${C.id}">${esc(C.name)}</a></p>`+FH.ptitle('Part '+pad(pt.n), esc(pt.title)+'<span class="dot">.</span>')+
   `<p class="lede" style="max-width:56ch">${esc(pt.intro)}</p><div class="mt-l">${pt.lessons.map((l,i)=>`<a class="chap" href="#/lesson/${C.id}/${l.id}"><span class="chap__n" style="font-size:1.6rem">${esc(l.code)}</span><div><div class="chap__t" style="font-size:1.3rem">${esc(l.title)}</div><p class="chap__d">${esc(l.topic?l.topic.lede:(l.lede||''))}</p></div><span>${l.proposed?tag('proposed','Proposed'):FH.prog.done(C.id+':'+l.id)?tag('ok','Complete'):l.topic?`<span class="xs muted">p. ${l.page}</span>`:''}</span></a>`).join('')}</div>`);
});

/* ---------- lesson ---------- */
const RX_PRACT=/flowformer|in practice|at the barre|in barre|in class|in the movement library|you will see|practical|exercise|on the|try this|application/i;
const RX_TEACH=/teach|cue|instructor|coaching|tip|music|props|demonstrat|language|scope|refer/i;
const RX_MIST=/mistake|fault|compensat|watch for|common|avoid|contraindic/i;
route('#/lesson/:course/:id', (p, path) => {
  const g=FH.gate('courses', path); if(g!==null) return g;
  const C=FH.courses[p.course]; const L=FH.lessonById[p.course+':'+p.id]; if(!C||!L) return null;
  const key=C.id+':'+L.id; FH.prog.visit(key); FH._title=L.title;
  const idx=C.lessons.indexOf(L), prev=C.lessons[idx-1], next=C.lessons[idx+1];
  const t=L.topic, d=L.draft;
  const src=t?t.src:'draft';
  let blocks = t ? t.blocks : d ? d.blocks : [];
  const pract=[], teach=[], mist=[], written=[];
  blocks.forEach(b=>{ if(RX_MIST.test(b.h)) mist.push(b); else if(RX_TEACH.test(b.h)) teach.push(b); else if(RX_PRACT.test(b.h)) pract.push(b); else written.push(b); });
  const obj = t ? t.obj : d ? d.obj : [];
  const checks = t ? t.checks : d ? d.checks : [];
  const status = FH.statusOf(key, FH.defaultStatus(L));
  const n=(i)=>`<span class="num">${pad(i)}</span>`;
  const placeholder=(what)=>`<div class="empty">${tag('proposed','Proposed · to develop')}<p class="mt-s">No ${what} section in the manual for this lesson yet. Draft it in Admin › Content review.</p></div>`;
  let sec=0; const S=(title, body)=>`<section class="lsec"><p class="eyebrow">${n(++sec)} ${title}</p>${body}</section>`;
  let main='';
  if (L.library) {
    const ms=FH.moves.filter(m=>m.prog===L.library&&(!L.kind||m.kind===L.kind)); const cats=[...new Set(ms.map(m=>m.category))];
    main = S('The library', `<p class="body">${L.library==='ry'?`This part of the course is the Reformer Yin ${L.kind==='Release'?'myofascial release':'shape'} library: ${ms.length} ${L.kind==='Release'?'releases':'shapes'} on the FlowFormer, each with its springs, props, meridians, hold, steps, cues, variations and cautions from the manual. Each one has its own page in the Movement Library.`:`This part of the course is the ${L.library==='ff'?'FlowFormer':'flowbarre'} repertoire: ${ms.length} exercises${L.library==='fb'?' with the manual\u2019s counts, cues and cautions':''}. Each exercise has its own page in the Movement Library.`}</p>`+
      cats.map(c=>`<h3 class="h4 mt-l">${esc(c)}</h3><div class="exgrid mt">${ms.filter(m=>m.category===c).map(FH.exCard).join('')}</div>`).join(''));
  } else if (L.kind==='values') {
    main = S('Written material', `<div class="values">${FH.site.values.map(v=>`<div><h3>${v.k}</h3><p>${esc(v.d)}</p></div>`).join('')}</div>`+FH.paras(blocks));
  } else {
    main =
     S('Objectives', obj.length?`<ol class="objs">${obj.map(o=>`<li><span>${esc(o)}</span></li>`).join('')}</ol>`:placeholder('objectives'))+
     S('Video', FH.video(key, L.title, (t?t.lede:L.lede)||'', null))+
     S('Written material', written.length?FH.paras(written):placeholder('written'))+
     ((t&&(t.plates.length||(t.pages||[]).length))?S('Imagery & diagrams', `<div class="grid ${t.plates.length>1?'g2':''}">${t.plates.map(pl=>`<figure class="plate"><img src="${esc(pl.img)}" alt="Anatomy plate from the manual, ${esc(t.title)}" loading="lazy"></figure>`).join('')}</div>${(t.credits||[]).map(c=>`<p class="cap">${esc(c)}</p>`).join('')}${(t.pages||[]).map(pg=>`<figure class="plate mt"><img src="${esc(pg)}" alt="Manual page: ${esc(t.title)}" loading="lazy"></figure>`).join('')}${(t.pages||[]).length?'<p class="cap">Manual page shown as an image. It will be rebuilt as a native table.</p>':''}`):S('Imagery & diagrams', `<div class="empty">Diagram or photography to be added. ${L.part&&/anatomy/i.test(L.part.title)?'Use only reviewed, licensed anatomy illustrations.':'Instructional photos must show the movement accurately.'}</div>`))+
     S('Practical application', pract.length?FH.paras(pract):placeholder('practical application'))+
     S('Teaching considerations', teach.length?FH.paras(teach):placeholder('teaching considerations'))+
     S('Common mistakes', mist.length?FH.paras(mist):placeholder('common mistakes'))+
     S('Check your understanding', checks.length?`<ol class="qs">${checks.map(c=>`<li><span>${esc(c)}</span></li>`).join('')}</ol>`:placeholder('check-your-understanding'))+
     S('Reflection', `<p class="small muted">Answer one question above in your own words. Your answer is ${FH.persistent?'kept for this visit only':'kept for this visit only'} and is not sent to a trainer yet.</p><textarea class="textarea mt-s" data-input="note" data-k="refl:${esc(key)}" data-title="Reflection · ${esc(L.title)}" placeholder="Write your reflection">${esc((FH.store.get('notes',{})['refl:'+key]||{}).t||'')}</textarea><p class="xs muted mt-s saved"></p>`);
  }
  const note=(FH.store.get('notes',{})[key]||{}).t||'';
  const done=FH.prog.done(key);
  const aside = `<aside class="lesson__aside no-print"><p class="eyebrow">Part ${pad(L.part.n)} · ${esc(L.part.title)}</p><nav class="ltoc mt-s">${L.part.lessons.map(x=>`<a href="#/lesson/${C.id}/${x.id}" ${x===L?'aria-current="page"':''}><span class="num">${esc(x.code)}</span><span>${esc(x.title)}</span><span class="ck ${FH.prog.done(C.id+':'+x.id)?'ck--on':''}"></span></a>`).join('')}</nav>
    <div class="mt-l"><p class="eyebrow">Notes</p><textarea class="textarea mt-s" data-input="note" data-k="${esc(key)}" data-title="${esc(L.title)}" placeholder="Your notes on this lesson">${esc(note)}</textarea><p class="xs muted mt-s saved">${FH.saveNote}</p></div>
    <div class="mt"><p class="eyebrow">Downloads</p><ul class="list mt-s small"><li>${t?`${esc(C.manualName)}, p. ${t.page}`:'Not in the manual'}<br><span class="xs muted">Manual PDF downloads open when student accounts are connected.</span></li></ul></div>
    ${FH.can('admin')?`<div class="mt"><p class="eyebrow">Admin</p><p class="small mt-s"><span class="statusdot s-${FH.STATUSES.indexOf(status)}"></span>${esc(status)} · <a class="tlink" href="#/admin/review?q=${encodeURIComponent(L.title)}">Review</a></p></div>`:''}
  </aside>`;
  return FH.shell('#/course/'+C.id, `<p class="xs no-print"><a class="tlink" href="#/course/${C.id}">${esc(C.name)}</a> · <a class="tlink" href="#/course/${C.id}/part/${L.part.n}">Part ${pad(L.part.n)}</a></p>
   <div class="lesson mt"><article>
    <header style="padding-bottom:2rem"><p class="eyebrow">Part ${pad(L.part.n)} · ${esc(L.code)}</p><h1 class="h1 mt">${esc(L.title)}<span class="dot">.</span></h1>
     ${(t||L).lede||(t&&t.lede)?`<p class="lede mt">${esc(t?t.lede:L.lede)}</p>`:''}
     <div class="row row--wrap mt">${t?FH.srcTag(t.src,t.code,t.page):L.library==='ry'?FH.srcTag('ry',L.code):tag('proposed','Proposed draft · not yet approved')}${L.part&&/anatomy|safety|modif/i.test(L.part.title)&&t?tag('science','Check against bibliography'):''}<button class="chip ${FH.inSet('bookmarks','lesson:'+key)?'chip--on':''}" data-act="bookmark" data-k="lesson:${esc(key)}">${FH.inSet('bookmarks','lesson:'+key)?'Bookmarked':'Bookmark'}</button></div>
     ${L.proposed?`<div class="note note--draft mt"><b>Proposed draft.</b> This lesson is not in the ${esc(C.manualName)}. It was drafted for the platform and needs Flowhouse approval before it is taught.</div>`:''}
    </header>
    ${main}
    <section class="lsec row row--between row--wrap"><span class="small muted">${done?'You completed this lesson.':'Finished reading?'}</span><button class="btn ${done?'btn--ghost':''}" data-act="toggleDone" data-k="${esc(key)}">${done?'Completed · undo':'Mark complete'}</button></section>
    <nav class="pn" aria-label="Lesson navigation">${prev?`<a href="#/lesson/${C.id}/${prev.id}"><span class="eyebrow">Previous</span><br><span class="serif">${esc(prev.title)}</span></a>`:'<span></span>'}${next?`<a href="#/lesson/${C.id}/${next.id}"><span class="eyebrow">Next</span><br><span class="serif">${esc(next.title)}</span></a>`:'<span></span>'}</nav>
   </article>${aside}</div>`);
});

/* ---------- Movement Library ---------- */
FH.exCard = (m) => `<a class="excard" href="#/ex/${m.prog}/${m.id}">${m.photo?img(m.photo, m.name+' demonstration', '', 'ph--43'):m.prog==='ry'?`<div class="ph ph--43 ph--type"><span>${esc(m.code)}</span><em>${esc(m.kind)}</em></div>`:'<div class="ph ph--43"></div>'}<p class="eyebrow">${esc(m.progName)} · ${esc(m.section)}</p><h3 class="mt-s">${esc(m.name)}</h3><p class="xs muted">${m.prog==='ry'?esc((m.raw.hold?'Hold '+m.raw.hold:'')+(m.raw.springs?' · '+m.raw.springs:'')):esc(m.difficulty)+' · '+esc(m.position)}</p></a>`;
const FILTERS=[['prog','Program',m=>m.progName],['difficulty','Difficulty',m=>m.difficulty],['position','Position',m=>m.position],['equipment','Equipment',m=>m.equipment],['muscle','Muscle',m=>m.muscles.map(id=>FH.muscles[id].name)],['pattern','Pattern',m=>m.pattern],['joint','Joint action',m=>m.joints],['section','Class section',m=>m.section],['props','Props',m=>m.props],['mods','Modifications',m=>m.mods?'Has modifications':'No modifications listed']];
FH.lib = FH.lib || {q:'', f:{}};
function libFiltered(){ const q=FH.lib.q.toLowerCase(); return FH.moves.filter(m=>{
  if(q && !(m.name+' '+m.primary.join(' ')+' '+m.category+' '+m.pattern).toLowerCase().includes(q)) return false;
  for(const [k,,get] of FILTERS){ const v=FH.lib.f[k]; if(!v) continue; const got=get(m); if(Array.isArray(got)?!got.includes(v):got!==v) return false; }
  return true; }); }
function libGrid(){ const r=libFiltered(); return `<p class="small muted">${r.length} of ${FH.moves.length} exercises</p><div class="exgrid mt">${r.map(FH.exCard).join('')||'<div class="empty">No exercises match. Clear a filter.</div>'}</div>`; }
route('#/library', (p, path) => {
  const g=FH.gate('library', path); if(g!==null) return g;
  FH._title='Movement Library'; const q=FH.query(); if(q.muscle){FH.lib.f={muscle:q.muscle}; FH.lib.q='';} if(q.prog){FH.lib.f={prog:q.prog}; FH.lib.q='';}
  const opts=(k,get)=>{const s=new Set(); FH.moves.forEach(m=>{const v=get(m); (Array.isArray(v)?v:[v]).forEach(x=>x&&s.add(x));}); return [...s].sort();};
  return FH.shell('#/library', FH.ptitle(FH.isPaused('ry')?'One library · two repertoires':'One library · three repertoires','The Movement Library<span class="dot">.</span>', `<span class="xs muted">${FH.moves.filter(m=>m.prog==='ff').length} FlowFormer · ${FH.moves.filter(m=>m.prog==='fb').length} flowbarre${FH.isPaused('ry')?'':` · ${FH.moves.filter(m=>m.prog==='ry').length} Reformer Yin`}</span>`)+
   `<div class="search">${FH.icon.search}<input class="input" type="search" placeholder="Search exercises, muscles or patterns" value="${esc(FH.lib.q)}" data-input="libq" aria-label="Search exercises"></div>
   <div class="filters mt">${FILTERS.map(([k,l,get])=>`<div class="field"><label for="f-${k}">${l}</label><select id="f-${k}" class="select" data-change="libf" data-k="${k}"><option value="">All</option>${opts(k,get).map(o=>`<option ${FH.lib.f[k]===o?'selected':''}>${esc(o)}</option>`).join('')}</select></div>`).join('')}</div>
   <div class="row row--between mt"><button class="tlink xs" data-act="libClear">Clear filters</button><span class="xs muted">Positions, joint actions and props for flowbarre are classified from the manual text. Classification proposed, review in Admin.</span></div>
   <div id="libGrid" class="mt">${libGrid()}</div>`);
});
FH.changes.libq = (el) => { FH.lib.q=el.value; FH.$('#libGrid').innerHTML=libGrid(); };
FH.changes.libf = (el) => { FH.lib.f[el.dataset.k]=el.value; FH.$('#libGrid').innerHTML=libGrid(); };
FH.acts.libClear = () => { FH.lib={q:'',f:{}}; FH.rerender(); };

/* ---------- exercise page ---------- */
const arr=(v)=>Array.isArray(v)?v:(v?String(v).split(/(?<=[.;])\s+(?=[A-Z])/).filter(Boolean):[]);
const ul=(v,cls='')=>{const a=arr(v); return a.length?`<ul class="list ${cls}">${a.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:'<p class="small muted">Not given in the manual.</p>';};
const muscleLinks=(list)=>list.map(s=>{const id=FH.muscleFor(s); return id?`<a class="mlink" href="#/muscle/${id}">${esc(s)}</a>`:esc(s);}).join(', ');
route('#/ex/:prog/:id', (p, path) => {
  const g=FH.gate('library', path); if(g!==null) return g;
  const m=FH.moveById[p.prog+':'+p.id]; if(!m) return null; const e=m.raw; FH._title=m.name;
  const key='ex:'+m.prog+':'+m.id; const saved=FH.inSet('savedEx',key);
  const blk=(t,b)=>`<section class="lsec"><p class="eyebrow">${t}</p>${b}</section>`;
  let body='';
  if (m.prog==='ry') {
    const st=(v)=>v&&v.length?ul(v,'list--num'):'<p class="small muted">Not given in the manual.</p>';
    body = `<div class="ry-photos ry-photos--${(e.photos||[]).length}">${(e.photos||[]).map(ph=>`<figure><img src="${esc(ph.src)}" alt="${esc(m.name+(ph.cap?': '+ph.cap:''))}" loading="lazy" decoding="async"><p class="cap">${esc(ph.cap)}</p></figure>`).join('')}</div><p class="xs muted mt-s">Photography: flowhouse, from the Reformer Yin manual.</p>
     <dl class="kv mt-l"><dt>Focus</dt><dd>${esc(e.focus||'—')}</dd><dt>Springs</dt><dd>${esc(e.springs||'—')}</dd><dt>Props</dt><dd>${esc(e.props||'—')}</dd><dt>Meridians</dt><dd>${esc(e.meridians||'—')}</dd><dt>Hold</dt><dd>${esc(e.hold||'—')}</dd><dt>Section</dt><dd>${esc(e.section)}</dd></dl>
     ${blk('Setup',st(e.setup))}${blk('Execution',st(e.execution))}${blk('Teaching cues',ul(e.cues,'list--cue'))}
     ${(e.variations||[]).length?blk('Variations &amp; modifications',ul(e.variations)):''}
     ${blk('Cautions &amp; contraindications',`<div class="note note--draft">${ul(e.cautions)}</div>`)}${(e.notes||[]).length?blk('Good to know',ul(e.notes)):''}`;
  } else if (m.prog==='fb') {
    body = `${FH.A3?FH.A3.open(m):''}<div class="ex-photos">${(e.photos||[]).map(ph=>`<figure>${img(ph.src, m.name+': '+ph.cap,'','ph--34')}<p class="cap">${esc(ph.cap)}</p></figure>`).join('')}</div><p class="xs muted mt-s">Manual photography. Accuracy review pending before publication.</p>${FH.A3?FH.A3.close(m):''}
     <dl class="kv mt-l"><dt>Props &amp; position</dt><dd>${esc(e.props)}</dd><dt>Focus</dt><dd>${esc(e.focus)}</dd><dt>Counts &amp; reps</dt><dd>${esc(e.reps)}</dd><dt>Equipment</dt><dd>${esc(e.equipment)}</dd><dt>Primary</dt><dd>${muscleLinks(e.primary||[])}</dd><dt>Secondary</dt><dd>${muscleLinks(e.secondary||[])}</dd></dl>
     ${e.purpose?blk('Purpose',`<p class="lead">${esc(e.purpose)}</p>`):''}
     ${blk('Setup',ul(e.setup,'list--num'))}${blk('Execution',ul(e.execution,'list--num'))}${blk('Breath',`<p class="body">${esc(e.breath)}</p>`)}${blk('Cues',ul(e.cues,'list--cue'))}
     ${blk('The four pillars',`<div class="pillars">${['ballerina','flow','beat','holistic'].map(k=>`<div><h5>${k[0].toUpperCase()+k.slice(1)}</h5><p>${esc(e[k]||'')}</p></div>`).join('')}</div>`)}
     ${blk('Alignment',`<p class="body">${esc(e.alignment)}</p>`)}${blk('Common compensations',ul(e.compensations))}${blk('Visual &amp; hands-on',`<p class="body">${esc(e.visual)}</p>`)}
     <div class="grid g2">${blk('Regressions',ul(e.regressions))}${blk('Progressions',ul(e.progressions))}</div>
     ${blk('Safety',`<div class="note note--draft">${esc(e.safety)}</div>`)}${blk('Benefits',`<p class="body">${esc(e.benefits)}</p>`)}${blk('Teaching tips',`<p class="body">${esc(e.tips)}</p>`)}`;
  } else {
    body = `${FH.A3?FH.A3.open(m):''}<div class="ex-photos ex-photos--1">${img(m.photo, m.name+' on the FlowFormer','','ph--169')}</div><p class="xs muted mt-s">Original editorial image made for Flowhouse. Accuracy review pending.</p>${FH.A3?FH.A3.close(m):''}
     <dl class="kv mt-l"><dt>Category</dt><dd>${esc(e.category)}</dd><dt>Difficulty</dt><dd>${esc(e.difficulty)}</dd><dt>Position</dt><dd>${esc(e.position)}</dd><dt>Spring</dt><dd>${esc(e.spring)}${/confirm/i.test(e.springNote)?' '+tag('draft','Spring to confirm'):''}<br><span class="xs muted">${esc(e.springNote)}</span></dd><dt>Equipment</dt><dd>${esc(e.equipment)}</dd><dt>Primary</dt><dd>${muscleLinks(e.primary||[])}</dd><dt>Secondary</dt><dd>${muscleLinks(e.secondary||[])}</dd></dl>
     ${blk('Overview',`<p class="lead">${esc(e.lede)}</p>`)}${blk('Setup',ul(e.setup,'list--num'))}${blk('Execution',ul(e.execution,'list--num'))}${blk('Breath',ul(e.breath))}${blk('Cues',ul(e.cues,'list--cue'))}
     ${blk('Visual cues',ul(e.visual))}${blk('Hands-on',ul(e.handson))}<div class="grid g2">${blk('Common mistakes',ul(e.mistakes))}${blk('Compensations',ul(e.compensations))}</div>
     <div class="grid g2">${blk('Regressions',ul(e.regressions))}${blk('Progressions',ul(e.progressions))}</div>
     ${blk('Safety',ul(e.safety))}${blk('Contraindications',`<div class="note note--draft">${ul(e.contra)}</div>`)}${blk('Benefits',ul(e.benefits))}${blk('Teaching tips',ul(e.tips))}`;
  }
  const related=FH.moves.filter(x=>x!==m && x.category===m.category).slice(0,4);
  return FH.shell('#/library', `<p class="xs"><a class="tlink" href="#/library">Movement Library</a> · ${esc(m.progName)} · ${esc(m.category)}</p>
   <div class="ptitle mt"><div><p class="eyebrow">${esc(m.progName)} ${m.prog!=='ff'?esc(e.code):''} · ${esc(m.section)}</p><h1 class="mt-s">${esc(m.name)}<span class="dot">.</span></h1>${m.prog!=='ff'&&e.lede?`<p class="lede mt-s">${esc(e.lede)}</p>`:''}</div>
   <div class="row row--wrap">${FH.srcTag(m.prog, m.prog!=='ff'?e.code:'Part 8', m.prog!=='ff'?e.page:null)}<button class="chip ${saved?'chip--on':''}" data-act="bookmark" data-set="savedEx" data-k="${key}">${saved?'Saved':'Save exercise'}</button>${FH.can('room')?`<button class="chip" data-act="addToPlan" data-k="${m.prog}:${m.id}">Add to class plan</button>`:''}</div></div>
   <div style="max-width:960px">${body}
   ${blk('Muscles in the Anatomy Library', m.muscles.length?`<div class="row row--wrap">${m.muscles.map(id=>`<a class="chip" href="#/muscle/${id}">${esc(FH.muscles[id].name)}</a>`).join('')}</div>`:'<p class="small muted">No linked profiles.</p>')}
   ${blk('Demonstration video', FH.video(key, m.name, m.progName+' demonstration', m.photo))}
   ${related.length?blk('More in '+esc(m.category), `<div class="exgrid">${related.map(FH.exCard).join('')}</div>`):''}</div>`);
});
})(window.FH);
