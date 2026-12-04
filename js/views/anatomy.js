/* The Anatomy Library (portal) */
(function(FH){
const {esc, route, tag} = FH;
const pad=(n)=>String(n).padStart(2,'0');
const chapterOf = (mid) => FH.anatomyChapters.find(c=>c.muscles.includes(mid));
const nav = (cur) => `<div class="pill-tabs mt-s no-print">${[['#/anatomy/home','Library'],['#/anatomy/encyclopedia','Encyclopedia'],['#/anatomy/label','Labeling'],['#/anatomy/flashcards','Flashcards'],['#/anatomy/quiz','Quizzes & exams'],['#/anatomy/glossary','Glossary'],['#/anatomy/saved','Saved']].map(([h,t])=>`<a class="chip ${cur===h?'chip--on':''}" href="${h}">${t}</a>`).join('')}</div>`;

function bodyMap(layer, opts={}){
  const L=FH.bodyMap[layer];
  const spots = layer==='muscles' ? L.spots.map((s,i)=>`<a class="hot" href="#/muscle/${s.m}" style="left:${s.x}%;top:${s.y}%" aria-label="${esc(s.l)}">${opts.numbers?i+1:''}<span class="hot__lbl">${opts.numbers?'':esc(s.l)}</span></a>`).join('') : '';
  return `<figure class="bodymap"><img src="${L.img}" alt="${esc(L.alt)}">${opts.noSpots?'':spots}</figure><p class="cap">${esc(FH.anatCredit)}</p>`;
}
FH.anatLayer = FH.anatLayer || 'muscles';

route('#/anatomy/home', (p, path) => {
  const g=FH.gate('anatomy', path); if(g!==null) return g; FH._title='The Anatomy Library';
  return FH.shell('#/anatomy/home', FH.ptitle('03 · The Anatomy Library','Anatomy<span class="dot">,</span> <span class="it">applied</span><span class="dot">.</span>')+nav('#/anatomy/home')+
   `<div class="grid g12 mt-l"><div style="grid-column:span 8">
      <div class="row row--between row--wrap"><div class="pill-tabs" role="group" aria-label="Layer"><button class="chip ${FH.anatLayer==='muscles'?'chip--on':''}" data-act="layer" data-l="muscles">Muscular · superficial</button><button class="chip ${FH.anatLayer==='skeleton'?'chip--on':''}" data-act="layer" data-l="skeleton">Skeletal</button></div><span class="xs muted">Anterior left · posterior right. Select a point to open the muscle.</span></div>
      <div class="mt">${bodyMap(FH.anatLayer)}</div>
      ${FH.anatLayer==='skeleton'?'<p class="small mt-s">Skeletal layer: see chapter 2, The Skeletal System, for landmarks. Clickable bones will be added once labels are reviewed.</p>':''}
    </div><div style="grid-column:span 4"><p class="eyebrow">Contents</p><nav class="ltoc mt-s">${FH.anatomyChapters.map(c=>`<a href="#/anatomy/ch/${c.n}"><span class="num">${pad(c.n)}</span><span>${esc(c.title)}</span><span>${c.applied?tag('proposed','Draft'):''}</span></a>`).join('')}</nav>
    <div class="note mt">Muscle profiles come from the anatomy sections of both manuals. ${FH.draftMuscles.length} additional profiles are proposed drafts from OpenStax and are labelled as such.</div></div></div>`);
});
FH.acts.layer = (el) => { FH.anatLayer=el.dataset.l; FH.rerender(); };

route('#/anatomy/ch/:n', (p, path) => {
  const g=FH.gate('anatomy', path); if(g!==null) return g;
  const c=FH.anatomyChapters.find(x=>String(x.n)===p.n); if(!c) return null; FH._title=c.title;
  const topics=c.topics.map(s=>{const [src,code]=s.split(':'); return FH.topicsByCode(src,code)[0];}).filter(Boolean);
  const prev=FH.anatomyChapters[c.n-2], next=FH.anatomyChapters[c.n];
  let body='';
  if (c.applied) {
    body = `<div class="note note--draft"><b>Proposed draft.</b> Chapter 15 was written for this platform from standard kinesiology. It has not been reviewed by Flowhouse and must be approved before it is taught.</div>`+
     FH.applied.map((a,i)=>{const ex=a.ex.flatMap(FH.findMoves).filter((m,j,arr)=>arr.indexOf(m)===j).slice(0,6);
      return `<section class="lsec" id="ap-${a.id}"><p class="eyebrow"><span class="num">${pad(i+1)}</span> ${esc(a.t)}</p><h2 class="h3">${esc(a.t)}<span class="dot">.</span></h2>
       <dl class="kv mt"><dt>Joint actions</dt><dd>${esc(a.joints)}</dd><dt>Prime movers</dt><dd>${a.prime.map(id=>FH.muscles[id]?`<a class="mlink" href="#/muscle/${id}">${esc(FH.muscles[id].name)}</a>`:id).join(', ')}</dd><dt>Stabilisers</dt><dd>${a.stab.map(id=>FH.muscles[id]?`<a class="mlink" href="#/muscle/${id}">${esc(FH.muscles[id].name)}</a>`:id).join(', ')}</dd><dt>Common faults</dt><dd>${esc(a.faults)}</dd><dt>Teaching</dt><dd>${esc(a.teach)}</dd></dl>
       ${ex.length?`<p class="eyebrow mt">Where you\u2019ll see it</p><div class="row row--wrap mt-s">${ex.map(m=>`<a class="chip" href="#/ex/${m.prog}/${m.id}">${esc(m.name)} · ${m.progName}</a>`).join('')}</div>`:''}</section>`;}).join('');
  } else {
    body = topics.map(t=>`<section class="lsec"><div class="row row--between row--wrap"><h2 class="h3">${esc(t.title)}</h2>${FH.srcTag(t.src,t.code,t.page)}</div><p class="lede mt-s">${esc(t.lede)}</p>
      ${t.plates.slice(0,2).map(pl=>`<figure class="plate mt"><img src="${esc(pl.img)}" alt="Anatomy plate: ${esc(t.title)}" loading="lazy"></figure>`).join('')}${(t.credits||[]).slice(0,1).map(cr=>`<p class="cap">${esc(cr)}</p>`).join('')}
      <div class="mt">${FH.paras(t.blocks)}</div></section>`).join('') || '<div class="empty">This chapter brings together its muscle profiles below. Introductory text to be written (proposed).</div>';
    if (c.muscles.length) body += `<section class="lsec"><p class="eyebrow">Muscle profiles</p><div class="exgrid">${c.muscles.filter(id=>FH.muscles[id]).map(id=>muscleCard(FH.muscles[id])).join('')}</div></section>`;
  }
  return FH.shell('#/anatomy/home', `<p class="xs"><a class="tlink" href="#/anatomy/home">Anatomy Library</a></p>`+FH.ptitle('Chapter '+pad(c.n), esc(c.title)+'<span class="dot">.</span>')+`<p class="lede">${esc(c.d)}</p>`+
   `<div style="max-width:980px" class="mt">${body}<section class="lsec"><p class="eyebrow">References</p><ul class="list">${c.ref.map(r=>`<li><a class="mlink" href="${r.u}" target="_blank" rel="noopener">${esc(r.t)}</a></li>`).join('')}</ul></section>
   <nav class="pn">${prev?`<a href="#/anatomy/ch/${prev.n}"><span class="eyebrow">Previous</span><br><span class="serif">${esc(prev.title)}</span></a>`:'<span></span>'}${next?`<a href="#/anatomy/ch/${next.n}"><span class="eyebrow">Next</span><br><span class="serif">${esc(next.title)}</span></a>`:'<span></span>'}</nav></div>`);
});

function muscleCard(m){ return `<a class="excard" href="#/muscle/${m.id}">${m.plate?`<figure class="ph ph--43" style="background:#f1ebe2"><img src="${esc(m.plate)}" alt="${esc(m.name)}" loading="lazy" style="object-fit:contain"></figure>`:'<div class="ph ph--43" style="display:flex;align-items:center;justify-content:center"><span class="xs muted">Illustration to be sourced</span></div>'}<p class="eyebrow">${m.draft?'Proposed draft':m.src==='fb'?'flowbarre manual':'FlowFormer manual'}</p><h3 class="mt-s">${esc(m.name)}</h3></a>`; }
FH.muscleCard = muscleCard;

route('#/anatomy/encyclopedia', (p, path) => {
  const g=FH.gate('anatomy', path); if(g!==null) return g; FH._title='Encyclopedia';
  return FH.shell('#/anatomy/home', FH.ptitle('Anatomy Library','Encyclopedia<span class="dot">.</span>')+nav('#/anatomy/encyclopedia')+
   `<div class="search mt">${FH.icon.search}<input class="input" type="search" placeholder="Search muscles, actions or nerves" data-input="encq" aria-label="Search muscles"></div><div class="exgrid mt-l" id="encGrid">${FH.muscleList.map(muscleCard).join('')}</div>`);
});
FH.changes.encq = (el) => { const q=el.value.toLowerCase(); FH.$('#encGrid').innerHTML = FH.muscleList.filter(m=>(m.name+' '+(m.action||'')+' '+(m.nerve||'')+' '+(m.location||'')).toLowerCase().includes(q)).map(muscleCard).join('') || '<div class="empty">No matches.</div>'; };

route('#/muscle/:id', (p, path) => {
  const g=FH.gate('anatomy', path); if(g!==null) return g;
  const m=FH.muscles[p.id]; if(!m) return null; FH._title=m.name;
  const t = m.topic ? FH.topics[m.topic] : null;
  const ch=chapterOf(m.id);
  const rel=(ch?ch.muscles:[]).filter(x=>x!==m.id && FH.muscles[x]);
  const mv=FH.movesForMuscle(m.id);
  const teach = t ? t.blocks.filter(b=>/instructor|teach|cue|coaching|clinical|refer|watch|tip|note/i.test(b.h)) : [];
  const cues = mv.flatMap(x=>Array.isArray(x.raw.cues)?x.raw.cues.slice(0,1):[]).slice(0,5);
  const val=(v)=>v?esc(v):'<span class="muted">See the manual text below</span>';
  const saved=FH.inSet('savedAnat','muscle:'+m.id);
  return FH.shell('#/anatomy/home', `<p class="xs"><a class="tlink" href="#/anatomy/home">Anatomy Library</a>${ch?` · <a class="tlink" href="#/anatomy/ch/${ch.n}">Chapter ${pad(ch.n)}</a>`:''}</p>
   <div class="ptitle mt"><div><p class="eyebrow">Muscle profile</p><h1 class="mt-s">${esc(m.name)}<span class="dot">.</span></h1>${m.lede?`<p class="lede mt-s">${esc(m.lede)}</p>`:''}</div><div class="row row--wrap">${m.draft?tag('proposed','Proposed draft · OpenStax'):FH.srcTag(m.src,null,m.page)}${tag('fact','Established anatomy')}<button class="chip ${saved?'chip--on':''}" data-act="bookmark" data-set="savedAnat" data-k="muscle:${m.id}">${saved?'Saved':'Save'}</button></div></div>
   <div class="grid g12"><div style="grid-column:span 5">${m.plate?`<figure class="plate"><img src="${esc(m.plate)}" alt="${esc(m.name)} illustration"></figure><p class="cap">${esc(m.credit||FH.anatCredit)}</p>`:`<div class="empty">Illustration to be sourced from a licensed or public-domain anatomy reference and reviewed before publication.</div>`}</div>
   <div style="grid-column:span 7"><dl class="kv"><dt>Location</dt><dd>${val(m.location)}</dd><dt>Origin</dt><dd>${val(m.origin)}</dd><dt>Insertion</dt><dd>${val(m.insertion)}</dd><dt>Innervation</dt><dd>${val(m.nerve)}</dd><dt>Actions</dt><dd>${val(m.action)}</dd><dt>Functional role</dt><dd>${val(m.role)}</dd><dt>Examples in class</dt><dd>${val(m.apparatus)}</dd>${m.ref?`<dt>Reference</dt><dd><a class="mlink" href="${m.ref.u}" target="_blank" rel="noopener">${esc(m.ref.t)}</a></dd>`:''}</dl></div></div>
   <div style="max-width:980px">
   ${rel.length?`<section class="lsec"><p class="eyebrow">Related muscles</p><div class="row row--wrap">${rel.map(x=>`<a class="chip" href="#/muscle/${x}">${esc(FH.muscles[x].name)}</a>`).join('')}</div></section>`:''}
   <section class="lsec"><p class="eyebrow">FlowFormer &amp; flowbarre exercises · ${mv.length}</p>${mv.length?`<div class="exgrid">${mv.slice(0,8).map(FH.exCard).join('')}</div>${mv.length>8?`<a class="tlink arrow mt" style="display:inline-block" href="#/library?muscle=${encodeURIComponent(m.name)}">All ${mv.length} in the Movement Library</a>`:''}`:'<p class="small muted">No linked exercises yet.</p>'}</section>
   <section class="lsec"><p class="eyebrow">Teaching considerations</p>${teach.length?FH.paras(teach):'<div class="empty">'+tag('proposed','To develop')+'</div>'}</section>
   ${cues.length?`<section class="lsec"><p class="eyebrow">Cues from the library</p><ul class="list list--cue">${cues.map(c=>`<li>${esc(c)}</li>`).join('')}</ul><p class="xs muted mt-s">${tag('cue','Cueing preference')}</p></section>`:''}
   ${t?`<section class="lsec"><p class="eyebrow">From the manual</p>${FH.paras(t.blocks.filter(b=>!teach.includes(b)))}</section>`:''}
   <section class="lsec"><p class="eyebrow">Knowledge check</p>${(m.checks||[]).length?`<ol class="qs">${m.checks.map(c=>`<li><span>${esc(c)}</span></li>`).join('')}</ol>`:`<p class="small">Take the <a class="tlink" href="#/anatomy/quiz?m=${m.id}">quick quiz</a> on this muscle.</p>`}</section>
   <section class="lsec"><p class="eyebrow">Notes</p><textarea class="textarea" data-input="note" data-k="muscle:${m.id}" data-title="${esc(m.name)}">${esc((FH.store.get('notes',{})['muscle:'+m.id]||{}).t||'')}</textarea><p class="xs muted mt-s saved">${FH.saveNote}</p></section></div>`);
});

route('#/anatomy/glossary', (p, path) => {
  const g=FH.gate('anatomy', path); if(g!==null) return g; FH._title='Glossary';
  const G=[...FH.glossary].sort((a,b)=>a.term.localeCompare(b.term)); const letters=[...new Set(G.map(x=>x.term[0].toUpperCase()))];
  return FH.shell('#/anatomy/glossary', FH.ptitle('From flowbarre manual 11.1','Glossary<span class="dot">.</span>', `<span class="xs muted">${G.length} terms</span>`)+nav('#/anatomy/glossary')+
   `<div class="alpha mt">${letters.map(l=>`<a href="#/anatomy/glossary" data-act="jump" data-to="gl-${l}">${l}</a>`).join('')}</div>
   <dl class="glos mt-l" style="max-width:820px">${G.map((x,i)=>`${i===0||G[i-1].term[0].toUpperCase()!==x.term[0].toUpperCase()?`<p class="h2 mt-l" id="gl-${x.term[0].toUpperCase()}">${x.term[0].toUpperCase()}</p>`:''}<dt>${esc(x.term)}</dt><dd>${esc(x.d)}</dd>`).join('')}</dl>`);
});

/* flashcards */
FH.fc = FH.fc || {i:0, flip:false, set:'muscles'};
function cards(){ return FH.fc.set==='glossary' ? FH.glossary.map(g=>({f:g.term, b:g.d})) : FH.muscleList.filter(m=>m.action).map(m=>({f:m.name, b:'Action: '+m.action+(m.nerve?'\n\nNerve: '+m.nerve:'')})); }
route('#/anatomy/flashcards', (p, path) => {
  const g=FH.gate('anatomy', path); if(g!==null) return g; FH._title='Flashcards';
  const C=cards(); const i=FH.fc.i%C.length; const c=C[i];
  return FH.shell('#/anatomy/flashcards', FH.ptitle('Anatomy Library','Flashcards<span class="dot">.</span>')+nav('#/anatomy/flashcards')+
   `<div class="pill-tabs mt-l"><button class="chip ${FH.fc.set==='muscles'?'chip--on':''}" data-act="fcSet" data-s="muscles">Muscles · actions &amp; nerves</button><button class="chip ${FH.fc.set==='glossary'?'chip--on':''}" data-act="fcSet" data-s="glossary">Glossary terms</button></div>
   <div style="max-width:640px" class="mt"><div class="flash" data-flip="${FH.fc.flip}" data-act="fcFlip" role="button" tabindex="0" aria-label="Flip card"><div class="flash__in"><div class="flash__f"><p class="eyebrow">Card ${i+1} of ${C.length}</p><p class="h2 mt">${esc(c.f)}</p><p class="xs muted mt">Select to reveal</p></div><div class="flash__b"><p class="small" style="white-space:pre-line">${esc(c.b)}</p></div></div></div>
   <div class="row row--between mt"><button class="btn btn--ghost btn--sm" data-act="fcMove" data-d="-1">Previous</button><button class="btn btn--ghost btn--sm" data-act="fcShuffle">Shuffle</button><button class="btn btn--sm" data-act="fcMove" data-d="1">Next</button></div></div>`);
});
FH.acts.fcFlip = (el) => { FH.fc.flip=!FH.fc.flip; el.dataset.flip=FH.fc.flip; };
FH.acts.fcMove = (el) => { const n=cards().length; FH.fc.i=(FH.fc.i+Number(el.dataset.d)+n)%n; FH.fc.flip=false; FH.rerender(); };
FH.acts.fcShuffle = () => { FH.fc.i=Math.floor(Math.random()*cards().length); FH.fc.flip=false; FH.rerender(); };
FH.acts.fcSet = (el) => { FH.fc={i:0,flip:false,set:el.dataset.s}; FH.rerender(); };

/* labeling activity */
FH.lab = FH.lab || {ans:{}, checked:false};
route('#/anatomy/label', (p, path) => {
  const g=FH.gate('anatomy', path); if(g!==null) return g; FH._title='Labeling';
  const S=FH.bodyMap.muscles.spots; const names=[...new Set(S.map(s=>s.l))].sort();
  const score=S.filter((s,i)=>FH.lab.ans[i]===s.l).length;
  return FH.shell('#/anatomy/label', FH.ptitle('Anatomy Library','Labeling<span class="dot">.</span>')+nav('#/anatomy/label')+
   `<div class="grid g12 mt-l"><div style="grid-column:span 7"><figure class="bodymap"><img src="${FH.bodyMap.muscles.img}" alt="Numbered muscle diagram">${S.map((s,i)=>`<span class="hot" style="left:${s.x}%;top:${s.y}%;${FH.lab.checked?(FH.lab.ans[i]===s.l?'background:#4f6146;color:#fff':'background:#7d3a2c;color:#fff'):''}">${i+1}</span>`).join('')}</figure><p class="cap">${esc(FH.anatCredit)}</p></div>
   <div style="grid-column:span 5"><p class="small muted">Name each numbered muscle, then check your answers.</p><div class="stack-s mt">${S.map((s,i)=>`<div class="row"><span class="num" style="width:1.8rem">${i+1}</span><select class="select" style="padding:.4rem .5rem;font-size:.82rem" data-change="labAns" data-i="${i}"><option value="">Choose</option>${names.map(n=>`<option ${FH.lab.ans[i]===n?'selected':''}>${esc(n)}</option>`).join('')}</select>${FH.lab.checked?(FH.lab.ans[i]===s.l?'<span class="xs" style="color:var(--ok)">✓</span>':`<span class="xs" style="color:var(--accent)">${esc(s.l)}</span>`):''}</div>`).join('')}</div>
   <div class="row mt"><button class="btn btn--sm" data-act="labCheck">Check answers</button><button class="btn btn--ghost btn--sm" data-act="labReset">Reset</button></div>${FH.lab.checked?`<p class="h3 mt">${score} / ${S.length}</p>`:''}</div></div>`);
});
FH.changes.labAns = (el) => { FH.lab.ans[el.dataset.i]=el.value; };
FH.acts.labCheck = () => { FH.lab.checked=true; FH.rerender(); };
FH.acts.labReset = () => { FH.lab={ans:{},checked:false}; FH.rerender(); };

/* quizzes and exams (generated from manual muscle profiles) */
function shuffle(a){ a=[...a]; for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]];} return a; }
function makeQ(m){
  const pool=FH.muscleList.filter(x=>x.id!==m.id);
  const kinds=[['nerve','Which nerve supplies'],['action','What is the main action of'],['origin','Where does this muscle originate:']].filter(([k])=>m[k]);
  if(!kinds.length) return null; const [k,stem]=kinds[Math.floor(Math.random()*kinds.length)];
  const wrong=shuffle(pool.filter(x=>x[k] && x[k]!==m[k])).slice(0,3).map(x=>x[k]);
  const cut=(s)=>s.length>140?s.slice(0,137)+'…':s;
  return {q:stem+' the '+m.name.toLowerCase()+'?', opts:shuffle([m[k],...wrong]).map(cut), a:cut(m[k]), m:m.id};
}
FH.quiz = FH.quiz || null;
route('#/anatomy/quiz', (p, path) => {
  const g=FH.gate('anatomy', path); if(g!==null) return g; FH._title='Quizzes & exams';
  const hist=FH.store.get('quizHist',[]);
  const Q=FH.quiz;
  let inner;
  if (!Q) {
    inner = `<div class="grid g3 mt-l"><button class="card" data-act="quizStart" data-n="5" style="text-align:left"><p class="eyebrow">Quiz</p><p class="h3">Quick five</p><p class="small muted">Five questions from the muscle profiles.</p></button>
      <button class="card" data-act="quizStart" data-n="10" style="text-align:left"><p class="eyebrow">Quiz</p><p class="h3">Ten questions</p><p class="small muted">Actions, nerves and origins.</p></button>
      <button class="card" data-act="quizStart" data-n="25" data-exam="1" style="text-align:left"><p class="eyebrow">Practice exam</p><p class="h3">Twenty-five questions</p><p class="small muted">Answers revealed at the end. 80% to pass (practice only).</p></button></div>
      <p class="xs muted mt">Questions are generated from the manuals\u2019 muscle profiles. Results are ${FH.saveNote.toLowerCase()} and are not an official assessment.</p>
      ${hist.length?`<h2 class="h4 mt-l">Your results</h2><div class="tbl-wrap mt-s"><table class="tbl"><thead><tr><th>Date</th><th>Type</th><th>Score</th></tr></thead><tbody>${hist.slice(0,10).map(h=>`<tr><td>${new Date(h.at).toLocaleDateString()}</td><td>${h.exam?'Practice exam':'Quiz'}</td><td>${h.s}/${h.n}</td></tr>`).join('')}</tbody></table></div>`:''}`;
  } else if (Q.i < Q.qs.length) {
    const q=Q.qs[Q.i]; const ans=Q.ans[Q.i];
    inner = `<div style="max-width:720px" class="mt-l"><div class="prog"><span>${Q.i+1} / ${Q.qs.length}</span><div class="bar"><i style="width:${(Q.i)/Q.qs.length*100}%"></i></div></div>
      <h2 class="h3 mt">${esc(q.q)}</h2><div class="mt">${q.opts.map((o,j)=>`<button class="quiz-opt" data-act="quizAns" data-j="${j}" ${ans!=null&&!Q.exam?`data-r="${o===q.a?'ok':j===ans?'no':''}"`:''} ${ans!=null&&Q.exam&&j===ans?'style="border-color:var(--ink)"':''}>${esc(o)}</button>`).join('')}</div>
      ${ans!=null&&!Q.exam?`<p class="small mt">${q.opts[ans]===q.a?'Correct.':'Not quite.'} <a class="tlink" href="#/muscle/${q.m}">Review the profile</a></p>`:''}
      <div class="row row--between mt"><button class="tlink xs" data-act="quizQuit">End</button><button class="btn btn--sm" data-act="quizNext" ${ans==null?'disabled':''}>${Q.i===Q.qs.length-1?'Finish':'Next'}</button></div></div>`;
  } else {
    const s=Q.qs.filter((q,i)=>q.opts[Q.ans[i]]===q.a).length;
    inner = `<div style="max-width:720px" class="mt-l"><p class="eyebrow">${Q.exam?'Practice exam':'Quiz'} complete</p><p class="h-hero">${s}<span class="muted" style="font-size:.5em"> / ${Q.qs.length}</span></p>${Q.exam?`<p class="lead">${s/Q.qs.length>=.8?'Passed (practice).':'Below 80%. Review and try again.'}</p>`:''}
      <ol class="qs mt">${Q.qs.map((q,i)=>`<li><span>${esc(q.q)}<br><span class="small ${q.opts[Q.ans[i]]===q.a?'':'muted'}">${q.opts[Q.ans[i]]===q.a?'✓ ':'✗ '}${esc(q.a)}</span></span></li>`).join('')}</ol><button class="btn mt" data-act="quizQuit">Done</button></div>`;
  }
  return FH.shell('#/anatomy/quiz', FH.ptitle('Anatomy Library','Quizzes &amp; exams<span class="dot">.</span>')+nav('#/anatomy/quiz')+inner);
});
FH.acts.quizStart = (el) => { const n=Number(el.dataset.n); const m=FH.query().m; let pool=shuffle(FH.muscleList); if(m) pool=[FH.muscles[m],...pool.filter(x=>x.id!==m)];
  const qs=[]; for(const x of pool.concat(shuffle(FH.muscleList))){ if(qs.length>=n) break; const q=makeQ(x); if(q) qs.push(q); }
  FH.quiz={qs, i:0, ans:{}, exam:!!el.dataset.exam}; FH.rerender(); };
