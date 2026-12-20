/* flowbarre 100-hour certification — trainee views.
   Records live in this browser only (FH.store). See #/admin/bfa › "What needs a backend" for what must be configured. */
(function(FH){
const {esc, route, tag} = FH; const C = FH.cert; if (!C) return;
const pad = (n) => String(n).padStart(2,'0');
const hrs = (m) => { const h=m/60; return (Math.round(h*10)/10).toString().replace(/\.0$/,''); };
const today = () => new Date().toISOString().slice(0,10);

/* ---------- state ---------- */
FH.cs = {
  all(){ return FH.store.get('cert.trainees', {}); },
  saveAll(T){ FH.store.set('cert.trainees', T); },
  curId(){ return FH.store.get('cert.current', 'me'); },
  blank(id, name){ return {id, name:name||'You (this browser)', email:'', cohort:'standard', start:today(), done:{}, kc:{}, quiz:{}, exam:null, logs:[], subs:{}, credits:{ip:null, mods:{}}, sup:{}, practical:null, signed:null, signoff:null, issued:null, notes:{}}; },
  get(id){ const T=this.all(); id=id||this.curId(); if(!T[id]) { T[id]=this.blank(id, id==='me'?'':undefined); this.saveAll(T); } return T[id]; },
  put(r){ const T=this.all(); T[r.id]=r; this.saveAll(T); },
  edit(id, fn){ const r=this.get(id); fn(r); this.put(r); return r; }
};
FH.cert.alloc = () => { const o=FH.store.get('cert.alloc', {}); return C.cats.map(c => Object.assign({}, c, {h: o[c.id]!=null ? Number(o[c.id]) : c.h})); };
FH.cert.allocTotal = () => FH.cert.alloc().reduce((a,c)=>a+c.h,0);

/* ---------- derived ---------- */
const lessonDone = (r, l) => !!(r.done[l.id] || (r.credits.mods||{})[l.mod.n]);
const modDone = (r, m) => m.lessons.every(l => lessonDone(r, l));
const modPct = (r, m) => Math.round(m.lessons.filter(l=>lessonDone(r,l)).length / m.lessons.length * 100);
FH.cert.hours = (r) => {
  const A = FH.cert.alloc(); const out = {};
  A.forEach(c => out[c.id] = {cat:c, earned:0, lessonMin:0, logMin:0});
  C.lessons.forEach(l => { if (lessonDone(r, l) && out[l.cat]) { out[l.cat].lessonMin += l.min; } });
  (r.logs||[]).filter(x=>x.status==='approved').forEach(x => { const k = x.kind==='mt' ? 'pt' : x.kind; if (out[k]) out[k].logMin += (Number(x.hours)||0)*60; });
  if (r.credits.ip) out.ip.logMin += (Number(r.credits.ip.h)||0)*60;
  let total=0; Object.values(out).forEach(o => { const raw=o.lessonMin+o.logMin; o.raw=raw; o.earned=Math.min(raw, o.cat.h*60); total+=o.earned; });
  return {by:out, total: total/60};
};
const quizPassed = (r, n) => r.quiz[n] && r.quiz[n].best >= C.passMark;
const subStatus = (r, k) => (r.subs[k]||{}).status || 'Not started';
FH.cert.reqStatus = (r) => {
  const H = FH.cert.hours(r); const by=H.by; const full=(id)=> by[id].earned >= by[id].cat.h*60 - 0.01;
  return {
    agree: !!r.signed,
    ip: !!r.credits.ip,
    mods: C.modules.every(m => modDone(r, m)),
    quiz: Object.keys(C.quizzes).every(n => quizPassed(r, n) || (r.credits.mods||{})[n]),
    obs: full('obs'), pp: full('pp'), pt: full('pt'),
    sup: [1,2].every(i => r.sup[i] && r.sup[i].done),
    plan: subStatus(r,'plan')==='Approved', essay: subStatus(r,'essay')==='Approved',
    exam: !!(r.exam && r.exam.reviewed && r.exam.pct >= C.passMark),
    practical: !!(r.practical && r.practical.pass),
    hours: H.total >= FH.cert.allocTotal() - 0.01,
    signoff: !!r.signoff
  };
};
FH.cert.eligible = (r) => { const s=FH.cert.reqStatus(r); return C.gradReqs.filter(g=>g.id!=='signoff').every(g=>s[g.id]); };

/* ---------- shared bits ---------- */
FH.cert.nav = (path) => {
  const r=FH.cs.get(); const items=[['#/cert','Dashboard'],['#/cert/syllabus','Syllabus & hours'],['#/cert/logs','Logs'],['#/cert/submissions','Submissions'],['#/cert/results','Results & feedback'],['#/cert/resources','Resources'],['#/cert/notes','Notes'],['#/cert/certificate','Certificate']];
  return `<nav class="cnav" aria-label="Certification">${items.map(([h,t])=>`<a href="${h}" ${path===h?'aria-current="page"':''}>${t}</a>`).join('')}</nav>`;
};
FH.cert.banner = () => `<div class="note note--proto cban"><b>Status.</b> ${esc(C.claim)} The 100-hour allocation has been confirmed by the BFA.</div>`;
FH.cert.film = () => FH.store.get('cert.film', {});
FH.cert.vidKey = (l) => 'v-'+l.id;
const embed = (url) => {
  if (!url) return '';
  let m = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]{6,})/); if (m) return `<iframe src="https://www.youtube-nocookie.com/embed/${m[1]}" title="Lesson video" allow="fullscreen; picture-in-picture" allowfullscreen></iframe>`;
  m = url.match(/vimeo\.com\/(?:video\/)?(\d+)/); if (m) return `<iframe src="https://player.vimeo.com/video/${m[1]}" title="Lesson video" allow="fullscreen; picture-in-picture" allowfullscreen></iframe>`;
  if (/\.(mp4|webm|mov)(\?|$)/i.test(url)) return `<video src="${esc(url)}" controls playsinline preload="metadata"></video>`;
  return '';
};
FH.cert.video = (l) => {
  const f = FH.cert.film()[FH.cert.vidKey(l)] || {}; const st = f.status || 'Not filmed';
  const e = st==='Uploaded' ? embed(f.url) : '';
  if (e) return `<div class="cvid cvid--on">${e}</div>`;
  const thumb = l.ex && l.ex.photos && l.ex.photos[0] ? l.ex.photos[0].src : '';
  return `<div class="cvid">${thumb?`<img src="${esc(thumb)}" alt="">`:''}<div class="cvid__in"><span class="vid__status">Video · ${esc(st)}</span><div><p class="cvid__t">${esc(l.t)}</p><p class="xs">${esc((l.vid&&l.vid.len)||'')} · This lesson’s video is on the founder filming list. It plays here once it is uploaded.</p></div></div></div>`;
};
const manRefs = (refs) => (refs||[]).map(x => `<span class="tag tag--src">flowbarre manual · ${esc(x)}</span>`).join(' ');
const srcList = (ids) => (ids||[]).map(k => C.refs[k]).filter(Boolean).map(([t,u]) => `<li>${esc(t)}${u?` <a class="tlink" href="${esc(u)}" target="_blank" rel="noopener">Link</a>`:''}</li>`).join('');
const list = (a, cls='') => (a&&a.length) ? `<ul class="clist ${cls}">${a.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>` : '';
const G = (path) => FH.gate('courses', path);
FH.cert.shell = (path, inner) => FH.shell(path, FH.cert.nav(path) + inner);

