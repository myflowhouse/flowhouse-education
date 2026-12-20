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
A.HOURCATS = ['attendance','observation','practice','teaching'];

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
const hrs = (pid, k) => { const h = ((FH.site.programs||{})[pid]||{}).hours||[]; const r = h.find(x=>x.k===k); const n = r && parseFloat(r.v); return isNaN(n) ? null : n; };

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
  A.migrateLoc();
};
A.programs = () => A.get('programs', []);
/* v6 (no reseed): in-studio training runs at Flowhouse, Rehoboth Beach, so cohorts without a location get it */
A.migrateLoc = () => { if (A.get('m.loc', 0)) return; const ps = A.get('programs', null); if (!ps) return; ps.forEach(p => (p.cohorts||[]).forEach(c => { if (c.location===undefined) { c.location = 'loc-rb'; c.capacity = ''; } })); A.set('programs', ps); A.set('m.loc', 1); };
A.saveProgs = (ps) => A.set('programs', ps);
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
A.settings = () => Object.assign({teamRate:'', partner:[], manuals:{}}, A.get('settings', {}));
A.saveSettings = (o) => A.set('settings', o);
/* the enrollment agreement follows the training policies: it stays a draft until Samantha approves it */
A.agreementFinal = () => ((FH.site.policies||{}).status === 'final');

A.educators = () => A.get('educators', []);
A.students = () => A.get('students', []);

/* modules resolve shared links: {sharedRef:id} pulls a module from the shared library */
A.modules = (p, opts) => (p.modules||[]).map(m => { if (!m.sharedRef) return m; const s = A.shared().find(x=>x.id===m.sharedRef); return s ? Object.assign({}, s, {id:m.id, sharedRef:m.sharedRef, kicker:m.kicker||s.kicker, release:m.release||{}, status:m.status||s.status}) : m; })
  .filter(m => (opts && opts.all) || m.status !== 'draft');
A.lessons = (m, opts) => (m.lessons||[]).filter(l => (opts && opts.all) || l.status !== 'draft');
A.allLessons = (p, opts) => A.modules(p, opts).flatMap(m => A.lessons(m, opts).map(l => Object.assign({}, l, {_m:m})));
A.findLesson = (p, lid) => A.allLessons(p, {all:true}).find(l => l.id === lid);

/* ---------- student records ---------- */
const blank = (id) => ({id, enroll:{}, done:{}, last:{}, bm:[], quiz:{}, subs:{}, hours:[], assess:{}, approval:{}, cert:{}, fb:[], ack:{}});
A.rec = (sid) => Object.assign(blank(sid||'me'), A.get('rec.'+(sid||'me'), {}));
A.putRec = (r) => A.set('rec.'+r.id, r);
A.editRec = (sid, fn) => { const r = A.rec(sid); fn(r); A.putRec(r); return r; };
A.sid = () => 'me';

/* release by cohort */
A.opensOn = (m, r, pid) => { const c = ((r.enroll||{})[pid]||{}).cohort; const d = c && (m.release||{})[c]; return d && d > A.today() ? d : null; };

/* progress */
A.progress = (p, r) => { const L = A.allLessons(p); const d = L.filter(l => r.done[l.id]).length; return {d, n:L.length, pct: L.length ? Math.round(d/L.length*100) : 0}; };
A.modProgress = (m, r) => { const L = A.lessons(m); const d = L.filter(l => r.done[l.id]).length; return {d, n:L.length, pct: L.length ? Math.round(d/L.length*100) : 0, min: L.reduce((a,l)=>a+(+l.min||0),0)}; };
A.resume = (p, r) => { const L = A.allLessons(p); const last = r.last[p.id]; const i = L.findIndex(l=>l.id===last);
  if (i >= 0 && !r.done[L[i].id]) return L[i];
  const after = i >= 0 ? L.slice(i+1).find(l => !r.done[l.id] && !A.opensOn(l._m, r, p.id)) : null;
  return after || L.find(l => !r.done[l.id] && !A.opensOn(l._m, r, p.id)) || L[0] || null; };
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
  const out = (p.reqs||[]).map(q => { const R = A.REQ[q.kind] || {label:q.kind}; const s = {q, label:q.label||R.label, how:R.how, unit:R.unit, done:false, have:0, need:q.target, pending:0, set:true};
    if (q.kind==='coursework') { s.have = pr.pct; s.need = q.target||100; s.done = pr.n>0 && pr.pct >= s.need; s.detail = pr.d+' of '+pr.n+' lessons'; }
    else if (A.HOURCATS.includes(q.kind)) { s.have = A.hoursBy(r, p.id, q.kind, 'approved'); s.pending = A.hoursBy(r, p.id, q.kind, 'pending'); s.set = q.target!=null && q.target!==''; s.done = s.set && s.have >= +q.target; s.detail = s.set ? s.have+' of '+q.target+' hours approved' : 'Target to be set by your educator'; }
    else if (q.kind==='assignments') { const ok = asg.filter(l => A.subStatus(r, l.id)==='approved').length; s.have = ok; s.need = asg.length; s.done = asg.length>0 && ok===asg.length; s.detail = asg.length ? ok+' of '+asg.length+' approved' : 'No required assignments yet'; s.set = asg.length>0; }
    else if (q.kind==='written' || q.kind==='practical') { const a = ((r.assess||{})[p.id]||{})[q.id]; s.done = !!(a && a.status==='passed'); s.detail = a ? (a.status==='passed' ? 'Passed '+A.fmtDate(a.at) : 'Not yet passed') : 'Not yet assessed'; s.fb = a && a.fb; }
    else if (q.kind==='approval') { const a = (r.approval||{})[p.id]; s.done = !!a; s.detail = a ? 'Approved by '+a.by+' on '+A.fmtDate(a.at) : 'Given once every other requirement is complete'; }
    return s; });
  const others = out.filter(s => s.q.kind!=='approval');
  return {items: out, ready: others.length>0 && others.every(s=>s.done), complete: out.length>0 && out.every(s=>s.done), pct: out.length ? Math.round(out.filter(s=>s.done).length/out.length*100) : 0};
};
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
