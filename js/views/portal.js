/* Student portal */
(function(FH){
const {esc, route, tag, img} = FH;
const G=(path)=>FH.gate('portal', path);
FH.announcements = [
 {at:'December 2026', t:'Welcome to the flowhouse education preview', b:'Phase One is in development. FlowFormer and flowbarre lessons are drawn from the manuals; proposed lessons are marked as drafts.'},
 {at:'For enrolled students', t:'Your training schedule', b:'Your private training dates and deadlines appear in your program calendar once you are assigned to a cohort.'}
];
const lessonFromKey=(k)=>FH.lessonById[k];

route('#/portal', (p, path) => { const g=G(path); if(g!==null) return g; FH._title='Portal';
  const last=FH.store.get('last',''); const L=lessonFromKey(last);
  const recent=FH.store.get('recent',[]).map(lessonFromKey).filter(Boolean).slice(0,5);
  const card=(id)=>{const C=FH.courses[id], pr=FH.prog.pct(id), nx=C.lessons.find(l=>!FH.prog.done(id+':'+l.id)); return `<div class="card"><p class="eyebrow">${esc(C.full)}</p><p class="h2">${esc(C.name)}<span class="dot">.</span></p><div class="prog mt-s"><div class="bar"><i style="width:${pr.p}%"></i></div><span class="tnum">${pr.d}/${pr.n}</span></div>${nx?`<p class="small mt-s">Next: ${esc(nx.title)}</p>`:''}<div class="row mt-s"><a class="btn btn--sm" href="#/course/${id}">Open course</a>${nx?`<a class="tlink xs" href="#/lesson/${id}/${nx.id}">Next lesson</a>`:''}</div></div>`;};
  return FH.shell('#/portal', FH.ptitle(esc(FH.roles[FH.state.role].label)+' · preview', 'Welcome'+(FH.state.name&&FH.state.name!==FH.roles[FH.state.role].label?', '+esc(FH.state.name):'')+'<span class="dot">.</span>')+
   (L?`<a class="issue" href="#/lesson/${L.course}/${L.id}" style="border-top:1px solid var(--ink);padding-top:1.5rem;margin-bottom:3rem"><div><p class="eyebrow">Continue learning</p><p class="h2 mt-s">${esc(L.title)}<span class="dot">.</span></p><p class="small muted mt-s">${esc(FH.courses[L.course].name)} · Part ${L.part.n} · ${esc(L.part.title)}</p></div><span class="btn">Resume</span></a>`:'')+
   (FH.can('courses')?`<div class="grid g3">${card('flowformer')}${card('flowbarre')}${FH.isPaused('reformer-yin')?'':card('reformer-yin')}</div>`:'')+
   `<div class="grid ${FH.flags.room?'g3':'g2'} mt-l"><div><p class="eyebrow">Recent lessons</p>${recent.length?`<nav class="ltoc mt-s">${recent.map(l=>`<a href="#/lesson/${l.course}/${l.id}"><span class="num">${esc(l.code)}</span><span>${esc(l.title)}</span><span></span></a>`).join('')}</nav>`:'<p class="small muted mt-s">Lessons you open will appear here.</p>'}</div>
    <div><p class="eyebrow">Announcements</p>${FH.announcements.slice(0,2).map(a=>`<div class="mt-s"><p class="xs muted">${esc(a.at)}</p><p class="small"><b>${esc(a.t)}</b></p></div>`).join('')}<a class="tlink xs" href="#/portal/announcements">All announcements</a></div>
    ${FH.flags.room?`<div><p class="eyebrow">The Teacher\u2019s Room</p><p class="small mt-s">${FH.can('room')?'Full access.':'Students see The Monthly Edit. The full Room opens when you graduate.'}</p><a class="btn btn--sm btn--ghost mt-s" href="#/room">Enter the Room</a></div>`:''}</div>
   <div class="grid g4 mt-l">${[['#/library','Movement Library',FH.moves.length+' exercises'],['#/anatomy/home','Anatomy Library','15 chapters'],['#/portal/assessments','Assessments','Checks, quizzes, submissions'],['#/portal/logs','Logs','Observation & teaching']].map(x=>`<a class="card" href="${x[0]}"><p class="h4">${x[1]}</p><p class="xs muted">${x[2]}</p></a>`).join('')}</div>`);
});

route('#/portal/announcements', (p, path) => { const g=G(path); if(g!==null) return g; FH._title='Announcements';
  return FH.shell(path, FH.ptitle('Portal','Announcements<span class="dot">.</span>')+FH.announcements.map(a=>`<div class="chap"><span class="xs muted" style="grid-column:1">${esc(a.at)}</span><div><div class="chap__t">${esc(a.t)}</div><p class="chap__d">${esc(a.b)}</p></div></div>`).join('')); });

route('#/portal/progress', (p, path) => { const g=G(path); if(g!==null) return g; FH._title='Progress';
  const q=FH.store.get('quizHist',[]);
  return FH.shell(path, FH.ptitle('Portal','Progress<span class="dot">.</span>', `<span class="xs muted">${FH.saveNote}</span>`)+Object.values(FH.courses).filter(C=>!(((FH.site.programs||{})[C.id]||{}).soon && !FH.can('admin'))).map(C=>{const pr=FH.prog.pct(C.id); return `<section class="lsec"><div class="row row--between"><h2 class="h3">${esc(C.name)}</h2><span class="h3 tnum">${pr.p}%</span></div><div class="bar mt-s"><i style="width:${pr.p}%"></i></div>
   <div class="tbl-wrap mt"><table class="tbl"><thead><tr><th>Part</th><th>Title</th><th>Complete</th><th></th></tr></thead><tbody>${C.allParts.map(pt=>{const d=pt.lessons.filter(l=>FH.prog.done(C.id+':'+l.id)).length; return `<tr><td class="num">${pt.n}</td><td>${esc(pt.title)}</td><td class="tnum">${d}/${pt.lessons.length}</td><td style="width:30%"><div class="bar"><i style="width:${pt.lessons.length?d/pt.lessons.length*100:0}%"></i></div></td></tr>`;}).join('')}</tbody></table></div></section>`;}).join('')+
   `<section class="lsec"><p class="eyebrow">Quizzes</p><p class="small">${q.length?q.length+' attempts · best '+Math.max(...q.map(x=>Math.round(x.s/x.n*100)))+'%':'No quiz attempts yet.'}</p></section>`); });

route('#/portal/workshops', (p, path) => { const g=G(path); if(g!==null) return g; FH._title='Workshops';
  return FH.shell(path, FH.ptitle('Portal','Workshops<span class="dot">.</span>')+FH.workshops.map(w=>`<div class="chap"><span class="chap__n" style="font-size:1.2rem">${esc(w.fmt)}</span><div><div class="chap__t">${esc(w.t)}</div><p class="chap__d">${esc(w.d)} · ${esc(w.len)}</p></div>${tag('proposed',w.status)}</div>`).join('')+`<p class="xs muted mt">Registration opens when dates are confirmed.</p>`); });

route('#/portal/downloads', (p, path) => { const g=G(path); if(g!==null) return g; FH._title='Manuals & downloads';
  return FH.shell(path, FH.ptitle('Portal','Manuals &amp; downloads<span class="dot">.</span>')+`<div class="note note--proto">Manual PDFs are not published to the open web. They will be downloadable here once secure student accounts are connected. Every lesson already shows the manual page it comes from.</div>
   <div class="tbl-wrap mt"><table class="tbl"><thead><tr><th>Document</th><th>Pages</th><th>Status</th></tr></thead><tbody><tr><td>FlowFormer Method · Instructor Training Manual</td><td>347</td><td>${tag('proto','Secure download pending')}</td></tr><tr><td>flowbarre · Teacher Training Manual (revised edition, December 2026)</td><td>435</td><td>${tag('proto','Secure download pending')}</td></tr>${FH.isPaused('reformer-yin')?'':`<tr><td>Reformer Yin · Teacher Training Manual (print edition)</td><td>230</td><td>${tag('proto','Secure download pending')}</td></tr>`}<tr><td>Observation log template</td><td>—</td><td><a class="tlink" href="#/portal/logs">Use the online log</a></td></tr><tr><td>Class plan template</td><td>—</td><td><a class="tlink" href="#/room/planner">Use the planner</a> (instructors)</td></tr></tbody></table></div>`); });

route('#/portal/notes', (p, path) => { const g=G(path); if(g!==null) return g; FH._title='Notes';
  const N=Object.entries(FH.store.get('notes',{})).sort((a,b)=>b[1].at-a[1].at);
  const link=(k)=>k.startsWith('muscle:')?'#/muscle/'+k.slice(7):k.startsWith('refl:')?'#/lesson/'+k.slice(5).replace(':','/'):'#/lesson/'+k.replace(':','/');
  return FH.shell(path, FH.ptitle('My work','Notes<span class="dot">.</span>', `<button class="btn btn--sm btn--ghost" data-act="notesExport">Export</button>`)+(N.length?N.map(([k,v])=>`<div class="mblock"><h4><a class="mlink" href="${link(k)}">${esc(v.title||k)}</a><br><span class="xs muted">${new Date(v.at).toLocaleString()}</span></h4><div><p style="white-space:pre-line">${esc(v.t)}</p></div></div>`).join(''):'<div class="empty">No notes yet. Every lesson and muscle profile has a notes panel.</div>')); });
FH.acts.notesExport=()=>{ const N=FH.store.get('notes',{}); FH.download('flowhouse-notes.txt', Object.values(N).map(v=>`# ${v.title}\n${v.t}\n`).join('\n')); };

route('#/portal/bookmarks', (p, path) => { const g=G(path); if(g!==null) return g; FH._title='Bookmarks & saved';
  const B=FH.store.get('bookmarks',[]).map(k=>FH.lessonById[k.replace('lesson:','')]).filter(Boolean);
  const E=FH.store.get('savedEx',[]).map(k=>FH.moveById[k.replace('ex:','')]).filter(Boolean);
  const A=FH.store.get('savedAnat',[]).map(k=>FH.muscles[k.split(':')[1]]).filter(Boolean);
  return FH.shell(path, FH.ptitle('My work','Bookmarks &amp; saved<span class="dot">.</span>')+
   `<p class="eyebrow">Bookmarked lessons · ${B.length}</p>${B.length?`<nav class="ltoc mt-s">${B.map(l=>`<a href="#/lesson/${l.course}/${l.id}"><span class="num">${esc(l.code)}</span><span>${esc(l.title)}</span><span class="xs muted">${esc(FH.courses[l.course].name)}</span></a>`).join('')}</nav>`:'<p class="small muted mt-s">None yet.</p>'}
   <p class="eyebrow mt-l">Saved exercises · ${E.length}</p>${E.length?`<div class="exgrid mt-s">${E.map(FH.exCard).join('')}</div>`:'<p class="small muted mt-s">None yet.</p>'}
   <p class="eyebrow mt-l">Saved anatomy · ${A.length}</p>${A.length?`<div class="exgrid mt-s">${A.map(FH.muscleCard).join('')}</div>`:'<p class="small muted mt-s">None yet.</p>'}`); });

/* assessments */
const ASSESS = [
 {id:'ff-kc-anat', c:'flowformer', type:'Knowledge check', t:'Applied anatomy knowledge check', code:'3.10'},
 {id:'ff-kc-safety', c:'flowformer', type:'Knowledge check', t:'Modifications & safety knowledge check', code:'7.8'},
 {id:'ff-written', c:'flowformer', type:'Written assessment', t:'FlowFormer written assessment', code:'12'},
 {id:'ff-practical', c:'flowformer', type:'Practical submission', t:'Teach a 50-minute FlowFormer class', code:'9.3'},
 {id:'ff-assign-plan', c:'flowformer', type:'Assignment', t:'Plan a class using Option C', code:'6.2'},
 {id:'fb-kc-safety', c:'flowbarre', type:'Knowledge check', t:'Modifications & safety knowledge check', code:'8.20'},
 {id:'fb-anat', c:'flowbarre', type:'Written assessment', t:'Anatomy review', code:'10.5'},
 {id:'fb-know', c:'flowbarre', type:'Written assessment', t:'Knowledge assessment', code:'10.6'},
 {id:'fb-practical', c:'flowbarre', type:'Practical submission', t:'Practical assessment & observation', code:'10.7'},
 {id:'fb-assign-plan', c:'flowbarre', type:'Assignment', t:'Your class plans', code:'9.10'},
 {id:'ry-kc-energetics', c:'reformer-yin', type:'Knowledge check', t:'The energetics knowledge check', code:'4.20'},
 {id:'ry-assign-plan', c:'reformer-yin', type:'Assignment', t:'Your class plans', code:'9.11'}
].filter(a => !FH.isPaused(a.c));
route('#/portal/assessments', (p, path) => { const g=G(path); if(g!==null) return g; FH._title='Assessments';
  const subs=FH.store.get('subs',{});
  return FH.shell(path, FH.ptitle('My work','Assessments<span class="dot">.</span>')+`<div class="note note--proto">Preview. Submissions are kept for this visit only and are not sent to a trainer. Grading and instructor feedback need the student-records backend.</div>
   <div class="tbl-wrap mt"><table class="tbl"><thead><tr><th>Course</th><th>Type</th><th>Assessment</th><th>Manual</th><th>Status</th><th></th></tr></thead><tbody>${ASSESS.map(a=>{const s=subs[a.id]; const t=FH.topicsByCode(a.c==='flowformer'?'ff':a.c==='reformer-yin'?'ry':'fb',a.code)[0]; return `<tr><td>${esc(FH.courses[a.c].name)}</td><td>${esc(a.type)}</td><td>${esc(a.t)}</td><td>${t?`<a class="mlink" href="#/lesson/${a.c}/${t.id}">${esc(a.code)}</a>`:esc(a.code)}</td><td>${s?tag('draft','Draft saved'):tag('proto','Not started')}</td><td><button class="tlink xs" data-act="assessOpen" data-id="${a.id}">Open</button></td></tr>`;}).join('')}
   <tr><td>All</td><td>Quiz</td><td>Anatomy quizzes and practice exam</td><td>—</td><td>${FH.store.get('quizHist',[]).length} attempts</td><td><a class="tlink xs" href="#/anatomy/quiz">Open</a></td></tr></tbody></table></div>`); });
FH.acts.assessOpen=(el)=>{ const a=ASSESS.find(x=>x.id===el.dataset.id); const s=FH.store.get('subs',{})[a.id]||{}; const t=FH.topicsByCode(a.c==='flowformer'?'ff':a.c==='reformer-yin'?'ry':'fb',a.code)[0];
  const qs=t&&t.checks&&t.checks.length?t.checks:['Describe your approach in your own words.'];
  FH.modal(`<p class="eyebrow">${esc(a.type)} · ${esc(FH.courses[a.c].name)}</p><h3 class="h3 mt-s">${esc(a.t)}</h3>${/Practical/.test(a.type)?`<p class="small mt">Upload of a video or plan will be available when secure storage is connected. Write a summary of your submission below.</p>`:''}
   <div class="stack mt">${qs.map((q,i)=>`<div class="field"><label>${esc(q)}</label><textarea class="textarea" data-q="${i}">${esc((s.a||[])[i]||'')}</textarea></div>`).join('')}</div><button class="btn btn--sm mt" data-act="assessSave" data-id="${a.id}">Save draft</button>`); };
FH.acts.assessSave=(el)=>{ const subs=FH.store.get('subs',{}); subs[el.dataset.id]={a:[...document.querySelectorAll('#modal textarea')].map(t=>t.value), at:Date.now()}; FH.store.set('subs',subs); FH.acts.closeModal(); FH.rerender(); FH.toast('Draft saved · not submitted'); };

/* logs */
route('#/portal/logs', (p, path) => { const g=G(path); if(g!==null) return g; FH._title='Logs';
  const L=FH.store.get('logs',[]); const hrs=(k)=>L.filter(x=>x.kind===k).reduce((a,x)=>a+(Number(x.hours)||0),0);
  return FH.shell(path, FH.ptitle('My work','Observation &amp; teaching logs<span class="dot">.</span>', `<button class="btn btn--sm btn--ghost" data-act="logsExport">Export CSV</button>`)+
   `<div class="grid g3"><div class="stat"><b>${hrs('Observation')}</b><span>observation hours</span></div><div class="stat"><b>${hrs('Practice teaching')}</b><span>practice-teaching hours</span></div><div class="stat"><b>${FH.tbc(FH.TBC('required hours'))}</b><span>required</span></div></div>
   <form class="grid g4 mt-l" id="logForm" style="align-items:end"><div class="field"><label>Type</label><select class="select" name="kind"><option>Observation</option><option>Practice teaching</option></select></div><div class="field"><label>Date</label><input class="input" type="date" name="date" required></div><div class="field"><label>Course</label><select class="select" name="course"><option>FlowFormer</option><option>flowbarre</option></select></div><div class="field"><label>Hours</label><input class="input" name="hours" inputmode="decimal" value="1" required></div>
   <div class="field" style="grid-column:span 2"><label>Instructor observed / class taught</label><input class="input" name="who"></div><div class="field" style="grid-column:span 2"><label>Notes (see FlowFormer 9.2 How to observe a class)</label><input class="input" name="notes"></div><button class="btn btn--sm" type="submit">Add entry</button></form>
   <div class="tbl-wrap mt-l"><table class="tbl"><thead><tr><th>Date</th><th>Type</th><th>Course</th><th>Hours</th><th>With</th><th>Notes</th><th>Sign-off</th><th></th></tr></thead><tbody>${L.map((x,i)=>`<tr><td>${esc(x.date)}</td><td>${esc(x.kind)}</td><td>${esc(x.course)}</td><td>${esc(x.hours)}</td><td>${esc(x.who)}</td><td>${esc(x.notes)}</td><td>${tag('proto','Trainer sign-off pending')}</td><td><button class="tlink xs" data-act="logDel" data-i="${i}">Remove</button></td></tr>`).join('')||'<tr><td colspan="8" class="muted">No entries yet.</td></tr>'}</tbody></table></div><p class="xs muted mt-s">${FH.saveNote}. Trainer sign-off needs the student-records backend.</p>`); });
document.addEventListener('submit', (e)=>{ if(e.target.id==='logForm'){ e.preventDefault(); const f=Object.fromEntries(new FormData(e.target)); const L=FH.store.get('logs',[]); L.unshift(f); FH.store.set('logs',L); FH.rerender(); FH.toast('Log entry added'); }});
FH.acts.logDel=(el)=>{ const L=FH.store.get('logs',[]); L.splice(el.dataset.i,1); FH.store.set('logs',L); FH.rerender(); };
FH.acts.logsExport=()=>{ const L=FH.store.get('logs',[]); FH.download('flowhouse-logs.csv', FH.csv([['date','type','course','hours','with','notes'],...L.map(x=>[x.date,x.kind,x.course,x.hours,x.who,x.notes])]),'text/csv'); };

route('#/portal/feedback', (p, path) => { const g=G(path); if(g!==null) return g; FH._title='Instructor feedback';
  const s=FH.mentorSample;
  return FH.shell(path, FH.ptitle('My work','Instructor feedback<span class="dot">.</span>')+`<div class="note note--proto">Trainer feedback will appear here after observed and practice-teaching sessions. The example below shows the format.</div>
   <section class="lsec"><p class="eyebrow">${esc(s.who)}</p><div class="feedback3 mt"><div><p class="h4">Three things you did beautifully</p><ol class="mt-s">${s.well.map(x=>`<li><span>${esc(x)}</span></li>`).join('')}</ol></div><div><p class="h4">Three things to continue developing</p><ol class="mt-s">${s.grow.map(x=>`<li><span>${esc(x)}</span></li>`).join('')}</ol></div></div></section>`); });

route('#/portal/certificates', (p, path) => { const g=G(path); if(g!==null) return g; FH._title='Certificates';
  return FH.shell(path, FH.ptitle('My work','Certificates<span class="dot">.</span>')+`<div class="note note--proto">Certificates are issued by Flowhouse once all completion requirements are signed off. Issuing needs verified student records, so this is a design preview only and does not certify anything.</div>
   <div class="mt-l" style="max-width:760px;aspect-ratio:1.414;background:var(--paper);border:1px solid var(--rule);padding:3rem;display:flex;flex-direction:column;justify-content:space-between;position:relative"><span style="position:absolute;top:1rem;right:1rem" class="tag tag--draft">Sample · not valid</span><div><p class="lockup">flowhouse <em>education</em><span class="dot">.</span></p></div><div><p class="eyebrow">Certificate of completion</p><p class="h1 mt-s">${esc(FH.state.name||'Student name')}</p><p class="lead mt-s">has completed FlowFormer Instructor Training.</p></div><div class="row row--between xs muted"><span>Date ${FH.tbc(FH.TBC('date'))}</span><span>Samantha Ghabra, Founder</span></div></div>`); });

route('#/portal/profile', (p, path) => { const g=G(path); if(g!==null) return g; FH._title='Profile';
  return FH.shell(path, FH.ptitle('My work','Profile<span class="dot">.</span>')+`<div style="max-width:560px" class="stack"><div class="field"><label>Display name</label><input class="input" value="${esc(FH.state.name)}" data-change="profName"></div><div class="field"><label>Role (preview)</label><input class="input" value="${esc(FH.roles[FH.state.role].label)}" disabled></div>
   <p class="small muted">Email, password and billing details are not collected in the preview.</p>
   <div class="row"><button class="btn btn--sm btn--ghost" data-act="dataExport">Export my data</button><label class="btn btn--sm btn--ghost">Import<input type="file" accept="application/json" data-change="dataImport" hidden></label><button class="btn btn--sm btn--ghost" data-act="dataClear">Clear my data</button></div></div>`); });
FH.changes.profName=(el)=>{ FH.setRole(FH.state.role, el.value); FH.toast('Name updated'); };
FH.acts.dataExport=()=>{ const o={}; FH.store.keys().forEach(k=>o[k]=FH.store.get(k)); FH.download('flowhouse-education-data.json', JSON.stringify(o,null,2),'application/json'); };
FH.changes.dataImport=(el)=>{ const f=el.files[0]; if(!f) return; f.text().then(t=>{ try{ const o=JSON.parse(t); Object.entries(o).forEach(([k,v])=>FH.store.set(k,v)); FH.toast('Imported'); FH.render(); }catch(e){ FH.toast('That file could not be read'); } }); };
FH.acts.dataClear=()=>{ FH.store.keys().filter(k=>!['role','name'].includes(k)).forEach(k=>FH.store.set(k, Array.isArray(FH.store.get(k))?[]:{})); FH.toast('Cleared'); FH.render(); };
})(window.FH);