/* ---------- dashboard ---------- */
route('#/cert', (p, path) => { const g=G(path); if(g!==null) return g; FH._title='flowbarre Teacher Training';
  const r=FH.cs.get(); const H=FH.cert.hours(r); const S=FH.cert.reqStatus(r); const tot=FH.cert.allocTotal();
  const next = C.lessons.find(l => !lessonDone(r,l));
  const done = C.modules.filter(m=>modDone(r,m)).length;
  const pend = (r.logs||[]).filter(x=>x.status==='pending').length;
  const subsOut = subsAll().filter(s => s.req && subStatus(r,s.key)!=='Approved' && !(r.credits.mods||{})[s.l.mod.n] && !(s.key.startsWith('sup') && r.sup[s.key.slice(3)] && r.sup[s.key.slice(3)].done)).length;
  return FH.cert.shell('#/cert', FH.ptitle('Certification · 100 hours', 'flowbarre Teacher Training<span class="dot">.</span>', next?`<a class="btn btn--sm" href="#/cert/l/${next.id}">${Object.keys(r.done).length?'Continue':'Begin'}: ${esc(next.t)}</a>`:'')+
   FH.cert.banner()+
   (r.cohort==='founding'?`<div class="note mt"><b>Founding cohort.</b> Your in-person intensive${Object.keys(r.credits.mods||{}).length?' and '+Object.keys(r.credits.mods).length+' module'+(Object.keys(r.credits.mods).length>1?'s':''):''} ${r.credits.ip||Object.keys(r.credits.mods||{}).length?'have been credited':'will be credited by the education team'}. You will not repeat anything you have already completed.</div>`:'')+
   `<div class="grid g4 mt-l"><div class="stat"><b>${hrs(H.total*60)}</b><span>of ${tot} hours credited</span></div><div class="stat"><b>${done}/12</b><span>modules complete</span></div><div class="stat"><b>${pend}</b><span>logs awaiting approval</span></div><div class="stat"><b>${subsOut}</b><span>required submissions to go</span></div></div>
   <div class="hbar mt" role="img" aria-label="${hrs(H.total*60)} of ${tot} hours">${Object.values(H.by).map(o=>`<i style="width:${o.earned/60/tot*100}%" title="${esc(o.cat.label)}: ${hrs(o.earned)} h"></i>`).join('')}</div>
   <section class="lsec"><p class="eyebrow">Hours by area</p><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Area</th><th>Credited</th><th>Required</th><th style="width:35%">Progress</th></tr></thead><tbody>${Object.values(H.by).map(o=>`<tr><td>${esc(o.cat.label)}</td><td class="tnum">${hrs(o.earned)}</td><td class="tnum">${o.cat.h}</td><td><div class="bar"><i style="width:${o.cat.h?o.earned/(o.cat.h*60)*100:0}%"></i></div></td></tr>`).join('')}</tbody></table></div></section>
   <section class="lsec"><p class="eyebrow">Modules</p>${C.modules.map(m=>{const pc=modPct(r,m); const cr=(r.credits.mods||{})[m.n]; return `<a class="chap" href="#/cert/m/${m.n}"><span class="chap__n">${m.n}</span><div><div class="chap__t">${esc(m.title)}</div><p class="chap__d">${esc(m.intro)}</p><div class="bar mt-s" style="max-width:320px"><i style="width:${pc}%"></i></div></div><span class="xs muted">${cr?tag('ok','Credited'):pc===100?tag('ok','Complete'):pc+'%'}</span></a>`;}).join('')}</section>
   <section class="lsec"><p class="eyebrow">Eligibility checklist</p>${checklist(S)}<p class="small mt">Your certificate is issued only after every requirement is complete and the lead trainer has signed off.</p></section>`);
});
const checklist = (S) => `<ul class="ccheck">${C.gradReqs.map(g=>`<li data-on="${S[g.id]?'1':'0'}"><span class="ccheck__b" aria-hidden="true"></span>${esc(g.t)}<span class="xs muted">${S[g.id]?'Done':'Outstanding'}</span></li>`).join('')}</ul>`;
FH.cert.checklist = checklist;

