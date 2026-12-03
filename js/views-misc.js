(function(){
const FH=window.FH, v=FH.v, esc=FH.esc;
const announcements = ()=> (FH.s.announcements||[]).concat(FH.team.announcements);
const certTitle = c => c.title || (FH.course(c.course)||{}).title;

/* ---------- Instructor Dashboard ---------- */
/* dashboard-only editorial photography: seamless-backdrop versions of library photos */
const DASH_ED=['twisted-plank-to-pike','side-plank','floor-lunge','kneeling-crunch','mermaid-release','facing-front-serve-a-tray'];
const edPhoto = src => { const m=/img\/ex\/([a-z0-9-]+)\.jpg/.exec(src||''); return m&&DASH_ED.includes(m[1]) ? 'img/ex-ed/'+m[1]+'.jpg' : src; };
const dashImg = c => c.id==='continuing' ? 'img/site/ed-tezza-0754.jpg' : c.image;
v.dashboard = ()=>{
  FH._title='Dashboard';
  const s=FH.s, hr=new Date().getHours(), greet= hr<12?'Good morning':hr<18?'Good afternoon':'Good evening';
  const en=s.enrolled.map(FH.course).filter(Boolean);
  const main=en.find(c=>FH.progress(c.id).pct<100)||en[0];
  const nid=FH.nextLesson(main.id), nL=FH.lessons[nid], nch=main.chapters[nL.ch], mp=FH.progress(main.id);
  const recent=['flowformer-6-4','flowformer-7-3','anatomy-2-1','flowformer-8-2'].map(id=>FH.lessons[id]).filter(Boolean);
  const completed=en.filter(c=>FH.progress(c.id).pct===100);
  const ann=announcements().slice(0,3);
  const ws=FH.workshops.slice(0,3);
  return `<section class="sec sec--tight"><div class="wrap">
    <div class="dash-hello between" style="align-items:end;flex-wrap:wrap;gap:1.5rem"><div><p class="eyebrow">${new Date().toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'})}</p><h1>${greet}, <span class="serif ox">${esc(s.user.name)}.</span></h1></div><p class="muted" style="max-width:38ch">${esc(nch.t)} is next. ${s.saved.length} saved exercises, ${s.plans.length} class plans, ${FH.ceHours()} CE hours this year.</p></div>
    ${FH.sampleNote('Progress, plans and CE hours throughout the dashboard are sample data for a demo instructor.')}
  </div></section>
  <section class="sec sec--tight" style="padding-top:0"><div class="wrap">
    <div class="continue tone tone--${main.tone}"><a href="#/learn/${main.id}/${nid}" class="ph-img" style="display:block"><img src="${edPhoto((FH.allExercises[(nL.ch*7)%FH.allExercises.length]||{}).photo)||main.image}" alt=""></a>
    <div class="stack"><p class="eyebrow"><span class="tone-mark"></span>Continue learning</p><h2 style="font-size:clamp(1.8rem,1.3rem + 2vw,2.8rem)">${esc(nL.title)}</h2><p class="muted">${esc(main.title)} · Chapter ${String(nL.ch+1).padStart(2,'0')} · ${esc(nch.t)} · ${nL.min} min</p><p>${esc(nL.desc)}</p>
    <div style="max-width:420px"><div class="between"><span class="small">${mp.done} of ${mp.total} lessons</span><span class="pct">${mp.pct}%</span></div>${FH.progBar(mp.pct,true)}</div>
    <div class="row"><a href="#/learn/${main.id}/${nid}" class="btn btn--ink">Resume lesson</a><a href="#/academy/${main.id}" class="link">Course overview</a></div></div></div>
  </div></section>
  <section class="sec sec--tight"><div class="wrap">
    <div class="panel__h"><h3>Enrolled programs</h3><a href="#/academy" class="link small">The Academy</a></div>
    <div class="g4">${en.map(c=>{ const p=FH.progress(c.id); return `<a href="#/academy/${c.id}" class="prog-card tone tone--${c.tone}"><img src="${dashImg(c)}" alt="" loading="lazy"><p class="eyebrow">${c.code}</p><h3>${esc(c.short)}</h3><div style="margin:.8rem 0 .4rem">${FH.progBar(p.pct)}</div><p class="small muted">${p.pct===100?'Complete':p.pct+'% · '+p.done+' of '+p.total}</p></a>`; }).join('')}</div>
  </div></section>
  <section class="sec sec--tight"><div class="wrap g3" style="gap:clamp(2rem,4vw,3.5rem)">
    <div class="panel"><div class="panel__h"><h3>Announcements</h3><a href="#/team" class="link small">Team Hub</a></div>${ann.map(a=>`<div style="padding:.8rem 0;border-bottom:1px solid var(--line)"><p class="tiny muted">${esc(a.date)}${a.pin?' · Pinned':''}</p><p style="font-weight:500;margin:.2rem 0">${esc(a.title)}</p><p class="small muted">${esc(a.body)}</p></div>`).join('')}</div>
    <div class="panel"><div class="panel__h"><h3>Upcoming workshops</h3><a href="#/ce#calendar" class="link small">Calendar</a></div>${ws.map(w=>`<div class="li" style="grid-template-columns:4.2rem 1fr;padding:.8rem 0"><span class="li__n">${new Date(w.date+'T12:00').toLocaleDateString('en-US',{month:'short',day:'numeric'})}</span><span><span class="li__t" style="font-size:.95rem">${esc(w.title)}</span><span class="li__d" style="display:block">${esc(w.where)} · ${w.hours} CE h</span></span></div>`).join('')}</div>
    <div class="panel"><div class="panel__h"><h3>Progress</h3><a href="#/account" class="link small">Account</a></div><div class="g2" style="gap:1.4rem"><div><p class="stat">${Object.keys(FH.s.done).length}</p><p class="small muted">lessons complete</p></div><div><p class="stat">${FH.ceHours()}</p><p class="small muted">CE hours of 12</p></div><div><p class="stat">${FH.s.certs.length}</p><p class="small muted">certificates</p></div><div><p class="stat">${FH.s.bookmarks.length}</p><p class="small muted">bookmarks</p></div></div></div>
  </div></section>
  <section class="sec sec--tight"><div class="wrap">
    <div class="panel__h"><h3>Recently added lessons</h3><span class="small muted">New this month</span></div>
    <div class="list">${recent.map(L=>`<a href="#/learn/${L.course}/${L.id}" class="li" style="grid-template-columns:1fr auto"><span><span class="li__t">${esc(L.title)}</span><span class="li__d" style="display:block">${esc(FH.course(L.course).title)} · Chapter ${L.ch+1}</span></span><span class="li__m">${L.min} min</span></a>`).join('')}</div>
  </div></section>
  <section class="sec sec--tight"><div class="wrap">
    <div class="panel__h"><h3>Saved exercises</h3><a href="#/library" class="link small">Movement Library</a></div>
    <div class="ex-grid two-m" style="grid-template-columns:repeat(auto-fill,minmax(180px,1fr))">${s.saved.slice(0,6).map(id=>FH.exById[id]).filter(Boolean).map(e=>FH.exCard(Object.assign({},e,{photo:edPhoto(e.photo)}))).join('')||'<p class="muted">Save exercises from the Movement Library to see them here.</p>'}</div>
  </div></section>
  <section class="sec sec--tight"><div class="wrap g2" style="gap:clamp(2rem,4vw,3.5rem)">
    <div class="panel"><div class="panel__h"><h3>Saved sequences</h3><a href="#/programming" class="link small">Programming Room</a></div>${s.plans.slice(0,4).map(p=>{ const m=p.blocks.reduce((a,b)=>a+b.items.reduce((x,i)=>x+Number(i.min||0),0),0); return `<a href="#/programming/plan/${p.id}" class="li" style="grid-template-columns:1fr auto;padding:.8rem 0"><span><span class="li__t" style="font-size:.98rem">${esc(p.name)}</span><span class="li__d" style="display:block">${esc(p.format)}</span></span><span class="li__m">${m} min</span></a>`; }).join('')}<button class="btn btn--ghost btn--sm" style="margin-top:1rem" data-act="newplan">New class plan</button></div>
    <div class="panel"><div class="panel__h"><h3>Personal notes</h3><span class="small muted" id="qsaved">Saved automatically</span></div><textarea class="in" id="quickNote" placeholder="A thought for your next class">${esc(s.quick||'')}</textarea>
      <div style="margin-top:1rem">${Object.entries(s.notes).filter(([k,v])=>FH.lessons[k]&&v).slice(0,3).map(([k,v])=>`<a href="#/learn/${FH.lessons[k].course}/${k}" style="display:block;padding:.7rem 0;border-bottom:1px solid var(--line)"><span class="tiny lbl">${esc(FH.lessons[k].title)}</span><span class="small muted" style="display:block;margin-top:.2rem">${esc(v)}</span></a>`).join('')}</div></div>
  </div></section>
  <section class="sec sec--tight"><div class="wrap g2" style="gap:clamp(2rem,4vw,3.5rem)">
    <div class="panel"><div class="panel__h"><h3>Completed trainings and certificates</h3></div>${FH.s.certs.map(c=>`<a href="#/certificate/${c.course}" class="li" style="grid-template-columns:1fr auto;padding:.8rem 0"><span><span class="li__t" style="font-size:.98rem">${esc(certTitle(c))}</span><span class="li__d" style="display:block">Awarded ${esc(c.date)}</span></span><span class="li__m">View certificate →</span></a>`).join('')}</div>
    <div class="panel"><div class="panel__h"><h3>Recommended for you</h3></div>${[['#/anatomy/the-shoulder-girdle','Anatomy','The shoulder girdle'],['#/learn/flowformer/flowformer-8-1','Lesson','The art of verbal cueing'],['#/journal','Journal','The first thirty seconds'],['#/ce/recommended-reading','Reading','The winter reading list']].map(([h,k,t])=>`<a href="${h}" class="li" style="grid-template-columns:6rem 1fr auto;padding:.8rem 0"><span class="tiny lbl">${k}</span><span class="li__t" style="font-size:.98rem">${t}</span><span class="li__m">→</span></a>`).join('')}</div>
  </div></section>`;
};
document.addEventListener('input', e=>{ if(e.target.id==='quickNote'){ FH.s.quick=e.target.value; FH.save(); const q=document.getElementById('qsaved'); if(q) q.textContent='Saved'; } });

/* ---------- Team Hub ---------- */
v.team = ()=>{
  FH._title='Team Hub'; const t=FH.team; const ann=announcements();
  const days=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
  const covers=FH.s.covers||[{date:'Sat 13 Dec',cls:'9:00 AM flowformer',who:'Shianne',status:'Open'},{date:'Mon 15 Dec',cls:'6:00 AM flowformer',who:'Key',status:'Covered by Sydney'}];
  return `<section class="page-hero"><div class="wrap page-hero--split"><div><p class="eyebrow">Flowhouse Team Hub</p><h1>The team,<br><span class="serif ox">in one place.</span></h1><p class="lead">Announcements, the weekly schedule, covers, studio resources and the people you teach alongside — for the Flowhouse team in Rehoboth Beach.</p></div><div class="ph-img"><img src="img/site/team-hero-2026.jpg" alt="The Flowhouse team"></div></div></section>
  <section class="sec sec--tight"><div class="wrap split">
    <div class="panel"><div class="panel__h"><h3>Announcements</h3></div>${ann.map(a=>`<article style="padding:1.1rem 0;border-bottom:1px solid var(--line)"><p class="tiny muted">${esc(a.date)}${a.pin?' · <span class="ox">Pinned</span>':''}</p><h4 style="margin:.3rem 0">${esc(a.title)}</h4><p class="small muted">${esc(a.body)}</p></article>`).join('')}</div>
    <div class="stack-l"><div class="panel"><div class="panel__h"><h3>This week’s schedule</h3><span class="small muted">Team classes</span></div><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Day</th><th>Time</th><th>Class</th><th>Instructor</th></tr></thead><tbody>${t.schedule.slice().sort((a,b)=>days.indexOf(a[0])-days.indexOf(b[0])).map(r=>`<tr><td><b>${r[0]}</b></td><td class="muted">${r[1]}</td><td>${esc(r[2])}</td><td class="muted">${esc(r[3])}</td></tr>`).join('')}</tbody></table></div>${FH.sampleNote('Sample schedule. Live schedule stays in Mariana Tek.')}</div>
    <div class="panel"><div class="panel__h"><h3>Cover board</h3><button class="btn btn--ghost btn--sm" data-act="cover">Request a cover</button></div>${covers.map((c,i)=>`<div class="li" style="grid-template-columns:1fr auto;padding:.8rem 0"><span><span class="li__t" style="font-size:.98rem">${esc(c.date)} · ${esc(c.cls)}</span><span class="li__d" style="display:block">Requested by ${esc(c.who)}</span></span>${c.status==='Open'?`<button class="btn btn--ink btn--sm" data-act="takecover" data-i="${i}">Take this class</button>`:`<span class="badge badge--done">${esc(c.status)}</span>`}</div>`).join('')}</div></div>
  </div></section>
  <section class="sec sec--soft"><div class="wrap"><div class="sec-head"><h2>Resources.</h2></div><div>${t.resources.map(r=>`<div class="dl"><span><b>${esc(r[0])}</b><br><span class="small muted">${esc(r[1])} · ${esc(r[2])}</span></span><button class="btn btn--ghost btn--sm" data-act="dl">Open</button></div>`).join('')}</div></div></section>
  <section class="sec"><div class="wrap"><div class="sec-head"><h2>The people.</h2></div><div class="g3" style="grid-template-columns:repeat(auto-fill,minmax(200px,1fr))">${t.people.map(p=>`<article><img src="${p[2]}" alt="${esc(p[0])}" loading="lazy" style="aspect-ratio:4/5;object-fit:cover;border-radius:var(--r-md);width:100%"><h4 style="margin:.8rem 0 .2rem">${esc(p[0])}</h4><p class="small muted">${esc(p[1])}</p></article>`).join('')}</div></div></section>`;
};
FH.acts.cover = ()=>FH.modal(`<div class="between"><p class="eyebrow">Request a cover</p><button data-act="closemodal" aria-label="Close" style="font-size:1.5rem">×</button></div><form id="coverForm" class="stack" style="margin-top:1rem"><div class="field"><label for="cvD">Date</label><input class="in" id="cvD" required placeholder="e.g. Fri 19 Dec"></div><div class="field"><label for="cvC">Class</label><input class="in" id="cvC" required placeholder="e.g. 9:00 AM flowbarre"></div><button class="btn btn--ink">Post to the cover board</button></form>`);
FH.acts.takecover = el=>{ const c=FH.s.covers=FH.s.covers||[{date:'Sat 13 Dec',cls:'9:00 AM flowformer',who:'Shianne',status:'Open'},{date:'Mon 15 Dec',cls:'6:00 AM flowformer',who:'Key',status:'Covered by Sydney'}]; c[+el.dataset.i].status='Covered by '+FH.s.user.name; FH.save(); FH.toast('Thank you — the class is yours'); FH.rerender(); };
document.addEventListener('submit', e=>{ if(e.target.id==='coverForm'){ e.preventDefault(); const c=FH.s.covers=FH.s.covers||[{date:'Sat 13 Dec',cls:'9:00 AM flowformer',who:'Shianne',status:'Open'},{date:'Mon 15 Dec',cls:'6:00 AM flowformer',who:'Key',status:'Covered by Sydney'}]; c.unshift({date:cvD.value,cls:cvC.value,who:FH.s.user.name,status:'Open'}); FH.save(); FH.closeModal(); FH.toast('Cover request posted'); FH.rerender(); } });

/* ---------- My Account ---------- */
v.account = ()=>{
  FH._title='My Account'; const u=FH.s.user;
  return `<section class="sec sec--tight"><div class="wrap"><p class="eyebrow">My Account</p><h1 style="margin-bottom:2.4rem">${esc(u.name)}${u.last?' '+esc(u.last):''}.</h1>
  <div class="split">
    <div class="stack"><img src="${u.avatar}" alt="" style="width:160px;aspect-ratio:1;object-fit:cover;border-radius:50%"><dl class="kv" style="margin-top:1rem"><dt>Role</dt><dd>${esc(u.role)}</dd><dt>Instructor since</dt><dd>${esc(u.since)}</dd><dt>Studio</dt><dd>Flowhouse, Rehoboth Beach</dd><dt>Access</dt><dd>${u.admin?'Administrator':'Instructor'}</dd></dl>
      <div class="row" style="margin-top:1.4rem"><button class="btn btn--ghost btn--sm" data-act="logout">Sign out</button><button class="btn btn--ghost btn--sm" data-act="resetdemo">Reset demo data</button></div></div>
    <form id="profileForm" class="stack"><h3>Profile</h3><div class="g2" style="gap:1rem"><div class="field"><label for="pfN">First name</label><input class="in" id="pfN" value="${esc(u.name)}"></div><div class="field"><label for="pfL">Last name</label><input class="in" id="pfL" value="${esc(u.last)}"></div></div><div class="field"><label for="pfE">Email</label><input class="in" id="pfE" type="email" value="${esc(u.email)}"></div><div class="field"><label for="pfB">Teaching bio</label><textarea class="in" id="pfB">${esc(u.bio)}</textarea></div>
      <label class="check"><input type="checkbox" checked> Email me when new continuing education is released</label><label class="check"><input type="checkbox" checked> Email me team announcements</label><button class="btn btn--ink" style="align-self:flex-start">Save profile</button></form>
  </div></div></section>
  <section class="sec sec--soft"><div class="wrap"><div class="sec-head"><h2>Certificates.</h2></div><div class="g3">${FH.s.certs.map(c=>`<a href="#/certificate/${c.course}" class="cert" style="display:block"><p class="lockup" style="font-size:.95rem">flowhouse <span>education.</span></p><h4 style="margin:1.4rem 0 .4rem">${esc(certTitle(c))}</h4><p class="small muted">Awarded ${esc(c.date)}</p><p class="link small" style="margin-top:1rem">View and print →</p></a>`).join('')}</div>${FH.sampleNote('Sample certificates')}</div></section>
  <section class="sec"><div class="wrap"><div class="sec-head"><h2>Training record.</h2></div><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Program</th><th>Status</th><th>Lessons</th><th class="num">Progress</th></tr></thead><tbody>${FH.s.enrolled.map(FH.course).filter(Boolean).map(c=>{ const p=FH.progress(c.id); return `<tr><td><a href="#/academy/${c.id}"><b>${esc(c.title)}</b></a></td><td>${p.pct===100?'<span class="badge badge--done">Complete</span>':'<span class="badge">In progress</span>'}</td><td class="muted">${p.done} of ${p.total}</td><td class="num">${p.pct}%</td></tr>`; }).join('')}</tbody></table></div>
  <div class="sec-head" style="margin-top:3rem"><h3>Continuing education log</h3><a href="#/ce" class="link small">${FH.ceHours()} hours · Continuing Education</a></div><div class="tbl-wrap"><table class="tbl"><tbody>${FH.s.ce.map(c=>`<tr><td class="muted">${esc(c.date)}</td><td>${esc(c.title)}</td><td class="num">${c.hours} h</td></tr>`).join('')}</tbody></table></div></div></section>`;
};
FH.acts.resetdemo = ()=>{ if(!confirm('Reset all demo progress, notes and plans?')) return; FH.reset(); FH.toast('Demo data reset'); FH.go('#/dashboard'); };
document.addEventListener('submit', e=>{ if(e.target.id==='profileForm'){ e.preventDefault(); Object.assign(FH.s.user,{name:pfN.value||'Instructor',last:pfL.value,email:pfE.value,bio:pfB.value}); FH.save(); FH.toast('Profile saved'); FH.rerender(); } });

/* ---------- Administrator Dashboard ---------- */
const STATUSES=['Enrolling','Coming soon','In development','Waitlist','Closed'];
const adm={tab:'courses'};
v.admin = ()=>{
  FH._title='Administrator';
  const tabs=[['courses','Courses'],['review','Content review'],['applications','Applications'],['partners','Partnerships'],['announce','Announcements']];
  const chaps=[]; FH.courses.forEach(c=>c.chapters.forEach(ch=>{ if(ch.review) chaps.push([c,ch]); }));
  const approved=chaps.filter(([c,ch])=>FH.s.approved[ch.id]).length;
  let body='';
  if(adm.tab==='courses') body=`<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Program</th><th>Development status</th><th>Visible</th><th>Chapters</th><th>Lessons</th><th>Next cohort</th></tr></thead><tbody>${FH.courses.map(c=>`<tr><td><a href="#/academy/${c.id}"><b>${esc(c.title)}</b></a><br><span class="tiny muted">${c.code}</span></td><td><select class="in in--sm" data-status="${c.id}" aria-label="Status for ${esc(c.title)}">${STATUSES.concat(STATUSES.includes(c.status)?[]:[c.status]).map(s=>`<option${FH.status(c)===s?' selected':''}>${s}</option>`).join('')}</select></td><td><button class="toggle" role="switch" aria-checked="${FH.isVisible(c)}" data-act="vis" data-id="${c.id}" aria-label="Show ${esc(c.title)}"></button></td><td class="num">${c.chapters.length}</td><td class="num">${c.lessonCount}</td><td class="muted small">${esc(c.next)}</td></tr>`).join('')}</tbody></table></div><p class="small muted" style="margin-top:1rem">Status changes appear immediately across the Academy, homepage and course pages. Hidden programs are removed from public pages.</p>`;
  if(adm.tab==='review') body=`<p class="muted" style="max-width:62ch;margin-bottom:1.4rem">Chapters containing technical instruction, anatomy, safety or assessment content are labeled Draft until approved here. Approving removes the Draft label for that chapter.</p><div class="between" style="margin-bottom:1rem"><span class="small">${approved} of ${chaps.length} chapters approved</span><div style="width:240px">${FH.progBar(Math.round(approved/chaps.length*100))}</div></div><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Chapter</th><th>Program</th><th>Lessons</th><th>Status</th><th></th></tr></thead><tbody>${chaps.map(([c,ch])=>{ const ok=FH.s.approved[ch.id]; return `<tr><td><a href="#/academy/${c.id}/${ch.n}"><b>${String(ch.n).padStart(2,'0')} ${esc(ch.t)}</b></a></td><td class="muted small">${esc(c.short)}</td><td class="num">${ch.l.length}</td><td>${ok?'<span class="badge badge--done">Approved</span>':'<span class="badge badge--draft">Draft</span>'}</td><td><button class="btn ${ok?'btn--ghost':'btn--ink'} btn--sm" data-act="approve" data-id="${ch.id}">${ok?'Return to draft':'Approve'}</button></td></tr>`; }).join('')}</tbody></table></div>`;
  if(adm.tab==='applications') body=`<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Applicant</th><th>Program</th><th>Received</th><th>Status</th></tr></thead><tbody>${FH.s.applications.map((a,i)=>`<tr><td><b>${esc(a.name)}</b>${a.email?`<br><span class="tiny muted">${esc(a.email)}</span>`:''}</td><td class="muted">${esc(a.program)}</td><td class="muted small">${esc(a.date)}</td><td><select class="in in--sm" data-app="${i}" aria-label="Application status">${['New','Interview','Accepted','Waitlist','Declined'].map(s=>`<option${a.status===s?' selected':''}>${s}</option>`).join('')}</select></td></tr>`).join('')}</tbody></table></div>`;
  if(adm.tab==='partners') body=`<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Studio</th><th>Location</th><th>Received</th><th>Status</th></tr></thead><tbody>${FH.s.inquiries.map(a=>`<tr><td><b>${esc(a.studio)}</b>${a.contact?`<br><span class="tiny muted">${esc(a.contact)}</span>`:''}</td><td class="muted">${esc(a.city)}</td><td class="muted small">${esc(a.date)}</td><td><span class="badge">${esc(a.status)}</span></td></tr>`).join('')}</tbody></table></div><p class="small muted" style="margin-top:1rem">Inquiries submitted from the Studio Partnerships page appear here.</p>`;
  if(adm.tab==='announce') body=`<div class="split"><form id="annForm" class="stack"><div class="field"><label for="anT">Title</label><input class="in" id="anT" required></div><div class="field"><label for="anB">Message</label><textarea class="in" id="anB" required></textarea></div><label class="check"><input type="checkbox" id="anP"> Pin to the top of the Team Hub</label><button class="btn btn--ink" style="align-self:flex-start">Publish to the team</button></form><div class="panel"><div class="panel__h"><h3>Published</h3></div>${announcements().map(a=>`<div style="padding:.7rem 0;border-bottom:1px solid var(--line)"><p class="tiny muted">${esc(a.date)}${a.pin?' · Pinned':''}</p><p style="font-weight:500">${esc(a.title)}</p></div>`).join('')}</div></div>`;
  const kpis=[['Active instructors','14'],['Trainees enrolled','9'],['Lessons completed · 30 days','212'],['Avg. CE hours','6.5'],['Applications','3'],['Partner studios','1'],['Chapters approved',`${approved}/${chaps.length}`],['Certificates issued','11']];
  return `<section class="sec sec--tight"><div class="wrap"><p class="eyebrow">Administrator</p><h1 style="margin-bottom:.6rem">Flowhouse Education, <span class="serif ox">behind the scenes.</span></h1><p class="muted" style="max-width:60ch">Manage programs, availability, content approvals, applications, partner studios and team announcements.</p>
  <div class="admin-grid" style="margin:2.4rem 0 .6rem">${kpis.map(([l,n])=>`<div class="panel"><p class="stat">${n}</p><p class="small muted" style="margin-top:.4rem">${l}</p></div>`).join('')}</div>${FH.sampleNote('Sample figures, except chapters approved.')}
  <div class="tabs" role="tablist" style="margin:2.4rem 0 1.6rem">${tabs.map(([k,l])=>`<button class="tab" role="tab" aria-selected="${adm.tab===k}" data-act="admtab" data-t="${k}">${l}</button>`).join('')}</div>
  ${body}</div></section>`;
};
FH.acts.admtab = el=>{ adm.tab=el.dataset.t; FH.rerender(); };
FH.acts.vis = el=>{ const id=el.dataset.id; FH.s.visible[id] = !FH.isVisible(FH.course(id)); FH.save(); FH.toast(FH.s.visible[id]?'Program visible':'Program hidden'); FH.rerender(); };
FH.acts.approve = el=>{ const id=el.dataset.id; if(FH.s.approved[id]) delete FH.s.approved[id]; else FH.s.approved[id]=1; FH.save(); FH.toast(FH.s.approved[id]?'Chapter approved':'Returned to draft'); FH.rerender(); };
document.addEventListener('change', e=>{ const t=e.target;
  if(t.dataset.status){ FH.s.status[t.dataset.status]=t.value; FH.save(); FH.toast('Status updated: '+t.value); }
  if(t.dataset.app!=null){ FH.s.applications[+t.dataset.app].status=t.value; FH.save(); FH.toast('Application updated'); } });
document.addEventListener('submit', e=>{ if(e.target.id==='annForm'){ e.preventDefault(); FH.s.announcements=FH.s.announcements||[]; FH.s.announcements.unshift({date:new Date().toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}),title:anT.value,body:anB.value,pin:anP.checked}); FH.save(); FH.toast('Announcement published'); FH.rerender(); } });
})();
