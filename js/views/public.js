/* Public pages */
(function(FH){
const {esc, tbc, img, route} = FH;
const S = FH.site;

route('#/', () => {
  FH._title = 'The art, science & practice of movement';
  const ffN = FH.courses.flowformer.lessons.length, fbN = FH.courses.flowbarre.lessons.length;
  const D = S.divisions;
  const steps = ['Choose your training: FlowFormer, flowbarre, or both.','Learn online in chapters, then practise in the studio.','Observe, practice-teach and complete your written and practical assessment.','Keep growing with the Movement Library and the Anatomy Library.'];
  const row = (h,t) => `<a class="bb-row" href="${h}"><span>${t}</span><span class="bb-arr" aria-hidden="true">\u2192</span></a>`;
  const people = [['img/photo/team-hero-2026.jpg','The Flowhouse instructor team'],['img/photo/tezza-3712.jpg','A flowbarre class at the barre'],['img/photo/tezza-4228.jpg','A FlowFormer class at Flowhouse']];
  return `
  <section class="edu-banner" aria-label="flowhouse education">
    <img src="img/photo/edu-banner-barre.jpg" alt="A flowbarre class doing bridges with weighted balls at the barre" class="edu-banner__img"><img src="img/sage/r-scale.jpg?v=2" alt="A giant plank arching over a small side plank on a mat" class="edu-banner__img sg-only sg-hero"><p class="edu-banner__logo lockup">flowhouse <em>education</em><span class="dot">.</span></p>
  </section>
  <div class="sg-only sg-strip" aria-hidden="true"><img src="img/sage/petal-rose.jpg" alt="" loading="lazy"></div>
  <section class="sec sec--soft"><div class="wrap">
    <div class="oh-head"><div><p class="eyebrow">Our educational philosophy</p><h1 class="bb-h2 mt-s">${esc(S.philosophy.lede)}</h1></div><a class="btn btn--ghost" href="#/philosophy">Our Philosophy</a></div>
    <div class="values mt-l">${S.values.map(v=>`<div><h3>${v.k}</h3><p>${esc(v.d)}</p></div>`).join('')}</div>
  </div></section>
  <section class="sg-only sg-move" aria-hidden="true">
    <figure class="sg-move__f"><span class="lockup">f</span></figure>
    <figure><img src="img/sage/r-kneel.jpg" alt="" loading="lazy"><figcaption>Intention.</figcaption></figure>
    <figure><img src="img/sage/r-blur.jpg" alt="" loading="lazy"><figcaption>Precision.</figcaption></figure>
  </section>
  <section class="sec"><div class="wrap">
    <h2 class="bb-h2 center">What people say.</h2>
    <div class="bb-people">${FH.reviews.map(r=>`<figure><div class="bb-circle"><img src="${esc(r.img)}" alt="A Flowhouse training group"></div>
      <blockquote>\u201c${esc(r.q)}\u201d</blockquote><figcaption>${esc(r.name)}<span class="bb-rev__t">${esc(r.t)}</span></figcaption></figure>`).join('')}<figure class="sg-only sg-people" aria-hidden="true"><img src="img/sage/light-wall.jpg" alt="" loading="lazy"></figure></div>
  </div></section>
  <section class="sg-only sg-type" aria-label="Our philosophy">
    <div class="sg-type__bg" aria-hidden="true"><p>flowhouse education is the teaching arm of Flowhouse. It exists so the standard of teaching in our rooms can be <em>learned</em>, <em>practised</em> and <em>handed on</em> with care. Our programs bring together three things: the <em>art of teaching</em>, the <em>science of the body</em> and the <em>practice itself</em>, hour after hour on the FlowFormer and at the barre.</p><p>We keep the distinctions clear. Where something is established anatomy, we <em>say so</em> and cite it. Where it is evidence-informed, we say how strong the evidence is. Where it is the Flowhouse method, we name it as <em>ours</em>.</p><p>We believe movement is something you learn to <em>read</em>, not just perform. Every exercise has a reason. Nothing in a class is filler. One method, many bodies. We teach you to <em>see the person</em> in front of you and adapt the work to them.</p></div>
    <div class="sg-type__c"><p class="lockup">flowhouse <em>education</em><span class="dot">.</span></p><p class="sg-type__s">Instructor training &amp; movement library</p><p class="sg-type__m">Rehoboth Beach<br>info@flowhouseeducation.com</p></div>
  </section>
  <div class="sg-only sg-wide" aria-hidden="true"><img src="img/sage/r-trio.jpg" alt="" loading="lazy"><span>Connection.</span></div>
  <section class="sg-only sg-grid" aria-label="flowhouse education">
    <div class="sg-grid__p sg-grid__logo"><p class="lockup sg-grid__mark">flowhouse <em>education</em><span class="dot">.</span></p><p class="sg-grid__k">Instructor training &amp; movement library</p></div>
    <figure class="sg-grid__img"><img src="img/sage/stem-bw.jpg" alt="" loading="lazy"></figure>
    <figure class="sg-grid__img sg-grid__img--dark"><img src="img/sage/motion-bw.jpg" alt="" loading="lazy"></figure>
    <div class="sg-grid__p sg-grid__txt"><nav class="sg-grid__nav"><a href="#/flowformer">FlowFormer</a><a href="#/flowbarre">flowbarre</a><a href="#/library">Movement Library</a><a href="#/anatomy">Anatomy</a></nav>
      <h2 class="sg-grid__h">The study of movement.<br>The art of teaching.</h2><span class="sg-grid__rule" aria-hidden="true"></span>
      <p class="sg-grid__lede">${esc(S.philosophy.lede)}</p></div>
  </section>
  <section class="bb-band bb-band--forest" id="trainings"><div class="wrap">
    <h2 class="bb-h2">Find your training.</h2>
    <p class="bb-intro">Two instructor trainings, one standard. Each combines online lessons with in-studio practical sessions, and both share the Movement Library and the Anatomy Library.</p>
    <div class="bb-cards">
      <div class="bb-card"><h3>Instructor trainings</h3><p>Online lessons in chapters, plus practical sessions in the studio.</p>
        ${row('#/flowformer','FlowFormer Instructor Training')}${row('#/flowbarre','flowbarre Instructor Training')}${row('#/training','Compare the trainings')}</div>
      <div class="bb-card"><h3>Libraries &amp; reference</h3><p>Shared by every Flowhouse student and graduate.</p>
        ${row('#/library','The Movement Library')}${row('#/anatomy','The Anatomy Library')}${row('#/philosophy','Our Philosophy')}</div>
    </div>
    <p class="bb-outro">Tuition and hours are listed on each program page. Training dates are shared privately with enrolled students. <a href="#/apply">Apply</a>, or bring the training to your studio with <a href="#/private-studio-training">Private Studio Training</a>.</p>
  </div></section>
  <section class="sg-only sg-poster" aria-hidden="true"><img src="img/sage/r-cadence.jpg" alt="" loading="lazy"><p class="lockup">flowhouse <em>education</em><span class="dot">.</span></p><p class="sg-poster__t">Intention &middot; Connection &middot; Precision</p></section>
  ${FH.sampleManuals()}
  <section class="bb-band bb-band--teal edu-strip"><div class="wrap">
    <p class="bb-label">How every training works</p>
    <ol class="edu-strip__g">${['Online lessons, in chapters','In-studio practical sessions','Observation and practice teaching','Written and practical assessment'].map((x,i)=>`<li><b>0${i+1}</b><span>${x}</span></li>`).join('')}</ol>
  </div></section>
  ${FH.trainingRoom()}
  <section class="sg-only sg-pair sg-pair--3" aria-hidden="true"><figure><img src="img/sage/r-pair.jpg" alt="" loading="lazy"></figure><figure class="sg-pair__logo"><img src="img/sage/ff-blur.jpg" alt="" loading="lazy"><span class="lockup">flowhouse<span class="dot">.</span></span></figure><figure><img src="img/sage/r-mat.jpg" alt="" loading="lazy"></figure></section>
  <section class="sg-only sg-stand"><figure><img src="img/sage/r-stand.jpg?v=4" alt="A woman standing behind a row of FlowFormers in a sunlit studio" loading="lazy"></figure><div class="sg-stand__t"><p class="eyebrow">The FlowFormer</p><p class="sg-stand__h">Our custom reformer, developed specifically for the way we teach.</p></div></section>
  <section class="sec ffm" id="meet-flowformer"><div class="wrap">
    <div class="ffm__head"><p class="eyebrow">The equipment</p><h2 class="bb-h2">Meet the FlowFormer.</h2></div>
    <figure class="ffm__img"><img src="img/photo/flowformer-product.jpg" alt="The FlowFormer reformer in side profile, with the flowhouse wordmark on the side rail"></figure>
    <div class="ffm__grid">
      <p class="ffm__lede">Every FlowFormer training is taught on the FlowFormer, our custom reformer and the foundation of the Flowhouse Method. It was developed for the way we teach: slow, controlled work under tension, where every rep counts.</p>
      <ul class="ffm__list">
        <li><b>The frame</b><span>Matte black, with the flowhouse wordmark on the side rail.</span></li>
        <li><b>Carriage &amp; platforms</b><span>A sliding carriage between a front and back platform, so you can lunge, plank, kneel and sit.</span></li>
        <li><b>Springs</b><span>The resistance. More isn\u2019t always harder: a lighter load often asks more of your core.</span></li>
        <li><b>Straps</b><span>Overhead cable straps for long-lever upper-body work.</span></li>
      </ul>
    </div>
  </div></section>
  <section class="sg-only sg-brand" aria-hidden="true"><div class="sg-brand__l"><div class="sg-brand__card"><p class="lockup">flowhouse <em>education</em><span class="dot">.</span></p></div><div class="sg-brand__card sg-brand__card--b"><p class="sg-type__m">Instructor training<br>Movement library</p><p class="sg-type__m">Rehoboth Beach<br>info@flowhouseeducation.com</p></div></div><figure><img src="img/sage/r-cream.jpg" alt="" loading="lazy"></figure></section>
  <div class="sg-only sg-strip sg-strip--leaf" aria-hidden="true"><img src="img/sage/leaf-rose.jpg" alt="" loading="lazy"></div>
  <section class="bb-cta">
    <div class="bb-cta__t"><div>
      <h2 class="bb-h2">Your teaching career starts here.</h2>
      <p>Tell us about your practice and we\u2019ll be in touch when enrollment opens.</p>
      <div class="bb-cta__btns"><a class="btn btn--light" href="#/apply">Apply &amp; Enroll</a><a class="btn btn--light" href="#/faq">Questions</a><a class="btn btn--light" href="#/login">Student Login</a></div>
    </div></div>
    <div class="bb-cta__img"><img src="img/photo/experience-hero-community.jpg" alt="Two Flowhouse instructors high-fiving in the studio" loading="lazy"></div>
  </section>`;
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

/* curriculum counts come from the same academy data as the admin curriculum and the student portal */
const A_les = (m) => { const n = FH.A.lessons(m).length; return n ? n+' lesson'+(n>1?'s':'') : 'lessons coming soon'; };
const PC = {}; const pcount = (id) => { if (PC[id]) return PC[id]; const A = FH.A; let p = null;
  try { p = (A.get('programs', null)||A.seedPrograms()).find(x=>x.id===id); } catch(e){}
  if (!p) return (PC[id] = null);
  const mods = A.modules(p); const by = A.STAGES.map(([k,t]) => ({k, t, mods:mods.filter(m=>A.stageOf(m)===k)}));
  return (PC[id] = {mods, n:mods.length, lessons:mods.reduce((a,m)=>a+A.lessons(m).length,0), by}); };
route('#/training', () => {
  FH._title='Teacher Training';
  const prog=(id)=>{const P=S.programs[id], C=FH.courses[id]; return `<article class="division"><div class="division__img">${img(P.hero,P.heroAlt,'','ph--43')}</div><div>
    <p class="eyebrow">${id==='flowformer'?'01':id==='flowbarre'?'02':'03'} · ${P.soon?'Coming soon':'Instructor training'}</p><h2 class="h1 mt-s">${esc(P.name)}<span class="dot">.</span></h2><p class="lede mt">${esc(P.strap)}</p><p class="body mt">${esc(P.overview)}</p>
    <dl class="kv mt">${(c=>c?`<dt>Modules</dt><dd>${c.n}, in three stages</dd><dt>Lessons</dt><dd>${c.lessons}</dd>`:'')(pcount(id))}<dt>Hours</dt><dd>${tbc(P.hours[P.hours.length-1].v)}</dd><dt>Tuition</dt><dd>${tbc(P.pricing[0].v)}</dd></dl>
    <a class="btn mt" href="#/${id}">View the program</a></div></article>`;};
  return `<section class="hero"><div class="wrap"><p class="eyebrow">Teacher Training</p><h1 class="h-hero mt">Two methods<span class="dot">.</span> One standard<span class="dot">.</span></h1><p class="lede mt">Phase One offers two instructor trainings. Both share the Anatomy Library and the Movement Library.</p></div></section>
  <section class="sec--tight"><div class="wrap">${prog('flowformer')}${prog('flowbarre')}</div></section>
  ${FH.sampleManuals({cls:'smp--paper'})}
  ${FH.trainingRoom({cls:'trm--paper'})}
  <section class="sec sec--paper"><div class="wrap"><p class="eyebrow">How every training works</p><div class="grid g4 mt">${['Online lessons, in chapters','In-studio practical sessions','Observation and practice teaching','Written and practical assessment'].map((x,i)=>`<div class="stat"><b>0${i+1}</b><span>${x}</span></div>`).join('')}</div></div></section>`;
});

const CP_X = {
  flowformer:{img1:'img/photo/tezza-4228.jpg', alt1:'A FlowFormer class in the Flowhouse studio', img2:'img/photo/tezza-1149.jpg', alt2:'Clients working on FlowFormers at Flowhouse',
    band:'Learn the method behind every FlowFormer class, and the reason behind every choice.'},
  flowbarre:{img1:'img/training/photo-2.jpg', alt1:'flowbarre trainees at the barre at Flowhouse', img2:'img/training/clip-5.jpg', alt2:'A flowbarre training session in the studio',
    band:'Learn to lead a 45-minute flowbarre class that feels athletic yet graceful, challenging yet accessible.'},
  'reformer-yin':{img1:'img/photo/tezza-7995.jpg', alt1:'A slow, supported shape on the FlowFormer', img2:'img/photo/workout-hero.jpg', alt2:'A long hold on the FlowFormer',
    band:'Learn to teach slow, supported movement on the FlowFormer, with breath, long holds and room to recover.'}
};
function programPage(id){
  const P=S.programs[id], C=FH.courses[id], X=CP_X[id]||{};
  FH._title=P.full;
  const secs=[['why','Why '+P.name],['skills','What you\u2019ll learn'],['for-you','Is it for you?'],['structure','Course structure'],['curriculum','Curriculum'],['prerequisites','Prerequisites'],['faculty','Faculty'],['pricing','Tuition'],['enroll','Enrollment'],['faq','FAQ']];
  const list=(a)=>`<ul class="list">${a.map(x=>`<li>${tbc(x)}</li>`).join('')}</ul>`;
  const ul=(a)=>`<ul class="cp-ul">${a.map(x=>`<li>${tbc(x)}</li>`).join('')}</ul>`;
  const kv=(a)=>`<dl class="kv">${a.map(x=>`<dt>${esc(x.k)}</dt><dd>${tbc(x.v)}</dd>`).join('')}</dl>`;
  const sec=(i,k,t,body)=>`<section class="tp-sec" id="tp-${k}"><header><p class="num">${String(i+1).padStart(2,'0')}</p><h2 class="h3 mt-s">${t}</h2></header><div>${body}</div></section>`;
  const ov=P.overview, cut=ov.indexOf(': ')>0?ov.indexOf(': '):ov.indexOf('. ');
  const lead=cut>0?ov.slice(0,cut+1):ov, rest=cut>0?ov.slice(cut+1):'';
  const hrs=P.hours.map(h=>h.v&&h.v.tbc?{tbc:1,label:h.k+' hours'}:(h.k==='Total'?'Total: '+h.v:h.v+' '+h.k.toLowerCase()));
  const body = {
    curriculum:((c)=>c?`<div class="stg mt-s">${c.by.filter(b=>b.mods.length).map(b=>`<div class="stg__c"><p class="eyebrow">${esc(b.t)}</p><ul class="list">${b.mods.map(m=>`<li>${esc(m.title)}<span class="xs muted"> · ${A_les(m)}</span></li>`).join('')}</ul></div>`).join('')}</div><p class="eyebrow mt">The manual, chapter by chapter</p>`:'')(pcount(id))+C.allParts.map(p=>`<a class="chap" href="#/course/${id}/part/${p.n}"><span class="chap__n">${typeof p.n==='number'?String(p.n).padStart(2,'0'):p.n}</span><div><div class="chap__t">${esc(p.title)}</div><p class="chap__d">${esc(p.intro)}</p></div><span class="xs muted">${p.lessons.length} lessons</span></a>`).join(''),
    prerequisites:list(P.prereq),
    faculty:`<div class="grid g3">${S.faculty.map(f=>`<div class="card--flat card"><p class="eyebrow">${esc(f.role)}</p><p class="h4">${tbc(f.name)}</p><p class="small">${tbc(f.bio)}</p></div>`).join('')}</div>`,
    pricing:kv(P.pricing)+`<p class="small muted mt-s">Deposits are applied toward total tuition. Payment plans are available. Training dates are shared privately with enrolled students. Printed manuals are not included in tuition and can be purchased separately. Boutique studios can bring the training on site with <a href="#/private-studio-training">Private Studio Training</a>. See our <a href="#/policies">training policies</a>.</p><a class="btn mt" href="#/apply?program=${id}">${P.soon?'Join the interest list':'Apply &amp; Enroll'}</a>`,
    enroll:`<p class="body">${P.soon?'This training is coming soon. Join the interest list and we\u2019ll write to you when it opens.':'Apply, and we\u2019ll be in touch for a short conversation. Before you pay tuition you\u2019ll read and acknowledge the enrollment agreement. Once you\u2019re enrolled, your private training schedule and deadlines appear in your student portal.'} Questions? Write to <a href="mailto:${S.contactEmail}">${S.contactEmail}</a>.</p><a class="btn mt" href="#/apply?program=${id}">${P.soon?'Join the interest list':'Apply &amp; Enroll'}</a> <a class="btn btn--ghost mt" href="downloads/flowhouse-${id}-sample-manual.pdf" download>Download a sample manual</a>`,
    faq:P.faq.map(q=>`<details class="mblock"><summary class="h4" style="cursor:pointer">${esc(q.q)}</summary><p class="mt-s">${esc(q.a)}</p></details>`).join('')
  };
  const more=['curriculum','prerequisites','faculty','pricing','enroll','faq'];
  return `<section class="cover">${`<img src="${P.hero}" alt="${esc(P.heroAlt)}">`}<div class="cover__in"><div class="wrap">${P.soon?'<p class="soon-pill">Coming soon</p>':'<p class="eyebrow" style="color:#e6ded2">Instructor training</p>'}<h1 class="h-hero mt">${esc(P.name)}<span class="dot">.</span></h1><p class="lede mt" style="color:#efe8dd">${esc(P.strap)}</p></div></div></section>
  <nav class="tp-nav" aria-label="On this page"><div class="wrap">${secs.map(([k,t])=>`<a href="#/${id}" data-act="jump" data-to="tp-${k}">${esc(t)}</a>`).join('')}</div></nav>
  <section class="cp-why" id="tp-why"><div class="wrap cp-2"><h2 class="cp-h">Why ${esc(P.name)}?</h2><div class="cp-copy"><p><b>${esc(lead)}</b>${esc(rest)}</p><p>${esc(P.philosophy)}</p><p class="small muted">Every lesson follows the ${esc(C.manualName)}.</p></div></div></section>
  <section class="cp-band"><div class="wrap"><p class="cp-band__h">${esc(X.band||P.strap)}</p><p class="cp-band__s">Taught in the studio at Flowhouse, Rehoboth Beach, with online lessons you can work through at your own pace.</p></div></section>
  <section class="cp-split" id="tp-skills"><div class="wrap cp-2 cp-2--img"><figure class="cp-img"><img src="${X.img1||P.hero}" alt="${esc(X.alt1||P.heroAlt)}" loading="lazy"></figure><div class="cp-copy"><h2 class="cp-h cp-h--s">Graduate ready to teach</h2><p><b>You\u2019ll leave with more than a certificate. By the end of the training you\u2019ll be able to:</b></p>${ul(P.outcomes)}<p>Most of all, we\u2019ll help you find your own voice in the room. That\u2019s what brings clients back.</p></div></div></section>
  <section class="cp-split cp-split--rule" id="tp-for-you"><div class="wrap cp-2 cp-2--img cp-2--rev"><div class="cp-copy"><h2 class="cp-h cp-h--s">Is this training for you?</h2><p><b>This training is a good fit if you\u2019re:</b></p>${ul(P.who)}</div><figure class="cp-img"><img src="${X.img2||P.hero}" alt="${esc(X.alt2||P.heroAlt)}" loading="lazy"></figure></div></section>
  <section class="cp-cols" id="tp-structure"><div class="wrap cp-3">
    <div class="cp-col"><h3>What you\u2019ll learn</h3>${(c=>c?`<p><b>${c.n} modules and ${c.lessons} lessons, in three stages: Foundations, Application and Certification.</b></p>`:'')(pcount(id))}<p><b>${C.allParts.length} parts, in the order of the manual:</b></p>${ul(C.allParts.map(p=>p.title))}</div>
    <div class="cp-col"><h3>Course structure</h3><p><b>How the training runs:</b></p>${ul(P.format)}<p class="mt-s"><b>Hours:</b></p>${ul(hrs)}<p class="mt-s"><b>Assessment:</b></p>${ul(P.assessment.concat(P.completion))}</div>
    <div class="cp-col"><h3>What\u2019s included</h3>${ul(P.materials)}</div>
  </div></section>
  <div class="wrap">${more.map((k,i)=>sec(i,k,secs.find(x=>x[0]===k)[1],body[k])).join('')}</div>
  <section class="sec sec--paper"><div class="wrap row row--between row--wrap"><h2 class="h2">${P.soon?'Coming soon':'Begin with Part One'}<span class="dot">.</span></h2><div class="row"><a class="btn" href="#/apply?program=${id}">${P.soon?'Join the interest list':'Apply &amp; Enroll'}</a><a class="btn btn--ghost" href="downloads/flowhouse-${id}-sample-manual.pdf" download>Download a sample manual</a><a class="btn btn--ghost" href="#/course/${id}">Preview the course</a></div></div></section>`;
}
FH.acts.jump = (el) => { const t=document.getElementById(el.dataset.to); if(t) t.scrollIntoView({behavior:'smooth'}); };
route('#/flowformer', () => programPage('flowformer'));
route('#/flowbarre', () => programPage('flowbarre'));
route('#/reformer-yin', () => { if (FH.isPaused('reformer-yin')) { location.replace('#/training'); return ''; } return programPage('reformer-yin'); });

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
     <div class="field"><label for="ap-prog">Program</label><select id="ap-prog" class="select" name="program"><option value="flowformer" ${q.program==='flowformer'?'selected':''}>FlowFormer Instructor Training</option><option value="flowbarre" ${q.program==='flowbarre'?'selected':''}>flowbarre Teacher Training</option><option value="both">More than one</option><option value="studio">Private Studio Training (on-site training for my studio)</option></select></div>
     <div class="grid g2"><div class="field"><label for="ap-name">Name</label><input id="ap-name" class="input" name="name" required autocomplete="name"></div><div class="field"><label for="ap-email">Email</label><input id="ap-email" class="input" name="email" type="email" required autocomplete="email"></div></div>
     <div class="field"><label for="ap-exp">Movement and teaching experience</label><textarea id="ap-exp" class="textarea" name="exp"></textarea></div>
     <div class="field"><label for="ap-why">Why flowhouse education?</label><textarea id="ap-why" class="textarea" name="why"></textarea></div>
     <button class="btn" type="submit">Open as email</button><p class="xs muted">Opens your email app with your answers, addressed to ${esc(S.contactEmail)}. Nothing is stored or sent from this site. Studios can also use the <a href="#/private-studio-training">Private Studio Training inquiry</a>.</p>
   </form></div></div></section><div class="sec--tight"></div>`;
});
document.addEventListener('submit', (e) => {
  if (e.target.id==='applyForm') { e.preventDefault(); const f=new FormData(e.target);
    const body=`Program: ${f.get('program')}\nName: ${f.get('name')}\nEmail: ${f.get('email')}\n\nExperience:\n${f.get('exp')}\n\nWhy:\n${f.get('why')}`;
    location.href='mailto:'+FH.site.contactEmail+'?subject='+encodeURIComponent('flowhouse education: application interest')+'&body='+encodeURIComponent(body); FH.toast('Opening your email app'); }
});

/* ---------- Private Studio Training (Dec 2026). Individually quoted and contracted: no prices, tiers or group sizes are shown. ---------- */
route('#/private-studio-training', () => { FH._title='Private Studio Training'; const q=FH.query();
  const offer=[['Trained in your studio','We bring the in-person training to you, so your instructors learn in the room they teach in, on the equipment they use every day.'],
    ['A cohort of your own','Train one or two instructors, or your whole team, as a private cohort with a schedule built around your studio.'],
    ['Online lessons and digital manuals','Every instructor gets the online lessons and the digital instructor manual for their training.'],
    ['The same standard','Your instructors complete the same assessments and certification requirements as every Flowhouse trainee.'],
    ['Individually quoted','Every private studio training is quoted and contracted for your studio, your team and your goals.']];
  const progs=[['flowformer','FlowFormer Instructor Training'],['flowbarre','flowbarre Teacher Training'],['more','More than one'],['unsure','Not sure yet']];
  return `<section class="hero"><div class="wrap"><p class="eyebrow">Private Studio Training</p><h1 class="h-hero mt">Training<span class="dot">,</span> <span class="it">in your studio</span><span class="dot">.</span></h1><p class="lede mt">On-site instructor education for boutique studios.</p></div></section>
  <section class="sec--tight"><div class="wrap">${img('img/photo/team-hero-2026.jpg','The Flowhouse instructor team in the studio','','ph--21')}</div></section>
  <section class="sec"><div class="wrap"><p class="eyebrow eyebrow--ink">How it works</p><div class="mt">${offer.map((x,i)=>`<div class="chap"><span class="chap__n">${String(i+1).padStart(2,'0')}</span><div><div class="chap__t">${x[0]}</div><p class="chap__d">${x[1]}</p></div></div>`).join('')}</div></div></section>
  <section class="sec sec--paper" id="inquire"><div class="wrap"><div class="grid g12">
   <div style="grid-column:span 5"><p class="eyebrow">Inquire</p><h2 class="h2 mt-s">Tell us about your studio<span class="dot">.</span></h2><p class="body mt">We\u2019ll be in touch to talk through your team and put together a proposal. You can also email <a href="mailto:${S.contactEmail}">${esc(S.contactEmail)}</a>.</p></div>
   <form style="grid-column:span 7" class="stack" id="partnerForm">
    <div class="grid g2"><div class="field"><label for="sp-studio">Studio name</label><input id="sp-studio" class="input" name="studio" required autocomplete="organization"></div><div class="field"><label for="sp-loc">Location</label><input id="sp-loc" class="input" name="location" required placeholder="City, state"></div></div>
    <div class="grid g2"><div class="field"><label for="sp-n">Number of instructors</label><input id="sp-n" class="input" name="count" type="number" min="1" required></div><div class="field"><label for="sp-prog">Desired training program</label><select id="sp-prog" class="select" name="program">${progs.map(([v,t])=>`<option value="${v}" ${q.program===v?'selected':''}>${t}</option>`).join('')}</select></div></div>
    <div class="grid g2"><div class="field"><label for="sp-name">Your name</label><input id="sp-name" class="input" name="name" required autocomplete="name"></div><div class="field"><label for="sp-email">Email</label><input id="sp-email" class="input" name="email" type="email" required autocomplete="email"></div></div>
    <div class="field"><label for="sp-notes">Anything else (optional)</label><textarea id="sp-notes" class="textarea" name="notes" placeholder="Your studio, your equipment, and the timing you have in mind"></textarea></div>
    <button class="btn" type="submit">Open as email</button><p class="xs muted">Opens your email app with your answers, addressed to ${esc(S.contactEmail)}. Nothing is stored or sent from this site.</p>
   </form></div></div></section><div class="sec--tight"></div>`;
});
route('#/partnerships', () => { location.replace('#/private-studio-training'); return ''; });
document.addEventListener('submit', (e) => {
  if (e.target.id!=='partnerForm') return; e.preventDefault(); const f=new FormData(e.target); const pn=e.target.program.selectedOptions[0].text;
  const body=`Studio name: ${f.get('studio')}\nLocation: ${f.get('location')}\nNumber of instructors: ${f.get('count')}\nDesired training program: ${pn}\n\nContact: ${f.get('name')} (${f.get('email')})\n\n${f.get('notes')||''}`;
  location.href='mailto:'+S.contactEmail+'?subject='+encodeURIComponent('Private Studio Training inquiry: '+f.get('studio'))+'&body='+encodeURIComponent(body); FH.toast('Opening your email app');
});

/* ---------- Training Policies. Wording stays private (admins only, marked Draft) until FH.site.policies.status is 'final'. ---------- */
route('#/policies', () => { FH._title='Training Policies'; const P=S.policies, fin=P.status==='final', adm=FH.can('admin');
  const toc=`<ol class="objs">${P.topics.map(t=>`<li><span>${esc(t.h)}</span></li>`).join('')}</ol>`;
  const full=P.topics.map((t,i)=>`<section class="tp-sec" id="pol-${t.id}"><header><p class="num">${String(i+1).padStart(2,'0')}</p><h2 class="h3 mt-s">${esc(t.h)}</h2></header><div>${t.p.map(x=>`<p class="body">${esc(x)}</p>`).join('')}${!fin&&t.open?`<p class="small mt-s"><b>Still to confirm:</b> ${esc(t.open)}</p>`:''}</div></section>`).join('');
  const pub=fin?full:`<div class="note mt"><b>Being finalized.</b> Our training policies and enrollment agreement are being finalized and will be published here. You will be asked to read and acknowledge the enrollment agreement before paying tuition. Questions in the meantime: <a href="mailto:${S.contactEmail}">${esc(S.contactEmail)}</a>.</div><p class="eyebrow eyebrow--ink mt-l">What the policies will cover</p><div class="mt-s">${toc}</div>`;
  const draft=!fin&&adm?`<div class="note note--proto mt-l"><b>Draft, visible to admins only.</b> This wording is not public. Students and visitors see the list of topics above. It goes live, and the enrollment agreement opens for signing, only after you approve it.<br><b>Before approving:</b> ${esc(P.review)}</div>${full}<section class="tp-sec" id="pol-agreement"><header><p class="num">EA</p><h2 class="h3 mt-s">Student enrollment agreement (draft outline)</h2></header><div>${(P.agreement||[]).map(a=>`<p class="body"><b>${esc(a.h)}.</b> ${esc(a.t)}</p>`).join('')}<p class="small mt-s"><b>Pending legal review.</b> Not published and not offered for signing.</p></div></section>`:'';
  return `<section class="hero"><div class="wrap wrap--narrow"><p class="eyebrow">Training Policies</p><h1 class="h1 mt">Training policies<span class="dot">.</span></h1><p class="lede mt">How enrollment, payments, changes, assessments and access work across every flowhouse education training.</p></div></section>
  <section class="sec--tight"><div class="wrap wrap--narrow">${pub}</div></section>${draft?`<div class="wrap">${draft}</div>`:''}<div class="sec--tight"></div>`;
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
  <h2 class="h3 mt-l">Flowhouse manuals</h2><ul class="list mt-s"><li>FlowFormer Method · Instructor Training Manual. Flowhouse.</li><li>flowbarre · Teacher Training Manual, revised edition, December 2026. Flowhouse.</li></ul>
  <h2 class="h3 mt-l">References from the flowbarre manual (11.2)</h2><dl class="kv mt-s">${refs.map(r=>`<dt>${esc(r.group)}</dt><dd>${esc(r.t)}</dd>`).join('')}</dl>
  <h2 class="h3 mt-l">Platform references</h2><ul class="list mt-s"><li><a class="mlink" href="https://openstax.org/details/books/anatomy-and-physiology-2e" target="_blank" rel="noopener">Betts, J. G. et al. Anatomy and Physiology 2e. OpenStax, 2022. CC BY 4.0.</a></li>${FH.anatomyChapters.flatMap(c=>c.ref).filter((r,i,a)=>a.findIndex(x=>x.u===r.u)===i).map(r=>`<li><a class="mlink" href="${r.u}" target="_blank" rel="noopener">${esc(r.t)}</a></li>`).join('')}</ul>
  <h2 class="h3 mt-l">Image credits</h2><p class="small mt-s">${esc(FH.anatCredit)}</p></div></section>`;
});
})(window.FH);
