/* Admin: production list, media library, review, users, versions, system */
(function(FH){
const {esc, route, tag} = FH;
const G=(path)=>FH.gate('admin', path);
const STAGE=['Not started','Scheduled','In progress','Done'];
const PUB=['Not filmed','Filmed','Editing','In review','Approved','Published'];
const PRI=['High','Medium','Low'];
const SCRIPT=['Not started','Drafted','Approved'];

/* the production list is generated from every lesson and every exercise */
FH.prodRows = () => {
  const ov=FH.store.get('prod',{}); const rows=[];
  Object.values(FH.courses).forEach(C=>C.allParts.forEach(pt=>pt.lessons.forEach(l=>{ const k=C.id+':'+l.id;
    rows.push(Object.assign({k, course:C.name, chapter:'Part '+pt.n+' · '+pt.title, lesson:l.code, title:l.title, type:'Lesson video', script:l.proposed?'Not started':'Drafted', duration:'', equipment:C.id==='flowformer'?'FlowFormer':'Barre, mat, light weights', photo:'Not started', film:'Not started', edit:'Not started', review:'Not started', pub:'Not filmed', notes:'', priority:pt.n<=3?'High':'Medium', href:'#/lesson/'+C.id+'/'+l.id}, ov[k]||{})); })));
  FH.moves.forEach(m=>{ const k='ex:'+m.prog+':'+m.id;
    rows.push(Object.assign({k, course:m.progName, chapter:'Movement Library · '+(m.section||m.category||''), lesson:m.code||'', title:m.name, type:'Exercise demonstration', script:'Drafted', duration:'', equipment:m.prog==='ff'?'FlowFormer'+(m.spring?' · '+m.spring:''):(m.props||[]).join?((m.props||[]).join(', ')||'Barre'):String(m.props||'Barre'), photo:m.photo?'Done':'Not started', film:'Not started', edit:'Not started', review:'Not started', pub:'Not filmed', notes:'', priority:'Medium', href:'#/ex/'+m.prog+'/'+m.id}, ov[k]||{})); });
  FH.studioVideos.forEach(v=>{ const k=v.id; rows.push(Object.assign({k, course:'The Teacher\u2019s Room', chapter:v.course, lesson:'', title:v.t, type:'Teaching Studio', script:'Not started', duration:'', equipment:'', photo:'Not started', film:'Not started', edit:'Not started', review:'Not started', pub:'Not filmed', notes:'', priority:'Low', href:'#/room/studio'}, ov[k]||{})); });
  return rows;
};
const FIELDS=[['script','Script',SCRIPT],['photo','Photography',STAGE],['film','Filming',STAGE],['edit','Editing',STAGE],['review','Review',STAGE],['pub','Publication',PUB],['priority','Priority',PRI]];
const sel=(k,f,opts,v)=>`<select class="select" style="padding:.3rem .4rem;font-size:.75rem" data-change="prodSet" data-k="${esc(k)}" data-f="${f}">${opts.map(o=>`<option ${o===v?'selected':''}>${o}</option>`).join('')}</select>`;

route('#/admin', (p, path) => { const g=G(path); if(g!==null) return g; FH._title='Admin';
  const rows=FH.prodRows(); const pub=rows.filter(r=>r.pub==='Published').length, film=rows.filter(r=>r.film==='Done').length;
  const L=Object.values(FH.courses).flatMap(C=>C.lessons.map(l=>FH.statusOf(C.id+':'+l.id, FH.defaultStatus(l))));
  const cnt=(s)=>L.filter(x=>x===s).length;
  const M=FH.media; const pend=M.filter(m=>/pending/i.test(m.review)).length;
  return FH.shell('#/admin', FH.ptitle('Admin','Overview<span class="dot">.</span>')+
   `<div class="grid g4"><div class="stat"><b>${rows.length}</b><span>videos to produce</span></div><div class="stat"><b>${film}</b><span>filmed</span></div><div class="stat"><b>${pub}</b><span>published</span></div><div class="stat"><b>${pend}</b><span>images awaiting review</span></div></div>
   <section class="lsec"><p class="eyebrow">Lesson status</p><div class="tbl-wrap mt-s"><table class="tbl"><tbody>${FH.STATUSES.map((s,i)=>`<tr><td><span class="statusdot s-${i}"></span> ${s}</td><td class="tnum">${cnt(s)}</td><td style="width:50%"><div class="bar"><i style="width:${L.length?cnt(s)/L.length*100:0}%"></i></div></td></tr>`).join('')}</tbody></table></div></section>
   <div class="grid g3">${[['#/admin/production','Production list','Your filming to-do list'],['#/admin/review','Content review','Statuses and proposed corrections'],['#/admin/media','Media library','Every image, its source and rights']].map(x=>`<a class="card" href="${x[0]}"><p class="h4">${x[1]}</p><p class="xs muted">${x[2]}</p></a>`).join('')}</div>`); });

route('#/admin/production', (p, path) => { const g=G(path); if(g!==null) return g; FH._title='Production list';
  const q=FH.query(); const all=FH.prodRows();
  const fc=q.course||'', fp=q.priority||'', fs=q.status||'', fq=(q.q||'').toLowerCase(), ft=q.type||'';
  const rows=all.filter(r=>(!fc||r.course===fc)&&(!fp||r.priority===fp)&&(!fs||r.pub===fs)&&(!ft||r.type===ft)&&(!fq||(r.k+' '+r.title+' '+r.chapter).toLowerCase().includes(fq)));
  const opt=(name,vals,cur,lab)=>`<div class="field"><label>${lab}</label><select class="select" data-change="prodFilter" data-f="${name}"><option value="">All</option>${vals.map(v=>`<option ${v===cur?'selected':''}>${esc(v)}</option>`).join('')}</select></div>`;
  const uniq=(f)=>[...new Set(all.map(r=>r[f]))];
  const shown=rows.slice(0, 200);
  return FH.shell('#/admin/production', FH.ptitle('Admin','Production list<span class="dot">.</span>', `<div class="row"><button class="btn btn--sm btn--ghost" data-act="prodCsv">Export CSV</button><button class="btn btn--sm btn--ghost" data-act="prodJson">Export JSON</button><label class="btn btn--sm btn--ghost">Import JSON<input type="file" accept="application/json" data-change="prodImport" hidden></label><button class="btn btn--sm btn--ghost" onclick="print()">Print</button></div>`)+
   `<p class="small muted">Every lesson, exercise and Teaching Studio video, generated from the courses. Changes are kept for this visit only until a database is connected. Export JSON before you leave and import it next time.</p>
   <div class="filters grid g4 mt" style="align-items:end"><div class="field"><label>Search</label><input class="input" value="${esc(q.q||'')}" data-change="prodFilter" data-f="q" placeholder="Title or code"></div>${opt('course',uniq('course'),fc,'Course')}${opt('type',uniq('type'),ft,'Type')}${opt('priority',PRI,fp,'Priority')}${opt('status',PUB,fs,'Publication status')}</div>
   <p class="xs muted mt">${rows.length} of ${all.length}${rows.length>200?' · showing the first 200, filter to narrow':''}</p>
   <div class="tbl-wrap mt-s"><table class="tbl tbl--prod" style="font-size:.78rem"><thead><tr><th>Course</th><th>Chapter</th><th>Lesson</th><th>Title</th><th>Type</th>${FIELDS.map(f=>`<th>${f[1]}</th>`).join('')}<th>Duration</th><th>Equipment</th><th>Notes</th></tr></thead><tbody>${shown.map(r=>`<tr><td>${esc(r.course)}</td><td>${esc(r.chapter)}</td><td class="num">${esc(r.lesson)}</td><td><a class="mlink" href="${r.href}">${esc(r.title)}</a></td><td>${esc(r.type)}</td>${FIELDS.map(f=>`<td>${sel(r.k,f[0],f[2],r[f[0]])}</td>`).join('')}<td><input class="input" style="padding:.3rem;font-size:.75rem;width:5rem" value="${esc(r.duration)}" placeholder="min" data-change="prodSet" data-k="${esc(r.k)}" data-f="duration"></td><td><input class="input" style="padding:.3rem;font-size:.75rem;min-width:9rem" value="${esc(r.equipment)}" data-change="prodSet" data-k="${esc(r.k)}" data-f="equipment"></td><td><input class="input" style="padding:.3rem;font-size:.75rem;min-width:10rem" value="${esc(r.notes)}" data-change="prodSet" data-k="${esc(r.k)}" data-f="notes"></td></tr>`).join('')}</tbody></table></div>`); });
FH.changes.prodFilter=(el)=>{ const q=FH.query(); q[el.dataset.f]=el.value; const s=Object.entries(q).filter(([k,v])=>v).map(([k,v])=>k+'='+encodeURIComponent(v)).join('&'); location.hash='#/admin/production'+(s?'?'+s:''); };
FH.changes.prodSet=(el)=>{ const o=FH.store.get('prod',{}); o[el.dataset.k]=Object.assign(o[el.dataset.k]||{}, {[el.dataset.f]:el.value}); FH.store.set('prod',o); FH.logVersion(el.dataset.k, 'Production · '+el.dataset.f+' → '+el.value); FH.toast('Saved'); };
const PCOLS=['course','chapter','lesson','title','type','script','duration','equipment','photo','film','edit','review','pub','priority','notes'];
FH.acts.prodCsv=()=>FH.download('flowhouse-production.csv', FH.csv([PCOLS,...FH.prodRows().map(r=>PCOLS.map(c=>r[c]))]),'text/csv');
FH.acts.prodJson=()=>FH.download('flowhouse-production.json', JSON.stringify(FH.store.get('prod',{}),null,2),'application/json');
FH.changes.prodImport=(el)=>{ const f=el.files[0]; if(!f) return; f.text().then(t=>{ try{ const o=JSON.parse(t); FH.store.set('prod', Object.assign(FH.store.get('prod',{}), o)); FH.toast('Imported'); FH.rerender(); }catch(e){ FH.toast('That file could not be read'); } }); };

route('#/admin/media', (p, path) => { const g=G(path); if(g!==null) return g; FH._title='Media library';
  const q=FH.query(); const M=FH.media.filter(m=>(!q.kind||m.kind===q.kind)&&(!q.source||m.source===q.source)&&(!q.review||m.review===q.review)&&(!q.q||(m.file+' '+m.use).toLowerCase().includes(q.q.toLowerCase())));
  const uniq=(f)=>[...new Set(FH.media.map(m=>m[f]))];
  const opt=(name,lab)=>`<div class="field"><label>${lab}</label><select class="select" data-change="mediaFilter" data-f="${name}"><option value="">All</option>${uniq(name).map(v=>`<option ${v===q[name]?'selected':''}>${esc(v)}</option>`).join('')}</select></div>`;
  return FH.shell('#/admin/media', FH.ptitle('Admin','Media library<span class="dot">.</span>', `<button class="btn btn--sm btn--ghost" data-act="mediaCsv">Export CSV</button>`)+
   `<p class="small muted">Every image on the site, with source, ownership and rights. If commercial-use rights cannot be verified, the asset is not published.</p>
   <div class="filters grid g4 mt" style="align-items:end"><div class="field"><label>Search</label><input class="input" value="${esc(q.q||'')}" data-change="mediaFilter" data-f="q"></div>${opt('kind','Kind')}${opt('source','Source')}${opt('review','Review')}</div><p class="xs muted mt">${M.length} of ${FH.media.length}</p>
   <div class="tbl-wrap mt-s"><table class="tbl" style="font-size:.78rem"><thead><tr><th></th><th>Name</th><th>Used on</th><th>Source</th><th>Owner</th><th>AI</th><th>License</th><th>Commercial</th><th>Attribution</th><th>Review</th><th>Publication</th><th>Replace</th></tr></thead><tbody>${M.slice(0,150).map(m=>`<tr><td><img src="${esc(m.file)}" alt="" loading="lazy" style="width:44px;height:44px;object-fit:cover"></td><td>${esc(m.name)}</td><td>${esc(m.use)}</td><td>${esc(m.source)}</td><td>${esc(m.owner)}</td><td>${esc(m.ai)}</td><td>${esc(m.license)}</td><td>${esc(m.commercial)}</td><td>${esc(m.attr)}</td><td>${esc(m.review)}</td><td>${esc(m.pub)}</td><td>${esc(m.repl)}</td></tr>`).join('')}</tbody></table></div>${M.length>150?'<p class="xs muted mt-s">Showing the first 150. Filter or export CSV for the full list.</p>':''}`); });
FH.changes.mediaFilter=(el)=>{ const q=FH.query(); q[el.dataset.f]=el.value; const s=Object.entries(q).filter(([k,v])=>v).map(([k,v])=>k+'='+encodeURIComponent(v)).join('&'); location.hash='#/admin/media'+(s?'?'+s:''); };
FH.acts.mediaCsv=()=>{ const C=['file','name','use','source','owner','ai','license','commercial','attr','review','pub','repl','kind']; FH.download('flowhouse-media-library.csv', FH.csv([C,...FH.media.map(m=>C.map(c=>m[c]))]),'text/csv'); };

route('#/admin/review', (p, path) => { const g=G(path); if(g!==null) return g; FH._title='Content review';
  const q=FH.query(); const fq=(q.q||'').toLowerCase();
  const L=Object.values(FH.courses).flatMap(C=>C.lessons.map(l=>({C,l,k:C.id+':'+l.id}))).filter(x=>!fq||(x.l.title+' '+x.l.code).toLowerCase().includes(fq));
  return FH.shell('#/admin/review', FH.ptitle('Admin','Content review<span class="dot">.</span>')+
   `<div class="note">Nothing in your methodology is changed silently. Lessons from the manuals start as Ready for review; proposed lessons start as Draft. Every status change is recorded in Versions.</div>
   <section class="lsec"><p class="eyebrow">Proposed corrections and items to verify · flowbarre manual</p>${FH.fbVerify.map(v=>`<div class="mblock"><h4>${esc(v.group)}</h4><div><p>${esc(v.t)}</p><p class="mt-s">${tag('proposed','Awaiting your decision')}</p></div></div>`).join('')}
   <div class="mblock"><h4>FlowFormer springs</h4><div><p>${FH.moves.filter(m=>m.prog==='ff'&&/confirm/i.test((m.raw&&m.raw.springNote)||m.spring||'')).map(m=>esc(m.name)).join(', ')||'None'}: the manual says \u201cspring setting to be confirmed.\u201d</p></div></div></section>
   <div class="field mt" style="max-width:360px"><label>Filter lessons</label><input class="input" value="${esc(q.q||'')}" data-change="reviewFilter"></div>
   <div class="tbl-wrap mt"><table class="tbl" style="font-size:.8rem"><thead><tr><th>Course</th><th>Code</th><th>Lesson</th><th>Source</th><th>Status</th></tr></thead><tbody>${L.map(({C,l,k})=>{const s=FH.statusOf(k,FH.defaultStatus(l)); return `<tr><td>${esc(C.name)}</td><td class="num">${esc(l.code)}</td><td><a class="mlink" href="#/lesson/${C.id}/${l.id}">${esc(l.title)}</a></td><td>${l.proposed?tag('proposed','Proposed draft'):l.library?tag('src','Library'):tag('src','Manual')}</td><td><span class="statusdot s-${FH.STATUSES.indexOf(s)}"></span><select class="select" style="padding:.3rem .4rem;font-size:.75rem;display:inline-block;width:auto" data-change="statusSet" data-k="${k}">${FH.STATUSES.map(o=>`<option ${o===s?'selected':''}>${o}</option>`).join('')}</select></td></tr>`;}).join('')}</tbody></table></div>`); });
FH.changes.reviewFilter=(el)=>{ location.hash='#/admin/review'+(el.value?'?q='+encodeURIComponent(el.value):''); };
FH.changes.statusSet=(el)=>{ FH.setStatus(el.dataset.k, el.value); FH.toast('Status: '+el.value); FH.rerender(); };

route('#/admin/users', (p, path) => { const g=G(path); if(g!==null) return g; FH._title='Users & roles';
  const perms=['portal','courses','library','anatomy','room','roomPreview','handbook','admin'];
  return FH.shell('#/admin/users', FH.ptitle('Admin','Users &amp; roles<span class="dot">.</span>')+`<div class="note note--proto">No user accounts exist yet. Inviting people, secure sign-in and enrollment records need an authentication backend (for example Supabase, Memberstack or a course platform). The roles below define what each person will see.</div>
   <div class="tbl-wrap mt"><table class="tbl"><thead><tr><th>Role</th>${perms.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${Object.entries(FH.roles).map(([k,r])=>`<tr><td><b>${esc(r.label)}</b></td>${perms.map(x=>`<td>${FH.can(x,k)?'●':'—'}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`); });

route('#/admin/versions', (p, path) => { const g=G(path); if(g!==null) return g; FH._title='Versions';
  const V=FH.store.get('versions',[]);
  return FH.shell('#/admin/versions', FH.ptitle('Admin','Versions<span class="dot">.</span>', V.length?`<button class="btn btn--sm btn--ghost" data-act="verCsv">Export CSV</button>`:'')+`<p class="small muted">A log of status and production changes made during this visit.</p>
   <div class="tbl-wrap mt"><table class="tbl" style="font-size:.8rem"><thead><tr><th>When</th><th>Item</th><th>Change</th><th>By</th></tr></thead><tbody>${V.map(v=>`<tr><td>${new Date(v.at).toLocaleString()}</td><td>${esc(v.key)}</td><td>${esc(v.change)}</td><td>${esc(v.by)}</td></tr>`).join('')||'<tr><td colspan="4" class="muted">No changes yet.</td></tr>'}</tbody></table></div>`); });
FH.acts.verCsv=()=>{ const V=FH.store.get('versions',[]); FH.download('flowhouse-versions.csv', FH.csv([['at','item','change','by'],...V.map(v=>[v.at,v.key,v.change,v.by])]),'text/csv'); };

route('#/admin/system', (p, path) => { const g=G(path); if(g!==null) return g; FH._title='System status';
  return FH.shell('#/admin/system', FH.ptitle('Admin','System status<span class="dot">.</span>')+FH.systemTable()); });
})(window.FH);
