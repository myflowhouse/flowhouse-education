/* flowhouse education — core: data assembly, state, router, layout helpers.
   FUNCTIONAL vs PROTOTYPE
   - Functional: all content, navigation, search and filters, lessons, quizzes and flashcards, the class planner,
     production list and media library (kept for this visit only, with export/import).
   - Prototype: sign-in and roles (preview switcher, no authentication), student records, submissions, feedback,
     certificates, payments and enrollment. No backend is connected; nothing is sent or stored on a server. */
window.FH = window.FH || {};
(function(FH){
'use strict';
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => Array.from(r.querySelectorAll(s));
const esc = (s) => String(s==null?'':s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const slug = (s) => String(s).toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/&/g,' and ').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
FH.$=$; FH.$$=$$; FH.esc=esc; FH.slug=slug;

/* ---------- persistence: this browser only ---------- */
const mem = {};
const persistent = false; /* no storage backend is connected: everything is held in memory for this visit */
FH.persistent = persistent;
/* Certification records (keys starting "cert.") are kept in this browser's localStorage so a trainee's progress
   survives a reload. Everything else stays in memory for this visit. Neither is a server: see #/admin/bfa. */
const LS = (() => { try { const t='__fh'; localStorage.setItem(t,'1'); localStorage.removeItem(t); return localStorage; } catch(e){ return null; } })();
const isLS = (k) => LS && /^cert\./.test(k);
FH.store = {
  get(k, d){ if (isLS(k)) { try { const v=LS.getItem('fhe:'+k); return v==null ? d : JSON.parse(v); } catch(e){ return d; } } return k in mem ? JSON.parse(JSON.stringify(mem[k])) : d; },
  set(k, v){ if (isLS(k)) { try { LS.setItem('fhe:'+k, JSON.stringify(v)); return; } catch(e){} } mem[k]=v; },
  keys(){ return Object.keys(mem); }
};
FH.saveNote = 'Preview only: kept until you close or reload the page. Use Export to keep a copy';

/* ---------- roles (preview only) ---------- */
FH.roles = {
  visitor:{label:'Visitor', d:'Public pages only'},
  student:{label:'Student', d:'Courses, libraries, assessments and logs'},
  instructor:{label:'Flowhouse instructor', d:'Everything a graduate has, plus the Instructor Handbook'},
  graduate:{label:'Graduate', d:'Libraries and reference'},
  admin:{label:'Admin', d:'Full management, production and media library'}
};
FH.permMap = {
    portal:['student','instructor','graduate','admin'],
    courses:['student','instructor','graduate','admin'],
    library:['student','instructor','graduate','admin'],
    anatomy:['student','instructor','graduate','admin'],
    room:['instructor','graduate','admin'],
    roomPreview:['student'],
    handbook:['instructor','admin'],
    admin:['admin']
};
FH.can = (perm, role) => (FH.permMap[perm]||[]).includes(role||FH.state.role);
FH.state = { role: FH.store.get('role','visitor'), name: FH.store.get('name','') };
FH.setRole = (r, name) => { FH.state.role=r; FH.state.name=name||FH.roles[r].label; FH.store.set('role',r); FH.store.set('name',FH.state.name); };

/* ---------- data assembly ---------- */
const FIXH={'Watchfor':'Watch for','Whatitis':'What it is','Contra indications':'Contraindications','Whatitdoes':'What it does'};
FH.normBlocks = (t) => { const out=[]; (t.blocks||[]).forEach(b => { let h=FIXH[b.h]||b.h; const prev=out[out.length-1];
  if (prev && !prev.p.length && h && /^[a-z]/.test(h)) { prev.h=(prev.h+' '+h).trim(); prev.p=b.p; return; }
  if (!h && prev && !b.p.length) return; out.push({h, p:b.p}); }); t.blocks=out.filter(b=>b.h||b.p.length); };
[...(FH.ffManual||[]), ...(FH.fbManual||[]), ...(FH.ryManual||[])].forEach(FH.normBlocks);
FH.topics = {};
[...(FH.ffManual||[]), ...(FH.fbManual||[]), ...(FH.ryManual||[])].forEach(t => { FH.topics[t.id] = t; });
FH.topicsByCode = (src, code) => (src==='ff'?FH.ffManual:src==='ry'?(FH.ryManual||[]):FH.fbManual).filter(t => t.code===code);

// Muscles: manual profiles first (FlowFormer, then flowbarre extras), then drafted extras.
FH.muscles = {};
(FH.manualMuscles||[]).forEach(m => { if(!FH.muscles[m.id]) FH.muscles[m.id] = m; });
(FH.draftMuscles||[]).forEach(m => { FH.muscles[m.id] = Object.assign({src:'draft'}, m); });
FH.muscleList = Object.values(FH.muscles);
const MUSCLE_RX = [
 [/trapez/i,'trapezius'],[/rhomboid/i,'rhomboids'],[/pector|chest/i,'pectoralis-major-minor'],[/latiss|lats\b/i,'latissimus-dorsi'],[/deltoid|shoulder(?! stab)/i,'deltoid'],
 [/bicep/i,'biceps-brachii'],[/tricep/i,'triceps-brachii'],[/rotator|infraspin|supraspin|teres minor|subscap/i,'rotator-cuff'],[/serratus/i,'serratus-anterior'],
 [/transvers/i,'transversus-abdominis'],[/rectus abd|abdominals?\b|abdominis/i,'rectus-abdominis'],[/oblique/i,'internal-external-obliques'],[/erector|spinal extensor|back extensor/i,'erector-spinae'],
 [/multifid/i,'multifidus'],[/quadratus/i,'quadratus-lumborum'],[/diaphragm/i,'the-diaphragm-the-core-connection'],[/pelvic floor/i,'the-pelvic-floor'],
 [/tensor|tfl/i,'tensor-fasciae-latae'],[/iliotib|it band/i,'iliotibial-band'],[/hip flexor|iliopsoas|psoas|iliacus/i,'hip-flexors'],[/glute|seat/i,'gluteal-muscles'],[/piriform|deep rotator|external rotator/i,'piriformis'],
 [/adduct|inner thigh|gracilis|pectineus/i,'adductors-abductors'],[/abduct/i,'adductors-abductors'],[/quad|rectus femoris|vastus/i,'quadriceps'],[/hamstring|biceps femoris|semitend|semimem/i,'hamstrings'],
 [/calf|calves|gastroc|soleus/i,'calves-feet'],[/tibialis/i,'tibialis-anterior'],[/foot|feet|arch|intrinsic|toe/i,'the-feet'],[/levator/i,'levator-scapulae']
];
FH.muscleFor = (s) => { for (const [rx,id] of MUSCLE_RX) if (rx.test(s) && FH.muscles[id]) return id; return null; };

// Movement library: one list for both repertoires.
const FB_SECTION = {'7.2':'Warm-up','7.3':'Upper body','7.4':'Upper body','7.5':'Thighs','7.6':'Stretch','7.7':'Seat','7.8':'Stretch','7.9':'Core','7.10':'Core','7.11':'Back','7.12':'Closing'};
const FF_SECTION = {'Plank variations':'Core','Center core':'Core','Long box':'Back','Arms in straps':'Upper body','Obliques':'Obliques','Lunges':'Lower body','Standing exercises':'Lower body','Supine exercises':'Lower body','Footwork':'Lower body','Glute-focused movement':'Lower body','Side-lying exercises':'Lower body','Kneeling exercises':'Lower body','Upper body':'Upper body','Integrated full-body':'Full body','Stretch and recovery':'Stretch'};
const JOINT = (txt) => {
  const j=new Set(); const t=txt.toLowerCase();
  if(/squat|plié|plie|lunge|chair|footwork|press|sit/.test(t)) {j.add('Hip flexion/extension'); j.add('Knee flexion/extension');}
  if(/hinge|bridge|hip extension|glute|kick|arabesque|donkey|fold/.test(t)) j.add('Hip flexion/extension');
  if(/abduct|side|clam|fire|second/.test(t)) j.add('Hip abduction/adduction');
  if(/adduct|inner thigh|squeeze/.test(t)) j.add('Hip abduction/adduction');
  if(/relev|heel|calf|toe|point|flex/.test(t)) j.add('Ankle plantarflexion/dorsiflexion');
  if(/crunch|curl|roll|flexion|tuck|c-curve|pike|jack/.test(t)) j.add('Spinal flexion');
  if(/extension|swan|swim|back|prone|cobra|birddog/.test(t)) j.add('Spinal extension');
  if(/twist|rotat|oblique|saw/.test(t)) j.add('Spinal rotation');
  if(/mermaid|lateral|side bend|side stretch/.test(t)) j.add('Lateral flexion');
  if(/row|pull|lat|rhomboid|swim/.test(t)) j.add('Shoulder extension/retraction');
  if(/push|press|chest|plank|tricep/.test(t)) j.add('Shoulder flexion/protraction');
  if(/bicep|curl/.test(t)) j.add('Elbow flexion/extension');
  if(/tricep|push/.test(t)) j.add('Elbow flexion/extension');
  if(!j.size) j.add('Multi-joint');
  return [...j];
};
FH.moves = [];
(FH.ffExercises||[]).forEach(e => {
  const all=[...(e.primary||[]),...(e.secondary||[])];
  FH.moves.push({id:e.id, prog:'ff', progName:'FlowFormer', name:e.name, difficulty:e.difficulty||'Not specified', position:e.position||'—', equipment:'FlowFormer', pattern:e.pattern||'—',
    joints:JOINT(e.name+' '+(e.pattern||'')), section:FF_SECTION[e.category]||e.category, category:e.category, props:/box/i.test(e.name+e.equipment)?['Long box']:/strap/i.test(e.name+e.equipment)?['Straps']:['None'],
    mods:(e.regressions||[]).length>0, muscles:[...new Set(all.map(FH.muscleFor).filter(Boolean))], primary:e.primary||[], photo:e.photo, raw:e, code:'8', spring:e.spring});
});
(FH.fbExercises||[]).forEach(e => {
  const sec=e.code.split('.').slice(0,2).join('.');
  const props=[]; const p=(e.props||'')+' '+(e.equipment||'');
  if(/barre/i.test(e.props)) props.push('Barre'); if(/mat/i.test(p)) props.push('Mat'); if(/ball/i.test(p)) props.push('Ball'); if(/block/i.test(p)) props.push('Block'); if(/weight|dumbbell/i.test(p)) props.push('Hand weights'); if(/band|loop/i.test(p)) props.push('Band'); if(!props.length) props.push('None');
  const pos = /seated|sitting/i.test(e.props)?'Seated':/supine|on (your|the) back/i.test(e.props)?'Supine':/prone|on (your|the) (belly|stomach)/i.test(e.props)?'Prone':/plank/i.test(e.props)?'Plank':/kneel|all fours|quadruped/i.test(e.props)?'Kneeling':/side-lying|side lying|on (your|the) side/i.test(e.props)?'Side-lying':/stand/i.test(e.props)?'Standing':'—';
  const all=[...(e.primary||[]),...(e.secondary||[])];
  FH.moves.push({id:e.id, prog:'fb', progName:'flowbarre', name:e.name, difficulty:'All levels', position:pos, equipment:/barre/i.test(e.props)?'Barre':'Mat / open floor', pattern:(e.tags||'').split('·')[0].trim().replace(/\b\w/g,c=>c.toUpperCase()).replace(/\B\w+/g,w=>w.toLowerCase()),
    joints:JOINT(e.name+' '+(e.focus||'')), section:FB_SECTION[sec]||e.section, category:e.section, props, mods:(e.regressions||'').length>0, muscles:[...new Set(all.map(FH.muscleFor).filter(Boolean))], primary:e.primary||[], photo:(e.photos&&e.photos[0]&&e.photos[0].src)||'', raw:e, code:e.code});
});
(FH.ryShapes||[]).forEach(e => {
  const t=(e.name+' '+(e.focus||'')+' '+(e.setup||[]).join(' ')).toLowerCase();
  const props=(e.props&&!/^none$/i.test(e.props))?e.props.split(/,| and |·/).map(x=>x.trim()).filter(Boolean).map(x=>x[0].toUpperCase()+x.slice(1)):['None'];
  const pos='—';
  FH.moves.push({id:e.id, prog:'ry', progName:'Reformer Yin', name:e.name, difficulty:'All levels', position:pos, equipment:'FlowFormer', pattern:e.kind==='Release'?'Myofascial release':'Yin shape',
    joints:JOINT(e.name+' '+(e.focus||'')), section:e.section, category:e.section, kind:e.kind, props, mods:(e.variations||[]).length>0, muscles:[], primary:[], photo:(e.photos&&e.photos[0]&&e.photos[0].src)||'', raw:e, code:e.code, spring:e.springs});
});
FH.moveById = {}; FH.moves.forEach(m => FH.moveById[m.prog+':'+m.id]=m);
FH.movesForMuscle = (mid) => FH.moves.filter(m => m.muscles.includes(mid));
FH.findMoves = (kw) => FH.moves.filter(m => (m.id+' '+m.name.toLowerCase()).includes(kw)).slice(0,4);

// Courses → parts → lessons
FH.courses = {};
(FH.courseDefs||[]).forEach(c => {
  const src=c.src, list=src==='ff'?FH.ffManual:src==='ry'?(FH.ryManual||[]):FH.fbManual;
  const parts = [...c.parts]; if (c.appendix) parts.push(Object.assign({n:'A', appendix:true}, c.appendix));
  parts.forEach(p => {
    let topics = p.partCode ? list.filter(t => t.code.split('.')[0]===p.partCode) : list.filter(t => (p.codes||[]).includes(t.code));
    if (p.codes) topics.sort((a,b)=> p.codes.indexOf(a.code)-p.codes.indexOf(b.code)||a.page-b.page);
    p.lessons = topics.map(t => ({id:t.id, title:t.title, code:t.code, topic:t, page:t.page}));
    (p.proposed||[]).forEach(x => p.lessons.push(Object.assign({proposed:true, code:'—', topic:null}, x, {draft:(FH.proposedLessons||{})[x.id]})));
    if (p.library==='ry-shape') p.lessons.push({id:'ry-shapes', title:'The '+FH.moves.filter(m=>m.prog==='ry'&&m.kind==='Shape').length+' Reformer Yin shapes', code:'7.2–7.3', library:'ry', kind:'Shape'});
    else if (p.library==='ry-release') p.lessons.push({id:'ry-releases', title:'The '+FH.moves.filter(m=>m.prog==='ry'&&m.kind==='Release').length+' myofascial releases', code:'8.2–8.10', library:'ry', kind:'Release'});
    else if (p.library) p.lessons.push({id:c.id+'-library', title: src==='ff' ? 'The 71 FlowFormer exercises' : 'The 77 flowbarre exercises', code:src==='ff'?'8.2–8.8':'7.2–7.12', library:src});
  });
  c.allParts = parts;
  c.lessons = parts.flatMap(p => p.lessons.map(l => Object.assign(l, {course:c.id, part:p})));
  FH.courses[c.id] = c;
});
FH.lessonById = {}; Object.values(FH.courses).forEach(c => c.lessons.forEach(l => FH.lessonById[c.id+':'+l.id]=l));

/* ---------- content status (admin) ---------- */
FH.STATUSES = ['Not started','In development','Draft','Ready for review','Approved','Published'];
FH.statusOf = (key, dflt) => (FH.store.get('status',{})[key]) || dflt;
FH.setStatus = (key, v, note) => { const s=FH.store.get('status',{}); const old=s[key]; s[key]=v; FH.store.set('status',s); FH.logVersion(key, 'Status: '+(old||'—')+' → '+v, note); };
FH.logVersion = (key, change, note) => { const v=FH.store.get('versions',[]); v.unshift({key, change, note:note||'', by:FH.state.name||'—', at:new Date().toISOString()}); FH.store.set('versions', v.slice(0,500)); };
FH.defaultStatus = (l) => l.proposed ? 'Draft' : l.library ? 'In development' : 'Ready for review';

/* ---------- progress, notes, bookmarks ---------- */
FH.prog = {
  done:(k)=>!!FH.store.get('done',{})[k],
  toggle:(k)=>{const d=FH.store.get('done',{}); if(d[k]) delete d[k]; else d[k]=Date.now(); FH.store.set('done',d); const r=FH.store.get('recent',[]).filter(x=>x!==k); r.unshift(k); FH.store.set('recent',r.slice(0,12));},
  visit:(k)=>{const r=FH.store.get('recent',[]).filter(x=>x!==k); r.unshift(k); FH.store.set('recent',r.slice(0,12)); FH.store.set('last',k);},
  pct:(cid)=>{const c=FH.courses[cid]; const n=c.lessons.length; const d=c.lessons.filter(l=>FH.prog.done(cid+':'+l.id)).length; return {n,d,p:n?Math.round(d/n*100):0};}
};
FH.toggleSet = (key, id) => { const s=new Set(FH.store.get(key,[])); s.has(id)?s.delete(id):s.add(id); FH.store.set(key,[...s]); return s.has(id); };
FH.inSet = (key, id) => FH.store.get(key,[]).includes(id);

/* ---------- small render helpers ---------- */
FH.tbc = (v) => (v && v.tbc) ? `<span class="ph-field" title="Editable placeholder">${esc(v.label)} · to be confirmed</span>` : esc(v);
FH.tag = (k, t) => `<span class="tag tag--${k}">${esc(t)}</span>`;
FH.srcTag = (src, code, page) => `<span class="tag tag--src">${src==='ff'?'FlowFormer manual':src==='fb'?'flowbarre manual':src==='ry'?'Reformer Yin manual':'Draft'}${code?' · '+esc(code):''}${page?' · p. '+page:''}</span>`;
FH.img = (src, alt, cls='', ratio='ph--43', bw=true) => `<figure class="ph ${ratio} ${bw?'bw':''} ${cls}"><img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" decoding="async"></figure>`;
FH.icon = {
  search:'<svg viewBox="0 0 24 24" fill="none" stroke-width="1.5"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  play:'<svg viewBox="0 0 24 24"><path d="M7 4v16l13-8z"/></svg>',
  menu:'<svg viewBox="0 0 24 24" fill="none" stroke-width="1.5"><path d="M3 7h18M3 12h18M3 17h18"/></svg>',
  close:'<svg viewBox="0 0 24 24" fill="none" stroke-width="1.5"><path d="M5 5l14 14M19 5 5 19"/></svg>'
};
FH.toast = (msg) => { const t=$('#toast'); t.textContent=msg; t.dataset.on='true'; clearTimeout(FH._tt); FH._tt=setTimeout(()=>t.dataset.on='false',2600); };
FH.modal = (html) => { const m=$('#modal'); $('.modal__box',m).innerHTML=html+'<div class="mt"><button class="btn btn--ghost btn--sm" data-act="closeModal">Close</button></div>'; m.dataset.open='true'; };
FH.download = (name, text, type='text/plain') => { const b=new Blob([text],{type}); const a=document.createElement('a'); a.href=URL.createObjectURL(b); a.download=name; document.body.appendChild(a); a.click(); setTimeout(()=>{URL.revokeObjectURL(a.href); a.remove();},500); };
FH.csv = (rows) => rows.map(r=>r.map(v=>{v=String(v==null?'':v); return /[",\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v;}).join(',')).join('\n');
FH.paras = (blocks) => blocks.map(b => `<div class="mblock"><h4>${esc(b.h)}</h4><div>${b.p.map(p=>`<p class="${p.k==='lead'?'lead':p.k==='quote'?'quote':''}">${esc(p.t)}</p>`).join('')}</div></div>`).join('');

/* ---------- layout ---------- */
const NAV = [
  ['#/','Home'],['#/philosophy','Our Philosophy'],['#/training','Teacher Training'],['#/flowformer','FlowFormer'],['#/flowbarre','flowbarre'],['#/reformer-yin','Reformer Yin'],
  ['#/anatomy','The Anatomy Library'],['#/about','About'],['#/faq','Frequently Asked Questions'],['#/apply','Apply & Enroll']
];
FH.NAV = NAV;
const HDR_L = [['#/philosophy','Philosophy'],['#/training','Teacher Training'],['#/anatomy','Anatomy']];
const MEGA = [
  {id:'tt', t:'Teacher Training', cols:[
    ['Instructor Trainings',[['#/flowformer','FlowFormer'],['#/flowbarre','flowbarre'],['#/reformer-yin','Reformer Yin'],['#/training','Compare the trainings']]],
    ['Libraries',[['#/library','The Movement Library'],['#/anatomy','The Anatomy Library'],['#/bibliography','Bibliography']]],
    ['Enrollment',[['#/apply','Apply & Enroll'],['#/faq','Frequently Asked Questions'],['#/login','Student Login']]]],
    foot:['Not sure where to start?',['#/training','Compare the trainings'],['#/apply','Register your interest']]},
  {id:'why', t:'Why Flowhouse', cols:[
    ['Our Approach',[['#/philosophy','Our Philosophy'],['#/philosophy','Our Values']]],
    ['About Us',[['#/about','About Flowhouse'],['#/faq','Frequently Asked Questions']]],
    ['The Studio',[[FH.site.studioUrl,'flowhouserb.com']]]],
    foot:['Questions about training?',['#/faq','Read the FAQ'],['#/apply','Get in touch']]}
];
FH.header = (route) => {
  const cur = (h) => (route===h || (h!=='#/' && route.startsWith(h))) ? 'aria-current="page"' : '';
  const signed = FH.state.role!=='visitor';
  return `<div class="proto-bar">Working preview. Sign-in, payments and student records are not connected to a backend yet. <a href="#/system">What works today</a></div>
  <header class="hdr hdr--bb"><div class="hdr__row">
    <div class="hdr__l"><a href="#/" class="lockup" aria-label="flowhouse education home">flowhouse <em>education</em><span class="dot">.</span></a>
    <nav aria-label="Primary">${MEGA.map(m=>`<button type="button" class="hdr__mb" data-act="mega" data-m="${m.id}" aria-expanded="false" aria-controls="mega-${m.id}">${m.t}</button>`).join('')}<a href="#/anatomy" ${cur('#/anatomy')}>Anatomy Library</a></nav></div>
    <div class="hdr__r">
      ${signed?`<a class="btn btn--sm btn--hdr-o" href="#/portal">Portal</a>`:`<a class="btn btn--sm btn--hdr-o" href="#/login">Student Login</a>`}
      <a class="btn btn--sm btn--hdr" href="#/apply">Apply &amp; Enroll</a>
      <button class="burger" data-act="drawer" aria-label="Open menu">${FH.icon.menu}</button>
    </div></div>
    ${MEGA.map(m=>`<div class="mega" id="mega-${m.id}" data-open="false"><div class="mega__in">
      <div class="mega__cols">${m.cols.map(([h,ls])=>`<div><h4>${h}</h4><ul>${ls.map(([u,t])=>`<li><a href="${u}"${u.startsWith('http')?' target="_blank" rel="noopener"':''}>${t}</a></li>`).join('')}</ul></div>`).join('')}</div>
      <div class="mega__foot"><span>${m.foot[0]}</span>${m.foot.slice(1).map(([u,t])=>`<a href="${u}">${t}</a>`).join('')}</div>
    </div></div>`).join('')}</header>
  <div class="drawer" id="drawer" data-open="false" aria-hidden="true"><div class="drawer__head"><span class="lockup">flowhouse <em>education</em><span class="dot">.</span></span><button class="burger" style="display:inline-flex" data-act="drawer" aria-label="Close menu">${FH.icon.close}</button></div>
    <nav>${NAV.map(([h,t])=>`<a href="${h}">${t}</a>`).join('')}<a href="${signed?'#/portal':'#/login'}">${signed?'Student Portal':'Student Login'}</a></nav></div>`;
};
FH.footer = () => `<footer class="ftr"><div class="wrap">
  <div class="ftr__grid">
    <div><div class="lockup">flowhouse <em>education</em><span class="dot">.</span></div><p class="mt-s small" style="max-width:34ch;color:#b9b0a3">${esc(FH.site.title)} The professional education division of Flowhouse, Rehoboth Beach.</p></div>
    <div><h5>Programs</h5><ul><li><a href="#/flowformer">FlowFormer</a></li><li><a href="#/flowbarre">flowbarre</a></li><li><a href="#/reformer-yin">Reformer Yin</a></li><li><a href="#/anatomy">The Anatomy Library</a></li></ul></div>
    <div><h5>Institute</h5><ul><li><a href="#/philosophy">Our Philosophy</a></li><li><a href="#/about">About</a></li><li><a href="#/faq">FAQ</a></li><li><a href="#/bibliography">Bibliography</a></li></ul></div>
    <div><h5>Students</h5><ul><li><a href="#/apply">Apply &amp; Enroll</a></li><li><a href="#/login">Student Login</a></li><li><a href="${FH.site.studioUrl}" target="_blank" rel="noopener">flowhouserb.com</a></li></ul></div>
  </div>
  <div class="ftr__base"><span>\u00a9 2026 Flowhouse. No accreditation or continuing-education credit is claimed.</span><span>Anatomy plates: BodyParts3D (DBCLS) CC BY-SA 2.1 JP · Z-Anatomy CC BY-SA 4.0</span></div>
</div></footer>`;

// Portal shell
FH.sideNav = (route) => {
  const r = FH.state.role; const cur=(h)=> route===h || (h.length>2 && route.startsWith(h+'/')) ? 'aria-current="page"':'';
  const L=(h,t,x='')=>`<a href="${h}" ${cur(h)}>${t}${x?`<span class="xs">${x}</span>`:''}</a>`;
  let s = `<aside class="side" aria-label="Portal">`;
  s += `<h6>Portal</h6>${L('#/portal','Welcome')}${L('#/portal/announcements','Announcements')}`;
  if (FH.can('courses')) s += `<h6>Learning</h6>${L('#/course/flowformer','FlowFormer',FH.prog.pct('flowformer').p+'%')}${L('#/course/flowbarre','flowbarre',FH.prog.pct('flowbarre').p+'%')}${(((FH.site.programs||{})['reformer-yin']||{}).soon && !FH.can('admin'))?'':L('#/course/reformer-yin','Reformer Yin',FH.prog.pct('reformer-yin').p+'%')}${L('#/portal/progress','Progress')}${L('#/portal/workshops','Workshops')}${L('#/portal/downloads','Manuals & downloads')}`;
  if (FH.can('library')) s += `<h6>Libraries</h6>${L('#/library','Movement Library')}${L('#/anatomy/home','Anatomy Library')}${L('#/anatomy/glossary','Glossary')}${L('#/anatomy/flashcards','Flashcards')}${L('#/anatomy/quiz','Quizzes & exams')}`;
  if (FH.can('courses') && FH.cert && FH.cert.modules) s += `<h6>Certification</h6>${L('#/cert','flowbarre 100-hour')}${L('#/cert/syllabus','Syllabus & hours')}${L('#/cert/logs','Logs')}${L('#/cert/resources','Resources')}`;
  s += `<h6>My work</h6>${L('#/portal/notes','Notes')}${L('#/portal/bookmarks','Bookmarks & saved')}${L('#/portal/assessments','Assessments')}${L('#/portal/logs','Observation & teaching logs')}${L('#/portal/feedback','Instructor feedback')}${L('#/portal/certificates','Certificates')}${L('#/portal/profile','Profile')}`;
  if (FH.flags.room && (FH.can('room') || FH.can('roomPreview'))) s += `<h6>The Teacher\u2019s Room</h6>${L('#/room','Room home')}${L('#/room/edit','The Monthly Edit')}` + (FH.can('room') ? `${L('#/room/studio','Teaching Studio')}${L('#/room/cues','Cue Library')}${L('#/room/adjustments','Hands-On Adjustments')}${L('#/room/sequences','Sequence Library')}${L('#/room/planner','Class Planner')}${L('#/room/workshops','Workshop Library')}${L('#/room/journal','Instructor Journal')}${L('#/room/mentorship','Feedback & Mentorship')}${FH.can('handbook')?L('#/room/handbook','Instructor Handbook'):''}${L('#/room/community','Community')}` : '');
  if (FH.can('admin')) s += `<h6>Admin</h6>${L('#/admin','Overview')}${L('#/admin/cert','Certification records')}${L('#/admin/filming','Filming dashboard')}${L('#/admin/bfa','BFA compliance')}${L('#/admin/syllabus','Syllabus & hours')}${L('#/admin/production','Production list')}${L('#/admin/media','Media library')}${L('#/admin/review','Content review')}${L('#/admin/users','Users & roles')}${L('#/admin/versions','Versions')}${L('#/admin/system','System status')}`;
  s += `<div class="side__x" style="margin:2rem .6rem 0"><label class="lbl" for="roleSel">Preview as</label><select id="roleSel" class="select mt-s" data-change="role" style="padding:.45rem .5rem;font-size:.8rem">${Object.entries(FH.roles).filter(([k])=>k!=='visitor').map(([k,v])=>`<option value="${k}" ${k===r?'selected':''}>${v.label}</option>`).join('')}</select><p class="xs muted mt-s">${FH.saveNote}.</p><button class="tlink xs mt-s" data-act="signout">Sign out of preview</button></div>`;
  return s + `</aside>`;
};
FH.shell = (route, inner) => `<div class="shell">${FH.sideNav(route)}<main class="main" id="main">${inner}</main></div>`;
FH.ptitle = (eyebrow, title, right='') => `<div class="ptitle"><div><p class="eyebrow">${eyebrow}</p><h1 class="mt-s">${title}</h1></div><div class="row row--wrap">${right}</div></div>`;
FH.gate = (perm, route) => {
  if (FH.can(perm)) return null;
  if (FH.state.role==='visitor') { location.hash = '#/login?next=' + encodeURIComponent(route); return ''; }
  return FH.shell(route, FH.ptitle('Access','Not available for this role.') + `<p class="body">This area is for ${perm==='handbook'?'Flowhouse instructors':perm==='admin'?'administrators':'instructors and graduates'}. Use the "Preview as" menu to switch role.</p>`);
};

/* ---------- router ---------- */
FH.routes = [];
FH.route = (pattern, fn) => { const keys=[]; const rx=new RegExp('^'+pattern.replace(/:(\w+)/g,(_,k)=>{keys.push(k);return '([^/?]+)';})+'(?:\\?.*)?$'); FH.routes.push({rx,keys,fn}); };
FH.query = () => { const q=(location.hash.split('?')[1]||''); return Object.fromEntries(new URLSearchParams(q)); };
FH.flags = FH.flags || {room:false, masterclasses:false}; /* masterclasses: hidden for now, set true to bring the page back */ // The Teacher's Room is hidden for now. Set room:true to bring it back.
FH.render = () => {
  if (!FH.flags.room && /^#\/(room|teachers-room)(\/|\?|$)/.test(location.hash)) { location.replace('#/'); return; }
  const hash = location.hash || '#/';
  const path = hash.split('?')[0];
  let html = null;
  for (const r of FH.routes) { const m = path.match(r.rx); if (m) { const p={}; r.keys.forEach((k,i)=>p[k]=decodeURIComponent(m[i+1])); html = r.fn(p, path); break; } }
  if (html === '') return; // redirected
  if (html == null) html = FH.page404();
  const isPortal = /^#\/(learn|portal|course|lesson|library|ex|anatomy\/|muscle|room|admin|cert)/.test(path);
  document.documentElement.dataset.area = isPortal ? 'learn' : 'site'; // learn = cream reading theme (css/learn.css)
  $('#app').innerHTML = FH.header(path) + html + (isPortal ? '' : FH.footer());
  document.title = (FH._title ? FH._title + ' · ' : '') + 'flowhouse education.';
  FH._title = '';
  if (!FH._keepScroll) window.scrollTo(0,0); FH._keepScroll=false;
  (FH._after||[]).forEach(f=>f()); FH._after=[];
};
FH.after = (f) => (FH._after=FH._after||[]).push(f);
FH.rerender = () => { FH._keepScroll=true; const y=window.scrollY; FH.render(); window.scrollTo(0,y); };
FH.page404 = () => `<section class="sec"><div class="wrap"><p class="eyebrow">Not found</p><h1 class="h1 mt">This page isn\u2019t here.</h1><p class="mt"><a class="tlink" href="#/">Return home</a></p></div></section>`;

/* ---------- events ---------- */
FH.acts = {
  drawer(){ const d=$('#drawer'); const o=d.dataset.open!=='true'; d.dataset.open=o; d.setAttribute('aria-hidden',!o); document.body.style.overflow=o?'hidden':''; },
  mega(el){ const id=el.dataset.m, p=$('#mega-'+id), o=p.dataset.open!=='true'; FH.acts.megaClose(); if(o){p.dataset.open='true'; el.setAttribute('aria-expanded','true');} },
  megaClose(){ document.querySelectorAll('.mega').forEach(m=>m.dataset.open='false'); document.querySelectorAll('.hdr__mb').forEach(b=>b.setAttribute('aria-expanded','false')); },
  closeModal(){ $('#modal').dataset.open='false'; },
  signout(){ FH.setRole('visitor',''); location.hash='#/'; FH.toast('Signed out of the preview'); },
  toggleDone(el){ FH.prog.toggle(el.dataset.k); FH.rerender(); FH.toast(FH.prog.done(el.dataset.k)?'Marked complete':'Marked incomplete'); },
  bookmark(el){ const on=FH.toggleSet(el.dataset.set||'bookmarks', el.dataset.k); FH.rerender(); FH.toast(on?'Saved':'Removed'); },
  print(){ window.print(); }
};
FH.changes = {
  role(el){ FH.setRole(el.value); FH.render(); FH.toast('Previewing as '+FH.roles[el.value].label); },
  note(el){ const n=FH.store.get('notes',{}); if(el.value.trim()) n[el.dataset.k]={t:el.value, at:Date.now(), title:el.dataset.title||''}; else delete n[el.dataset.k]; FH.store.set('notes',n); const s=el.parentElement.querySelector('.saved'); if(s) s.textContent=FH.saveNote+' · '+new Date().toLocaleTimeString([], {hour:'numeric',minute:'2-digit'}); }
};
document.addEventListener('click', (e) => {
  const a = e.target.closest('[data-act]'); if (a && FH.acts[a.dataset.act]) { e.preventDefault(); FH.acts[a.dataset.act](a, e); return; }
  if (!e.target.closest('.mega')) FH.acts.megaClose(); else if (e.target.closest('a')) FH.acts.megaClose();
  const l = e.target.closest('a[href^="#"]'); if (l && $('#drawer') && $('#drawer').dataset.open==='true') { FH.acts.drawer(); }
  if (e.target.id==='modal') FH.acts.closeModal();
});
document.addEventListener('change', (e) => { const el=e.target.closest('[data-change]'); if (el && FH.changes[el.dataset.change]) FH.changes[el.dataset.change](el, e); });
document.addEventListener('input', (e) => { const el=e.target.closest('[data-input]'); if (el && FH.changes[el.dataset.input]) FH.changes[el.dataset.input](el, e); });
document.addEventListener('keydown', (e) => { if (e.key==='Escape') { FH.acts.megaClose(); FH.acts.closeModal(); const d=$('#drawer'); if(d && d.dataset.open==='true') FH.acts.drawer(); } });
window.addEventListener('hashchange', () => { document.body.style.overflow=''; FH.render(); });
FH.start = () => FH.render();
})(window.FH);