/* ---------- syllabus ---------- */
route('#/cert/syllabus', (p, path) => { const g=G(path); if(g!==null) return g; FH._title='Syllabus & hours';
  const A=FH.cert.alloc(); const tot=FH.cert.allocTotal();
  return FH.cert.shell(path, FH.ptitle('Certification','Syllabus &amp; hours<span class="dot">.</span>', `<a class="btn btn--sm btn--ghost" href="#/cert/r/syllabus">Printable syllabus</a>`)+FH.cert.banner()+
   `<section class="lsec"><p class="eyebrow">Hour allocation · ${tot} hours${tot!==100?' · '+tag('draft','Does not total 100'):''}</p><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Area</th><th>Hours</th><th>Where the hours come from</th></tr></thead><tbody>${A.map(c=>`<tr><td>${esc(c.label)}</td><td class="tnum">${c.h}</td><td class="small">${esc(c.how)}</td></tr>`).join('')}<tr><td><b>Total</b></td><td class="tnum"><b>${tot}</b></td><td class="small">Each hour is counted once. Lesson time and logged hours never overlap.</td></tr></tbody></table></div><p class="xs muted mt-s">Pending confirmation from the BFA.</p></section>
   ${C.syllabusRev?`<section class="lsec"><p class="eyebrow">Enrollment pathways · Revised syllabus · ${tag('draft','Pending BFA review')}</p><p class="small">${esc(C.syllabusRev.summary)} ${esc(C.syllabusRev.assign)}</p><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Area</th><th>Fully Online</th><th>Hybrid</th></tr></thead><tbody>${C.syllabusRev.rows.map(r=>`<tr><td>${esc(r[0])}</td><td class="small">${esc(r[1])}</td><td class="small">${esc(r[2])}</td></tr>`).join('')}</tbody></table></div><p class="xs muted mt-s">Pending BFA review. Until it is reviewed, the confirmed 100-hour allocation above is unchanged.</p></section>`:''}
   <section class="lsec"><p class="eyebrow">Modules</p><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Module</th><th>Lessons</th><th>Study time</th><th>Area</th></tr></thead><tbody>${C.modules.map(m=>`<tr><td><a class="tlink" href="#/cert/m/${m.n}">${m.n} · ${esc(m.title)}</a></td><td class="tnum">${m.lessons.length}</td><td class="tnum">${hrs(m.lessons.reduce((a,l)=>a+l.min,0))} h</td><td class="small">${[...new Set(m.lessons.map(l=>l.cat))].map(k=>esc((A.find(c=>c.id===k)||{}).label||k)).join(', ')}</td></tr>`).join('')}</tbody></table></div></section>
   <section class="lsec"><p class="eyebrow">Assessment</p><div class="grid g3"><div class="card"><p class="h4">Module quizzes</p><p class="small">Eleven quizzes, 80% to pass, retakes allowed.</p></div><div class="card"><p class="h4">Written exam</p><p class="small">${C.examQs.length} multiple-choice and true/false questions plus ${C.exam.scenarios.length} scenarios. 80% to pass.</p></div><div class="card"><p class="h4">Practical exam</p><p class="small">A complete 45–60 minute class with live participants and music. ${C.rubric.length} categories scored 1–5; 3 or more in every category.</p></div></div></section>`);
});

/* ---------- module ---------- */
route('#/cert/m/:n', (p, path) => { const g=G(path); if(g!==null) return g;
  const m=C.modules.find(x=>x.n===p.n); if(!m) return null; FH._title=m.title; const r=FH.cs.get();
  const row=(l)=>`<a class="chap chap--l" href="#/cert/l/${l.id}"><span class="chap__n">${lessonDone(r,l)?'✓':pad(l.idx+1)}</span><div><div class="chap__t">${esc(l.t)}${l.draft?' '+tag('draft','Draft · founder review'):''}${l.review?' '+tag('proposed','Professional review'):''}</div><p class="chap__d">${l.min} min${l.refs&&l.refs.length?' · manual '+esc(l.refs.slice(0,2).join(', ')):''}</p></div><span class="xs muted">${lessonDone(r,l)?'Complete':''}</span></a>`;
  let body;
  if (m.grouped) { const gs=['intro','warm','upper','thigh','seat','core','mob','cool'];
    body = gs.map(gk=>{ const ls=m.lessons.filter(l=>(l.group||'intro')===gk); if(!ls.length) return ''; return `<section class="lsec"><p class="eyebrow">${esc(gk==='intro'?'Start here':C.groups[gk])}</p>${ls.map(row).join('')}</section>`; }).join('');
  } else body = `<section class="lsec">${m.lessons.map(row).join('')}</section>`;
  const q=C.quizzes[m.n]; const qr=r.quiz[m.n];
  return FH.cert.shell('#/cert', `<p class="xs"><a class="tlink" href="#/cert">Dashboard</a></p>`+FH.ptitle('Module '+m.n, esc(m.title)+'<span class="dot">.</span>', `<span class="xs muted">${m.lessons.length} lessons · ${hrs(m.lessons.reduce((a,l)=>a+l.min,0))} hours</span>`)+
   `<p class="lede" style="max-width:60ch">${esc(m.intro)}</p>${(r.credits.mods||{})[m.n]?`<div class="note mt">${tag('ok','Credited')} This module was credited by the education team: ${esc(r.credits.mods[m.n].note||'completed in the founding intensive')}. You can still review every lesson.</div>`:''}`+body+
   (q?`<section class="lsec"><p class="eyebrow">Module quiz</p><div class="row row--wrap row--between"><p>${q.qs.length} questions · ${C.passMark}% to pass${qr?` · best score ${qr.best}%`:''}</p><a class="btn btn--sm ${quizPassed(r,m.n)?'btn--ghost':''}" href="#/cert/quiz/${m.n}">${qr?'Retake quiz':'Take the quiz'}</a></div></section>`:''));
});

