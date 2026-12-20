/* flowhouse education academy: data layer (Dec 2026).
   One model for every program (FlowFormer, flowbarre, Reformer Yin, FlowSculpt, continuing education,
   workshops, mentorship). Programs, modules, lessons, requirements, cohorts and educators are seeded from
   the existing manuals and site data, then edited in Admin > Academy. Nothing here invents curriculum,
   hours or requirements: empty fields stay empty until an educator fills them in.

   STORAGE: there is no backend yet. Everything is saved in this browser's localStorage (keys "fhe:lms.*"),
   and uploaded files are kept in this browser's IndexedDB. Students on other devices will not see edits or
   uploads until accounts, a database and file/video hosting are connected. Export/Import keeps a copy. */
window.FH = window.FH || {};
(function(FH){
'use strict';
const A = FH.A = {};
const SEED = 5;
const LS = (() => { try { const t='__fha'; localStorage.setItem(t,'1'); localStorage.removeItem(t); return localStorage; } catch(e){ return null; } })();
const mem = {};
A.get = (k, d) => { try { if (LS) { const v = LS.getItem('fhe:lms.'+k); return v==null ? d : JSON.parse(v); } } catch(e){} return k in mem ? JSON.parse(JSON.stringify(mem[k])) : d; };
A.set = (k, v) => { try { if (LS) { LS.setItem('fhe:lms.'+k, JSON.stringify(v)); return true; } } catch(e){ FH.toast && FH.toast('Browser storage is full. Export a copy, then remove large uploads.'); return false; } mem[k]=v; return true; };
A.uid = (p) => (p||'x') + '-' + Math.random().toString(36).slice(2,8) + Date.now().toString(36).slice(-3);
A.today = () => new Date().toISOString().slice(0,10);
A.fmtDate = (d) => { if (!d) return ''; const x = new Date(d+'T12:00:00'); return isNaN(x) ? d : x.toLocaleDateString('en-US',{month:'short', day:'numeric', year:'numeric'}); };
A.clone = (x) => JSON.parse(JSON.stringify(x));

/* ---------- photography available to pick from (real Flowhouse photos) ---------- */
A.photos = ['img/covers/flowformer.jpg','img/covers/flowbarre.jpg','img/covers/reformer-yin.jpg',
  ...['class-menu-hero','experience-hero-community','flowformer-product','flowformer-real-portrait','flowformer-real','founder-sam-2026','hero-barre-terracotta','hero-class','hero-flowformer-weights','member-founding','member-lunge','member-rower','popup-community','studio-real-pendants','studio-real-wide','team-hero-2026','tezza-0024','tezza-0710','tezza-0754','tezza-1149','tezza-3712','tezza-4146','tezza-4228','tezza-4735','tezza-5511','tezza-6525','tezza-7619','tezza-7995','tezza-9481','workout-hero'].map(n=>'img/photo/'+n+'.jpg'),
  ...['clip-1','clip-2','clip-3','clip-4','clip-5','clip-6','clip-7','clip-8','photo-1','photo-2','photo-3','photo-4','photo-5','photo-6','photo-7'].map(n=>'img/training/'+n+'.jpg')];

/* ---------- the framework every training follows ---------- */
A.FRAME = [
  ['orientation','Orientation','Welcome to Flowhouse Education'],
  ['m01','Module 01','The Method'],
  ['m02','Module 02','The Moving Body: Anatomy & Biomechanics'],
  ['m03','Module 03','Movement Foundations'],
  ['m04','Module 04','The Movement Repertoire'],
  ['m05','Module 05','The Art of Sequencing'],
  ['m06','Module 06','Finding Your Teaching Voice'],
  ['m07','Module 07','Teaching Every Body'],
  ['m08','Module 08','The Flowhouse Experience'],
  ['m09','Module 09','From Student to Instructor: Practicum & Assessment']
];
A.KINDS = {certification:'Certification', training:'Instructor training', ce:'Continuing education', workshop:'Workshop', mentorship:'Mentorship'};
A.LTYPES = {reading:'Reading', video:'Video', demo:'Movement demonstration', pdf:'PDF', quiz:'Quiz', assignment:'Assignment', library:'Library'};
A.REQ = {
  coursework:{label:'Online coursework', unit:'%', how:'Lessons marked complete'},
  attendance:{label:'In-person training attendance', unit:'hours', how:'Logged and approved by an educator', log:true},
  observation:{label:'Observation hours', unit:'hours', how:'Logged and approved by an educator', log:true},
  practice:{label:'Personal practice hours', unit:'hours', how:'Logged and approved by an educator', log:true},
  teaching:{label:'Practice teaching hours', unit:'hours', how:'Logged and approved by an educator', log:true},
  assignments:{label:'Required assignments', unit:'', how:'Every required assignment approved'},
  written:{label:'Written assessment', unit:'', how:'Marked passed by an educator'},
  practical:{label:'Practical assessment', unit:'', how:'Marked passed by an educator'},
  approval:{label:'Final educator approval', unit:'', how:'Given by the program educator once everything else is complete'}
};
A.REQ.anatomy = {label:'Anatomy & Movement Science Examination', unit:'', how:'50 questions, 80% to pass, reviewed and approved by an educator'};
A.REQ.tuition = {label:'Tuition paid in full', unit:'', how:'Marked paid by an admin'};
A.HOURCATS = ['attendance','observation','practice','teaching'];

/* ---------- curriculum architecture (Dec 2026): three stages ----------
   Every module belongs to a stage. The default follows the shared framework and can be changed per module. */
A.STAGES = [['foundations','Foundations'],['application','Application'],['certification','Certification']];
A.STAGE_BY_KEY = {orientation:'foundations', m01:'foundations', m02:'foundations', m03:'foundations', m04:'application', m05:'application', m06:'application', m07:'application', m08:'application', m09:'certification'};
A.stageOf = (m) => m.stage || A.STAGE_BY_KEY[m.key] || 'application';
A.stageName = (k) => (A.STAGES.find(x=>x[0]===k)||[,''])[1];
/* Shared foundational content planned for all four programs. Each unit lists the existing lessons that already
   cover it in each program (references only: nothing is moved, merged or rewritten without Samantha's approval). */
A.FOUNDATIONS = [
  {id:'fd-orientation', t:'Orientation', keys:['orientation']},
  {id:'fd-anatomy', t:'Functional anatomy', keys:['m02'], rx:/anatom|muscle|bone|joint|spine|pelvi|core|breath|fascia|nervous|body/i},
  {id:'fd-biomech', t:'Biomechanics and exercise science', keys:['m02','m03'], rx:/biomech|force|lever|load|spring|resist|alignment|plane|science|stabil|posture|neutral/i},
  {id:'fd-teaching', t:'The art of teaching', keys:['m05','m06'], rx:null},
  {id:'fd-everybody', t:'Teaching every body', keys:['m07'], rx:null},
  {id:'fd-ethics', t:'Professional ethics and scope of practice', keys:[], rx:/ethic|scope|refer|professional|contraindic|safety/i},
  {id:'fd-experience', t:'The Flowhouse experience', keys:['m08'], rx:null}
];
A.FD_ST = {planned:'Planned', drafting:'Drafting', review:'In review', approved:'Approved by Sam'};
A.foundationPlan = () => A.get('foundations', {});
A.foundationSources = (f, p) => { const mods = A.modules(p, {all:true}); let L = [];
  if (f.keys.length) { const inK = mods.filter(m => f.keys.includes(m.key)).flatMap(m => (m.lessons||[]).map(l => Object.assign({}, l, {_m:m})));
    L = f.rx ? inK.filter(l => f.rx.test(l.title)) : inK; if (!L.length) L = inK; }
  else if (f.rx) L = mods.flatMap(m => (m.lessons||[]).filter(l => f.rx.test(l.title)).map(l => Object.assign({}, l, {_m:m})));
  return L; };

/* ---------- module release controls ----------
   Rules combine in this order: program default < cohort < module < module-for-cohort; a student override wins.
   Switch values are 'on', 'off' or '' (inherit). quiz is a minimum score (%) on the previous module's knowledge checks. */
A.GATES = {after:'Previous module completed', quiz:'Minimum quiz score', asg:'Assignments approved', attend:'In-person attendance verified', approve:'Educator approval'};
A.gateRules = (p, m, cid) => { const out = {}; [p.gate, (p.gateC||{})[cid], m.gate, (m.gateC||{})[cid]].forEach(g => Object.entries(g||{}).forEach(([k,v]) => { if (v!=='' && v!=null) out[k] = v; })); return out; };
A.lockInfo = (m, r, pid) => { const p = A.prog(pid); if (!p) return null; const cid = ((r.enroll||{})[pid]||{}).cohort; const ov = (((r.gate||{})[pid])||{})[m.id] || {};
  if (ov.mode==='open') return null;
  if (ov.mode==='hold') return {why:'Opens when your educator releases it', short:'Held by your educator'};
  const d = ov.date || (cid && (m.release||{})[cid]); if (d && d > A.today()) return {why:'Opens '+A.fmtDate(d), short:'Opens '+A.fmtDate(d), date:d};
  const g = A.gateRules(p, m, cid); const mods = A.modules(p); const i = mods.findIndex(x => x.id===m.id); const prev = i > 0 ? mods.slice(0, i).reverse().find(x => A.lessons(x).length) : null;
  if (prev) { const pn = prev.kicker+' '+prev.title;
    if (g.after==='on' && A.modProgress(prev, r).pct < 100) return {why:'Complete '+pn+' first', short:'Complete '+prev.kicker+' first'};
    if (+g.quiz > 0) { const qs = A.lessons(prev).filter(l => l.type==='quiz' || (l.quiz && l.quiz.qs && l.quiz.qs.length)); const low = qs.filter(l => ((r.quiz||{})[l.id]||{}).best == null || r.quiz[l.id].best < +g.quiz);
      if (low.length) return {why:'Score '+g.quiz+'% or higher on the '+prev.kicker+' knowledge check'+(low.length>1?'s':''), short:g.quiz+'% on '+prev.kicker+' quiz'}; }
    if (g.asg==='on') { const as = A.lessons(prev).filter(l => l.assignment && l.assignment.required!==false); if (as.some(l => A.subStatus(r, l.id)!=='approved')) return {why:'Opens when your '+prev.kicker+' assignment is approved', short:'Assignment approval'}; } }
  if (g.attend==='on' && !(((r.attend||{})[pid])||{})[m.id]) return {why:'Opens once your attendance is verified', short:'Attendance check'};
  if (g.approve==='on' && !(((r.modOk||{})[pid])||{})[m.id]) return {why:'Opens with your educator\u2019s approval', short:'Educator approval'};
  return null; };

/* ---------- assessment standards (proposed, draft until Samantha's final review) ---------- */
A.STD_PROPOSED = {status:'draft', kc:80, written:80, practical:80, safety:[], freeRe:1, reFee:'$75'};
A.std = (p) => Object.assign({}, A.STD_PROPOSED, (p||{}).std||{});

/* ---------- reading the existing manuals ---------- */
const words = (t) => { const b = (t && t.blocks) || []; let n = 0; b.forEach(x => (x.p||[]).forEach(p => n += String(p.t||'').split(/\s+/).length)); return n; };
const estMin = (n) => Math.max(5, Math.round(n/200/5)*5 || 5);
const courseLessons = (cid) => (FH.courses && FH.courses[cid] && FH.courses[cid].lessons) || [];
const fromCourse = (cid, l) => {
  if (l.library) return {id:'L-'+l.id, title:l.title, type:'library', min:20, src:{kind:'library', ref:l.library==='ry'?'ry':l.library}, status:'published'};
  if (l.proposed) { const P=(FH.proposedLessons||{})[l.id]||{}; return {id:'L-'+l.id, title:l.title, type:'reading', min:estMin(words(P)), src:{kind:'proposed', ref:l.id, course:cid}, status:'draft', note:'Proposed draft written for this platform. Not yet approved.'}; }
  const t = l.topic || FH.topics[l.id]; const kc = /knowledge check/i.test(l.title);
  return {id:'L-'+l.id, title:l.title, code:l.code, type:kc?'quiz':'reading', min:estMin(words(t)), src:{kind:'topic', ref:l.id}, status:'published'};
};
const fromCert = (l) => {
  const a = l.asg; let type = 'reading';
  if (a && /text|upload|sign|supervised/.test(a.kind)) type = 'assignment';
  if (l.exam) type = 'quiz';
  const out = {id:'L-'+l.id, title:l.t, type, min:l.min||15, src:{kind:'cert', ref:l.id}, status:'published'};
  if (l.vid && l.vid.len) out.video = {dur:l.vid.len, planned:true};
  if (a && type==='assignment') out.assignment = {prompt:a.d||'', title:a.t||'', required:true, kind:a.sub||a.kind};
  return out;
};
const pick = (cid, test) => courseLessons(cid).filter(test).map(l => fromCourse(cid, l));
const byCode = (cid, codes) => pick(cid, l => codes.includes(l.code));
const byPart = (cid, parts) => pick(cid, l => parts.includes(l.part && l.part.n));
const certMod = (ns) => ((FH.cert && FH.cert.modules) || []).filter(m => ns.includes(+m.n)).flatMap(m => m.lessons.map(fromCert));

/* Objectives come from the manual's own lesson objectives (first few), so nothing is invented. */
const objFrom = (lessons) => { const o = []; lessons.forEach(l => { let src = null;
  if (l.src.kind==='topic') src = (FH.topics[l.src.ref]||{}).obj; else if (l.src.kind==='cert') src = ((FH.cert.byId||{})[l.src.ref]||{}).obj; else if (l.src.kind==='proposed') src = ((FH.proposedLessons||{})[l.src.ref]||{}).obj;
  (src||[]).slice(0,1).forEach(x => { if (o.length < 4 && !o.includes(x)) o.push(x); }); }); return o; };
const mod = (pid, key, cover, lessons, extra) => { const f = A.FRAME.find(x=>x[0]===key);
  const m = {id:pid+'-'+key, key, kicker:f[1], title:f[2], cover, intro:'', objectives:objFrom(lessons), checklist:[], status:'published', release:{}, lessons};
  if (lessons.length) m.checklist = ['Complete every lesson in this module'].concat(lessons.some(l=>l.type==='quiz')?['Pass the knowledge check']:[]).concat(lessons.some(l=>l.type==='assignment')?['Submit the module assignment']:[]);
  return Object.assign(m, extra||{}); };
const intro = (cid, n) => { const d = (FH.courseDefs||[]).find(c=>c.id===cid); const p = d && d.parts.find(x=>x.n===n); return p ? p.intro : ''; };
const certIntro = (n) => { const m = ((FH.cert&&FH.cert.modules)||[]).find(x=>+x.n===n); return m ? m.intro||'' : ''; };
const hrs = (pid, k) => { const h = ((FH.site.programs||{})[pid]||{}).hours||[]; const r = h.find(x=>x.k===k) || (k==='In-studio contact' && h.find(x=>/^Guided practical/.test(x.k))); const n = r && parseFloat(r.v); return isNaN(n) ? null : n; };

/* ---------- seed programs ---------- */
A.seedPrograms = () => {
  const sp = FH.site.programs || {};
  const ff = 'flowformer', fb = 'flowbarre', ry = 'reformer-yin';
  const FF = {id:ff, name:'FlowFormer', full:'FlowFormer Instructor Training', kind:'training', status:'published',
    banner:'img/covers/flowformer.jpg', cover:'img/covers/flowformer.jpg', tagline:(sp[ff]||{}).strap||'', overview:(sp[ff]||{}).overview||'',
    educators:['sam'], library:{src:'ff', access:'graduates'},
    cohorts:[{id:'ff-next', name:'Next cohort', start:'', end:'', deadlines:[]}], events:[],
    resources:[{id:'r-ff-man', name:'FlowFormer Method · Instructor Training Manual', href:'#/library', note:'Digital manual, read inside the lessons'}],
    reqs:[
      {id:'q-cw', kind:'coursework', target:100},
      {id:'q-at', kind:'attendance', target:hrs(ff,'In-studio contact')},
      {id:'q-ob', kind:'observation', target:hrs(ff,'Observation')},
      {id:'q-pp', kind:'practice', target:hrs(ff,'Personal practice')},
      {id:'q-pt', kind:'teaching', target:hrs(ff,'Practice teaching')},
      {id:'q-as', kind:'assignments'},
      {id:'q-wr', kind:'written', note:'Written assessment covering the method, anatomy and safety'},
      {id:'q-pr', kind:'practical', note:'Teaching a FlowFormer class to the standard in Part 12'},
      {id:'q-ap', kind:'approval'}],
    modules:[
      mod(ff,'orientation','img/photo/studio-real-wide.jpg', [...byCode(ff,['1.1','1.2']), ...pick(ff,l=>l.id==='ff-p-values')], {intro:'Welcome to flowhouse education: what this training covers and how to study it.'}),
      mod(ff,'m01','img/photo/tezza-4146.jpg', byCode(ff,['2.1','2.2','2.3','2.4']), {intro:intro(ff,1)}),
      mod(ff,'m02','img/training/photo-4.jpg', byPart(ff,[5]), {intro:intro(ff,5)}),
      mod(ff,'m03','img/photo/flowformer-real.jpg', [...byPart(ff,[3]), ...byPart(ff,[4]), ...byPart(ff,[6])], {intro:[intro(ff,3), intro(ff,4)].join(' ')}),
      mod(ff,'m04','img/photo/tezza-4228.jpg', byPart(ff,[8]), {intro:intro(ff,8)}),
      mod(ff,'m05','img/photo/hero-flowformer-weights.jpg', [...byPart(ff,[7]), ...byPart(ff,[11])], {intro:intro(ff,7)}),
      mod(ff,'m06','img/photo/tezza-0710.jpg', byPart(ff,[10]), {intro:intro(ff,10)}),
      mod(ff,'m07','img/photo/tezza-7619.jpg', byPart(ff,[9]), {intro:intro(ff,9)}),
      mod(ff,'m08','img/photo/team-hero-2026.jpg', byPart(ff,[2]), {intro:intro(ff,2)}),
      mod(ff,'m09','img/training/photo-1.jpg', byPart(ff,[12]), {intro:intro(ff,12)})
    ]};
  const FB = {id:fb, name:'flowbarre', full:'flowbarre 100-hour certification', kind:'certification', status:'published',
    banner:'img/covers/flowbarre.jpg', cover:'img/covers/flowbarre.jpg', tagline:(sp[fb]||{}).strap||'', overview:(sp[fb]||{}).overview||'',
    educators:['sam','kayla'], library:{src:'fb', access:'graduates'},
    cohorts:[{id:'fb-founding', name:'Founding cohort', start:'2026-12-12', end:'', deadlines:[]}, {id:'fb-next', name:'Next cohort', start:'', end:'', deadlines:[]}],
    events:[{id:'e-fb-1', t:'Founding training weekend, day 1', date:'2026-12-12', time:'12:00 PM – 5:00 PM', where:'Flowhouse, Rehoboth Beach', cohort:'fb-founding'},
            {id:'e-fb-2', t:'Founding training weekend, day 2', date:'2026-12-13', time:'12:00 PM – 4:00 PM', where:'Flowhouse, Rehoboth Beach', cohort:'fb-founding'}],
    resources:[{id:'r-fb-man', name:'flowbarre · Teacher Training Manual', href:'#/library', note:'Digital manual, read inside the lessons'}, {id:'r-fb-cert', name:'BFA 100-hour record and certification documents', href:'#/cert', note:'The original 100-hour certification area'}],
    reqs:[
      {id:'q-cw', kind:'coursework', target:100},
      {id:'q-at', kind:'attendance', target:hrs(fb,'In-studio contact')},
      {id:'q-ob', kind:'observation', target:hrs(fb,'Observation')},
      {id:'q-pp', kind:'practice', target:hrs(fb,'Personal practice')},
      {id:'q-pt', kind:'teaching', target:hrs(fb,'Practice teaching')},
      {id:'q-as', kind:'assignments'},
      {id:'q-wr', kind:'written', note:'Written exam (80% to pass), reviewed by an educator'},
      {id:'q-pr', kind:'practical', note:'Practical exam: a full 45-minute class with live participants and music'},
      {id:'q-ap', kind:'approval', note:'Lead trainer sign-off'}],
    modules:[
      mod(fb,'orientation','img/modules/fb-orientation.jpg?v=2', certMod([1]), {intro:certIntro(1)}),
      mod(fb,'m01','img/modules/fb-m01.jpg?v=2', [...certMod([2]).filter(l=>!/neutral/i.test(l.title)), A.fbRyDraft()], {intro:certIntro(2)}),
      mod(fb,'m02','img/modules/fb-m02.jpg?v=2', certMod([3]), {intro:certIntro(3)}),
      mod(fb,'m03','img/modules/fb-m03.jpg?v=2', [...certMod([2]).filter(l=>/neutral/i.test(l.title)), ...certMod([4])], {intro:certIntro(4)}),
      mod(fb,'m04','img/modules/fb-m04.jpg?v=2', certMod([5]), {intro:certIntro(5)}),
      mod(fb,'m05','img/modules/fb-m05.jpg?v=2', certMod([6]), {intro:certIntro(6)}),
      mod(fb,'m06','img/modules/fb-m06.jpg?v=2', certMod([7]), {intro:certIntro(7)}),
      mod(fb,'m07','img/modules/fb-m07.jpg?v=2', certMod([8]), {intro:certIntro(8)}),
      mod(fb,'m08','img/modules/fb-m08.jpg?v=2', certMod([9]), {intro:certIntro(9)}),
      mod(fb,'m09','img/modules/fb-m09.jpg?v=2', certMod([10,11,12]), {intro:[certIntro(10),certIntro(11),certIntro(12)].filter(Boolean).join(' ')})
    ]};
  const yAsg = (id, title, prompt) => ({id:'L-'+id, title, type:'assignment', min:30, src:{kind:'custom'}, status:'published', body:'', assignment:{title, prompt, required:true}});
  const RY = {id:ry, name:'Reformer Yin', full:'Reformer Yin Teacher Training', kind:'training', status:'published',
    banner:'img/covers/reformer-yin.jpg', cover:'img/covers/reformer-yin.jpg', tagline:(sp[ry]||{}).strap||'', overview:(sp[ry]||{}).overview||'',
    educators:['sam'], library:{src:'ry', access:'graduates'},
    cohorts:[{id:'ry-next', name:'Next cohort', start:'', end:'', deadlines:[]}], events:[],
    resources:[{id:'r-ry-man', name:'Reformer Yin · Teacher Training Manual', href:'#/library', note:'Digital manual, read inside the lessons'}],
    reqs:[
      {id:'q-cw', kind:'coursework', target:100, note:'All nine parts and their knowledge checks'},
      {id:'q-at', kind:'attendance', target:hrs(ry,'In-studio contact')},
      {id:'q-ob', kind:'observation', target:hrs(ry,'Observation')},
      {id:'q-pp', kind:'practice', target:hrs(ry,'Personal practice')},
      {id:'q-pt', kind:'teaching', target:hrs(ry,'Practice teaching')},
      {id:'q-as', kind:'assignments', note:'One full Reformer Yin class plan, written from the manual\u2019s template'},
      {id:'q-wr', kind:'written', note:'A short written knowledge check on anatomy for Yin, the nervous system, and when to modify or refer'},
      {id:'q-pr', kind:'practical', note:'A 20-minute practical: teach Sam a sequence of at least four shapes and one myofascial release, with setup, spring choice, props, breath cues and safe exits'},
      {id:'q-ap', kind:'approval', note:'Assessments signed off by Sam'}],
    modules:[
      mod(ry,'orientation','img/photo/flowformer-real-portrait.jpg', []),
      mod(ry,'m01','img/photo/workout-hero.jpg', [...byCode(ry,['1.1','1.2','1.3','1.5','1.6']), ...byPart(ry,[4])], {intro:[intro(ry,1), intro(ry,4)].join(' ')}),
      mod(ry,'m02','img/training/photo-3.jpg', [...byPart(ry,[3]), ...byPart(ry,[5])], {intro:[intro(ry,3), intro(ry,5)].join(' ')}),
      mod(ry,'m03','img/photo/tezza-9481.jpg', byPart(ry,[6]), {intro:intro(ry,6)}),
      mod(ry,'m04','img/photo/tezza-7995.jpg', [...byPart(ry,[7]), ...byPart(ry,[8])], {intro:[intro(ry,7), intro(ry,8)].join(' ')}),
      mod(ry,'m05','img/training/clip-7.jpg', byPart(ry,[9]), {intro:intro(ry,9)}),
      mod(ry,'m06','img/training/photo-6.jpg', byPart(ry,[2]), {intro:intro(ry,2)}),
      mod(ry,'m07','img/training/clip-8.jpg', byCode(ry,['1.4'])),
      mod(ry,'m08','img/photo/tezza-0754.jpg', []),
      mod(ry,'m09','img/training/photo-7.jpg', [
        yAsg('ry-asg-plan','Class plan','Write one full Reformer Yin class plan from the manual\u2019s template and submit it here.'),
        yAsg('ry-asg-written','Written knowledge check','Answer the written knowledge check on anatomy for Yin, the nervous system, and when to modify or refer.'),
        yAsg('ry-asg-practical','Practical assessment','Book your 20-minute practical with Sam: a sequence of at least four shapes and one myofascial release, with setup, spring choice, props, breath cues and safe exits. Add your sequence here before the practical.')])
    ]};
  RY.modules[9].lessons.forEach(l => l.assignment.kind = l.id.split('-').pop());
  const FS = {id:'flowsculpt', name:'FlowSculpt', full:'FlowSculpt Instructor Training', kind:'training', status:'draft',
    banner:'img/photo/hero-flowformer-weights.jpg', cover:'img/photo/hero-flowformer-weights.jpg', tagline:'', overview:'',
    educators:['sam'], library:{src:null, access:'graduates'}, cohorts:[{id:'fs-next', name:'Next cohort', start:'', end:'', deadlines:[]}], events:[], resources:[],
    reqs:[{id:'q-cw', kind:'coursework', target:100},{id:'q-ap', kind:'approval'}],
    modules:A.FRAME.map(([key]) => mod('flowsculpt', key, 'img/photo/hero-flowformer-weights.jpg', [], {status:'draft'}))};
  [FF,FB,RY].forEach(p => p.modules.forEach(m => { if (!m.lessons.length) m.status='published'; }));
  return [FB, FF, RY, FS];
};
/* draft: a Reformer Yin lesson added to flowbarre Module 01 (reads from the Reformer Yin manual) */
A.fbRyDraft = () => ({id:'L-fb-ry-1.1', title:'What is Reformer Yin', type:'reading', min:5, src:{kind:'topic', ref:'ry-1.1-what-is-reformer-yin'}, status:'draft', note:'Draft. Reading taken from the Reformer Yin manual (1.1). Not yet published to flowbarre students.'});
A.FB_OLD_COVERS = {"orientation": "img/photo/studio-real-pendants.jpg", "m01": "img/photo/tezza-1149.jpg", "m02": "img/training/photo-5.jpg", "m03": "img/photo/tezza-5511.jpg", "m04": "img/photo/tezza-3712.jpg", "m05": "img/training/clip-4.jpg", "m06": "img/training/clip-5.jpg", "m07": "img/photo/class-menu-hero.jpg", "m08": "img/photo/popup-community.jpg", "m09": "img/training/photo-2.jpg"};
A.seedEducators = () => (FH.site.faculty||[]).map((f,i) => ({id: i===0?'sam':/kayla/i.test(f.name)?'kayla':A.slug(f.name), name:f.name, role:f.role, email:''}));
A.slug = FH.slug || ((s)=>String(s).toLowerCase().replace(/[^a-z0-9]+/g,'-'));

/* ---------- load / save ---------- */
A.init = () => {
  if (A.get('seed', 0) !== SEED || !A.get('programs', null)) {
    const old = A.get('programs', null);
    if (!old || A.get('seed',0) < 4) { A.set('programs', A.seedPrograms()); A.set('shared', []); }
    else { /* keep educator edits; only add programs that are missing */
      if (A.get('seed',0) < 5) { /* v5: new flowbarre module covers + Reformer Yin draft lesson in Module 01 */
        const fbp = old.find(p=>p.id==='flowbarre');
        if (fbp) (fbp.modules||[]).forEach(m => {
          if (A.FB_OLD_COVERS[m.key] && m.cover === A.FB_OLD_COVERS[m.key]) m.cover = 'img/modules/fb-'+m.key+'.jpg?v=2';
          if (m.key==='m01' && !(m.lessons||[]).some(l=>l.id==='L-fb-ry-1.1')) (m.lessons = m.lessons||[]).push(A.fbRyDraft());
        });
      }
      const seed = A.seedPrograms(); seed.forEach(s => { if (!old.find(p=>p.id===s.id)) old.push(s); }); A.set('programs', old); }
    if (!A.get('educators', null)) A.set('educators', A.seedEducators());
    if (!A.get('students', null)) A.set('students', [{id:'me', name:'You (this browser)', email:''}]);
    const me = A.rec('me'); if (!Object.keys(me.enroll).length) { me.enroll = {flowbarre:{cohort:'fb-founding', status:'active'}, flowformer:{cohort:'ff-next', status:'active'}, 'reformer-yin':{cohort:'ry-next', status:'active'}}; }
    /* carry over lessons already completed in the earlier course pages */
    try { const r = FH.cs && FH.cs.get(); if (r && r.done) Object.keys(r.done).forEach(id => { me.done['L-'+id] = me.done['L-'+id] || Date.now(); }); } catch(e){}
    A.putRec(me); A.set('seed', SEED);
  }
  A.migrateLoc(); A.migrateCap(); A.migrateCap12(); A.migrateStd(); A.migrateExam(); A.migratePath(); A.pauseRyLessons();
  /* earlier single team rate -> per program */
  const st = A.get('settings', null); if (st && st.teamRate && !st.teamRates) { st.teamRates = {}; ['flowformer','flowbarre','reformer-yin'].forEach(k => st.teamRates[k] = st.teamRate); delete st.teamRate; A.set('settings', st); }
};
/* paused programs (FH.paused in site.js) stay in storage but are hidden from every list, page and count */
A.paused = (id) => !!(FH.isPaused && FH.isPaused(id));
A.programs = () => A.get('programs', []).filter(p => !A.paused(p.id));
/* v6 (no reseed): in-studio training runs at Flowhouse, Rehoboth Beach, so cohorts without a location get it */
A.migrateLoc = () => { if (A.get('m.loc', 0)) return; const ps = A.get('programs', null); if (!ps) return; ps.forEach(p => (p.cohorts||[]).forEach(c => { if (c.location===undefined) { c.location = 'loc-rb'; c.capacity = ''; } })); A.set('programs', ps); A.set('m.loc', 1); };
/* While Reformer Yin is paused, lessons drawn from its manual inside other programs are moved to a holding list
   (store key paused.lessons) so they can be put back later. */
A.pauseRyLessons = () => { if (!A.paused('ry')) return; const ps = A.get('programs', null); if (!ps) return; const held = A.get('paused.lessons', []); let n = 0;
  ps.filter(p => !A.paused(p.id)).forEach(p => (p.modules||[]).forEach(m => { const out = (m.lessons||[]).filter(A.isRyLesson); if (!out.length) return;
    out.forEach(l => { held.push({pid:p.id, mid:m.id, lesson:l}); n++; }); m.lessons = m.lessons.filter(l => !A.isRyLesson(l)); }));
  if (n) { A.set('programs', ps); A.set('paused.lessons', held); } };
A.saveProgs = (ps) => { const keep = A.get('programs', []).filter(p => A.paused(p.id) && !ps.some(x => x.id === p.id)); A.set('programs', ps.concat(keep)); };
/* programs marked soon:true in FH.site.programs stay hidden from students until launch (admins still see them) */
A.soonHidden = (id) => !!((FH.site.programs||{})[id]||{}).soon && !FH.can('admin');
A.prog = (id) => A.programs().find(p => p.id === id) || null;
A.editProg = (id, fn) => { const ps = A.programs(); const p = ps.find(x=>x.id===id); if (!p) return; fn(p); A.saveProgs(ps); return p; };
A.shared = () => A.get('shared', []);
/* ---------- locations, capacity, private rates (Dec 2026) ----------
   Locations and per-cohort capacity are edited in Admin > Academy > Cohorts & calendar.
   Private rates (Flowhouse team rate, studio partner pricing) and printed-manual ordering are edited in
   Admin > Academy > Enrollment settings. None of these values are written into the site code, because the
   code is public: they live only in this browser until a backend is connected. */
A.locations = () => A.get('locations', null) || [{id:'loc-rb', name:'Flowhouse, Rehoboth Beach', kind:'flowhouse'}];
A.saveLocations = (L) => A.set('locations', L);
A.locName = (id) => (A.locations().find(l => l.id===id)||{}).name || '';
A.cohortOf = (p, r) => { const e = ((r||{}).enroll||{})[p.id] || {}; return (p.cohorts||[]).find(c => c.id===e.cohort) || (p.cohorts||[])[0] || {}; };
A.seatsTaken = (p, cid) => A.students().filter(s => { const e = (A.rec(s.id).enroll||{})[p.id]; return e && e.cohort===cid && e.status!=='withdrawn'; }).length;
A.settings = () => Object.assign({teamRates:{}, partner:[], budget:[], capDefaults:{}}, A.get('settings', {}));
/* default seats per program at Rehoboth Beach (Samantha, Dec 2026). Editable per location in Enrollment settings
   and per cohort in each program's Cohorts & calendar tab. */
A.CAP_DEFAULT = {'loc-rb':{flowformer:12, flowbarre:12, 'reformer-yin':12, flowsculpt:12}};
A.capDefault = (loc, pid) => { const c = (A.settings().capDefaults||{})[loc]; if (c && c[pid]!==undefined && c[pid]!=='') return c[pid]; return ((A.CAP_DEFAULT[loc]||{})[pid]) || ''; };
A.migrateCap = () => { if (A.get('m.cap', 0)) return; const ps = A.get('programs', null); if (!ps) return; ps.forEach(p => (p.cohorts||[]).forEach(c => { if ((c.capacity===''||c.capacity==null) && c.location) c.capacity = A.capDefault(c.location, p.id); })); A.set('programs', ps); A.set('m.cap', 1); };
A.migrateCap12 = () => { if (A.get('m.cap12', 0)) return; const ps = A.get('programs', null); if (!ps) return; const OLD = {flowformer:10, flowbarre:15, 'reformer-yin':10, flowsculpt:15};
  ps.forEach(p => (p.cohorts||[]).forEach(c => { if (c.location==='loc-rb' && !c.studio && (c.capacity===''||c.capacity==null||+c.capacity===OLD[p.id])) c.capacity = A.capDefault('loc-rb', p.id); })); A.set('programs', ps); A.set('m.cap12', 1); };
/* v7: every program gets the 'Tuition paid in full' requirement (before final approval); standards start as the proposed draft */
A.migrateStd = () => { if (A.get('m.std', 0)) return; const ps = A.get('programs', null); if (!ps) return;
  ps.forEach(p => { p.reqs = p.reqs||[]; if (!p.reqs.some(q=>q.kind==='tuition')) { const i = p.reqs.findIndex(q=>q.kind==='approval'); p.reqs.splice(i<0?p.reqs.length:i, 0, {id:'q-tu', kind:'tuition'}); } if (!p.std) p.std = A.clone(A.STD_PROPOSED); });
  A.set('programs', ps); A.set('m.std', 1); };
A.money = (v) => { const n = parseFloat(String(v==null?'':v).replace(/[^0-9.\-]/g,'')); return isNaN(n) ? 0 : n; };
A.usd = (n) => '$'+(Math.round(n*100)/100).toLocaleString('en-US',{minimumFractionDigits: n%1?2:0, maximumFractionDigits:2});
/* private business stores (browser only until a backend exists): manual shop, studio partners, compliance */
A.shop = () => Object.assign({products:[], shipping:[], orders:[]}, A.get('shop', {}));
A.saveShop = (o) => A.set('shop', o);
A.seedShop = () => { const sh = A.shop(); if (sh.products.length) return; sh.products = A.programs().filter(p=>['flowformer','flowbarre','reformer-yin'].includes(p.id)).map(p => ({id:'pm-'+p.id, pid:p.id, title:'Printed '+p.name+' manual', price:'', status:'draft', stock:'', sku:''})); A.saveShop(sh); };
A.partners = () => A.get('partners', []);
A.savePartners = (L) => A.set('partners', L);
A.compliance = () => A.get('compliance', null) || {items:[
  {id:'de-school', t:'Delaware training-school approval', d:'Whether Delaware\u2019s private occupational training school rules apply to flowhouse education, and what approval is needed.', status:'not-started', notes:''},
  {id:'agreement', t:'Enrollment agreement review', d:'Legal review of the student enrollment agreement before it is published or signed.', status:'not-started', notes:''},
  {id:'refunds', t:'Refund policy review', d:'Confirm the 72-hour cancellation, withdrawal refunds and deposits meet applicable requirements. No nonrefundable deposit until this is confirmed.', status:'not-started', notes:''},
  {id:'partner-agreements', t:'Private studio training agreement review', d:'Legal review of the studio training agreement template, including method licensing rights.', status:'not-started', notes:''}
 ], corr:[], docs:[]};
A.saveCompliance = (o) => A.set('compliance', o);
A.saveSettings = (o) => A.set('settings', o);
/* the enrollment agreement follows the training policies: it stays a draft until Samantha approves it */
A.agreementFinal = () => ((FH.site.policies||{}).status === 'final');

A.educators = () => A.get('educators', []);
A.students = () => A.get('students', []);

/* modules resolve shared links: {sharedRef:id} pulls a module from the shared library */
A.modules = (p, opts) => (p.modules||[]).map(m => { if (!m.sharedRef) return m; const s = A.shared().find(x=>x.id===m.sharedRef); return s ? Object.assign({}, s, {id:m.id, sharedRef:m.sharedRef, kicker:m.kicker||s.kicker, release:m.release||{}, gate:m.gate||{}, gateC:m.gateC||{}, stage:m.stage||s.stage, status:m.status||s.status}) : m; })
  .filter(m => (opts && opts.all) || m.status !== 'draft');
/* lessons drawn from the Reformer Yin manual (e.g. the draft in flowbarre Module 01) are hidden while it is paused */
A.isRyLesson = (l) => !!(l && l.src && /^ry-/.test(l.src.ref||''));
A.lessons = (m, opts) => (m.lessons||[]).filter(l => (opts && opts.all) || l.status !== 'draft');
A.allLessons = (p, opts) => A.modules(p, opts).flatMap(m => A.lessons(m, opts).map(l => Object.assign({}, l, {_m:m})));
A.findLesson = (p, lid) => A.allLessons(p, {all:true}).find(l => l.id === lid);

/* ---------- student records ---------- */
const blank = (id) => ({id, enroll:{}, done:{}, last:{}, bm:[], quiz:{}, subs:{}, hours:[], assess:{}, approval:{}, cert:{}, fb:[], ack:{}, gate:{}, attend:{}, modOk:{}, paid:{}, exam:{}, prac:{}});
A.rec = (sid) => Object.assign(blank(sid||'me'), A.get('rec.'+(sid||'me'), {}));
A.putRec = (r) => A.set('rec.'+r.id, r);
A.editRec = (sid, fn) => { const r = A.rec(sid); fn(r); A.putRec(r); return r; };
A.sid = () => 'me';

/* release by cohort */
A.opensOn = (m, r, pid) => { const x = A.lockInfo(m, r, pid); return x ? x.date || null : null; };
A.locked = (m, r, pid) => A.lockInfo(m, r, pid);

/* progress */
A.progress = (p, r) => { const L = A.allLessons(p); const d = L.filter(l => r.done[l.id]).length; return {d, n:L.length, pct: L.length ? Math.round(d/L.length*100) : 0}; };
A.modProgress = (m, r) => { const L = A.lessons(m); const d = L.filter(l => r.done[l.id]).length; return {d, n:L.length, pct: L.length ? Math.round(d/L.length*100) : 0, min: L.reduce((a,l)=>a+(+l.min||0),0)}; };
A.resume = (p, r) => { const L = A.allLessons(p); const last = r.last[p.id]; const i = L.findIndex(l=>l.id===last);
  if (i >= 0 && !r.done[L[i].id]) return L[i];
  const after = i >= 0 ? L.slice(i+1).find(l => !r.done[l.id] && !A.locked(l._m, r, p.id)) : null;
  return after || L.find(l => !r.done[l.id] && !A.locked(l._m, r, p.id)) || L[0] || null; };
A.fmtMin = (m) => { m = +m||0; if (!m) return ''; const h = Math.floor(m/60), mm = m%60; return h ? h+' hr'+(mm?' '+mm+' min':'') : mm+' min'; };

/* assignments */
A.assignments = (p) => A.allLessons(p).filter(l => l.type==='assignment' || l.assignment);
A.asgTitle = (l) => { const t = (l.assignment||{}).title; return t && t !== l.title ? l.title+': '+t : l.title; };
A.subStatus = (r, lid) => (r.subs[lid]||{}).status || 'not started';

/* hours */
A.hoursBy = (r, pid, cat, st) => r.hours.filter(h => h.pid===pid && h.cat===cat && (!st || h.status===st)).reduce((a,h)=>a+(+h.h||0),0);

/* certification status, separate from course completion */
A.reqStatus = (p, r) => {
  const pr = A.progress(p, r); const asg = A.assignments(p).filter(l => (l.assignment||{}).required !== false);
  const pw = A.pathOf(p, r);
  const out = (p.reqs||[]).map(q => { const R = A.REQ[q.kind] || {label:q.kind}; const s = {q, label:(pw && q.kind==='attendance') ? A.PATHS[pw].ip : (pw && q.kind==='practical' && pw==='online') ? 'Practical assessment (remote, by video)' : q.label||R.label, how:(pw && q.kind==='attendance') ? A.PATHS[pw].ipHow : R.how, unit:R.unit, done:false, have:0, need:q.target, pending:0, set:true};
    if (q.kind==='coursework') { s.have = pr.pct; s.need = q.target||100; s.done = pr.n>0 && pr.pct >= s.need; s.detail = pr.d+' of '+pr.n+' lessons'; }
    else if (A.HOURCATS.includes(q.kind)) { s.have = A.hoursBy(r, p.id, q.kind, 'approved'); s.pending = A.hoursBy(r, p.id, q.kind, 'pending'); s.set = q.target!=null && q.target!==''; s.done = s.set && s.have >= +q.target; s.detail = s.set ? s.have+' of '+q.target+' hours approved' : 'Target to be set by your educator'; }
    else if (q.kind==='assignments') { const ok = asg.filter(l => A.subStatus(r, l.id)==='approved').length; s.have = ok; s.need = asg.length; s.done = asg.length>0 && ok===asg.length; s.detail = asg.length ? ok+' of '+asg.length+' approved' : 'No required assignments yet'; s.set = asg.length>0; }
    else if (q.kind==='written' || q.kind==='practical') { const a = ((r.assess||{})[p.id]||{})[q.id]; const sd = A.std(p); s.done = !!(a && a.status==='passed'); s.detail = a ? (a.status==='passed' ? 'Passed '+A.fmtDate(a.at)+(a.score!=null&&a.score!==''?' · '+a.score+'%':'') : 'Not yet passed'+(a.score!=null&&a.score!==''?' · '+a.score+'%':'')) : 'Not yet assessed'; s.fb = a && a.fb; s.pass = sd[q.kind]; s.tries = (a && a.tries) || 0; }
    else if (q.kind==='anatomy') { const ex = A.examCfg(p); const at = A.examAttempts(r, p.id); const ok = at.find(x => x.status==='approved' && x.score >= ex.pass); const last = at[at.length-1]; s.done = !!ok; s.pass = ex.pass; s.tries = at.length;
      s.detail = ok ? 'Passed '+ok.score+'% · approved '+A.fmtDate(ok.rAt||ok.at) : last ? 'Latest attempt '+last.score+'% · '+({submitted:'awaiting educator review', returned:'returned by your educator', approved:'reviewed'})[last.status] : ex.status==='approved' ? 'Not yet taken' : 'Examination content in draft, pending professional review'; s.fb = last && last.fb; }
    else if (q.kind==='tuition') { const t = (r.paid||{})[p.id]; s.done = !!t; s.detail = t ? 'Paid in full '+A.fmtDate(t.at) : 'Not yet paid in full'; }
    else if (q.kind==='approval') { const a = (r.approval||{})[p.id]; s.done = !!a; s.detail = a ? 'Approved by '+a.by+' on '+A.fmtDate(a.at) : 'Given once every other requirement is complete'; }
    return s; });
  const others = out.filter(s => s.q.kind!=='approval');
  return {items: out, ready: others.length>0 && others.every(s=>s.done), complete: out.length>0 && out.every(s=>s.done), pct: out.length ? Math.round(out.filter(s=>s.done).length/out.length*100) : 0};
};

/* ---------- Anatomy & Movement Science Examination (Dec 2026) ----------
   Separate from the written and practical assessments; all three must be passed. Question content stays in draft until an
   admin records a professional review (p.exam.status = 'approved'). Results: r.exam[pid] = [{id, at, ans, score, bySec, status, fb, by, rAt}]. */
A.examCfg = (p) => Object.assign({status:'draft', pass:(FH.anatExam||{}).pass||80, review:null}, (p && p.exam) || {});
A.examEdits = () => A.get('examEdits', {});
A.examQs = (pid) => { const E = FH.anatExam; if (!E) return []; const ed = A.examEdits(); const pk = pid==='ry' ? 'reformer-yin' : pid;
  return E.shared.concat(E.method[pk] || []).map(q => ed[q.id] ? Object.assign({}, q, ed[q.id]) : q); };
A.examReady = (pid) => { const qs = A.examQs(pid); return qs.length===(FH.anatExam||{}).n && qs.every(q => q.q && q.o.every(Boolean)); };
A.examAttempts = (r, pid) => (((r||{}).exam||{})[pid]) || [];
A.examGrade = (pid, ans) => { const qs = A.examQs(pid); const by = {}; let c = 0;
  qs.forEach(q => { const b = by[q.sec] = by[q.sec] || {c:0, n:0}; b.n++; if (+ans[q.id]===q.a) { b.c++; c++; } });
  return {score: qs.length ? Math.round(c/qs.length*100) : 0, correct:c, total:qs.length, bySec:by}; };
/* stable per-question option order so the correct answer is not always in the same place */
A.examOrder = (q) => { let h = 0; for (const ch of q.id) h = (h*31 + ch.charCodeAt(0)) >>> 0; const idx = q.o.map((_,i)=>i); for (let i = idx.length-1; i>0; i--) { h = (h*1103515245 + 12345) >>> 0; const j = h % (i+1); [idx[i], idx[j]] = [idx[j], idx[i]]; } return idx; };
A.migrateExam = () => { if (A.get('m.exam', 0)) return; const ps = A.get('programs', null); if (!ps) return;
  ps.forEach(p => { p.reqs = p.reqs||[]; const at = (k) => { const i = p.reqs.findIndex(q => ['written','practical','tuition','approval'].includes(q.kind)); return i<0 ? p.reqs.length : i; };
    if (!p.reqs.some(q=>q.kind==='written')) { const i = p.reqs.findIndex(q => ['tuition','approval'].includes(q.kind)); p.reqs.splice(i<0?p.reqs.length:i, 0, {id:'q-wr', kind:'written'}, {id:'q-pr', kind:'practical'}); }
    if (!p.reqs.some(q=>q.kind==='anatomy')) p.reqs.splice(at(), 0, {id:'q-an', kind:'anatomy'});
    if (!p.exam) p.exam = {status:'draft', pass:80, review:null}; });
  A.set('programs', ps); A.set('m.exam', 1); };

/* ---------- training pathways (Dec 2026): flowbarre 100-hour, Fully Online or Hybrid ----------
   Same curriculum, standards and 100 hours. Only the 9 hours of guided practical instruction change: online or in person.
   Assigned per cohort (c.pathway) or per student (r.enroll[pid].pathway overrides the cohort). The revised syllabus is pending BFA review. */
A.PATHS = {
  online:{label:'Fully Online', short:'Online', ip:'Guided practical instruction (online)', ipHow:'9 hours, completed online with your educator. Logged and approved by an educator.', prac:'Remote practical assessment by video submission'},
  hybrid:{label:'Hybrid', short:'Hybrid', ip:'Guided practical instruction (in person)', ipHow:'9 hours, completed in person at the studio. Logged and approved by an educator.', prac:'Practical assessment in person (video submission if your educator arranges a remote assessment)'}
};
A.pathsFor = (p) => (p && p.pathways) || null;
A.pathOf = (p, r) => { if (!A.pathsFor(p)) return null; const en = ((r||{}).enroll||{})[p.id] || {}; const c = (p.cohorts||[]).find(x => x.id===en.cohort) || {};
  return en.pathway || c.pathway || 'hybrid'; };
A.pathSrc = (p, r) => { const en = ((r||{}).enroll||{})[p.id] || {}; return en.pathway ? 'student' : 'cohort'; };
A.migratePath = () => { if (A.get('m.path', 0)) return; const ps = A.get('programs', null); if (!ps) return;
  const fb = ps.find(p => p.id==='flowbarre'); if (fb) { fb.pathways = ['online','hybrid']; (fb.cohorts||[]).forEach(c => { if (!c.pathway) c.pathway = 'hybrid'; }); }
  A.set('programs', ps); A.set('m.path', 1); };
/* video submissions for remote practical assessments: r.prac[pid] = [{id, at, url, file, note, status:'submitted'|'reviewed'|'returned', fb, by, rAt}] */
A.pracVids = (r, pid) => (((r||{}).prac||{})[pid]) || [];
A.certAvailable = (p, r) => A.reqStatus(p, r).complete && !!(r.cert||{})[p.id];

/* ---------- uploaded files: this browser's IndexedDB ---------- */
let dbp = null;
const db = () => dbp || (dbp = new Promise((res, rej) => { try { const q = indexedDB.open('fhe-lms-files', 1); q.onupgradeneeded = () => q.result.createObjectStore('f'); q.onsuccess = () => res(q.result); q.onerror = () => rej(q.error); } catch(e){ rej(e); } }));
A.files = {
  put: async (file) => { const id = A.uid('file'); const d = await db(); await new Promise((res, rej) => { const t = d.transaction('f','readwrite'); t.objectStore('f').put({blob:file, name:file.name, type:file.type, size:file.size}, id); t.oncomplete = res; t.onerror = () => rej(t.error); }); return {fileId:id, name:file.name, size:file.size, type:file.type}; },
  get: async (id) => { const d = await db(); return new Promise((res) => { const q = d.transaction('f').objectStore('f').get(id); q.onsuccess = () => res(q.result||null); q.onerror = () => res(null); }); },
  url: async (id) => { A._urls = A._urls || {}; if (A._urls[id]) return A._urls[id]; const f = await A.files.get(id); if (!f) return null; return (A._urls[id] = URL.createObjectURL(f.blob)); }
};
/* fill <img data-fid>, <video data-fid>, <a data-fid> after render */
A.hydrate = (root) => { (root||document).querySelectorAll('[data-fid]').forEach(async el => { const u = await A.files.url(el.dataset.fid); if (!u) { if (el.tagName==='A') el.replaceWith(Object.assign(document.createElement('span'), {className:'xs muted', textContent:el.textContent+' (file not in this browser)'})); return; } if (el.tagName==='A') { el.href = u; el.download = el.dataset.name||''; } else el.src = u; }); };
A.imgSrc = (v) => v && /^file-/.test(v) ? '' : (v||'');
A.imgAttr = (v) => v && /^file-/.test(v) ? `data-fid="${v}" src=""` : `src="${FH.esc(v||'')}"`;

/* ---------- export / import ---------- */
A.exportAll = () => { const o = {}; if (LS) for (let i=0;i<LS.length;i++){ const k = LS.key(i); if (/^fhe:lms\./.test(k)) o[k] = LS.getItem(k); } return o; };
A.importAll = (o) => { Object.entries(o||{}).forEach(([k,v]) => { if (/^fhe:lms\./.test(k) && LS) LS.setItem(k, v); }); };
A.resetContent = () => { A.set('programs', A.seedPrograms()); A.set('shared', []); };
})(window.FH);
