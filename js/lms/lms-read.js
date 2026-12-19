/* Editorial reader for manual lessons (FlowFormer + flowbarre).
   The manual text was imported from print PDFs, where two-column layouts split
   headings and flattened lists. This only re-organizes the existing words for
   reading: nothing is added or reworded. */
(function(){
const A = FH.A;
const esc = s => String(s==null?'':s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const END = /[.!?:;”"’)\]…]$/;
const isLow = s => /^[a-z(]/.test(s||'');

/* 1. Re-join headings and sentences that the print layout split across lines. */
function merge(blocks){
  const out = [];
  (blocks||[]).forEach(b0 => {
    const b = {h:(b0.h||'').trim(), p:(b0.p||[]).map(x=>({k:x.k, t:x.t}))};
    const prev = out[out.length-1];
    if (prev && b.h && isLow(b.h)) {
      const last = prev.p[prev.p.length-1];
      prev.h = (prev.h ? prev.h+' ' : '') + b.h;
      if (last && !END.test(last.t.trim()) && b.p.length && last.k===b.p[0].k) { last.t = last.t.trim()+' '+b.p.shift().t.trim(); }
      prev.p.push(...b.p); return;
    }
    if (prev && !b.h && b.p.length) { prev.p.push(...b.p); return; }
    out.push(b);
  });
  out.forEach(b => b.p = b.p.filter(x => (x.t||'').trim()));
  // In the print layout a side label sits beside its text; the import put the
  // label after the text. Give trailing text back to the empty label that follows it.
  for (let k=1; k<out.length; k++) { const b = out[k], pr = out[k-1];
    if (b.h && !b.p.length && pr.p.length>1 && isRowish(pr)) { b.p = pr.p.splice(1); b.lab = true; } }
  // "Do not … / Do not …" written as two paragraphs of one list.
  out.forEach(b => { if (b.p.length>1 && b.p[0].k==='p' && b.p[1].k==='p') { const w = x => x.t.trim().split(/\s+/).slice(0,2).join(' ');
    if (w(b.p[0])===w(b.p[1]) && !/[.!?]\s/.test(b.p[0].t.trim())) { b.p[0].t = b.p[0].t.trim()+' '+b.p[1].t.trim(); b.p.splice(1,1); } } });
  return out;
}

const isRowish = b => b.h && b.h.length<=44 && b.p[0] && b.p[0].k==='p' && b.p[0].t.length<=280;

/* 2. Recognise list shapes inside a paragraph. */
const SEG = ['Lower Body — Right','Lower Body — Left','Right Obliques','Left Obliques','Core Opener','Center Core','Obliques','Upper Body','Core Closer','Cool Down','Warm Up','Warm-Up','Arrival','Mobility'];
const segRe = new RegExp('^(?:\\s*(?:'+SEG.map(s=>s.replace(/[—-]/g,'[—–-]')).join('|')+'))+\\s*$');
function seq(t){ if (!segRe.test(t)) return null; const r=[]; let s=t.trim();
  while (s) { const m = SEG.find(x => s.replace(/[–-]/g,'—').startsWith(x)); if (!m) return null; r.push(s.slice(0,m.length)); s = s.slice(m.length).trim(); }
  return r.length>=3 ? r : null; }
function dots(t){ const a = t.split(/\s+·\s+/); return a.length>=2 && a.every(x=>x.length<70) ? a : null; }
function sentences(t, listy){ const a = t.split(/(?<=[.!?])\s+(?=[A-Z“"(])/); if (a.length<3) return null;
  const max = Math.max(...a.map(x=>x.length)), avg = a.reduce((s,x)=>s+x.length,0)/a.length;
  return (listy ? (max<=200 && avg<=130) : (max<=120 && avg<=80)) ? a : null; }
const KEEP = /^(FlowFormer|Pilates|Method|Body|Core|Yin|Barre|flowbarre|I|Joseph|Clara|Contrology|P\.E\.A\.C\.E\.)$/;
function caps(t){ if (/[.!?]\s/.test(t) || t.length>420) return null; const w = t.replace(/[.]$/,'').split(' '); const r=[]; let cur=[];
  w.forEach((x,i) => { if (i && /^[A-Z][a-z]/.test(x) && !KEEP.test(x) && cur.length) { r.push(cur.join(' ')); cur=[]; } cur.push(x); }); if (cur.length) r.push(cur.join(' '));
  return r.length>=3 && r.every(x=>x.length<=60) ? r : null; }
const LISTY = /mistake|priorit|should|style|principle|cue|tip|avoid|signs|watch|remember|checklist|don|do\b|benefit|common|key|focus|safety|look for/i;

function para(x, ctx){
  const t = (x.t||'').trim();
  if (x.k==='quote') return `<blockquote class="ed-quote"><p>${esc(t)}</p></blockquote>`;
  if (x.k==='lead') return `<p class="ed-lead">${esc(t)}</p>`;
  let a;
  if ((a = seq(t))) return `<ol class="ed-seq">${a.map(s=>`<li>${esc(s)}</li>`).join('')}</ol>`;
  if ((a = dots(t))) return `<ul class="ed-tags">${a.map(s=>`<li>${esc(s)}</li>`).join('')}</ul>`;
  if (ctx.afterColon && (a = caps(t))) return `<ul class="ed-list">${a.map(s=>`<li>${esc(s)}</li>`).join('')}</ul>`;
  if ((a = sentences(t, LISTY.test(ctx.h||'')))) return `<ul class="ed-list">${a.map(s=>`<li>${esc(s)}</li>`).join('')}</ul>`;
  return `<p>${esc(t)}</p>`;
}
function paraRun(ps, h){ let colon=false; return ps.map(x => { const o = para(x, {h, afterColon:colon}); colon = /:$/.test((x.t||'').trim()); return o; }).join(''); }

/* 3. Shape blocks into sections, label groups and spec tables. */
const isRow = b => b.h && b.h.length<=44 && b.h.split(/\s+/).length<=7 && b.p.length>=1 && b.p[0].k==='p' && b.p[0].t.length<=280 && !/:$/.test(b.p[0].t.trim());

A.editorial = (blocks, o) => {
  const B = (o&&o.clean) ? (blocks||[]).map(b=>({h:b.h||'', p:(b.p||[]).filter(x=>x.t)})) : merge(blocks); let html = '', n = 0, i = 0;
  const table = (rows) => `<dl class="ed-spec">${rows.map(r=>`<div><dt>${esc(r.h)}</dt><dd>${paraRun([r.p[0]], r.h)}</dd></div>`).join('')}</dl>`;
  while (i < B.length) {
    const b = B[i];
    // a run of short label/value rows
    const run = []; let j = i, label = null, intro = '';
    if (b.lab && B[i+1] && isRow(B[i+1]) && B[i+2] && isRow(B[i+2]) && !B[i+2].lab) { label = b.h; intro = paraRun(b.p, b.h); j = i+1; }
    if (!b.p.length && b.h && B[i+1] && isRow(B[i+1]) && B[i+2] && isRow(B[i+2])) { label = b.h; j = i+1; }
    while (j < B.length && isRow(B[j]) && !(B[j].lab && run.length)) { run.push(B[j]); if (B[j].p.length>1) { j++; break; } j++; }
    if (run.length>=2 || (label && run.length)) {
      const tail = run[run.length-1].p.slice(1);
      html += `<section class="ed-grp">${label?`<h3 class="ed-k">${esc(label)}</h3>`:''}${intro?`<div class="ed-intro">${intro}</div>`:''}${table(run)}${tail.length?`<div class="ed-after">${paraRun(tail, label||'')}</div>`:''}</section>`;
      i = j; continue;
    }
    // statements printed one per line (self-assessment style): a checklist
    const isStmt = x => x && !x.p.length && /[.?]$/.test(x.h) && x.h.length>18;
    if (isStmt(b) || (!b.p.length && isStmt(B[i+1]) && isStmt(B[i+2]))) {
      let k = i, lab = null; if (!isStmt(b)) { lab = b.h; k++; } const items = [];
      while (isStmt(B[k])) items.push(B[k++].h);
      html += `<section class="ed-grp">${lab?`<h3 class="ed-k">${esc(lab)}</h3>`:''}<ul class="ed-check">${items.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></section>`;
      i = k; continue;
    }
    if (!b.p.length) { // stand-alone label introducing what follows
      if (b.h) html += `<h2 class="ed-h ed-h--part"><span>${String(++n).padStart(2,'0')}</span>${esc(b.h)}</h2>`; i++; continue; }
    html += `<section class="ed-sec">${b.h?`<h2 class="ed-h"><span>${String(++n).padStart(2,'0')}</span>${esc(b.h)}</h2>`:''}${paraRun(b.p, b.h)}</section>`;
    i++;
  }
  return `<div class="ed">${html}</div>`;
};
A.editorialFor = (src) => src==='ff' || src==='fb';
})();