/* ---------- lesson ---------- */
route('#/cert/l/:id', (p, path) => { const g=G(path); if(g!==null) return g;
  const l=C.byId[p.id]; if(!l) return null; const m=l.mod; FH._title=l.t; const r=FH.cs.get();
  const i=C.lessons.indexOf(l), prev=C.lessons[i-1], next=C.lessons[i+1];
  let n=0; const S=(t,b)=>b?`<section class="lsec"><p class="eyebrow"><span class="num">${pad(++n)}</span> ${t}</p>${b}</section>`:'';
  let content='';
  if (l.ex) { const e=l.ex;
    content = S('The exercise', `<p class="lede">${esc(e.lede)}</p><div class="grid g3 mt"><div><p class="lbl">Equipment</p><p class="small mt-s">${esc(e.equipment||e.props||'')}</p></div><div><p class="lbl">Focus</p><p class="small mt-s">${esc(e.focus||'')}</p></div><div><p class="lbl">Reps and ranges</p><p class="small mt-s">${esc(e.reps||'')}</p></div></div>${(e.photos||[]).length?`<div class="cph mt">${e.photos.slice(0,3).map(ph=>`<figure><img src="${esc(ph.src)}" alt="${esc(e.name)}" loading="lazy"><figcaption class="xs">${esc(ph.cap||'')}</figcaption></figure>`).join('')}</div>`:(e.draft?`<div class="empty mt">${tag('draft','Photos needed')}<p class="mt-s small">No manual photos yet. Add to the filming and photo list.</p></div>`:'')}`)+
      S('Setup', list(e.setup,'clist--n'))+
      S('Execution', list(e.execution,'clist--n')+(e.breath&&e.breath.length?`<p class="lbl mt">Breath</p>${list(e.breath)}`:''))+
      S('Muscles worked', `<div class="grid g2"><div><p class="lbl">Primary</p>${list(e.primary)}</div><div><p class="lbl">Secondary</p>${list(e.secondary)}</div></div>`)+
      S('Alignment', list(e.alignment))+
      S('Common mistakes', list(e.compensations))+
      S('Cueing with P.E.A.C.E. R&amp;R', `<div class="peace">${l.peace.map(([k,v])=>`<div><span class="lbl">${esc(k)}</span><p>“${esc(v)}”</p></div>`).join('')}</div>${e.cues&&e.cues.length?`<p class="lbl mt">More cues from the manual</p>${list(e.cues)}`:''}${e.visual&&e.visual.length?`<p class="lbl mt">Visual and tactile</p>${list(e.visual)}`:''}`)+
      S('Modifications', list(e.regressions))+
      S('Progressions', list(e.progressions))+
      S('Safety', list(e.safety))+
      S('The four pillars', `<div class="grid g2">${[['Ballerina',e.ballerina],['Flow',e.flow],['Beat',e.beat],['Holistic',e.holistic]].filter(x=>x[1]).map(([k,v])=>`<div><p class="lbl">${k}</p><p class="small mt-s">${esc(v)}</p></div>`).join('')}</div>`)+
      (l.others&&l.others.length?S('Related flowbarre versions', l.others.map(o=>`<div class="mblock"><h4>${esc(o.name)}</h4><div><p>${esc(o.lede)}</p><p class="mt-s">${tag('src','Manual '+o.code+' · p. '+o.page)} <a class="tlink xs" href="#/ex/fb/${esc(o.id)}">Library page</a></p></div></div>`).join('')):'')+
      (l.bank&&l.bank.note?`<div class="note mt">${esc(l.bank.note)}</div>`:'')+(l.bank&&l.bank.gap?`<div class="note note--draft mt"><b>Gap.</b> ${esc(l.bank.gap)}</div>`:'');
  } else if (l.stretchSet) {
    content = S('Lesson', l.b.slice(0,1).map(blk=>`<div class="mblock"><h4>${esc(blk[0])}</h4><div>${blk.slice(1).map(t=>`<p>${esc(t)}</p>`).join('')}</div></div>`).join(''))+
      S('The stretches', l.stretchSet.map(x=>`<div class="mblock"><h4>${esc(x.name)}</h4><div><p>${esc(x.lede)}</p>${list(x.setup&&x.setup.slice(0,3))}${x.safety&&x.safety[0]?`<p class="small mt-s"><b>Safety.</b> ${esc(x.safety[0])}</p>`:''}<p class="mt-s">${tag('src','Manual '+x.code+' · p. '+x.page)}</p></div></div>`).join(''));
  } else {
    content = S('Lesson', (l.b||[]).map(blk=>`<div class="mblock"><h4>${esc(blk[0])}</h4><div>${blk.slice(1).map(t=>`<p>${esc(t)}</p>`).join('')}</div></div>`).join(''));
  }
  const kc = (l.kc||[]).filter(q=>q[1]&&q[1].length);
  const kcState = r.kc[l.id]||{};
  const kcOk = kc.every((q,qi)=>kcState[qi]===q[2]);
  const canDone = kc.length===0 || kcOk;
  const dls = (l.dl||[]).map(id=>FH.cert.res.find(x=>x.id===id)).filter(Boolean);
  const asg = l.asg; const sk = asg ? (asg.sub||l.id) : null; const sv = sk ? (r.subs[sk]||{}) : {};
  return FH.cert.shell('#/cert', `<p class="xs"><a class="tlink" href="#/cert">Dashboard</a> · <a class="tlink" href="#/cert/m/${m.n}">Module ${m.n} · ${esc(m.title)}</a></p>`+
   FH.ptitle('Lesson '+m.n+'.'+pad(l.idx+1)+' · '+l.min+' min', esc(l.t)+'<span class="dot">.</span>', `<button class="btn btn--sm ${lessonDone(r,l)?'btn--ghost':''}" data-act="certDone" data-id="${l.id}" ${canDone||lessonDone(r,l)?'':'disabled title="Pass the knowledge check first"'}>${lessonDone(r,l)?'Completed':'Mark complete'}</button>`)+
   (l.review?`<div class="note note--draft"><b>Professional review.</b> This lesson covers anatomy, exercise science or safety and should be reviewed by a qualified professional (for example a licensed physical therapist or exercise physiologist${/pregnan/i.test(l.t)?', and an obstetric or pelvic-health clinician':''}) before the program is submitted.</div>`:'')+
   (l.draft?`<div class="note note--draft mt-s"><b>Draft.</b> This exercise is in the BFA exercise bank but not yet in the flowbarre manual. Please review the content before it is published to trainees.</div>`:'')+
   `<div class="grid g2 mt-l cl-top"><div>${FH.cert.video(l)}</div><div><p class="lbl">Learning objectives</p>${list(l.obj)}<p class="lbl mt">Manual pages</p><p class="mt-s">${manRefs(l.refs)}</p></div></div>`+
   content+
   S('Key takeaways', list(l.take))+
   (kc.length?S('Knowledge check', kc.map((q,qi)=>`<div class="kcq"><p><b>${qi+1}.</b> ${esc(q[0])}</p>${q[1].map((o,oi)=>`<button class="quiz-opt" data-act="certKc" data-id="${l.id}" data-q="${qi}" data-o="${oi}" ${kcState[qi]===oi?`data-r="${oi===q[2]?'ok':'no'}"`:''}>${esc(o)}</button>`).join('')}${kcState[qi]!=null&&kcState[qi]!==q[2]?`<p class="xs mt-s muted">Not quite. Try again.</p>`:''}${kcState[qi]===q[2]&&q[3]?`<p class="xs mt-s">${esc(q[3])}</p>`:''}</div>`).join('')+(kcOk?`<p class="small mt">${tag('ok','Passed')} You can mark this lesson complete.</p>`:'')):'')+
   (dls.length?S('Downloads', `<div class="row row--wrap">${dls.map(d=>`<a class="btn btn--sm btn--ghost" href="#/cert/r/${d.id}">${esc(d.t)}</a>`).join('')}</div>`):'')+
   (asg?S('Assignment', `<p class="h4">${esc(asg.t)}</p><p class="small mt-s">${esc(asg.d)}</p>${asgForm(l, asg, sk, sv, r)}`):'')+
   (l.quiz?S('Module quiz', `<a class="btn btn--sm" href="#/cert/quiz/${l.quiz}">Take the Module ${l.quiz} quiz</a>`):'')+
   (l.exam?S('Written exam', `<a class="btn btn--sm" href="#/cert/exam">Open the written exam</a>`):'')+
   (l.portal?S('Submissions', `<a class="btn btn--sm" href="#/cert/submissions">Open the submission portal</a>`):'')+
   (l.grad?S('Graduation', checklist(FH.cert.reqStatus(r))+`<p class="mt"><a class="btn btn--sm btn--ghost" href="#/cert/certificate">Certificate</a></p>`):'')+
   (l.src&&l.src.length?S('Sources', `<ul class="clist small">${srcList(l.src)}</ul>`):'')+
   S('Your notes', `<textarea class="input" rows="4" data-change="certNote" data-id="${l.id}" placeholder="Questions, cues that worked, things to try">${esc((r.notes||{})[l.id]||'')}</textarea><p class="xs muted mt-s">${esc(FH.saveNote)}.</p>`)+
   `<div class="row row--between mt-l cert-pn">${prev?`<a class="tlink" href="#/cert/l/${prev.id}">← ${esc(prev.t)}</a>`:'<span></span>'}${next?`<a class="tlink" href="#/cert/l/${next.id}">${esc(next.t)} →</a>`:''}</div>`);
});
const asgForm = (l, asg, sk, sv, r) => {
  if (asg.kind==='log') return `<p class="mt"><a class="btn btn--sm" href="#/cert/logs?kind=${asg.log||'pt'}">Open your logs</a></p>`;
  if (asg.kind==='sign') return r.signed ? `<p class="mt">${tag('ok','Signed')} ${esc(r.signed.name)} · ${esc(r.signed.at)}</p>` : `<form class="row row--wrap mt" data-form="certSign" style="align-items:end"><div class="field"><label>Full name</label><input class="input" name="name" required></div><button class="btn btn--sm">Sign agreement</button></form><p class="xs muted mt-s"><a class="tlink" href="#/cert/r/agreement">Read the agreement</a></p>`;
  if (asg.kind==='supervised') { const s=r.sup[asg.n]||{}; return `<p class="mt small">Status: <b>${s.done?'Complete':s.date?'Booked '+esc(s.date):'Not booked'}</b>${s.mentor?' · Mentor: '+esc(s.mentor):''}</p>${s.fb?`<div class="note mt-s"><b>Mentor feedback.</b> ${esc(s.fb)}</div>`:''}<form class="mt" data-form="certSub" data-k="sup${asg.n}"><div class="field"><label>Class plan link and your response to feedback</label><textarea class="input" name="text" rows="4">${esc((r.subs['sup'+asg.n]||{}).text||'')}</textarea></div><button class="btn btn--sm mt-s">Save submission</button> <span class="xs muted">${esc(subStatus(r,'sup'+asg.n))}</span></form>`; }
  return `<form class="mt" data-form="certSub" data-k="${sk}"><div class="field"><label>${asg.kind==='upload'?'Paste your work, or a link to a shared file':'Your response'}</label><textarea class="input" name="text" rows="6">${esc(sv.text||'')}</textarea></div><div class="row row--wrap mt-s"><button class="btn btn--sm">${sv.at?'Update submission':'Submit'}</button><span class="xs muted">${esc(subStatus(r,sk))}${sv.fb?' · Feedback: '+esc(sv.fb):''}</span></div><p class="xs muted mt-s">File uploads need storage to be connected (see What needs a backend). For now, paste text or a share link.</p></form>`;
};
document.addEventListener('submit', (e) => {
  const f=e.target; const k=f.dataset&&f.dataset.form; if(!k) return;
  if (k==='certSub') { e.preventDefault(); const d=Object.fromEntries(new FormData(f)); FH.cs.edit(null, r=>{ r.subs[f.dataset.k]=Object.assign(r.subs[f.dataset.k]||{}, {text:d.text, at:today(), status:'Submitted'}); }); FH.toast('Submitted for review'); FH.rerender(); }
  if (k==='certSign') { e.preventDefault(); const d=Object.fromEntries(new FormData(f)); FH.cs.edit(null, r=>{ r.signed={name:d.name, at:today()}; r.done['m01-agreement']=Date.now(); if(!r.name||r.name==='You (this browser)') r.name=d.name; }); FH.toast('Agreement signed'); FH.rerender(); }
  if (k==='certLog') { e.preventDefault(); const d=Object.fromEntries(new FormData(f)); FH.cs.edit(null, r=>{ r.logs.unshift(Object.assign(d,{id:'L'+Date.now(), status:'pending'})); }); FH.toast('Log added · awaiting approval'); FH.rerender(); }
});
FH.acts.certDone = (el) => { const id=el.dataset.id; FH.cs.edit(null, r=>{ if(r.done[id]) delete r.done[id]; else r.done[id]=Date.now(); }); FH.rerender(); };
FH.acts.certKc = (el) => { const {id,q,o}=el.dataset; FH.cs.edit(null, r=>{ r.kc[id]=r.kc[id]||{}; r.kc[id][q]=Number(o); }); FH.rerender(); };
FH.changes.certNote = (el) => { FH.cs.edit(null, r=>{ r.notes=r.notes||{}; r.notes[el.dataset.id]=el.value; }); FH.toast('Note saved'); };