FH.acts.quizAns = (el) => { const Q=FH.quiz; if(Q.ans[Q.i]!=null && !Q.exam) return; Q.ans[Q.i]=Number(el.dataset.j); FH.rerender(); };
FH.acts.quizNext = () => { const Q=FH.quiz; Q.i++; if(Q.i>=Q.qs.length){ const s=Q.qs.filter((q,i)=>q.opts[Q.ans[i]]===q.a).length; const h=FH.store.get('quizHist',[]); h.unshift({at:Date.now(),n:Q.qs.length,s,exam:Q.exam}); FH.store.set('quizHist',h.slice(0,50)); } FH.rerender(); };
FH.acts.quizQuit = () => { FH.quiz=null; FH.rerender(); };

route('#/anatomy/saved', (p, path) => {
  const g=FH.gate('anatomy', path); if(g!==null) return g; FH._title='Saved resources';
  const s=FH.store.get('savedAnat',[]).map(k=>FH.muscles[k.split(':')[1]]).filter(Boolean);
  return FH.shell('#/anatomy/home', FH.ptitle('Anatomy Library','Saved<span class="dot">.</span>')+nav('#/anatomy/saved')+(s.length?`<div class="exgrid mt-l">${s.map(muscleCard).join('')}</div>`:'<div class="empty mt-l">Nothing saved yet. Use Save on any muscle profile.</div>'));
});
})(window.FH);
