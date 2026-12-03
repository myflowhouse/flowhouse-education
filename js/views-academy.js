(function(){
const FH=window.FH, v=FH.v, esc=FH.esc;

/* ---------- handcrafted lesson content (draft copy, to be replaced with the official manual) ---------- */
const CUSTOM = {
 'flowformer-1-1': {
  intro:'Welcome. Before you learn a single spring setting, we want you to understand what it means to teach at Flowhouse — and what this academy will ask of you over the coming months.',
  obj:['Describe how the academy, studio hours and mentorship fit together','Identify the standards expected of every Flowhouse instructor','Set personal intentions for your training','Navigate the academy, Movement Library and Programming Room'],
  body:[['A note before you begin','This training was built from the classes we teach every day in Rehoboth Beach. Every lesson exists because a real client, a real class or a real teaching moment made it necessary. You will find it is as much about attention as it is about exercise.'],['How the academy works','The online academy holds the knowledge: twelve chapters, each with lessons, knowledge checks and, in key chapters, practical assignments. The studio holds the practice: observation hours, self-practice and practice teaching. Mentorship connects the two. You will move between all three throughout your training.'],['What we ask of you','Arrive curious. Take class often. Write things down. Ask questions early. And be patient with yourself — the instructors you admire were all, at one point, counting too fast and forgetting which leg came next.']],
  take:['Knowledge lives in the academy; practice lives in the studio','Mentorship connects the two throughout your training','Curiosity, consistency and patience matter more than talent']},
 'flowformer-2-1': {
  intro:'Six principles shape every exercise in the Flowhouse Method. Learn them well and you will be able to teach exercises you have never seen before.',
  obj:['Name and define the six Flowhouse principles of movement','Recognize each principle in a sample exercise','Use the principles to explain why an exercise is taught the way it is','Apply the principles when creating cues'],
  body:[['Control','Every movement in the Flowhouse Method is controlled from start to finish, especially the return. On the FlowFormer, the carriage always wants to go somewhere; control is the decision about when.'],['Length','We work long: long spine, long limbs, long lines from crown to heel. Length is what turns a plank into a full-body exercise.'],['Breath','Breath organizes effort. We teach lateral thoracic breathing as a default and pair the exhale with the effort of the movement.'],['Alignment','Joints stacked, pelvis organized, shoulders set. Alignment keeps the load where we want it.'],['Tension','Time under tension — slow tempos, holds and pulses — is how we build strength without impact.'],['Intention','Every repetition has a purpose. Intention is the difference between exercise and practice.']],
  take:['Control, length, breath, alignment, tension, intention','The principles apply to every exercise, in every format','Use them to explain the why behind each cue']},
 'flowformer-3-3': {
  intro:'Springs are the voice of the FlowFormer. This lesson teaches how spring resistance changes the feel of an exercise — and why lighter is not always easier.',
  obj:['Describe how spring load changes resistance and stability','Explain why a lighter spring can make an exercise harder','Select a starting spring for the major exercise categories','Recognize when to adjust springs mid-class'],
  body:[['Resistance and support','A spring does two jobs at once. It resists the carriage moving away and it supports the carriage returning. Heavier springs create more resistance but also more support; lighter springs reduce resistance but ask the body to control more of the carriage’s travel.'],['Lighter is not easier','On a plank or a lunge, a light spring makes the carriage less predictable, and the core and stabilizers work harder to keep it still. This is one of the most important ideas to teach new clients.'],['Choosing with intention','Choose a spring for what you want the client to feel: stability, strength, control or challenge. The Movement Library lists a recommended starting spring for every exercise, taken from the instructor manual.']],
  take:['Springs resist and support at the same time','Lighter springs often demand more control','Choose springs for the experience you want to create']},
 'flowformer-7-1': {
  intro:'The signature FlowFormer class follows a consistent architecture. Clients know what to expect, and instructors have a framework to be creative within.',
  obj:['List the eight blocks of the signature class in order','Assign approximate timings to each block','Explain the purpose of each block','Plan transitions between blocks'],
  body:[['The eight blocks','Arrival and mobility. Center core. Lower body — left. Lower body — right. Obliques. Upper body. Core close. Stretch. Every signature class follows this order.'],['Why this order','We warm the spine and wake up the core before loading the legs. Working one side of the lower body at a time lets clients go deeper and keeps spring changes efficient. Obliques bridge lower and upper body, the core close gives a final effort, and the stretch lands the class.'],['Timing','In a 50-minute class, a typical split is roughly 4 minutes arrival, 6 center core, 10 each side of the lower body, 6 obliques, 7 upper body, 4 core close and 3 stretch. Use the Programming Room to plan and time your own.']],
  take:['Eight blocks, always in the same order','Lower body is taught one side at a time','Use the Programming Room to time every block']},
 'flowformer-8-1': {
  intro:'Clear verbal cueing is the foundation of great teaching. This lesson teaches a layered approach: what to say, when to say it and what to leave out.',
  obj:['Structure cues in layers: position, movement, refinement','Write concise cues for a familiar exercise','Time cues ahead of the movement','Reduce unnecessary words in your cueing'],
  body:[['Layer your cues','Start with position — where the body goes. Then movement — what it does. Then refinement — how to do it better. Only move to the next layer once the room has found the last one.'],['Cue ahead','Give the cue before the movement, not during it. Clients need a beat to hear, process and respond.'],['Fewer, better words','“Hips level” is better than “try to keep your hips nice and level the whole time.” Choose words that create a picture, then let silence do the rest.']],
  take:['Position, movement, refinement','Cue a beat ahead of the movement','Fewer words, more silence']}
};

/* ---------- generated lesson content ---------- */
function kind(ch){ const t=ch.t.toLowerCase();
  if(/anatomy|skeleton|muscle|spine|pelvis|shoulder|knee|breath and the nervous|nervous|fascia/.test(t)) return 'anatomy';
  if(/flowformer$|meet the|setup|equipment|props/.test(t)) return 'equipment';
  if(/vocabulary|warm-up|thigh|seat|core|upper-body|lower-body|squat|hinge|lunge|push|stretch|supported|hip|positions/.test(t)) return 'movement';
  if(/programming|sequenc|architecture|class|sample/.test(t)) return 'programming';
  if(/teaching|cue|musical|art of|holding|methodology|voice/.test(t)) return 'teaching';
  if(/safety|special|modification/.test(t)) return 'safety';
  if(/assessment/.test(t)) return 'assessment';
  if(/practice|mentor/.test(t)) return 'practice';
  return 'concept';
}
const OBJ = {
  anatomy:t=>[`Use accurate anatomical language to describe ${t.toLowerCase()}`,`Identify how ${t.toLowerCase()} relates to movement on the FlowFormer and at the barre`,`Recognize common compensations connected to ${t.toLowerCase()}`,`Translate anatomical knowledge into clear, client-friendly cues`],
  equipment:t=>[`Describe the purpose and function of ${t.toLowerCase()}`,`Demonstrate correct setup and adjustment`,`Explain the safety checks connected to ${t.toLowerCase()}`,`Use consistent Flowhouse terminology when cueing`],
  movement:t=>[`Set up and teach the core exercises in ${t.toLowerCase()}`,`Select appropriate springs, props and positions`,`Offer progressions and regressions for mixed abilities`,`Recognize and correct common compensations`],
  programming:t=>[`Explain the role of ${t.toLowerCase()} in class design`,`Apply the principles to a sample class`,`Plan timing, transitions and intensity with intention`,`Build or adapt a sequence in the Programming Room`],
  teaching:t=>[`Describe the skills involved in ${t.toLowerCase()}`,`Practice ${t.toLowerCase()} in a short teaching drill`,`Observe ${t.toLowerCase()} in a live Flowhouse class`,`Reflect on your own strengths and areas to develop`],
  safety:t=>[`Understand general considerations for ${t.toLowerCase()}`,`Offer appropriate modifications within scope of practice`,`Recognize signs that a client should be referred to a healthcare professional`,`Communicate options kindly and without singling clients out`],
  assessment:t=>[`Understand the format and scope of the ${t.toLowerCase()}`,`Review the evaluation criteria`,`Prepare effectively using the academy resources`],
  practice:t=>[`Complete the practical requirements for ${t.toLowerCase()}`,`Record and reflect on your progress`,`Use feedback from your mentor to set clear goals`],
  concept:t=>[`Explain the key ideas behind ${t.toLowerCase()}`,`Connect ${t.toLowerCase()} to the Flowhouse philosophy`,`Recognize how these ideas shape the client experience`,`Describe how you will bring them into your own teaching`]
};
function body(L,ch,c,k){
  const t=L.title, tl=t.toLowerCase();
  const p = {
    anatomy:[[`Understanding ${tl}`,`${L.desc} Instructors do not need to be anatomists, but a working understanding of ${tl} changes how you see clients move and how precisely you can cue them.`],['In the studio',`On the FlowFormer, ${tl} becomes visible in setup, in the quality of the return and in the small compensations that appear as clients fatigue. Watch for them in your observation hours and note what you see.`],['Cueing from anatomy','Translate what you know into simple, physical language. Clients rarely need the name of a muscle; they need a clear picture of where to move and what to feel.']],
    equipment:[[`About ${tl}`,`${L.desc} Knowing the machine thoroughly is the first form of safety and the foundation of confident teaching.`],['Setup and adjustment','Walk through this setup on a FlowFormer before moving on. Practice until you can adjust it smoothly while still watching the room.'],['Safety first','Check every adjustment before a client loads the machine. If something feels or sounds wrong, stop, reset and check again.']],
    movement:[[`Teaching ${tl}`,`${L.desc} This lesson introduces the family of exercises and how it fits within the signature class.`],['Setup, springs and position','Each exercise begins with a precise setup. Use the linked Movement Library pages for the recommended spring, starting position and execution from the instructor manual.'],['Progress and regress','Offer the foundational version first. Add progressions only once the room has found control, and keep regressions available without singling anyone out.']],
    programming:[[`The role of ${tl}`,`${L.desc} Good programming is invisible to clients; they simply feel that the class made sense.`],['Applying the principle','Study the sample sequence in the Programming Room and notice how this principle shows up across the blocks.'],['Make it yours','Once you understand the principle, adapt it. The Flowhouse framework is a structure to be creative within.']],
    teaching:[[`The craft of ${tl}`,`${L.desc} This is a skill learned through practice, observation and reflection.`],['Watch for it','In your next observation, notice how the lead instructor approaches this. Write down two things you would like to borrow.'],['Practice drill','Choose one exercise and practice this skill while teaching it to a colleague. Ask for one piece of specific feedback.']],
    safety:[[`About ${tl}`,`${L.desc} The guidance in this lesson is general and educational; it never replaces advice from a client’s healthcare provider.`],['In class','Offer options to the whole room, check in privately when needed and always prioritize comfort and control over completing the exercise.'],['Scope of practice','If you are unsure, do not guess. Recommend that the client speak with their healthcare provider, and let Sam or the studio manager know.']],
    assessment:[[`About the ${tl}`,`${L.desc}`],['Preparing','Review the chapter knowledge checks, revisit your programming assignments and teach as often as you can in the weeks beforehand.'],['On the day','Arrive early, set up calmly and teach the class you have practiced. We are looking for safe, clear and authentic teaching — not perfection.']],
    practice:[[`About ${tl}`,`${L.desc}`],['How to approach it','Treat every hour in the studio as data. Write down what you notice, what you try and what you would do differently.'],['Logging','Record your hours and reflections in your account so your mentor can follow your progress.']],
    concept:[[`About ${tl}`,`${L.desc} ${ch.i}`],['Why it matters','These ideas shape how a Flowhouse class feels from the client’s side. They are the reason clients return.'],['In your teaching','Think about one way you can bring this into your next class, then reflect on what happened.']]
  }[k];
  return p;
}
const TAKE = {
  anatomy:['Anatomy informs what you see and how you cue','Keep the language simple for clients','Watch for compensations as fatigue builds'],
  equipment:['Know the machine before you teach on it','Check every adjustment before loading','Use consistent Flowhouse terminology'],
  movement:['Start with the foundational version','Use the Movement Library for setup and springs','Progress only once control is present'],
  programming:['Programming should feel invisible to clients','Use the framework as a structure for creativity','Plan and time it in the Programming Room'],
  teaching:['A craft learned through practice','Observe, borrow, practice, reflect','Ask for specific feedback'],
  safety:['Stay within scope of practice','Offer options to the whole room','Refer when in doubt'],
  assessment:['Review the criteria early','Practice teaching often','Safe, clear and authentic teaching'],
  practice:['Every studio hour is learning','Log hours and reflections','Use mentor feedback to set goals'],
  concept:['Connect ideas to the client experience','Bring one idea into your next class','Reflect on what changed']
};
function exRefs(L,c,ch){
  const t=(L.title+' '+ch.t).toLowerCase();
  const fmt = {flowbarre:'FlowBarre',yin:'Reformer Yin','flowbarre-x':'FlowBarre X',fusion:'Fusion'}[c.id];
  let pool = FH.allExercises;
  const byCat = pool.filter(e=>t.includes(e.category.toLowerCase().replace(/ exercises| variations| movement/,'').trim()) || e.name.toLowerCase().split(/[:(]/)[0].trim().split(' ').some(w=>w.length>4 && t.includes(w)));
  let out = byCat.slice(0,6); if(out.length<4) out = out.concat((fmt ? pool.filter(e=>e.format===fmt) : []).filter(e=>!out.includes(e)));
  if(out.length<4){ const h=[...L.id].reduce((a,ch)=>a+ch.charCodeAt(0),0); out=out.concat([0,1,2,3].map(i=>FH.ffExercises[(h+i*17)%FH.ffExercises.length]).filter(e=>!out.includes(e))).slice(0,4); }
  return out.slice(0,6);
}
function anaRefs(L,ch){
  const t=(L.title+' '+ch.t).toLowerCase(); const out=[];
  FH.anatomy.forEach(cat=>cat.items.forEach(it=>{ const words=it[0].toLowerCase().replace(/^the /,'').split(' '); if(words.some(w=>w.length>3 && t.includes(w))) out.push([cat.cat,it[0]]); }));
  if(!out.length){ out.push(['Movement patterns','Lunge'],['Muscular anatomy','The core musculature']); }
  return out.slice(0,4);
}
FH.slug = s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');

/* ---------- academy index ---------- */
v.academy = (r)=>{
  const [_, cid, chn] = r.parts;
  if(cid==='review') return v.notfound();
  if(cid && chn) return chapterView(cid, +chn);
  if(cid) return courseView(cid);
  FH._title='The Academy';
  const cs = FH.courses.filter(FH.isVisible);
  const auth=FH.s.auth;
  return `<section class="page-hero"><div class="wrap page-hero--split"><div><p class="eyebrow">The Academy</p><h1>Seven programs.<br><span class="serif ox">One method.</span></h1><p class="lead">Every Flowhouse program shares one philosophy and one standard, and each has a character of its own. Begin with FlowFormer Teacher Training, then specialize.</p></div><div class="ph-img"><img src="img/site/ed-tezza-0024.jpg" alt=""></div></div></section>
  <section class="sec"><div class="wrap">
    <div style="display:grid;gap:clamp(3rem,6vw,5rem)">${cs.map((c,i)=>{ const p=FH.progress(c.id), en=auth&&FH.s.enrolled.includes(c.id);
      return `<a href="#/academy/${c.id}" class="g2 tone tone--${c.tone}" style="align-items:center">
        <div class="ph-img" style="${i%2?'order:2':''}"><img src="${c.image}" alt="" loading="lazy"></div>
        <div class="stack"><p class="eyebrow"><span class="tone-mark"></span>${c.code} · ${c.level}</p><h2 style="font-size:clamp(2rem,1.5rem + 2vw,3.2rem)">${c.title}</h2><p class="serif ox" style="font-size:1.4rem">${c.serif}</p><p class="muted">${c.tagline}</p>
        <dl class="kv" style="margin-top:.6rem"><dt>Status</dt><dd>${FH.statusBadge(c)}</dd><dt>Structure</dt><dd>${c.chapters.length} chapters · ${c.lessonCount} lessons</dd><dt>Hours</dt><dd>${c.hours} hours · ${c.format}</dd><dt>Next</dt><dd>${c.next}</dd></dl>
        ${en?`<div style="margin-top:.8rem;max-width:360px"><div class="between"><span class="small">Your progress</span><span class="pct">${p.pct}%</span></div>${FH.progBar(p.pct)}</div>`:''}
        <span class="link arrow" style="align-self:flex-start;margin-top:.6rem">${en?'Continue':'View program'}</span></div></a>`; }).join('')}</div>
    ${auth?FH.sampleNote('Progress shown is sample data for a demo instructor.'):''}
  </div></section>`;
};

function courseView(cid){
  const c=FH.course(cid); if(!c) return v.notfound(); FH._title=c.title;
  const auth=FH.s.auth, en=auth&&FH.s.enrolled.includes(c.id), p=FH.progress(c.id), next=FH.lessons[FH.nextLesson(c.id)];
  const anyDraft = c.chapters.some(ch=>FH.chDraft(c,ch));
  return `<section class="hero tone tone--${c.tone}" style="border-bottom:3px solid var(--tc)"><div class="hero__grid" style="min-height:min(70vh,640px)">
    <div class="hero__copy"><a href="#/academy" class="small" style="color:#b8ada6">← The Academy</a><p class="eyebrow">${c.code} · ${c.level}</p><h1 style="font-size:clamp(2.6rem,1.6rem + 4vw,5.2rem)">${c.title}</h1><p class="hero__tag">${c.serif}</p>
    <div class="row">${en?`<a href="#/learn/${c.id}/${next.id}" class="btn btn--light">${p.done?'Continue learning':'Begin the course'}</a>`:auth?`<button class="btn btn--light" data-act="enroll" data-id="${c.id}">Enroll</button>`:`<a href="#/apply" class="btn btn--light">Apply</a>`}<a href="#chapters" class="btn btn--ghost-light">Chapters</a></div></div>
    <div class="hero__img"><img src="${c.image}" alt=""></div></div></section>
  <section class="sec"><div class="wrap split">
    <div class="stack-l"><dl class="kv"><dt>Status</dt><dd>${FH.statusBadge(c)}</dd><dt>Chapters</dt><dd>${c.chapters.length}</dd><dt>Lessons</dt><dd>${c.lessonCount}</dd><dt>Hours</dt><dd>${c.hours}</dd><dt>Video time</dt><dd>${FH.fmtMin(c.minutes)}</dd><dt>Format</dt><dd>${c.format}</dd><dt>Next cohort</dt><dd>${c.next}</dd></dl>
    ${en?`<div class="panel"><div class="between"><p class="lbl">Your progress</p><span class="pct">${p.done} / ${p.total}</span></div><p class="stat" style="margin:.6rem 0">${p.pct}%</p>${FH.progBar(p.pct,true)}${FH.sampleNote('Sample progress data')}</div>`:''}
    </div>
    <div class="stack-l"><p class="eyebrow">Course introduction</p><p class="lead" style="max-width:62ch">${c.intro}</p>
      ${FH.video('Course introduction — '+c.title, 6, c.image)}
      <div class="g2" style="gap:2.5rem"><div><h4 style="margin-bottom:.8rem">Learning outcomes</h4><ul class="prose" style="padding-left:1.1rem">${c.outcomes.map(o=>`<li class="muted">${o}</li>`).join('')}</ul></div><div><h4 style="margin-bottom:.8rem">What’s included</h4><ul style="padding-left:1.1rem">${c.includes.map(o=>`<li class="muted" style="margin:.4rem 0">${o}</li>`).join('')}</ul></div></div>
      <div><h4 style="margin-bottom:.5rem">Who it’s for</h4><p class="muted">${c.who}</p></div>
      <div class="dl" style="border-top:1px solid var(--line)"><span><b>${c.short} Instructor Manual</b><br><span class="small muted">Digital manual — to be supplied</span></span><button class="btn btn--ghost btn--sm" data-act="dl">Download</button></div>
      ${anyDraft?FH.draftNote('Chapters marked Draft contain technical, anatomy, safety or assessment content awaiting Sam’s review.'):''}
    </div>
  </div></section>
  <section class="sec sec--soft" id="chapters"><div class="wrap">
    <div class="sec-head"><h2>Chapters.</h2><p class="muted">${c.chapters.length} chapters · ${c.lessonCount} lessons</p></div>
    <div class="list">${c.chapters.map(ch=>{ const ids=ch.items.map(i=>i.id), d=ids.filter(id=>FH.s.done[id]).length; const pct=Math.round(d/ids.length*100);
      return `<a href="#/academy/${c.id}/${ch.n}" class="li" style="grid-template-columns:3rem 1fr auto"><span class="li__n">${String(ch.n).padStart(2,'0')}</span><span><span class="li__t">${ch.t}</span> ${FH.chDraft(c,ch)?'<span class="badge badge--draft">Draft</span>':''}<span class="li__d" style="display:block">${ch.i}</span>${en&&d?`<span style="display:block;max-width:240px;margin-top:.6rem">${FH.progBar(pct)}</span>`:''}</span><span class="li__m">${ch.l.length} lessons<br>${en?(pct===100?'<span class="badge badge--done">Complete</span>':pct?pct+'%':''):''}</span></a>`; }).join('')}</div>
  </div></section>`;
}
FH.acts.enroll = (el)=>{ FH.s.enrolled.push(el.dataset.id); FH.save(); FH.toast('Enrolled. Welcome to '+FH.course(el.dataset.id).short+'.'); FH.rerender(); };
FH.acts.dl = ()=>FH.toast('Download placeholder — the official file will be added by Flowhouse.');

function chapterView(cid,n){
  const c=FH.course(cid), ch=c&&c.chapters[n-1]; if(!ch) return v.notfound(); FH._title=ch.t;
  const auth=FH.s.auth;
  return `<section class="page-hero tone tone--${c.tone}"><div class="wrap"><a href="#/academy/${c.id}" class="small muted">← ${c.title}</a><p class="eyebrow" style="margin-top:1.6rem"><span class="tone-mark"></span>Chapter ${String(n).padStart(2,'0')} of ${c.chapters.length}</p><h1>${ch.t}</h1><p class="lead">${ch.i}</p>${FH.chDraft(c,ch)?`<div style="margin-top:1.4rem;max-width:640px">${FH.draftNote()}</div>`:''}</div></section>
  <section class="sec"><div class="wrap split">
    <div class="stack-l"><dl class="kv"><dt>Lessons</dt><dd>${ch.l.length}</dd><dt>Duration</dt><dd>${FH.fmtMin(ch.items.reduce((a,i)=>a+i.min,0))}</dd><dt>Includes</dt><dd>${ch.items.some(i=>i.type==='check')?'Knowledge check':''}${ch.items.some(i=>i.type==='assignment')?' · Practical assignment':''}</dd></dl>
    ${FH.video('Chapter overview — '+ch.t, 4, c.image)}
    <div class="row">${n>1?`<a class="link" href="#/academy/${c.id}/${n-1}">← Previous chapter</a>`:''}${n<c.chapters.length?`<a class="link" href="#/academy/${c.id}/${n+1}">Next chapter →</a>`:''}</div></div>
    <div class="list">${ch.items.map(L=>`<a href="#/learn/${c.id}/${L.id}" class="li" style="grid-template-columns:22px 3rem 1fr auto"><span class="tick ${FH.s.done[L.id]?'tick--done':''}"></span><span class="li__n">${L.type==='lesson'?String(n).padStart(2,'0')+'.'+String(L.n).padStart(2,'0'):''}</span><span><span class="li__t">${L.title}</span> ${L.type!=='lesson'?`<span class="badge">${L.type==='check'?'Knowledge check':'Assignment'}</span>`:''}<span class="li__d" style="display:block">${L.desc}</span></span><span class="li__m">${L.min} min</span></a>`).join('')}</div>
  </div></section>`;
}

/* ---------- lesson ---------- */
v.learn = (r)=>{
  const [_, cid, lid] = r.parts; const c=FH.course(cid); const L=FH.lessons[lid]; if(!c||!L) return v.notfound();
  const ch=c.chapters[L.ch]; FH._title=L.title;
  const order=FH.lessonOrder[cid], i=order.indexOf(lid), prev=FH.lessons[order[i-1]], next=FH.lessons[order[i+1]];
  const p=FH.progress(cid), done=!!FH.s.done[lid], bm=FH.s.bookmarks.includes(lid);
  const nav = c.chapters.map((C,ci)=>`<div class="chap" data-open="${ci===L.ch}"><button data-act="chap"><span>${String(ci+1).padStart(2,'0')} ${C.t}</span><span>${C.items.filter(x=>FH.s.done[x.id]).length}/${C.items.length}</span></button><ol>${C.items.map(x=>`<li><a href="#/learn/${cid}/${x.id}"${x.id===lid?' aria-current="page"':''}><span class="tick ${FH.s.done[x.id]?'tick--done':''}"></span><span>${x.title}</span></a></li>`).join('')}</ol></div>`).join('');
  let content='';
  if(L.type==='check') content = checkView(c,ch,L);
  else if(L.type==='assignment') content = assignmentView(c,ch,L);
  else content = lessonBody(c,ch,L);
  return `<div class="lesson">
    <aside class="lesson__nav" id="lnav" data-open="false"><a href="#/academy/${cid}" class="small muted">← Course overview</a><p class="eyebrow" style="margin:1.2rem 0 .3rem">${c.title}</p><div class="between" style="margin-bottom:.4rem"><span class="small">${p.done} of ${p.total} complete</span><span class="pct">${p.pct}%</span></div>${FH.progBar(p.pct,true)}<div style="margin-top:1.2rem">${nav}</div></aside>
    <div class="lesson__main"><div class="lesson__col">
      <div class="lesson__top"><button class="btn btn--ghost btn--sm nav-toggle-lesson" data-act="lnav">Chapters</button><span class="small muted">Chapter ${String(L.ch+1).padStart(2,'0')} · ${ch.t}</span><div class="lesson-actions"><button class="btn btn--ghost btn--sm" data-act="bookmark" data-id="${lid}" aria-pressed="${bm}">${bm?'Bookmarked':'Bookmark'}</button><button class="btn ${done?'btn--ink':'btn--ghost'} btn--sm" data-act="complete" data-id="${lid}">${done?'Completed ✓':'Mark as complete'}</button></div></div>
      <p class="eyebrow">${L.type==='lesson'?`Lesson ${String(L.ch+1).padStart(2,'0')}.${String(L.n).padStart(2,'0')}`:L.type==='check'?'Knowledge check':'Practical assignment'} · ${L.min} min</p>
      <h1>${L.title}</h1>
      ${content}
      <div class="pn">${prev?`<a href="#/learn/${cid}/${prev.id}"><small>Previous</small><b>${prev.title}</b></a>`:'<span></span>'}${next?`<a href="#/learn/${cid}/${next.id}"><small>Next</small><b>${next.title}</b></a>`:`<a href="#/academy/${cid}"><small>Finished</small><b>Return to course overview</b></a>`}</div>
    </div></div></div>`;
};
function lessonBody(c,ch,L){
  const k=kind(ch), cu=CUSTOM[L.id];
  const intro = cu?cu.intro:`${L.desc} ${ch.i.split('. ')[0]}.`;
  const obj = cu?cu.obj:OBJ[k](L.title);
  const sections = cu?cu.body:body(L,ch,c,k);
  const take = cu?cu.take:TAKE[k];
  const exs = exRefs(L,c,ch), anas=anaRefs(L,ch);
  const isFinal = k==='assessment';
  return `<p class="lead">${intro}</p>
  ${FH.isDraft(L)?`<div style="margin-top:1.4rem">${FH.draftNote()}</div>`:''}
  <div style="margin:2rem 0">${FH.video(L.title, L.min, exs[0]&&exs[0].photo || c.image)}</div>
  <div class="prose">
    <h3>Learning objectives</h3><ol class="objectives">${obj.map(o=>`<li>${o}</li>`).join('')}</ol>
    ${sections.map(([h,p],j)=>`<h3>${h}</h3><p${j===0?' class="dropcap"':''}>${p}</p>`).join('')}
    ${isFinal?assessmentExtra(L):''}
    <div class="takeaways" style="margin-top:2.6rem"><h3>Key takeaways</h3><ul>${take.map(t=>`<li>${t}</li>`).join('')}</ul></div>
    <h3>Exercise references</h3>
    <div class="ref-row">${exs.map(e=>`<a class="ref" href="#/library/${e.id}"><img src="${e.photo}" alt="" loading="lazy"><b>${e.name}</b><small>${e.category}</small></a>`).join('')}</div>
    <h3>Related anatomy</h3>
    <div class="list">${anas.map(([cat,t])=>`<a class="li" style="grid-template-columns:1fr auto" href="#/anatomy/${FH.slug(t)}"><span><span class="li__t">${t}</span><span class="li__d" style="display:block">${cat}</span></span><span class="li__m">Anatomy Library →</span></a>`).join('')}</div>
    <h3>Downloads</h3>
    <div>${[[`Chapter ${L.ch+1} workbook`,'PDF · to be supplied'],[`${c.short} manual — ${ch.t}`,'PDF section · to be supplied'],['Lesson slides','PDF · to be supplied']].map(([t,m])=>`<div class="dl"><span><b>${t}</b><br><span class="small muted">${m}</span></span><button class="btn btn--ghost btn--sm" data-act="dl">Download</button></div>`).join('')}</div>
    <h3>Your notes</h3>
    <textarea class="in" id="lessonNote" data-id="${L.id}" placeholder="Private notes for this lesson — saved automatically">${esc(FH.s.notes[L.id]||'')}</textarea>
    <p class="sample-note" id="noteSaved" style="margin-top:.4rem">Notes are private to your account.</p>
  </div>`;
}
function assessmentExtra(L){
  if(/rubric/i.test(L.title)) return `<h3>Evaluation rubric</h3>${FH.draftNote('Rubric criteria and weightings are draft content awaiting Sam’s review.')}<div class="tbl-wrap" style="margin-top:1rem"><table class="tbl"><thead><tr><th>Criteria</th><th>Weight</th><th>Ready to teach looks like</th></tr></thead><tbody>${[['Safety and setup','20%','Correct springs, straps and checks; clear entry and exit cues'],['Cueing','20%','Layered, timely and concise verbal cues'],['Programming','15%','Follows the signature structure with logical spring changes'],['Form and observation','15%','Sees and corrects compensations kindly'],['Modifications','10%','Offers options to the room without singling out'],['Presence and hospitality','10%','Warm, calm and in command of the room'],['Timing and pacing','10%','Finishes on time with each block given room to land']].map(r=>`<tr><td><b>${r[0]}</b></td><td class="num">${r[1]}</td><td class="muted">${r[2]}</td></tr>`).join('')}</tbody></table></div>`;
  if(/written examination/i.test(L.title)) return `<h3>Sample exam questions</h3>${FH.draftNote('Exam questions are draft content awaiting Sam’s review.')}<ul><li>Describe the eight blocks of the signature FlowFormer class and the purpose of each.</li><li>Explain why a lighter spring can make a plank more challenging.</li><li>List three general considerations for a prenatal client and when to refer.</li><li>Write a three-layer cue for a floor lunge.</li></ul><p><button class="btn btn--ink btn--sm" data-act="dl">Book your exam</button></p>`;
  if(/practical teaching/i.test(L.title)) return `<h3>Booking your practical</h3><p>Practical assessments are held at Flowhouse in Rehoboth Beach or at your partner studio. You will teach a full 50-minute signature class to a live room of six to ten clients, observed by a lead instructor.</p><p><button class="btn btn--ink btn--sm" data-act="dl">Request a date</button></p>`;
  if(/certificate/i.test(L.title)) return `<h3>Your certificate</h3>${certificate('flowformer')}`;
  if(/completion requirements/i.test(L.title)) return `<h3>Requirements</h3><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Requirement</th><th>Target</th><th>Your progress</th></tr></thead><tbody>${[['Academy lessons','All 129',`${FH.progress('flowformer').done} complete`],['Observation hours','20 hours','12 hours'],['Practice teaching','20 hours','6 hours'],['Programming assignment','Approved','Submitted'],['Written examination','80% or higher','Not yet taken'],['Practical teaching assessment','Pass','Not yet booked']].map(r=>`<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td class="muted">${r[2]}</td></tr>`).join('')}</tbody></table></div>${FH.sampleNote('Sample progress data')}`;
  return '';
}
function certificate(cid, title, date){
  const c=FH.course(cid); const name=FH.s.user.name+(FH.s.user.last?' '+FH.s.user.last:'');
  return `<div class="cert" style="text-align:center;padding:clamp(2rem,5vw,3.5rem)"><p class="lockup" style="font-size:1.3rem">flowhouse <span>education.</span></p><p class="eyebrow" style="margin-top:2rem">Certificate of completion</p><p class="serif" style="font-size:clamp(2rem,1.5rem + 2vw,3rem);margin:1rem 0 .4rem">${esc(name)}</p><p class="muted">has completed</p><h3 style="margin:.6rem 0 1.4rem">${title||c.title}</h3><p class="small muted">${date||'Awarded on completion'} · Rehoboth Beach, Delaware</p><p class="serif" style="font-size:1.4rem;margin-top:1.8rem">Sam Ghabra</p><p class="tiny muted">Founder, Flowhouse</p></div>`;
}
FH.certificate = certificate;

function checkView(c,ch,L){
  const qs = FH.quiz[ch.id];
  if(qs) return `<p class="lead">${L.desc} Choose one answer for each question, then check your answers.</p><div style="margin-top:1.4rem">${FH.draftNote('Knowledge check questions are draft content awaiting Sam’s review.')}</div>
    <form id="quiz" data-id="${L.id}" style="margin-top:1.4rem">${qs.map((q,i)=>`<div class="q" data-a="${q.a}"><h4>${i+1}. ${q.q}</h4>${q.o.map((o,j)=>`<label><input type="radio" name="q${i}" value="${j}"> ${o}</label>`).join('')}</div>`).join('')}<div class="row" style="margin-top:1.6rem"><button class="btn btn--ink">Check answers</button><span id="quizRes" class="small"></span></div></form>`;
  return `<p class="lead">${L.desc} Answer each prompt in your own words, as you would explain it to a new instructor. Your answers are saved for your mentor.</p><div style="margin-top:1.4rem">${FH.draftNote('Knowledge check prompts are draft content awaiting Sam’s review.')}</div>
    <div style="margin-top:1rem">${ch.items.filter(x=>x.type==='lesson').slice(0,4).map((x,i)=>`<div class="q"><h4>${i+1}. In two or three sentences, explain “${x.title}”.</h4><textarea class="in" data-kc="${L.id}-${i}" placeholder="Your answer">${esc(FH.s.notes[L.id+'-'+i]||'')}</textarea></div>`).join('')}</div>
    <button class="btn btn--ink" style="margin-top:1.4rem" data-act="kcsave" data-id="${L.id}">Save and submit</button>`;
}
function assignmentView(c,ch,L){
  const sub=FH.s.notes[L.id+'-sub'];
  return `<p class="lead">${L.desc}</p><div style="margin-top:1.4rem">${FH.draftNote('Assignment criteria are draft content awaiting Sam’s review.')}</div>
  <div class="prose"><h3>What to submit</h3><ul><li>A short recording or written plan, as described above</li><li>A reflection of 200–300 words on what went well and what you would change</li><li>Any questions for your mentor</li></ul>
  <h3>How it is reviewed</h3><p>Your mentor reviews every submission within a week and responds with written feedback in your account. Assignments are marked complete once approved.</p>
  ${ch.n===7?'<p><a href="#/programming/new/flowformer" class="btn btn--ghost btn--sm">Open the Programming Room</a></p>':''}
  <h3>Your submission</h3>
  <div class="illus" style="aspect-ratio:auto;padding:2rem;margin-bottom:1rem"><span>Upload area · video or PDF</span><p class="small">Drag a file here or choose from your device</p><button class="btn btn--ghost btn--sm" data-act="dl">Choose file</button></div>
  <textarea class="in" id="assignText" placeholder="Your reflection">${esc(FH.s.notes[L.id]||'')}</textarea>
  <div class="row" style="margin-top:1rem"><button class="btn btn--ink" data-act="assign" data-id="${L.id}">${sub?'Resubmit':'Submit assignment'}</button>${sub?'<span class="badge">Submitted · awaiting mentor feedback</span>':''}</div></div>`;
}

FH.acts.chap = el=>{ const d=el.parentElement; d.dataset.open = d.dataset.open==='true'?'false':'true'; };
FH.acts.lnav = ()=>{ const n=document.getElementById('lnav'); n.dataset.open = n.dataset.open==='true'?'false':'true'; };
FH.acts.complete = el=>{ const id=el.dataset.id; if(FH.s.done[id]) delete FH.s.done[id]; else FH.s.done[id]=1; FH.save(); FH.toast(FH.s.done[id]?'Lesson marked complete':'Marked as not complete'); FH.rerender(); };
FH.acts.bookmark = el=>{ const id=el.dataset.id, b=FH.s.bookmarks, i=b.indexOf(id); if(i>-1) b.splice(i,1); else b.push(id); FH.save(); FH.toast(i>-1?'Bookmark removed':'Lesson bookmarked'); FH.rerender(); };
FH.acts.kcsave = el=>{ document.querySelectorAll('[data-kc]').forEach(t=>FH.s.notes[t.dataset.kc]=t.value); FH.s.done[el.dataset.id]=1; FH.save(); FH.toast('Answers saved and submitted'); FH.rerender(); };
FH.acts.assign = el=>{ FH.s.notes[el.dataset.id]=document.getElementById('assignText').value; FH.s.notes[el.dataset.id+'-sub']=1; FH.save(); FH.toast('Assignment submitted to your mentor'); FH.rerender(); };
document.addEventListener('input', e=>{ if(e.target.id==='lessonNote'){ FH.s.notes[e.target.dataset.id]=e.target.value; FH.save(); const s=document.getElementById('noteSaved'); if(s) s.textContent='Saved'; } });
document.addEventListener('submit', e=>{ if(e.target.id==='quiz'){ e.preventDefault(); let ok=0, n=0;
  e.target.querySelectorAll('.q').forEach((q,i)=>{ n++; const a=+q.dataset.a; const sel=q.querySelector('input:checked'); q.querySelectorAll('label').forEach((l,j)=>{ l.classList.remove('ok','no'); if(j===a) l.classList.add('ok'); }); if(sel){ if(+sel.value===a) ok++; else sel.parentElement.classList.add('no'); } });
  document.getElementById('quizRes').textContent = `${ok} of ${n} correct`; if(ok===n){ FH.s.done[e.target.dataset.id]=1; FH.save(); FH.toast('All correct — knowledge check complete'); } } });

v.certificate = (r)=>{ const cid=r.parts[1]; const cert=FH.s.certs.find(x=>x.course===cid)||{}; FH._title='Certificate';
  return `<section class="sec"><div class="narrow stack-l"><a href="#/account" class="small muted">← My Account</a>${certificate(cid==='flowformer-legacy'?'flowformer':cid, cert.title, cert.date)}<div class="row no-print"><button class="btn btn--ink" data-act="print">Print certificate</button></div>${FH.sampleNote('Sample certificate')}</div></section>`; };
FH.acts.print = ()=>{ try{ window.print(); }catch(e){ FH.toast('Printing is not available in this preview'); } };
})();
