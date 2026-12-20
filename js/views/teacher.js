/* flowhouse education — The Teacher Room.
   My Education (dashboard), Build Your Flow, The Sequence Library, The Notebook, The Study Room, Instructor Passport.
   Everything works in the browser and is kept for this visit (no backend). Export and import a backup file to keep work. */
(function(FH){
const {esc, route, tag} = FH;
const pad=(n)=>String(n).padStart(2,'0');
const uid=()=>Math.random().toString(36).slice(2,9);
const T=(path, inner, cls)=>FH.hub(path,'teacher',inner,{cls});
const need=(path)=>FH.requireSignIn(path);
const fmtMin=(m)=>{ m=Math.round(m*10)/10; return (m%1?m.toFixed(1):m)+' min'; };
const firstName=()=>{ const n=FH.state.name||''; return FH.roles[FH.state.role]&&n===FH.roles[FH.state.role].label?'':n.split(' ')[0]; };
const greet=()=>{ const h=new Date().getHours(); return h<12?'Good morning':h<18?'Good afternoon':'Good evening'; };
const COURSES_ALL=['flowformer','flowbarre','reformer-yin'];
const courses=()=>COURSES_ALL.filter(id=>!FH.isPaused(id) && !(((FH.site.programs||{})[id]||{}).soon && !FH.can('admin')));
const hoursBy=(k)=>FH.store.get('logs',[]).filter(x=>x.kind===k).reduce((a,x)=>a+(Number(x.hours)||0),0);
const KINDS=['Observation','Practice teaching','Assisting'];

/* ---------- backup ---------- */
FH.acts.exportAll=()=>{ const o={}; FH.store.keys().forEach(k=>o[k]=FH.store.get(k)); FH.download('flowhouse-education-backup.json', JSON.stringify({app:'flowhouse-education', v:1, at:new Date().toISOString(), data:o},null,1),'application/json'); FH.toast('Backup downloaded'); };
FH.acts.importAll=()=>{ const i=document.createElement('input'); i.type='file'; i.accept='application/json,.json'; i.onchange=()=>{ const f=i.files[0]; if(!f) return; f.text().then(t=>{ try{ const j=JSON.parse(t); Object.entries(j.data||{}).forEach(([k,v])=>FH.store.set(k,v)); if(j.data&&j.data.role) FH.setRole(j.data.role, j.data.name); FH.render(); FH.toast('Backup restored'); }catch(e){ FH.toast('That file could not be read'); } }); }; i.click(); };
const backupBar=()=>`<div class="bk no-print"><span class="xs muted">${FH.saveNote}.</span><button class="tlink xs" data-act="exportAll">${FH.ic.down} Export backup</button><button class="tlink xs" data-act="importAll">Import backup</button></div>`;

/* ================= MY EDUCATION ================= */
route('#/teacher-room', (p, path) => { const g=need(path); if(g!==null) return g; FH._title='My Education';
  const nm=firstName(); const last=FH.lessonById[FH.store.get('last','')];
  const recentL=FH.store.get('recent',[]).map(k=>FH.lessonById[k]).filter(Boolean).slice(0,4);
  const recentM=FH.store.get('recentMoves',[]).map(k=>FH.moveById[k]).filter(Boolean).slice(0,4);
  const fav=FH.store.get('savedEx',[]).map(k=>FH.moveById[k.replace('ex:','')]).filter(Boolean);
  const seqs=FH.store.get('seqs',[]); const favSeq=seqs.filter(s=>s.fav);
  const nb=FH.store.get('nb',[]).slice(0,3);
  const mv=FH.daily.movement(), cu=FH.daily.cue();
  const line=FH.academy.lines[new Date().getDate()%FH.academy.lines.length];
  const courseRow=(id)=>{ const C=FH.courses[id], pr=FH.prog.pct(id); const parts=C.allParts.filter(pt=>pt.lessons.length&&pt.lessons.every(l=>FH.prog.done(id+':'+l.id))).length;
    return `<a class="cprog" href="#/course/${id}"><div class="cprog__h"><span class="cprog__n">${esc(C.name)}</span><span class="cprog__p tnum">${pr.p}<small>%</small></span></div><div class="line"><i style="width:${pr.p}%"></i></div><p class="xs muted">${pr.d} of ${pr.n} lessons · ${parts} of ${C.allParts.length} modules complete</p></a>`; };
  const events=[...FH.collective.events.slice(0,2).map(e=>({w:e.when,t:e.t,k:e.kind})), ...(FH.workshops||[]).slice(0,2).map(w=>({w:'Date to be confirmed',t:w.t,k:'Workshop'}))];
  return T(path, `<div class="wrap dash">
   <header class="dash__hi"><p class="eyebrow">My Education · ${esc(new Date().toLocaleDateString(undefined,{weekday:'long',month:'long',day:'numeric'}))}</p><h1 class="dash__t">${greet()}${nm?', '+esc(nm):''}<span class="dot">.</span></h1><p class="mast__l">${esc(line)}</p></header>
   ${last?`<a class="cont" href="#/lesson/${last.course}/${last.id}"><figure class="bwh"><img src="img/bw/tezza-4146.jpg" alt="" loading="lazy"></figure><div><p class="eyebrow">Continue where you left off</p><p class="cont__t">${esc(last.title)}</p><p class="small muted">${esc(FH.courses[last.course].name)} · Part ${last.part.n} · ${esc(last.part.title)}</p><span class="tlink mt-s" style="display:inline-block">Resume ${FH.ic.arrow}</span></div></a>`
     :`<a class="cont" href="#/training"><figure class="bwh"><img src="img/bw/tezza-4146.jpg" alt="" loading="lazy"></figure><div><p class="eyebrow">Begin</p><p class="cont__t">Open your first lesson.</p><p class="small muted">Your progress, bookmarks and recently viewed lessons will gather here.</p><span class="tlink mt-s" style="display:inline-block">Choose a training ${FH.ic.arrow}</span></div></a>`}
   <div class="dgrid">
    <section class="dcard dcard--wide"><div class="dcard__h"><p class="eyebrow">Training progress</p><a class="xs tlink" href="#/portal/progress">Details</a></div>${courses().map(courseRow).join('')}</section>
    <section class="dcard"><div class="dcard__h"><p class="eyebrow">Practice &amp; observation hours</p><a class="xs tlink" href="#/portal/logs">Full log</a></div>
     <div class="hrs">${KINDS.map(k=>`<div><b class="tnum">${hoursBy(k)}</b><span>${k}</span></div>`).join('')}</div><p class="xs muted mt-s">Required hours to be confirmed by Flowhouse. Trainer sign-off needs student records.</p>
     <form id="hrsForm" class="hrsf mt"><select name="kind" aria-label="Type">${KINDS.map(k=>`<option>${k}</option>`).join('')}</select><input name="hours" inputmode="decimal" value="1" aria-label="Hours"><input name="date" type="date" value="${new Date().toISOString().slice(0,10)}" aria-label="Date"><button class="btn btn--sm" type="submit">Log</button></form></section>
    <section class="dcard"><div class="dcard__h"><p class="eyebrow">Today</p></div>${mv?`<a class="dmv" href="#/movement/${mv.prog}/${mv.id}"><figure class="bwh"><img src="${esc(mv.photo)}" alt="" loading="lazy"></figure><div><p class="xs muted">Movement of the day</p><p class="h4">${esc(mv.name)}</p></div></a>`:''}${cu?`<p class="xs muted mt">Cue of the day</p><p class="dq">\u201c${esc(cu.t.replace(/\.$/,''))}.\u201d</p>`:''}<p class="xs muted mt">This week</p><p class="small">${esc(FH.daily.challenge())}</p></section>
    <section class="dcard"><div class="dcard__h"><p class="eyebrow">Upcoming</p><a class="xs tlink" href="#/collective/events">All events</a></div>${events.map(e=>`<div class="up"><span class="xs muted">${esc(e.w)}</span><p class="small"><b>${esc(e.t)}</b></p><span class="xs muted">${esc(e.k)}</span></div>`).join('')}</section>
    <section class="dcard"><div class="dcard__h"><p class="eyebrow">Certificates &amp; credentials</p><a class="xs tlink" href="#/passport">Passport</a></div><p class="dempty">No certificates yet.</p><p class="xs muted">Certificates are issued once Flowhouse confirms you have completed a training.</p></section>
    <section class="dcard dcard--wide"><div class="dcard__h"><p class="eyebrow">Saved movements · ${fav.length}</p><a class="xs tlink" href="#/index">Movement Index</a></div>${fav.length?`<div class="mini">${fav.slice(0,6).map(m=>`<a href="#/movement/${m.prog}/${m.id}"><figure class="bwh">${m.photo?`<img src="${esc(m.photo)}" alt="" loading="lazy">`:''}</figure><span>${esc(m.name)}</span></a>`).join('')}</div>`:`<p class="dempty">Save movements with the ${FH.ic.heart} on any card.</p>`}</section>
    <section class="dcard"><div class="dcard__h"><p class="eyebrow">Favorite sequences</p><a class="xs tlink" href="#/sequences">Library</a></div>${favSeq.length?favSeq.slice(0,4).map(s=>`<a class="up" href="#/build?id=${s.id}"><p class="small"><b>${esc(s.name)}</b></p><span class="xs muted">${esc(FH.classStructures[s.method].name)} · ${fmtMin(seqTotal(s))}</span></a>`).join(''):`<p class="dempty">${seqs.length?'Star a sequence to keep it here.':'No sequences yet.'}</p><a class="btn btn--sm btn--ghost mt-s" href="#/build">Build a class</a>`}</section>
    <section class="dcard"><div class="dcard__h"><p class="eyebrow">Teaching notes</p><a class="xs tlink" href="#/notebook">Notebook</a></div>${nb.length?nb.map(n=>`<a class="up" href="#/notebook?id=${n.id}"><p class="small"><b>${esc(n.title||'Untitled')}</b></p><span class="xs muted">${esc((NBCATS.find(c=>c[0]===n.cat)||['', 'Note'])[1])} · ${new Date(n.at).toLocaleDateString()}</span></a>`).join(''):''}
     <form id="qnote" class="mt-s"><textarea name="t" rows="2" placeholder="A quick note…" aria-label="Quick note"></textarea><button class="btn btn--sm mt-s" type="submit">Save note</button></form></section>
    <section class="dcard"><div class="dcard__h"><p class="eyebrow">Recently viewed</p></div>${recentL.length||recentM.length?`${recentL.map(l=>`<a class="up" href="#/lesson/${l.course}/${l.id}"><p class="small">${esc(l.title)}</p><span class="xs muted">Lesson · ${esc(FH.courses[l.course].name)}</span></a>`).join('')}${recentM.map(m=>`<a class="up" href="#/movement/${m.prog}/${m.id}"><p class="small">${esc(m.name)}</p><span class="xs muted">Movement · ${esc(FH.methodName(m.prog))}</span></a>`).join('')}`:'<p class="dempty">Lessons and movements you open appear here.</p>'}</section>
   </div>${backupBar()}</div>`);
});
document.addEventListener('submit',(e)=>{
  if(e.target.id==='hrsForm'){ e.preventDefault(); const f=Object.fromEntries(new FormData(e.target)); if(!(+f.hours>0)) return FH.toast('Enter the hours'); const L=FH.store.get('logs',[]); L.unshift({date:f.date, kind:f.kind, course:'', hours:f.hours, who:'', notes:''}); FH.store.set('logs',L); FH.rerender(); FH.toast(f.hours+' h logged'); }
  if(e.target.id==='qnote'){ e.preventDefault(); const t=new FormData(e.target).get('t').trim(); if(!t) return; const N=FH.store.get('nb',[]); N.unshift({id:'n'+Date.now(), cat:'training', title:t.split('\n')[0].slice(0,60), body:t, at:Date.now(), tags:[]}); FH.store.set('nb',N); FH.rerender(); FH.toast('Saved to The Notebook'); }
});

/* ================= BUILD YOUR FLOW ================= */
const seqTotal=(s)=>s.blocks.reduce((a,b)=>a+b.items.reduce((x,i)=>x+(+i.dur||0),0),0);
FH.seqTotal=seqTotal;
const defDur=(m)=>{ if(m.prog==='ry'){ const n=String(m.raw.hold||'').match(/(\d+)(?:\s*[–-]\s*(\d+))?\s*min/); return n?+(n[2]||n[1]):3; } return m.prog==='fb'?1:2; };
const itemFrom=(m)=>({u:uid(), ref:m.prog+':'+m.id, name:m.name, dur:defDur(m), spring:m.prog==='fb'?'':(m.prog==='ff'?(m.spring||''):(m.raw.springs||'')), equip:m.prog==='fb'?(m.props||[]).filter(x=>x!=='None').join(', ')||'Mat':m.prog==='ff'?(m.raw.equipment||'FlowFormer'):'FlowFormer'+((m.raw.props&&!/^none$/i.test(m.raw.props))?' · '+m.raw.props:''), reps:m.prog==='fb'?(m.raw.reps||''):m.prog==='ry'?(m.raw.hold||''):'', cue:(Array.isArray(m.raw.cues)&&m.raw.cues[0])||''});
const newSeq=(method)=>{ const S=FH.classStructures[method]; return {id:'q'+uid(), name:'Untitled '+S.name+' class', method, blocks:S.blocks.map(b=>({id:uid(), name:b.name, min:b.min, items:[]})), notes:'', created:Date.now(), updated:Date.now(), fav:false}; };
const getSeqs=()=>FH.store.get('seqs',[]);
const putSeq=(s)=>{ s.updated=Date.now(); const L=getSeqs(); const i=L.findIndex(x=>x.id===s.id); if(i>=0) L[i]=s; else L.unshift(s); FH.store.set('seqs',L); };
FH.newSeq=(m)=>newSeq(m); FH.putSeq=(x)=>putSeq(x);
FH.bf = FH.bf || {id:null, sel:null, q:'', cat:'', tab:'all'};
const curSeq=()=>{ const L=getSeqs(); let s=L.find(x=>x.id===FH.bf.id); if(!s){ s=L[0]; if(!s){ s=newSeq('fb'); putSeq(s); } FH.bf.id=s.id; } return s; };
const palette=(s)=>{ const B=FH.bf, progs=FH.classStructures[s.method].progs; const favs=new Set(FH.store.get('savedEx',[]));
  let L=FH.moves.filter(m=>progs.includes(m.prog)); if(B.tab==='fav') L=L.filter(m=>favs.has('ex:'+m.prog+':'+m.id)); if(B.cat) L=L.filter(m=>m.section===B.cat);
  if(B.q){ const q=B.q.toLowerCase(); L=L.filter(m=>(m.name+' '+m.section).toLowerCase().includes(q)); }
  return L.length?L.map(m=>`<li class="pal__i" data-ref="${m.prog}:${m.id}"><span class="pal__g">${FH.ic.grip}</span><figure class="bwh">${m.photo?`<img src="${esc(m.photo)}" alt="" loading="lazy">`:''}</figure><span class="pal__n"><b>${esc(m.name)}</b><small>${progs.length>1?esc(FH.methodName(m.prog))+' · ':''}${esc(m.section)}</small></span><button class="pal__add" data-act="bfAdd" data-ref="${m.prog}:${m.id}" aria-label="Add ${esc(m.name)} to the selected block">${FH.ic.plus}</button></li>`).join('')
   : `<li class="pal__empty">${B.tab==='fav'?'No favorites for this method yet. Save movements with the heart in the Movement Index.':'No movements match.'}</li>`; };
const blockState=(b)=>{ const t=b.items.reduce((a,i)=>a+(+i.dur||0),0); if(!b.min) return {t, cls:'', lbl:fmtMin(t)}; const d=t-b.min; return {t, cls:Math.abs(d)<0.01?'is-ok':d>0?'is-over':'is-under', lbl:`${fmtMin(t)} <span>of ${b.min}</span>`}; };
const builder=()=>{ const s=curSeq(), S=FH.classStructures[s.method], B=FH.bf, tot=seqTotal(s);
  const cats=[...new Set(FH.moves.filter(m=>S.progs.includes(m.prog)).map(m=>m.section))];
  const sel=B.sel && s.blocks.flatMap(b=>b.items.map(i=>({i,b}))).find(x=>x.i.u===B.sel);
  const segs=s.blocks.map(b=>({b, t:b.items.reduce((a,i)=>a+(+i.dur||0),0)})); const scale=Math.max(tot, S.total||0, 1);
  return `<div class="bf">
   <div class="bf__top"><div class="bf__name"><label class="sr" for="seqName">Sequence name</label><input id="seqName" class="bf__title" value="${esc(s.name)}" data-change="bfName" spellcheck="false"><p class="xs muted">${esc(S.src)}</p></div>
    <div class="bf__sum"><div><span class="eyebrow">Method</span><select data-change="bfMethod" aria-label="Method">${Object.entries(FH.classStructures).map(([k,v])=>`<option value="${k}" ${s.method===k?'selected':''}>${v.name}</option>`).join('')}</select></div>
     <div><span class="eyebrow">Total</span><b class="bf__tot tnum">${fmtMin(tot)}</b>${S.total?`<small class="xs muted">Recommended ${S.total} min</small>`:''}</div></div></div>
   <div class="tl" aria-label="Class timeline">${segs.map(x=>`<span class="tl__s ${x.t?'':'is-empty'}" style="flex:${Math.max(x.t,(x.b.min||0)*0.0001+0.0001)} 0 0;width:${x.t/scale*100}%" title="${esc(x.b.name)} · ${fmtMin(x.t)}"><em>${esc(x.b.name)}</em></span>`).join('')}${S.total&&tot<S.total?`<span class="tl__rest" style="flex:${S.total-tot} 0 0"><em>${fmtMin(S.total-tot)} left</em></span>`:''}</div>
   <div class="bf__cols">
    <aside class="pal"><div class="pal__h"><p class="eyebrow">Movements</p><div class="seg seg--s">${[['all','All'],['fav','Favorites']].map(([k,t])=>`<button class="${B.tab===k?'is-on':''}" data-act="bfTab" data-v="${k}">${t}</button>`).join('')}</div></div>
     <div class="mi__search mi__search--s">${FH.ic.search}<input type="search" placeholder="Search" value="${esc(B.q)}" data-input="bfq" aria-label="Search movements"></div>
     <select class="pal__cat" data-change="bfCat" aria-label="Category"><option value="">All categories</option>${cats.map(c=>`<option ${B.cat===c?'selected':''}>${esc(c)}</option>`).join('')}</select>
     <p class="xs muted pal__hint">Drag into a block, or press + to add to the selected block.</p>
     <ul class="pal__l" id="palList">${palette(s)}</ul></aside>
    <div class="canvas">${s.blocks.map((b,bi)=>{ const st=blockState(b); return `<section class="blk ${B.block===b.id?'is-target':''}" data-b="${b.id}"><header class="blk__h" data-act="bfBlock" data-b="${b.id}"><span class="blk__n tnum">${pad(bi+1)}</span><input class="blk__t" value="${esc(b.name)}" data-change="bfBlockName" data-b="${b.id}" aria-label="Block name"><span class="blk__time ${st.cls}">${st.lbl}</span><span class="blk__tools"><button data-act="bfBlockMove" data-b="${b.id}" data-d="-1" aria-label="Move block up">\u2191</button><button data-act="bfBlockMove" data-b="${b.id}" data-d="1" aria-label="Move block down">\u2193</button><button data-act="bfBlockDel" data-b="${b.id}" aria-label="Remove block">${FH.ic.close}</button></span></header>
      <ol class="blk__l" data-b="${b.id}">${b.items.map(i=>`<li class="fi ${B.sel===i.u?'is-sel':''}" data-u="${i.u}"><span class="fi__g">${FH.ic.grip}</span><button class="fi__n" data-act="bfSel" data-u="${i.u}"><b>${esc(i.name)}</b><small>${[i.spring&&('Springs '+i.spring), i.reps].filter(Boolean).map(esc).join(' · ')||'&nbsp;'}</small></button>
        <span class="fi__d"><button data-act="bfDur" data-u="${i.u}" data-d="-0.5" aria-label="Shorter">\u2212</button><span class="tnum">${fmtMin(i.dur)}</span><button data-act="bfDur" data-u="${i.u}" data-d="0.5" aria-label="Longer">+</button></span></li>`).join('')}</ol>
      ${b.items.length?'':`<p class="blk__e">Drop movements here${b.min?` · ${b.min} min suggested`:''}</p>`}</section>`; }).join('')}
     <button class="blk__add" data-act="bfBlockAdd">${FH.ic.plus} Add a block</button>
     <label class="ufield mt-l"><span>Class notes, theme or intention</span><textarea rows="3" data-change="bfNotes" placeholder="Theme, music, room notes">${esc(s.notes||'')}</textarea></label></div>
    <aside class="insp">${sel?`<p class="eyebrow">${esc(sel.b.name)}</p><p class="insp__t">${esc(sel.i.name)}</p>
      <label class="ufield"><span>Duration (minutes)</span><input type="number" min="0" step="0.5" value="${sel.i.dur}" data-change="bfField" data-f="dur" data-u="${sel.i.u}"></label>
      <label class="ufield"><span>Spring setting</span><input value="${esc(sel.i.spring)}" data-change="bfField" data-f="spring" data-u="${sel.i.u}" placeholder="e.g. 1 yellow"></label>
      <label class="ufield"><span>Equipment &amp; props</span><input value="${esc(sel.i.equip)}" data-change="bfField" data-f="equip" data-u="${sel.i.u}"></label>
      <label class="ufield"><span>Repetitions, counts or hold</span><input value="${esc(sel.i.reps)}" data-change="bfField" data-f="reps" data-u="${sel.i.u}" placeholder="e.g. 8 reps each side"></label>
      <label class="ufield"><span>Teaching cue</span><textarea rows="3" data-change="bfField" data-f="cue" data-u="${sel.i.u}">${esc(sel.i.cue)}</textarea></label>
      <div class="row row--wrap mt"><a class="tlink xs" href="#/movement/${sel.i.ref.replace(':','/')}">Open movement</a><button class="tlink xs" data-act="bfFavMove" data-ref="${sel.i.ref}">${FH.inSet('savedEx','ex:'+sel.i.ref)?'Favorited':'Favorite'}</button><button class="tlink xs" data-act="bfDel" data-u="${sel.i.u}">Remove</button></div>`
     :`<p class="eyebrow">Inspector</p><p class="small muted mt-s">Select a movement in your sequence to set its duration, springs, equipment, repetitions and cue.</p>
      <dl class="facts mt"><dt>Blocks</dt><dd>${s.blocks.length}</dd><dt>Movements</dt><dd>${s.blocks.reduce((a,b)=>a+b.items.length,0)}</dd><dt>Structure</dt><dd>${S.placeholder?'Placeholder':'From the manual'}</dd><dt>Last edited</dt><dd>${new Date(s.updated).toLocaleString([], {month:'short',day:'numeric',hour:'numeric',minute:'2-digit'})}</dd></dl>`}</aside>
   </div></div>`; };
const mountSortable=()=>{ if(!window.Sortable) return; const pl=FH.$('#palList');
  if(pl) Sortable.create(pl,{group:{name:'flow',pull:'clone',put:false}, sort:false, handle:'.pal__i', animation:160, filter:'.pal__add,.pal__empty', preventOnFilter:false, ghostClass:'is-ghost'});
  FH.$$('.blk__l').forEach(el=>Sortable.create(el,{group:'flow', animation:160, handle:'.fi__g, .fi', ghostClass:'is-ghost', filter:'button', preventOnFilter:false, onAdd:onDrop, onUpdate:onDrop})); };
function onDrop(ev){ const s=curSeq(); const to=s.blocks.find(b=>b.id===ev.to.dataset.b); const ref=ev.item.dataset.ref;
  if(ref){ const m=FH.moveById[ref]; const it=itemFrom(m); ev.item.remove(); to.items.splice(ev.newIndex,0,it); FH.bf.sel=it.u; }
  else { const u=ev.item.dataset.u; const from=s.blocks.find(b=>b.items.some(i=>i.u===u)); const i=from.items.findIndex(x=>x.u===u); const [it]=from.items.splice(i,1); to.items.splice(ev.newIndex,0,it); }
  putSeq(s); FH.rerender(); }
FH.after2 = mountSortable;
route('#/build', (p, path) => { const g=need(path); if(g!==null) return g; FH._title='Build Your Flow';
  const q=FH.query(); if(q.id && getSeqs().some(s=>s.id===q.id)) FH.bf.id=q.id; if(q.new && FH.classStructures[q.new]){ const s=newSeq(q.new); putSeq(s); FH.bf.id=s.id; FH.bf.sel=null; history.replaceState&&setTimeout(()=>{ if(location.hash.includes('new=')) location.replace('#/build?id='+s.id); },0); }
  const L=getSeqs(); curSeq(); FH.after(mountSortable);
  return T(path, `<div class="wrap wrap--wide"><header class="bfh"><div><p class="eyebrow">The Teacher Room · Build Your Flow</p><h1 class="bfh__t">Build Your <span class="it">Flow</span><span class="dot">.</span></h1></div>
    <div class="bfh__r no-print"><select data-change="bfOpen" aria-label="Open a sequence">${getSeqs().map(s=>`<option value="${s.id}" ${s.id===FH.bf.id?'selected':''}>${esc(s.name)}</option>`).join('')}</select>
     <button class="btn btn--sm btn--ghost" data-act="bfNew">${FH.ic.plus} New</button><button class="btn btn--sm btn--ghost" data-act="bfDup">${FH.ic.dup} Duplicate</button><button class="btn btn--sm btn--ghost" data-act="bfStar">${curSeq().fav?'\u2605 Favorite':'\u2606 Favorite'}</button><button class="btn btn--sm btn--ghost" data-act="bfDelSeq">${FH.ic.trash} Delete</button><button class="btn btn--sm" data-act="bfPdf">${FH.ic.down} Export PDF</button></div></header>
    <div id="bfRoot">${builder()}</div>${backupBar()}</div>`, 'hub--tool');
});
const mut=(fn)=>{ const s=curSeq(); fn(s); putSeq(s); FH.rerender(); };
const findItem=(s,u)=>{ for(const b of s.blocks){ const i=b.items.findIndex(x=>x.u===u); if(i>=0) return {b,i,it:b.items[i]}; } return null; };
FH.changes.bfName=(el)=>mut(s=>{ s.name=el.value.trim()||'Untitled class'; });
FH.changes.bfNotes=(el)=>{ const s=curSeq(); s.notes=el.value; putSeq(s); };
FH.changes.bfMethod=(el)=>{ const s=curSeq(); const has=s.blocks.some(b=>b.items.length); const m=el.value;
  if(has){ FH.modal(`<p class="eyebrow">Change method</p><p class="h3 mt-s">Switch to ${esc(FH.classStructures[m].name)}?</p><p class="small muted mt-s">Your movements are kept in a new block. The ${esc(FH.classStructures[m].name)} structure is added above them.</p><div class="row mt"><button class="btn btn--sm" data-act="bfMethodGo" data-m="${m}">Switch</button></div>`); el.value=s.method; return; }
  mut(x=>{ const n=newSeq(m); x.method=m; x.blocks=n.blocks; }); };
FH.acts.bfMethodGo=(el)=>{ FH.acts.closeModal(); mut(s=>{ const kept=s.blocks.flatMap(b=>b.items); const n=newSeq(el.dataset.m); s.method=el.dataset.m; s.blocks=[...n.blocks, {id:uid(), name:'Kept from before', min:null, items:kept}]; }); };
FH.changes.bfOpen=(el)=>{ FH.bf.id=el.value; FH.bf.sel=null; FH.rerender(); };
FH.changes.bfq=(el)=>{ FH.bf.q=el.value; const l=FH.$('#palList'); if(l){ l.innerHTML=palette(curSeq()); } };
FH.changes.bfCat=(el)=>{ FH.bf.cat=el.value; FH.rerender(); };
FH.acts.bfTab=(el)=>{ FH.bf.tab=el.dataset.v; FH.rerender(); };
FH.acts.bfBlock=(el,e)=>{ if(e.target.closest('input,button')) return; FH.bf.block=el.dataset.b; FH.rerender(); };
FH.acts.bfAdd=(el)=>mut(s=>{ const m=FH.moveById[el.dataset.ref]; const b=s.blocks.find(x=>x.id===FH.bf.block)||s.blocks.find(x=>!x.min||x.items.reduce((a,i)=>a+i.dur,0)<x.min)||s.blocks[s.blocks.length-1]; const it=itemFrom(m); b.items.push(it); FH.bf.block=b.id; FH.toast(m.name+' added to '+b.name); });
FH.acts.bfSel=(el)=>{ FH.bf.sel=FH.bf.sel===el.dataset.u?null:el.dataset.u; FH.rerender(); };
FH.acts.bfDur=(el)=>mut(s=>{ const f=findItem(s,el.dataset.u); f.it.dur=Math.max(0,Math.round((+f.it.dur + +el.dataset.d)*10)/10); });
FH.changes.bfField=(el)=>mut(s=>{ const f=findItem(s,el.dataset.u); f.it[el.dataset.f]=el.dataset.f==='dur'?Math.max(0,+el.value||0):el.value; });
FH.acts.bfDel=(el)=>mut(s=>{ const f=findItem(s,el.dataset.u); f.b.items.splice(f.i,1); FH.bf.sel=null; });
FH.acts.bfFavMove=(el)=>{ const on=FH.toggleSet('savedEx','ex:'+el.dataset.ref); FH.rerender(); FH.toast(on?'Favorited':'Removed from favorites'); };
FH.changes.bfBlockName=(el)=>mut(s=>{ s.blocks.find(b=>b.id===el.dataset.b).name=el.value.trim()||'Block'; });
FH.acts.bfBlockMove=(el)=>mut(s=>{ const i=s.blocks.findIndex(b=>b.id===el.dataset.b), j=i+ +el.dataset.d; if(j<0||j>=s.blocks.length) return; const [b]=s.blocks.splice(i,1); s.blocks.splice(j,0,b); });
FH.acts.bfBlockDel=(el)=>{ const s=curSeq(); const b=s.blocks.find(x=>x.id===el.dataset.b); if(!b.items.length) return mut(x=>{ x.blocks=x.blocks.filter(y=>y.id!==b.id); });
  FH.modal(`<p class="eyebrow">Remove block</p><p class="h3 mt-s">Remove “${esc(b.name)}” and its ${b.items.length} movements?</p><div class="row mt"><button class="btn btn--sm" data-act="bfBlockDelGo" data-b="${b.id}">Remove</button></div>`); };
FH.acts.bfBlockDelGo=(el)=>{ FH.acts.closeModal(); mut(s=>{ s.blocks=s.blocks.filter(y=>y.id!==el.dataset.b); }); };
FH.acts.bfBlockAdd=()=>mut(s=>{ const b={id:uid(), name:'New block', min:null, items:[]}; s.blocks.push(b); FH.bf.block=b.id; });
FH.acts.bfNew=()=>FH.modal(`<p class="eyebrow">New sequence</p><p class="h3 mt-s">Choose a method.</p><div class="mpick mt">${Object.entries(FH.classStructures).map(([k,v])=>`<button data-act="bfNewGo" data-m="${k}"><b>${v.name}</b><small>${v.total?v.total+' minutes · ':''}${v.blocks.length} blocks${v.placeholder?' · placeholder structure':''}</small></button>`).join('')}</div>`);
FH.acts.bfNewGo=(el)=>{ FH.acts.closeModal(); const s=newSeq(el.dataset.m); putSeq(s); FH.bf.id=s.id; FH.bf.sel=null; FH.bf.block=null; location.hash.startsWith('#/build')?FH.rerender():(location.hash='#/build?id='+s.id); FH.toast('New '+FH.classStructures[s.method].name+' sequence'); };
FH.acts.bfDup=()=>{ const s=JSON.parse(JSON.stringify(curSeq())); s.id='q'+uid(); s.name=s.name+' (copy)'; s.created=Date.now(); s.blocks.forEach(b=>{b.id=uid(); b.items.forEach(i=>i.u=uid());}); putSeq(s); FH.bf.id=s.id; FH.rerender(); FH.toast('Duplicated'); };
FH.acts.bfStar=()=>mut(s=>{ s.fav=!s.fav; FH.toast(s.fav?'Added to favorite sequences':'Removed from favorites'); });
FH.acts.bfDelSeq=()=>FH.modal(`<p class="eyebrow">Delete sequence</p><p class="h3 mt-s">Delete “${esc(curSeq().name)}”?</p><p class="small muted mt-s">This cannot be undone.</p><div class="row mt"><button class="btn btn--sm" data-act="bfDelSeqGo">Delete</button></div>`);
FH.acts.bfDelSeqGo=()=>{ FH.acts.closeModal(); FH.store.set('seqs', getSeqs().filter(s=>s.id!==FH.bf.id)); FH.bf.id=null; FH.bf.sel=null; FH.rerender(); FH.toast('Sequence deleted'); };

/* branded PDF (jsPDF) */
FH.seqPdf = (s) => { if(!window.jspdf) { FH.toast('The PDF tool is still loading. Try again in a moment.'); return; }
  const {jsPDF}=window.jspdf; const d=new jsPDF({unit:'pt', format:'letter'}); const W=612, H=792, M=54; let y=M;
  const ink=[18,18,18], forest=[25,47,40], mute=[110,112,110], rule=[220,220,214];
  const foot=()=>{ d.setFont('helvetica','normal'); d.setFontSize(7.5); d.setTextColor(...mute); d.text('flowhouse education.  Build Your Flow', M, H-30); d.text(String(d.getNumberOfPages()), W-M, H-30, {align:'right'}); };
  const need=(h)=>{ if(y+h>H-60){ foot(); d.addPage(); y=M; } };
  d.setFillColor(...forest); d.rect(0,0,W,6,'F');
  d.setFont('helvetica','bold'); d.setFontSize(10); d.setTextColor(...forest); d.text('flowhouse', M, y+6); const fw=d.getTextWidth('flowhouse '); d.setFont('helvetica','normal'); d.text('education.', M+fw, y+6);
  d.setFontSize(7.5); d.setTextColor(...mute); d.text('CLASS PLAN', W-M, y+6, {align:'right'}); y+=40;
  d.setFont('helvetica','bold'); d.setFontSize(28); d.setTextColor(...ink); const tl=d.splitTextToSize(s.name, W-2*M); d.text(tl, M, y); y+=tl.length*30;
  const S=FH.classStructures[s.method]; d.setFont('helvetica','normal'); d.setFontSize(9.5); d.setTextColor(...mute);
  d.text(`${S.name.toUpperCase()}   ·   ${fmtMin(seqTotal(s)).toUpperCase()}   ·   ${s.blocks.reduce((a,b)=>a+b.items.length,0)} MOVEMENTS   ·   ${new Date().toLocaleDateString(undefined,{month:'long',day:'numeric',year:'numeric'}).toUpperCase()}`, M, y); y+=14;
  if(FH.state.name) { d.text('Taught by '+FH.state.name, M, y); y+=14; }
  if(s.notes){ y+=4; d.setTextColor(...ink); d.setFontSize(10); const nl=d.splitTextToSize(s.notes, W-2*M); d.text(nl, M, y); y+=nl.length*13; }
  y+=14;
  s.blocks.forEach((b,bi)=>{ const bt=b.items.reduce((a,i)=>a+(+i.dur||0),0); need(46);
    d.setDrawColor(...ink); d.setLineWidth(0.8); d.line(M,y,W-M,y); y+=16;
    d.setFont('helvetica','normal'); d.setFontSize(8); d.setTextColor(...mute); d.text(pad(bi+1), M, y);
    d.setFont('helvetica','bold'); d.setFontSize(13); d.setTextColor(...ink); d.text(b.name, M+24, y);
    d.setFont('helvetica','normal'); d.setFontSize(9); d.setTextColor(...mute); d.text(fmtMin(bt)+(b.min?'  /  '+b.min+' suggested':''), W-M, y, {align:'right'}); y+=14;
    if(!b.items.length){ d.setFontSize(9); d.text('No movements', M+24, y); y+=14; }
    b.items.forEach(i=>{ const det=[i.spring&&('Springs: '+i.spring), i.equip&&('Equipment: '+i.equip), i.reps&&('Reps: '+i.reps)].filter(Boolean).join('    ');
      const dl=det?d.splitTextToSize(det, W-2*M-110):[]; const cl=i.cue?d.splitTextToSize('\u201c'+i.cue+'\u201d', W-2*M-110):[]; need(18+dl.length*11+cl.length*11);
      d.setDrawColor(...rule); d.setLineWidth(0.5); d.line(M+24,y-2,W-M,y-2); y+=10;
      d.setFont('helvetica','bold'); d.setFontSize(10.5); d.setTextColor(...ink); d.text(i.name, M+24, y);
      d.setFont('helvetica','normal'); d.setFontSize(9.5); d.text(fmtMin(+i.dur||0), W-M, y, {align:'right'}); y+=12;
      d.setFontSize(8.5); d.setTextColor(...mute); if(dl.length){ d.text(dl, M+24, y); y+=dl.length*11; }
      if(cl.length){ d.setFont('helvetica','oblique'); d.setTextColor(...forest); d.text(cl, M+24, y); y+=cl.length*11; } y+=4; });
    y+=10; });
  foot();
  const blob=d.output('blob'); const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download=(s.name.replace(/[^\w\- ]+/g,'').trim()||'class-plan')+'.pdf'; document.body.appendChild(a); a.click(); setTimeout(()=>{URL.revokeObjectURL(a.href); a.remove();},800); FH.toast('PDF downloaded'); };
FH.acts.bfPdf=()=>FH.seqPdf(curSeq());

/* ================= THE SEQUENCE LIBRARY ================= */
const sampleToSeq=(x)=>{ const s=newSeq(x.method); s.name=x.name; s.notes=x.note+' From the '+x.src+'.';
  s.blocks=x.blocks.map(([n,its],k)=>({id:uid(), name:n, min:(FH.classStructures[x.method].blocks[k]||{}).min||null, items:its.map(([code,min])=>{ const m=FH.moves.find(mm=>mm.prog===x.method&&mm.code===code); if(!m) return null; const it=itemFrom(m); it.dur=min; return it; }).filter(Boolean)})); return s; };
route('#/sequences', (p, path) => { const g=need(path); if(g!==null) return g; FH._title='The Sequence Library'; const L=getSeqs();
  const card=(s,sample)=>{ const tot=seqTotal(s), S=FH.classStructures[s.method];
    return `<article class="sq"><div class="sq__h"><p class="eyebrow">${esc(S.name)}${sample?' · from the manual':''}</p>${!sample&&s.fav?'<span class="xs">\u2605</span>':''}</div><p class="sq__t">${esc(s.name)}</p>
     <div class="sq__bar">${s.blocks.map(b=>{const t=b.items.reduce((a,i)=>a+(+i.dur||0),0); return `<i style="flex:${t||0.0001}" title="${esc(b.name)}"></i>`;}).join('')}</div>
     <p class="xs muted">${fmtMin(tot)} · ${s.blocks.reduce((a,b)=>a+b.items.length,0)} movements · ${s.blocks.length} blocks${sample?'':' · edited '+new Date(s.updated).toLocaleDateString()}</p>
     <div class="row row--wrap mt-s">${sample?`<button class="btn btn--sm" data-act="sqUse" data-id="${s._sid}">Open a copy in the builder</button>`:`<a class="btn btn--sm" href="#/build?id=${s.id}">Open</a><button class="tlink xs" data-act="sqDup" data-id="${s.id}">Duplicate</button><button class="tlink xs" data-act="sqPdf" data-id="${s.id}">PDF</button>`}</div></article>`; };
  const samples=FH.sampleSequences.map(x=>Object.assign(sampleToSeq(x),{_sid:x.id}));
  return T(path, FH.mast('The Teacher Room · 03','The Sequence <span class="it">Library</span><span class="dot">.</span>','Your saved classes, and sample classes from the manuals.', `<button class="btn" data-act="bfNew">${FH.ic.plus} New sequence</button>`)+
   `<div class="wrap"><section><div class="rroom__sh"><h2>Your sequences · ${L.length}</h2></div>${L.length?`<div class="sqs">${L.map(s=>card(s)).join('')}</div>`:`<div class="empty-ed"><p class="h4">No sequences yet.</p><p class="small muted mt-s">Build your first class, or open a sample below.</p></div>`}</section>
    <section class="mt-xl"><div class="rroom__sh"><h2>From the manuals</h2><span class="xs muted">More sample classes can be added in js/data/academy.js</span></div><div class="sqs">${samples.map(s=>card(s,true)).join('')}</div></section>${backupBar()}</div>`);
});
FH.acts.sqUse=(el)=>{ const x=FH.sampleSequences.find(s=>s.id===el.dataset.id); const s=sampleToSeq(x); putSeq(s); FH.bf.id=s.id; location.hash='#/build?id='+s.id; FH.toast('Sample copied to your sequences'); };
FH.acts.sqDup=(el)=>{ FH.bf.id=el.dataset.id; FH.acts.bfDup(); };
FH.acts.sqPdf=(el)=>FH.seqPdf(getSeqs().find(s=>s.id===el.dataset.id));

/* ================= THE NOTEBOOK ================= */
const NBCATS=[['training','Training notes'],['cues','Favorite cues'],['reflection','Class reflections'],['feedback','Instructor feedback'],['ideas','Sequence ideas'],['goals','Teaching goals']];
FH.NBCATS=NBCATS;
const PROMPTS={reflection:'What worked?\n\nWhat would I change?\n\nWho needed something different today?\n', feedback:'Feedback from:\n\nWhat they noticed:\n\nWhat I will practise:\n', ideas:'Theme:\n\nPeak movement:\n\nHow I get there:\n', training:'', cues:''};
FH.nb = FH.nb || {cat:'all', id:null, q:''};
const nbAll=()=>{ const own=FH.store.get('nb',[]); const lessonNotes=Object.entries(FH.store.get('notes',{})).map(([k,v])=>({id:'L:'+k, cat:'training', title:v.title||'Lesson note', body:v.t, at:v.at, tags:['lesson'], ro:true, link:k.startsWith('muscle:')?'#/muscle/'+k.slice(7):'#/lesson/'+k.replace(':','/')})); return [...own, ...lessonNotes].sort((a,b)=>(b.pin?1:0)-(a.pin?1:0)||b.at-a.at); };
route('#/notebook', (p, path) => { const g=need(path); if(g!==null) return g; FH._title='The Notebook';
  const q=FH.query(); if(q.id) FH.nb.id=q.id; const N=FH.nb; const all=nbAll(); const goals=FH.store.get('goals',[]);
  let L=all; if(N.cat!=='all' && N.cat!=='goals') L=L.filter(n=>n.cat===N.cat); if(N.q){ const s=N.q.toLowerCase(); L=L.filter(n=>(n.title+' '+n.body+' '+(n.tags||[]).join(' ')).toLowerCase().includes(s)); }
  const cur=all.find(n=>n.id===N.id);
  const editor = N.cat==='goals' ? `<div class="nbed"><p class="eyebrow">Teaching goals</p><h2 class="nbed__t">What are you working toward?</h2>
     <form id="goalForm" class="goalf mt"><input name="t" placeholder="A goal, in your own words" aria-label="Goal" required><input name="by" type="date" aria-label="Target date"><button class="btn btn--sm" type="submit">Add goal</button></form>
     <ul class="goals mt">${goals.map(gl=>`<li class="${gl.done?'is-done':''}"><button class="gchk" data-act="goalToggle" data-id="${gl.id}" aria-label="${gl.done?'Mark not done':'Mark done'}">${gl.done?'\u2713':''}</button><span>${esc(gl.t)}</span><small>${gl.by?'By '+new Date(gl.by+'T12:00').toLocaleDateString(undefined,{month:'short',day:'numeric',year:'numeric'}):''}</small><button class="tlink xs" data-act="goalDel" data-id="${gl.id}">Remove</button></li>`).join('')||'<li class="dempty">No goals yet.</li>'}</ul></div>`
   : cur ? `<div class="nbed"><div class="row row--between row--wrap"><p class="eyebrow">${esc((NBCATS.find(c=>c[0]===cur.cat)||['','Note'])[1])} · ${new Date(cur.at).toLocaleDateString(undefined,{weekday:'long',month:'long',day:'numeric'})}</p>${cur.ro?`<a class="tlink xs" href="${cur.link}">Open the lesson</a>`:`<div class="row"><button class="tlink xs" data-act="nbPin" data-id="${cur.id}">${cur.pin?'Unpin':'Pin'}</button><button class="tlink xs" data-act="nbDel" data-id="${cur.id}">Delete</button></div>`}</div>
      ${cur.ro?`<h2 class="nbed__t">${esc(cur.title)}</h2><p class="nbed__body ro">${esc(cur.body)}</p><p class="xs muted">Lesson notes are edited on the lesson page.</p>`
      :`<input class="nbed__t" value="${esc(cur.title)}" data-change="nbField" data-f="title" data-id="${cur.id}" placeholder="Title" aria-label="Title">
      <div class="row row--wrap"><select data-change="nbField" data-f="cat" data-id="${cur.id}" aria-label="Category">${NBCATS.filter(c=>c[0]!=='goals').map(([k,t])=>`<option value="${k}" ${cur.cat===k?'selected':''}>${t}</option>`).join('')}</select><input class="nbed__tags" value="${esc((cur.tags||[]).join(', '))}" data-change="nbField" data-f="tags" data-id="${cur.id}" placeholder="Tags, separated by commas" aria-label="Tags"></div>
      <textarea class="nbed__body" data-input="nbBody" data-id="${cur.id}" placeholder="Write freely…" aria-label="Entry">${esc(cur.body)}</textarea><p class="xs muted nbsaved">Saved as you type.</p>`}</div>`
   : `<div class="nbed nbed--empty"><p class="eyebrow">The Notebook</p><h2 class="nbed__t">A private place to think about teaching.</h2><p class="muted mt-s">Notes from training, cues worth keeping, reflections after class, feedback, ideas for sequences and the goals you are working toward.</p><div class="row row--wrap mt">${NBCATS.filter(c=>c[0]!=='goals').map(([k,t])=>`<button class="btn btn--sm btn--ghost" data-act="nbNew" data-cat="${k}">${FH.ic.plus} ${t.replace(/s$/,'')}</button>`).join('')}</div></div>`;
  return T(path, `<div class="wrap nb"><header class="nb__h"><div><p class="eyebrow">The Teacher Room · 04</p><h1 class="bfh__t">The <span class="it">Notebook</span><span class="dot">.</span></h1></div><div class="row row--wrap no-print"><button class="btn btn--sm" data-act="nbNew" data-cat="${N.cat==='all'||N.cat==='goals'?'training':N.cat}">${FH.ic.plus} New entry</button><button class="btn btn--sm btn--ghost" data-act="nbExport">${FH.ic.down} Export</button></div></header>
   <div class="nb__cols"><nav class="nb__cats" aria-label="Categories"><button class="${N.cat==='all'?'is-on':''}" data-act="nbCat" data-c="all">All entries<span>${all.length}</span></button>${NBCATS.map(([k,t])=>`<button class="${N.cat===k?'is-on':''}" data-act="nbCat" data-c="${k}">${t}<span>${k==='goals'?goals.length:all.filter(n=>n.cat===k).length}</span></button>`).join('')}</nav>
    <div class="nb__list">${N.cat!=='goals'?`<div class="mi__search mi__search--s">${FH.ic.search}<input type="search" placeholder="Search your notes" value="${esc(N.q)}" data-change="nbq" aria-label="Search notes"></div>
     <ul>${L.map(n=>`<li><button class="${n.id===N.id?'is-on':''}" data-act="nbOpen" data-id="${n.id}">${n.pin?'<span class="pin-dot"></span>':''}<b>${esc(n.title||'Untitled')}</b><small>${esc((n.body||'').slice(0,80))}</small><em>${new Date(n.at).toLocaleDateString(undefined,{month:'short',day:'numeric'})}</em></button></li>`).join('')||'<li class="dempty">Nothing here yet.</li>'}</ul>`:`<div class="nb__gside"><p class="small muted">Set goals for your teaching, mark them done, and look back on what you achieved.</p></div>`}</div>
    <div class="nb__page">${editor}</div></div>${backupBar()}</div>`);
});
const nbSet=(id,fn)=>{ const N=FH.store.get('nb',[]); const n=N.find(x=>x.id===id); if(!n) return; fn(n); n.at=Date.now(); FH.store.set('nb',N); };
FH.acts.nbCat=(el)=>{ FH.nb.cat=el.dataset.c; FH.nb.id=null; location.hash.includes('?')?location.hash='#/notebook':FH.rerender(); };
FH.acts.nbOpen=(el)=>{ FH.nb.id=el.dataset.id; location.hash.includes('?')?location.hash='#/notebook':FH.rerender(); };
FH.acts.nbNew=(el)=>{ const c=el.dataset.cat||'training'; const n={id:'n'+Date.now(), cat:c, title:'', body:PROMPTS[c]||'', at:Date.now(), tags:[]}; const N=FH.store.get('nb',[]); N.unshift(n); FH.store.set('nb',N); FH.nb.id=n.id; FH.nb.cat=FH.nb.cat==='goals'?'all':FH.nb.cat; location.hash.includes('?')?location.hash='#/notebook':FH.rerender(); setTimeout(()=>{ const t=FH.$('.nbed__t'); if(t) t.focus(); },50); };
FH.changes.nbField=(el)=>{ nbSet(el.dataset.id, n=>{ n[el.dataset.f]=el.dataset.f==='tags'?el.value.split(',').map(x=>x.trim()).filter(Boolean):el.value; }); FH.rerender(); };
FH.changes.nbBody=(el)=>{ nbSet(el.dataset.id, n=>{ n.body=el.value; }); const s=FH.$('.nbsaved'); if(s) s.textContent='Saved · '+new Date().toLocaleTimeString([], {hour:'numeric',minute:'2-digit'}); };
FH.changes.nbq=(el)=>{ FH.nb.q=el.value; FH.rerender(); };
FH.acts.nbPin=(el)=>{ nbSet(el.dataset.id, n=>{ n.pin=!n.pin; }); FH.rerender(); };
FH.acts.nbDel=(el)=>FH.modal(`<p class="eyebrow">Delete entry</p><p class="h3 mt-s">Delete this entry?</p><div class="row mt"><button class="btn btn--sm" data-act="nbDelGo" data-id="${el.dataset.id}">Delete</button></div>`);
FH.acts.nbDelGo=(el)=>{ FH.acts.closeModal(); FH.store.set('nb', FH.store.get('nb',[]).filter(n=>n.id!==el.dataset.id)); FH.nb.id=null; FH.rerender(); };
FH.acts.nbExport=()=>{ const txt=nbAll().map(n=>`# ${n.title||'Untitled'}\n${(NBCATS.find(c=>c[0]===n.cat)||['','Note'])[1]} · ${new Date(n.at).toLocaleString()}${(n.tags||[]).length?' · '+n.tags.join(', '):''}\n\n${n.body}\n`).join('\n---\n\n')+'\n# Teaching goals\n'+FH.store.get('goals',[]).map(g=>`- [${g.done?'x':' '}] ${g.t}${g.by?' (by '+g.by+')':''}`).join('\n'); FH.download('flowhouse-notebook.md', txt, 'text/markdown'); };
document.addEventListener('submit',(e)=>{ if(e.target.id!=='goalForm') return; e.preventDefault(); const f=Object.fromEntries(new FormData(e.target)); const G=FH.store.get('goals',[]); G.unshift({id:uid(), t:f.t, by:f.by, done:false}); FH.store.set('goals',G); FH.rerender(); });
FH.acts.goalToggle=(el)=>{ const G=FH.store.get('goals',[]); const g=G.find(x=>x.id===el.dataset.id); g.done=!g.done; g.doneAt=g.done?Date.now():null; FH.store.set('goals',G); FH.rerender(); };
FH.acts.goalDel=(el)=>{ FH.store.set('goals', FH.store.get('goals',[]).filter(x=>x.id!==el.dataset.id)); FH.rerender(); };

/* ================= THE STUDY ROOM ================= */
const shuffle=(a)=>{ a=[...a]; for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
const DECKS={
  muscles:{t:'Muscles & functions', d:'From the anatomy sections of the manuals', cards:()=>FH.muscleList.filter(m=>m.action&&m.src!=='draft').map(m=>({id:'m:'+m.id, f:m.name, b:m.action, src:(m.src==='fb'?'flowbarre':'FlowFormer')+' manual'+(m.page?' · p. '+m.page:'')}))},
  glossary:{t:'Movement vocabulary', d:'The glossary', cards:()=>(FH.glossary||[]).map(g=>({id:'g:'+g.term, f:g.term, b:g.d, src:'Glossary'}))},
  moves:{t:'Name the movement', d:'Photographs from the manuals', cards:()=>FH.moves.filter(m=>m.photo).map(m=>({id:'v:'+m.prog+':'+m.id, fimg:m.photo, f:'', b:m.name, src:FH.methodName(m.prog)+' · '+m.section}))}
};
FH.st = FH.st || {tab:'cards', deck:'muscles', i:0, flip:false, order:null, quiz:null, exam:null, mq:'', chat:[], course:'flowbarre'};
const deckCards=(k)=>{ const S=FH.st; const c=DECKS[k].cards(); if(!S.order||S.order.k!==k) S.order={k, ids:c.map(x=>x.id)}; const map=Object.fromEntries(c.map(x=>[x.id,x])); return S.order.ids.map(id=>map[id]).filter(Boolean); };
const known=()=>FH.store.get('fcKnown',{});
const mkQ=(kind)=>{ if(kind==='anatomy'){ const pool=FH.muscleList.filter(m=>m.action&&m.src!=='draft'); const a=pool[Math.floor(Math.random()*pool.length)]; const opts=shuffle([a,...shuffle(pool.filter(x=>x!==a)).slice(0,3)]); return {kind, prompt:'Which muscle does this describe?', text:String(a.action).split(/(?<=\.)\s/).slice(0,2).join(' '), opts:opts.map(o=>o.name), ans:a.name, link:'#/anatomy-lab?m='+a.id}; }
  if(kind==='movement'){ const pool=FH.moves.filter(m=>m.photo); const a=pool[Math.floor(Math.random()*pool.length)]; const same=pool.filter(x=>x!==a&&x.prog===a.prog&&x.name!==a.name); const opts=shuffle([a,...shuffle(same).slice(0,3)]); return {kind, prompt:'Name this movement.', img:a.photo, opts:opts.map(o=>o.name), ans:a.name, sub:FH.methodName(a.prog), link:'#/movement/'+a.prog+'/'+a.id}; }
  const pool=(FH.glossary||[]); const a=pool[Math.floor(Math.random()*pool.length)]; const opts=shuffle([a,...shuffle(pool.filter(x=>x!==a)).slice(0,3)]); return {kind:'glossary', prompt:'Which term matches this definition?', text:a.d, opts:opts.map(o=>o.term), ans:a.term}; };
const KINDS_Q=[['anatomy','Anatomy'],['movement','Movement identification'],['glossary','Vocabulary']];
const histAdd=(kind,s,n)=>{ const h=FH.store.get('quizHist',[]); h.unshift({kind,s,n,at:Date.now()}); FH.store.set('quizHist',h.slice(0,300)); };
const qView=(Q,i,total,picked,exam)=>`<div class="qz">${Q.img?`<figure class="qz__img bwh"><img src="${esc(Q.img)}" alt="Movement photograph"></figure>`:''}<div><p class="eyebrow">Question ${i+1} of ${total}${Q.sub?' · '+esc(Q.sub):''}</p><p class="qz__p">${esc(Q.prompt)}</p>${Q.text?`<p class="qz__t">${esc(Q.text)}</p>`:''}
  <div class="qz__o">${Q.opts.map(o=>{ const st=picked==null||exam?'':o===Q.ans?'is-right':o===picked?'is-wrong':''; return `<button class="${st} ${exam&&picked===o?'is-pick':''}" data-act="${exam?'exPick':'qzPick'}" data-v="${esc(o)}" ${picked!=null&&!exam?'disabled':''}>${esc(o)}</button>`; }).join('')}</div>
  ${picked!=null&&!exam?`<div class="row mt"><button class="btn btn--sm" data-act="qzNext">${i+1<total?'Next question':'See results'}</button>${Q.link?`<a class="tlink xs" href="${Q.link}">Study this</a>`:''}</div>`:''}</div></div>`;
const manualHits=(q,n=24)=>{ q=q.trim().toLowerCase(); if(q.length<3) return []; const words=q.split(/\s+/).filter(w=>w.length>2); const out=[];
  Object.values(FH.topics).forEach(t=>{ const paras=[]; (t.blocks||[]).forEach(b=>b.p.forEach(p=>paras.push({h:b.h,t:p.t}))); let best=null, bs=0;
    paras.forEach(p=>{ const l=p.t.toLowerCase(); let s=0; words.forEach(w=>{ if(l.includes(w)) s+=1; }); if(l.includes(q)) s+=3; if(s>bs){bs=s; best=p;} });
    let s=bs; const tl=t.title.toLowerCase(); words.forEach(w=>{ if(tl.includes(w)) s+=2; }); if(s>=Math.max(1,Math.ceil(words.length*0.6))) out.push({t, p:best, s}); });
  return out.sort((a,b)=>b.s-a.s).slice(0,n); };
const lessonFor=(t)=>Object.values(FH.lessonById).find(l=>l.topic===t);
const hl=(s,q)=>{ let h=esc(s); q.split(/\s+/).filter(w=>w.length>2).forEach(w=>{ h=h.replace(new RegExp('('+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')','ig'),'<mark>$1</mark>'); }); return h; };
const srcName=(s)=>s==='ff'?'FlowFormer':s==='fb'?'flowbarre':'Reformer Yin';
route('#/study', (p, path) => { const g=need(path); if(g!==null) return g; FH._title='The Study Room'; const S=FH.st; const q=FH.query();
  if(q.deck&&DECKS[q.deck]){ S.tab='cards'; S.deck=q.deck; S.i=0; S.flip=false; } if(q.tab){ S.tab=q.tab; if(q.kind&&S.tab==='quiz'&&(!S.quiz||S.quiz.kind!==q.kind)) S.quiz=null; S.qkind=q.kind||S.qkind; }
  const TABS=[['cards','Flashcards'],['quiz','Quizzes'],['checks','Knowledge checks'],['exam','Practice exam'],['manuals','The manuals'],['assistant','Study assistant'],['progress','Progress'],['saved','Bookmarks']];
  let body='';
  if(S.tab==='cards'){ const cards=deckCards(S.deck); const K=known(); const c=cards[S.i%cards.length]; const kn=cards.filter(x=>K[x.id]).length;
    body=`<div class="decks">${Object.entries(DECKS).map(([k,d])=>`<button class="${S.deck===k?'is-on':''}" data-act="fcDeck" data-k="${k}"><b>${d.t}</b><small>${d.cards().length} cards · ${d.d}</small></button>`).join('')}</div>
     <div class="fcw"><button class="fc ${S.flip?'is-flip':''}" data-act="fcFlip" aria-label="Flip card"><span class="fc__in"><span class="fc__f">${c.fimg?`<img src="${esc(c.fimg)}" alt="" class="${S.deck==='moves'?'bw-img':''}">`:''}${c.f?`<b>${esc(c.f)}</b>`:''}<small>${S.deck==='moves'?'Name this movement':'Tap to flip'}</small></span><span class="fc__b"><b class="fc__ans">${esc(c.b)}</b><small>${esc(c.src)}</small></span></span></button>
      <div class="fc__ctl"><button class="btn btn--sm btn--ghost" data-act="fcMove" data-d="-1">Previous</button><span class="tnum xs">${(S.i%cards.length)+1} / ${cards.length}</span><button class="btn btn--sm btn--ghost" data-act="fcMove" data-d="1">Next</button></div>
      <div class="fc__ctl"><button class="tlink xs" data-act="fcKnow" data-id="${esc(c.id)}" data-v="0">Still learning</button><button class="btn btn--sm" data-act="fcKnow" data-id="${esc(c.id)}" data-v="1">${K[c.id]?'\u2713 Known':'I know this'}</button><button class="tlink xs" data-act="fcShuffle">Shuffle</button></div>
      <div class="line mt"><i style="width:${cards.length?kn/cards.length*100:0}%"></i></div><p class="xs muted">${kn} of ${cards.length} known · Space flips, arrow keys move</p></div>`; }
  if(S.tab==='quiz'){ if(!S.quiz){ body=`<p class="muted">Ten questions with instant feedback. Questions are generated from the manuals each time.</p><div class="decks mt">${KINDS_Q.map(([k,t])=>`<button data-act="qzStart" data-k="${k}" class="${S.qkind===k?'is-on':''}"><b>${t}</b><small>${k==='anatomy'?'Muscle functions':k==='movement'?'Identify movements from photographs':'Terms and definitions'}</small></button>`).join('')}</div>`; }
    else if(S.quiz.i>=S.quiz.qs.length){ const sc=S.quiz.score, n=S.quiz.qs.length; body=`<div class="result"><p class="eyebrow">${esc(KINDS_Q.find(x=>x[0]===S.quiz.kind)[1])} quiz</p><p class="result__n tnum">${sc}<small>/${n}</small></p><p class="muted">${Math.round(sc/n*100)}%</p><div class="row mt"><button class="btn" data-act="qzStart" data-k="${S.quiz.kind}">Try again</button><button class="btn btn--ghost" data-act="qzReset">Choose another quiz</button></div></div>`; }
    else { const Q=S.quiz.qs[S.quiz.i]; body=`<div class="line"><i style="width:${S.quiz.i/S.quiz.qs.length*100}%"></i></div>`+qView(Q,S.quiz.i,S.quiz.qs.length,S.quiz.picked,false); } }
  if(S.tab==='exam'){ const E=S.exam; if(!E){ body=`<div class="exam0"><p class="h3">Practice examination.</p><p class="muted mt-s">Twenty mixed questions on anatomy, movement identification and vocabulary. No feedback until the end. This is practice only and is not an official assessment.</p><button class="btn mt" data-act="exStart">Begin the exam</button></div>`; }
    else if(E.done){ const sc=E.qs.filter((q,i)=>E.ans[i]===q.ans).length; body=`<div class="result"><p class="eyebrow">Practice exam · ${Math.round((E.end-E.start)/60000)} min</p><p class="result__n tnum">${Math.round(sc/E.qs.length*100)}<small>%</small></p><p class="muted">${sc} of ${E.qs.length} correct</p><button class="btn mt" data-act="exStart">Take another</button></div><ol class="review mt-l">${E.qs.map((q,i)=>`<li class="${E.ans[i]===q.ans?'ok':'no'}"><p class="small"><b>${esc(q.prompt)}</b> ${q.text?esc(q.text.slice(0,140))+(q.text.length>140?'…':''):''}</p><p class="xs">${E.ans[i]===q.ans?'\u2713 '+esc(q.ans):'Your answer: '+esc(E.ans[i]||'—')+' · Correct: '+esc(q.ans)}</p></li>`).join('')}</ol>`; }
    else { const Q=E.qs[E.i]; body=`<div class="row row--between"><span class="xs muted">Practice exam</span><span class="xs muted tnum" id="exClock"></span></div><div class="line mt-s"><i style="width:${E.i/E.qs.length*100}%"></i></div>`+qView(Q,E.i,E.qs.length,E.ans[E.i],true)+`<div class="row mt"><button class="btn btn--sm btn--ghost" data-act="exNav" data-d="-1" ${E.i===0?'disabled':''}>Back</button>${E.i+1<E.qs.length?`<button class="btn btn--sm" data-act="exNav" data-d="1">Next</button>`:`<button class="btn btn--sm" data-act="exEnd">Submit exam</button>`}</div>`; FH.after(exClock); } }
  if(S.tab==='checks'){ const C=FH.courses[S.course]; const ts=C.lessons.filter(l=>l.topic&&(l.topic.checks||[]).length);
    body=`<div class="seg">${courses().map(id=>`<button class="${S.course===id?'is-on':''}" data-act="ckCourse" data-c="${id}">${esc(FH.courses[id].name)}</button>`).join('')}</div><p class="small muted mt">Check-your-understanding questions from each lesson of the manual. Write your answer, then open the lesson to compare.</p>
     <div class="checks mt">${ts.slice(0,60).map(l=>`<details class="ck"><summary><span class="tnum xs muted">${esc(l.code)}</span><span>${esc(l.title)}</span><small>${l.topic.checks.length} questions</small></summary><ol>${l.topic.checks.map((c,i)=>`<li><p class="small">${esc(c)}</p><textarea rows="2" data-change="ckAns" data-k="${l.course}:${l.id}:${i}" placeholder="Your answer">${esc((FH.store.get('ckAns',{}))[l.course+':'+l.id+':'+i]||'')}</textarea></li>`).join('')}</ol><a class="tlink xs" href="#/lesson/${l.course}/${l.id}">Open the lesson</a></details>`).join('')}</div>`; }
  if(S.tab==='manuals'){ const hits=manualHits(S.mq);
    body=`<div class="mi__search">${FH.ic.search}<input type="search" placeholder="Search all three manuals, e.g. spring change, plié, savasana" value="${esc(S.mq)}" data-change="mq" aria-label="Search the manuals"></div><p class="xs muted mt-s">${Object.keys(FH.topics).length} manual topics are searchable.</p>
     <div class="hits mt">${S.mq&&!hits.length?'<p class="dempty">No passages found.</p>':''}${hits.map(h=>{ const l=lessonFor(h.t); return `<a class="hit" href="${l?`#/lesson/${l.course}/${l.id}`:'#'}"><p class="eyebrow">${srcName(h.t.src)} manual · ${esc(h.t.code)} · p. ${h.t.page}</p><p class="hit__t">${hl(h.t.title,S.mq)}</p>${h.p?`<p class="small muted">${hl(h.p.t.slice(0,260),S.mq)}${h.p.t.length>260?'…':''}</p>`:''}</a>`; }).join('')}</div>`; }
  if(S.tab==='assistant'){ body=`${FH.protoNote('An AI study assistant grounded only in approved Flowhouse materials needs a secure backend. This preview answers by searching the manuals and quoting the passages it finds, with their page numbers.')}
     <div class="chat mt">${S.chat.length?S.chat.map(m=>m.who==='me'?`<div class="msg msg--me"><p>${esc(m.t)}</p></div>`:`<div class="msg"><p class="xs muted">From the manuals</p>${m.hits.length?m.hits.map(h=>{const l=lessonFor(h.t); return `<blockquote><p class="small">${esc((h.p&&h.p.t||h.t.lede||'').slice(0,320))}</p><a class="xs tlink" href="${l?`#/lesson/${l.course}/${l.id}`:'#'}">${srcName(h.t.src)} ${esc(h.t.code)} · ${esc(h.t.title)} · p. ${h.t.page}</a></blockquote>`;}).join(''):'<p class="small">I could not find that in the manuals. Try different words.</p>'}</div>`).join(''):`<p class="dempty">Ask a question about the method, anatomy or teaching.</p>`}</div>
     <form id="chatForm" class="chatf"><input name="q" placeholder="e.g. How should I call a spring change?" aria-label="Your question" autocomplete="off"><button class="btn btn--sm" type="submit">Ask</button></form>`; }
  if(S.tab==='progress'){ const h=FH.store.get('quizHist',[]); const by={}; h.forEach(x=>{ (by[x.kind]=by[x.kind]||{s:0,n:0,c:0}); by[x.kind].s+=x.s; by[x.kind].n+=x.n; by[x.kind].c++; }); const K=known();
    body=`<div class="dgrid dgrid--3"><section class="dcard dcard--wide"><p class="eyebrow">Courses</p>${courses().map(id=>{const pr=FH.prog.pct(id); return `<div class="cprog"><div class="cprog__h"><span class="cprog__n">${esc(FH.courses[id].name)}</span><span class="cprog__p tnum">${pr.p}<small>%</small></span></div><div class="line"><i style="width:${pr.p}%"></i></div></div>`;}).join('')}</section>
     <section class="dcard"><p class="eyebrow">Quizzes &amp; exams</p>${Object.keys(by).length?Object.entries(by).map(([k,v])=>`<div class="up"><p class="small"><b>${esc(k)}</b></p><span class="xs muted">${v.c} attempts · ${Math.round(v.s/v.n*100)}% correct</span></div>`).join(''):'<p class="dempty">No attempts yet.</p>'}</section>
     <section class="dcard"><p class="eyebrow">Flashcards</p>${Object.entries(DECKS).map(([k,d])=>{const c=d.cards(); const n=c.filter(x=>K[x.id]).length; return `<div class="up"><p class="small"><b>${d.t}</b></p><div class="line"><i style="width:${c.length?n/c.length*100:0}%"></i></div><span class="xs muted">${n} of ${c.length} known</span></div>`;}).join('')}</section></div>`; }
  if(S.tab==='saved'){ const B=FH.store.get('bookmarks',[]).map(k=>FH.lessonById[k.replace('lesson:','')]).filter(Boolean); const E=FH.store.get('savedEx',[]).map(k=>FH.moveById[k.replace('ex:','')]).filter(Boolean);
    body=`<p class="eyebrow">Bookmarked lessons · ${B.length}</p>${B.length?`<ul class="rlist mt-s">${B.map(l=>`<li><a href="#/lesson/${l.course}/${l.id}"><span>${esc(l.title)}</span><small>${esc(FH.courses[l.course].name)} · ${esc(l.code)}</small>${FH.ic.arrow}</a></li>`).join('')}</ul>`:'<p class="dempty">Bookmark any lesson to find it here.</p>'}
     <p class="eyebrow mt-l">Saved movements · ${E.length}</p>${E.length?`<div class="mvgrid mvgrid--4 mt-s">${E.map(FH.mvCard).join('')}</div>`:'<p class="dempty">Save movements from the Movement Index.</p>'}`; }
  return T(path, FH.mast('The Teacher Room · 05','The Study <span class="it">Room</span><span class="dot">.</span>','Flashcards, quizzes, knowledge checks and the manuals, all in one quiet place.', `<button class="btn btn--ghost btn--sm" data-act="theme">${FH.theme==='dark'?FH.ic.sun+' Light mode':FH.ic.moon+' Study in dark mode'}</button>`)+
   `<div class="wrap"><nav class="tabs" aria-label="Study Room">${TABS.map(([k,t])=>`<button class="${S.tab===k?'is-on':''}" data-act="stTab" data-k="${k}">${t}</button>`).join('')}</nav><div class="study mt-l">${body}</div></div>`);
});
FH.acts.stTab=(el)=>{ FH.st.tab=el.dataset.k; location.hash.includes('?')?location.hash='#/study':FH.rerender(); };
FH.acts.fcDeck=(el)=>{ Object.assign(FH.st,{deck:el.dataset.k, i:0, flip:false, order:null}); location.hash.includes('?')?location.hash='#/study':FH.rerender(); };
FH.acts.fcFlip=()=>{ FH.st.flip=!FH.st.flip; const c=FH.$('.fc'); if(c) c.classList.toggle('is-flip',FH.st.flip); };
FH.acts.fcMove=(el)=>{ const n=deckCards(FH.st.deck).length; FH.st.i=(FH.st.i+ +el.dataset.d+n)%n; FH.st.flip=false; FH.rerender(); };
FH.acts.fcShuffle=()=>{ const c=deckCards(FH.st.deck); FH.st.order={k:FH.st.deck, ids:shuffle(c.map(x=>x.id))}; FH.st.i=0; FH.st.flip=false; FH.rerender(); FH.toast('Shuffled'); };
FH.acts.fcKnow=(el)=>{ const K=known(); if(el.dataset.v==='1') K[el.dataset.id]=Date.now(); else delete K[el.dataset.id]; FH.store.set('fcKnown',K); FH.acts.fcMove({dataset:{d:1}}); };
document.addEventListener('keydown',(e)=>{ if(!FH.$('.fc')||/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) return; if(e.code==='Space'){ e.preventDefault(); FH.acts.fcFlip(); } if(e.key==='ArrowRight') FH.acts.fcMove({dataset:{d:1}}); if(e.key==='ArrowLeft') FH.acts.fcMove({dataset:{d:-1}}); });
FH.acts.qzStart=(el)=>{ const k=el.dataset.k; FH.st.qkind=k; FH.st.quiz={kind:k, qs:Array.from({length:10},()=>mkQ(k)), i:0, score:0, picked:null}; FH.rerender(); };
FH.acts.qzReset=()=>{ FH.st.quiz=null; FH.rerender(); };
FH.acts.qzPick=(el)=>{ const Q=FH.st.quiz; if(Q.picked!=null) return; Q.picked=el.dataset.v; if(Q.picked===Q.qs[Q.i].ans) Q.score++; FH.rerender(); };
FH.acts.qzNext=()=>{ const Q=FH.st.quiz; Q.i++; Q.picked=null; if(Q.i>=Q.qs.length) histAdd(KINDS_Q.find(x=>x[0]===Q.kind)[1]+' quiz', Q.score, Q.qs.length); FH.rerender(); };
FH.acts.exStart=()=>{ const ks=['anatomy','movement','glossary']; FH.st.exam={qs:Array.from({length:20},(_,i)=>mkQ(ks[i%3])), ans:{}, i:0, start:Date.now(), done:false}; FH.st.exam.qs=shuffle(FH.st.exam.qs); FH.rerender(); };
FH.acts.exPick=(el)=>{ FH.st.exam.ans[FH.st.exam.i]=el.dataset.v; FH.rerender(); };
FH.acts.exNav=(el)=>{ const E=FH.st.exam; E.i=Math.max(0,Math.min(E.qs.length-1,E.i+ +el.dataset.d)); FH.rerender(); };
FH.acts.exEnd=()=>{ const E=FH.st.exam; E.done=true; E.end=Date.now(); const sc=E.qs.filter((q,i)=>E.ans[i]===q.ans).length; histAdd('Practice exam', sc, E.qs.length); if(sc/E.qs.length>=0.8){ const a=FH.store.get('ach',{}); if(!a.exam) { a.exam=Date.now(); FH.store.set('ach',a); } } FH.rerender(); };
let exT=null; function exClock(){ clearInterval(exT); exT=setInterval(()=>{ const c=FH.$('#exClock'); const E=FH.st.exam; if(!c||!E||E.done) return clearInterval(exT); const s=Math.floor((Date.now()-E.start)/1000); c.textContent=Math.floor(s/60)+':'+pad(s%60); },1000); }
FH.acts.ckCourse=(el)=>{ FH.st.course=el.dataset.c; FH.rerender(); };
FH.changes.ckAns=(el)=>{ const A=FH.store.get('ckAns',{}); A[el.dataset.k]=el.value; FH.store.set('ckAns',A); FH.toast('Answer saved'); };
FH.changes.mq=(el)=>{ FH.st.mq=el.value; FH.rerender(); };
document.addEventListener('submit',(e)=>{ if(e.target.id!=='chatForm') return; e.preventDefault(); const q=new FormData(e.target).get('q').trim(); if(!q) return; FH.st.chat.push({who:'me', t:q}); FH.st.chat.push({who:'fh', hits:manualHits(q,3)}); FH.rerender(); });

/* ================= INSTRUCTOR PASSPORT ================= */
route('#/passport', (p, path) => { const g=need(path); if(g!==null) return g; FH._title='Instructor Passport';
  const P=FH.store.get('passport',{}); const since=FH.store.get('since')||(FH.store.set('since',Date.now()),Date.now());
  const done=Object.keys(FH.store.get('done',{})).length; const seqs=getSeqs().length; const hrs=KINDS.reduce((a,k)=>a+hoursBy(k),0); const ach=FH.store.get('ach',{});
  const partDone=courses().some(id=>FH.courses[id].allParts.some(pt=>pt.lessons.length&&pt.lessons.every(l=>FH.prog.done(id+':'+l.id))));
  const marks=[['First lesson completed',done>=1],['Ten lessons completed',done>=10],['A full module completed',partDone],['First class sequence built',seqs>=1],['Five sequences in the library',seqs>=5],['Ten hours of practice and observation',hrs>=10],['Practice exam passed at 80% or more',!!ach.exam],['First teaching goal reached',FH.store.get('goals',[]).some(g=>g.done)]];
  const st=(id)=>{ const pr=FH.prog.pct(id); return pr.p===100?'Lessons complete · awaiting confirmation':pr.p>0?'In progress · '+pr.p+'%':'Not started'; };
  return T(path, `<div class="wrap pp">
   <section class="pp__cover"><div class="pp__l"><p class="eyebrow">flowhouse education · Instructor Passport</p><h1 class="pp__name">${esc(FH.state.name||'Instructor')}</h1><p class="pp__meta">${esc(P.loc||'Location not set')} · Studying since ${new Date(since).toLocaleDateString(undefined,{month:'long',year:'numeric'})}</p>${P.bio?`<p class="mast__l">${esc(P.bio)}</p>`:''}</div>
    <div class="pp__no"><span class="eyebrow">No.</span><b class="tnum">FE-${String(since).slice(-6)}</b><small>Preview record</small></div></section>
   <div class="pp__grid">
    <section class="pps"><h2 class="pps__t">Trainings</h2>${courses().map(id=>`<div class="ppr"><span>${esc(FH.courses[id].name)}</span><small>${st(id)}</small></div>`).join('')}</section>
    <section class="pps"><h2 class="pps__t">Certificates</h2><p class="dempty">None issued yet.</p><p class="xs muted">Certificates are issued by Flowhouse after your final assessment. No accreditation or continuing-education credit is claimed.</p></section>
    <section class="pps"><h2 class="pps__t">Specialty qualifications</h2>${FH.phBox('Specialties will be defined by Flowhouse')}</section>
    <section class="pps"><h2 class="pps__t">Continuing education</h2><p class="dempty">Nothing yet.</p></section>
    <section class="pps"><h2 class="pps__t">Practice teaching hours</h2><div class="hrs">${KINDS.map(k=>`<div><b class="tnum">${hoursBy(k)}</b><span>${k}</span></div>`).join('')}</div><p class="xs muted mt-s">Logged by you. Trainer sign-off needs student records.</p></section>
    <section class="pps pps--wide"><h2 class="pps__t">Milestones</h2><ol class="marks">${marks.map(([t,ok],i)=>`<li class="${ok?'is-on':''}"><span class="tnum">${pad(i+1)}</span><p>${t}</p><small>${ok?'Reached':'—'}</small></li>`).join('')}</ol></section>
   </div>
   <section class="pps mt-l no-print"><h2 class="pps__t">Edit your profile</h2><form id="ppForm" class="ppf"><label class="ufield"><span>Name</span><input name="name" value="${esc(FH.state.name||'')}"></label><label class="ufield"><span>City and country</span><input name="loc" value="${esc(P.loc||'')}" placeholder="e.g. Rehoboth Beach, USA"></label><label class="ufield"><span>Methods you teach</span><input name="methods" value="${esc(P.methods||'')}"></label><label class="ufield ppf__w"><span>A line about you</span><input name="bio" value="${esc(P.bio||'')}"></label><button class="btn btn--sm" type="submit">Save profile</button></form></section>
   ${backupBar()}</div>`);
});
document.addEventListener('submit',(e)=>{ if(e.target.id!=='ppForm') return; e.preventDefault(); const f=Object.fromEntries(new FormData(e.target)); FH.store.set('passport',{loc:f.loc, methods:f.methods, bio:f.bio}); if(f.name.trim()) FH.setRole(FH.state.role, f.name.trim()); FH.rerender(); FH.toast('Profile saved'); });

/* builder is busy with keyboard shortcuts: Delete removes the selected movement */
document.addEventListener('keydown',(e)=>{ if(!FH.$('.bf')||!FH.bf.sel||/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) return; if(e.key==='Delete'||e.key==='Backspace'){ e.preventDefault(); FH.acts.bfDel({dataset:{u:FH.bf.sel}}); } });
})(window.FH);
/* "Add to Build Your Flow" from a movement page */
(function(FH){
FH.acts.addToFlow=(el)=>{ if(!FH.signedIn()){ location.hash='#/login?next='+encodeURIComponent('#/build'); return; }
  const m=FH.moveById[el.dataset.m]; const L=FH.store.get('seqs',[]); const ok=L.filter(s=>FH.classStructures[s.method].progs.includes(m.prog));
  const go=(id)=>{ FH.bf.id=id; FH.acts.closeModal(); const s=FH.store.get('seqs',[]).find(x=>x.id===id); const b=s.blocks.find(x=>!x.items.length)||s.blocks[s.blocks.length-1]; FH.bf.block=b.id; location.hash='#/build?id='+id; setTimeout(()=>FH.acts.bfAdd({dataset:{ref:el.dataset.m}}),60); };
  FH._atf=go; FH._atfRef=el.dataset.m;
  FH.modal(`<p class="eyebrow">Add to Build Your Flow</p><p class="h3 mt-s">${FH.esc(m.name)}</p><div class="mpick mt">${ok.map(s=>`<button data-act="atfGo" data-id="${s.id}"><b>${FH.esc(s.name)}</b><small>${FH.esc(FH.classStructures[s.method].name)}</small></button>`).join('')}<button data-act="atfNew" data-m="${m.prog}"><b>Start a new ${FH.esc(FH.methodName(m.prog))} class</b><small>Using the recommended structure</small></button></div>`); };
FH.acts.atfGo=(el)=>FH._atf(el.dataset.id);
FH.acts.atfNew=(el)=>{ const s=FH.newSeq(el.dataset.m); FH.putSeq(s); FH._atf(s.id); };
})(window.FH);
