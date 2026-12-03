(function(){
const FH=window.FH, v=FH.v, esc=FH.esc;
const TARGET=50;
const FMTS=[['flowformer','FlowFormer'],['flowbarre','FlowBarre'],['yin','Reformer Yin'],['flowbarre-x','FlowBarre X'],['fusion','Fusion']];
const planMin = p => p.blocks.reduce((a,b)=>a+b.items.reduce((x,i)=>x+Number(i.min||0),0),0);
const uid = ()=> 'p-'+Date.now().toString(36)+Math.random().toString(36).slice(2,5);
FH.newPlan = (fmt, blank)=>{ const p=FH.planFrom(fmt, uid()); p.sample=false; p.updated='Just now';
  if(blank){ p.name='Untitled '+p.format+' class'; p.blocks.forEach(b=>b.items=[]); } else p.name=p.name.replace(/ —.*/,'')+' — my version';
  FH.s.plans.unshift(p); FH.save(); return p; };

/* ---------- Programming Room ---------- */
v.programming = (r)=>{
  const [_, a, b] = r.parts;
  if(a==='new'){ const p=FH.newPlan(b||'flowformer', r.query.get('blank')==='1'); location.replace('#/programming/plan/'+p.id); return ''; }
  if(a==='plan') return editor(b);
  FH._title='Programming Room';
  const plans=FH.s.plans;
  return `<section class="page-hero"><div class="wrap page-hero--split"><div><p class="eyebrow">Programming Room</p><h1>Build the class<br><span class="serif ox">before you teach it.</span></h1><p class="lead">Plan, time and refine every class in the Flowhouse framework. Drag to reorder, pull exercises from the Movement Library, then print or export for the studio.</p><div class="row" style="margin-top:1.6rem"><button class="btn btn--ink" data-act="newplan">New class plan</button><a href="#templates" class="btn btn--ghost">Start from a template</a></div></div><div class="ph-img"><img src="img/site/studio-real-wide.jpg" alt="The Flowhouse studio"></div></div></section>
  <section class="sec sec--tight"><div class="wrap">
    <div class="sec-head"><h2>Your class plans.</h2><span class="small muted">${plans.length} plans</span></div>
    ${plans.length?`<div class="g3">${plans.map(p=>{ const m=planMin(p); const n=p.blocks.reduce((a,b)=>a+b.items.length,0); return `<article class="plan-card"><p class="eyebrow">${esc(p.format)}${p.sample?' · Sample':''}</p><h3 style="font-size:1.25rem;margin:.4rem 0 .6rem"><a href="#/programming/plan/${p.id}">${esc(p.name)}</a></h3><p class="small muted">${n} exercises · ${m} min · updated ${esc(p.updated)}</p><div style="margin:.8rem 0">${FH.progBar(Math.min(100,Math.round(m/TARGET*100)), m>TARGET)}</div><div class="row" style="gap:.4rem"><a href="#/programming/plan/${p.id}" class="btn btn--ink btn--sm">Edit</a><button class="btn btn--ghost btn--sm" data-act="dupplan" data-id="${p.id}">Duplicate</button><button class="btn btn--ghost btn--sm" data-act="delplan" data-id="${p.id}">Delete</button></div></article>`; }).join('')}</div>`:'<div class="seq-empty" style="padding:2.4rem">No plans yet. Start one from a template below.</div>'}
  </div></section>
  <section class="sec sec--soft" id="templates"><div class="wrap">
    <div class="sec-head"><h2>Templates.</h2><p class="muted" style="max-width:46ch">Each template follows its format’s structure. Open one to make your own copy.</p></div>
    <div class="g3">${FMTS.map(([k,l])=>{ const s=FH.sampleSequences[k]; const m=s.items.reduce((a,i)=>a+i[2],0); return `<article class="plan-card"><p class="eyebrow">${l} template</p><h3 style="font-size:1.25rem;margin:.4rem 0 .6rem">${esc(s.name)}</h3><p class="small muted" style="margin-bottom:.6rem">${s.blocks.join(' · ')}</p><p class="small muted">${s.items.length} exercises · ${m} min</p><div class="row" style="gap:.4rem;margin-top:.9rem"><a class="btn btn--ink btn--sm" href="#/programming/new/${k}">Use template</a><a class="btn btn--ghost btn--sm" href="#/programming/new/${k}?blank=1">Blank ${l} plan</a></div></article>`; }).join('')}</div>
    ${FH.draftNote('Template sequences, spring settings and timings are draft programming awaiting Sam’s review.')}
  </div></section>
  <section class="sec"><div class="wrap"><div class="sec-head"><h2>Monthly inspiration.</h2><span class="small muted">From Sam</span></div>
    <div class="g3">${FH.inspiration.map(x=>`<article class="stack" style="border-top:1px solid var(--ink);padding-top:1.1rem"><p class="eyebrow">${x.month}</p><h3 class="serif" style="font-size:1.8rem;font-weight:400">${esc(x.title)}</h3><p class="muted">${esc(x.note)}</p></article>`).join('')}</div>
  </div></section>`;
};
FH.acts.newplan = ()=>{ FH.modal(`<div class="between"><p class="eyebrow">New class plan</p><button data-act="closemodal" aria-label="Close" style="font-size:1.5rem">×</button></div><h3 style="margin:.4rem 0 1.2rem">Choose a format</h3><div class="list">${FMTS.map(([k,l])=>`<a class="li" style="grid-template-columns:1fr auto" href="#/programming/new/${k}?blank=1" data-close><span class="li__t">${l}</span><span class="li__m">${FH.sampleSequences[k].blocks.length} blocks →</span></a>`).join('')}</div>`); };
document.addEventListener('click',e=>{ if(e.target.closest('[data-close]')) FH.closeModal(); });
FH.acts.dupplan = el=>{ const p=FH.s.plans.find(x=>x.id===el.dataset.id); const c=JSON.parse(JSON.stringify(p)); c.id=uid(); c.name=p.name+' (copy)'; c.sample=false; c.updated='Just now'; FH.s.plans.unshift(c); FH.save(); FH.toast('Plan duplicated'); if(location.hash.includes('/plan/')) FH.go('#/programming/plan/'+c.id); else FH.rerender(); };
FH.acts.delplan = el=>{ if(!confirm('Delete this class plan?')) return; FH.s.plans=FH.s.plans.filter(x=>x.id!==el.dataset.id); FH.save(); FH.toast('Plan deleted'); FH.go('#/programming'); };

/* ---------- editor ---------- */
const ed={q:'', tab:'search'};
function editor(id){
  const p=FH.s.plans.find(x=>x.id===id); if(!p) return v.notfound(); FH._title=p.name;
  const m=planMin(p); const over=m>TARGET;
  return `<section class="sec sec--tight"><div class="wrap">
  <div class="between no-print" style="flex-wrap:wrap;gap:1rem"><a href="#/programming" class="small muted">← Programming Room</a><div class="row" style="gap:.4rem"><button class="btn btn--ghost btn--sm" data-act="dupplan" data-id="${p.id}">Duplicate</button><button class="btn btn--ghost btn--sm" data-act="printplan">Print</button><button class="btn btn--ghost btn--sm" data-act="export" data-id="${p.id}" data-f="html">Export</button><button class="btn btn--ghost btn--sm" data-act="export" data-id="${p.id}" data-f="txt">Export .txt</button><button class="btn btn--ghost btn--sm" data-act="delplan" data-id="${p.id}">Delete</button></div></div>
  <div style="margin:1.6rem 0 .4rem"><p class="eyebrow">${esc(p.format)} class plan${p.sample?' · Sample':''}</p><input class="in" id="planName" value="${esc(p.name)}" aria-label="Plan name" style="border:0;border-bottom:1px solid var(--line-strong);border-radius:0;background:transparent;font-family:var(--ff-display);font-weight:600;font-size:clamp(1.6rem,1.2rem + 1.6vw,2.6rem);letter-spacing:-.03em;padding:.3rem 0"></div>
  <div class="pr" style="margin-top:1.4rem">
    <div id="seq">
      <div class="seq-head"><span></span><span></span><span>Exercise</span><span>Min</span><span class="hide-md">Spring</span><span class="f-reps">Reps</span><span class="hide-md">Notes</span><span></span></div>
      ${p.blocks.map((b,bi)=>`<div class="block" data-b="${bi}"><div class="block__h"><input value="${esc(b.name)}" data-bname="${bi}" aria-label="Block name"><span class="small muted">${b.items.reduce((a,i)=>a+Number(i.min||0),0)} min</span></div>
        <div class="stack" style="gap:.45rem" data-drop="${bi}">${b.items.length?b.items.map((it,ii)=>row(it,bi,ii)).join(''):`<div class="seq-empty" data-empty="${bi}">Drag an exercise here, or add one from the panel</div>`}</div></div>`).join('')}
      <button class="btn btn--ghost btn--sm no-print" style="margin-top:1.4rem" data-act="addblock">+ Add block</button>
      <div class="field" style="margin-top:2rem"><label for="planNotes">Class notes</label><textarea class="in" id="planNotes" placeholder="Theme, music, intention, reminders">${esc(p.notes||'')}</textarea></div>
      <div class="total"><div><span class="lbl">Total duration</span><p class="stat" style="font-size:2rem">${m} <span class="small muted" style="letter-spacing:0">of ${TARGET} min</span></p></div><div style="flex:1;max-width:320px">${FH.progBar(Math.min(100,Math.round(m/TARGET*100)),over)}<p class="small ${over?'ox':'muted'}" style="margin-top:.4rem">${m===TARGET?'Right on time.':over?`${m-TARGET} min over a 50-minute class`:`${TARGET-m} min left to plan`}</p></div><button class="btn btn--ink" data-act="saveplan" data-id="${p.id}">Save plan</button></div>
    </div>
    <aside class="pr__side no-print"><div class="tabs" role="tablist"><button class="tab" role="tab" aria-selected="${ed.tab==='search'}" data-act="edtab" data-t="search">Library</button><button class="tab" role="tab" aria-selected="${ed.tab==='saved'}" data-act="edtab" data-t="saved">Saved (${FH.s.saved.length})</button></div>
      <label class="search" style="margin:1rem 0 .4rem">${FH.icon.search}<span class="sr">Search library</span><input class="in" id="edq" type="search" placeholder="Search exercises" value="${esc(ed.q)}"></label>
      <div class="field" style="margin:.6rem 0"><label for="edBlock">Add to block</label><select class="in in--sm" id="edBlock">${p.blocks.map((b,i)=>`<option value="${i}">${esc(b.name)}</option>`).join('')}</select></div>
      <div id="picks">${picks(p)}</div></aside>
  </div>
  </div></section>`;
}
function row(it,bi,ii){ const e=FH.exById[it.ex]||{name:it.ex,photo:'',category:''};
  return `<div class="seq-item" draggable="true" data-b="${bi}" data-i="${ii}"><span class="grip" aria-hidden="true">${FH.icon.grip}</span><img src="${e.photo}" alt=""><div><b><a href="#/library/${e.id}">${esc(e.name)}</a></b><br><span class="tiny muted">${esc(e.category)}</span></div>
  <input class="in f-dur" type="number" min="0" step="0.5" value="${esc(it.min)}" data-f="min" aria-label="Minutes"><input class="in hide-md" value="${esc(it.spring)}" data-f="spring" placeholder="Spring" aria-label="Spring"><input class="in f-reps" value="${esc(it.reps)}" data-f="reps" placeholder="Reps" aria-label="Reps"><input class="in hide-md" value="${esc(it.note)}" data-f="note" placeholder="Note" aria-label="Note">
  <div class="seq-tools"><button data-act="mv" data-d="-1" aria-label="Move up">↑</button><button data-act="mv" data-d="1" aria-label="Move down">↓</button><button data-act="rm" aria-label="Remove">×</button></div></div>`; }
function picks(p){ const q=ed.q.toLowerCase();
  let list = ed.tab==='saved' ? FH.s.saved.map(id=>FH.exById[id]).filter(Boolean) : FH.allExercises;
  if(ed.tab==='search' && !q){ const fmt=p.format; list = list.slice().sort((a,b)=>(b.format===fmt)-(a.format===fmt)); }
  if(q) list=list.filter(e=>(e.name+' '+e.category+' '+e.muscle+' '+e.format).toLowerCase().includes(q));
  return list.length? list.slice(0,40).map(e=>`<div class="pick" draggable="true" data-ex="${e.id}"><img src="${e.photo}" alt=""><div><b>${esc(e.name)}</b><small>${esc(e.format)} · ${esc(e.category)}</small></div><button class="addbtn" data-act="addpick" data-ex="${e.id}" aria-label="Add ${esc(e.name)}">+</button></div>`).join('') : '<p class="small muted" style="padding:1rem 0">No matches.</p>'; }
const curPlan = ()=>{ const id=FH.route().parts[2]; return FH.s.plans.find(x=>x.id===id); };
const touch = p=>{ p.updated='Just now'; FH.save(); };
FH.acts.edtab = el=>{ ed.tab=el.dataset.t; FH.rerender(); };
FH.acts.addpick = el=>{ const p=curPlan(); const bi=+document.getElementById('edBlock').value; const e=FH.exById[el.dataset.ex];
  p.blocks[bi].items.push({ex:e.id,min:3,spring:e.spring==='None'?'':e.spring,reps:'',note:''}); touch(p); FH.toast(`Added to ${p.blocks[bi].name}`); keep(()=>FH.rerender(), bi); };
function keep(fn, bi){ const q=ed.q; fn(); const s=document.getElementById('edBlock'); if(s && bi!=null) s.value=bi; }
FH.acts.mv = el=>{ const p=curPlan(); const r=el.closest('.seq-item'); const bi=+r.dataset.b, ii=+r.dataset.i, d=+el.dataset.d; const items=p.blocks[bi].items; const j=ii+d;
  if(j<0){ if(bi>0){ p.blocks[bi-1].items.push(items.splice(ii,1)[0]); } }
  else if(j>=items.length){ if(bi<p.blocks.length-1){ p.blocks[bi+1].items.unshift(items.splice(ii,1)[0]); } }
  else { [items[ii],items[j]]=[items[j],items[ii]]; }
  touch(p); FH.rerender(); };
FH.acts.rm = el=>{ const p=curPlan(); const r=el.closest('.seq-item'); p.blocks[+r.dataset.b].items.splice(+r.dataset.i,1); touch(p); FH.toast('Removed'); FH.rerender(); };
FH.acts.addblock = ()=>{ const p=curPlan(); p.blocks.push({name:'New block',items:[]}); touch(p); FH.rerender(); };
FH.acts.saveplan = ()=>{ const p=curPlan(); touch(p); FH.toast('Plan saved'); };
FH.acts.printplan = ()=>{ try{ window.print(); }catch(e){ FH.toast('Printing is not available in this preview — use Export instead'); } };
FH.acts.export = el=>{ const p=FH.s.plans.find(x=>x.id===el.dataset.id); const f=el.dataset.f; const m=planMin(p);
  let out, type;
  if(f==='txt'){ out=`${p.name}\n${p.format} · ${m} min\n\n`+p.blocks.map(b=>`${b.name.toUpperCase()} (${b.items.reduce((a,i)=>a+Number(i.min||0),0)} min)\n`+b.items.map(i=>`  - ${(FH.exById[i.ex]||{}).name||i.ex} · ${i.min} min${i.spring?' · '+i.spring:''}${i.reps?' · '+i.reps:''}${i.note?' — '+i.note:''}`).join('\n')).join('\n\n')+(p.notes?`\n\nNotes: ${p.notes}`:'')+`\n\nflowhouse education.`; type='text/plain'; }
  else { out=`<!doctype html><meta charset="utf-8"><title>${esc(p.name)}</title><style>body{font-family:Inter,Arial,sans-serif;color:#353231;max-width:760px;margin:40px auto;padding:0 24px}h1{font-weight:600;letter-spacing:-.02em}h2{font-size:14px;letter-spacing:.14em;text-transform:uppercase;border-top:1px solid #353231;padding-top:10px;margin-top:28px}table{width:100%;border-collapse:collapse;font-size:14px}td,th{text-align:left;padding:8px 6px;border-bottom:1px solid #e6ddd6}th{font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:#7a716b}.f{margin-top:40px;font-size:12px;color:#7a716b}</style><p style="letter-spacing:.14em;text-transform:uppercase;font-size:12px;color:#af2413">${esc(p.format)} class plan</p><h1>${esc(p.name)}</h1><p>${m} minutes</p>`+p.blocks.map(b=>`<h2>${esc(b.name)} · ${b.items.reduce((a,i)=>a+Number(i.min||0),0)} min</h2><table><tr><th>Exercise</th><th>Min</th><th>Spring</th><th>Reps</th><th>Notes</th></tr>${b.items.map(i=>`<tr><td>${esc((FH.exById[i.ex]||{}).name||i.ex)}</td><td>${esc(i.min)}</td><td>${esc(i.spring)}</td><td>${esc(i.reps)}</td><td>${esc(i.note)}</td></tr>`).join('')}</table>`).join('')+(p.notes?`<h2>Notes</h2><p>${esc(p.notes)}</p>`:'')+`<p class="f">flowhouse education. · Programming Room</p>`; type='text/html'; }
  const blob=new Blob([out],{type}); const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download=FH.slug(p.name)+'.'+f; document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(a.href),2000); FH.toast('Plan exported'); };

document.addEventListener('input', e=>{
  const t=e.target;
  if(t.id==='edq'){ ed.q=t.value; const p=curPlan(); document.getElementById('picks').innerHTML=picks(p); return; }
  if(t.id==='planName'){ const p=curPlan(); p.name=t.value; touch(p); return; }
  if(t.id==='planNotes'){ const p=curPlan(); p.notes=t.value; touch(p); return; }
  if(t.dataset.bname!=null){ const p=curPlan(); p.blocks[+t.dataset.bname].name=t.value; touch(p); return; }
  const r=t.closest && t.closest('.seq-item'); if(r && t.dataset.f){ const p=curPlan(); p.blocks[+r.dataset.b].items[+r.dataset.i][t.dataset.f]= t.dataset.f==='min'?Number(t.value):t.value; touch(p); }
});
document.addEventListener('change', e=>{ if(e.target.dataset && e.target.dataset.f==='min') FH.rerender(); });

/* drag and drop: reorder rows, and drag picks from the side panel */
let drag=null;
document.addEventListener('dragstart', e=>{ const r=e.target.closest && e.target.closest('.seq-item, .pick'); if(!r) return;
  drag = r.classList.contains('pick') ? {ex:r.dataset.ex} : {b:+r.dataset.b, i:+r.dataset.i};
  r.classList.add('dragging'); try{ e.dataTransfer.effectAllowed='move'; e.dataTransfer.setData('text/plain','x'); }catch(_){} });
document.addEventListener('dragend', e=>{ document.querySelectorAll('.dragging,.over').forEach(x=>x.classList.remove('dragging','over')); drag=null; });
document.addEventListener('dragover', e=>{ if(!drag) return; const z=e.target.closest && e.target.closest('.seq-item,[data-drop]'); if(!z) return; e.preventDefault();
  document.querySelectorAll('.over').forEach(x=>x.classList.remove('over')); (z.classList.contains('seq-item')?z:z).classList.add('over'); });
document.addEventListener('drop', e=>{ if(!drag) return; const z=e.target.closest && e.target.closest('.seq-item,[data-drop]'); if(!z) return; e.preventDefault();
  const p=curPlan(); let tb, ti;
  if(z.classList.contains('seq-item')){ tb=+z.dataset.b; ti=+z.dataset.i; const rect=z.getBoundingClientRect(); if(e.clientY>rect.top+rect.height/2) ti++; }
  else { tb=+z.dataset.drop; ti=p.blocks[tb].items.length; }
  let item;
  if(drag.ex){ const ex=FH.exById[drag.ex]; item={ex:ex.id,min:3,spring:ex.spring==='None'?'':ex.spring,reps:'',note:''}; }
  else { item=p.blocks[drag.b].items.splice(drag.i,1)[0]; if(drag.b===tb && drag.i<ti) ti--; }
  p.blocks[tb].items.splice(ti,0,item); touch(p); drag=null; FH.rerender(); FH.toast('Sequence updated'); });

/* ---------- Continuing Education ---------- */
const GOAL=12;
const ceState={m:null};
v.ce = (r)=>{
  FH._title='Continuing Education';
  if(r.parts[1]) (FH.after=FH.after||[]).push(()=>{const c=document.getElementById('col'); if(c) c.scrollIntoView();});
  const hrs=FH.ceHours(); const pct=Math.min(100,Math.round(hrs/GOAL*100));
  const kinds=['Monthly workshops','Recorded team trainings','Anatomy deep dives','New exercise variations','Programming inspiration','Teaching techniques','Musicality and class flow','Safety and modifications','Professional development','Mentorship sessions','Educational articles','Recommended reading'];
  const imgs=['tezza-0710','tezza-1149','tezza-4228','ex-obliques','ex-core-opener','tezza-6525','tezza-7619','ex-lunge','team-hero-2026','tezza-9481','studio-real-pendants','texture'];
  return `<section class="page-hero"><div class="wrap page-hero--split"><div><p class="eyebrow">Continuing Education</p><h1>Keep learning,<br><span class="serif ox">month after month.</span></h1><p class="lead">New workshops, recorded team trainings, variations and reading every month — so the teaching keeps getting better long after certification.</p></div>
    <div class="panel" style="align-self:end"><div class="between"><p class="lbl">Your CE hours · 2026–27</p><span class="pct">${hrs} / ${GOAL}</span></div><p class="stat" style="margin:.6rem 0">${hrs} <span class="small muted" style="letter-spacing:0">hours</span></p>${FH.progBar(pct,true)}<p class="small muted" style="margin-top:.6rem">${Math.max(0,GOAL-hrs)} hours to your annual goal</p><button class="btn btn--ghost btn--sm" style="margin-top:1rem" data-act="celog">Log CE hours</button>${FH.sampleNote('Sample data. The 12-hour goal is a placeholder awaiting Sam’s decision.')}</div></div></section>
  <section class="sec sec--tight"><div class="wrap"><div class="sec-head"><h2>New this month.</h2><span class="small muted">Monthly releases</span></div>
    <div class="g3">${FH.ceReleases.map((m,mi)=>`<article class="stack" style="border-top:1px solid var(--ink);padding-top:1.1rem"><p class="eyebrow">${m.month}</p><h3 class="serif" style="font-size:1.9rem;font-weight:400">${esc(m.theme)}</h3><div class="list">${m.items.map(([k,t,h,when],ii)=>{ const done=FH.s.ce.some(c=>c.title===t); return `<div class="li" style="grid-template-columns:1fr auto;padding:.8rem 0"><span><span class="tiny lbl">${k}${h?' · '+h+' CE h':''}</span><span class="li__t" style="display:block;font-size:.98rem">${esc(t)}</span>${when?`<span class="li__d" style="display:block">${when}</span>`:''}</span>${done?'<span class="badge badge--done">Done</span>':`<button class="btn btn--ghost btn--sm" data-act="cedone" data-t="${esc(t)}" data-k="${esc(k)}" data-h="${h}">${k==='Workshop'?'Reserve':'Complete'}</button>`}</div>`; }).join('')}</div></article>`).join('')}</div>
  </div></section>
  <section class="sec sec--soft"><div class="wrap"><div class="sec-head"><h2>The library.</h2><span class="small muted">${kinds.length} collections</span></div>
    <div class="g4">${kinds.map((k,i)=>`<a href="#/ce/${FH.slug(k)}" class="tile"><img src="img/site/${imgs[i]}.jpg" alt="" loading="lazy" style="aspect-ratio:4/3"><h4>${k}</h4><p>${[3,5,4,6,4,5,3,4,2,'Ongoing',6,8][i]} ${i===9?'':'items'}</p></a>`).join('')}</div>
  </div></section>
  ${r.parts[1]?collection(r.parts[1],kinds):''}
  <section class="sec" id="calendar"><div class="wrap"><div class="sec-head"><h2>Workshop calendar.</h2>${calNav()}</div>${calendar()}
    <div class="list" style="margin-top:2rem">${FH.workshops.map(w=>`<div class="li li--stack" style="grid-template-columns:7rem 1fr auto"><span class="li__n">${new Date(w.date+'T12:00').toLocaleDateString('en-US',{month:'short',day:'numeric'})}</span><span><span class="li__t">${esc(w.title)}</span><span class="li__d" style="display:block">${esc(w.kind)} · ${esc(w.where)} · ${w.hours} CE hours</span></span><button class="btn btn--ghost btn--sm" data-act="reserve" data-t="${esc(w.title)}">Reserve</button></div>`).join('')}</div>
  </div></section>
  <section class="sec sec--soft"><div class="wrap"><div class="sec-head"><h2>Completed.</h2><span class="small muted">${FH.s.ce.length} entries · ${hrs} hours</span></div>
    <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Date</th><th>Title</th><th>Type</th><th class="num">Hours</th></tr></thead><tbody>${FH.s.ce.slice().sort((a,b)=>b.date.localeCompare(a.date)).map(c=>`<tr><td class="muted">${esc(c.date)}</td><td><b>${esc(c.title)}</b></td><td class="muted">${esc(c.kind)}</td><td class="num">${c.hours}</td></tr>`).join('')}</tbody></table></div>
  </div></section>`;
};
function collection(slug,kinds){ const k=kinds.find(x=>FH.slug(x)===slug); if(!k) return '';
  const items={ 'monthly-workshops':[['The art of the cue','2 h · Jan'],['Anatomy of the shoulder complex','1.5 h · Feb'],['Musicality and the 32-count','2 h · Mar']],
   'recorded-team-trainings':[['Spring safety refresher','1.5 h'],['Holding space in a full room','2 h'],['Teaching first-timers','1 h'],['Covering a class well','45 min'],['Studio standards','30 min']],
   'recommended-reading':[['Anatomy of Movement — Blandine Calais-Germain','Anatomy'],['The Breathing Book — Donna Farhi','Breath'],['Return to Life Through Contrology — Joseph Pilates','History'],['Anatomy Trains — Thomas Myers','Fascia'],['The Body Keeps the Score — Bessel van der Kolk','Nervous system'],['Range of Motion — Kathryn Weber','Teaching']] }[slug] || [['Introduction to '+k.toLowerCase(),'Coming in January'],[k+' — part two','Coming in February'],[k+' — part three','Coming in March']];
  return `<section class="sec sec--tight" id="col"><div class="wrap"><div class="sec-head"><h2>${k}.</h2><a href="#/ce" class="link small">Close</a></div><div class="g3">${items.map(([t,m],i)=>`<article class="stack">${slug==='recommended-reading'?`<div class="illus" style="aspect-ratio:3/4"><span>Book cover</span></div>`:FH.video(t, 12+i*4)}<h4>${esc(t)}</h4><p class="small muted">${esc(m)}</p></article>`).join('')}</div>${slug==='recommended-reading'?FH.sampleNote('Suggested titles — reading list to be confirmed by Sam.'):''}</div></section>`;
}
FH.after = FH.after||[];
function calNav(){ const d=calDate(); return `<div class="row" style="gap:.4rem"><button class="btn btn--ghost btn--sm" data-act="calm" data-d="-1" aria-label="Previous month">←</button><span style="min-width:9rem;text-align:center;font-family:var(--ff-display);font-weight:500">${d.toLocaleDateString('en-US',{month:'long',year:'numeric'})}</span><button class="btn btn--ghost btn--sm" data-act="calm" data-d="1" aria-label="Next month">→</button></div>`; }
function calDate(){ if(!ceState.m) ceState.m=new Date(2027,0,1); return ceState.m; }
function calendar(){ const d=calDate(); const y=d.getFullYear(), m=d.getMonth(); const first=new Date(y,m,1).getDay(); const days=new Date(y,m+1,0).getDate();
  const cells=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(x=>`<div class="dow">${x}</div>`);
  for(let i=0;i<first;i++) cells.push('<div class="out"></div>');
  for(let i=1;i<=days;i++){ const iso=`${y}-${String(m+1).padStart(2,'0')}-${String(i).padStart(2,'0')}`; const ev=FH.workshops.filter(w=>w.date===iso);
    cells.push(`<div><span>${i}</span>${ev.map(w=>`<span class="ev" title="${esc(w.title)}">${esc(w.title)}</span>`).join('')}</div>`); }
  while(cells.length%7) cells.push('<div class="out"></div>');
  return `<div class="cal">${cells.join('')}</div>`; }
FH.acts.calm = el=>{ const d=calDate(); ceState.m=new Date(d.getFullYear(), d.getMonth()+ +el.dataset.d, 1); FH.rerender(); };
FH.acts.cedone = el=>{ FH.s.ce.push({date:new Date().toISOString().slice(0,10),title:el.dataset.t,hours:+el.dataset.h||0,kind:el.dataset.k}); FH.save(); FH.toast(`${el.dataset.h||0} CE hours added`); FH.rerender(); };
FH.acts.reserve = el=>FH.toast(`Reserved: ${el.dataset.t}`);
FH.acts.celog = ()=>{ FH.modal(`<div class="between"><p class="eyebrow">Log CE hours</p><button data-act="closemodal" aria-label="Close" style="font-size:1.5rem">×</button></div><form id="ceForm" class="stack" style="margin-top:1rem"><div class="field"><label for="ceT">Title</label><input class="in" id="ceT" required placeholder="e.g. Outside workshop: prenatal Pilates"></div><div class="g2" style="gap:1rem"><div class="field"><label for="ceH">Hours</label><input class="in" id="ceH" type="number" step="0.25" min="0.25" value="1" required></div><div class="field"><label for="ceD">Date</label><input class="in" id="ceD" type="date" value="${new Date().toISOString().slice(0,10)}"></div></div><div class="field"><label for="ceK">Type</label><select class="in" id="ceK"><option>Outside workshop</option><option>Monthly workshop</option><option>Recorded team training</option><option>Mentorship session</option><option>Reading</option></select></div><button class="btn btn--ink">Add to my log</button></form>`); };
document.addEventListener('submit', e=>{ if(e.target.id==='ceForm'){ e.preventDefault(); FH.s.ce.push({title:ceT.value,hours:+ceH.value,date:ceD.value,kind:ceK.value}); FH.save(); FH.closeModal(); FH.toast('CE hours logged'); FH.rerender(); } });
})();