/* ---------- quiz ---------- */
route('#/cert/quiz/:n', (p, path) => { const g=G(path); if(g!==null) return g;
  const Q=C.quizzes[p.n]; if(!Q) return null; FH._title=Q.title; const r=FH.cs.get();
  const draft = FH.store.get('cert.qdraft.'+p.n, {}); const res = r.quiz[p.n];
  return FH.cert.shell('#/cert', `<p class="xs"><a class="tlink" href="#/cert/m/${p.n}">Module ${p.n}</a></p>`+FH.ptitle('Quiz · '+C.passMark+'% to pass', esc(Q.title)+'<span class="dot">.</span>', res?`<span class="xs muted">Best ${res.best}% · last ${res.last}%</span>`:'')+
   `<form data-form="certQuiz" data-n="${p.n}">${Q.qs.map((q,qi)=>`<fieldset class="kcq"><legend><b>${qi+1}.</b> ${esc(q[0])}</legend>${q[1].map((o,oi)=>`<label class="qrad"><input type="radio" name="q${qi}" value="${oi}" ${draft[qi]==oi?'checked':''}> ${esc(o)}</label>`).join('')}</fieldset>`).join('')}<button class="btn mt">Submit quiz</button></form>`);
});
document.addEventListener('submit', (e) => { const f=e.target; if(f.dataset.form!=='certQuiz') return; e.preventDefault();
  const n=f.dataset.n; const Q=C.quizzes[n]; const d=Object.fromEntries(new FormData(f)); let ok=0; const wrong=[];
  Q.qs.forEach((q,qi)=>{ if(Number(d['q'+qi])===q[2]) ok++; else wrong.push(qi+1); });
  const pct=Math.round(ok/Q.qs.length*100);
  FH.cs.edit(null, r=>{ const prev=r.quiz[n]||{best:0,tries:0}; r.quiz[n]={best:Math.max(prev.best,pct), last:pct, tries:prev.tries+1, at:today()}; });
  FH.modal(`<p class="eyebrow">Module ${n} quiz</p><h3 class="h3 mt-s">${pct}% · ${pct>=C.passMark?'Passed':'Not yet'}</h3><p class="mt small">${ok} of ${Q.qs.length} correct.${wrong.length?' Review questions '+wrong.join(', ')+'.':''}</p>`);
  FH.rerender();
});

