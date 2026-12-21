/* flowhouse education — The Academy layer.
   New navigation, dark mode, page transitions, daily features, The Library (Movement Index, Anatomy Lab,
   The Sound Room, The Reading Room), The Academy pages and The Collective.
   FUNCTIONAL: navigation, dark mode, filters, movement pages, anatomy explorer and quiz, tap tempo, metronome.
   PROTOTYPE: community posting, mentorship requests, directory listings (need accounts and a database). */
(function(FH){
const {esc, route, tag, img} = FH;
const pad=(n)=>String(n).padStart(2,'0');

/* ---------- icons (1.25px line) ---------- */
const sv=(d,extra='')=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${d}</svg>`;
FH.ic = {
  heart: sv('<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>'),
  moon: sv('<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>'),
  sun: sv('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
  plus: sv('<path d="M12 5v14M5 12h14"/>'),
  minus: sv('<path d="M5 12h14"/>'),
  grip: sv('<path d="M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01" stroke-width="2.4"/>'),
  arrow: sv('<path d="M5 12h14M13 6l6 6-6 6"/>'),
  close: sv('<path d="M6 6l12 12M18 6 6 18"/>'),
  play: sv('<path d="M8 5v14l11-7z"/>'),
  pause: sv('<path d="M8 5v14M16 5v14"/>'),
  dup: sv('<rect x="8" y="8" width="12" height="12"/><path d="M4 16V4h12"/>'),
  trash: sv('<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>'),
  down: sv('<path d="M12 4v12M6 10l6 6 6-6M5 20h14"/>'),
  search: sv('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'),
  lock: sv('<rect x="5" y="11" width="14" height="9"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'),
  film: sv('<rect x="3" y="5" width="18" height="14"/><path d="M3 9h18M3 15h18M8 5v4M16 5v4M8 15v4M16 15v4"/>')
};

/* ---------- dark mode (kept for this visit) ---------- */
FH.theme = FH.store.get('theme','light');
const applyTheme=()=>{ document.documentElement.dataset.theme=FH.theme; };
applyTheme();
FH.acts.theme = () => { FH.theme = FH.theme==='dark'?'light':'dark'; FH.store.set('theme',FH.theme); applyTheme(); FH.rerender(); FH.toast(FH.theme==='dark'?'Study mode on':'Study mode off'); };

/* ---------- page transitions ---------- */
const _render = FH.render;
FH.render = () => { const re=FH._keepScroll; _render(); const a=FH.$('#app'); if(!a) return; if(!re){ a.classList.remove('pg-in'); void a.offsetWidth; a.classList.add('pg-in'); } };

/* ---------- navigation ---------- */
FH.SECTIONS = [
  {id:'academy', t:'The Academy', line:'The study of movement. The art of teaching.', img:'img/bw/tezza-3712.jpg', links:[['#/training','Teacher Trainings','FlowFormer and flowbarre'],['#/philosophy','Our Method','How Flowhouse teaches'],['#/educators','Our Educators','The people behind the method']]},
  {id:'library', t:'The Library', line:'For the endlessly curious instructor.', img:'img/bw/tezza-7619.jpg', links:[['#/index','Movement Index','Every exercise, searchable'],['#/anatomy-lab','Anatomy Lab','Explore the body, muscle by muscle'],['#/sound-room','The Sound Room','Music, tempo and musicality'],['#/reading-room','The Reading Room','Books, research and letters']]},
  {id:'teacher', t:'The Teacher Room', line:'Beyond the choreography.', img:'img/bw/tezza-4228.jpg', links:[['#/teacher-room','My Education','Your dashboard'],['#/build','Build Your Flow','The class sequencing studio'],['#/sequences','The Sequence Library','Saved and sample classes'],['#/notebook','The Notebook','Your private journal'],['#/study','The Study Room','Flashcards, quizzes and exams'],['#/passport','Instructor Passport','Your educational record']]},
  {id:'collective', t:'The Collective', line:'Never stop being a student.', img:'img/bw/team-hero-2026.jpg', links:[['#/collective','Community','Discussions and challenges'],['#/collective/mentorship','Mentorship','Learn alongside a mentor'],['#/collective/events','Events','Workshops and retreats'],['#/collective/directory','Instructor Directory','Flowhouse-trained instructors']]}
];
const secOf=(path)=>FH.SECTIONS.find(s=>s.links.some(([h])=>path===h||(h!=='#/collective'&&path.startsWith(h+'/'))))||(/^#\/movement\//.test(path)?FH.SECTIONS[1]:/^#\/collective/.test(path)?FH.SECTIONS[3]:null);
FH.NAV_TT = [
  {h:'Instructor Trainings', l:[['#/flowformer','FlowFormer'],['#/flowbarre','flowbarre \u00b7 100-hour certification'],['#/training','Compare trainings \u2192']]},
  {h:'Sample Manuals', l:[['downloads/flowhouse-flowformer-sample-manual.pdf','FlowFormer sample','dl'],['downloads/flowhouse-flowbarre-sample-manual.pdf','flowbarre sample','dl']]},
  {h:'About the Training', l:[['#/educators','Our Educators'],['#/private-studio-training','Private Studio Training'],['#/policies','Training Policies'],['#/faq','Questions']]}
];
FH.header = (route) => {
  const signed = FH.state.role!=='visitor';
  const acc = signed?['#/portal','My Courses']:['#/login','Sign in'];
  const ttCur = /^#\/(training|flowformer|flowbarre|masterclasses|partnerships|private-studio-training|policies)/.test(route);
  const big = [['#/flowformer','FlowFormer'],['#/flowbarre','flowbarre'],['#/training','Compare trainings'],['#/philosophy','Our Philosophy'],['#/online-studio','Online Studio'],['#/educators','Our Educators'],['#/private-studio-training','Private Studio Training'],['#/policies','Training Policies'],['#/faq','Questions']];
  return `<div class="proto-bar">Working preview. Sign-in, payments and records are not connected to a backend yet. <a href="#/system">What works today</a></div>
  <header class="hdr hdr--ac hdr--rb${(route==='#/'||route==='')?' hdr--float':''}"><div class="hdr__row rbn">
    <nav class="rbn__l" aria-label="Primary"><button type="button" class="rbn__a hdr__mb ${ttCur?'is-cur':''}" data-act="mega" data-m="training" aria-expanded="false" aria-controls="mega-training">Teacher Training</button><a class="rbn__a ${route==='#/philosophy'?'is-cur':''}" href="#/philosophy">Our Philosophy</a><a class="rbn__a ${route==='#/online-studio'?'is-cur':''}" href="#/online-studio">Online Studio</a><a class="rbn__a ${route==='#/faq'?'is-cur':''}" href="#/faq">Questions</a></nav>
    <a href="#/" class="lockup rbn__logo" aria-label="flowhouse education home">flowhouse <em>education</em><span class="dot">.</span></a>
    <div class="rbn__r">
      <button class="hdr__ic rbn__ic" data-act="theme" aria-label="${FH.theme==='dark'?'Turn off study mode':'Turn on study mode (dark)'}" title="Study mode">${FH.theme==='dark'?FH.ic.sun:FH.ic.moon}</button>
      <a class="rbn__a rbn__in" href="${acc[0]}">${acc[1]}</a>
      <a class="rbn__pill" href="#/apply">Apply <span aria-hidden="true">+</span></a>
      <button class="rbn__menu" data-act="drawer" aria-label="Open menu" aria-expanded="false"><i></i><i></i></button>
    </div></div>
    <div class="mega mega--tt" id="mega-training" data-open="false"><div class="mega__in">
      <div class="mega__cols">${FH.NAV_TT.map(c=>`<div><h4>${c.h}</h4><ul>${c.l.map(([u,t,x])=>`<li><a href="${u}"${x==='dl'?' download':''}>${t}</a></li>`).join('')}</ul></div>`).join('')}</div>
      <div class="mega__foot"><span>New to teaching? <a href="#/training" style="text-transform:none;letter-spacing:0;font-weight:400;text-decoration:underline">Start here</a></span><a href="#/apply">Apply &amp; Enroll</a></div>
    </div></div></header>
  <div class="drawer drawer--rb" id="drawer" data-open="false" aria-hidden="true">
    <div class="rbd__head"><a href="#/" class="lockup">flowhouse <em>education</em><span class="dot">.</span></a><div class="rbd__hr"><a class="rbn__pill" href="#/apply">Apply <span aria-hidden="true">+</span></a><button class="rbd__close" data-act="drawer" aria-label="Close menu">Close</button></div></div>
    <nav class="rbd__links" aria-label="Mobile">${big.map(([u,t])=>`<a href="${u}">${t}</a>`).join('')}</nav>
    <div class="rbd__meta">
      <a class="rbn__pill rbn__pill--lg" href="#/apply">Apply &amp; Enroll <span aria-hidden="true">+</span></a>
      <a href="${acc[0]}">${acc[1]}</a>
      <p class="rbd__k">Sample manuals</p>
      ${FH.NAV_TT[1].l.map(([u,t])=>`<a href="${u}" download>${t} \u2193</a>`).join('')}
      <button class="rbd__study" data-act="theme">${FH.theme==='dark'?'Study mode: on':'Study mode: off'}</button>
    </div></div>`;
};
FH.footer = () => `<footer class="ftr ftr--ac"><div class="wrap">
  <p class="ftr__big">The study of movement.<br><span>The art of teaching.</span></p>
  <div class="ftr__grid ftr__grid--5">
    <div><div class="lockup">flowhouse <em>education</em><span class="dot">.</span></div><p class="mt-s small" style="max-width:30ch">The education branch of Flowhouse. For instructors everywhere.</p></div>
    ${FH.SECTIONS.map(s=>`<div><h5>${s.t}</h5><ul>${s.links.map(([u,t])=>`<li><a href="${u}">${t}</a></li>`).join('')}</ul></div>`).join('')}
  </div>
  <div class="ftr__base"><span>\u00a9 2026 Flowhouse. No accreditation or continuing-education credit is claimed.</span><span><a href="#/private-studio-training">Private Studio Training</a> · <a href="#/policies">Training Policies</a> · <a href="mailto:${FH.site.contactEmail}">${FH.site.contactEmail}</a> · <a href="#/system">What works today</a> · <a href="${FH.site.studioUrl}" target="_blank" rel="noopener">flowhouserb.com</a></span></div>
</div></footer>`;

/* ---------- hub layout: section sub-navigation ---------- */
FH.hub = (path, secId, inner, opts={}) => {
  const s=FH.SECTIONS.find(x=>x.id===secId);
  const cur=(h)=> path===h || (h!=='#/collective' && path.startsWith(h+'/')) || (h==='#/index'&&path.startsWith('#/movement/')) ? 'aria-current="page"':'';
  return `<div class="hub ${opts.cls||''}"><nav class="hubnav no-print" aria-label="${s.t}"><div class="wrap hubnav__in"><span class="hubnav__t">${s.t}</span><div class="hubnav__links">${s.links.map(([h,t])=>`<a href="${h}" ${cur(h)}>${t}</a>`).join('')}</div></div></nav><main id="main" class="hub__main">${inner}</main></div>`;
};
FH.mast = (eyebrow, title, lede='', right='') => `<header class="mast wrap"><div><p class="eyebrow">${eyebrow}</p><h1 class="mast__t">${title}</h1>${lede?`<p class="mast__l">${lede}</p>`:''}</div>${right?`<div class="mast__r">${right}</div>`:''}</header>`;
FH.phBox = (label, d='') => `<div class="phbox"><span class="phbox__k">Placeholder</span><p>${esc(label)}</p>${d?`<p class="xs muted">${esc(d)}</p>`:''}</div>`;
FH.protoNote = (t) => `<div class="pnote"><span class="pnote__k">${FH.ic.lock} Prototype</span><span>${t}</span></div>`;
FH.liveNote = (t) => `<div class="pnote pnote--live"><span class="pnote__k">Working</span><span>${t}</span></div>`;
FH.signedIn = () => FH.state.role!=='visitor';
FH.requireSignIn = (path) => { if(FH.signedIn()) return null; location.hash='#/login?next='+encodeURIComponent(path); return ''; };

/* ---------- daily and weekly features (rotate by date, no backend needed) ---------- */
const now=new Date(); const DAY=Math.floor((now - now.getTimezoneOffset()*6e4)/864e5); const WEEK=Math.floor((DAY+3)/7); const MON=now.getFullYear()*12+now.getMonth();
const pick=(arr,seed)=>arr.length?arr[((seed%arr.length)+arr.length)%arr.length]:null;
FH.daily = {
  movement(){ return pick(FH.moves.filter(m=>m.photo), DAY*7+3); },
  cue(){ const pool=FH.moves.filter(m=>Array.isArray(m.raw.cues)&&m.raw.cues.length); const m=pick(pool, DAY*13+5); return m?{t:m.raw.cues[DAY%m.raw.cues.length], m}:null; },
  anatomy(){ const pool=FH.muscleList.filter(m=>m.action&&m.src!=='draft'); const m=pick(pool, WEEK); return m?{m, q:String(m.action).split(/(?<=\.)\s/)[0]}:null; },
  challenge(){ return pick(FH.challenges, WEEK); },
  reading(){ return pick(FH.fbReferences||[], MON); },
  playlist(){ return FH.playlists.find(p=>p.featured)||FH.playlists[0]; }
};
FH.todayStrip = () => {
  const mv=FH.daily.movement(), cu=FH.daily.cue(), an=FH.daily.anatomy(), ch=FH.daily.challenge(), rd=FH.daily.reading(), pl=FH.daily.playlist();
  const d=now.toLocaleDateString(undefined,{weekday:'long', month:'long', day:'numeric'});
  return `<section class="today"><div class="wrap">
   <div class="today__head"><p class="eyebrow">Today at the academy · ${esc(d)}</p><span class="xs muted">Changes daily and weekly</span></div>
   <div class="today__grid">
    ${mv?`<a class="tday tday--move" href="#/movement/${mv.prog}/${mv.id}"><figure class="tday__img bwh"><img src="${esc(mv.photo)}" alt="${esc(mv.name)}"></figure><p class="eyebrow">Movement of the day</p><p class="tday__t">${esc(mv.name)}</p><p class="xs muted">${esc(FH.methodName(mv.prog))} · ${esc(mv.section)}</p></a>`:''}
    ${cu?`<div class="tday tday--cue"><p class="eyebrow">Cue of the day</p><blockquote class="tday__q">\u201c${esc(cu.t.replace(/\.$/,''))}.\u201d</blockquote><a class="xs tlink" href="#/movement/${cu.m.prog}/${cu.m.id}">${esc(cu.m.name)}</a> <button class="xs tlink" data-act="cueToNotebook" data-t="${esc(cu.t)}" data-src="${esc(cu.m.name)}">Save to Notebook</button></div>`:''}
    ${an?`<div class="tday"><p class="eyebrow">Weekly anatomy question</p><p class="tday__s">Which muscle is this?</p><p class="small mt-s">${esc(an.q)}</p><details class="reveal mt-s"><summary class="xs tlink">Reveal</summary><a class="mlink small" href="#/anatomy-lab?m=${an.m.id}">${esc(an.m.name)}</a></details></div>`:''}
    ${ch?`<div class="tday"><p class="eyebrow">Weekly sequencing challenge</p><p class="small mt-s">${esc(ch)}</p><a class="xs tlink mt-s" style="display:inline-block" href="#/build">Open Build Your Flow</a></div>`:''}
    ${rd?`<a class="tday" href="#/reading-room"><p class="eyebrow">Monthly reading · from the manual bibliography</p><p class="small mt-s">${esc(rd.t.replace(/^\d+\.\s*/,'').replace(/^†\s*/,''))}</p></a>`:''}
    <a class="tday" href="#/sound-room"><p class="eyebrow">Featured playlist</p><p class="tday__s">${esc(pl.t)}</p><p class="xs muted">${esc(pl.method)}${pl.featured?' · '+esc(pl.featured):''}</p></a>
    <div class="tday"><p class="eyebrow">Featured instructor</p>${FH.phBox('A Flowhouse-trained instructor, featured monthly')}</div>
    <a class="tday tday--wide" href="#/reading-room"><p class="eyebrow">Letter from the founder</p>${FH.phBox('Published monthly in The Reading Room')}</a>
   </div></div></section>`;
};
FH.acts.cueToNotebook = (el) => { const N=FH.store.get('nb',[]); N.unshift({id:'n'+Date.now(), cat:'cues', title:el.dataset.src, body:el.dataset.t, at:Date.now(), tags:[]}); FH.store.set('nb',N); FH.toast('Cue saved to your Notebook'); };

/* ---------- homepage additions (existing homepage kept) ---------- */
const wrapRoute=(pat, fn)=>{ const r=FH.routes.find(x=>x.rx.test(pat)); if(r){ const o=r.fn; r.fn=(p,path)=>fn(o,p,path); } };
wrapRoute('#/', (orig,p,path) => { const h=orig(p,path); const k=h.indexOf('<!--/edu-top-->'); const i=k>-1?k+15:h.indexOf('</section>')+10;
  const pillars=`<section class="pillars4"><div class="wrap"><p class="manifesto">An exclusive, modern movement academy. <span>Built for the whole of a teaching career, not a single weekend.</span></p>
   <div class="p4">${FH.SECTIONS.map((s,k)=>`<a class="p4__i" href="${s.links[0][0]}"><figure class="bwh"><img src="${s.img}" alt="" loading="lazy"></figure><span class="p4__n">${pad(k+1)}</span><p class="p4__t">${s.t}</p><p class="small muted">${s.line}</p><ul>${s.links.map(([,t])=>`<li>${t}</li>`).join('')}</ul></a>`).join('')}</div></div></section>`;
  return h; });

/* ---------- sign in ---------- */
wrapRoute('#/login', () => { FH._title='Sign in'; const next=FH.query().next||'#/portal';
  return `<section class="login"><figure class="login__img"><img src="img/bw/tezza-0754.jpg" alt="An instructor at the barre in the Flowhouse studio"><figcaption><p class="login__q">Never stop<br>being a student.</p></figcaption></figure>
   <div class="login__f"><div class="login__in"><p class="eyebrow">The Teacher Room</p><h1 class="login__t">Welcome back<span class="dot">.</span></h1><p class="muted mt-s">Sign in to your private instructor portal.</p>
    <form id="loginForm" class="mt-l stack" data-next="${esc(next)}" autocomplete="off">
     <label class="ufield"><span>First name</span><input name="name" required placeholder="Your first name" value="${esc(FH.state.name&&FH.roles[FH.state.role]&&FH.state.name!==FH.roles[FH.state.role].label?FH.state.name:'')}"></label>
     <label class="ufield"><span>Email</span><input name="email" type="email" placeholder="you@example.com"></label>
     <label class="ufield"><span>Password</span><input name="pw" type="password" placeholder="Not required in the preview" disabled></label>
     <label class="ufield"><span>Preview as</span><select name="role">${Object.entries(FH.roles).filter(([k])=>k!=='visitor').map(([k,v])=>`<option value="${k}" ${k==='student'?'selected':''}>${v.label}</option>`).join('')}</select></label>
     <button class="btn btn--wide mt" type="submit">Enter the Teacher Room</button>
    </form>
    ${FH.protoNote('Secure accounts are not connected yet, so there is no password. Your name personalises the preview, and everything you save stays in this browser tab until you reload.')}
   </div></div></section>`; });
document.addEventListener('submit', (e) => { if(e.target.id!=='loginForm') return; e.preventDefault(); const f=Object.fromEntries(new FormData(e.target));
  FH.setRole(f.role||'student', (f.name||'').trim()||FH.roles[f.role||'student'].label); location.hash=e.target.dataset.next||'#/portal'; FH.toast('Welcome, '+FH.state.name); });

/* ---------- method helpers ---------- */
FH.methodName = (p) => ({ff:'FlowFormer', fb:'flowbarre', ry:'FlowFormer Yin'})[p]||p;
const GROUPS = {'Shoulders & arms':['deltoid','biceps-brachii','triceps-brachii','rotator-cuff','levator-scapulae'],'Chest & back':['pectoralis-major-minor','trapezius','rhomboids','latissimus-dorsi','serratus-anterior','erector-spinae','multifidus','quadratus-lumborum'],'Core':['transversus-abdominis','rectus-abdominis','internal-external-obliques','the-diaphragm-the-core-connection','the-pelvic-floor'],'Hips & glutes':['gluteal-muscles','piriformis','hip-flexors','tensor-fasciae-latae','adductors-abductors'],'Legs':['quadriceps','hamstrings','iliotibial-band','calves-feet','tibialis-anterior'],'Feet':['the-feet','calves-feet']};
const groupsOf=(m)=>{ const g=Object.entries(GROUPS).filter(([,ids])=>m.muscles.some(id=>ids.includes(id))).map(([k])=>k);
  if(!g.length && m.prog==='ry'){ const t=(m.raw.focus||'').toLowerCase(); if(/hip|glute|rotator/.test(t)) g.push('Hips & glutes'); if(/hamstring|quad|calf|leg|it band|itb/.test(t)) g.push('Legs'); if(/spine|back|chest|heart|rib|intercostal|trap|neck|shoulder/.test(t)) g.push('Chest & back'); if(/arm|tricep/.test(t)) g.push('Shoulders & arms'); if(/foot|feet|toe|sole/.test(t)) g.push('Feet'); }
  return g.length?g:['Full body']; };
const posOf=(m)=>{ if(m.position&&m.position!=='—') return m.position; const t=((m.raw.setup||[]).join(' ')+' '+m.name).toLowerCase();
  return /lie on your back|supine|reclined|on your back/.test(t)?'Supine':/kneel|quadruped|all fours|puppy/.test(t)?'Kneeling':/side-lying|on your side/.test(t)?'Side-lying':/prone|belly|face down/.test(t)?'Prone':/seated|sit /.test(t)?'Seated':/stand/.test(t)?'Standing':'Varies'; };
const equipOf=(m)=>{ const e=new Set([m.equipment==='Mat / open floor'?'Mat':m.equipment]); (m.props||[]).forEach(p=>{ if(!/^none$/i.test(p)) e.add(p.replace(/^a /i,'').replace(/s$/,'')=== 'Strap'?'Straps':p); }); return [...e]; };
const springOf=(m)=>{ if(m.prog==='fb') return 'No springs (barre)'; const s=String(m.prog==='ff'?m.spring:m.raw.springs||'').trim(); if(!s) return 'Not specified'; if(m.prog==='ff') return s; const k=s.split(/[·;,(]| or | add /)[0].trim(); return k ? k[0].toUpperCase()+k.slice(1) : 'Not specified'; };
const levelOf=(m)=>m.difficulty;
FH.mvMeta = (m) => (m._meta=m._meta||{groups:groupsOf(m), pos:posOf(m), equip:equipOf(m), spring:springOf(m)});

/* ---------- THE MOVEMENT INDEX ---------- */
const MF=[['prog','Methodology',m=>FH.methodName(m.prog)],['group','Muscle group',m=>FH.mvMeta(m).groups],['equip','Equipment',m=>FH.mvMeta(m).equip],['pos','Body position',m=>FH.mvMeta(m).pos],['level','Difficulty',levelOf],['cat','Movement category',m=>m.section],['spring','Spring resistance',m=>FH.mvMeta(m).spring]];
FH.mi = FH.mi || {q:'', f:{}, sort:'method'};
const miFiltered=()=>{ const q=FH.mi.q.trim().toLowerCase(); let L=FH.moves.filter(m=>{ if(q && !(m.name+' '+(m.primary||[]).join(' ')+' '+m.section+' '+(m.raw.focus||'')+' '+m.pattern).toLowerCase().includes(q)) return false;
  for(const [k,,get] of MF){ const v=FH.mi.f[k]; if(!v) continue; const g=get(m); if(Array.isArray(g)?!g.includes(v):g!==v) return false; } return true; });
  if(FH.mi.sort==='az') L=[...L].sort((a,b)=>a.name.localeCompare(b.name)); return L; };
const optsOf=(get)=>{ const s=new Set(); FH.moves.forEach(m=>{ const v=get(m); (Array.isArray(v)?v:[v]).forEach(x=>x&&s.add(x)); }); return [...s].sort(); };
FH.mvCard = (m) => { const key='ex:'+m.prog+':'+m.id, fav=FH.inSet('savedEx',key), M=FH.mvMeta(m);
  return `<article class="mv"><a href="#/movement/${m.prog}/${m.id}" class="mv__a"><figure class="mv__img bwh">${m.photo?`<img src="${esc(m.photo)}" alt="${esc(m.name)}" loading="lazy" decoding="async">`:`<span class="mv__ph">Photography to come</span>`}</figure>
   <div class="mv__b"><p class="mv__k"><span>${esc(FH.methodName(m.prog))}</span><span>${esc(m.section)}</span></p><h3 class="mv__t">${esc(m.name)}</h3><p class="mv__m">${esc(M.pos)} · ${esc(m.prog==='ry'?(m.raw.hold||'Hold to be set'):m.difficulty)}${m.prog!=='fb'?' · '+esc(M.spring):''}</p></div></a>
   <button class="mv__fav ${fav?'is-on':''}" data-act="fav" data-k="${key}" aria-pressed="${fav}" aria-label="${fav?'Remove from favorites':'Save to favorites'}">${FH.ic.heart}</button></article>`; };
FH.acts.fav = (el) => { const on=FH.toggleSet('savedEx', el.dataset.k); el.classList.toggle('is-on',on); el.setAttribute('aria-pressed',on); FH.toast(on?'Saved to your favorites':'Removed from favorites'); };
const miGrid=()=>{ const L=miFiltered(); const act=Object.entries(FH.mi.f).filter(([,v])=>v);
  return `<div class="mi__bar"><p class="mi__n"><b class="tnum">${L.length}</b> movements</p><div class="mi__act">${act.map(([k,v])=>`<button class="fchip" data-act="miRm" data-k="${k}">${esc(v)} ${FH.ic.close}</button>`).join('')}${act.length||FH.mi.q?`<button class="tlink xs" data-act="miClear">Clear all</button>`:''}</div></div>
   ${L.length?`<div class="mvgrid">${L.map(FH.mvCard).join('')}</div>`:`<div class="empty-ed"><p class="h3">Nothing matches yet.</p><p class="muted mt-s">Try removing a filter.</p></div>`}`; };
route('#/index', (p, path) => { const g=FH.requireSignIn(path); if(g!==null) return g; FH._title='The Movement Index';
  const q=FH.query(); if(q.prog){ FH.mi.f={prog:FH.methodName(q.prog)}; }
  const n={ff:0,fb:0,ry:0}; FH.moves.forEach(m=>n[m.prog]++);
  return FH.hub(path,'library', FH.mast('The Library · 01','The Movement <span class="it">Index</span><span class="dot">.</span>', `${FH.moves.length} movements across ${FH.isPaused('ry')?'two':'three'} methods, drawn from the manuals. Every movement has its own page, ready for film.`, `<div class="mast__stats"><div><b>${n.ff}</b><span>FlowFormer</span></div><div><b>${n.fb}</b><span>flowbarre</span></div>${FH.isPaused('ry')?'':`<div><b>${n.ry}</b><span>FlowFormer Yin</span></div>`}</div>`)+
   `<div class="wrap mi"><div class="mi__search">${FH.ic.search}<input type="search" placeholder="Search by name, muscle or focus" value="${esc(FH.mi.q)}" data-input="miq" aria-label="Search movements"></div>
    <div class="mi__filters">${MF.map(([k,l,get])=>`<label class="sel"><span>${l}</span><select data-change="mif" data-k="${k}"><option value="">All</option>${optsOf(get).map(o=>`<option ${FH.mi.f[k]===o?'selected':''}>${esc(o)}</option>`).join('')}</select></label>`).join('')}
     <label class="sel"><span>Order</span><select data-change="mis"><option value="method" ${FH.mi.sort==='method'?'selected':''}>By method</option><option value="az" ${FH.mi.sort==='az'?'selected':''}>A to Z</option></select></label></div>
    <p class="xs muted mt-s">Body position, muscle group and equipment for flowbarre are classified from the manual text and need review.</p>
    <div id="miGrid" class="mt">${miGrid()}</div></div>`);
});
FH.changes.miq=(el)=>{ FH.mi.q=el.value; FH.$('#miGrid').innerHTML=miGrid(); };
FH.changes.mif=(el)=>{ FH.mi.f[el.dataset.k]=el.value; FH.$('#miGrid').innerHTML=miGrid(); };
FH.changes.mis=(el)=>{ FH.mi.sort=el.value; FH.$('#miGrid').innerHTML=miGrid(); };
FH.acts.miRm=(el)=>{ delete FH.mi.f[el.dataset.k]; FH.rerender(); };
FH.acts.miClear=()=>{ FH.mi={q:'',f:{},sort:FH.mi.sort}; FH.rerender(); };

/* ---------- movement page ---------- */
const list=(v)=>{ const a=Array.isArray(v)?v:(v?String(v).split(/(?<=[.;])\s+(?=[A-Z])/).filter(Boolean):[]); return a; };
const ul=(a,cls='')=>`<ul class="mlist ${cls}">${a.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`;
const mlinks=(arr)=>arr.map(s=>{const id=FH.muscleFor(s); return id?`<a class="mlink" href="#/anatomy-lab?m=${id}">${esc(s)}</a>`:esc(s);}).join(', ');
route('#/movement/:prog/:id', (p, path) => { const g=FH.requireSignIn(path); if(g!==null) return g;
  const m=FH.moveById[p.prog+':'+p.id]; if(!m) return null; const e=m.raw, M=FH.mvMeta(m); FH._title=m.name;
  const r=FH.store.get('recentMoves',[]).filter(k=>k!==m.prog+':'+m.id); r.unshift(m.prog+':'+m.id); FH.store.set('recentMoves', r.slice(0,12));
  const key='ex:'+m.prog+':'+m.id, fav=FH.inSet('savedEx',key);
  const S=(n,t,body)=>`<section class="msec" id="s-${n}"><p class="msec__n">${pad(n)}</p><div><h2 class="msec__t">${t}</h2><div class="msec__b">${body}</div></div></section>`;
  const or=(a,label)=>a&&a.length?ul(a):FH.phBox(label+' · to be written by Flowhouse');
  const start = m.prog==='fb'? list(e.setup) : list(e.setup);
  const focus = m.prog==='ry' ? (e.focus?`<p class="msec__lead">${esc(e.focus)}</p>`:'') : `<dl class="mkv"><dt>Primary</dt><dd>${mlinks(e.primary||[])||'—'}</dd><dt>Secondary</dt><dd>${mlinks(e.secondary||[])||'—'}</dd>${e.focus?`<dt>Focus</dt><dd>${esc(e.focus)}</dd>`:''}</dl>`;
  const mistakes = m.prog==='ff'? [...list(e.mistakes),...list(e.compensations)] : m.prog==='fb'? list(e.compensations) : [];
  const mods = m.prog==='ry'? list(e.variations) : list(e.regressions);
  const prog = m.prog==='ry'? [] : list(e.progressions);
  const safety = m.prog==='ry'? list(e.cautions) : [...list(e.safety), ...list(e.contra).map(x=>'Contraindication: '+x)];
  const photos = m.prog==='ff' ? (m.photo?[{src:m.photo,cap:''}]:[]) : (e.photos||[]);
  const related = FH.moves.filter(x=>x!==m && x.prog===m.prog && x.section===m.section).slice(0,4);
  const facts=[['Method',FH.methodName(m.prog)],['Category',m.section],['Body position',M.pos],['Difficulty',m.difficulty],['Springs',m.prog==='fb'?'No springs (barre)':(m.prog==='ff'?(e.springNote||e.spring):e.springs)||'—'],['Equipment',m.prog==='fb'?e.equipment:m.prog==='ff'?e.equipment:(e.props&&!/^none$/i.test(e.props)?'FlowFormer · '+e.props:'FlowFormer')],[m.prog==='ry'?'Hold':'Counts & reps',m.prog==='ry'?e.hold:m.prog==='fb'?e.reps:null],['Source',m.prog==='ff'?'FlowFormer manual · Part 8':(m.prog==='fb'?'flowbarre':'Reformer Yin')+' manual · '+e.code+(e.page?' · p. '+e.page:'')]].filter(x=>x[1]);
  return FH.hub(path,'library', `<div class="wrap mvp">
   <p class="crumb"><a href="#/index">Movement Index</a> <span>/</span> ${esc(FH.methodName(m.prog))} <span>/</span> ${esc(m.section)}</p>
   <header class="mvp__h"><p class="eyebrow">${esc(FH.methodName(m.prog))}${m.prog!=='ff'?' · '+esc(e.code):''} · ${esc(m.section)}</p><h1 class="mvp__t">${esc(m.name)}<span class="dot">.</span></h1>${e.lede?`<p class="mast__l">${esc(e.lede)}</p>`:''}</header>
   ${FH.A3?FH.A3.open(m):''}${(m.video||e.video)?FH.videoEmbed(m.video||e.video,m.name):''}<div class="film"${(m.video||e.video)?' hidden':''}><div class="film__in">${photos[0]?`<img src="${esc(photos[0].src)}" alt="" class="film__poster">`:''}<div class="film__c"><span class="film__play">${FH.ic.play}</span><p class="eyebrow" style="color:#d9d6cf">Video demonstration</p><p class="film__t">Film in production</p><p class="xs" style="color:#b9b5ad">Add the video to this movement in js/data when it is filmed.</p></div></div></div>
   ${photos.length>1?`<div class="mvp__strip">${photos.map(ph=>`<figure><img src="${esc(ph.src)}" alt="${esc(m.name+(ph.cap?': '+ph.cap:''))}" loading="lazy"><figcaption>${esc(ph.cap)}</figcaption></figure>`).join('')}</div>`:''}${FH.A3?FH.A3.close(m):''}
   <div class="mvp__grid"><div>
    ${S(1,'Starting position', or(start,'Starting position'))}
    ${S(2,'Execution', or(list(e.execution),'Execution'))}
    ${S(3,'Anatomical focus', focus || FH.phBox('Anatomical focus · to be written by Flowhouse'))}
    ${S(4,'Teaching cues', list(e.cues).length?ul(list(e.cues),'mlist--cue'):FH.phBox('Teaching cues · to be written by Flowhouse'))}
    ${S(5,'Common mistakes', or(mistakes,'Common mistakes'))}
    ${S(6,'Modifications', or(mods,'Modifications'))}
    ${S(7,'Progressions', or(prog,'Progressions'))}
    ${S(8,'Safety considerations', safety.length?`<div class="safety">${ul(safety)}</div>`:FH.phBox('Safety considerations · to be written by Flowhouse'))}
   </div><aside class="mvp__side"><dl class="facts">${facts.map(([k,v])=>`<dt>${k}</dt><dd>${esc(v)}</dd>`).join('')}</dl>
    <div class="stack-s mt"><button class="btn btn--wide ${fav?'':'btn--ghost'}" data-act="favPage" data-k="${key}">${FH.ic.heart} ${fav?'Saved to favorites':'Save to favorites'}</button><button class="btn btn--wide btn--ghost" data-act="addToFlow" data-m="${m.prog}:${m.id}">${FH.ic.plus} Add to Build Your Flow</button></div>
    <label class="ufield mt"><span>Your notes</span><textarea rows="4" data-change="mvNote" data-k="${m.prog}:${m.id}" data-title="${esc(m.name)}" placeholder="Notes for teaching this movement">${esc((FH.store.get('nb',[]).find(n=>n.ref===m.prog+':'+m.id)||{}).body||'')}</textarea></label><p class="xs muted">Saved to The Notebook.</p>
   </aside></div>
   ${related.length?`<section class="mt-xl"><p class="eyebrow">More from ${esc(m.section)}</p><div class="mvgrid mvgrid--4 mt">${related.map(FH.mvCard).join('')}</div></section>`:''}
  </div>`);
});
FH.acts.favPage=(el)=>{ const on=FH.toggleSet('savedEx', el.dataset.k); FH.rerender(); FH.toast(on?'Saved to your favorites':'Removed from favorites'); };
FH.changes.mvNote=(el)=>{ const N=FH.store.get('nb',[]); const i=N.findIndex(n=>n.ref===el.dataset.k); const v=el.value.trim();
  if(i>=0){ if(v){N[i].body=v; N[i].at=Date.now();} else N.splice(i,1); } else if(v) N.unshift({id:'n'+Date.now(), ref:el.dataset.k, cat:'cues', title:el.dataset.title, body:v, at:Date.now(), tags:[]});
  FH.store.set('nb',N); FH.toast('Saved to The Notebook'); };

/* ---------- THE ANATOMY LAB ---------- */
FH.alab = FH.alab || {view:'anterior', sel:null, mode:'explore', tone:'plate', q:null, score:0, n:0};
const labSpots=(view)=>FH.bodyMap.muscles.spots.map(s=>({...s, x: view==='anterior'?s.x*2:(s.x-50)*2})).filter(s=>view==='anterior'?s.x<100&&s.x>=0&&s.x<=100:s.x>=0).filter(s=>s.x>=0&&s.x<=100);
const viewSpots=(v)=>FH.bodyMap.muscles.spots.filter(s=>v==='anterior'?s.x<50:s.x>=50).map(s=>({...s, x:v==='anterior'?s.x*2:(s.x-50)*2}));
const newQ=()=>{ const sp=viewSpots(FH.alab.view); const s=sp[Math.floor(Math.random()*sp.length)]; FH.alab.q=s.m; };
route('#/anatomy-lab', (p, path) => { const g=FH.requireSignIn(path); if(g!==null) return g; FH._title='The Anatomy Lab';
  const q=FH.query(); if(q.m && FH.muscles[q.m]){ FH.alab.sel=q.m; FH.alab.mode='explore'; const sp=FH.bodyMap.muscles.spots.find(s=>s.m===q.m); if(sp) FH.alab.view=sp.x<50?'anterior':'posterior'; }
  const L=FH.alab, sp=viewSpots(L.view), M=L.sel&&FH.muscles[L.sel];
  if(L.mode==='quiz' && !L.q) newQ();
  const rel = M ? FH.movesForMuscle(M.id).slice(0,6) : [];
  const panel = L.mode==='quiz' ? `<div class="lab__p"><p class="eyebrow">Find the muscle · ${L.view}</p><p class="lab__name">${esc((FH.muscles[L.q]||{}).name||'')}</p><p class="muted mt-s">Select it on the figure.</p><p class="lab__score mt-l"><b class="tnum">${L.score}</b> / <span class="tnum">${L.n}</span> correct</p><div class="row mt"><button class="btn btn--ghost btn--sm" data-act="labSkip">Skip</button><button class="tlink xs" data-act="labMode" data-v="explore">Back to explore</button></div></div>`
   : M ? `<div class="lab__p"><p class="eyebrow">${M.src==='fb'?'flowbarre manual':M.src==='draft'?'Proposed draft':'FlowFormer manual'}${M.page?' · p. '+M.page:''}</p><p class="lab__name">${esc(M.name)}</p>${M.lede?`<p class="muted mt-s">${esc(M.lede)}</p>`:''}
     <dl class="mkv mt">${M.action?`<dt>Function</dt><dd>${esc(M.action)}</dd>`:''}${M.origin?`<dt>Origin</dt><dd>${esc(M.origin)}</dd>`:''}${M.insertion?`<dt>Insertion</dt><dd>${esc(M.insertion)}</dd>`:''}</dl>
     ${(M.apparatus||[]).length?`<p class="eyebrow mt">In movement</p>${ul(M.apparatus.slice(0,2))}`:''}
     <p class="eyebrow mt">Related Flowhouse exercises</p>${rel.length?`<ul class="rel">${rel.map(x=>`<li><a href="#/movement/${x.prog}/${x.id}"><span>${esc(x.name)}</span><small>${esc(FH.methodName(x.prog))}</small></a></li>`).join('')}</ul>`:'<p class="small muted">No exercises linked yet.</p>'}
     <div class="row row--wrap mt"><a class="btn btn--sm" href="#/muscle/${M.id}">Full profile</a><a class="btn btn--sm btn--ghost" href="#/study?deck=muscles">Study flashcards</a></div></div>`
   : `<div class="lab__p"><p class="eyebrow">${L.view==='anterior'?'Anterior':'Posterior'} · superficial muscles</p><p class="lab__name">Select a muscle.</p><p class="muted mt-s">Numbers on the figure open each muscle: its function, how it moves and where it shows up in Flowhouse exercises.</p><ol class="lab__idx mt">${sp.map((s,i)=>`<li><button data-act="labSel" data-m="${s.m}"><span class="tnum">${pad(i+1)}</span>${esc(s.l)}</button></li>`).join('')}</ol></div>`;
  return FH.hub(path,'library', FH.mast('The Library · 02','The Anatomy <span class="it">Lab</span><span class="dot">.</span>','Explore the superficial muscles, front and back. Select any muscle to learn what it does and where you will find it in class.')+
   `<div class="wrap"><div class="lab__bar"><div class="seg" role="group" aria-label="View">${['anterior','posterior'].map(v=>`<button class="${L.view===v?'is-on':''}" data-act="labView" data-v="${v}">${v[0].toUpperCase()+v.slice(1)}</button>`).join('')}</div>
     <div class="seg" role="group" aria-label="Mode">${[['explore','Explore'],['quiz','Quiz']].map(([v,t])=>`<button class="${L.mode===v?'is-on':''}" data-act="labMode" data-v="${v}">${t}</button>`).join('')}</div>
     <div class="seg" role="group" aria-label="Plate tone">${[['plate','Plate'],['mono','Monochrome']].map(([v,t])=>`<button class="${L.tone===v?'is-on':''}" data-act="labTone" data-v="${v}">${t}</button>`).join('')}</div>
     <a class="tlink xs" href="#/anatomy/home">The full Anatomy Library</a></div>
    <div class="lab"><figure class="lab__fig lab__fig--${L.view} ${L.tone==='mono'?'is-mono':''}"><img src="${FH.bodyMap.muscles.img}" alt="${L.view==='anterior'?'Anterior':'Posterior'} view of the superficial muscles">
      ${sp.map((s,i)=>`<button class="pin ${L.sel===s.m&&L.mode==='explore'?'is-on':''}" style="left:${s.x}%;top:${s.y}%" data-act="${L.mode==='quiz'?'labAns':'labSel'}" data-m="${s.m}" aria-label="${L.mode==='quiz'?'Muscle '+(i+1):esc(s.l)}"><span>${i+1}</span>${L.mode==='explore'?`<em>${esc(s.l)}</em>`:''}</button>`).join('')}
      <figcaption class="cap">${esc(FH.anatCredit||'')}</figcaption></figure>${panel}</div>
    <div class="lab__more"><a class="lab__mi" href="#/study?deck=muscles"><p class="eyebrow">Study</p><p class="h4">Muscle flashcards</p></a><a class="lab__mi" href="#/study?tab=quiz&kind=anatomy"><p class="eyebrow">Test</p><p class="h4">Anatomy quiz</p></a><a class="lab__mi" href="#/anatomy/encyclopedia"><p class="eyebrow">Reference</p><p class="h4">Muscle encyclopedia</p></a><a class="lab__mi" href="#/anatomy/glossary"><p class="eyebrow">Language</p><p class="h4">Glossary</p></a></div>
   </div>`);
});
FH.acts.labView=(el)=>{ FH.alab.view=el.dataset.v; FH.alab.sel=null; if(FH.alab.mode==='quiz') newQ(); history.replaceState?FH.rerender():FH.rerender(); };
FH.acts.labMode=(el)=>{ FH.alab.mode=el.dataset.v; FH.alab.q=null; if(el.dataset.v==='quiz'){FH.alab.score=0; FH.alab.n=0;} if(location.hash.includes('?')) location.hash='#/anatomy-lab'; else FH.rerender(); };
FH.acts.labTone=(el)=>{ FH.alab.tone=el.dataset.v; FH.rerender(); };
FH.acts.labSel=(el)=>{ FH.alab.sel=el.dataset.m; if(location.hash.includes('?')) location.hash='#/anatomy-lab'; else FH.rerender(); };
FH.acts.labAns=(el)=>{ const ok=el.dataset.m===FH.alab.q; FH.alab.n++; if(ok) FH.alab.score++; FH.toast(ok?'Correct':'Not quite. That was the '+(FH.muscles[el.dataset.m]||{}).name); const h=FH.store.get('quizHist',[]); h.unshift({kind:'Anatomy Lab', s:ok?1:0, n:1, at:Date.now()}); FH.store.set('quizHist',h.slice(0,300)); newQ(); FH.rerender(); };
FH.acts.labSkip=()=>{ newQ(); FH.rerender(); };

/* ---------- THE SOUND ROOM ---------- */
FH.snd = FH.snd || {method:'', energy:'', tempo:'', bpm:Number(FH.store.get('bpm',120)), beats:4, on:false, taps:[]};
const embed=(id,h=152)=>`<iframe title="flowhouse playlist on Spotify" src="https://open.spotify.com/embed/playlist/${id}?utm_source=generator&theme=0" width="100%" height="${h}" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy" style="border:0;border-radius:12px"></iframe>`;
const plList=()=>{ const S=FH.snd; const L=FH.playlists.filter(p=>(!S.method||p.method===S.method)&&(!S.energy||p.energy===S.energy)&&(!S.tempo||p.bpm===S.tempo));
  return L.length?`<div class="pls">${L.map(p=>`<div class="pl"><div class="pl__h"><p class="pl__t">${esc(p.t)}</p><p class="xs muted">${esc(p.method)} · ${p.energy?esc(p.energy):'Energy not tagged'} · ${p.bpm?esc(p.bpm):'Tempo not tagged'}</p></div>${embed(p.id)}</div>`).join('')}</div>`
   : `<div class="empty-ed"><p class="h4">No playlists are tagged ${S.energy?'“'+esc(S.energy)+'”':''}${S.tempo?' at '+esc(S.tempo):''} yet.</p><p class="small muted mt-s">Add energy and tempo to each playlist in js/data/academy.js and they will appear here.</p></div>`; };
route('#/sound-room', (p, path) => { FH._title='The Sound Room'; const S=FH.snd; const ft=FH.daily.playlist();
  const meths=[...new Set(FH.playlists.map(p=>p.method))];
  const lessons=FH.musicLessons.map(k=>{const [src,code]=k.split(':'); return FH.topicsByCode(src,code)[0];}).filter(Boolean);
  const lessonLink=(t)=>{ const l=Object.values(FH.lessonById).find(x=>x.topic===t); return l?`#/lesson/${l.course}/${l.id}`:'#/training'; };
  return FH.hub(path,'library', FH.mast('The Library · 03','The Sound <span class="it">Room</span><span class="dot">.</span>','Music, tempo and musicality. Find the playlist, find the beat, then teach to it.')+
   `<div class="wrap">
    <section class="snd__feat"><div><p class="eyebrow">Featured this month${ft.featured?' · '+esc(ft.featured):''}</p><p class="snd__ft">${esc(ft.t)}</p><p class="muted mt-s">${esc(ft.method)}</p></div><div>${embed(ft.id,352)}</div></section>
    <section class="snd__sec"><div class="snd__hd"><h2 class="h2">Playlists</h2><div class="snd__f">
      <label class="sel"><span>Methodology</span><select data-change="sndf" data-k="method"><option value="">All</option>${meths.map(m=>`<option ${S.method===m?'selected':''}>${esc(m)}</option>`).join('')}</select></label>
      <label class="sel"><span>Energy</span><select data-change="sndf" data-k="energy"><option value="">All</option>${FH.energyBands.map(m=>`<option ${S.energy===m?'selected':''}>${m}</option>`).join('')}</select></label>
      <label class="sel"><span>Tempo</span><select data-change="sndf" data-k="tempo"><option value="">All</option>${FH.tempoBands.map(([m])=>`<option ${S.tempo===m?'selected':''}>${m}</option>`).join('')}</select></label></div></div>
     <div id="plList">${plList()}</div></section>
    <section class="snd__tools">
     <div class="tool"><p class="eyebrow">Tap tempo</p><p class="tool__t">Find the BPM.</p><p class="small muted">Tap along to any track, four taps or more. The space bar works too.</p>
      <button class="tap" data-act="tap" id="tapPad"><span id="tapBpm" class="tnum">—</span><small>Tap</small></button>
      <div class="row mt-s"><button class="tlink xs" data-act="tapReset">Reset</button><button class="tlink xs" data-act="tapSend">Send to metronome</button></div></div>
     <div class="tool"><p class="eyebrow">Metronome</p><p class="tool__t">Hold the beat.</p>
      <div class="met"><button class="met__b" data-act="bpmStep" data-d="-1" aria-label="Slower">${FH.ic.minus}</button><p class="met__n"><span id="metBpm" class="tnum">${S.bpm}</span><small>BPM</small></p><button class="met__b" data-act="bpmStep" data-d="1" aria-label="Faster">${FH.ic.plus}</button></div>
      <input type="range" min="40" max="200" value="${S.bpm}" data-input="bpm" aria-label="Tempo" class="range">
      <div class="met__dots" id="metDots">${Array.from({length:S.beats},(_,i)=>`<i data-i="${i}"></i>`).join('')}</div>
      <div class="row row--between mt"><label class="sel sel--inline"><span>Beats per bar</span><select data-change="beats">${[2,3,4,6,8].map(n=>`<option ${S.beats===n?'selected':''}>${n}</option>`).join('')}</select></label><button class="btn" data-act="met" id="metBtn">${S.on?FH.ic.pause+' Stop':FH.ic.play+' Start'}</button></div></div>
    </section>
    <section class="snd__sec"><h2 class="h2">Teaching to the beat</h2><p class="muted mt-s">From the flowbarre manual.</p>
     <div class="rr3 mt">${lessons.map(t=>`<a class="rr" href="${lessonLink(t)}"><p class="eyebrow">flowbarre ${esc(t.code)} · p. ${t.page}</p><p class="rr__t">${esc(t.title)}</p><p class="small muted mt-s">${esc(t.lede||'')}</p></a>`).join('')}</div></section>
    <section class="snd__sec snd__two"><div><h2 class="h2">Building a class playlist</h2><p class="muted mt-s">A Flowhouse guide to structuring a playlist block by block.</p></div>${FH.phBox('Playlist guide · to be written by Flowhouse','Will cover sequencing tracks to the class structure, tempo by block, and transitions.')}</section>
   </div>`);
});
FH.changes.sndf=(el)=>{ FH.snd[el.dataset.k]=el.value; FH.$('#plList').innerHTML=plList(); };
FH.acts.tap=()=>{ const S=FH.snd, t=performance.now(); if(S.taps.length && t-S.taps[S.taps.length-1]>2500) S.taps=[]; S.taps.push(t); S.taps=S.taps.slice(-10);
  const pad=FH.$('#tapPad'); if(pad){ pad.classList.remove('is-hit'); void pad.offsetWidth; pad.classList.add('is-hit'); }
  if(S.taps.length>=2){ const d=(S.taps[S.taps.length-1]-S.taps[0])/(S.taps.length-1); S.tapBpm=Math.round(60000/d); const o=FH.$('#tapBpm'); if(o) o.textContent=S.tapBpm; } };
FH.acts.tapReset=()=>{ FH.snd.taps=[]; FH.snd.tapBpm=null; const o=FH.$('#tapBpm'); if(o) o.textContent='—'; };
FH.acts.tapSend=()=>{ if(!FH.snd.tapBpm) return FH.toast('Tap at least twice first'); setBpm(FH.snd.tapBpm); FH.toast('Metronome set to '+FH.snd.tapBpm+' BPM'); };
document.addEventListener('keydown',(e)=>{ if(e.code==='Space' && FH.$('#tapPad') && !/INPUT|TEXTAREA|SELECT|BUTTON/.test(document.activeElement.tagName)){ e.preventDefault(); FH.acts.tap(); } });
const setBpm=(v)=>{ v=Math.max(40,Math.min(200,Math.round(v))); FH.snd.bpm=v; FH.store.set('bpm',v); const n=FH.$('#metBpm'); if(n) n.textContent=v; const r=FH.$('.range'); if(r) r.value=v; };
FH.changes.bpm=(el)=>setBpm(+el.value);
FH.acts.bpmStep=(el)=>setBpm(FH.snd.bpm+ +el.dataset.d);
FH.changes.beats=(el)=>{ FH.snd.beats=+el.value; const d=FH.$('#metDots'); if(d) d.innerHTML=Array.from({length:FH.snd.beats},(_,i)=>`<i data-i="${i}"></i>`).join(''); };
let ac=null, timer=null, nextT=0, beat=0;
const click=(t,acc)=>{ const o=ac.createOscillator(), g=ac.createGain(); o.frequency.value=acc?1500:1000; g.gain.setValueAtTime(0.0001,t); g.gain.exponentialRampToValueAtTime(acc?0.5:0.3,t+0.002); g.gain.exponentialRampToValueAtTime(0.0001,t+0.06); o.connect(g).connect(ac.destination); o.start(t); o.stop(t+0.07); };
const sched=()=>{ while(nextT < ac.currentTime+0.12){ const b=beat%FH.snd.beats; click(nextT, b===0); const delay=Math.max(0,(nextT-ac.currentTime)*1000); setTimeout(()=>{ const ds=FH.$$('#metDots i'); ds.forEach((d,i)=>d.classList.toggle('is-on',i===b)); }, delay); nextT+=60/FH.snd.bpm; beat++; } };
FH.acts.met=()=>{ const S=FH.snd; if(S.on){ S.on=false; clearInterval(timer); FH.$$('#metDots i').forEach(d=>d.classList.remove('is-on')); }
  else { try{ ac=ac||new (window.AudioContext||window.webkitAudioContext)(); ac.resume(); }catch(e){ return FH.toast('Audio is not available in this browser'); } S.on=true; beat=0; nextT=ac.currentTime+0.05; timer=setInterval(sched,25); }
  const b=FH.$('#metBtn'); if(b) b.innerHTML=S.on?FH.ic.pause+' Stop':FH.ic.play+' Start'; };
window.addEventListener('hashchange',()=>{ if(FH.snd.on){ FH.snd.on=false; clearInterval(timer); } });

/* ---------- THE READING ROOM ---------- */
route('#/reading-room', (p, path) => { FH._title='The Reading Room'; const R=FH.reading;
  const groups={}; (FH.fbReferences||[]).forEach(r=>{ const k=(r.group||'').trim()||'Further research'; (groups[k]=groups[k]||[]).push(r.t); });
  const research=Object.entries(groups).filter(([k])=>!/^(populations)$/i.test(k)).slice(0,8);
  const ph=(x)=>`<article class="rr rr--ph"><p class="eyebrow">${esc(x.kind||x.month||'')}</p><p class="rr__t">${esc(x.t)}</p><p class="small muted mt-s">${esc(x.d)}</p>${tag('proposed','Placeholder')}</article>`;
  return FH.hub(path,'library', `<div class="wrap rroom">
   <header class="rroom__mast"><p class="eyebrow">The Library · 04 · An independent journal of movement</p><h1 class="rroom__t">The Reading Room</h1><div class="rroom__rule"><span>Books</span><span>Research</span><span>Letters</span><span>Interviews</span><span>Podcasts</span></div></header>
   <section class="rroom__lead"><figure class="bw"><img src="img/bw/founder-sam-bw.jpg" alt="The founder of Flowhouse" loading="lazy"></figure><div><p class="eyebrow">Letters from the founder · ${esc(R.letters[0].no)}</p><h2 class="rroom__h">${esc(R.letters[0].t)}.</h2><p class="rroom__dek">Published monthly. A letter on teaching, practice and what Flowhouse is learning.</p>${FH.phBox('The first letter is yet to be written','Add letters to FH.reading.letters in js/data/academy.js.')}</div></section>
   <section class="rroom__sec"><div class="rroom__sh"><h2>The Monthly Edit</h2><span class="xs muted">Editorial drafts, pending your approval</span></div><div class="rr3">${(FH.monthlyEdit||[]).map(e=>`<article class="rr"><figure class="bwh"><img src="${esc(e.img)}" alt="${esc(e.imgAlt)}" loading="lazy"></figure><p class="eyebrow">${esc(e.month)} · ${esc(e.no)}</p><p class="rr__t">${esc(e.title)}</p><p class="small muted mt-s">${esc(e.lede)}</p>${tag('proposed','Editorial draft')}</article>`).join('')}</div></section>
   <section class="rroom__sec"><div class="rroom__sh"><h2>Movement research</h2><span class="xs muted">Cited in the flowbarre manual</span></div><div class="rcols">${research.map(([k,v])=>`<div class="rcol"><p class="eyebrow">${esc(k)}</p><ol>${v.slice(0,5).map(t=>`<li>${esc(t.replace(/^\d+\.\s*/,'').replace(/^†\s*/,''))}</li>`).join('')}</ol></div>`).join('')}</div></section>
   <section class="rroom__sec rroom__split"><div><div class="rroom__sh"><h2>Recommended books</h2></div><div class="rr3">${R.books.map(ph).join('')}</div></div></section>
   <section class="rroom__sec"><div class="rroom__sh"><h2>Anatomy resources</h2><span class="xs muted">Open references used across the platform</span></div><ul class="rlist">${R.anatomy.map(a=>`<li><a href="${a.u}" target="_blank" rel="noopener"><span>${esc(a.t)}</span><small>${esc(a.d)}</small>${FH.ic.arrow}</a></li>`).join('')}</ul></section>
   <section class="rroom__sec"><div class="rroom__sh"><h2>Articles &amp; interviews</h2></div><div class="rr3">${[...R.articles,...R.interviews].map(ph).join('')}</div></section>
   <section class="rroom__sec"><div class="rroom__sh"><h2>Podcasts</h2></div><div class="rr3">${R.podcasts.map(x=>ph(Object.assign({kind:'Podcast'},x))).join('')}</div></section>
   <section class="rroom__sec"><div class="rroom__sh"><h2>Monthly educational topics</h2></div><div class="rr3">${R.topics.map(ph).join('')}</div></section>
  </div>`);
});

/* ---------- THE ACADEMY ---------- */
route('#/masterclasses', (p, path) => { if (!FH.flags.masterclasses) { location.replace('#/training'); return ''; } FH._title='Masterclasses';
  return FH.hub(path,'academy', FH.mast('The Academy · 02','Master<span class="it">classes</span><span class="dot">.</span>','Continuing study for qualified instructors. Single subjects, taught in depth.')+
   `<div class="wrap"><div class="mcl">${FH.masterclasses.map((m,i)=>`<article class="mcl__i"><span class="mcl__n">${pad(i+1)}</span><div><p class="eyebrow">${esc(m.fmt)}</p><p class="mcl__t">${esc(m.t)}</p><p class="muted mt-s">${esc(m.d)}</p></div>${tag('proposed','Topic, dates and tuition to be confirmed')}</article>`).join('')}</div>
   <p class="small muted mt">Add masterclasses to FH.masterclasses in js/data/academy.js.</p></div>`);
});
route('#/educators', (p, path) => { FH._title='Our Educators';
  return FH.hub(path,'academy', FH.mast('The Academy · 04','Our <span class="it">Educators</span><span class="dot">.</span>','The people who teach the method.')+
   `<div class="wrap"><div class="eds">${FH.educators.map(e=>`<article class="ed">${e.img?`<figure class="bw"><img src="${esc(e.img)}" alt="${esc(e.name)}" loading="lazy"></figure>`:`<figure class="ed__ph"><span>Portrait to come</span></figure>`}<p class="ed__n">${esc(e.name)}</p><p class="small muted">${esc(e.role)}</p>${e.bio?`<p class="small mt-s">${esc(e.bio)}</p>`:FH.phBox('Biography · approved wording to come')}</article>`).join('')}</div></div>`);
});

/* ---------- THE COLLECTIVE ---------- */
const CN=(t)=>FH.protoNote(t);
route('#/collective', (p, path) => { FH._title='The Collective'; const C=FH.collective;
  return FH.hub(path,'collective', FH.mast('The Collective · 01','The <span class="it">Collective</span><span class="dot">.</span>','A community for Flowhouse-trained instructors, wherever they teach.')+
   `<div class="wrap">${CN('Discussions, sharing and the job board need member accounts, moderation and a database. The layout is ready; nothing is posted or stored yet.')}
    <div class="col2 mt-l"><section><div class="rroom__sh"><h2>Discussions</h2></div><ul class="rlist">${C.discussions.map(d=>`<li><span class="rlist__row"><span>${esc(d)}</span><small>No threads yet</small></span></li>`).join('')}</ul>
      <div class="composer mt"><textarea rows="3" placeholder="Start a discussion (available when accounts are connected)" disabled></textarea><button class="btn btn--sm" disabled>Post</button></div></section>
     <aside class="stack-l"><div class="tday"><p class="eyebrow">Monthly programming challenge</p><p class="small mt-s">${esc(FH.daily.challenge())}</p><a class="xs tlink mt-s" style="display:inline-block" href="#/build">Build it</a></div>
      <div class="tday"><p class="eyebrow">Sequence sharing</p><p class="small mt-s">Share a class from your Sequence Library with the Collective.</p><a class="xs tlink mt-s" style="display:inline-block" href="#/sequences">Your sequences</a></div>
      <div class="tday"><p class="eyebrow">Teaching opportunities</p>${FH.phBox('The job board opens with member accounts')}</div></aside></div>
    <section class="mt-xl"><div class="rroom__sh"><h2>Live educational workshops</h2></div>${(FH.workshops||[]).map(w=>`<div class="evt"><span class="evt__w">${esc(w.fmt)}</span><div><p class="evt__t">${esc(w.t)}</p><p class="small muted">${esc(w.d)} · ${esc(w.len)}</p></div>${tag('proposed','Dates to be confirmed')}</div>`).join('')}</section></div>`);
});
route('#/collective/mentorship', (p, path) => { FH._title='Mentorship';
  return FH.hub(path,'collective', FH.mast('The Collective · 02','Mentor<span class="it">ship</span><span class="dot">.</span>','Learn alongside an experienced Flowhouse instructor.')+
   `<div class="wrap"><div class="col2"><div>${FH.phBox('How mentorship works · to be written by Flowhouse','Format, length, who can mentor and how pairs are matched.')}</div>
    <form class="stack" id="mentorForm"><p class="eyebrow">Request a mentor</p><label class="ufield"><span>Your name</span><input name="n" value="${esc(FH.signedIn()?FH.state.name:'')}"></label><label class="ufield"><span>What would you like support with?</span><textarea name="w" rows="4"></textarea></label><button class="btn" type="submit">Send request</button>${CN('Requests are not sent anywhere yet.')}</form></div></div>`);
});
document.addEventListener('submit',(e)=>{ if(e.target.id==='mentorForm'){ e.preventDefault(); FH.toast('Preview only: requests open when accounts are connected'); } });
route('#/collective/events', (p, path) => { FH._title='Events';
  return FH.hub(path,'collective', FH.mast('The Collective · 03','<span class="it">Events</span><span class="dot">.</span>','Trainings, workshops and retreats.')+
   `<div class="wrap">${FH.collective.events.map(e=>`<div class="evt"><span class="evt__w">${esc(e.when)}</span><div><p class="eyebrow">${esc(e.kind)}</p><p class="evt__t">${esc(e.t)}</p><p class="small muted">${esc(e.where)}</p></div>${e.status?tag('proposed','Placeholder'):''}</div>`).join('')}
    ${(FH.workshops||[]).map(w=>`<div class="evt"><span class="evt__w">Date to be confirmed</span><div><p class="eyebrow">Workshop · ${esc(w.fmt)}</p><p class="evt__t">${esc(w.t)}</p><p class="small muted">${esc(w.d)}</p></div>${tag('proposed','Planned')}</div>`).join('')}</div>`);
});
route('#/collective/directory', (p, path) => { FH._title='Instructor Directory'; const pr=FH.store.get('passport',{});
  return FH.hub(path,'collective', FH.mast('The Collective · 04','Instructor <span class="it">Directory</span><span class="dot">.</span>','Find a Flowhouse-trained instructor near you.')+
   `<div class="wrap"><div class="mi__search">${FH.ic.search}<input type="search" placeholder="Search by city, country or method" disabled aria-label="Search the directory"></div>
    ${CN('Listings need verified graduate accounts. Only your own preview listing is shown.')}
    <div class="mvgrid mvgrid--4 mt">${FH.signedIn()?`<article class="dir"><p class="eyebrow">Your listing · preview</p><p class="ed__n">${esc(FH.state.name)}</p><p class="small muted">${esc(pr.loc||'Location not set')}</p><p class="xs mt-s">${esc(pr.methods||'Methods appear when trainings are completed')}</p><a class="xs tlink mt-s" style="display:inline-block" href="#/passport">Edit in your Passport</a></article>`:''}${FH.phBox('Graduate listings appear here')}</div></div>`);
});

/* ---------- what works today (extend) ---------- */
const _sys=FH.systemTable; FH.systemTable=()=>`<table class="tbl mt"><thead><tr><th>Academy feature</th><th>Status</th><th>Notes</th></tr></thead><tbody>${[
 ['Navigation, dark study mode, page transitions','Working',''],['Movement Index: search, 7 filters, favorites, movement pages','Working','Video, and any section the manuals do not cover, shows a placeholder'],['Anatomy Lab: anterior and posterior explorer, muscle panels, find-the-muscle quiz','Working','Plates from BodyParts3D'],['The Sound Room: playlists, tap tempo, metronome','Working','Energy and tempo tags to be added'],['Build Your Flow: drag and drop, timings, springs, cues, save, duplicate, rename, PDF export','Working','Kept for this visit; export a backup file to keep sequences'],['The Notebook, Study Room, Passport, hours tracker','Working','Kept for this visit; export to keep'],['Study assistant','Prototype','Searches the manuals today; an AI assistant needs a backend'],['Accounts, community posts, mentorship, directory, job board','Prototype','Needs authentication and a database'],['Certificates and credentials','Prototype','Issued only after Flowhouse confirms completion']
].map(r=>`<tr><td>${r[0]}</td><td>${tag(r[1]==='Working'?'ok':'proto',r[1])}</td><td class="small muted">${r[2]}</td></tr>`).join('')}</tbody></table>`+_sys();
})(window.FH);

/* Movement video: set `video` on a movement (MP4 path, YouTube or Vimeo URL) */
FH.videoEmbed=(u,name)=>{const esc=FH.esc||(x=>x);let src=u;
  const yt=u.match(/(?:youtu\.be\/|v=|embed\/)([\w-]{11})/), vm=u.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if(yt) src='https://www.youtube-nocookie.com/embed/'+yt[1]; else if(vm) src='https://player.vimeo.com/video/'+vm[1];
  const box='position:relative;aspect-ratio:16/9;background:#0e1311;margin:1.5rem 0';
  return (yt||vm)?`<div style="${box}"><iframe src="${esc(src)}" title="${esc(name)}" style="position:absolute;inset:0;width:100%;height:100%;border:0" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe></div>`
   :`<div style="${box}"><video src="${esc(u)}" controls playsinline preload="metadata" style="width:100%;height:100%;object-fit:cover"></video></div>`;};

/* ---------- Inside the training room: photos and clips from past trainings ---------- */
FH.trainingRoom = (opts={}) => { const M=FH.trainingMedia; if(!M) return '';
  const tile=(x,i)=>x.poster?`<figure class="trm__t trm__t--v bwh"><img src="${FH.esc(x.poster)}" alt=""><video src="${FH.esc(x.src)}" muted loop playsinline autoplay preload="metadata" style="opacity:0;transition:opacity .6s" onplaying="this.style.opacity=1" aria-label="A moment from a Flowhouse training"></video></figure>`
    :`<figure class="trm__t bwh"><img src="${FH.esc(x.src)}" alt="${FH.esc(x.alt)}" decoding="async"></figure>`;
  const mix=[M.clips[0],M.photos[2],M.clips[3],M.photos[3],M.clips[4],M.photos[0],M.clips[1],M.photos[5],M.clips[5],M.photos[4],M.clips[6],M.photos[6]];
  return `<section class="trm ${opts.cls||''}"><div class="wrap"><div class="trm__h"><div><p class="eyebrow">Inside the training room</p><h2 class="bb-h2 mt-s">Real trainings, real FlowFormers.</h2></div><p class="small muted" style="max-width:38ch">Moments from past Flowhouse instructor trainings: anatomy on the machine, practice teaching and a lot of time at the barre.</p></div>
   <div class="trm__g">${mix.filter(Boolean).map(tile).join('')}</div></div></section>`; };

/* ---------- The Online Studio: coming soon ---------- */
FH.route('#/online-studio', () => { FH._title='The Online Studio';
  return `<section class="os2"><div class="os2__txt"><p class="eyebrow">flowhouse education \u00b7 The Online Studio</p>
    <h1 class="os2__t">The studio,<br><span>wherever you are.</span></h1>
    <p class="os2__l">FlowFormer and flowbarre from Flowhouse, on demand. We\u2019re filming now.</p>
    <p class="os2__soon">Coming soon</p>
    <div class="os2__cta"><a class="btn" href="https://www.instagram.com/myflowhouse/" target="_blank" rel="noopener">Follow along @myflowhouse</a><a class="tlink" href="#/">Back to flowhouse education</a></div></div>
   <figure class="os2__img"><img src="img/training/online-studio.jpg" alt="A Flowhouse instructor on the FlowFormer"></figure></section>`; });

/* ---------- Sample manuals: free preview PDFs in /downloads ---------- */
FH.sampleManualList = [
  {id:'flowformer', t:'FlowFormer Method', d:'Welcome, the six principles, the muscular system, meet the FlowFormer and a full exercise: High Plank.', n:15},
  {id:'flowbarre', t:'flowbarre', d:'Welcome, the six principles, the four pillars, the language of barre and a full exercise: Grounding.', n:12},
  {id:'reformer-yin', t:'Reformer Yin', d:'What Reformer Yin is, yin and yang, benefits, anatomy, a full shape and an example class.', n:13}
].filter(m => !FH.isPaused(m.id));
FH.sampleManuals = (opts={}) => `<section class="smp ${opts.cls||''}"><div class="wrap"><div class="smp__h"><div><p class="eyebrow">Before you apply</p><h2 class="bb-h2 mt-s">Read a sample manual.</h2></div><p class="small muted" style="max-width:40ch">A few real pages from each training manual, free to download. See how we teach before you decide.</p></div>
  <div class="smp__g">${FH.sampleManualList.map(m=>`<a class="smp__c" href="downloads/flowhouse-${m.id}-sample-manual.pdf" download><figure><img src="img/training/sample-${m.id}.jpg" alt="Cover of the ${FH.esc(m.t)} manual" loading="lazy"></figure><div><p class="eyebrow">Sample edition \u00b7 ${m.n} pages \u00b7 PDF</p><h3 class="smp__t">${FH.esc(m.t)}</h3><p class="small muted">${FH.esc(m.d)}</p><span class="tlink smp__dl">Download the sample \u2193</span></div></a>`).join('')}<figure class="sg-only sg-smp" aria-hidden="true"><img src="img/sage/arch-stone.jpg" alt="" loading="lazy"></figure></div></div></section>`;

/* header floats over the homepage banner, turns solid on scroll */
if (!FH._rbmScroll) { FH._rbmScroll = true; const f = () => { const h = document.querySelector('.hdr--float'); if (h) h.classList.toggle('is-solid', window.scrollY > 40); }; window.addEventListener('scroll', f, {passive:true}); }
