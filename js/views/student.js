/* Student area: simple navigation (Dec 2026).
   Three-plus-one tabs at the top (My Courses, Libraries, My Account, Help), no sidebar,
   and a My Courses page with one card per course. Admin pages keep the admin sidebar. */
(function(FH){
const {esc, route} = FH;
const LEARN = /^#\/(portal|course|lesson|library|ex|anatomy\/|muscle|room|admin|cert)/;
const isLearn = (p) => LEARN.test(p||'');
const G = (path) => FH.gate('portal', path);
const over = (pat, fn) => { const r = FH.routes.find(x => x.rx.test(pat)); if (r) r.fn = fn; else route(pat, fn); };
const D = (id) => (FH.site.divisions||[]).find(d=>d.id===id) || {};

/* which tab is current */
const tabOf = (p) => {
  if (/^#\/admin/.test(p)) return 'admin';
  if (/^#\/portal\/help/.test(p)) return 'help';
  if (/^#\/(library|ex|anatomy|muscle)|^#\/portal\/libraries/.test(p)) return 'lib';
  if (/^#\/portal\/./.test(p)) return 'acct';
  return 'courses';
};

/* ---------- header (learning area only) ---------- */
const siteHeader = FH.header;
FH.header = (route) => {
  if (!isLearn(route)) return siteHeader(route);
  const t = tabOf(route);
  const tabs = [['courses','#/portal','My Courses'],['lib','#/portal/libraries','Libraries'],['acct','#/portal/profile','My Account'],['help','#/portal/help','Help']];
  if (FH.can('admin')) tabs.push(['admin','#/admin','Admin']);
  const who = FH.state.name || (FH.roles[FH.state.role]||{}).label || '';
  return `<div class="proto-bar">Working preview. Sign-in, payments and records are not connected to a backend yet. <a href="#/system">What works today</a></div>
  <header class="hdr hdr--learn"><div class="hdr__row lhdr">
    <a href="#/portal" class="lockup" aria-label="My Courses">flowhouse <em>education</em><span class="dot">.</span></a>
    <nav class="ltabs" aria-label="Student">${tabs.map(([k,h,l])=>`<a href="${h}" ${t===k?'aria-current="page"':''}>${l}</a>`).join('')}</nav>
    <div class="lhdr__r"><span class="lhdr__who">${esc(who)}</span><a class="tlink" href="#/">Back to site</a></div>
  </div></header>`;
};

/* ---------- shell: no sidebar, except on admin pages ---------- */
const sideShell = FH.shell;
FH.shell = (route, inner) => {
  const p = (location.hash||'#/').split('?')[0];
  if (/^#\/admin/.test(p)) return sideShell(route, inner);
  return `<div class="shell shell--simple"><main class="main" id="main">${inner}</main></div>`;
};

/* ---------- small helpers ---------- */
const status = (d, n) => d>=n && n>0 ? ['Complete','is-done'] : d>0 ? ['In progress','is-on'] : ['Not started',''];
const courseCard = ({img, alt, title, sub, d, n, href, nextHref}) => {
  const [st, cls] = status(d, n); const pct = n ? Math.round(d/n*100) : 0;
  const btn = d>=n && n>0 ? 'Review' : d>0 ? 'Continue' : 'Start';
  return `<article class="mc">
    <a class="mc__img" href="${nextHref||href}"><img src="${esc(img)}" alt="${esc(alt||'')}" loading="lazy"><span class="mc__st ${cls}">${st}</span></a>
    <div class="mc__b"><h2 class="mc__t">${esc(title)}</h2><p class="mc__s">${esc(sub)}</p>
      <div class="mc__p"><div class="bar"><i style="width:${pct}%"></i></div><span>${d} of ${n} lessons</span></div></div>
    <a class="mc__btn" href="${nextHref||href}">${btn}</a>
  </article>`;
};

/* ---------- My Courses ---------- */
over('#/portal', (p, path) => { const g=G(path); if(g!==null) return g; FH._title='My Courses';
  const cards = [];
  if (FH.can('courses')) {
    if (FH.cert && FH.cert.modules && FH.cs) {
      const r = FH.cs.get(); const L = FH.cert.lessons || [];
      const done = L.filter(l => r.done[l.id] || ((r.credits||{}).mods||{})[l.mod.n]).length;
      const nx = L.find(l => !(r.done[l.id] || ((r.credits||{}).mods||{})[l.mod.n]));
      cards.push(courseCard({img:'img/training/photo-2.jpg', alt:'The founding flowbarre cohort at the barre', title:'flowbarre 100-hour certification', sub:'Certification · '+FH.cert.modules.length+' modules', d:done, n:L.length, href:'#/cert', nextHref: done ? (nx?'#/cert/l/'+nx.id:'#/cert') : '#/cert'}));
    }
    [['flowformer','FlowFormer Instructor Training'],['reformer-yin','Reformer Yin Teacher Training']].forEach(([id,title]) => {
      const C = FH.courses[id]; if (!C) return; const pr = FH.prog.pct(id);
      const CI={flowformer:['img/photo/tezza-4228.jpg','A class working on the FlowFormers at Flowhouse'],'reformer-yin':['img/photo/workout-hero.jpg','A slow, supported stretch on the FlowFormer']}[id]||[D(id).img||'',D(id).imgAlt||''];
      cards.push(courseCard({img:CI[0], alt:CI[1], title, sub:'Instructor training · '+C.lessons.length+' lessons', d:pr.d, n:pr.n, href:'#/course/'+id}));
    });
  }
  const last = FH.store.get('last',''); const LL = FH.lessonById && FH.lessonById[last];
  const ann = (FH.announcements||[])[0];
  return FH.shell('#/portal', `<div class="mcx">
    <div class="mcx__main">
      <h1 class="mcx__h">My Courses</h1>
      ${LL?`<a class="mc-resume" href="#/lesson/${LL.course}/${LL.id}"><span><small>Pick up where you left off</small><b>${esc(LL.title)}</b></span><span class="mc-resume__go">Resume \u2192</span></a>`:''}
      ${cards.length?`<div class="mc-grid">${cards.join('')}</div>`:`<p class="body">Your account gives you the libraries and reference. Courses appear here when you enroll.</p>`}
    </div>
    <aside class="mcx__side">
      <div class="mcx__box"><h3>Libraries</h3><p>Every exercise and every muscle, in one place.</p>
        <a class="mcx__row" href="#/library">Movement Library <span>\u2192</span></a><a class="mcx__row" href="#/anatomy/home">Anatomy Library <span>\u2192</span></a></div>
      ${ann?`<div class="mcx__box"><h3>Latest news</h3><p class="xs muted">${esc(ann.at)}</p><p><b>${esc(ann.t)}</b></p><a class="mcx__row" href="#/portal/announcements">All announcements <span>\u2192</span></a></div>`:''}
      <div class="mcx__box"><h3>Need help?</h3><p>Answers to common questions about lessons, logs and your certificate.</p><a class="mcx__row" href="#/portal/help">Help <span>\u2192</span></a></div>
    </aside>
  </div>`);
});

/* ---------- Libraries hub ---------- */
over('#/portal/libraries', (p, path) => { const g=G(path); if(g!==null) return g; FH._title='Libraries';
  const big = (h,img,t,d) => `<a class="lib-c" href="${h}"><figure><img src="${img}" alt="" loading="lazy"></figure><div><h2>${t}</h2><p>${d}</p><span class="mc__btn">Open</span></div></a>`;
  return FH.shell(path, `<h1 class="mcx__h">Libraries</h1>
    <div class="lib-g">${big('#/library','img/photo/tezza-4146.jpg','Movement Library',(FH.moves||[]).length+' exercises with setup, cues and modifications.')}${big('#/anatomy/home','img/anat/map-muscles.jpg','Anatomy Library','15 chapters, body maps and muscle profiles.')}</div>
    <p class="eyebrow mt-l">Study tools</p>
    <div class="lib-tools">${[['#/anatomy/glossary','Glossary'],['#/anatomy/flashcards','Flashcards'],['#/anatomy/quiz','Quizzes & exams']].map(([h,t])=>`<a href="${h}">${t} <span>\u2192</span></a>`).join('')}</div>`);
});

/* ---------- My Account: profile + your work + preview role ---------- */
const prof = FH.routes.find(r => r.rx.test('#/portal/profile'));
if (prof) { const o = prof.fn; prof.fn = (p, path) => { const h = o(p, path); if (!h) return h; FH._title='My Account';
  const work = [['#/portal/progress','Progress'],['#/portal/notes','Notes'],['#/portal/bookmarks','Saved'],['#/portal/assessments','Assessments'],['#/portal/logs','Observation & teaching logs'],['#/portal/feedback','Instructor feedback'],['#/portal/certificates','Certificates'],['#/portal/downloads','Manuals & downloads'],['#/portal/workshops','Workshops'],['#/portal/announcements','Announcements']];
  const r = FH.state.role;
  const extra = `<div class="acct mt-l"><div class="mcx__box"><h3>Your work</h3>${work.map(([h,t])=>`<a class="mcx__row" href="${h}">${t} <span>\u2192</span></a>`).join('')}</div>
    <div class="mcx__box"><h3>Preview</h3><label class="lbl" for="roleSel2">Preview as</label><select id="roleSel2" class="select mt-s" data-change="role">${Object.entries(FH.roles).filter(([k])=>k!=='visitor').map(([k,v])=>`<option value="${k}" ${k===r?'selected':''}>${v.label}</option>`).join('')}</select><p class="xs muted mt-s">${FH.saveNote||''}.</p><button class="btn btn--sm btn--ghost mt" data-act="signout">Sign out</button></div></div>`;
  return h.replace('</main></div>', extra + '</main></div>').replace(/<p class="eyebrow">My work<\/p><h1 class="mt-s">Profile/, '<p class="eyebrow">My Account</p><h1 class="mt-s">My Account');
}; }

/* ---------- Help ---------- */
over('#/portal/help', (p, path) => { const g=G(path); if(g!==null) return g; FH._title='Help';
  const qs = [
    ['Where do I start?','Open My Courses and press Start on your course. Lessons are in order, and the button always takes you to the next one.'],
    ['How do I find an exercise or a muscle?','Use Libraries. The Movement Library has every exercise; the Anatomy Library has the body maps and muscle profiles.'],
    ['Where are my logs, notes and certificate?','In My Account, under Your work.'],
    ['Is my progress saved?','In this preview, progress is saved in this browser only. Accounts and syncing come with the backend.']
  ];
  return FH.shell(path, `<h1 class="mcx__h">Help</h1><div class="help">${qs.map(([q,a])=>`<details class="help__i"><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>
    <p class="small muted mt">More answers in <a class="tlink" href="#/faq">Questions</a> and <a class="tlink" href="#/system">What works today</a>.</p>`);
});

})(window.FH);