/* ---------- final written exam ---------- */
route('#/cert/exam', (p, path) => { const g=G(path); if(g!==null) return g; FH._title='Written exam';
  const r=FH.cs.get(); const E=C.exam; const ex=r.exam;
  if (ex && ex.at) return FH.cert.shell('#/cert', FH.ptitle('Final assessment','Written exam<span class="dot">.</span>')+`<div class="grid g3"><div class="stat"><b>${ex.pct}%</b><span>multiple choice and true/false</span></div><div class="stat"><b>${ex.reviewed?(ex.pct>=E.pass?'Passed':'Not passed'):'Pending'}</b><span>${ex.reviewed?'reviewed by the education team':'awaiting review of scenarios'}</span></div><div class="stat"><b>${esc(ex.at)}</b><span>submitted</span></div></div>${ex.reviewed&&ex.fb?`<div class="note mt"><b>Feedback.</b> ${esc(ex.fb)}</div>`:''}${ex.reviewed&&ex.pct<E.pass?`<p class="mt"><button class="btn btn--sm" data-act="certExamRetake">Start a retake</button></p>`:''}`);
  let qi=0;
  return FH.cert.shell('#/cert', FH.ptitle('Final assessment · '+E.minutes+' minutes · '+E.pass+'% to pass','Written exam<span class="dot">.</span>')+
   `<div class="note">Answer every question, then the five scenarios. Multiple-choice and true/false questions are scored when you submit; scenarios are read by the education team. Do not use your manual during the exam.</div>
   <form data-form="certExam">${E.sections.map(s=>`<section class="lsec"><p class="eyebrow">${esc(s.t)}</p>${s.qs.map(q=>{const i=qi++; return `<fieldset class="kcq"><legend><b>${i+1}.</b> ${esc(q[0])}</legend>${q[1].map((o,oi)=>`<label class="qrad"><input type="radio" name="q${i}" value="${oi}" required> ${esc(o)}</label>`).join('')}</fieldset>`;}).join('')}</section>`).join('')}
   <section class="lsec"><p class="eyebrow">Scenarios</p>${E.scenarios.map((s,si)=>`<div class="field mt"><label>${esc(s[0])}</label><p class="small">${esc(s[1])}</p><textarea class="input" name="s${si}" rows="5" required></textarea></div>`).join('')}</section>
   <button class="btn mt">Submit exam</button></form>`);
});
document.addEventListener('submit', (e) => { const f=e.target; if(f.dataset.form!=='certExam') return; e.preventDefault();
  const d=Object.fromEntries(new FormData(f)); let ok=0; C.examQs.forEach((q,i)=>{ if(Number(d['q'+i])===q.a) ok++; });
  const pct=Math.round(ok/C.examQs.length*100);
  FH.cs.edit(null, r=>{ r.exam={answers:d, correct:ok, pct, at:today(), reviewed:false, tries:((r.exam&&r.exam.tries)||0)+1}; r.done['m12-written']=Date.now(); });
  FH.toast('Exam submitted'); FH.rerender();
});
FH.acts.certExamRetake = () => { FH.cs.edit(null, r=>{ r.exam=null; delete r.done['m12-written']; }); FH.rerender(); };

