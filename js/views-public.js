(function(){
const FH=window.FH, v=FH.v, esc=FH.esc;
FH.after=[];

v.home = ()=>{
  const flag = FH.course('flowformer');
  const progs = FH.courses.filter(c=>FH.isVisible(c) && c.id!=='continuing');
  return `
  <section class="hero"><div class="hero__grid">
    <div class="hero__copy">
      <p class="eyebrow">Flowhouse · Rehoboth Beach · Est. 2025</p>
      <h1>flowhouse<br>education.</h1>
      <p class="hero__tag">The art of movement.<br>The practice of teaching.</p>
      <p style="max-width:46ch;color:#d9cfc8">The professional education and teacher training home of the Flowhouse Method — for our own instructors, for teachers in training and for the studios that teach with us.</p>
      <div class="row"><a href="#/apply" class="btn btn--light">Apply for training</a><a href="#/academy" class="btn btn--ghost-light">Explore the Academy</a></div>
    </div>
    <div class="hero__img"><img src="img/site/workout-hero.jpg" alt="An instructor working on the FlowFormer in the Flowhouse studio"></div>
  </div></section>

  <section class="sec"><div class="wrap split">
    <p class="eyebrow">Introducing</p>
    <div class="stack-l">
      <p class="quote">An academy for teachers who believe movement should be precise, intentional and deeply human.</p>
      <div class="g2" style="gap:2rem">
        <p class="muted">Flowhouse Education is the teaching arm of Flowhouse, a contemporary reformer Pilates and barre studio on the Delaware coast. It is where our instructors are trained, where they keep learning, and where we share the Flowhouse Method with teachers and studios beyond Rehoboth Beach.</p>
        <p class="muted">It is not a course you finish and forget. It is a place instructors return to — to revisit a lesson before class, find a new variation, plan next week’s sequence or sit with a single idea about teaching for a while.</p>
      </div>
    </div>
  </div></section>

  <section class="sec sec--soft" id="philosophy"><div class="wrap">
    <div class="sec-head"><div><p class="eyebrow">Our educational philosophy</p><h2 style="margin-top:.8rem">We teach teachers to see.</h2></div><p class="lead" style="max-width:44ch">Exercise lists can be memorized. What makes an instructor exceptional is the ability to see a body, understand it and respond with care. Everything we teach serves that.</p></div>
    <div class="g4">
      ${[['01','Depth before breadth','Fewer exercises, understood completely. Anatomy, mechanics and intention behind every movement.'],['02','Practice is the teacher','Observation, practice teaching and mentorship are built into every program, not added at the end.'],['03','Hospitality is technique','How a client feels in your class is as important as what they do in it. We teach both.'],['04','Learning never ends','Certification is the first chapter. Monthly continuing education keeps every instructor growing.']].map(([n,t,d])=>`<div class="panel"><p class="pct">${n}</p><h4 style="margin:.6rem 0 .5rem">${t}</h4><p class="muted small">${d}</p></div>`).join('')}
    </div>
  </div></section>

  <section class="sec" id="method"><div class="wrap g2" style="align-items:center">
    <div class="ph-img" style="aspect-ratio:4/5"><img src="img/site/flowformer-real-portrait.jpg" alt="The FlowFormer reformer in the Flowhouse studio" loading="lazy"></div>
    <div class="stack-l">
      <p class="eyebrow">The Flowhouse Method</p>
      <h2>Contemporary Pilates, <span class="serif ox">built for strength.</span></h2>
      <p class="lead">The Flowhouse Method blends the precision of Pilates with slow, controlled, strength-focused movement on the FlowFormer — our custom reformer. Classes are intentional, challenging and quietly transformative.</p>
      <div class="list">${['Intentional movement','Breath and control','Alignment under load','Time under tension','Mind–body connection','Genuine hospitality'].map((t,i)=>`<div class="li" style="grid-template-columns:auto 1fr"><span class="li__n">0${i+1}</span><span class="li__t">${t}</span></div>`).join('')}</div>
      <a href="#/academy/flowformer" class="link arrow">Study the method in FlowFormer Teacher Training</a>
    </div>
  </div></section>

  <section class="sec sec--dark"><div class="wrap">
    <div class="sec-head"><div><p class="eyebrow">Teacher training programs</p><h2 style="margin-top:.8rem;color:#f4ebe5">Seven programs.<br><span class="serif" style="color:#e7d3c7">One method.</span></h2></div><a href="#/academy" class="btn btn--ghost-light">View the Academy</a></div>
    <a href="#/academy/flowformer" class="g2" style="align-items:center;margin-bottom:4rem">
      <div class="ph-img"><img src="${flag.image}" alt="" loading="lazy"></div>
      <div class="stack"><p class="eyebrow">The flagship · ${esc(FH.status(flag))} · ${flag.next}</p><h3 style="color:#f4ebe5;font-size:clamp(1.8rem,1.3rem + 2vw,3rem)">${flag.title}</h3><p style="color:#d9cfc8">${flag.tagline}</p><p class="small" style="color:#b8ada6">${flag.chapters.length} chapters · ${flag.lessonCount} lessons · ${flag.hours} hours · ${flag.format}</p><span class="link" style="display:inline-block;margin-top:.6rem">View the program →</span></div>
    </a>
    <div class="g3">${progs.filter(c=>c.id!=='flowformer').map(c=>`<a href="#/academy/${c.id}" class="tile"><div class="ph-img"><img src="${c.image}" alt="" loading="lazy"></div><p class="eyebrow" style="margin-top:1rem">${esc(FH.status(c))}</p><h4 style="color:#f4ebe5">${c.title}</h4><p style="color:#b8ada6">${c.serif} ${c.hours} hours.</p></a>`).join('')}</div>
  </div></section>

  <section class="sec"><div class="wrap g2" style="align-items:center">
    <div class="stack-l">
      <p class="eyebrow">Continuing education</p>
      <h2>Never finished.</h2>
      <p class="lead">Every month brings a new workshop, a recorded team training, an anatomy deep dive or a set of new movement variations. Certified instructors track their hours and build a teaching practice that keeps evolving.</p>
      <div class="list">${FH.ceReleases.slice(0,3).map(r=>`<div class="li"><span class="li__n" style="min-width:6rem">${r.month}</span><span><span class="li__t">${r.theme}</span></span><span class="li__m">${r.items.reduce((a,i)=>a+i[2],0)} CE hrs</span></div>`).join('')}</div>
    </div>
    <div class="ph-img"><img src="img/site/team-hero-2026.jpg" alt="The Flowhouse instructor team" loading="lazy"></div>
  </div></section>

  <section class="sec sec--soft"><div class="wrap g2" style="align-items:center">
    <div class="ph-img"><img src="img/site/studio-real-wide.jpg" alt="The Flowhouse studio" loading="lazy"></div>
    <div class="stack-l">
      <p class="eyebrow">Studio partnerships</p>
      <h2>Bring the method <span class="serif ox">to your studio.</span></h2>
      <p class="lead">We partner with a small number of studios each year to train their teams in the Flowhouse Method, with ongoing continuing education and support after certification.</p>
      <p class="muted">Our first partner studio cohort begins in mid-summer 2027.</p>
      <a href="#/partnerships" class="btn btn--ink" style="align-self:flex-start">Explore partnerships</a>
    </div>
  </div></section>

  <section class="sec"><div class="wrap g2" style="align-items:center">
    <div class="stack-l">
      <p class="eyebrow">A note from the founder</p>
      <p class="quote">“I started Flowhouse because I wanted a studio that felt like a deep breath. Flowhouse Education exists because the instructors are what make that feeling possible.”</p>
      <p class="muted">When I trained my first instructors, I realized how much of what makes a great class is never written down: the pause before a cue, the way you read a tired room, how you make a first-timer feel at home. This academy is my attempt to write it down — and to keep learning alongside every teacher who joins us.</p>
      <p><span class="serif" style="font-size:1.6rem">Sam Ghabra</span><br><span class="small muted">Founder, Flowhouse</span></p>
    </div>
    <div class="ph-img" style="aspect-ratio:4/5"><img src="img/site/founder-sam-2026.jpg" alt="Sam Ghabra, founder of Flowhouse" loading="lazy"></div>
  </div></section>

  <section class="sec sec--soft" id="upcoming"><div class="wrap">
    <div class="sec-head"><div><p class="eyebrow">Upcoming trainings</p><h2 style="margin-top:.8rem">2027 calendar.</h2></div><a href="#/apply" class="btn btn--ink">Apply for training</a></div>
    <div class="list">${[['Jan 16, 2027','The art of the cue','Continuing education · Flowhouse, Rehoboth Beach','Open to certified instructors'],['Spring 2027','FlowBarre Teacher Training intensive','Two-day intensive · Flowhouse, Rehoboth Beach','Applications open'],['Jul 2027','FlowFormer Teacher Training — partner studio cohort','Online academy + in-studio practicum · Partner studio','By partnership'],['Jul 2027','FlowFormer Teacher Training — Flowhouse cohort','Online academy + in-studio practicum · Rehoboth Beach','Applications open'],['Autumn 2027','Reformer Yin Training workshop','One-day workshop · Flowhouse, Rehoboth Beach','Waitlist'],['Late 2027','FlowBarre X Training','In development','Register interest']].map(([d,t,w,s])=>`<div class="li li--stack" style="grid-template-columns:9rem 1fr auto"><span class="li__n" style="font-size:.86rem;color:var(--ink)">${d}</span><span><span class="li__t">${t}</span><span class="li__d" style="display:block">${w}</span></span><span class="badge">${s}</span></div>`).join('')}</div>
    ${FH.sampleNote('Dates are illustrative and editable by the administrator.')}
  </div></section>

  <section class="sec" id="faq"><div class="wrap split">
    <div><p class="eyebrow">Questions</p><h2 style="margin-top:.8rem">Frequently asked.</h2></div>
    <div>${FH.faq.map(([q,a])=>`<details class="acc"><summary>${q}</summary><div class="acc__b"><p>${a}</p></div></details>`).join('')}</div>
  </div></section>

  <section class="sec sec--dark"><div class="wrap g2" style="align-items:end">
    <div><p class="eyebrow">Apply for training</p><h2 style="color:#f4ebe5;margin-top:.8rem">Learn to teach <span class="serif" style="color:#e7d3c7">the Flowhouse way.</span></h2></div>
    <div class="stack"><p style="color:#d9cfc8">Applications for 2027 programs are open. Tell us about your practice and we will be in touch within a week.</p><div class="row"><a href="#/apply" class="btn btn--ox">Apply now</a><a href="#/login" class="btn btn--ghost-light">Instructor login</a></div></div>
  </div></section>`;
};

v.apply = ()=>{ FH._title='Apply';
  const opts = FH.courses.filter(c=>FH.isVisible(c)&&c.id!=='continuing');
  return `<section class="page-hero"><div class="wrap page-hero--split"><div><p class="eyebrow">Apply for training</p><h1>Begin here.</h1><p class="lead">A short application helps us understand your practice and match you with the right program and cohort.</p></div><div class="ph-img"><img src="img/site/tezza-4228.jpg" alt=""></div></div></section>
  <section class="sec"><div class="narrow"><form class="stack-l" id="applyForm">
    <div class="g2" style="gap:1rem"><div class="field"><label for="a1">First name</label><input class="in" id="a1" name="first" required></div><div class="field"><label for="a2">Last name</label><input class="in" id="a2" name="last" required></div></div>
    <div class="g2" style="gap:1rem"><div class="field"><label for="a3">Email</label><input class="in" id="a3" type="email" name="email" required></div><div class="field"><label for="a4">Location</label><input class="in" id="a4" name="loc" placeholder="City, state or country"></div></div>
    <div class="field"><label for="a5">Program</label><select class="in" id="a5" name="program">${opts.map(c=>`<option>${c.title}</option>`).join('')}</select></div>
    <div class="field"><label for="a6">Your movement background</label><textarea class="in" id="a6" name="bg" placeholder="Classes you take, how long you have practiced, any certifications"></textarea></div>
    <div class="field"><label for="a7">Why do you want to teach?</label><textarea class="in" id="a7" name="why"></textarea></div>
    <label class="check"><input type="checkbox" required> I have taken at least twenty reformer or barre classes.</label>
    <button class="btn btn--ink" style="align-self:flex-start">Submit application</button>
  </form></div></section>`;
};
FH.after.push(()=>{});
document.addEventListener('submit', e=>{
  if(e.target.id==='applyForm'){ e.preventDefault(); const f=new FormData(e.target);
    FH.s.applications.unshift({name:`${f.get('first')} ${f.get('last')}`,program:f.get('program'),date:new Date().toLocaleDateString('en-US',{day:'numeric',month:'short',year:'numeric'}),status:'New'}); FH.save();
    document.getElementById('main').innerHTML = `<section class="sec"><div class="narrow stack-l" style="text-align:left"><p class="eyebrow">Application received</p><h1 style="font-size:clamp(2.6rem,2rem + 3vw,4.4rem)">Thank you, ${esc(f.get('first'))}.</h1><p class="lead">We read every application personally. Expect to hear from us within a week about next steps for ${esc(f.get('program'))}.</p><a href="#/" class="btn btn--ink" style="align-self:flex-start">Back to Flowhouse Education</a></div></section>`; scrollTo(0,0); }
  if(e.target.id==='loginForm'){ e.preventDefault(); FH.s.auth=true; FH.save(); const to = FH._after && !/login/.test(FH._after) ? FH._after : '#/dashboard'; FH._after=null; FH.go(to); }
  if(e.target.id==='partnerForm'){ e.preventDefault(); const f=new FormData(e.target); FH.s.inquiries.unshift({studio:f.get('studio'),city:f.get('city'),date:'Dec 2026',status:'New inquiry'}); FH.save(); e.target.innerHTML = `<p class="quote">Thank you. Sam will be in touch personally.</p>`; }
});

v.login = ()=>{ FH._title='Instructor login';
  return `<section class="sec"><div class="wrap g2" style="align-items:center">
    <div class="ph-img" style="aspect-ratio:4/5"><img src="img/site/tezza-0754.jpg" alt=""></div>
    <div class="stack-l" style="max-width:440px">
      <p class="eyebrow">Instructor login</p><h1 style="font-size:clamp(2.6rem,2rem + 3vw,4.4rem)">Welcome back.</h1>
      <p class="muted">Sign in to the academy, your dashboard and the Programming Room.</p>
      <form id="loginForm" class="stack">
        <div class="field"><label for="l1">Email</label><input class="in" id="l1" type="email" value="hannah@flowhouserb.com"></div>
        <div class="field"><label for="l2">Password</label><input class="in" id="l2" type="password" value="flowhouse"></div>
        <button class="btn btn--ink btn--full">Sign in</button>
      </form>
      <p class="sample-note">Prototype: the demo account is pre-filled. Sign in as a sample instructor with administrator access.</p>
      <p class="small muted">Not yet training with us? <a href="#/apply" class="link">Apply</a></p>
    </div>
  </div></section>`;
};

v.partnerships = ()=>{ FH._title='Studio Partnerships';
  return `<section class="page-hero"><div class="wrap page-hero--split"><div><p class="eyebrow">Studio partnerships</p><h1>Teach the method, <span class="serif ox">together.</span></h1><p class="lead">Flowhouse Education partners with a small number of independent studios each year to train their teams in the Flowhouse Method and support them long after certification.</p><div class="row" style="margin-top:1.4rem"><a href="#inquire" class="btn btn--ink">Start a conversation</a></div></div><div class="ph-img"><img src="img/site/studio-real-pendants.jpg" alt=""></div></div></section>
  <section class="sec"><div class="wrap">
    <div class="sec-head"><h2>Three ways to partner.</h2></div>
    <div class="g3">${[['Training partner','Host a FlowFormer Teacher Training cohort for your team, delivered on site by Flowhouse educators with full academy access.','From one cohort'],['Method studio','A deeper relationship: teacher training, the Flowhouse class framework, programming templates and annual continuing education.','Annual partnership'],['Continuing education','Give your already-certified instructors access to monthly workshops, deep dives and the Movement Library.','Per-instructor subscription']].map(([t,d,m],i)=>`<div class="panel"><p class="pct">0${i+1}</p><h3 style="font-size:1.6rem;margin:.6rem 0 .8rem">${t}</h3><p class="muted">${d}</p><p class="small" style="margin-top:1rem">${m}</p></div>`).join('')}</div>
  </div></section>
  <section class="sec sec--soft"><div class="wrap split">
    <div><p class="eyebrow">How it works</p><h2 style="margin-top:.8rem">From first call to first class.</h2></div>
    <div class="list">${[['Conversation','We learn about your studio, your team and your community.'],['Equipment and readiness','We review equipment, space and scheduling for training.'],['Academy access','Your trainees begin the online academy six to eight weeks before the in-person training.'],['In-studio training','Flowhouse educators deliver the practicum, practice teaching and assessments at your studio.'],['Certification','Trainees who complete every requirement receive the Flowhouse certificate.'],['Ongoing support','Continuing education, programming inspiration and a direct line to our team.']].map(([t,d],i)=>`<div class="li"><span class="li__n">0${i+1}</span><span><span class="li__t">${t}</span><span class="li__d" style="display:block">${d}</span></span><span></span></div>`).join('')}</div>
  </div></section>
  <section class="sec"><div class="wrap g2" style="align-items:center"><div class="ph-img"><img src="img/site/tezza-1149.jpg" alt="" loading="lazy"></div><div class="stack-l"><p class="eyebrow">Summer 2027</p><h2>Our first partner studio cohort.</h2><p class="lead">In July 2027 we deliver FlowFormer Teacher Training to our first partner studio. Their instructors begin the online academy in May, followed by an in-studio practicum and assessment.</p>${FH.s.auth?'<a href="#/admin" class="link arrow">Manage partner cohorts in the Administrator dashboard</a>':''}</div></div></section>
  <section class="sec sec--soft" id="inquire"><div class="narrow"><p class="eyebrow">Partnership inquiry</p><h2 style="margin:.8rem 0 2rem">Tell us about your studio.</h2>
    <form id="partnerForm" class="stack-l"><div class="g2" style="gap:1rem"><div class="field"><label for="p1">Studio name</label><input class="in" id="p1" name="studio" required></div><div class="field"><label for="p2">City</label><input class="in" id="p2" name="city"></div></div>
    <div class="g2" style="gap:1rem"><div class="field"><label for="p3">Your name</label><input class="in" id="p3"></div><div class="field"><label for="p4">Email</label><input class="in" id="p4" type="email"></div></div>
    <div class="field"><label for="p5">Number of instructors</label><select class="in" id="p5"><option>1–5</option><option>6–12</option><option>13+</option></select></div>
    <div class="field"><label for="p6">What are you hoping for?</label><textarea class="in" id="p6"></textarea></div>
    <button class="btn btn--ink" style="align-self:flex-start">Send inquiry</button></form></div></section>`;
};

v.journal = (r)=>{
  const slug=r.parts[1];
  if(slug==='write') return v.journalWrite();
  if(slug){ const a=FH.journal.find(x=>x.slug===slug); if(!a) return v.notfound(); FH._title=a.title;
    const i=FH.journal.indexOf(a), nx=FH.journal[(i+1)%FH.journal.length];
    return `<article class="article"><section class="sec--tight"><div class="narrow"><a href="#/journal" class="small muted">← The Instructor Journal</a><p class="eyebrow" style="margin-top:2rem">${a.kicker} · ${a.date} · ${a.read} min read</p><h1>${a.title}</h1><p class="lead">${a.dek}</p><p class="small muted" style="margin-top:1rem">By ${a.by}</p></div></section>
    <div class="wrap"><div class="ph-img" style="aspect-ratio:16/8"><img src="${a.image}" alt=""></div></div>
    <section class="sec"><div class="narrow prose">${a.body.map((p,j)=>`<p${j===0?' class="dropcap"':''}>${esc(p)}</p>`).join('')}
    <hr class="rule" style="margin:3rem 0 1.5rem"><p class="eyebrow">Next in the journal</p><a href="#/journal/${nx.slug}" class="tile" style="margin-top:1rem"><h3>${nx.title}</h3><p>${nx.dek}</p></a></div></section></article>`;
  }
  FH._title='The Instructor Journal';
  const [lead,...rest]=FH.journal;
  return `<section class="page-hero"><div class="wrap between" style="align-items:end"><div><p class="eyebrow">The Instructor Journal</p><h1>Notes on teaching.</h1><p class="lead">Essays, teaching notes, programming ideas, team stories and reading lists — and, for instructors, a private journal for reflection.</p></div>${FH.s.auth?'<a href="#/journal/write" class="btn btn--ink">Your private journal</a>':''}</div></section>
  <section class="sec"><div class="wrap">
    <a href="#/journal/${lead.slug}" class="j-lead"><img src="${lead.image}" alt=""><div class="stack"><p class="eyebrow">${lead.kicker} · ${lead.date}</p><h2>${lead.title}</h2><p class="lead">${lead.dek}</p><span class="link arrow" style="align-self:flex-start">Read the essay</span></div></a>
    <div class="g4" style="margin-top:clamp(3rem,6vw,5rem)">${rest.map(a=>`<a href="#/journal/${a.slug}" class="tile"><img src="${a.image}" alt="" loading="lazy"><p class="eyebrow" style="margin-top:1rem">${a.kicker}</p><h4>${a.title}</h4><p>${a.dek}</p></a>`).join('')}</div>
  </div></section>
  <section class="sec sec--soft"><div class="wrap split"><div><p class="eyebrow">Sections</p></div><div class="list">${[['Essays','Longer reflections on movement and teaching from Sam and the team.'],['Teaching','Practical notes on cueing, presence and class management.'],['Programming','Ideas for sequences, blocks and seasonal themes.'],['Team','Instructor spotlights and studio stories.'],['Reading','Recommended books and articles for instructors.'],['Reflection prompts','Weekly prompts for your private journal.']].map(([t,d])=>`<div class="li" style="grid-template-columns:1fr auto"><span><span class="li__t">${t}</span><span class="li__d" style="display:block">${d}</span></span><span class="li__m">${FH.journal.filter(a=>a.kicker.startsWith(t.slice(0,5))).length||'—'}</span></div>`).join('')}</div></div></section>`;
};
const PROMPTS=['What did the room teach you this week?','Which cue landed best, and why?','Where did you rush? What would slowing down have changed?','Describe a client moment that stayed with you.','What would you teach differently next time?','Which exercise do you want to understand more deeply?'];
v.journalWrite = ()=>{ FH._title='Your private journal'; if(!FH.s.auth){ FH._after='#/journal/write'; return v.login(); }
  const p = PROMPTS[new Date().getDate()%PROMPTS.length];
  return `<section class="page-hero"><div class="narrow"><a href="#/journal" class="small muted">← The Instructor Journal</a><p class="eyebrow" style="margin-top:2rem">Private · only visible to you</p><h1>Your journal.</h1><p class="lead">A quiet place to reflect on your teaching. Entries are saved to your account.</p></div></section>
  <section class="sec--tight"><div class="narrow stack-l">
    <div class="stack"><p class="lbl">This week’s prompt</p><p class="quote" style="font-size:1.8rem">${p}</p></div>
    <textarea class="in" id="jText" style="min-height:200px" placeholder="Begin writing…"></textarea>
    <div class="row"><button class="btn btn--ink" data-act="jsave" data-p="${esc(p)}">Save entry</button><button class="btn btn--ghost" data-act="jprompt">Another prompt</button></div>
    <div><p class="lbl" style="margin-bottom:.6rem">Past entries</p><div class="list">${FH.s.journal.map(j=>`<div style="padding:1.2rem 0"><p class="small muted">${j.date} · ${esc(j.prompt)}</p><p style="margin-top:.4rem">${esc(j.text)}</p></div>`).join('')||'<p class="muted" style="padding:1rem 0">No entries yet.</p>'}</div></div>
  </div></section>`;
};
FH.acts.jsave = (el)=>{ const t=document.getElementById('jText').value.trim(); if(!t){FH.toast('Write a few words first');return;} FH.s.journal.unshift({date:new Date().toISOString().slice(0,10),prompt:el.dataset.p,text:t}); FH.save(); FH.toast('Entry saved'); FH.rerender(); };
FH.acts.jprompt = ()=>{ const q=document.querySelector('.quote'); q.textContent=PROMPTS[Math.floor(Math.random()*PROMPTS.length)]; document.querySelector('[data-act=jsave]').dataset.p=q.textContent; };

v.notfound = ()=>`<section class="sec"><div class="narrow stack-l"><p class="eyebrow">Not found</p><h1 style="font-size:4rem">This page has moved.</h1><a href="#/" class="btn btn--ink" style="align-self:flex-start">Return home</a></div></section>`;
})();
