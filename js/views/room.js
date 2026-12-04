/* The Teacher's Room */
(function(FH){
const {esc, route, tag, img} = FH;
const uid=()=>Math.random().toString(36).slice(2,9);
const gateRoom=(path, allowPreview)=>{ if(allowPreview && FH.can('roomPreview')) return null; return FH.gate('room', path); };
const R=(path, inner)=>FH.shell(path, inner);

route('#/room', (p, path) => {
  const g=gateRoom(path,true); if(g!==null) return g; FH._title='The Teacher\u2019s Room';
  const cur=FH.monthlyEdit[0]; const full=FH.can('room');
  const tiles=[['#/room/studio','Teaching Studio','Films on the craft'],['#/room/cues','Cue Library',FH.cueBank().length+' cues'],['#/room/adjustments','Hands-On Adjustments','Consent-led tactile cues'],['#/room/sequences','Sequence Library','Sample classes'],['#/room/planner','Class Planner','Build and print'],['#/room/workshops','Workshop Library',FH.workshops.length+' workshops'],['#/room/journal','Instructor Journal','Private'],['#/room/mentorship','Feedback & Mentorship','Three and three'],['#/room/handbook','Instructor Handbook','Employees only'],['#/room/community','Community','Moderated']];
  return R('#/room', FH.ptitle('04 · The Teacher\u2019s Room','The Teacher\u2019s <span class="it">Room</span><span class="dot">.</span>')+
   `<a class="issue" href="#/room/edit/${cur.id}">${img(cur.img,cur.imgAlt,'','ph--43')}<div><p class="eyebrow">The Monthly Edit · ${esc(cur.month)} · ${esc(cur.no)}</p><h2 class="h1 mt">${esc(cur.title)}<span class="dot">.</span></h2><p class="lead mt">${esc(cur.lede)}</p><span class="tlink arrow mt" style="display:inline-block">Read the issue</span></div></a>
   ${full?`<div class="mt-xl">${tiles.filter(t=>t[0]!=='#/room/handbook'||FH.can('handbook')).map((t,i)=>`<a class="chap" href="${t[0]}"><span class="chap__n">${String(i+1).padStart(2,'0')}</span><div><div class="chap__t">${t[1]}</div><p class="chap__d">${t[2]}</p></div></a>`).join('')}</div>`:`<div class="note mt-l">Students in training can read The Monthly Edit. The full Room opens when you graduate.</div>`}`);
});

route('#/room/edit', (p, path) => { const g=gateRoom(path,true); if(g!==null) return g; FH._title='The Monthly Edit';
  return R('#/room/edit', FH.ptitle('The Teacher\u2019s Room','The Monthly Edit<span class="dot">.</span>')+`<div class="grid g3">${FH.monthlyEdit.map(e=>`<a class="tile" href="#/room/edit/${e.id}">${img(e.img,e.imgAlt,'','ph--45')}<p class="eyebrow">${esc(e.month)} · ${esc(e.no)}</p><p class="tile__t mt-s">${esc(e.title)}</p><p class="small muted mt-s">${esc(e.lede)}</p></a>`).join('')}</div><p class="xs muted mt">Editorial drafts written for the platform. ${tag('proposed','Proposed')}</p>`); });
route('#/room/edit/:id', (p, path) => { const g=gateRoom(path,true); if(g!==null) return g;
  const e=FH.monthlyEdit.find(x=>x.id===p.id); if(!e) return null; FH._title=e.title;
  return R('#/room/edit', `<p class="xs"><a class="tlink" href="#/room/edit">The Monthly Edit · archive</a></p><article style="max-width:860px" class="mt"><p class="eyebrow">${esc(e.month)} · ${esc(e.no)}</p><h1 class="h-hero mt">${esc(e.title)}<span class="dot">.</span></h1><p class="lede mt">${esc(e.lede)}</p><div class="mt-l">${img(e.img,e.imgAlt,'','ph--21')}</div>
   <div class="mt-l">${e.sections.map(s=>`<div class="mblock"><h4>${esc(s.h)}</h4><div><p ${s.h==='A cue to try'?'class="quote"':''}>${esc(s.p)}</p></div></div>`).join('')}</div>${tag('proposed','Editorial draft')}</article>`); });

route('#/room/studio', (p, path) => { const g=gateRoom(path); if(g!==null) return g; FH._title='Teaching Studio';
  return R('#/room/studio', FH.ptitle('The Teacher\u2019s Room','Teaching Studio<span class="dot">.</span>')+`<div class="grid g2">${FH.studioVideos.map(v=>`<div>${FH.video(v.id,v.t,v.d,null)}</div>`).join('')}</div>`); });

/* cue library */
FH.cueBank = () => { if(FH._cues) return FH._cues; const out=[];
  const t=FH.topicsByCode('fb','9.6')[0]; if(t) t.blocks.forEach(b=>b.p.forEach(x=>{ if(x.t.length<220) out.push({t:x.t, group:b.h||'Cueing library', src:'flowbarre 9.6', prog:'fb'}); }));
  FH.moves.forEach(m=>{ const c=Array.isArray(m.raw.cues)?m.raw.cues:String(m.raw.cues||'').split(/(?<=[.!?])\s+/); c.filter(Boolean).forEach(x=>out.push({t:x, group:m.section, src:m.name, prog:m.prog, ex:m.prog+'/'+m.id})); });
  out.forEach((c,i)=>c.id='cue'+i); return (FH._cues=out); };
FH.cueF = FH.cueF || {q:'', prog:'', col:''};
function cueList(){ const f=FH.cueF; const cols=FH.store.get('cueCols',{}); let list=FH.cueBank();
  if(f.col) list=list.filter(c=>(cols[f.col]||[]).includes(c.id)); if(f.prog) list=list.filter(c=>c.prog===f.prog); if(f.q){const q=f.q.toLowerCase(); list=list.filter(c=>(c.t+' '+c.src+' '+c.group).toLowerCase().includes(q));}
  return `<p class="small muted">${list.length} cues</p><ul class="list list--cue mt-s">${list.slice(0,200).map(c=>`<li><div class="row row--between" style="align-items:flex-start"><span>${esc(c.t)}</span><button class="chip" data-act="cueSave" data-id="${c.id}" style="font-family:var(--sans);font-style:normal">Save</button></div><span class="xs muted" style="font-family:var(--sans);font-style:normal">${c.ex?`<a class="mlink" href="#/ex/${c.ex}">${esc(c.src)}</a>`:esc(c.src)} · ${esc(c.group)}</span></li>`).join('')}</ul>${list.length>200?'<p class="xs muted mt-s">Showing the first 200. Refine your search.</p>':''}`; }
route('#/room/cues', (p, path) => { const g=gateRoom(path); if(g!==null) return g; FH._title='Cue Library';
  const cols=FH.store.get('cueCols',{});
  return R('#/room/cues', FH.ptitle('The Teacher\u2019s Room','Cue Library<span class="dot">.</span>', tag('cue','Cueing preference'))+
   `<div class="grid g12"><div style="grid-column:span 8"><div class="search">${FH.icon.search}<input class="input" type="search" placeholder="Search cues" value="${esc(FH.cueF.q)}" data-input="cueq" aria-label="Search cues"></div>
   <div class="pill-tabs mt">${[['','All'],['ff','FlowFormer'],['fb','flowbarre']].map(([k,l])=>`<button class="chip ${FH.cueF.prog===k?'chip--on':''}" data-act="cueProg" data-p="${k}">${l}</button>`).join('')}</div><div id="cueList" class="mt">${cueList()}</div></div>
   <aside style="grid-column:span 4"><p class="eyebrow">Saved collections</p><div class="stack-s mt-s">${Object.keys(cols).map(k=>`<button class="chip ${FH.cueF.col===k?'chip--on':''}" data-act="cueCol" data-c="${esc(k)}">${esc(k)} · ${cols[k].length}</button>`).join(' ')||'<p class="small muted">No collections yet.</p>'}${FH.cueF.col?'<button class="tlink xs" data-act="cueCol" data-c="">Show all cues</button>':''}</div>
   <p class="xs muted mt">Cues come from flowbarre 9.6 and the exercise pages of both manuals. ${FH.saveNote}.</p></aside></div>`); });
FH.changes.cueq=(el)=>{FH.cueF.q=el.value; FH.$('#cueList').innerHTML=cueList();};
FH.acts.cueProg=(el)=>{FH.cueF.prog=el.dataset.p; FH.rerender();};
FH.acts.cueCol=(el)=>{FH.cueF.col=el.dataset.c; FH.rerender();};
FH.acts.cueSave=(el)=>{ const cols=FH.store.get('cueCols',{}); const names=Object.keys(cols);
  FH.modal(`<p class="eyebrow">Save cue</p><p class="serif h4 mt-s">${esc(FH.cueBank().find(c=>c.id===el.dataset.id).t)}</p><div class="stack-s mt">${names.map(n=>`<button class="chip" data-act="cueAdd" data-id="${el.dataset.id}" data-c="${esc(n)}">${esc(n)}</button>`).join(' ')}</div><div class="row mt"><input class="input" id="newCol" placeholder="New collection name"><button class="btn btn--sm" data-act="cueAdd" data-id="${el.dataset.id}" data-new="1">Create</button></div>`); };
FH.acts.cueAdd=(el)=>{ const cols=FH.store.get('cueCols',{}); const n=el.dataset.new?(FH.$('#newCol').value.trim()||'My cues'):el.dataset.c; cols[n]=[...new Set([...(cols[n]||[]),el.dataset.id])]; FH.store.set('cueCols',cols); FH.acts.closeModal(); FH.toast('Saved to '+n); FH.rerender(); };

route('#/room/adjustments', (p, path) => { const g=gateRoom(path); if(g!==null) return g; FH._title='Hands-On Adjustments';
  const t1=FH.topicsByCode('ff','5.3')[0], t2=FH.topicsByCode('fb','2.8')[0];
  const ex=FH.moves.filter(m=>m.prog==='ff'?(m.raw.handson||[]).length:m.raw.visual);
  return R('#/room/adjustments', FH.ptitle('The Teacher\u2019s Room','Hands-On Adjustments<span class="dot">.</span>')+
   `<div class="note">Consent first, every time. Ask before touching, accept a no without question, and offer a verbal or visual alternative. Hands-on assists are a Flowhouse teaching practice, not clinical treatment.</div>
   ${[t1,t2].filter(Boolean).map(t=>`<section class="lsec"><div class="row row--between row--wrap"><h2 class="h3">${esc(t.title)}</h2>${FH.srcTag(t.src,t.code,t.page)}</div><p class="lede mt-s">${esc(t.lede)}</p><div class="mt">${FH.paras(t.blocks)}</div></section>`).join('')}
   <section class="lsec"><p class="eyebrow">By exercise · ${ex.length}</p>${ex.map(m=>`<details class="mblock"><summary style="cursor:pointer"><span class="h4 serif">${esc(m.name)}</span> <span class="xs muted">${m.progName}</span></summary><div class="mt-s">${m.prog==='ff'?`<ul class="list">${m.raw.handson.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:`<p class="small">${esc(m.raw.visual)}</p>`}<a class="tlink xs" href="#/ex/${m.prog}/${m.id}">Open exercise</a></div></details>`).join('')}</section>`); });

route('#/room/sequences', (p, path) => { const g=gateRoom(path); if(g!==null) return g; FH._title='Sequence Library';
  const ts=[FH.topicsByCode('ff','6.3')[0], ...['6.13','6.14','6.15'].map(c=>FH.topicsByCode('fb',c)[0])].filter(Boolean);
  const plans=FH.store.get('plans',[]);
  return R('#/room/sequences', FH.ptitle('The Teacher\u2019s Room','Sequence Library<span class="dot">.</span>', `<a class="btn btn--sm" href="#/room/planner">Open the planner</a>`)+
   `<p class="eyebrow">From the manuals</p>${ts.map(t=>`<details class="chap"><summary style="cursor:pointer;grid-column:1/-1" class="row row--between"><span class="chap__t">${esc(t.title)}</span>${FH.srcTag(t.src,t.code,t.page)}</summary><div style="grid-column:1/-1" class="mt-s"><p class="lede">${esc(t.lede)}</p>${FH.paras(t.blocks)}${(t.pages||[]).map(pg=>`<figure class="plate mt"><img src="${pg}" alt="Manual page: ${esc(t.title)}" loading="lazy"></figure>`).join('')}</div></details>`).join('')}
   <p class="eyebrow mt-l">Your saved plans · ${plans.length}</p>${plans.length?plans.map(pl=>`<a class="chap" href="#/room/planner?id=${pl.id}"><span class="chap__n" style="font-size:1.4rem">${pl.format==='flowbarre'?'FB':'FF'}</span><div><div class="chap__t">${esc(pl.name)}</div><p class="chap__d">${pl.blocks.length} sections · ${planMin(pl)} min</p></div></a>`).join(''):'<div class="empty mt-s">No saved plans yet.</div>'}`); });

/* class planner */
const planMin=(pl)=>pl.blocks.reduce((a,b)=>a+b.items.reduce((x,i)=>x+(Number(i.min)||0),0),0);
const TEMPLATES={
  flowformer:['Arrival & Mobility','Core Opener','Right Lower Body & Obliques','Left Lower Body & Obliques','Upper Body','Core Closer','Cool Down'],
  flowbarre:['Arrival & warm-up','Upper body','Thighs','Seat','Core','Back','Closing stretch']
};
function newPlan(format){ return {id:uid(), name:(format==='flowbarre'?'flowbarre':'FlowFormer')+' class · '+new Date().toLocaleDateString(), format, blocks:TEMPLATES[format].map(n=>({id:uid(),name:n,items:[]})), updated:Date.now()}; }
function getPlans(){ return FH.store.get('plans',[]); }
function savePlan(pl){ pl.updated=Date.now(); const ps=getPlans(); const i=ps.findIndex(x=>x.id===pl.id); if(i>=0) ps[i]=pl; else ps.unshift(pl); FH.store.set('plans',ps); }
FH.curPlan = null;
route('#/room/planner', (p, path) => { const g=gateRoom(path); if(g!==null) return g; FH._title='Class Planner';
  const q=FH.query(); const plans=getPlans();
  if(q.id && (!FH.curPlan || FH.curPlan.id!==q.id)) FH.curPlan=plans.find(x=>x.id===q.id)||null;
  if(!FH.curPlan) FH.curPlan = plans[0] || newPlan('flowformer');
  const pl=FH.curPlan;
  return R('#/room/planner', FH.ptitle('The Teacher\u2019s Room','Class Planner<span class="dot">.</span>', `<span class="xs muted">${FH.saveNote}</span>`)+
   `<div class="row row--wrap no-print"><select class="select" style="width:auto;padding:.45rem .6rem;font-size:.82rem" data-change="planPick" aria-label="Choose plan">${plans.map(x=>`<option value="${x.id}" ${x.id===pl.id?'selected':''}>${esc(x.name)}</option>`).join('')}${plans.find(x=>x.id===pl.id)?'':`<option selected>${esc(pl.name)} (unsaved)</option>`}</select>
     <button class="btn btn--sm btn--ghost" data-act="planNew" data-f="flowformer">New FlowFormer plan</button><button class="btn btn--sm btn--ghost" data-act="planNew" data-f="flowbarre">New flowbarre plan</button>
     <button class="btn btn--sm btn--ghost" data-act="planDup">Duplicate</button><button class="btn btn--sm btn--ghost" data-act="print">Print</button><button class="btn btn--sm btn--ghost" data-act="planExport">Export</button><button class="btn btn--sm btn--ghost" data-act="planDel">Delete</button><button class="btn btn--sm" data-act="planSave">Save plan</button></div>
   <div class="row row--between row--wrap mt-l"><input class="input serif" style="font-size:1.8rem;border:0;border-bottom:1px solid var(--rule);background:transparent;padding:.2rem 0;max-width:620px" value="${esc(pl.name)}" data-change="planName" aria-label="Plan name"><p class="h3 tnum">${planMin(pl)} <span class="small muted">min · ${pl.format==='flowbarre'?'target 45':'target 50'}</span></p></div>
   <div class="mt">${pl.blocks.map((b,bi)=>`<div class="plan-block"><div class="plan-block__h"><input value="${esc(b.name)}" data-change="blkName" data-b="${bi}" aria-label="Section name"><span class="xs muted tnum" style="white-space:nowrap">${b.items.reduce((x,i)=>x+(Number(i.min)||0),0)} min</span>
     <span class="row no-print" style="gap:.3rem"><button class="chip" data-act="blkMove" data-b="${bi}" data-d="-1" aria-label="Move section up">↑</button><button class="chip" data-act="blkMove" data-b="${bi}" data-d="1" aria-label="Move section down">↓</button><button class="chip" data-act="addEx" data-b="${bi}">+ Exercise</button><button class="chip" data-act="blkDel" data-b="${bi}" aria-label="Remove section">×</button></span></div>
     ${b.items.length?`<div class="plan-item xs muted" style="background:var(--ivory)"><span></span><span>Exercise</span><span>Min</span><span>Springs</span><span>Props</span><span>Cue · modification</span><span></span></div>`:''}
     ${b.items.map((it,ii)=>`<div class="plan-item"><span class="ord no-print"><button data-act="itMove" data-b="${bi}" data-i="${ii}" data-d="-1" aria-label="Move up">▲</button><button data-act="itMove" data-b="${bi}" data-i="${ii}" data-d="1" aria-label="Move down">▼</button></span>
       <span><a class="mlink" href="#/ex/${it.ex}">${esc(it.name)}</a></span>
       <input value="${esc(it.min)}" data-change="itF" data-b="${bi}" data-i="${ii}" data-f="min" inputmode="numeric" aria-label="Minutes">
       <input value="${esc(it.spring)}" data-change="itF" data-b="${bi}" data-i="${ii}" data-f="spring" aria-label="Springs" placeholder="${pl.format==='flowbarre'?'—':'Spring'}">
       <input value="${esc(it.props)}" data-change="itF" data-b="${bi}" data-i="${ii}" data-f="props" aria-label="Props" placeholder="Props">
       <span><input value="${esc(it.cue)}" data-change="itF" data-b="${bi}" data-i="${ii}" data-f="cue" aria-label="Cue" placeholder="Cue"><input value="${esc(it.mod)}" data-change="itF" data-b="${bi}" data-i="${ii}" data-f="mod" aria-label="Modification" placeholder="Modification"></span>
       <button class="chip no-print" data-act="itDel" data-b="${bi}" data-i="${ii}" aria-label="Remove">×</button></div>`).join('')}</div>`).join('')}
   <button class="btn btn--ghost btn--sm no-print" data-act="blkAdd">+ Add section</button></div>`); });
const P=()=>FH.curPlan; const touch=()=>{ if(getPlans().find(x=>x.id===P().id)) savePlan(P()); };
FH.changes.planPick=(el)=>{ FH.curPlan=getPlans().find(x=>x.id===el.value); location.hash='#/room/planner?id='+el.value; };
FH.changes.planName=(el)=>{ P().name=el.value; touch(); };
FH.changes.blkName=(el)=>{ P().blocks[el.dataset.b].name=el.value; touch(); };
FH.changes.itF=(el)=>{ P().blocks[el.dataset.b].items[el.dataset.i][el.dataset.f]=el.value; touch(); if(el.dataset.f==='min') FH.rerender(); };
FH.acts.planNew=(el)=>{ FH.curPlan=newPlan(el.dataset.f); FH.rerender(); FH.toast('New plan. Save it to keep it.'); };
FH.acts.planSave=()=>{ savePlan(P()); FH.rerender(); FH.toast('Plan saved · '+FH.saveNote.toLowerCase()); };
FH.acts.planDup=()=>{ const c=JSON.parse(JSON.stringify(P())); c.id=uid(); c.name=c.name+' (copy)'; savePlan(c); FH.curPlan=c; FH.rerender(); FH.toast('Duplicated'); };
FH.acts.planDel=()=>{ FH.store.set('plans',getPlans().filter(x=>x.id!==P().id)); FH.curPlan=null; location.hash='#/room/planner'; FH.rerender(); FH.toast('Plan deleted'); };
FH.acts.planExport=()=>FH.download((P().name||'plan').replace(/[^\w]+/g,'-')+'.json', JSON.stringify(P(),null,2),'application/json');
FH.acts.blkAdd=()=>{ P().blocks.push({id:uid(),name:'New section',items:[]}); touch(); FH.rerender(); };
FH.acts.blkDel=(el)=>{ P().blocks.splice(el.dataset.b,1); touch(); FH.rerender(); };
FH.acts.blkMove=(el)=>{ const b=P().blocks, i=+el.dataset.b, j=i+(+el.dataset.d); if(j<0||j>=b.length) return; [b[i],b[j]]=[b[j],b[i]]; touch(); FH.rerender(); };
FH.acts.itMove=(el)=>{ const it=P().blocks[el.dataset.b].items, i=+el.dataset.i, j=i+(+el.dataset.d); if(j<0||j>=it.length) return; [it[i],it[j]]=[it[j],it[i]]; touch(); FH.rerender(); };
FH.acts.itDel=(el)=>{ P().blocks[el.dataset.b].items.splice(el.dataset.i,1); touch(); FH.rerender(); };
function exPicker(bi){ const prog=P().format==='flowbarre'?'fb':'ff'; return `<p class="eyebrow">Add exercise</p><div class="search mt-s">${FH.icon.search}<input class="input" id="pickQ" placeholder="Search ${prog==='fb'?'flowbarre':'FlowFormer'} exercises" data-input="pickQ" data-b="${bi}" data-p="${prog}"></div><div id="pickList" class="mt" style="max-height:50vh;overflow:auto">${pickList('',prog,bi)}</div><label class="xs mt-s" style="display:block"><input type="checkbox" data-change="pickAll" data-b="${bi}"> Include both repertoires</label>`; }
function pickList(q,prog,bi){ return FH.moves.filter(m=>(prog==='all'||m.prog===prog)&&m.name.toLowerCase().includes(q.toLowerCase())).slice(0,60).map(m=>`<button class="quiz-opt" data-act="pickEx" data-b="${bi}" data-k="${m.prog}:${m.id}">${esc(m.name)} <span class="xs muted">· ${m.progName} · ${esc(m.section)}</span></button>`).join(''); }
FH.acts.addEx=(el)=>{ FH.modal(exPicker(el.dataset.b)); setTimeout(()=>{const i=FH.$('#pickQ'); if(i) i.focus();},50); };
FH.changes.pickQ=(el)=>{ FH.$('#pickList').innerHTML=pickList(el.value, el.dataset.p, el.dataset.b); };
FH.changes.pickAll=(el)=>{ const q=FH.$('#pickQ'); q.dataset.p=el.checked?'all':(P().format==='flowbarre'?'fb':'ff'); FH.$('#pickList').innerHTML=pickList(q.value,q.dataset.p,el.dataset.b); };
FH.acts.pickEx=(el)=>{ const m=FH.moveById[el.dataset.k]; const cue=Array.isArray(m.raw.cues)?m.raw.cues[0]:''; P().blocks[el.dataset.b].items.push({ex:m.prog+'/'+m.id, name:m.name, min:m.prog==='ff'?3:4, spring:m.spring||'', props:m.props.filter(x=>x!=='None').join(', '), cue:cue||'', mod:''}); touch(); FH.acts.closeModal(); FH.rerender(); FH.toast('Added '+m.name); };
FH.acts.addToPlan=(el)=>{ if(!FH.curPlan) FH.curPlan=getPlans()[0]||newPlan(el.dataset.k.startsWith('fb')?'flowbarre':'flowformer'); const pl=FH.curPlan;
  FH.modal(`<p class="eyebrow">Add to ${esc(pl.name)}</p><div class="mt">${pl.blocks.map((b,bi)=>`<button class="quiz-opt" data-act="pickEx" data-b="${bi}" data-k="${el.dataset.k}">${esc(b.name)}</button>`).join('')}</div><p class="xs muted mt-s">Then open the <a class="tlink" href="#/room/planner">planner</a>.</p>`); };

route('#/room/workshops', (p, path) => { const g=gateRoom(path); if(g!==null) return g; FH._title='Workshop Library';
  return R('#/room/workshops', FH.ptitle('The Teacher\u2019s Room','Workshop Library<span class="dot">.</span>')+`${FH.workshops.map((w,i)=>`<div class="chap"><span class="chap__n">${String(i+1).padStart(2,'0')}</span><div><div class="chap__t">${esc(w.t)}</div><p class="chap__d">${esc(w.d)}</p><p class="xs muted mt-s">${esc(w.len)} · ${esc(w.fmt)} · Date ${FH.tbc(FH.TBC('date'))}</p></div>${tag('proposed',w.status)}</div>`).join('')}<p class="xs muted mt">Workshop topics are proposals. Recordings will appear here after each workshop.</p>`); });

route('#/room/journal', (p, path) => { const g=gateRoom(path); if(g!==null) return g; FH._title='Instructor Journal';
  const J=FH.store.get('journal',[]); const pr=FH.journalPrompts[(new Date().getDate())%FH.journalPrompts.length];
  return R('#/room/journal', FH.ptitle('The Teacher\u2019s Room · private','Instructor Journal<span class="dot">.</span>', `<span class="xs muted">${FH.saveNote}. Not visible to trainers.</span>`)+
   `<div class="grid g12"><div style="grid-column:span 8"><p class="eyebrow">Today\u2019s prompt</p><p class="h3 it mt-s" id="jPrompt">${esc(pr)}</p><div class="row row--wrap mt-s">${FH.journalPrompts.slice(0,5).map(x=>`<button class="chip" data-act="jPrompt" data-t="${esc(x)}">${esc(x.slice(0,34))}…</button>`).join('')}</div>
    <div class="journal-page mt"><textarea class="textarea" id="jText" aria-label="Journal entry" placeholder="Write freely"></textarea></div><button class="btn mt" data-act="jSave">Save entry</button></div>
   <aside style="grid-column:span 4"><p class="eyebrow">Entries · ${J.length}</p>${J.map((e,i)=>`<details class="mblock" style="display:block"><summary style="cursor:pointer"><span class="small">${new Date(e.at).toLocaleDateString()}</span> <span class="xs muted">${esc(e.prompt.slice(0,40))}</span></summary><p class="small mt-s" style="white-space:pre-line">${esc(e.t)}</p><button class="tlink xs" data-act="jDel" data-i="${i}">Delete</button></details>`).join('')||'<p class="small muted mt-s">No entries yet.</p>'}</aside></div>`); });
FH.acts.jPrompt=(el)=>{ FH.$('#jPrompt').textContent=el.dataset.t; };
FH.acts.jSave=()=>{ const t=FH.$('#jText').value.trim(); if(!t) return FH.toast('Write something first'); const J=FH.store.get('journal',[]); J.unshift({at:Date.now(), prompt:FH.$('#jPrompt').textContent, t}); FH.store.set('journal',J); FH.rerender(); FH.toast('Entry saved'); };
FH.acts.jDel=(el)=>{ const J=FH.store.get('journal',[]); J.splice(el.dataset.i,1); FH.store.set('journal',J); FH.rerender(); };

route('#/room/mentorship', (p, path) => { const g=gateRoom(path); if(g!==null) return g; FH._title='Feedback & Mentorship';
  const s=FH.mentorSample;
  return R('#/room/mentorship', FH.ptitle('The Teacher\u2019s Room','Feedback &amp; Mentorship<span class="dot">.</span>')+
   `<p class="lede" style="max-width:none">Three things you did beautifully. Three things to continue developing.</p><p class="small muted mt-s">Feedback is private between you and your mentor. There are no scores, rankings or leaderboards.</p>
   <section class="lsec"><div class="row row--between row--wrap"><p class="eyebrow">${esc(s.who)}</p>${tag('proto','Illustrative')}</div><p class="small mt-s">${esc(s.klass)}</p><div class="feedback3 mt"><div><p class="h4">Three things you did beautifully</p><ol class="mt-s">${s.well.map(x=>`<li><span>${esc(x)}</span></li>`).join('')}</ol></div><div><p class="h4">Three things to continue developing</p><ol class="mt-s">${s.grow.map(x=>`<li><span>${esc(x)}</span></li>`).join('')}</ol></div></div></section>
   <section class="lsec"><p class="eyebrow">Request a mentoring session</p><p class="small">Mentor booking will connect to the studio\u2019s scheduling system. For now, speak with your lead trainer.</p></section>`); });

route('#/room/handbook', (p, path) => { const g=FH.gate('handbook', path); if(g!==null) return g; FH._title='Instructor Handbook';
  return R('#/room/handbook', FH.ptitle('Flowhouse employees only','Instructor Handbook<span class="dot">.</span>')+`<div class="note note--proto">Visible to Flowhouse instructors and admins only. Access control is a preview until secure sign-in is connected, so do not add confidential pay or personal information yet.</div>${FH.handbook.map((h,i)=>`<div class="chap"><span class="chap__n">${String(i+1).padStart(2,'0')}</span><div><div class="chap__t">${esc(h.h)}</div><p class="chap__d">${esc(h.p)}</p></div></div>`).join('')}`); });

route('#/room/community', (p, path) => { const g=gateRoom(path); if(g!==null) return g; FH._title='Community';
  const posts=[...FH.store.get('posts',[]), ...FH.communitySeed];
  return R('#/room/community', FH.ptitle('The Teacher\u2019s Room · moderated','Community<span class="dot">.</span>')+
   `<div class="note note--proto">Preview. Posts are kept for this visit only and are not shared with anyone yet. In the live version, every post is reviewed by a moderator before it appears.</div>
   <div class="grid g12 mt-l"><div style="grid-column:span 8">${posts.map(x=>`<article class="lsec"><p class="eyebrow">${esc(x.who)} · ${esc(FH.roles[x.role]?FH.roles[x.role].label:x.role)}${x.pending?' · '+tag('draft','Awaiting moderation'):''}</p><h3 class="h3 mt-s">${esc(x.t)}</h3><p class="body mt-s">${esc(x.b)}</p></article>`).join('')}</div>
   <aside style="grid-column:span 4"><p class="eyebrow">New post</p><div class="stack-s mt-s"><input class="input" id="cpT" placeholder="Title"><textarea class="textarea" id="cpB" placeholder="Share a question or idea"></textarea><button class="btn btn--sm" data-act="postNew">Submit for moderation</button></div></aside></div>`); });
FH.acts.postNew=()=>{ const t=FH.$('#cpT').value.trim(), b=FH.$('#cpB').value.trim(); if(!t) return; const P=FH.store.get('posts',[]); P.unshift({id:uid(), who:FH.state.name||'You', role:FH.state.role, t, b, pending:true}); FH.store.set('posts',P); FH.rerender(); FH.toast('Submitted for moderation (preview)'); };
})(window.FH);