/* ---------- logs ---------- */
route('#/cert/logs', (p, path) => { const g=G(path); if(g!==null) return g; FH._title='Logs';
  const r=FH.cs.get(); const q=FH.query(); const K=C.logKinds; const A=FH.cert.alloc();
  const sum=(k,st)=>r.logs.filter(x=>(x.kind===k||(k==='pt'&&x.kind==='mt'))&&(!st||x.status===st)).reduce((a,x)=>a+(Number(x.hours)||0),0);
  return FH.cert.shell(path, FH.ptitle('My work','Observation, practice &amp; teaching logs<span class="dot">.</span>', `<a class="btn btn--sm btn--ghost" href="#/cert/r/obs-worksheet">Observation worksheet</a><a class="btn btn--sm btn--ghost" href="#/cert/r/practice-log">Practice log</a>`)+
   `<div class="grid g3">${['obs','pp','pt'].map(k=>`<div class="stat"><b>${sum(k,'approved')}</b><span>${esc(k==='pt'?'Practice teaching & mentorship':K[k])} hours approved · ${sum(k,'pending')} pending · ${A.find(c=>c.id===k).h} required in total incl. lessons</span></div>`).join('')}</div>
   <form class="grid g4 mt-l" data-form="certLog" style="align-items:end"><div class="field"><label>Type</label><select class="select" name="kind">${Object.entries(K).map(([k,v])=>`<option value="${k}" ${q.kind===k?'selected':''}>${v}</option>`).join('')}</select></div><div class="field"><label>Date</label><input class="input" type="date" name="date" required value="${today()}"></div><div class="field"><label>Hours</label><input class="input" type="number" name="hours" min="0.25" max="8" step="0.25" required value="1"></div><div class="field"><label>Teacher, mentor or class</label><input class="input" name="who" required></div>
   <div class="field" style="grid-column:1/-1"><label>Focus and reflection</label><textarea class="input" name="notes" rows="3" required placeholder="What you watched for, what you noticed, what you will take into your teaching"></textarea></div><button class="btn btn--sm">Add log</button></form>
   <div class="tbl-wrap mt-l"><table class="tbl"><thead><tr><th>Date</th><th>Type</th><th>Hours</th><th>With</th><th>Reflection</th><th>Status</th></tr></thead><tbody>${r.logs.length?r.logs.map(x=>`<tr><td>${esc(x.date)}</td><td>${esc(K[x.kind]||x.kind)}</td><td class="tnum">${esc(x.hours)}</td><td>${esc(x.who)}</td><td class="small">${esc(x.notes)}${x.fb?`<br><span class="xs muted">Trainer: ${esc(x.fb)}</span>`:''}</td><td>${x.status==='approved'?tag('ok','Approved'):x.status==='rejected'?tag('draft','Changes requested'):tag('proto','Pending')}</td></tr>`).join(''):`<tr><td colspan="6" class="muted small">No logs yet.</td></tr>`}</tbody></table></div><p class="xs muted mt-s">Hours count only after a Flowhouse trainer approves them. Hours above an area’s allocation are recorded but not counted twice.</p>`);
});

