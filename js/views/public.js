/* Public pages */
(function(FH){
const {esc, tbc, img, route} = FH;
const S = FH.site;

route('#/', () => {
  FH._title = 'The art, science & practice of movement';
  const ffN = FH.courses.flowformer.lessons.length, fbN = FH.courses.flowbarre.lessons.length;
  const t = FH.topicsByCode('ff','2.4')[0];
  const prin = t ? t.blocks.filter(b=>b.h && b.p.length && !/^(at a glance|why|in practice|summary)/i.test(b.h)).map(b=>b.h).filter(h=>/^\d/.test(h)).map(h=>h.replace(/^\d+\s*[\u00b7.:-]\s*/,'')).slice(0,6) : [];
  const D = S.divisions, flag = D[0];
  const ed = FH.monthlyEdit[0];
  return `
  <section class="ta-hero">
    <img src="img/ex-ed/runners-lunge.jpg" alt="A client in a runner\u2019s lunge on the FlowFormer" class="ta-hero__img">
    <div class="ta-hero__in"><h1>flowhouse education.</h1><p>The art, science &amp; practice of movement.</p></div>
    <div class="ta-hero__cta"><a href="#/training" class="btn">Explore Teacher Training</a><a href="#/philosophy" class="btn btn--frost">Our Philosophy</a></div>
  </section>

  <section class="sec"><div class="wrap oh-split">
    <p class="eyebrow">Introducing</p>
    <div>
      <p class="oh-quote">An education for teachers who believe movement should be precise, intentional and deeply human.</p>
      <div class="grid g2 mt-l" style="gap:2rem">${S.about.paras.map(p=>`<p class="muted">${esc(p)}</p>`).join('')}</div>
      <div class="hero__meta oh-meta"><div><b>04</b>divisions</div><div><b>${FH.moves.length}</b>exercises in one library</div><div><b>15</b>anatomy chapters</div><div><b>${ffN+fbN}</b>lessons across two trainings</div></div>
    </div>
  </div></section>

  <section class="sec sec--soft" id="philosophy"><div class="wrap">
    <div class="oh-head"><div><p class="eyebrow">Our educational philosophy</p><h2 class="h1 mt-s">${esc(S.philosophy.lede)}</h2></div><a class="btn btn--ghost" href="#/philosophy">Our Philosophy</a></div>
    <div class="values mt-l">${S.values.map(v=>`<div><h3>${v.k}</h3><p>${esc(v.d)}</p></div>`).join('')}</div>
    <p class="small muted mt">${esc(S.valuesNote)}</p>
  </div></section>

  <section class="ta-split" id="method">
    <div class="ta-split__img"><img src="img/photo/tezza-4146.jpg" alt="An instructor guiding a client on the FlowFormer" loading="lazy"></div>
    <div class="ta-split__t oh-center"><div>
      <p class="eyebrow">The FlowFormer Method</p>
      <h2 class="oh-h2 mt-s">${esc(S.programs.flowformer.strap)}</h2>
      <p class="mt">${esc(S.programs.flowformer.philosophy)}</p>
      ${prin.length?`<div class="oh-list">${prin.map((h,i)=>`<div><span>0${i+1}</span>${esc(h)}</div>`).join('')}</div>`:''}
      <a href="#/flowformer" class="btn mt">Study the method</a>
    </div></div>
  </section>

  <section class="sec sec--teal"><div class="wrap">
    <div class="oh-head"><div><p class="eyebrow">Phase One</p><h2 class="h1 mt-s">Four divisions.<br><span class="soft">One standard.</span></h2></div><a href="#/training" class="btn btn--ghost-light">Teacher Training</a></div>
    <a href="${flag.route}" class="oh-flag">
      ${img(flag.img, flag.imgAlt, '', 'ph--43')}
      <div><p class="eyebrow">${flag.n} · ${esc(flag.kicker)}</p><h3>${esc(S.programs.flowformer.full)}</h3><p>${esc(flag.d)}</p><span class="tlink arrow">Enter FlowFormer</span></div>
    </a>
    <div class="grid g3 oh-tiles">${D.slice(1).map(d=>`<a href="${d.route}" class="oh-tile">${img(d.img, d.imgAlt, '', 'ph--43', d.id!=='anatomy')}<p class="eyebrow">${d.n} · ${esc(d.kicker)}</p><h4>${esc(d.name)}</h4><p>${esc(d.d)}</p></a>`).join('')}</div>
  </div></section>

  <section class="sec"><div class="wrap grid g2" style="align-items:center;gap:clamp(2rem,5vw,5rem)">
    <div class="stack-l">
      <p class="eyebrow">The Teacher\u2019s Room</p>
      <h2 class="h1 mt-s">Never finished.</h2>
      <p class="lead mt">The Monthly Edit, a searchable cue library, sequences, a class planner, workshops, a private journal and mentorship, for every Flowhouse instructor and graduate.</p>
      <div class="oh-list oh-list--rows"><div><span>${esc(ed.no)}</span>${esc(ed.title)}<em>${esc(ed.month)}</em></div><div><span>Library</span>Cues and sequences<em>Searchable</em></div><div><span>Planner</span>Build the class before you teach it<em>Preview</em></div></div>
      <a class="btn mt" href="#/teachers-room">Inside the Room</a>
    </div>
    ${img('img/photo/tezza-1149.jpg','Hands-on teaching on the FlowFormer','','ph--45')}
  </div></section>

  <section class="sec sec--soft"><div class="wrap grid g2" style="align-items:center;gap:clamp(2rem,5vw,5rem)">
    ${img(S.about.founder.img, 'Samantha Ghabra, founder of Flowhouse', '', 'ph--45')}
    <div class="stack-l">
      <p class="eyebrow">A note from the founder</p>
      <p class="oh-quote mt">${FH.tbc(FH.TBC('Founder note (approved wording)'))}</p>
      <p class="mt"><b style="font-size:1.4rem;font-weight:500">${esc(S.about.founder.name)}</b><br><span class="small muted">${esc(S.about.founder.role)}</span></p>
      <a class="tlink arrow mt" style="display:inline-block" href="#/about">About Flowhouse</a>
    </div>
  </div></section>

  <section class="sec" id="faq"><div class="wrap oh-split">
    <div><p class="eyebrow">Questions</p><h2 class="h1 mt-s">Frequently asked.</h2></div>
    <div>${S.faq.slice(0,6).map(q=>`<details class="oh-acc"><summary>${esc(q.q)}</summary><p>${esc(q.a)}</p></details>`).join('')}<a class="tlink arrow mt" style="display:inline-block" href="#/faq">All questions</a></div>
  </div></section>

  <section class="sec sec--teal"><div class="wrap grid g2" style="align-items:end">
    <div><p class="eyebrow">Apply &amp; Enroll</p><h2 class="h1 mt-s">Learn to teach<br><span class="soft">the Flowhouse way.</span></h2></div>
    <div class="stack"><p class="soft">Dates and tuition will be announced. Register your interest and we\u2019ll write to you when the first cohorts open.</p><div class="row row--wrap mt"><a href="#/apply" class="btn btn--light">Apply &amp; Enroll</a><a href="#/login" class="btn btn--ghost-light">Student Login</a></div></div>
  </div></section>`;
});


route('#/philosophy', () => {
  FH._title='Our Philosophy'; const p=S.philosophy;
  return `<section class="hero"><div class="wrap"><p class="eyebrow">Our Philosophy</p><h1 class="h-hero mt">Read the body<span class="dot">.</span><br><span class="it">Teach</span> the person<span class="dot">.</span></h1></div></section>
  <section class="sec--tight"><div class="wrap"><div class="grid g12">
    <div style="grid-column:span 5">${img('img/photo/tezza-1149.jpg','Hands-on teaching on the FlowFormer','','ph--34')}</div>
    <div style="grid-column:span 7" class="stack-l"><p class="lede" style="max-width:none">${esc(p.lede)}</p><div class="body">${p.paras.map(x=>`<p>${esc(x)}</p>`).join('')}</div></div>
  </div></div></section>
  <section class="sec"><div class="wrap"><p class="eyebrow">The values</p><div class="values mt">${S.values.map(v=>`<div><h3>${v.k}</h3><p>${esc(v.d)}</p></div>`).join('')}</div><p class="small muted mt">${esc(S.valuesNote)}</p></div></section>
  <section class="sec sec--paper"><div class="wrap"><p class="eyebrow">How we label knowledge</p><h2 class="h2 mt" style="max-width:22ch">Fact, science, method and preference are not the same thing<span class="dot">.</span></h2>
    <div class="mt-l">${p.kinds.map((k,i)=>`<div class="chap"><span class="chap__n">0${i+1}</span><div><div class="chap__t">${esc(k.k)}</div><p class="chap__d">${esc(k.d)}</p></div>${FH.tag(k.tag,k.k)}</div>`).join('')}</div></div></section>
  <section class="sec"><div class="wrap"><div class="grid g2">
    <div class="card--flat card"><p class="eyebrow">FlowFormer · the six principles</p>${principles('ff')}</div>
    <div class="card--flat card"><p class="eyebrow">flowbarre · the four pillars</p>${principles('fb')}</div>
  </div></div></section>`;
});
function principles(src){
  const t = src==='ff' ? FH.topicsByCode('ff','2.4')[0] : FH.topicsByCode('fb','1.4')[0];
  if(!t) return '';
  const hs = t.blocks.filter(b=>b.h && b.p.length && !/^(at a glance|why|in practice|summary)/i.test(b.h)).slice(0,6);
  return `<p class="lead mt-s">${esc(t.lede)}</p><dl class="kv mt">${hs.map(b=>`<dt>${esc(b.h)}</dt><dd>${esc(b.p[0].t)}</dd>`).join('')}</dl><p class="mt-s">${FH.srcTag(src,t.code,t.page)}</p>`;
}

route('#/training', () => {
  FH._title='Teacher Training';
  const prog=(id)=>{const P=S.programs[id], C=FH.courses[id]; return `<article class="division"><div class="division__img">${img(P.hero,P.heroAlt,'','ph--43')}</div><div>
    <p class="eyebrow">${id==='flowformer'?'01':'02'} · Instructor training</p><h2 class="h1 mt-s">${esc(P.name)}<span class="dot">.</span></h2><p class="lede mt">${esc(P.strap)}</p><p class="body mt">${esc(P.overview)}</p>
    <dl class="kv mt"><dt>Parts</dt><dd>${C.parts.length}${C.appendix?' + appendix':''}</dd><dt>Lessons</dt><dd>${C.lessons.length}</dd><dt>Hours</dt><dd>${tbc(P.hours[P.hours.length-1].v)}</dd><dt>Tuition</dt><dd>${tbc(P.pricing[0].v)}</dd></dl>
    <a class="btn mt" href="#/${id}">View the program</a></div></article>`;};
  return `<section class="hero"><div class="wrap"><p class="eyebrow">Teacher Training</p><h1 class="h-hero mt">Two methods<span class="dot">.</span> One standard<span class="dot">.</span></h1><p class="lede mt">Phase One offers two instructor trainings. Both share the Anatomy Library, the Movement Library and The Teacher\u2019s Room.</p></div></section>
  <section class="sec--tight"><div class="wrap">${prog('flowformer')}${prog('flowbarre')}</div></section>
  <section class="sec sec--paper"><div class="wrap"><p class="eyebrow">How every training works</p><div class="grid g4 mt">${['Online lessons, in chapters','In-studio practical sessions','Observation and practice teaching','Written and practical assessment'].map((x,i)=>`<div class="stat"><b>0${i+1}</b><span>${x}</span></div>`).join('')}</div></div></section>`;
});

function programPage(id){
  const P=S.programs[id], C=FH.courses[id];
  FH._title=P.full;
  const secs=[['overview','Overview'],['philosophy','Philosophy'],['who','Who it\u2019s for'],['outcomes','Outcomes'],['curriculum','Curriculum'],['prerequisites','Prerequisites'],['format','Format'],['hours','Hours'],['materials','Materials'],['assessment','Assessment'],['completion','Completion'],['faculty','Faculty'],['pricing','Pricing'],['enroll','Enrollment'],['faq','FAQ']];
  const list=(a)=>`<ul class="list">${a.map(x=>`<li>${tbc(x)}</li>`).join('')}</ul>`;
  const kv=(a)=>`<dl class="kv">${a.map(x=>`<dt>${esc(x.k)}</dt><dd>${tbc(x.v)}</dd>`).join('')}</dl>`;
  const sec=(i,k,t,body)=>`<section class="tp-sec" id="tp-${k}"><header><p class="num">${String(i+1).padStart(2,'0')}</p><h2 class="h3 mt-s">${t}</h2></header><div>${body}</div></section>`;
  const body = {
    overview:`<p class="lead">${esc(P.overview)}</p><p class="mt small muted">Source: ${esc(C.manualName)}. The manual is the source of truth for every lesson.</p>`,
    philosophy:`<p class="body">${esc(P.philosophy)}</p>`+(id==='flowbarre'?`<div class="pillars mt">${['Ballerina','Flow','Beat','Holistic'].map(k=>`<div><h5>${k}</h5></div>`).join('')}</div>`:''),
    who:list(P.who), outcomes:`<ol class="objs">${P.outcomes.map(x=>`<li><span>${esc(x)}</span></li>`).join('')}</ol>`,
    curriculum:C.allParts.map(p=>`<a class="chap" href="#/course/${id}/part/${p.n}"><span class="chap__n">${typeof p.n==='number'?String(p.n).padStart(2,'0'):p.n}</span><div><div class="chap__t">${esc(p.title)}</div><p class="chap__d">${esc(p.intro)}</p></div><span class="xs muted">${p.lessons.length} lessons</span></a>`).join(''),
    prerequisites:list(P.prereq), format:list(P.format), hours:kv(P.hours)+`<p class="xs muted mt-s">Final hours are not set. They will be confirmed before enrollment opens.</p>`, materials:list(P.materials), assessment:list(P.assessment), completion:list(P.completion),
    faculty:`<div class="grid g3">${S.faculty.map(f=>`<div class="card--flat card"><p class="eyebrow">${esc(f.role)}</p><p class="h4">${tbc(f.name)}</p><p class="small">${tbc(f.bio)}</p></div>`).join('')}</div>`,
    pricing:kv(P.pricing)+kv(P.dates).replace('class="kv"','class="kv mt"'),
    enroll:`<p class="body">Enrollment is not open yet. Register your interest and you\u2019ll be the first to hear when dates and tuition are confirmed.</p><a class="btn mt" href="#/apply?program=${id}">Register interest</a>`,
    faq:P.faq.map(q=>`<details class="mblock"><summary class="h4" style="cursor:pointer">${esc(q.q)}</summary><p class="mt-s">${esc(q.a)}</p></details>`).join('')
  };
  return `<section class="cover">${`<img src="${P.hero}" alt="${esc(P.heroAlt)}">`}<div class="cover__in"><div class="wrap"><p class="eyebrow" style="color:#e6ded2">Instructor training</p><h1 class="h-hero mt">${esc(P.name)}<span class="dot">.</span></h1><p class="lede mt" style="color:#efe8dd">${esc(P.strap)}</p></div></div></section>
  <nav class="tp-nav" aria-label="On this page"><div class="wrap">${secs.map(([k,t])=>`<a href="#/${id}" data-act="jump" data-to="tp-${k}">${t}</a>`).join('')}</div></nav>
  <div class="wrap">${secs.map(([k,t],i)=>sec(i,k,t,body[k])).join('')}</div>
  <section class="sec sec--paper"><div class="wrap row row--between row--wrap"><h2 class="h2">Begin with Part One<span class="dot">.</span></h2><div class="row"><a class="btn" href="#/apply?program=${id}">Apply &amp; Enroll</a><a class="btn btn--ghost" href="#/course/${id}">Preview the course</a></div></div></section>`;
}
FH.acts.jump = (el) => { const t=document.getElementById(el.dataset.to); if(t) t.scrollIntoView({behavior:'smooth'}); };
route('#/flowformer', () => programPage('flowformer'));
route('#/flowbarre', () => programPage('flowbarre'));

route('#/anatomy', () => {
  FH._title='The Anatomy Library';
  return `<section class="hero"><div class="wrap"><div class="hero__grid"><div><p class="eyebrow">03 · The Anatomy Library</p><h1 class="h-hero mt">Anatomy<span class="dot">,</span> <span class="it">applied</span><span class="dot">.</span></h1></div><p class="lede">Fifteen chapters written for movement teachers, with interactive body maps, ${FH.muscleList.length} muscle profiles, flashcards, quizzes and a glossary.</p></div></div></section>
  <section class="sec--tight"><div class="wrap"><figure class="plate">${`<img src="img/anat/map-muscles.jpg" alt="Anterior and posterior views of the superficial muscles" loading="lazy">`}</figure><p class="cap">${esc(FH.anatCredit)}</p></div></section>
  <section class="sec"><div class="wrap"><p class="eyebrow eyebrow--ink">Contents</p><div class="mt">${FH.anatomyChapters.map(c=>`<a class="chap" href="#/anatomy/ch/${c.n}"><span class="chap__n">${String(c.n).padStart(2,'0')}</span><div><div class="chap__t">${esc(c.title)}</div><p class="chap__d">${esc(c.d)}</p></div>${c.applied?FH.tag('proposed','Proposed draft'):''}</a>`).join('')}</div>
  <div class="note mt-l"><b>Accuracy first.</b> Anatomy plates come from open-licensed 3D models (BodyParts3D and Z-Anatomy) with their attribution kept. We never use AI-generated anatomy as educational reference. New anatomy, clinical and safety material stays a draft until it has been reviewed.</div>
  <div class="row mt"><a class="btn" href="${FH.can('anatomy')?'#/anatomy/home':'#/login?next=%23%2Fanatomy%2Fhome'}">Enter the library</a><a class="btn btn--ghost" href="#/bibliography">Bibliography</a></div></div></section>`;
});

route('#/teachers-room', () => {
  FH._title='The Teacher\u2019s Room';
  const items=[['The Monthly Edit','A themed issue each month, with an archive.'],['Teaching Studio','Short films on the craft of teaching.'],['Cue Library','Searchable cues from both manuals, with saved collections.'],['Hands-On Adjustments','Consent-led tactile cues, exercise by exercise.'],['Sequence Library','Sample classes and blocks from the manuals.'],['Class Planner','Build, time, reorder, save, duplicate and print classes.'],['Workshop Library','Recorded and upcoming workshops.'],['Instructor Journal','A private journal with prompts.'],['Feedback & Mentorship','Three things you did beautifully. Three things to continue developing.'],['Instructor Handbook','For Flowhouse employees only.'],['Community','A moderated space for instructors and graduates.']];
  return `<section class="hero"><div class="wrap"><div class="hero__grid"><div><p class="eyebrow">04 · The Teacher\u2019s Room</p><h1 class="h-hero mt">The Teacher\u2019s <span class="it">Room</span><span class="dot">.</span></h1></div><p class="lede">A private publication for thoughtful movement professionals.</p></div></div></section>
  <section class="sec--tight"><div class="wrap"><div class="grid g3">${['tr-notebook','tr-books','tr-workshop'].map(k=>img('img/ed/'+k+'.jpg','Teacher\u2019s Room editorial image','','ph--34')).join('')}</div><p class="cap">Editorial imagery, decorative only.</p></div></section>
  <section class="sec"><div class="wrap">${items.map((x,i)=>`<div class="chap"><span class="chap__n">${String(i+1).padStart(2,'0')}</span><div><div class="chap__t">${x[0]}</div><p class="chap__d">${x[1]}</p></div></div>`).join('')}
  <p class="mt body small muted">Open to Flowhouse instructors and program graduates. Students in training see The Monthly Edit.</p><a class="btn mt" href="${FH.state.role==='visitor'?'#/login?next=%23%2Froom':'#/room'}">Enter the Room</a></div></section>`;
});

route('#/about', () => { FH._title='About'; const a=S.about;
  return `<section class="hero"><div class="wrap"><p class="eyebrow">About</p><h1 class="h-hero mt">Flowhouse<span class="dot">,</span> <span class="it">Rehoboth Beach</span><span class="dot">.</span></h1></div></section>
  <section class="sec--tight"><div class="wrap">${img('img/photo/studio-real-wide.jpg','The Flowhouse studio with FlowFormers','','ph--21')}</div></section>
  <section class="sec"><div class="wrap"><div class="grid g12"><div style="grid-column:span 7"><p class="lede" style="max-width:none">${esc(a.lede)}</p><div class="body mt">${a.paras.map(p=>`<p>${esc(p)}</p>`).join('')}</div><a class="tlink arrow mt" style="display:inline-block" href="${S.studioUrl}" target="_blank" rel="noopener">Visit flowhouserb.com</a></div>
  <div style="grid-column:span 5">${img(a.founder.img,'Samantha Ghabra, founder of Flowhouse','','ph--45')}<p class="cap"><b>${esc(a.founder.name)}</b>${esc(a.founder.role)}</p><p class="small mt-s">${tbc(a.founder.bio)}</p></div></div></div></section>
  <section class="sec sec--paper"><div class="wrap"><p class="eyebrow">Faculty</p><div class="grid g3 mt">${S.faculty.map(f=>`<div class="card--flat card"><p class="eyebrow">${esc(f.role)}</p><p class="h4">${tbc(f.name)}</p><p class="small">${tbc(f.bio)}</p></div>`).join('')}</div></div></section>`;
});

route('#/faq', () => { FH._title='Frequently Asked Questions';
  return `<section class="hero"><div class="wrap wrap--narrow"><p class="eyebrow">Frequently Asked Questions</p><h1 class="h1 mt">Questions<span class="dot">,</span> <span class="it">answered</span><span class="dot">.</span></h1></div></section>
  <section class="sec--tight"><div class="wrap wrap--narrow">${S.faq.map((q,i)=>`<details class="chap" ${i===0?'open':''}><summary class="chap__t" style="cursor:pointer;grid-column:1/-1">${esc(q.q)}</summary><p class="body mt-s" style="grid-column:1/-1">${esc(q.a)}</p></details>`).join('')}</div></section><div class="sec--tight"></div>`;
});

route('#/apply', () => { FH._title='Apply & Enroll'; const q=FH.query();
  return `<section class="hero"><div class="wrap"><p class="eyebrow">Apply &amp; Enroll</p><h1 class="h-hero mt">Begin<span class="dot">.</span></h1></div></section>
  <section class="sec--tight"><div class="wrap"><div class="grid g12">
   <div style="grid-column:span 5"><ol class="objs">${S.apply.steps.map(s=>`<li><span>${esc(s)}</span></li>`).join('')}</ol><div class="note note--proto mt-l">${esc(S.apply.note)}</div></div>
   <form style="grid-column:span 7" class="stack" id="applyForm" data-act-submit="apply">
     <div class="field"><label for="ap-prog">Program</label><select id="ap-prog" class="select" name="program"><option value="flowformer" ${q.program==='flowformer'?'selected':''}>FlowFormer Instructor Training</option><option value="flowbarre" ${q.program==='flowbarre'?'selected':''}>flowbarre Teacher Training</option><option value="both">Both</option></select></div>
     <div class="grid g2"><div class="field"><label for="ap-name">Name</label><input id="ap-name" class="input" name="name" required autocomplete="name"></div><div class="field"><label for="ap-email">Email</label><input id="ap-email" class="input" name="email" type="email" required autocomplete="email"></div></div>
     <div class="field"><label for="ap-exp">Movement and teaching experience</label><textarea id="ap-exp" class="textarea" name="exp"></textarea></div>
     <div class="field"><label for="ap-why">Why flowhouse education?</label><textarea id="ap-why" class="textarea" name="why"></textarea></div>
     <button class="btn" type="submit">Open as email</button><p class="xs muted">Opens your email app with your answers. Nothing is stored or sent from this site. The receiving address is a placeholder until it is confirmed.</p>
   </form></div></div></section><div class="sec--tight"></div>`;
});
document.addEventListener('submit', (e) => {
  if (e.target.id==='applyForm') { e.preventDefault(); const f=new FormData(e.target);
    const body=`Program: ${f.get('program')}\nName: ${f.get('name')}\nEmail: ${f.get('email')}\n\nExperience:\n${f.get('exp')}\n\nWhy:\n${f.get('why')}`;
    location.href='mailto:?subject='+encodeURIComponent('flowhouse education: application interest')+'&body='+encodeURIComponent(body); FH.toast('Opening your email app'); }
});

route('#/login', () => { FH._title='Student Login'; const next=FH.query().next||'#/portal';
  return `<section class="sec"><div class="wrap wrap--narrow"><p class="eyebrow">Student Login</p><h1 class="h1 mt">Welcome back<span class="dot">.</span></h1>
  <div class="note note--proto mt"><b>Preview sign-in.</b> Secure authentication is not connected yet, so there is no password. Choose a role to preview what each person will see. Your progress, notes and plans are ${FH.persistent?'kept for this visit only':'kept for this visit only'}.</div>
  <div class="grid g2 mt-l">${Object.entries(FH.roles).filter(([k])=>k!=='visitor').map(([k,v])=>`<button class="card" data-act="login" data-role="${k}" data-next="${esc(next)}" style="text-align:left"><p class="eyebrow">Preview as</p><p class="h3">${v.label}</p><p class="small muted">${v.d}</p></button>`).join('')}</div></div></section>`;
});
FH.acts.login = (el) => { FH.setRole(el.dataset.role); location.hash = el.dataset.next || '#/portal'; FH.toast('Previewing as '+FH.roles[el.dataset.role].label); };

route('#/system', () => { FH._title='What works today'; return `<section class="sec"><div class="wrap wrap--narrow"><p class="eyebrow">System status</p><h1 class="h1 mt">What works today<span class="dot">.</span></h1>${FH.systemTable()}</div></section>`; });
FH.systemTable = () => {
  const rows=[
   ['All public pages, navigation and program information','Functional','Editable placeholders mark anything not yet confirmed'],
   ['Course lessons, manual content, mark complete, notes, bookmarks','Functional','Kept for this visit only'],
   ['Movement Library: search, 10 filters, muscle links','Functional',''],
   ['Anatomy Library: chapters, body maps, muscle profiles, glossary, flashcards, quizzes','Functional','Quiz scores kept for this visit only'],
   ['Class planner, journal, cue collections, observation and teaching logs','Functional','Kept for this visit only, with export'],
   ['Production list and media library','Functional','Kept for this visit only; export CSV/JSON and import JSON'],
   ['Content status and version log','Functional','Kept for this visit only; one editor at a time'],
   ['Sign-in, roles and permissions','Prototype','Preview role switcher. No authentication'],
   ['Student records, submissions, instructor feedback, certificates','Prototype','Shown as previews. No server storage'],
   ['Video hosting and playback','Prototype','Placeholders until videos are filmed and an integration is chosen'],
   ['Enrollment and payments','Not built','Not simulated. Needs a payment provider and backend'],
   ['Community posting and moderation','Prototype','Posts are kept for this visit only']];
  return `<div class="tbl-wrap mt"><table class="tbl"><thead><tr><th>Area</th><th>Status</th><th>Notes</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${r[0]}</td><td>${FH.tag(r[1]==='Functional'?'ok':r[1]==='Prototype'?'proto':'draft',r[1])}</td><td class="muted">${r[2]}</td></tr>`).join('')}</tbody></table></div>`;
};

route('#/bibliography', () => { FH._title='Bibliography';
  const refs=(FH.fbReferences||[]);
  return `<section class="sec"><div class="wrap wrap--narrow"><p class="eyebrow">Bibliography</p><h1 class="h1 mt">Sources<span class="dot">.</span></h1>
  <p class="body mt">The two Flowhouse manuals are the source of truth for the method. General anatomy and safety guidance is checked against the references below.</p>
  <h2 class="h3 mt-l">Flowhouse manuals</h2><ul class="list mt-s"><li>FlowFormer Method · Instructor Training Manual. Flowhouse.</li><li>flowbarre · Teacher Training Manual, v8. Flowhouse.</li></ul>
  <h2 class="h3 mt-l">References from the flowbarre manual (11.2)</h2><dl class="kv mt-s">${refs.map(r=>`<dt>${esc(r.group)}</dt><dd>${esc(r.t)}</dd>`).join('')}</dl>
  <h2 class="h3 mt-l">Platform references</h2><ul class="list mt-s"><li><a class="mlink" href="https://openstax.org/details/books/anatomy-and-physiology-2e" target="_blank" rel="noopener">Betts, J. G. et al. Anatomy and Physiology 2e. OpenStax, 2022. CC BY 4.0.</a></li>${FH.anatomyChapters.flatMap(c=>c.ref).filter((r,i,a)=>a.findIndex(x=>x.u===r.u)===i).map(r=>`<li><a class="mlink" href="${r.u}" target="_blank" rel="noopener">${esc(r.t)}</a></li>`).join('')}</ul>
  <h2 class="h3 mt-l">Image credits</h2><p class="small mt-s">${esc(FH.anatCredit)}</p></div></section>`;
});
})(window.FH);
