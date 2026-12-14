/* flowbarre 100 — admin: trainees & approvals, founding cohort credits, filming dashboard, BFA compliance, syllabus & hours. */
(function(FH){
const {esc, route, tag} = FH; const C = FH.cert; if (!C) return;
const G = (path) => FH.gate('admin', path);
const today = () => new Date().toISOString().slice(0,10);
const hrs = (m) => (Math.round(m/60*10)/10).toString().replace(/\.0$/,'');
const sel = (name, opts, v, attrs='') => `<select class="select" name="${name}" ${attrs}>${opts.map(o=>`<option ${o===v?'selected':''}>${esc(o)}</option>`).join('')}</select>`;
const anav = (path) => `<nav class="cnav" aria-label="Certification admin">${[['#/admin/cert','Trainees & approvals'],['#/admin/filming','Filming dashboard'],['#/admin/bfa','BFA compliance'],['#/admin/syllabus','Syllabus & hours']].map(([h,t])=>`<a href="${h}" ${path===h||path.startsWith(h+'/')?'aria-current="page"':''}>${t}</a>`).join('')}</nav>`;
const S = (path, inner) => FH.shell(path, anav(path)+inner);
const EX = (id) => C.EX[id] || (C.draftEx||{})[id];

/* ================= trainees ================= */
route('#/admin/cert', (p, path) => { const g=G(path); if(g!==null) return g; FH._title='Trainees & approvals';
  const T=FH.cs.all(); if(!T.me) { FH.cs.get('me'); }
  const rows=Object.values(FH.cs.all());
  const pendLogs=rows.reduce((a,r)=>a+r.logs.filter(x=>x.status==='pending').length,0);
  const pendSubs=rows.reduce((a,r)=>a+Object.values(r.subs).filter(s=>s.status==='Submitted').length,0);
  const pendEx=rows.filter(r=>r.exam&&!r.exam.reviewed).length;
  return S(path, FH.ptitle('Admin · flowbarre 100','Trainees &amp; approvals<span class="dot">.</span>')+
   `<div class="note note--proto">Records are stored in this browser only. Trainees on other devices will not appear here until a database and sign-in are connected (see BFA compliance › What needs a backend).</div>
   <div class="grid g4 mt-l"><div class="stat"><b>${rows.length}</b><span>trainee records</span></div><div class="stat"><b>${pendLogs}</b><span>logs to approve</span></div><div class="stat"><b>${pendSubs}</b><span>submissions to review</span></div><div class="stat"><b>${pendEx}</b><span>exams to review</span></div></div>
   <div class="tbl-wrap mt-l"><table class="tbl"><thead><tr><th>Trainee</th><th>Cohort</th><th>Hours</th><th>Modules</th><th>To review</th><th>Status</th><th></th></tr></thead><tbody>${rows.map(r=>{const H=FH.cert.hours(r); const md=C.modules.filter(m=>m.lessons.every(l=>r.done[l.id]||(r.credits.mods||{})[m.n])).length; const todo=r.logs.filter(x=>x.status==='pending').length+Object.values(r.subs).filter(s=>s.status==='Submitted').length+(r.exam&&!r.exam.reviewed?1:0);
     return `<tr><td><a class="tlink" href="#/admin/cert/t/${esc(r.id)}">${esc(r.name||'Unnamed')}</a><br><span class="xs muted">${esc(r.email||'')}</span></td><td>${r.cohort==='founding'?tag('ok','Founding'):'Standard'}</td><td class="tnum">${hrs(H.total*60)} / ${FH.cert.allocTotal()}</td><td class="tnum">${md}/12</td><td class="tnum">${todo}</td><td>${r.issued?tag('ok','Certified'):FH.cert.eligible(r)?tag('proposed','Ready for sign-off'):'In training'}</td><td><a class="tlink xs" href="#/admin/cert/t/${esc(r.id)}">Open</a></td></tr>`;}).join('')}</tbody></table></div>
   <section class="lsec"><p class="eyebrow">Add a trainee</p><form class="grid g4" data-form="certAddT" style="align-items:end"><div class="field"><label>Name</label><input class="input" name="name" required></div><div class="field"><label>Email</label><input class="input" type="email" name="email"></div><div class="field"><label>Pathway</label><select class="select" name="cohort"><option value="founding">Founding cohort (completed the 2-day intensive)</option><option value="standard">Standard</option></select></div><button class="btn btn--sm">Add trainee</button></form><p class="xs muted mt-s">For the founding cohort: open each trainee, credit the 9-hour intensive and any modules they have already completed. Nothing they have done is repeated.</p></section>`);
});
document.addEventListener('submit', (e) => { const f=e.target; const k=f.dataset&&f.dataset.form; if(!k||!k.startsWith('certA')&&k!=='certAddT') return;
  e.preventDefault(); const d=Object.fromEntries(new FormData(f)); const id=f.dataset.t;
  if (k==='certAddT') { const nid='t'+Date.now().toString(36); const r=FH.cs.blank(nid, d.name); r.email=d.email; r.cohort=d.cohort; FH.cs.put(r); FH.toast('Trainee added'); location.hash='#/admin/cert/t/'+nid; return; }
  if (k==='certASup') { FH.cs.edit(id, r=>{ r.sup[f.dataset.n]={date:d.date, mentor:d.mentor, fb:d.fb, done:!!d.done}; }); FH.toast('Supervised class saved'); }
  if (k==='certAExam') { FH.cs.edit(id, r=>{ if(!r.exam) return; r.exam.reviewed=true; r.exam.fb=d.fb; if(d.pct) r.exam.pct=Number(d.pct); }); FH.toast('Exam reviewed'); }
  if (k==='certAPrac') { FH.cs.edit(id, r=>{ const scores={}; C.rubric.forEach(c=>scores[c.id]=Number(d['s_'+c.id])||0); const fmt=C.practicalFormat.map((x,i)=>!!d['f'+i]); const pass=Object.values(scores).every(v=>v>=3)&&fmt.every(Boolean); r.practical={scores, fmt, fb:d.fb, at:today(), pass}; if(pass) { r.done['m12-practical']=Date.now(); } }); FH.toast('Practical saved'); }
  if (k==='certAIp') { FH.cs.edit(id, r=>{ r.credits.ip={h:Number(d.h)||9, note:d.note, at:today()}; }); FH.toast('Intensive credited'); }
  if (k==='certAMods') { FH.cs.edit(id, r=>{ r.credits.mods={}; C.modules.forEach(m=>{ if(d['m'+m.n]) r.credits.mods[m.n]={note:d.note||'Completed in the founding intensive', at:today()}; }); }); FH.toast('Module credits saved'); }
  if (k==='certAProfile') { FH.cs.edit(id, r=>{ r.name=d.name; r.email=d.email; r.cohort=d.cohort; }); FH.toast('Saved'); }
  FH.rerender();
});

route('#/admin/cert/t/:id', (p, path) => { const g=G(path); if(g!==null) return g;
  const T=FH.cs.all(); const r=T[p.id]; if(!r) return null; FH._title=r.name||'Trainee';
  const H=FH.cert.hours(r); const St=FH.cert.reqStatus(r); const elig=FH.cert.eligible(r);
  const K=C.logKinds;
  return S('#/admin/cert', `<p class="xs"><a class="tlink" href="#/admin/cert">Trainees</a></p>`+FH.ptitle(r.cohort==='founding'?'Founding cohort':'Trainee', esc(r.name||'Unnamed')+'<span class="dot">.</span>', `<button class="btn btn--sm btn--ghost" data-act="certViewAs" data-t="${esc(r.id)}">View their dashboard</button>`)+
   `<div class="grid g4"><div class="stat"><b>${hrs(H.total*60)}</b><span>of ${FH.cert.allocTotal()} hours</span></div><div class="stat"><b>${r.logs.filter(x=>x.status==='pending').length}</b><span>logs pending</span></div><div class="stat"><b>${Object.values(r.subs).filter(s=>s.status==='Submitted').length}</b><span>submissions pending</span></div><div class="stat"><b>${r.issued?'Certified':elig?'Ready':'In training'}</b><span>status</span></div></div>
   <section class="lsec"><p class="eyebrow">Profile</p><form class="grid g4" data-form="certAProfile" data-t="${esc(r.id)}" style="align-items:end"><div class="field"><label>Name</label><input class="input" name="name" value="${esc(r.name)}"></div><div class="field"><label>Email</label><input class="input" name="email" value="${esc(r.email||'')}"></div><div class="field"><label>Pathway</label><select class="select" name="cohort"><option value="founding" ${r.cohort==='founding'?'selected':''}>Founding cohort</option><option value="standard" ${r.cohort!=='founding'?'selected':''}>Standard</option></select></div><button class="btn btn--sm btn--ghost">Save</button></form></section>
   <section class="lsec"><p class="eyebrow">Credit completed work · founding cohort pathway</p>
    <form class="grid g4" data-form="certAIp" data-t="${esc(r.id)}" style="align-items:end"><div class="field"><label>In-person intensive hours</label><input class="input" type="number" step="0.5" name="h" value="${r.credits.ip?r.credits.ip.h:9}"></div><div class="field" style="grid-column:span 2"><label>Attendance note</label><input class="input" name="note" value="${esc(r.credits.ip?r.credits.ip.note:'2-day intensive, December 12–13, 2026: full attendance')}"></div><button class="btn btn--sm">${r.credits.ip?'Update credit':'Credit intensive'}</button></form>
    <form class="mt" data-form="certAMods" data-t="${esc(r.id)}"><p class="lbl">Modules already completed (credited lessons count toward hours and are not repeated)</p><div class="grid g3 mt-s">${C.modules.map(m=>`<label class="qrad"><input type="checkbox" name="m${m.n}" ${(r.credits.mods||{})[m.n]?'checked':''}> ${m.n} · ${esc(m.title)}</label>`).join('')}</div><div class="field mt-s"><label>Note</label><input class="input" name="note" value="Completed in the founding intensive"></div><button class="btn btn--sm mt-s">Save module credits</button></form>
    <p class="xs muted mt-s">Credit only what was actually taught and assessed in the intensive. Credits are recorded with the date so they can be shown to the BFA.</p></section>
   <section class="lsec"><p class="eyebrow">Hours by area</p><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Area</th><th>From lessons</th><th>From logs or credit</th><th>Counted</th><th>Required</th></tr></thead><tbody>${Object.values(H.by).map(o=>`<tr><td>${esc(o.cat.label)}</td><td class="tnum">${hrs(o.lessonMin)}</td><td class="tnum">${hrs(o.logMin)}</td><td class="tnum"><b>${hrs(o.earned)}</b></td><td class="tnum">${o.cat.h}</td></tr>`).join('')}</tbody></table></div></section>
   <section class="lsec"><p class="eyebrow">Logs</p><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Date</th><th>Type</th><th>Hours</th><th>With</th><th>Reflection</th><th>Decision</th></tr></thead><tbody>${r.logs.length?r.logs.map(x=>`<tr><td>${esc(x.date)}</td><td>${esc(K[x.kind]||x.kind)}</td><td class="tnum">${esc(x.hours)}</td><td>${esc(x.who)}</td><td class="small">${esc(x.notes)}</td><td><div class="row row--wrap"><button class="chip ${x.status==='approved'?'chip--on':''}" data-act="certLogSet" data-t="${esc(r.id)}" data-l="${esc(x.id)}" data-s="approved">Approve</button><button class="chip ${x.status==='rejected'?'chip--on':''}" data-act="certLogSet" data-t="${esc(r.id)}" data-l="${esc(x.id)}" data-s="rejected">Request changes</button></div></td></tr>`).join(''):'<tr><td colspan="6" class="muted small">No logs.</td></tr>'}</tbody></table></div></section>
   <section class="lsec"><p class="eyebrow">Submissions</p>${FH.cert.subsAll().map(s=>{const v=r.subs[s.key]; if(!v) return ''; return `<div class="mblock"><h4>${esc(s.t)}<br><span class="xs muted">${esc(v.status)} · ${esc(v.at||'')}</span></h4><div><p class="small" style="white-space:pre-wrap">${esc(v.text||'')}</p><div class="field mt-s"><label>Feedback</label><input class="input" id="fb-${esc(s.key)}" value="${esc(v.fb||'')}"></div><div class="row row--wrap mt-s"><button class="btn btn--sm" data-act="certSubSet" data-t="${esc(r.id)}" data-k="${esc(s.key)}" data-s="Approved">Approve</button><button class="btn btn--sm btn--ghost" data-act="certSubSet" data-t="${esc(r.id)}" data-k="${esc(s.key)}" data-s="Changes requested">Request changes</button></div></div></div>`;}).join('')||'<p class="muted small">Nothing submitted yet.</p>'}</section>
   <section class="lsec"><p class="eyebrow">Supervised classes</p><div class="grid g2">${[1,2].map(n=>{const s=r.sup[n]||{}; return `<form class="card" data-form="certASup" data-t="${esc(r.id)}" data-n="${n}"><p class="h4">Supervised class ${n}</p><div class="field"><label>Date</label><input class="input" type="date" name="date" value="${esc(s.date||'')}"></div><div class="field"><label>Mentor</label><input class="input" name="mentor" value="${esc(s.mentor||'')}"></div><div class="field"><label>Feedback summary</label><textarea class="input" name="fb" rows="3">${esc(s.fb||'')}</textarea></div><label class="qrad"><input type="checkbox" name="done" ${s.done?'checked':''}> Complete, feedback form returned</label><button class="btn btn--sm">Save</button></form>`;}).join('')}</div></section>
   <section class="lsec"><p class="eyebrow">Written exam</p>${r.exam?`<p>${r.exam.correct}/${C.examQs.length} correct · <b>${r.exam.pct}%</b> · submitted ${esc(r.exam.at)} · attempt ${r.exam.tries}</p>${C.exam.scenarios.map((sc,i)=>`<div class="mblock"><h4>${esc(sc[0])}</h4><div><p class="small muted">${esc(sc[1])}</p><p class="small mt-s" style="white-space:pre-wrap">${esc(r.exam.answers['s'+i]||'')}</p><p class="xs mt-s"><b>Look for:</b> ${esc(sc[2])}</p></div></div>`).join('')}<form class="grid g3 mt" data-form="certAExam" data-t="${esc(r.id)}" style="align-items:end"><div class="field"><label>Final % (after scenarios)</label><input class="input" type="number" name="pct" value="${r.exam.pct}"></div><div class="field"><label>Feedback</label><input class="input" name="fb" value="${esc(r.exam.fb||'')}"></div><button class="btn btn--sm">${r.exam.reviewed?'Update review':'Mark reviewed'}</button></form>`:'<p class="muted small">Not taken.</p>'}</section>
   <section class="lsec"><p class="eyebrow">Practical exam · score 1–5, pass = 3+ in every category and every format item</p><form data-form="certAPrac" data-t="${esc(r.id)}"><div class="tbl-wrap"><table class="tbl"><tbody>${C.rubric.map(c=>`<tr><td><b>${esc(c.t)}</b><br><span class="xs muted">${esc(c.src)} · ${esc(c.d)}</span></td><td style="width:110px">${sel('s_'+c.id,['','1','2','3','4','5'], r.practical?String(r.practical.scores[c.id]||''):'')}</td></tr>`).join('')}</tbody></table></div><div class="grid g2 mt">${C.practicalFormat.map((x,i)=>`<label class="qrad"><input type="checkbox" name="f${i}" ${r.practical&&r.practical.fmt&&r.practical.fmt[i]?'checked':''}> ${esc(x)}</label>`).join('')}</div><div class="field mt"><label>Evaluator feedback</label><textarea class="input" name="fb" rows="3">${esc(r.practical?r.practical.fb:'')}</textarea></div><button class="btn btn--sm mt-s">Save practical</button> ${r.practical?(r.practical.pass?tag('ok','Passed'):tag('draft','Not passed')):''}</form></section>
   <section class="lsec"><p class="eyebrow">Graduation</p>${FH.cert.checklist(St)}<div class="row row--wrap mt">${r.signoff?`<span>${tag('ok','Signed off')} ${esc(r.signoff.by)} · ${esc(r.signoff.at)}</span>`:`<input class="input" id="soBy" placeholder="Lead trainer name" style="max-width:240px"><button class="btn btn--sm" data-act="certSignoff" data-t="${esc(r.id)}" ${elig?'':'disabled title="Every requirement must be complete first"'}>Sign off</button>`}
   ${r.issued?`<a class="btn btn--sm btn--ghost" href="#/admin/cert/cert/${esc(r.id)}">View certificate ${esc(r.issued.no)}</a>`:`<button class="btn btn--sm" data-act="certIssue" data-t="${esc(r.id)}" ${r.signoff?'':'disabled title="Sign off first"'}>Issue certificate</button>`}</div>${elig?'':`<p class="xs muted mt-s">Sign-off unlocks when every item above is complete.</p>`}</section>`);
});
route('#/admin/cert/cert/:id', (p, path) => { const g=G(path); if(g!==null) return g; const r=FH.cs.all()[p.id]; if(!r||!r.issued) return null; FH._title='Certificate';
  return FH.shell('#/admin/cert', `<div class="row row--between noprint"><a class="tlink xs" href="#/admin/cert/t/${esc(r.id)}">← ${esc(r.name)}</a><button class="btn btn--sm" data-act="print">Print or save as PDF</button></div>`+FH.cert.certHtml(r)); });
FH.acts.certViewAs = (el) => { FH.store.set('cert.current', el.dataset.t); FH.toast('Trainee view: '+(FH.cs.all()[el.dataset.t]||{}).name); location.hash='#/cert'; };
FH.acts.certLogSet = (el) => { FH.cs.edit(el.dataset.t, r=>{ const x=r.logs.find(l=>l.id===el.dataset.l); if(x) x.status=el.dataset.s; }); FH.rerender(); };
FH.acts.certSubSet = (el) => { const fb=(document.getElementById('fb-'+el.dataset.k)||{}).value||''; FH.cs.edit(el.dataset.t, r=>{ const v=r.subs[el.dataset.k]; if(!v) return; v.status=el.dataset.s; v.fb=fb; const l=C.lessons.find(x=>x.asg&&((x.asg.sub||x.id)===el.dataset.k||'sup'+x.asg.n===el.dataset.k)); if(l&&el.dataset.s==='Approved') r.done[l.id]=r.done[l.id]||Date.now(); }); FH.toast(el.dataset.s); FH.rerender(); };
FH.acts.certSignoff = (el) => { const by=(document.getElementById('soBy')||{}).value||'Lead trainer'; FH.cs.edit(el.dataset.t, r=>{ if(FH.cert.eligible(r)) r.signoff={by, at:today()}; }); FH.rerender(); };
FH.acts.certIssue = (el) => { const all=Object.values(FH.cs.all()).filter(x=>x.issued).length; FH.cs.edit(el.dataset.t, r=>{ if(r.signoff&&!r.issued) r.issued={at:today(), no:'FHE-FB-'+new Date().getFullYear()+'-'+String(all+1).padStart(3,'0')}; }); FH.toast('Certificate issued'); FH.rerender(); };

/* ================= filming dashboard ================= */
const STAT = ['Not filmed','Filmed','Edited','Uploaded'];
const BATCH = {
  A:'Batch A · Talking head: welcome, foundations, history (Modules 01–02)',
  B:'Batch B · Explainers: anatomy and exercise science (Modules 03–04)',
  C:'Batch C · At the barre: warm-up, upper body, thighs (Module 05)',
  D:'Batch D · Barre and mat: seat, core, stretches, cool-down (Module 05)',
  E:'Batch E · Teaching skills with a participant (Modules 06–09)',
  F:'Batch F · Practicum and certification (Modules 10–12)',
  G:'Batch G · Full-length classes (BFA teaching video, Module 09 class)'
};
const batchOf = (l) => { const n=l.mod.n; if (l.vid&&l.vid.full) return 'G'; if (n<'03') return 'A'; if (n<'05') return 'B'; if (n==='05') return ['warm','upper','thigh','intro'].includes(l.group||'intro')?'C':'D'; if (n<'10') return 'E'; return 'F'; };
const outline = (l) => {
  if (l.ex) { const e=l.ex; return ['Open: what this exercise is and where it sits in class ('+(e.purpose||e.lede||'')+')','Setup: '+(e.setup||[]).join(' '),'Execution to music: '+(e.execution||[]).join(' '),'Common mistakes and fixes: '+(e.compensations||[]).slice(0,3).join(' '),'Modification: '+((e.regressions||[])[0]||'')+' · Progression: '+((e.progressions||[])[0]||''),'Cue it with P.E.A.C.E. R&R: '+l.peace.map(x=>x[1]).join(' / '),'Close: safety reminder ('+((e.safety||[])[0]||'')+')']; }
  if (l.stretchSet) return ['Open: why we stretch after this block', ...l.stretchSet.map(x=>x.name+': '+x.lede), 'Close: same time on both sides'];
  return ['Open: what you will learn — '+(l.obj||[]).join('; '), ...(l.b||[]).map(b=>b[0]+': '+(b[1]||'').split(/(?<=\.)\s/)[0]), 'Close: '+(l.take||[]).join('; ')];
};
FH.cert.filmRows = () => { const F=FH.cert.film(); return C.lessons.map(l => { const k=FH.cert.vidKey(l); const f=F[k]||{}; const v=l.vid||{};
  return {k, l, title:l.t, mod:l.mod.n, len:f.len||v.len||'5 min', pts:v.pts||(l.b||[]).map(b=>b[0]), outline:outline(l), ex:(v.ex||(l.exId?[l.exId]:[])).map(id=>(EX(id)||{}).name||id), eq:v.eq||(l.ex&&(l.ex.equipment||l.ex.props))||'None', setup:v.setup||(l.ex?'Barre or mat, side angle':'Talking head, seated, natural light'), url:f.url||'', status:f.status||'Not filmed', batch:batchOf(l)}; }); };
route('#/admin/filming', (p, path) => { const g=G(path); if(g!==null) return g; FH._title='Filming dashboard';
  const q=FH.query(); const all=FH.cert.filmRows(); const fb=q.batch||'', fs=q.status||'';
  const rows=all.filter(r=>(!fb||r.batch===fb)&&(!fs||r.status===fs));
  const c=(s)=>all.filter(r=>r.status===s).length;
  return S(path, FH.ptitle('Admin · flowbarre 100','Founder filming dashboard<span class="dot">.</span>', `<button class="btn btn--sm btn--ghost" data-act="filmCsv">Export shot list (CSV)</button><button class="btn btn--sm btn--ghost" data-act="filmJson">Export video links</button>`)+
   `<div class="grid g4">${STAT.map(s=>`<a class="stat" href="#/admin/filming?status=${encodeURIComponent(s)}"><b>${c(s)}</b><span>${s}</span></a>`).join('')}</div><div class="bar mt"><i style="width:${c('Uploaded')/all.length*100}%"></i></div>
   <div class="note mt">When a video is uploaded to a host such as Vimeo or YouTube (unlisted), paste its link and set the status to Uploaded. It then plays inside its lesson. Links are saved in this browser; use “Export video links” to publish them for every trainee.</div>
   <div class="row row--wrap mt-l"><a class="chip ${!fb?'chip--on':''}" href="#/admin/filming${fs?'?status='+encodeURIComponent(fs):''}">All batches</a>${Object.entries(BATCH).map(([k,v])=>`<a class="chip ${fb===k?'chip--on':''}" href="#/admin/filming?batch=${k}${fs?'&status='+encodeURIComponent(fs):''}" title="${esc(v)}">${k} · ${all.filter(r=>r.batch===k).length}</a>`).join('')}</div>
   ${Object.entries(BATCH).filter(([k])=>!fb||fb===k).map(([k,v])=>{const rs=rows.filter(r=>r.batch===k); if(!rs.length) return ''; return `<section class="lsec"><p class="eyebrow">${esc(v)} · ${rs.filter(r=>r.status==='Uploaded').length}/${rs.length} uploaded</p>${rs.map(r=>`<details class="fd"><summary><span class="num">${r.mod}</span><span class="fd__t">${esc(r.title)}</span><span class="xs muted">${esc(r.len)}</span>${r.status==='Uploaded'?tag('ok',r.status):r.status==='Not filmed'?tag('proto',r.status):tag('proposed',r.status)}</summary>
     <div class="fd__b"><div class="grid g2"><div><p class="lbl">Module and lesson</p><p class="small mt-s"><a class="tlink" href="#/cert/l/${r.l.id}">Module ${r.mod} · ${esc(r.l.mod.title)} · Lesson ${r.l.idx+1}</a></p><p class="lbl mt">Talking points</p><ul class="clist small">${r.pts.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><p class="lbl mt">Exercises to demonstrate</p><p class="small mt-s">${esc(r.ex.join(', ')||'None')}</p><p class="lbl mt">Equipment</p><p class="small mt-s">${esc(r.eq)}</p><p class="lbl mt">Filming setup</p><p class="small mt-s">${esc(r.setup)}</p></div>
     <div><p class="lbl">Script outline</p><ol class="clist small">${r.outline.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>
     <div class="grid g2 mt"><div class="field"><label>Status</label>${sel('st',STAT,r.status,`data-change="filmSet" data-k="${r.k}" data-f="status"`)}</div><div class="field"><label>Length</label><input class="input" value="${esc(r.len)}" data-change="filmSet" data-k="${r.k}" data-f="len"></div></div>
     <div class="field mt-s"><label>Upload location (video link)</label><input class="input" placeholder="https://vimeo.com/… or https://youtu.be/…" value="${esc(r.url)}" data-change="filmSet" data-k="${r.k}" data-f="url"></div></div></div></div></details>`).join('')}</section>`;}).join('')}`);
});
FH.changes.filmSet = (el) => { const F=FH.cert.film(); const k=el.dataset.k; F[k]=Object.assign(F[k]||{}, {[el.dataset.f]:el.value, at:today()}); FH.store.set('cert.film', F); FH.toast('Saved'); FH.rerender(); };
FH.acts.filmCsv = () => { const R=FH.cert.filmRows(); FH.download('flowbarre-100-shot-list.csv', FH.csv([['batch','module','lesson','length','status','exercises','equipment','setup','talking points','outline','link'], ...R.map(r=>[r.batch,r.mod,r.title,r.len,r.status,r.ex.join('; '),r.eq,r.setup,r.pts.join('; '),r.outline.join(' | '),r.url])]), 'text/csv'); };
FH.acts.filmJson = () => { const F=FH.cert.film(); const out={}; Object.entries(F).forEach(([k,v])=>{ if(v.url) out[k]={status:v.status, url:v.url, len:v.len}; }); FH.download('cert-videos.json', JSON.stringify(out,null,2), 'application/json'); };

/* ================= syllabus & hours (editable) ================= */
route('#/admin/syllabus', (p, path) => { const g=G(path); if(g!==null) return g; FH._title='Syllabus & hours';
  const A=FH.cert.alloc(); const tot=FH.cert.allocTotal(); const plan={}; C.lessons.forEach(l=>plan[l.cat]=(plan[l.cat]||0)+l.min);
  const logNeed={obs:'Approved observation logs', pp:'Approved personal-practice logs', pt:'Supervised classes, teaching and mentorship logs', ip:'Admin credit'};
  return S(path, FH.ptitle('Admin · flowbarre 100','Syllabus &amp; hours<span class="dot">.</span>', `<button class="btn btn--sm btn--ghost" data-act="allocReset">Reset to default</button>`)+
   `<div class="note">Edit any allocation. Changes apply to every trainee’s hour count. Pending confirmation from the BFA. Total now: <b>${tot}</b>${tot!==100?' '+tag('draft','Should total 100'):' '+tag('ok','100 hours')}.</div>
   <div class="tbl-wrap mt-l"><table class="tbl"><thead><tr><th>Area</th><th>Allocated hours</th><th>Online lesson time</th><th>Remainder comes from</th><th>Check</th></tr></thead><tbody>${A.map(c=>{const pm=plan[c.id]||0; const rem=c.h*60-pm; const isLog=!!logNeed[c.id];
     return `<tr><td>${esc(c.label)}</td><td><input class="input" type="number" step="0.5" min="0" value="${c.h}" data-change="allocSet" data-k="${c.id}" style="max-width:90px"></td><td class="tnum">${hrs(pm)} h</td><td class="small">${rem>0.01?(isLog?esc(logNeed[c.id])+' · '+hrs(rem)+' h':tag('draft','Lessons short by '+hrs(rem)+' h')):rem<-0.01?tag('draft','Lessons exceed allocation by '+hrs(-rem)+' h'):'—'}</td><td>${Math.abs(rem)<0.01||(isLog&&rem>0)?tag('ok','OK'):tag('draft','Review')}</td></tr>`;}).join('')}</tbody></table></div>
   <p class="xs muted mt-s">No double counting: each lesson belongs to one area; logs count only toward their own area; anything above an area’s allocation is recorded but not counted.</p>`);
});
FH.changes.allocSet = (el) => { const o=FH.store.get('cert.alloc',{}); o[el.dataset.k]=Number(el.value); FH.store.set('cert.alloc',o); FH.toast('Allocation saved'); FH.rerender(); };
FH.acts.allocReset = () => { FH.store.set('cert.alloc',{}); FH.rerender(); };

/* ================= BFA compliance ================= */
route('#/admin/bfa', (p, path) => { const g=G(path); if(g!==null) return g; FH._title='BFA compliance';
  const B=FH.store.get('cert.bfa',{}); const F=FH.cert.film(); const vs=(l)=>((F[FH.cert.vidKey(l)]||{}).status||'Not filmed');
  const all=Object.values(FH.cs.all()); const grads=all.filter(r=>r.issued).length + (Number(B.gradsExternal)||0);
  const vids=C.lessons; const up=vids.filter(l=>vs(l)==='Uploaded').length;
  const full=C.byId['m09-full']; const rev=C.lessons.filter(l=>l.review); const revDone=rev.filter(l=>(B.rev||{})[l.id]).length;
  const tot=FH.cert.allocTotal();
  const st=(ok, warn) => ok?tag('ok','Ready'):warn?tag('proposed',warn):tag('draft','Outstanding');
  const items=[
   ['Application status', `<select class="select" data-change="bfaSet" data-k="status">${['Not started','Preparing','Submitted','Under review','Approved','Not approved'].map(o=>`<option ${o===(B.status||'Preparing')?'selected':''}>${o}</option>`).join('')}</select>`, (B.status==='Approved')?tag('ok','Approved'):tag('proposed',B.status||'Preparing')],
   ['Official 2026 application and requirements on file', `<input class="input" placeholder="Link to the application PDF" value="${esc(B.appLink||'')}" data-change="bfaSet" data-k="appLink">`, st(!!B.appLink,'Upload needed')],
   ['100-hour syllabus', `<a class="tlink" href="#/cert/r/syllabus">Printable syllabus</a> · ${tot} hours allocated`, st(tot===100)],
   ['Training manual', `flowbarre manual, 435 pages · <button class="tlink" type="button" onclick="document.getElementById('audit').scrollIntoView({behavior:'smooth'})">audit below</button>`, tag('proposed','Update for gaps')],
   ['Online lessons', `${C.lessons.length} lessons in 12 modules`, tag('ok','Built')],
   ['Lesson videos', `${up} of ${vids.length} uploaded · <a class="tlink" href="#/admin/filming">Filming dashboard</a>`, st(up===vids.length, up?'In progress':'')],
   ['Full-length teaching video', `Module 09 full class · status: ${esc(vs(full))}`, st(vs(full)==='Uploaded')],
   ['Written exam and answer key', `${C.examQs.length} questions + ${C.exam.scenarios.length} scenarios · <a class="tlink" href="#/cert/r/exam-key">Key</a>`, tag('ok','Ready for review')],
   ['Practical rubric', `<a class="tlink" href="#/cert/r/rubric">${C.rubric.length} categories</a>`, tag('ok','Ready for review')],
   ['Professional review of science and safety lessons', `${revDone} of ${rev.length} reviewed`, st(revDone===rev.length, revDone?'In progress':'')],
   ['Graduates', `${grads} certified · <input class="input" type="number" min="0" style="max-width:80px" value="${esc(B.gradsExternal||0)}" data-change="bfaSet" data-k="gradsExternal"> graduates recorded outside this platform`, grads?tag('ok',grads+' graduates'):tag('proposed','None yet')],
   ['Program director certification documents', `<input class="input" placeholder="Link to the documents" value="${esc(B.dirDocs||'')}" data-change="bfaSet" data-k="dirDocs">`, st(!!B.dirDocs)],
   ['Annual dues · $250', `<label class="qrad"><input type="checkbox" data-change="bfaSet" data-k="duesPaid" ${B.duesPaid==='true'?'checked':''}> Paid</label> <input class="input" type="date" style="max-width:160px" value="${esc(B.duesDate||'')}" data-change="bfaSet" data-k="duesDate">`, st(B.duesPaid==='true')]
  ];
  const bankRows=C.bank.map(b=>{const ids=b.ex.length?b.ex:['curtsy-lunge']; const e=EX(ids[0]); const l=C.byId['m05-'+(b.ex[0]||'curtsy-lunge')]; return {b,e,ids,l, flag:b.gap?'Not in manual':b.note?'Confirm mapping':''};});
  const gaps=[
   !B.appLink && 'The official 2026 BFA application was not attached. The exercise bank and criteria here come from BFA’s public Premier exam page and FAQ. Re-check every row against the official document.',
   'Curtsy is in the BFA exercise bank but not in the flowbarre manual. A draft lesson exists (Module 05); it needs your review, a manual page and photos.',
   'Side-lying glute work is mapped to Mermaid Seat. Confirm the BFA accepts it.',
   rev.length-revDone>0 && `${rev.length-revDone} anatomy, exercise-science and safety lessons need professional review.`,
   up<vids.length && `${vids.length-up} lesson videos are not yet uploaded, including the full-length teaching video.`,
   !B.dirDocs && 'Program director certification documents are not on file.',
   tot!==100 && 'Hour allocation does not total 100.',
   'Hours are a proposal pending confirmation from the BFA, especially whether personal practice and observation may count toward the 100.',
   'The program must not be described as BFA-approved or accredited until approval is officially received.'
  ].filter(Boolean);
  return S(path, FH.ptitle('Admin · private','BFA compliance<span class="dot">.</span>')+
   `<div class="note note--draft"><b>Not approved.</b> ${esc(C.claim)} Sources for the criteria below: ${C.bfaSources.map(([t,u])=>`<a class="tlink" href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>`).join(' · ')}.</div>
   <section class="lsec"><p class="eyebrow">Application checklist</p><div class="tbl-wrap"><table class="tbl"><tbody>${items.map(i=>`<tr><td><b>${i[0]}</b></td><td class="small">${i[1]}</td><td>${i[2]}</td></tr>`).join('')}</tbody></table></div></section>
   <section class="lsec"><p class="eyebrow">Gaps and outstanding items · ${gaps.length}</p><ol class="clist">${gaps.map(x=>`<li>${esc(x)}</li>`).join('')}</ol></section>
   <section class="lsec"><p class="eyebrow">Curriculum alignment</p><div class="tbl-wrap"><table class="tbl" style="font-size:.82rem"><thead><tr><th>BFA requirement</th><th>Modules</th><th>Online lessons</th><th>Manual sections and pages</th><th>Status</th></tr></thead><tbody>${C.bfaReqs.map(q=>{const ls=q.m[0]==='all'?C.lessons:C.lessons.filter(l=>q.m.includes(l.mod.n)); return `<tr><td>${esc(q.t)}</td><td>${q.m.join(', ')}</td><td class="tnum">${q.m[0]==='all'?'All':ls.length}</td><td class="small">${esc(q.man.join('; '))}</td><td>${tag('ok','Covered')}</td></tr>`;}).join('')}</tbody></table></div></section>
   <section class="lsec"><p class="eyebrow">Exercise bank · ${C.bank.length} entries (28 exercises plus required warm-up and cool-down)</p><div class="tbl-wrap"><table class="tbl" style="font-size:.82rem"><thead><tr><th>BFA</th><th>flowbarre exercise</th><th>Manual page</th><th>Online lesson</th><th>Video</th><th>Flag</th></tr></thead><tbody>${bankRows.map(x=>`<tr><td>${esc(x.b.bfa)}${x.b.req?' '+tag('src','Required'):''}</td><td>${esc(x.ids.map(i=>(EX(i)||{}).name).join(', '))}</td><td class="small">${x.ids.map(i=>EX(i)).filter(e=>e&&e.page).map(e=>esc(e.code+' p'+e.page)).join(', ')||tag('draft','None')}</td><td>${x.l?`<a class="tlink" href="#/cert/l/${x.l.id}">${esc(x.l.t)}</a>`:'—'}</td><td>${x.l?esc(vs(x.l)):'—'}</td><td>${x.flag?tag('draft',x.flag):''}</td></tr>`).join('')}</tbody></table></div></section>
   <section class="lsec"><p class="eyebrow">Stretches after each section</p><div class="tbl-wrap"><table class="tbl" style="font-size:.82rem"><thead><tr><th>After</th><th>Stretches and manual pages</th><th>Online lesson</th></tr></thead><tbody>${C.stretches.map(s=>{const l=C.lessons.find(x=>x.stretchSet&&x.t.toLowerCase().includes(s.after.toLowerCase()))||(s.after==='Cool-down'?C.byId['m05-seated-straddle']:null); return `<tr><td>${esc(s.after)}</td><td class="small">${esc(s.ex.map(i=>{const e=EX(i); return e?e.name+' ('+e.code+' p'+e.page+')':i;}).join(' · '))}</td><td>${l?`<a class="tlink" href="#/cert/l/${l.id}">${esc(l.t)}</a>`:'—'}</td></tr>`;}).join('')}</tbody></table></div></section>
   <section class="lsec" id="audit"><p class="eyebrow">Manual audit · flowbarre Teacher Training Manual</p><div class="tbl-wrap"><table class="tbl" style="font-size:.82rem"><thead><tr><th>Topic</th><th>Manual coverage</th><th>Finding</th></tr></thead><tbody>${FH.cert.audit.map(a=>`<tr><td>${esc(a[0])}</td><td class="small">${esc(a[1])}</td><td class="small">${a[2]==='ok'?tag('ok','Meets'):tag('proposed','Update')} ${esc(a[3]||'')}</td></tr>`).join('')}</tbody></table></div></section>
   <section class="lsec"><p class="eyebrow">Professional review · ${revDone}/${rev.length}</p>${rev.map(l=>`<label class="qrad"><input type="checkbox" data-change="bfaRev" data-k="${l.id}" ${(B.rev||{})[l.id]?'checked':''}> ${l.mod.n} · <a class="tlink" href="#/cert/l/${l.id}">${esc(l.t)}</a></label>`).join('')}</section>
   <section class="lsec" id="backend"><p class="eyebrow">What needs a backend</p><div class="tbl-wrap"><table class="tbl" style="font-size:.82rem"><thead><tr><th>Feature</th><th>Today</th><th>To configure</th></tr></thead><tbody>${FH.cert.backend.map(b=>`<tr><td><b>${esc(b[0])}</b></td><td class="small">${esc(b[1])}</td><td class="small">${esc(b[2])}</td></tr>`).join('')}</tbody></table></div></section>`);
});
FH.changes.bfaSet = (el) => { const B=FH.store.get('cert.bfa',{}); B[el.dataset.k]= el.type==='checkbox' ? String(el.checked) : el.value; FH.store.set('cert.bfa',B); FH.toast('Saved'); FH.rerender(); };
FH.changes.bfaRev = (el) => { const B=FH.store.get('cert.bfa',{}); B.rev=B.rev||{}; if(el.checked) B.rev[el.dataset.k]=today(); else delete B.rev[el.dataset.k]; FH.store.set('cert.bfa',B); FH.rerender(); };

FH.cert.audit = [
 ['History of barre','1.2 The lineage p12; 1.8 Lotte Berk’s contribution p30; 1.9 Evolution p34','ok','Well sourced; documents where sources disagree.'],
 ['Method and philosophy','1.1, 1.3, 1.4, 1.10 pp10–36','ok',''],
 ['Anatomy and physiology','Part 4 pp78–115','upd','Strong on muscles. Add a short body-systems section (skeletal, nervous, cardiovascular, respiratory) and anatomical planes with barre examples, as taught in Module 03.'],
 ['Exercise science and biomechanics','4.1 p78; 4.10 p115; 5.5–5.8 pp131–137','upd','Add principles of training (overload, specificity, progression, reversibility), levers and base of support, DOMS and energy systems, as in Module 04.'],
 ['Musicality','2.5 p46; 5.3 p126; 5.6 p133; 6.6 p155; 9.2 p385','ok','Consider a note on music licensing for group classes.'],
 ['Technique and alignment','Part 3 pp54–75','ok',''],
 ['Class structure and sequencing','Part 6 pp144–167','ok','Add a one-page map showing how the seven blocks meet the BFA required sections.'],
 ['Modifications and progressions','Each Part 7 exercise; 11.5 p432','ok',''],
 ['Hands-on adjustments with consent','2.8 p50; 9.3 p386','upd','Add a “where not to touch” list and three worked adjustment examples.'],
 ['Verbal cueing, P.E.A.C.E. R&R','Part 9 pp380–396','ok',''],
 ['Safety and contraindications','Part 8 pp352–377','upd','Add pregnancy stop signs (ACOG 804) and joint-replacement precautions in one table; confirm CPR/first-aid policy (11.3).'],
 ['Ethics and professional conduct','10.2 p405; 8.19 p375','upd','BFA examines ethics: add confidentiality, consent for photos and social media, and honest representation of credentials.'],
 ['Practice teaching','10.4 p407; 10.7–10.8 pp411–414','upd','Graduation currently asks for three practice classes and two observation hours. Update to the 100-hour model: 10 observation hours, 15 personal practice, 15 practice teaching and mentorship, two supervised classes.'],
 ['Class experience; presence and professionalism','2.1–2.7 pp40–49; 9.5 p390; 10.1–10.3 pp404–406','ok',''],
 ['Written and practical exams','10.6 p410; 10.7 pp411–414','upd','Practical rubric currently 8 rows /24. Add the six BFA categories scored 1–5 (pass 3+), as in the platform rubric, and the format checklist.'],
 ['BFA exercise bank (28)','Part 7 pp170–348','upd','27 of 28 present. Add Curtsy. Confirm Mermaid Seat as the side-lying exercise.'],
 ['Stretches after each section','5.10 p139; stretch pages in Part 7','ok','']
];
FH.cert.backend = [
 ['Sign-in and roles','Preview role switcher; no passwords except the soft site gate.','Authentication (for example Supabase Auth, Firebase Auth, Auth0 or Memberstack) with trainee, mentor and admin roles.'],
 ['Trainee records, logs, approvals','Saved in this browser only. An admin on another device cannot see a trainee’s work.','A database (for example Supabase/Postgres or Firebase) for trainees, progress, logs, submissions, scores and sign-offs.'],
 ['File uploads (essays, plans, practical videos)','Paste text or a share link.','File storage (for example Supabase Storage, Firebase Storage or S3) with size limits and private access.'],
 ['Lesson video hosting','Placeholders; uploaded links play when pasted in the filming dashboard and exported.','A video host with privacy controls (for example Vimeo Pro/Business or Mux) and domain-restricted embeds.'],
 ['Exam security','Questions and answer keys are in public site files.','Serve exams and score them on the server; keep keys private; time limits and attempt limits.'],
 ['Email notifications','None.','Transactional email (for example Postmark or Mailchimp Transactional) for submissions, approvals and certificates.'],
 ['Certificates and verification','Printable certificate after sign-off, stored locally.','Stored certificate records and a public verification page by certificate number.'],
 ['Enrollment and payment','Not connected.','Checkout (for example Stripe) linked to enrollment, if training is sold online.']
];
})(window.FH);