/* ---------- submissions ---------- */
function subsAll(){ const out=[]; C.lessons.forEach(l=>{ if(l.asg && l.asg.kind!=='log' && l.asg.kind!=='sign') out.push({key: l.asg.kind==='supervised'?'sup'+l.asg.n:(l.asg.sub||l.id), t:l.asg.t, l, req: !!l.asg.sub || l.asg.kind==='supervised'}); }); return out; }
FH.cert.subsAll = subsAll;
route('#/cert/submissions', (p, path) => { const g=G(path); if(g!==null) return g; FH._title='Submissions';
  const r=FH.cs.get();
  return FH.cert.shell(path, FH.ptitle('My work','Submissions<span class="dot">.</span>')+
   `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Assignment</th><th>Module</th><th>Required for certification</th><th>Status</th><th>Feedback</th></tr></thead><tbody>${subsAll().map(s=>{const v=r.subs[s.key]||{}; return `<tr><td><a class="tlink" href="#/cert/l/${s.l.id}">${esc(s.t)}</a></td><td>${s.l.mod.n}</td><td>${s.req?'Yes':'Coursework'}</td><td>${v.status==='Approved'?tag('ok','Approved'):v.status==='Changes requested'?tag('draft','Changes requested'):v.status?tag('proto',v.status):'<span class="muted small">Not started</span>'}</td><td class="small">${esc(v.fb||'')}</td></tr>`;}).join('')}</tbody></table></div>`);
});

/* ---------- results & feedback ---------- */
route('#/cert/results', (p, path) => { const g=G(path); if(g!==null) return g; FH._title='Results & feedback';
  const r=FH.cs.get(); const pr=r.practical;
  return FH.cert.shell(path, FH.ptitle('My work','Results &amp; feedback<span class="dot">.</span>')+
   `<section class="lsec"><p class="eyebrow">Module quizzes</p><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Quiz</th><th>Best</th><th>Attempts</th><th>Status</th></tr></thead><tbody>${Object.entries(C.quizzes).map(([n,Q])=>{const x=r.quiz[n]; const cr=(r.credits.mods||{})[n]; return `<tr><td><a class="tlink" href="#/cert/quiz/${n}">${esc(Q.title)}</a></td><td class="tnum">${x?x.best+'%':'—'}</td><td class="tnum">${x?x.tries:0}</td><td>${cr?tag('ok','Credited'):quizPassed(r,n)?tag('ok','Passed'):x?tag('draft','Retake'):'<span class="muted small">Not taken</span>'}</td></tr>`;}).join('')}</tbody></table></div></section>
   <section class="lsec"><p class="eyebrow">Written exam</p>${r.exam?`<p>${r.exam.pct}% · ${r.exam.reviewed?(r.exam.pct>=C.passMark?'Passed':'Not passed'):'Awaiting review'}${r.exam.fb?' · '+esc(r.exam.fb):''}</p>`:'<p class="muted small">Not taken yet.</p>'}</section>
   <section class="lsec"><p class="eyebrow">Supervised classes</p>${[1,2].map(i=>{const s=r.sup[i]||{}; return `<div class="mblock"><h4>Class ${i}</h4><div><p>${s.done?'Complete':s.date?'Booked '+esc(s.date):'Not booked'}${s.mentor?' · '+esc(s.mentor):''}</p>${s.fb?`<p class="small mt-s">${esc(s.fb)}</p>`:''}</div></div>`;}).join('')}</section>
   <section class="lsec"><p class="eyebrow">Practical exam</p>${pr?`<div class="tbl-wrap"><table class="tbl"><tbody>${C.rubric.map(c=>`<tr><td>${esc(c.t)}</td><td class="tnum">${esc(pr.scores[c.id]||'—')}</td></tr>`).join('')}</tbody></table></div><p class="mt">${pr.pass?tag('ok','Passed'):tag('draft','Not yet passed')}</p>${pr.fb?`<div class="note mt"><b>Evaluator feedback.</b> ${esc(pr.fb)}</div>`:''}`:'<p class="muted small">Not assessed yet.</p>'}</section>`);
});

/* ---------- notes ---------- */
route('#/cert/notes', (p, path) => { const g=G(path); if(g!==null) return g; FH._title='Notes';
  const r=FH.cs.get(); const N=Object.entries(r.notes||{}).filter(([,v])=>v&&v.trim());
  return FH.cert.shell(path, FH.ptitle('My work','Notes<span class="dot">.</span>')+(N.length?N.map(([id,v])=>{const l=C.byId[id]; return `<div class="mblock"><h4><a class="tlink" href="#/cert/l/${id}">${esc(l?l.t:id)}</a></h4><div><p style="white-space:pre-wrap">${esc(v)}</p></div></div>`;}).join(''):'<p class="muted">Notes you write in any lesson appear here.</p>'));
});

/* ---------- certificate ---------- */
route('#/cert/certificate', (p, path) => { const g=G(path); if(g!==null) return g; FH._title='Certificate';
  const r=FH.cs.get(); const S=FH.cert.reqStatus(r);
  if (!r.issued) return FH.cert.shell(path, FH.ptitle('Certification','Certificate<span class="dot">.</span>')+`<div class="empty">${tag('proto','Locked')}<p class="mt-s">Your certificate is issued after every requirement is complete and the lead trainer has signed off.</p></div><section class="lsec">${checklist(S)}</section>`);
  return FH.cert.shell(path, FH.ptitle('Certification','Certificate<span class="dot">.</span>', `<button class="btn btn--sm" data-act="print">Print or save as PDF</button>`)+certHtml(r));
});
const certHtml = (r) => `<div class="certf"><p class="lockup">flowhouse <em>education</em><span class="dot">.</span></p><p class="eyebrow mt-l">Certificate of completion</p><h2 class="certf__n">${esc(r.name)}</h2><p class="certf__t">has completed the requirements of<br><b>flowbarre Teacher Training</b><br>a 100-hour program of Flowhouse Education</p><div class="certf__row"><div><span>${esc(r.issued.at)}</span><small>Date issued</small></div><div><span>${esc(r.issued.no)}</span><small>Certificate number</small></div><div><span>${esc((r.signoff||{}).by||'')}</span><small>Lead trainer</small></div></div><p class="xs muted mt-l">Issued by Flowhouse, Rehoboth Beach. This certificate is not an external accreditation.</p></div>`;
FH.cert.certHtml = certHtml;
})(window.FH);
