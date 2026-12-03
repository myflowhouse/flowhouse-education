/* flowhouse education — core: state, helpers, router, shared components */
(function(){
const FH = window.FH;
FH.v = {};

/* ---------- storage (falls back to memory if blocked) ---------- */
const KEY = 'fhe_state_v1';
let mem = null;
function load(){ try{ const s = localStorage.getItem(KEY); return s ? JSON.parse(s) : null; }catch(e){ return mem; } }
function persist(){ try{ localStorage.setItem(KEY, JSON.stringify(FH.s)); }catch(e){ mem = FH.s; } }
FH.save = persist;

/* ---------- curriculum index ---------- */
const minutesFor = (s)=>{ let h=0; for(const c of s) h=(h*31+c.charCodeAt(0))%997; return 7 + (h % 9); };
FH.lessons = {}; FH.lessonOrder = {};
FH.allExercises = FH.ffExercises.concat(FH.extraExercises);
FH.exById = Object.fromEntries(FH.allExercises.map(e=>[e.id,e]));
FH.courses.forEach(c=>{
  const order=[];
  c.chapters.forEach((ch,ci)=>{
    ch.n = ci+1; ch.id = c.id+'-'+(ci+1); ch.items=[];
    ch.l.forEach((l,li)=>{
      const [t,d,m] = l;
      const L = {id:`${c.id}-${ci+1}-${li+1}`, course:c.id, ch:ci, n:li+1, title:t, desc:d, min:m||minutesFor(t), type:'lesson', review:!!ch.review};
      ch.items.push(L); order.push(L.id); FH.lessons[L.id]=L;
    });
    const isFinal = /final assessment/i.test(ch.t);
    if(!isFinal){
      const K = {id:`${c.id}-${ci+1}-kc`, course:c.id, ch:ci, n:ch.items.length+1, title:'Knowledge check', desc:`A short check on the ideas in “${ch.t}”.`, min:6, type:'check', review:true};
      ch.items.push(K); order.push(K.id); FH.lessons[K.id]=K;
    }
    if(c.id==='flowformer' && [3,6,7,8,11].includes(ci+1)){
      const A = {id:`${c.id}-${ci+1}-pa`, course:c.id, ch:ci, n:ch.items.length+1, title:'Practical assignment', desc:assignmentText(c.id,ci+1), min:45, type:'assignment', review:true};
      ch.items.push(A); order.push(A.id); FH.lessons[A.id]=A;
    }
  });
  FH.lessonOrder[c.id]=order;
  c.lessonCount = c.chapters.reduce((a,ch)=>a+ch.l.length,0);
  c.minutes = order.reduce((a,id)=>a+FH.lessons[id].min,0);
});
function assignmentText(cid,n){
  return ({3:'Set up a FlowFormer for five exercises from different categories, then film a two-minute walkthrough of your spring and strap choices.',
   6:'Teach three exercises from the movement vocabulary to a friend or colleague. Record your cues and submit a written reflection.',
   7:'Build a complete 50-minute signature class in the Programming Room and submit it for mentor feedback.',
   8:'Teach a ten-minute block to a practice group and submit a short recording focused on your verbal cueing.',
   11:'Complete and submit your observation log for ten classes and two practice teaching sessions.'})[n];
}

/* ---------- seed sample state ---------- */
function seed(){
  const done={};
  const ff=FH.lessonOrder.flowformer;
  ff.slice(0,  ff.indexOf('flowformer-3-6')).forEach(id=>done[id]=1);
  FH.lessonOrder.yin.forEach(id=>done[id]=1);
  FH.lessonOrder.anatomy.slice(0,10).forEach(id=>done[id]=1);
  return {
    v:1, auth:false,
    user:{name:'Hannah', last:'', email:'hannah@flowhouserb.com', role:'Instructor', since:'2025', bio:'Reformer Yin lead. Teaching Monday nights at Flowhouse, Rehoboth Beach.', avatar:'img/site/tezza-4735.jpg', admin:true},
    enrolled:['flowformer','anatomy','yin','continuing'],
    done, bookmarks:['flowformer-3-3','flowformer-2-5'],
    notes:{'flowformer-2-5':'Try a 4-count lower on lunges in Monday class. Watch the room for gripping in the shoulders.','flowformer-3-3':'Heavier spring = more support on lunges. Lighter = more core on planks.'},
    quick:'Ask Sam about the January cue workshop — bring my side plank layering.',
    saved:['side-plank','floor-lunge','kneeling-crunch','mermaid-release','facing-front-serve-a-tray','supported-butterfly'],
    plans:[ planFrom('flowformer','p-sample-1',true), planFrom('yin','p-sample-2',true) ],
    ce:[{date:'2026-10-10',title:'Team training: spring safety refresher',hours:1.5,kind:'Recorded team training'},{date:'2026-11-14',title:'Workshop: holding space in a full room',hours:2,kind:'Monthly workshop'},{date:'2026-11-28',title:'Article: The first thirty seconds',hours:.5,kind:'Educational article'}],
    status:{}, visible:{}, approved:{}, announcements:null,
    applications:[{name:'Morgan Ellis',program:'FlowFormer Teacher Training',date:'1 Dec 2026',status:'New'},{name:'Priya Shah',program:'FlowBarre Teacher Training',date:'28 Nov 2026',status:'Interview'},{name:'Jordan Lee',program:'FlowFormer Teacher Training',date:'20 Nov 2026',status:'Accepted'}],
    inquiries:[{studio:'Partner studio (name withheld)',city:'Mid-Atlantic',date:'Oct 2026',status:'Confirmed for July 2027'}],
    journal:[{date:'2026-11-30',prompt:'What did the room teach you this week?',text:'Monday Yin was quieter than usual. I let the final rest run a full minute longer and nobody moved. Next week: fewer words in the hip shapes.'}],
    certs:[{course:'yin',date:'March 2026'},{course:'flowformer-legacy',date:'September 2025',title:'FlowFormer Teacher Training (2025 cohort)'}]
  };
}
function planFrom(fmt,id,sample){
  const s = FH.sampleSequences[fmt];
  const blocks = s.blocks.map(b=>({name:b, items:s.items.filter(i=>i[0]===b).map(i=>({ex:i[1],min:i[2],spring:i[3]||((FH.exById[i[1]]||{}).spring||'').replace('None',''),reps:i[4]||'',note:i[5]||''}))}));
  return {id, name:s.name, format:s.format, updated:'Dec 2026', sample:!!sample, blocks};
}
FH.planFrom = planFrom;
FH.s = load() || seed();
FH.reset = ()=>{ FH.s = seed(); FH.s.auth=true; persist(); };

/* ---------- helpers ---------- */
FH.esc = s => String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
FH.course = id => FH.courses.find(c=>c.id===id);
FH.status = c => FH.s.status[c.id] || c.status;
FH.isVisible = c => FH.s.visible[c.id] !== false;
FH.progress = cid => { const o=FH.lessonOrder[cid]; const d=o.filter(id=>FH.s.done[id]).length; return {done:d,total:o.length,pct:Math.round(d/o.length*100)}; };
FH.nextLesson = cid => FH.lessonOrder[cid].find(id=>!FH.s.done[id]) || FH.lessonOrder[cid][0];
FH.isDraft = L => L.review && !FH.s.approved[L.course+'-'+(L.ch+1)];
FH.chDraft = (c,ch) => ch.review && !FH.s.approved[ch.id];
FH.fmtMin = m => m>=60 ? `${Math.floor(m/60)} h ${m%60?m%60+' min':''}`.trim() : `${m} min`;
FH.ceHours = () => FH.s.ce.reduce((a,x)=>a+Number(x.hours||0),0);

FH.toast = (msg)=>{ const t=document.getElementById('toast'); t.textContent=msg; t.dataset.on='true'; clearTimeout(t._t); t._t=setTimeout(()=>t.dataset.on='false',2600); };
FH.modal = (html)=>{ const m=document.getElementById('modal'); m.querySelector('.modal__box').innerHTML=html; m.dataset.open='true'; };
FH.closeModal = ()=>{ document.getElementById('modal').dataset.open='false'; };

FH.draftNote = (txt)=>`<div class="draft-note"><b>Draft</b><span>${txt||'Technical instruction, anatomy guidance, safety recommendations and assessment criteria on this page are draft content awaiting Sam’s review.'}</span></div>`;
FH.sampleNote = (txt)=>`<p class="sample-note">${txt||'Sample data shown for illustration.'}</p>`;

FH.icon = {
  play:'<svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z"/></svg>',
  pause:'<svg viewBox="0 0 24 24"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/></svg>',
  heart:'<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>',
  search:'<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5" stroke-linecap="round"/></svg>',
  grip:'<svg viewBox="0 0 12 20"><circle cx="3" cy="4" r="1.4"/><circle cx="9" cy="4" r="1.4"/><circle cx="3" cy="10" r="1.4"/><circle cx="9" cy="10" r="1.4"/><circle cx="3" cy="16" r="1.4"/><circle cx="9" cy="16" r="1.4"/></svg>',
  figure:'<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.2"><circle cx="32" cy="10" r="5"/><path d="M32 15v20M32 35l-8 20M32 35l8 20M20 24l12-4 12 4"/></svg>'
};

/* video placeholder */
FH.video = (title, mins, poster)=>{
  const dur = `${String(mins||12).padStart(2,'0')}:00`;
  return `<div class="vid" data-vid>
    ${poster?`<img src="${poster}" alt="" loading="lazy">`:''}
    <span class="vid__soon">Lesson recording coming soon</span>
    <span class="vid__title">${FH.esc(title||'')}</span>
    <button class="vid__play" data-act="vid" aria-label="Play lesson video">${FH.icon.play}</button>
    <div class="vid__bar"><button data-act="vid" aria-label="Play">${FH.icon.play}</button><span>00:00</span><div class="vid__track"><i></i><b></b></div><span>${dur}</span></div>
    <span class="vid__msg">This recording is being filmed — it will appear here soon.</span>
  </div>`;
};

/* ---------- auth gate ---------- */
const PRIVATE = ['dashboard','learn','library','anatomy','programming','ce','team','account','admin','certificate'];

/* ---------- header / footer ---------- */
const MEMBER_NAV = [['dashboard','Dashboard'],['academy','The Academy'],['library','Movement Library'],['anatomy','Anatomy Library'],['programming','Programming Room'],['ce','Continuing Education'],['journal','The Instructor Journal'],['team','Team Hub'],['partnerships','Studio Partnerships'],['account','My Account'],['admin','Administrator']];
function header(sec){
  const s=FH.s, auth=s.auth;
  const pub = [['academy','The Academy'],['home#method','The Method'],['partnerships','Studio Partnerships'],['journal','Journal']];
  const cur = k => k===sec ? ' aria-current="page"':'';
  return `<header class="hdr"><div class="wrap hdr__row">
    <a href="#/${auth?'dashboard':''}" class="lockup" aria-label="flowhouse education home">flowhouse <span>education.</span></a>
    ${auth ? `<nav class="pub" aria-label="Primary">${[['dashboard','Dashboard'],['academy','Academy'],['library','Library'],['programming','Programming'],['ce','Education']].map(([k,l])=>`<a href="#/${k}"${cur(k)}>${l}</a>`).join('')}</nav>
      <div class="hdr__act"><a href="#/account" class="row" style="gap:.6rem" aria-label="My account"><span class="avatar"><img src="${s.user.avatar}" alt=""></span></a><button class="burger" data-act="drawer" aria-label="Open menu"><svg viewBox="0 0 30 20" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><path d="M1 2h28M1 10h28M1 18h28"/></svg></button></div>`
    : `<nav class="pub" aria-label="Primary">${pub.map(([k,l])=>`<a href="#/${k.replace('home','')}"${cur(k)}>${l}</a>`).join('')}</nav>
      <div class="hdr__act"><a href="#/login" class="btn btn--ghost btn--sm">Instructor login</a><a href="#/apply" class="btn btn--ink btn--sm">Apply</a><button class="burger" data-act="drawer" aria-label="Open menu"><svg viewBox="0 0 30 20" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><path d="M1 2h28M1 10h28M1 18h28"/></svg></button></div>`}
  </div>
  ${auth && sec!=='learn' ? `<div class="subnav"><div class="wrap">${MEMBER_NAV.filter(n=>n[0]!=='admin'||s.user.admin).map(([k,l])=>`<a href="#/${k}"${cur(k)}>${l}</a>`).join('')}</div></div>`:''}
  </header>
  <aside class="drawer" id="drawer" data-open="false" aria-label="Menu"><div class="drawer__head"><span class="lockup">flowhouse <span>education.</span></span><button data-act="drawer" aria-label="Close menu" style="font-size:1.6rem">×</button></div>
  ${auth? `<nav>${MEMBER_NAV.filter(n=>n[0]!=='admin'||s.user.admin).map(([k,l])=>`<a href="#/${k}">${l}</a>`).join('')}</nav><p class="eyebrow">Public</p><nav><a href="#/">Education home</a></nav><button class="btn btn--ghost" style="margin-top:1.5rem" data-act="logout">Sign out</button>`
   : `<nav><a href="#/">Home</a><a href="#/academy">The Academy</a><a href="#/#method">The Method</a><a href="#/partnerships">Studio Partnerships</a><a href="#/journal">Journal</a><a href="#/apply">Apply for training</a><a href="#/login">Instructor login</a></nav>`}
  </aside>`;
}
function footer(){
  return `<footer class="ftr"><div class="wrap">
  <div class="ftr__grid">
    <div><p class="lockup">flowhouse <span>education.</span></p><p class="serif" style="font-size:1.35rem;margin-top:1rem;color:#e7d3c7">The art of movement.<br>The practice of teaching.</p><p class="small" style="margin-top:1rem;color:#9c918a">The professional education and teacher training division of Flowhouse, Rehoboth Beach, Delaware.</p></div>
    <div><h5>Training</h5><ul>${FH.courses.filter(FH.isVisible).slice(0,6).map(c=>`<li><a href="#/academy/${c.id}">${c.short}</a></li>`).join('')}</ul></div>
    <div><h5>Explore</h5><ul><li><a href="#/#method">The Flowhouse Method</a></li><li><a href="#/partnerships">Studio partnerships</a></li><li><a href="#/journal">The Instructor Journal</a></li><li><a href="#/#faq">Questions</a></li></ul></div>
    <div><h5>Instructors</h5><ul><li><a href="#/login">Instructor login</a></li><li><a href="#/apply">Apply for training</a></li><li><a href="https://flowhouserb.com" target="_blank" rel="noopener">flowhouserb.com ↗</a></li><li><a href="mailto:education@flowhouserb.com">education@flowhouserb.com</a></li></ul></div>
  </div>
  <div class="ftr__base"><span>© 2026 Flowhouse · Rehoboth Beach, Delaware</span><span>Prototype — videos, manuals and photography to be supplied by Flowhouse</span></div>
  </div></footer>`;
}

/* ---------- router ---------- */
function parse(){
  let h = location.hash.replace(/^#\/?/,'');
  let anchor = null;
  if(h.includes('#')){ [h,anchor] = h.split('#'); }
  const [path,query] = h.split('?');
  const parts = path.split('/').filter(Boolean);
  return {sec:parts[0]||'home', parts, anchor, query:new URLSearchParams(query||'')};
}
FH.route = parse;
function render(){
  const r = parse();
  let sec = r.sec;
  if(!FH.s.auth && PRIVATE.includes(sec)){ FH._after = location.hash; sec='login'; }
  if(sec==='admin' && !FH.s.user.admin) sec='dashboard';
  const view = FH.v[sec] || FH.v.notfound;
  const app = document.getElementById('app');
  let main;
  try { main = view(r); } catch(e){ console.error(e); main = FH.v.notfound(r); }
  const bare = sec==='learn';
  app.innerHTML = header(sec==='home'?'':sec) + `<main id="main">${main}</main>` + (bare?'':footer());
  document.title = (FH._title ? FH._title+' — ' : '') + 'flowhouse education.';
  FH._title = null;
  if(r.anchor){ const el=document.getElementById(r.anchor); if(el){ requestAnimationFrame(()=>el.scrollIntoView()); } else window.scrollTo(0,0); }
  else if(!FH._keepScroll) window.scrollTo(0,0);
  FH._keepScroll=false;
  (FH.after||[]).forEach(fn=>fn()); FH.after=[];
}
FH.render = render;
FH.rerender = ()=>{ FH._keepScroll=true; const y=scrollY; render(); window.scrollTo(0,y); };
FH.go = h => { if(location.hash===h) render(); else location.hash=h; };
window.addEventListener('hashchange', render);

/* ---------- global events ---------- */
document.addEventListener('click', e=>{
  const a = e.target.closest('[data-act]'); if(!a) return;
  const act = a.dataset.act;
  const fn = FH.acts[act]; if(fn){ e.preventDefault(); fn(a,e); }
});
FH.acts = {
  drawer(){ const d=document.getElementById('drawer'); d.dataset.open = d.dataset.open==='true'?'false':'true'; },
  logout(){ FH.s.auth=false; persist(); FH.go('#/'); },
  closemodal(){ FH.closeModal(); },
  vid(el){ const v=el.closest('[data-vid]'); const playing = v.dataset.playing==='true'; v.dataset.playing = playing?'false':'true';
    v.querySelectorAll('[data-act=vid]').forEach(b=>b.innerHTML = playing?FH.icon.play:FH.icon.pause);
    v.dataset.msg='true'; clearTimeout(v._t); v._t=setTimeout(()=>{v.dataset.msg='false'},2400); },
  save(el){ const id=el.dataset.id; const s=FH.s.saved; const i=s.indexOf(id); if(i>-1){s.splice(i,1);FH.toast('Removed from saved exercises');} else {s.push(id);FH.toast('Saved to your favorites');} el.setAttribute('aria-pressed', i===-1); persist(); }
};
document.addEventListener('click', e=>{ if(e.target.id==='modal') FH.closeModal(); });
document.addEventListener('keydown', e=>{ if(e.key==='Escape') FH.closeModal(); });

/* shared bits */
FH.exCard = (e)=>`<article class="ex-card"><a href="#/library/${e.id}"><img src="${e.photo}" alt="${FH.esc(e.name)}" loading="lazy"><h4>${FH.esc(e.name)}</h4><p class="meta">${e.format} · ${e.category} · ${e.difficulty}</p></a><button class="save" data-act="save" data-id="${e.id}" aria-pressed="${FH.s.saved.includes(e.id)}" aria-label="Save ${FH.esc(e.name)}">${FH.icon.heart}</button></article>`;
FH.progBar = (pct,ox)=>`<div class="prog${ox?' prog--ox':''}" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pct}%"></i></div>`;
FH.statusBadge = c => { const s=FH.status(c); return `<span class="badge">${s==='Enrolling'?'<span class="dot" style="color:#5d7a5a"></span>':s==='In development'?'<span class="dot" style="color:var(--ox)"></span>':'<span class="dot" style="color:var(--stone)"></span>'}${FH.esc(s)}</span>`; };

window.addEventListener('DOMContentLoaded', render);
})();
