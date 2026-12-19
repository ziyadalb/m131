'use strict';
{
/* Engine for the study site: chapter 9 (equivalence relations), chapter 10 (functions) and chapter 11 (cardinalities).
   Each chapter has a content file (content.js sets window.CH9, c10.js window.CH10, c11.js window.CH11: META, PLAN, TEST,
   SHEET, INFO) and one file per lesson (lesson0.js ... lesson6.js, c10l0.js ... c10l6.js, c11l0.js ... c11l5.js) that
   sets LESSONS[n] = { steps: [...] }; x9.js, x10.js and x11.js add each chapter's exam track (SOLS, EXAMS).
   Chapter 9 keeps its old links (#plan, #lesson-3) and its saved progress; chapter 10 uses #c10-plan, #c10-lesson-3,
   chapter 11 #c11-plan, #c11-lesson-3.
   Bidi rule: Arabic strings mark every number, English word or symbol with backticks;
   ar() turns each marked piece into an isolated LTR <bdi>. English blocks are separate LTR boxes.
   Two ways to practise, chosen per chapter («التمارين: اكتب بيدك / اختر من خيارات»):
   choice mode (c) is the original; write mode (x) hides the options of choice, multi, props, fill and order parts:
   you write the answer on paper, press «قارن», then grade yourself (صح / ناقص / غلط). Each mode keeps its own progress:
   the choice store stays under key, the write store under key + '-x'. Chapters 9 and 11 start in write mode (xm). */
const CHS = [
  { n: 9, D: window.CH9, key: 'm131-ch09-v2', pre: '', xm: 1 },
  { n: 10, D: window.CH10, key: 'm131-ch10-v1', pre: 'c10-', shuf: 1 },
  { n: 11, D: window.CH11, key: 'm131-ch11-v1', pre: 'c11-', xm: 1, shuf: 1 }
].filter(c => c.D);
const LASTKEY = 'm131-last-ch';
let CH = CHS[0], D = CH.D, KEY = CH.key, PRE = CH.pre, SHUF = !!CH.shuf, XM = false;
let PARTS = {}, WK = {}, IT = {};
const H = v => '#' + PRE + v;
const PROPN = ['انعكاسية', 'تناظرية', 'متعدية'];
const PN = {
  rel: [['انعكاسية', 'Reflexive', 'الانعكاسية'], ['تناظرية', 'Symmetric', 'التناظر'], ['متعدية', 'Transitive', 'التعدي']],
  fn: [['متباينة', 'one-to-one', 'التباين'], ['شاملة', 'onto', 'الشمول']]
};
const pnOf = p => (Array.isArray(p.pn) ? p.pn : PN[p.pn || 'rel']);
const NEEDCHK = new Set(['props', 'builder', 'multi', 'num', 'fill', 'order', 'groups', 'fmap']);
const CLEAR = new Set(['builder', 'order', 'groups', 'fmap']);
/* write mode: these widgets become 'xw' (write, compare, grade yourself); the auto-checked ones keep their check
   and gain «ما عرفت، اعرض الجواب» */
const CONV = new Set(['choice', 'multi', 'props', 'fill', 'order']);
const AUTO = new Set(['num', 'builder', 'groups', 'fmap']);
const wOf = P => (XM && CONV.has(P.p.w) ? 'xw' : P.p.w);
/* in write mode a proof is written, not completed or arranged: «كمّل البرهان» and «رتّب البرهان» read «اكتب البرهان» */
const PROOFW = p => p.w === 'fill' || p.w === 'order';
const toWrite = (s, parts) => (XM && s && parts.some(PROOFW) ? s.replace(/(^|[\s`(])(كمّل|رتّب)/g, '$1اكتب') : s);
const KIND = { idea: 'فكرة', check: 'جرّب', method: 'طريقة الحل', worked: 'مثال محلول', try: 'تمارين', book: 'تمارين الكتاب', exam: 'من الاختبارات السابقة', gen: 'تمرين بلا نهاية', sum: 'الخلاصة' };

const DEF = () => ({
  v: 2, done: {}, ws: {}, wk: {}, rev: {}, gen: {}, plan: { t0: 0 },
  test: { a: {}, sub: false, t0: 0 },
  hero: { n: 3, pick: null },
  zn: { n: 6, op: '·', cell: null }
});
let S = DEF();
let view = '';
function useCh(c) {
  CH = c; D = c.D; PRE = c.pre; SHUF = !!c.shuf; PARTS = c.PARTS; WK = c.WK; IT = c.IT;
  XM = c.mode === 'x'; KEY = c.key + (XM ? '-x' : '');
  if (XM && !c.SX) c.SX = seedX(c);
  S = XM ? c.SX : c.SC;
}
const withCh = (c, f) => { const keep = CH; useCh(c); try { return f(); } finally { useCh(keep); } };
const INFO = () => D.INFO || {};
let timerId = 0;
let UID = 0;

/* ---------- text helpers ---------- */
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const NUMRE = /^[0-9.,:/ −-]+$/;
function chip(h) {
  const cls = NUMRE.test(h) ? 'm num' : 'm';
  const nw = h.length <= 18 ? ' nw' : '';
  return `<bdi class="${cls}${nw}" dir="ltr">${h}</bdi>`;
}
function ar(s) {
  return esc(s).replace(/`([^`]+)`/g, (_, x) => chip(x)).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
}
const en = s => esc(s).replace(/([(\[])([^()[\]\s,]{1,12}), ([^()[\]\s,]{1,12})([)\]])/g, '$1$2,\u00a0$3$4').replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
const m = x => chip(esc(String(x)));
const plain = s => String(s).replace(/`/g, '').replace(/\*\*/g, '');
const fmtN = x => (x < 0 ? '−' + (-x) : String(x));
const mod = (a, n) => ((a % n) + n) % n;
const range = (a, b) => { const r = []; for (let i = a; i <= b; i++) r.push(i); return r; };
const SUBD = '₀₁₂₃₄₅₆₇₈₉';
const subN = n => String(n).split('').map(d => SUBD[+d]).join('');
const fmtS = x => String(Math.round(x * 10) / 10);
const f1 = v => Math.round(v * 10) / 10;


/* ---------- storage ---------- */
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* storage blocked: keep going */ } }
function load(key) { try { const r = localStorage.getItem(key); return r ? JSON.parse(r) : null; } catch (e) { return null; } }
const isObj = x => !!x && typeof x === 'object' && !Array.isArray(x);
function restore(o) {
  const s = DEF();
  if (!isObj(o) || o.v !== 2) return s;
  for (const k of ['done', 'ws', 'wk', 'rev', 'gen']) if (isObj(o[k])) s[k] = o[k];
  if (isObj(o.plan)) s.plan.t0 = +o.plan.t0 || 0;
  if (isObj(o.test)) {
    if (isObj(o.test.a)) s.test.a = o.test.a;
    s.test.sub = !!o.test.sub;
    s.test.t0 = +o.test.t0 || 0;
  }
  if (isObj(o.hero)) {
    if ([2, 3, 4, 5, 6].includes(o.hero.n)) s.hero.n = o.hero.n;
    s.hero.pick = Number.isInteger(o.hero.pick) ? o.hero.pick : null;
  }
  if (isObj(o.zn)) {
    if (o.zn.n >= 2 && o.zn.n <= 12) s.zn.n = o.zn.n;
    if (o.zn.op === '+' || o.zn.op === '·') s.zn.op = o.zn.op;
    s.zn.cell = Array.isArray(o.zn.cell) ? o.zn.cell : null;
  }
  return s;
}
/* the write-mode store starts from the choice store's reading place (lessons stay open as far as you got);
   exercises, worked examples, random practice and the mock test start fresh */
function seedX(c) {
  const s = DEF(), o = c.SC || DEF();
  s.rev = { ...o.rev };
  s.plan.t0 = o.plan.t0;
  s.hero = { ...o.hero };
  s.zn = { ...o.zn };
  return s;
}
const MODEKEY = c => c.key + '-mode';
function loadMode(c) {
  let v = null;
  try { v = localStorage.getItem(MODEKEY(c)); } catch (e) { /* storage blocked */ }
  return v === 'x' || v === 'c' ? v : c.xm ? 'x' : 'c';
}

/* ---------- index (runs once per chapter, with that chapter selected) ---------- */
const LES = n => D.LESSONS[n] || null;
const LOADED = () => D.META.map(M => LES(M.n)).filter(Boolean);
const LISTK = new Set(['try', 'book', 'exam']);
const stepItems = stp => (stp.k === 'check' ? [stp] : LISTK.has(stp.k) ? stp.items : []);
function index() {
  const SO = D.SOLS || {};
  D.LESSONS.forEach((L, n) => {
    if (!L) return;
    Object.assign(L, D.META[n]);
    L.steps.forEach((stp, si) => {
      stp.si = si;
      if (stp.k === 'worked') { stp.uid = n + '.' + stp.id; WK[stp.uid] = stp; }
      stepItems(stp).forEach(x => {
        x.uid = n + '.' + x.id;
        x.ex = stp.k === 'exam';
        x.opt = !!stp.opt;
        IT[x.uid] = x;
        if (!x.parts) x.parts = [x.p];
        /* solutions written as in the exam (x9.js, x10.js): a lone self part takes it as its model, any other item as its sol */
        const so = SO[x.uid];
        if (so && x.parts.length === 1 && x.parts[0].w === 'self') x.parts[0].model = so;
        else if (so) x.sol = so;
        x.parts.forEach((p, i) => { PARTS[x.uid + '.' + i] = { x, p, i, mode: 'p', k: x.uid + '.' + i }; });
      });
    });
  });
  D.TEST.forEach(x => { x.uid = x.id; x.parts.forEach((p, i) => { PARTS[x.id + '.' + i] = { x, p, i, mode: 'x', k: x.id + '.' + i }; }); });
}
const boxOf = P => (P.mode === 'x' ? S.test.a : S.ws);
function st(k) {
  const P = PARTS[k], w = wOf(P), box = boxOf(P);
  let s = box[k];
  if (!s || s.w !== w) { s = W[w].init(P.p); s.w = w; box[k] = s; }
  return s;
}
/* the saved state of a part in the current mode, without creating one */
const raw = k => { const P = PARTS[k], s = boxOf(P)[k]; return s && s.w === wOf(P) ? s : null; };
function markDone(k) {
  const P = PARTS[k];
  if (P.mode === 'p') S.done[k] = 1;
  else if (P.mode === 'g') { const g = gst(P.x.gen); if (!g.solved) { g.solved = 1; g.right++; } }
}
function unDone(k) { if (PARTS[k].mode === 'p') delete S.done[k]; }
const itemDone = x => x.parts.every((_, i) => S.done[x.uid + '.' + i]);
/* write mode: a part is "open" once its answer may be seen (solved, compared or given up);
   it is "to review" when you graded it below full marks, gave up, or revealed the answer of an auto-checked part */
function partOpen(k) {
  if (S.done[k]) return true;
  const s = raw(k);
  if (!s) return false;
  if (s.w === 'xw') return !!s.sh;
  if (s.w === 'self') return !!s.open;
  return !!s.rv || (PARTS[k].mode === 'g' && !!s.fb && !!s.fb.ok);
}
function partRev(k) {
  const s = raw(k);
  if (!s || S.done[k]) return false;
  return s.w === 'xw' ? !!s.sh && s.g != null && s.g < 1 : !!s.rv;
}
const itemRev = x => XM && !itemDone(x) && x.parts.some((_, i) => partRev(x.uid + '.' + i));
const solOn = x => !XM || x.parts.every((_, i) => partOpen(x.uid + '.' + i));
const revOf = L => Math.min(Math.max(S.rev[L.n] || 1, 1), L.steps.length);
function lessonStats(L) {
  let q = 0, qd = 0, e = 0, ed = 0, r = 0;
  L.steps.forEach(stp => !stp.opt && stepItems(stp).forEach(x => {
    const d = itemDone(x);
    if (!d && itemRev(x)) r++;
    if (x.ex) { e++; if (d) ed++; } else { q++; if (d) qd++; }
  }));
  const tot = L.steps.length, rev = revOf(L);
  return { tot, rev, q, qd, e, ed, r, pct: Math.round(100 * rev / tot), fin: rev >= tot };
}

/* ---------- blocks ---------- */
function blocks(arr) { return (arr || []).map(block).join(''); }
function block(b) {
  if (typeof b === 'string') return `<p>${ar(b)}</p>`;
  if (b.a != null) return `<p>${ar(b.a)}</p>`;
  if (b.e != null) return `<div class="en" dir="ltr" lang="en">${en(b.e)}</div>`;
  if (b.hl != null) return `<p class="hl">${ar(b.hl)}</p>`;
  if (b.note != null) return `<p class="note">${ar(b.note)}</p>`;
  if (b.t) return mtable(b.t);
  if (b.ul) return `<ul class="ul">${b.ul.map(x => `<li>${ar(x)}</li>`).join('')}</ul>`;
  if (b.ol) return `<ol class="ol">${b.ol.map(x => `<li>${ar(x)}</li>`).join('')}</ol>`;
  if (b.say) return sayTable(b.say);
  if (b.pic) return figure(b.pic);
  if (b.st) return stHTML(b.st);
  return '';
}
/* a solution written as in the exam: each English line you write, with the Arabic reason under it */
function stHTML(rows) {
  return `<ol class="stl">${rows.map(([th, wr]) => `<li>${wr ? `<div class="en paper" dir="ltr" lang="en">${en(wr)}</div>` : ''}${th ? `<p class="sth">${ar(th)}</p>` : ''}</li>`).join('')}</ol>`;
}
function mtable(t) {
  const head = `<tr>${t.head.map(c => `<th scope="col">${esc(c)}</th>`).join('')}</tr>`;
  const body = t.rows.map(r => `<tr>${r.map((c, i) => (i ? `<td>${esc(c)}</td>` : `<th scope="row">${esc(c)}</th>`)).join('')}</tr>`).join('');
  return `<div class="tw" dir="ltr"><table class="mt"><thead>${head}</thead><tbody>${body}</tbody></table></div>`;
}
function sayTable(rows) {
  const body = rows.map(([s, r, a]) => `<tr><td class="sym">${m(s)}<span class="rd" dir="ltr" lang="en">${esc(r)}</span></td><td>${ar(a)}</td></tr>`).join('');
  return `<div class="tw"><table class="say"><thead><tr><th scope="col">الرمز وكيف ينقرا</th><th scope="col">معناه</th></tr></thead><tbody>${body}</tbody></table></div>`;
}

/* ---------- pictures ---------- */
function marker(id, cls) {
  return `<marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" ${cls ? `class="${cls}"` : 'fill="currentColor"'}/></marker>`;
}
function sortPairs(set, arr) {
  const ix = v => set.indexOf(v);
  return arr.slice().sort((p, q) => {
    const [a, b] = p.split(','), [c, d] = q.split(',');
    return ix(a) - ix(c) || ix(b) - ix(d);
  });
}
function setTxt(set, arr) {
  if (!arr.length) return '∅';
  return '{' + sortPairs(set, arr).map(p => '(' + p.split(',').join(',\u00a0') + ')').join(', ') + '}';
}
function relSvg(set, pairs, o = {}) {
  set = set.map(String);
  const id = 'ah' + (++UID), idh = id + 'h';
  const n = set.length, Wd = 260, Ht = 240, cx = Wd / 2, cy = Ht / 2;
  const rad = n <= 2 ? 70 : n <= 4 ? 74 : 84;
  const start = n === 2 ? 180 : n === 4 ? -135 : -90;
  const pos = {};
  set.forEach((v, i) => {
    const a = (start + 360 * i / n) * Math.PI / 180;
    pos[v] = [cx + rad * Math.cos(a), cy + rad * Math.sin(a)];
  });
  const R = new Set(pairs), hl = new Set(o.hl || []);
  const r = 16;
  let loops = '', edges = '';
  for (const pr of pairs) {
    const [x, y] = pr.split(',');
    if (!pos[x] || !pos[y]) continue;
    const [x1, y1] = pos[x];
    if (x === y) {
      let dx = x1 - cx, dy = y1 - cy;
      const L = Math.hypot(dx, dy) || 1;
      dx /= L; dy /= L;
      if (n === 1) { dx = 0; dy = -1; }
      loops += `<circle class="lp" cx="${f1(x1 + dx * (r + 9))}" cy="${f1(y1 + dy * (r + 9))}" r="10"/>`;
      continue;
    }
    const [x2, y2] = pos[y];
    const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy);
    const off = R.has(y + ',' + x) ? 24 : 0;
    const qx = (x1 + x2) / 2 - dy / L * off, qy = (y1 + y2) / 2 + dx / L * off;
    const u1x = qx - x1, u1y = qy - y1, l1 = Math.hypot(u1x, u1y);
    const u2x = qx - x2, u2y = qy - y2, l2 = Math.hypot(u2x, u2y);
    const sx = x1 + u1x / l1 * (r + 1), sy = y1 + u1y / l1 * (r + 1);
    const ex = x2 + u2x / l2 * (r + 3), ey = y2 + u2y / l2 * (r + 3);
    const h = hl.has(pr);
    edges += `<path class="ed${h ? ' hl' : ''}" d="M${f1(sx)},${f1(sy)} Q${f1(qx)},${f1(qy)} ${f1(ex)},${f1(ey)}" marker-end="url(#${h ? idh : id})"/>`;
  }
  const nodes = set.map(v => `<g class="nd"><circle cx="${f1(pos[v][0])}" cy="${f1(pos[v][1])}" r="${r}"/><text x="${f1(pos[v][0])}" y="${f1(pos[v][1])}" text-anchor="middle" dominant-baseline="central">${esc(v)}</text></g>`).join('');
  const label = o.label || ('رسم أسهم للعلاقة R = ' + setTxt(set, pairs));
  return `<svg class="pic" viewBox="0 0 ${Wd} ${Ht}" role="img" aria-label="${esc(label)}"><defs>${marker(id)}${marker(idh, 'ahh')}</defs>${loops}${edges}${nodes}</svg>`;
}
function bipSvg(p) {
  const id = 'ah' + (++UID), gap = 44, r = 15, xa = 70, xb = 230;
  const rows = Math.max(p.A.length, p.B.length);
  const mid = 60 + gap * (rows - 1) / 2;
  const Ht = mid * 2 + 4;
  const pa = {}, pb = {};
  p.A.forEach((v, i) => { pa[v] = [xa, mid + (i - (p.A.length - 1) / 2) * gap]; });
  p.B.forEach((v, i) => { pb[v] = [xb, mid + (i - (p.B.length - 1) / 2) * gap]; });
  const ryA = gap * (p.A.length - 1) / 2 + 30, ryB = gap * (p.B.length - 1) / 2 + 30;
  let h = `<ellipse class="set" cx="${xa}" cy="${mid}" rx="40" ry="${ryA}"/><ellipse class="set" cx="${xb}" cy="${mid}" rx="40" ry="${ryB}"/>`;
  h += `<text class="lab" x="${xa}" y="${f1(mid - ryA - 8)}" text-anchor="middle">A</text><text class="lab" x="${xb}" y="${f1(mid - ryB - 8)}" text-anchor="middle">B</text>`;
  for (const [x, y] of p.R) {
    const [x1, y1] = pa[x], [x2, y2] = pb[y];
    const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
    h += `<path class="ed" d="M${f1(x1 + ux * (r + 1))},${f1(y1 + uy * (r + 1))} L${f1(x2 - ux * (r + 3))},${f1(y2 - uy * (r + 3))}" marker-end="url(#${id})"/>`;
  }
  for (const v of Object.keys(pa).concat(Object.keys(pb))) {
    const [x, y] = pa[v] || pb[v];
    h += `<g class="nd"><circle cx="${x}" cy="${f1(y)}" r="${r}"/><text x="${x}" y="${f1(y)}" text-anchor="middle" dominant-baseline="central">${esc(v)}</text></g>`;
  }
  const lab = 'أسهم من A إلى B: ' + p.R.map(([x, y]) => `(${x}, ${y})`).join(', ');
  return `<svg class="pic" viewBox="0 0 300 ${f1(Ht + 10)}" role="img" aria-label="${esc(lab)}"><defs>${marker(id)}</defs>${h}</svg>`;
}
/* functions as arrow diagrams: cols = sets left to right, maps[j] = arrows from cols[j] to cols[j + 1],
   names = set names, fl = function names, hot[j] = highlighted elements (an arrow is highlighted when both ends are) */
function fnSvg(o) {
  const cols = o.cols.map(c => c.map(String)), nc = cols.length;
  const names = o.names || ['A', 'B', 'C'].slice(0, nc), fl = o.fl || (nc === 3 ? ['f', 'g'] : ['f']);
  const hot = (o.hot || []).map(c => new Set((c || []).map(String)));
  const isHot = (j, v) => !!hot[j] && hot[j].has(v);
  const bad = (o.bad || []).map(c => new Set((c || []).map(String)));
  const isBad = (j, v) => !!bad[j] && bad[j].has(v);
  const id = 'ah' + (++UID), idh = id + 'h', idb = id + 'b', gap = 44, r = 15, dx = 150;
  const xs = cols.map((_, j) => 70 + j * dx);
  const rows = Math.max(...cols.map(c => c.length), 1);
  const mid = 64 + gap * (rows - 1) / 2, Ht = mid * 2 + 4;
  const pos = cols.map((c, j) => { const o2 = {}; c.forEach((v, i) => { o2[v] = [xs[j], mid + (i - (c.length - 1) / 2) * gap]; }); return o2; });
  let h = '';
  cols.forEach((c, j) => {
    const ry = gap * (Math.max(c.length, 1) - 1) / 2 + 30;
    h += `<ellipse class="set" cx="${xs[j]}" cy="${f1(mid)}" rx="40" ry="${f1(ry)}"/><text class="lab" x="${xs[j]}" y="${f1(mid - ry - 8)}" text-anchor="middle">${esc(names[j] || '')}</text>`;
  });
  fl.forEach((nm, j) => { if (j < nc - 1) h += `<text class="fnl" x="${f1((xs[j] + xs[j + 1]) / 2)}" y="20" text-anchor="middle">${esc(nm)}</text>`; });
  (o.maps || []).forEach((mp, j) => {
    for (const [a, b] of mp) {
      const p1 = pos[j] && pos[j][String(a)], p2 = pos[j + 1] && pos[j + 1][String(b)];
      if (!p1 || !p2) continue;
      const [x1, y1] = p1, [x2, y2] = p2, ddx = x2 - x1, ddy = y2 - y1, L = Math.hypot(ddx, ddy), ux = ddx / L, uy = ddy / L;
      const hl = isHot(j, String(a)) && isHot(j + 1, String(b)), bd = !hl && isBad(j, String(a)) && isBad(j + 1, String(b));
      h += `<path class="ed${hl ? ' hl' : ''}${bd ? ' bd' : ''}" d="M${f1(x1 + ux * (r + 1))},${f1(y1 + uy * (r + 1))} L${f1(x2 - ux * (r + 3))},${f1(y2 - uy * (r + 3))}" marker-end="url(#${hl ? idh : bd ? idb : id})"/>`;
    }
  });
  cols.forEach((c, j) => c.forEach(v => {
    const [x, y] = pos[j][v];
    h += `<g class="nd${isHot(j, v) ? ' hot' : ''}${isBad(j, v) ? ' bad' : ''}"><circle cx="${x}" cy="${f1(y)}" r="${r}"/><text x="${x}" y="${f1(y)}" text-anchor="middle" dominant-baseline="central">${esc(v)}</text></g>`;
  }));
  const lab = o.label || ('رسم أسهم: ' + (o.maps || []).map((mp, j) => (fl[j] || '') + ' = {' + mp.map(([a, b]) => `(${a}, ${b})`).join(', ') + '}').join('، '));
  const Wd = xs[nc - 1] + 70;
  return `<svg class="pic${nc > 2 ? ' w3' : ''}" viewBox="0 0 ${Wd} ${f1(Ht + 6)}" role="img" aria-label="${esc(lab)}"><defs>${marker(id)}${marker(idh, 'ahh')}${marker(idb, 'ahb')}</defs>${h}</svg>`;
}
function props3() {
  const a = relSvg(['x', 'y', 'z'], ['x,x', 'y,y', 'z,z'], { label: 'كل نقطة عليها حلقة' });
  const b = relSvg(['x', 'y'], ['x,y', 'y,x'], { label: 'سهم من x إلى y وسهم راجع من y إلى x' });
  const c = relSvg(['x', 'y', 'z'], ['x,y', 'y,z', 'x,z'], { hl: ['x,z'], label: 'طريق x إلى y إلى z ومعه طريق مختصر من x إلى z' });
  const cap = ['**انعكاسية:** حلقة على كل نقطة.', '**تناظرية:** كل سهم له سهم راجع.', '**متعدية:** كل طريق من خطوتين له طريق مختصر.'];
  return `<div class="mini">${[a, b, c].map((s, i) => `<div>${s}<p>${ar(cap[i])}</p></div>`).join('')}</div>`;
}
function roomsHTML(groups, labels) {
  return `<div class="rooms" dir="ltr">${groups.map((g, i) => `<div class="room"><div class="rl">${esc(labels ? labels[i] : '')}</div><div class="rm">${g.map(x => `<span>${esc(x)}</span>`).join('')}</div></div>`).join('')}</div>`;
}
function partSvg() {
  const dots = [['1', 45, 62, 'g1d'], ['4', 82, 102, 'g1d'], ['5', 50, 138, 'g1d'], ['2', 150, 70, 'g2d'], ['6', 170, 128, 'g2d'], ['3', 262, 98, 'g3d']];
  let h = '<rect class="set" x="10" y="26" width="300" height="152" rx="20"/><text class="lab" x="24" y="18">A</text>';
  h += '<path class="part-line" d="M112,26 C100,70 124,124 108,178"/><path class="part-line" d="M210,26 C222,80 198,124 214,178"/>';
  for (const [t, x, y, c] of dots) h += `<circle class="${c}" cx="${x}" cy="${y}" r="6"/><text x="${x + 11}" y="${y}" dominant-baseline="central">${t}</text>`;
  h += '<text class="cls" x="60" y="168" text-anchor="middle">[1]</text><text class="cls" x="160" y="168" text-anchor="middle">[2]</text><text class="cls" x="262" y="168" text-anchor="middle">[3]</text>';
  return `<svg class="pic" viewBox="0 0 320 190" role="img" aria-label="تجزئة المجموعة A إلى ثلاث مجموعات: {1, 4, 5} و {2, 6} و {3}">${h}</svg>`;
}
function clockSvg() {
  const cx = 130, cy = 130;
  let h = `<circle class="dial" cx="${cx}" cy="${cy}" r="92"/>`;
  for (let i = 0; i < 12; i++) {
    const a = (-90 + 30 * i) * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
    const hot = i === 2 ? ' hlt' : '';
    h += `<text class="t1${hot}" x="${f1(cx + 74 * c)}" y="${f1(cy + 74 * s)}" text-anchor="middle" dominant-baseline="central">${i}</text>`;
    h += `<text class="t2${hot}" x="${f1(cx + 110 * c)}" y="${f1(cy + 110 * s)}" text-anchor="middle" dominant-baseline="central">${i + 12}</text>`;
  }
  const a2 = -30 * Math.PI / 180;
  h += `<line class="hand" x1="${cx}" y1="${cy}" x2="${f1(cx + 54 * Math.cos(a2))}" y2="${f1(cy + 54 * Math.sin(a2))}"/><circle cx="${cx}" cy="${cy}" r="4" class="g1d"/>`;
  return `<svg class="pic" viewBox="0 0 260 260" role="img" aria-label="ساعة بمقياس 12: الأعداد 0 إلى 11 بالداخل و 12 إلى 23 بالخارج في نفس الأماكن">${h}</svg>`;
}
function figure(p) {
  if (p.k === 'zn') return `<figure class="fig" data-zn>${znInner()}</figure>`;
  if (p.k === 'hero') return `<figure class="fig" data-hero>${heroInner()}</figure>`;
  let inner = '';
  if (p.k === 'rel') inner = relSvg(p.set, p.R.map(([x, y]) => x + ',' + y), p);
  else if (p.k === 'bip') inner = bipSvg(p);
  else if (p.k === 'fn') inner = fnSvg(p);
  else if (p.k === 'props3') inner = props3();
  else if (p.k === 'rooms') inner = roomsHTML(p.groups, p.labels);
  else if (p.k === 'part') inner = partSvg();
  else if (p.k === 'clock') inner = clockSvg();
  return `<figure class="fig">${inner}${p.cap ? `<figcaption>${ar(p.cap)}</figcaption>` : ''}</figure>`;
}
function heroInner() {
  const { n, pick } = S.hero;
  const nums = range(-6, 11);
  const pr = pick === null ? null : mod(pick, n);
  let h = `<div class="hctl"><span>${ar('اختر `n`:')}</span><span class="seg" dir="ltr">${[2, 3, 4, 5, 6].map(k => `<button type="button" data-act="hn" data-v="${k}" data-fk="hn-${k}" aria-pressed="${k === n}">n = ${k}</button>`).join('')}</span></div>`;
  h += `<div class="rooms" dir="ltr">${range(0, n - 1).map(r => `<div class="room${pr === r ? ' hot' : ''}"><div class="rl">[${r}]</div><div class="rm">${nums.filter(x => mod(x, n) === r).map(x => `<button type="button" class="nchip${x === pick ? ' on' : ''}" data-act="hp" data-v="${x}" data-fk="hp-${x}" aria-pressed="${x === pick}">${fmtN(x)}</button>`).join('')}</div></div>`).join('')}</div>`;
  if (pick !== null) {
    const q = (pick - pr) / n;
    h += `<div class="en" dir="ltr">${fmtN(pick)} ≡ ${pr} (mod ${n}),  since ${fmtN(pick)} − ${pr} = ${fmtN(pick - pr)} = ${n} · ${q < 0 ? '(' + fmtN(q) + ')' : q}</div>`;
  }
  h += `<figcaption>${ar('كل عدد يدخل غرفة **باقيه** على `n`. الغرف هي **أصناف التكافؤ** لعلاقة «نفس الباقي»: ما تتداخل، وتغطي كل الأعداد. اضغط أي عدد عشان تشوف ليش هو في غرفته.')}</figcaption>`;
  return h;
}
function znInner() {
  const { n, op, cell } = S.zn;
  const f = op === '+' ? (a, b) => (a + b) % n : (a, b) => (a * b) % n;
  let h = `<div class="hctl"><label>${ar('اختر `n`:')} <select data-act="zn" data-fk="zn-sel" aria-label="n">${range(2, 12).map(k => `<option value="${k}"${k === n ? ' selected' : ''}>${k}</option>`).join('')}</select></label><span class="seg" dir="ltr">${['+', '·'].map(o => `<button type="button" data-act="zop" data-v="${o}" data-fk="zop-${o === '+' ? 'p' : 't'}" aria-pressed="${o === op}" aria-label="${o === '+' ? 'جدول الجمع' : 'جدول الضرب'}">${o}</button>`).join('')}</span></div>`;
  const body = range(0, n - 1).map(a => `<tr><th scope="row">${a}</th>${range(0, n - 1).map(b => {
    const v = f(a, b);
    let cls = '';
    if (op === '·' && v === 1) cls = ' inv';
    else if (op === '·' && v === 0 && a && b) cls = ' zd';
    else if (op === '+' && v === 0) cls = ' inv';
    if (cell && cell[0] === a && cell[1] === b) cls += ' sel';
    return `<td><button type="button" class="zc${cls}" data-act="zc" data-a="${a}" data-b="${b}" data-fk="zc-${a}-${b}" aria-label="[${a}] ${op} [${b}] = [${v}]">${v}</button></td>`;
  }).join('')}</tr>`).join('');
  h += `<div class="tw" dir="ltr"><table class="zt"><thead><tr><th scope="col">${op}</th>${range(0, n - 1).map(b => `<th scope="col">${b}</th>`).join('')}</tr></thead><tbody>${body}</tbody></table></div>`;
  if (cell && cell[0] < n && cell[1] < n) {
    const [a, b] = cell, raw = op === '+' ? a + b : a * b, v = f(a, b);
    let t = `[${a}] ${op} [${b}] = [${raw}] = [${v}]   in ℤ${subN(n)}`;
    if (op === '·' && v === 1) t += `\nso [${a}]⁻¹ = [${b}]`;
    if (op === '·' && v === 0 && a && b) t += `\nzero divisors: [${a}] ≠ [0] and [${b}] ≠ [0], but [${a}] · [${b}] = [0]`;
    if (op === '+' && v === 0) t += `\nso −[${a}] = [${b}]`;
    h += `<div class="en" dir="ltr">${esc(t)}</div>`;
  }
  const cap = op === '·'
    ? 'الخانات الخضراء فيها `1`، يعني الصف والعمود نظير ضربي لبعض. والحمراء **قواسم صفر**: عنصرين مو `[0]` وضربهم `[0]`. جرّب `n = 6` وبعدها `n = 7`، واضغط أي خانة.'
    : 'الخانات الخضراء فيها `0`، يعني الصف والعمود نظير جمعي لبعض: `−[a] = [n − a]`. اضغط أي خانة.';
  h += `<figcaption>${ar(cap)}</figcaption>`;
  return h;
}

/* ---------- relation properties ---------- */
function relProps(set, arr) {
  const R = new Set(arr), ord = sortPairs(set, arr);
  let refl = null, sym = null, tr = null;
  for (const x of set) if (!R.has(x + ',' + x)) { refl = x; break; }
  for (const p of ord) { const [x, y] = p.split(','); if (!R.has(y + ',' + x)) { sym = [x, y]; break; } }
  outer: for (const p of ord) {
    const [x, y] = p.split(',');
    for (const q of ord) {
      const [y2, z] = q.split(',');
      if (y2 === y && !R.has(x + ',' + z)) { tr = [x, y, z]; break outer; }
    }
  }
  return { refl, sym, tr };
}
const holds = pr => [pr.refl === null, pr.sym === null, pr.tr === null];
const P2 = (a, b) => `(${a}, ${b})`;
function describe(pr) {
  const r = pr.refl === null ? 'انعكاسية' : `مو انعكاسية لأن ${m(P2(pr.refl, pr.refl) + ' ∉ R')}`;
  const s = pr.sym === null ? 'تناظرية' : `مو تناظرية لأن ${m(P2(pr.sym[0], pr.sym[1]) + ' ∈ R')} و ${m(P2(pr.sym[1], pr.sym[0]) + ' ∉ R')}`;
  const t = pr.tr === null ? 'متعدية' : `مو متعدية لأن ${m(P2(pr.tr[0], pr.tr[1]) + ', ' + P2(pr.tr[1], pr.tr[2]) + ' ∈ R')} و ${m(P2(pr.tr[0], pr.tr[2]) + ' ∉ R')}`;
  return `${r}، ${s}، ${t}`;
}
const wantTxt = w => PROPN.map((nm, i) => (w[i] ? nm : '**مو** ' + nm)).join('، ');

/* ---------- widgets ---------- */
const dis = c => (c.lock ? ' disabled' : '');
const W = {};

W.props = {
  init: p => ({ v: pnOf(p).map(() => null) }),
  html(p, s, c) {
    return `<div class="props">${pnOf(p).map(([nm, e], i) => `<div class="prow"><span>${nm} ${m(e)}</span><span class="seg">${[1, 0].map(v => `<button type="button" data-act="pv" data-k="${c.k}" data-i="${i}" data-v="${v}" data-fk="pv-${c.k}-${i}-${v}" aria-pressed="${s.v[i] === v}"${dis(c)}>${v ? 'نعم' : 'لا'}</button>`).join('')}</span></div>`).join('')}</div>`;
  },
  check(p, s) {
    const N = pnOf(p);
    if (s.v.length !== N.length || s.v.some(v => v === null)) return { ok: false, score: 0, empty: true, msg: 'اختر جواب لكل خاصية.' };
    const bad = p.ans.map((a, i) => (a !== s.v[i] ? i : -1)).filter(i => i >= 0);
    if (bad.length) return { ok: false, score: 0, msg: `<b>مو صح.</b> راجع ${bad.map(i => N[i][2]).join(' و ')}.` };
    const why = p.why ? `<ul>${p.why.map((w, i) => `<li>${p.ans[i] ? '' : 'مو '}${N[i][0]}: ${ar(w)}</li>`).join('')}</ul>` : '';
    return { ok: true, score: 1, msg: '<b>صح.</b>' + why };
  }
};

/* function builder: rows are the elements of A, columns the elements of B; one image per row */
const wantFn = w => [['متباينة', w[0]], ['شاملة', w[1]]].filter(x => x[1] != null).map(([nm, v]) => (v ? nm : '**مو** ' + nm)).join(' و ');
function fmapInfo(p, mp) {
  const A = p.A.map(String), B = p.B.map(String), hit = {};
  A.forEach(a => { if (mp[a] != null) (hit[mp[a]] = hit[mp[a]] || []).push(a); });
  const dupB = B.find(b => (hit[b] || []).length > 1);
  return { miss: A.filter(a => mp[a] == null), inj: !dupB, surj: B.every(b => hit[b]), dup: dupB ? [hit[dupB][0], hit[dupB][1], dupB] : null, lone: B.filter(b => !hit[b]) };
}
W.fmap = {
  init: () => ({ m: {} }),
  html(p, s, c) {
    const A = p.A.map(String), B = p.B.map(String), f = p.fn || 'f';
    let h = '';
    if (p.want) h += `<p class="pa">${ar('المطلوب: دالة ' + wantFn(p.want) + '.')}</p>`;
    h += `<p class="tip">${ar('كل صف عنصر من `' + (p.an || 'A') + '`. اضغط صورته في `' + (p.bn || 'B') + '`. الصف ياخذ صورة وحدة بس، والضغطة الثانية على نفس الخانة تشيلها.')}</p>`;
    const head = `<tr><th scope="col"><span class="x">x \\ ${esc(/\s/.test(f) ? '(' + f + ')' : f)}(x)</span></th>${B.map(b => `<th scope="col">${esc(b)}</th>`).join('')}</tr>`;
    const body = A.map(a => `<tr><th scope="row">${esc(a)}</th>${B.map(b => {
      const on = s.m[a] === b;
      return `<td><button type="button" class="cell${on ? ' on' : ''}" data-act="fm" data-k="${c.k}" data-a="${esc(a)}" data-b="${esc(b)}" data-fk="fm-${c.k}-${esc(a)}-${esc(b)}" aria-pressed="${on}" aria-label="${esc(f)}(${esc(a)}) = ${esc(b)}"${dis(c)}>${esc(b)}</button></td>`;
    }).join('')}</tr>`).join('');
    const pairs = A.filter(a => s.m[a] != null).map(a => [a, s.m[a]]);
    h += `<div class="bwrap"><div class="tw" dir="ltr"><table class="grid${B.length > 4 ? ' big' : ''}"><thead>${head}</thead><tbody>${body}</tbody></table></div>${fnSvg({ cols: [A, B], maps: [pairs], names: [p.an || 'A', p.bn || 'B'], fl: [f] })}</div>`;
    h += `<div class="en rset" dir="ltr">${esc(f)} = ${esc(pairs.length ? '{' + pairs.map(([a, b]) => '(' + a + ',\u00a0' + b + ')').join(', ') + '}' : '∅')}</div>`;
    return h;
  },
  check(p, s) {
    const A = p.A.map(String), f0 = p.fn || 'f', f = /\s/.test(f0) ? '(' + f0 + ')' : f0;
    if (!A.some(a => s.m[a] != null)) return { ok: false, score: 0, empty: true, msg: 'اختر صورة لكل عنصر أول.' };
    const I = fmapInfo(p, s.m);
    if (I.miss.length) return { ok: false, score: 0, msg: '<b>مو دالة للحين.</b> ' + ar('العنصر `' + I.miss[0] + '` ما له صورة، والدالة لازم تعطي **كل** عنصر صورة.') };
    if (p.any) return { ok: true, score: 1, msg: '<b>صح.</b> ' + ar('كل عنصر من `' + (p.an || 'A') + '` له صورة وحدة بالضبط، فهذي دالة.') };
    if (p.exact) {
      const E = {};
      p.exact.forEach(([a, b]) => { E[String(a)] = String(b); });
      const bad = A.filter(a => E[a] !== s.m[a]), ok = !bad.length;
      return { ok, score: ok ? 1 : 0, msg: ok ? '<b>صح.</b> نفس الدالة بالضبط.' : '<b>مو صح.</b> ' + ar('راجع صورة `' + bad[0] + '`' + (bad.length > 1 ? '، وفيه غيرها. عدد الصور الغلط `' + bad.length + '`' : '') + '.') };
    }
    const got = [I.inj, I.surj], ok = p.want.every((w, i) => w == null || !!w === got[i]);
    const why = [];
    if (p.want[0] != null) why.push(I.inj ? 'متباينة: كل عنصرين مختلفين صورهم مختلفة' : 'مو متباينة: `' + f + '(' + I.dup[0] + ') = ' + f + '(' + I.dup[1] + ') = ' + I.dup[2] + '`');
    if (p.want[1] != null) why.push(I.surj ? 'شاملة: كل عنصر في `' + (p.bn || 'B') + '` عليه سهم' : 'مو شاملة: `' + I.lone[0] + '` ما عليه ولا سهم');
    let msg = (ok ? '<b>صح.</b> ' : '<b>مو مطابق.</b> ') + ar('دالتك ' + why.join('، و') + '.');
    if (!ok) msg += ' ' + ar('والمطلوب: ' + wantFn(p.want) + '.');
    return { ok, score: ok ? 1 : 0, msg };
  }
};

W.builder = {
  init: p => ({ t: 0, r: (p.targets || [0]).map(() => []), ok: (p.targets || [0]).map(() => false) }),
  html(p, s, c) {
    const set = p.set.map(String), T = p.targets;
    const R = new Set(s.r[s.t] || []);
    let h = '';
    if (T && T.length > 1) {
      h += `<div class="tgts">${T.map((t, i) => `<button type="button" class="tgt" data-act="tgt" data-k="${c.k}" data-i="${i}" data-fk="tgt-${c.k}-${i}" aria-pressed="${s.t === i}">${m(t.l)}${s.ok[i] && !c.exam ? ' <span class="okc" aria-label="تم">✓</span>' : ''}</button>`).join('')}</div>`;
    }
    if (T) h += `<p class="pa">${ar('المطلوب: ' + wantTxt(T[s.t].want) + '.')}</p>`;
    h += `<p class="tip">${ar('الصف هو الإحداثي الأول، والعمود هو الثاني. اضغط الخانة عشان تضيف الزوج أو تشيله.')}</p>`;
    const head = `<tr><th scope="col"><span class="x">x \\ y</span></th>${set.map(y => `<th scope="col">${esc(y)}</th>`).join('')}</tr>`;
    const body = set.map(x => `<tr><th scope="row">${esc(x)}</th>${set.map(y => {
      const pr = x + ',' + y, on = R.has(pr);
      return `<td><button type="button" class="cell${on ? ' on' : ''}" data-act="cell" data-k="${c.k}" data-p="${esc(pr)}" data-fk="cell-${c.k}-${esc(pr)}" aria-pressed="${on}" aria-label="(${esc(x)}, ${esc(y)})"${dis(c)}>${esc(x)},${esc(y)}</button></td>`;
    }).join('')}</tr>`).join('');
    h += `<div class="bwrap"><div class="tw" dir="ltr"><table class="grid${set.length > 4 ? ' big' : ''}"><thead>${head}</thead><tbody>${body}</tbody></table></div>${relSvg(set, sortPairs(set, [...R]))}</div>`;
    h += `<div class="en rset" dir="ltr">R = ${esc(setTxt(set, [...R]))}</div>`;
    return h;
  },
  check(p, s) {
    const set = p.set.map(String);
    if (p.exact) {
      const R = new Set(s.r[0] || []), E = new Set(p.exact.map(([a, b]) => a + ',' + b));
      if (!R.size) return { ok: false, score: 0, empty: true, msg: 'اضغط أزواج من الجدول أول.' };
      const extra = [...R].filter(x => !E.has(x)).length, miss = [...E].filter(x => !R.has(x)).length;
      const ok = !extra && !miss;
      return { ok, score: ok ? 1 : 0, msg: ok ? '<b>صح.</b> نفس العلاقة بالضبط.' : `<b>مو مطابق.</b> عندك ${m(extra)} زوج زيادة و ${m(miss)} زوج ناقص.` };
    }
    const res = p.targets.map((t, i) => {
      const pr = relProps(set, s.r[i] || []);
      return { pr, ok: holds(pr).every((v, j) => v === !!t.want[j]) };
    });
    s.ok = res.map(r => r.ok);
    const cur = res[s.t], all = res.every(r => r.ok);
    let msg = (cur.ok ? '<b>صح.</b> ' : '<b>مو مطابق.</b> ') + 'علاقتك ' + describe(cur.pr) + '.';
    if (!cur.ok) msg += ' ' + ar('والمطلوب: ' + wantTxt(p.targets[s.t].want) + '.');
    else if (!all) msg += ' ' + ar('اختر الفرع الجاي من فوق.');
    return { ok: all, vis: cur.ok, score: all ? 1 : 0, msg };
  }
};

W.choice = {
  init: () => ({ v: null }),
  html(p, s, c) {
    return `<div class="opts">${ordOf(p.opts.length, c.k, p.fix).map(i => {
      const o = p.opts[i];
      let cls = '';
      if (c.fbOn && s.v === i) cls = i === p.ok ? ' ok' : ' no';
      if (c.sub && i === p.ok) cls = ' ok';
      const lab = o.e != null ? `<span class="x">${esc(o.e)}</span>` : ar(o.a);
      return `<button type="button" class="opt${cls}"${o.e != null ? ' dir="ltr"' : ''} data-act="opt" data-k="${c.k}" data-i="${i}" data-fk="opt-${c.k}-${i}" aria-pressed="${s.v === i}"${dis(c)}>${lab}</button>`;
    }).join('')}</div>`;
  },
  check(p, s) {
    if (s.v === null) return { ok: false, score: 0, empty: true, msg: 'اختر جواب.' };
    const ok = s.v === p.ok;
    const why = p.why && p.why[s.v] ? ' ' + ar(p.why[s.v]) : '';
    return { ok, score: ok ? 1 : 0, msg: (ok ? '<b>صح.</b>' : '<b>مو صح.</b>') + why };
  }
};

W.multi = {
  init: () => ({ v: [] }),
  html(p, s, c) {
    return `<div class="opts">${ordOf(p.opts.length, c.k).map(i => {
      const o = p.opts[i], on = s.v.includes(i);
      let cls = '';
      if (c.sub) cls = p.ok.includes(i) ? ' ok' : on ? ' no' : '';
      const lab = o.e != null ? `<span class="x">${esc(o.e)}</span>` : ar(o.a);
      return `<button type="button" class="opt${cls}"${o.e != null ? ' dir="ltr"' : ''} data-act="mopt" data-k="${c.k}" data-i="${i}" data-fk="mopt-${c.k}-${i}" aria-pressed="${on}"${dis(c)}>${lab}</button>`;
    }).join('')}</div>`;
  },
  check(p, s) {
    if (!s.v.length) return { ok: false, score: 0, empty: true, msg: 'اختر خيار واحد على الأقل.' };
    const a = [...s.v].sort(), b = [...p.ok].sort();
    const ok = a.length === b.length && a.every((v, i) => v === b[i]);
    return { ok, score: ok ? 1 : 0, msg: ok ? '<b>صح.</b>' + (p.okWhy ? ' ' + ar(p.okWhy) : '') : '<b>مو صح.</b> فيه خيار ناقص أو زايد.' };
  }
};

function numVal(v) {
  const t = String(v == null ? '' : v).trim()
    .replace(/[٠-٩]/g, d => String(d.charCodeAt(0) - 0x660))
    .replace(/[۰-۹]/g, d => String(d.charCodeAt(0) - 0x6F0))
    .replace(/−/g, '-').replace(/\s+/g, '');
  return /^-?\d+$/.test(t) ? parseInt(t, 10) : null;
}
function numOk(f, v) {
  const x = numVal(v);
  if (x === null) return false;
  return f.mod ? mod(x - f.ans, f.mod) === 0 : x === f.ans;
}
W.num = {
  init: p => ({ v: p.f.map(() => '') }),
  marks: (p, s) => p.f.map((f, i) => numOk(f, s.v[i])),
  html(p, s, c) {
    return p.f.map((f, i) => {
      const cls = c.marks ? (c.marks[i] ? ' good' : ' bad') : '';
      return `<div class="nrow" dir="ltr"><label class="nl" for="n-${c.k}-${i}">${esc(f.l)}</label><input id="n-${c.k}-${i}" class="ni${cls}" type="text" inputmode="${p.neg ? 'text' : 'numeric'}" autocomplete="off" spellcheck="false" data-act="num" data-k="${c.k}" data-i="${i}" data-fk="num-${c.k}-${i}" value="${esc(s.v[i] == null ? '' : s.v[i])}"${cls === ' bad' ? ' aria-invalid="true"' : ''}${dis(c)}>${f.r ? `<span class="nl">${esc(f.r)}</span>` : ''}</div>`;
    }).join('');
  },
  check(p, s) {
    if (s.v.every(v => String(v == null ? '' : v).trim() === '')) return { ok: false, score: 0, empty: true, msg: 'اكتب جوابك في الخانات.' };
    const mk = this.marks(p, s), n = mk.filter(Boolean).length, ok = n === p.f.length;
    const big = p.f.find((f, i) => f.mod && mk[i] && numVal(s.v[i]) !== f.ans);
    const tip = big ? ' ' + ar('جوابك صحيح، بس في الاختبار اكتب كل صنف بأصغر ممثل له، من `0` إلى `' + (big.mod - 1) + '`.') : '';
    return { ok, score: n / p.f.length, msg: ok ? '<b>صح.</b>' + tip : `<b>مو صح.</b> ${m(p.f.length - n)} من ${m(p.f.length)} خانات غلط، ومعلّمة بالأحمر.` };
  }
};

W.fill = {
  init: p => ({ v: p.b.map(() => null) }),
  marks: (p, s) => p.b.map((b, i) => s.v[i] === b.ok),
  html(p, s, c) {
    const sel = i => {
      const b = p.b[i], cls = c.marks ? (c.marks[i] ? 'good' : 'bad') : '';
      return `<select class="${cls}" data-act="fill" data-k="${c.k}" data-i="${i}" data-fk="fill-${c.k}-${i}" aria-label="blank ${i + 1}"${dis(c)}><option value="">…</option>${ordOf(b.o.length, c.k + '.' + i).map(oi => `<option value="${oi}"${s.v[i] === oi ? ' selected' : ''}>${esc(b.o[oi])}</option>`).join('')}</select>`;
    };
    const lines = p.lines.map(line => line.split(/\{(\d+)\}/).map((seg, j) => (j % 2 ? sel(+seg) : esc(seg))).join('')).join('\n');
    return `<div class="en fill" dir="ltr" lang="en">${lines}</div>`;
  },
  check(p, s) {
    if (s.v.every(v => v === null)) return { ok: false, score: 0, empty: true, msg: 'اختر من القوائم.' };
    const mk = this.marks(p, s), n = mk.filter(Boolean).length, ok = n === p.b.length;
    return { ok, score: ok ? 1 : 0, msg: ok ? '<b>صح.</b> البرهان كامل.' : `<b>مو صح.</b> فيه ${m(p.b.length - n)} من ${m(p.b.length)} فراغات غلط، ومعلّمة بالأحمر.` };
  }
};

function shuffle(arr, seed) {
  let h = 2166136261;
  for (const ch of seed) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); }
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    h ^= h >>> 13; h = Math.imul(h, 2246822507); h ^= h >>> 16;
    const j = (h >>> 0) % (i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  if (a.length > 1 && a.every((v, i) => v === arr[i])) a.push(a.shift());
  return a;
}
/* display order of a part's options: chapters with shuf (Ch10 and Ch11, whose answers were mostly written first) show 3+
   options in a fixed order shuffled by the part's key; data-i and option values keep the original index, so checking is
   unchanged. A part with fix keeps its own order (a scale such as finite, denumerable, uncountable). */
function ordOf(n, seed, fix) {
  const a = [...Array(n).keys()];
  return SHUF && n > 2 && !fix ? shuffle(a, String(seed)) : a;
}
W.order = {
  init: () => ({ seq: [] }),
  all: p => p.steps.concat(p.bad || []),
  html(p, s, c) {
    const all = this.all(p);
    const pool = shuffle(all.map((_, i) => i), c.k).filter(i => !s.seq.includes(i));
    let h = `<p class="olab">${ar('برهانك:')}</p>`;
    h += s.seq.length
      ? `<ol class="oans">${s.seq.map((idx, pos) => `<li><button type="button" class="ostep" dir="ltr" data-act="unpick" data-k="${c.k}" data-i="${pos}" data-fk="un-${c.k}-${pos}"${dis(c)}>${en(all[idx])}</button></li>`).join('')}</ol>`
      : `<p class="empty">${ar('اضغط الخطوات من تحت بالترتيب. وإذا غلطت اضغط الخطوة عشان ترجعها.')}</p>`;
    if (pool.length) h += `<p class="olab">${ar('الخطوات:')}</p><div class="opool">${pool.map(idx => `<button type="button" class="ostep" dir="ltr" data-act="pick" data-k="${c.k}" data-i="${idx}" data-fk="pk-${c.k}-${idx}"${dis(c)}>${en(all[idx])}</button>`).join('')}</div>`;
    return h;
  },
  check(p, s) {
    const n = p.steps.length;
    if (!s.seq.length) return { ok: false, score: 0, empty: true, msg: 'رتّب الخطوات أول.' };
    const acc = p.acc || [p.steps.map((_, i) => i)];
    const ok = acc.some(a => a.length === s.seq.length && a.every((v, i) => v === s.seq[i]));
    if (ok) return { ok, score: 1, msg: '<b>صح.</b> البرهان مرتب.' };
    if (s.seq.some(i => i >= n)) return { ok: false, score: 0, msg: '<b>مو صح.</b> فيه خطوة دخيلة في برهانك. اضغطها عشان ترجعها.' };
    if (s.seq.length < n) return { ok: false, score: 0, msg: '<b>مو صح.</b> البرهان ناقص خطوات.' };
    let best = 0;
    for (const a of acc) { let j = 0; while (j < a.length && a[j] === s.seq[j]) j++; best = Math.max(best, j); }
    return { ok: false, score: 0, msg: `<b>مو صح.</b> الخطوة رقم ${m(best + 1)} في مكان غلط.` };
  }
};

W.groups = {
  init: () => ({ g: {}, b: 1 }),
  html(p, s, c) {
    let h = `<div class="brushes">${range(1, p.k).map(g => `<button type="button" class="brush g${g}" data-act="brush" data-k="${c.k}" data-i="${g}" data-fk="br-${c.k}-${g}" aria-pressed="${s.b === g}"${dis(c)}>مجموعة ${m(g)}</button>`).join('')}</div>`;
    h += `<p class="tip">${ar('اختر المجموعة، بعدين اضغط العناصر اللي تبيها فيها. الضغطة الثانية تشيل العنصر.')}</p>`;
    h += `<div class="gels" dir="ltr">${p.els.map(el => {
      const g = s.g[el] || 0;
      return `<button type="button" class="gel g${g}" data-act="gel" data-k="${c.k}" data-v="${esc(el)}" data-fk="gel-${c.k}-${esc(el)}" aria-label="${esc(el)}${g ? ' : ' + g : ''}"${dis(c)}><span>${esc(el)}</span><span class="gb">${g || ''}</span></button>`;
    }).join('')}</div>`;
    const bins = [];
    for (let g = 1; g <= p.k; g++) {
      const mem = p.els.filter(el => s.g[el] === g);
      if (mem.length) bins.push(`<div class="bin g${g}">${g}: {${mem.map(esc).join(', ')}}</div>`);
    }
    if (bins.length) h += `<div class="bins" dir="ltr">${bins.join('')}</div>`;
    return h;
  },
  check(p, s) {
    const un = p.els.filter(el => !s.g[el]);
    if (un.length === p.els.length) return { ok: false, score: 0, empty: true, msg: 'وزّع العناصر أول.' };
    if (un.length) return { ok: false, score: 0, msg: `<b>مو كامل.</b> باقي ${m(un.length)} عناصر ما وزعتها.` };
    const gs = {};
    for (const el of p.els) (gs[s.g[el]] = gs[s.g[el]] || []).push(el);
    const mine = Object.values(gs);
    if (p.any) {
      const ok = mine.length === p.k;
      return { ok, score: ok ? 1 : 0, msg: ok ? `<b>صح.</b> أي توزيع على ${m(p.k)} مجموعات غير فاضية يعطي علاقة تكافؤ بـ ${m(p.k)} أصناف.` : `<b>مو صح.</b> عندك ${m(mine.length)} مجموعات، والمطلوب ${m(p.k)} بالضبط.` };
    }
    const canon = arr => arr.map(g => g.map(String).sort().join('|')).sort().join('/');
    const ok = canon(mine) === canon(p.ans);
    let msg = '<b>صح.</b>';
    if (!ok) msg = mine.length !== p.ans.length
      ? `<b>مو صح.</b> عدد الأصناف عندك ${m(mine.length)}، وهذا مو العدد الصحيح. خذ عنصرين من مجموعتين مختلفتين وشوف: هل هم مرتبطين؟`
      : '<b>مو صح.</b> عدد الأصناف صحيح، بس فيه عنصر في الصنف الغلط.';
    return { ok, score: ok ? 1 : 0, msg };
  }
};

W.self = {
  init: p => ({ open: false, c: p.rub.map(() => false) }),
  html(p, s, c) {
    const show = c.exam ? c.sub : s.open;
    if (!show) {
      return c.exam
        ? `<p class="tip">${ar('اكتب جوابك على ورقة. بعد ما تسلّم يطلع لك النموذج وتصحح نفسك.')}</p>`
        : `<div class="row"><button type="button" class="btn" data-act="open" data-k="${c.k}" data-fk="open-${c.k}">اعرض النموذج وصحح نفسك</button></div>`;
    }
    return `<div class="model">${blocks(p.model)}</div><fieldset class="rub"><legend>${ar('صحح نفسك: علّم كل نقطة موجودة في حلك')}</legend>${p.rub.map((r, i) => `<label class="rb"><input type="checkbox" data-act="rub" data-k="${c.k}" data-i="${i}" data-fk="rub-${c.k}-${i}"${s.c[i] ? ' checked' : ''}><span>${ar(r.a)}${c.exam ? ` <span class="mk">${m(r.m)} درجة</span>` : ''}</span></label>`).join('')}</fieldset>`;
  },
  check(p, s) {
    const tot = p.rub.reduce((a, r) => a + (r.m || 1), 0);
    const got = p.rub.reduce((a, r, i) => a + (s.c[i] ? (r.m || 1) : 0), 0);
    const ok = got === tot;
    return { ok, score: tot ? got / tot : 0, msg: ok ? '<b>ممتاز.</b> حلك فيه كل النقاط.' : '' };
  }
};

/* ---------- write mode ---------- */
/* A choice part whose options are the material of the question («أي عبارة صحيحة؟», "Which of these…") shows them
   as a list you judge one by one; every other choice part hides its options. xl: 1 or 0 on the part overrides the guess. */
const LISTRE = /(^|[\s(«*])أي(\s|$)|\b[Ww]hich (of|one|ones|set|sets|is|are)\b/;
const btxt = bl => (bl || []).map(b => (b && (b.a || b.e)) || '').join(' ');
function isList(P) {
  const p = P.p;
  if (p.w === 'multi') return true;
  if (p.w !== 'choice') return false;
  if (p.xl != null) return !!p.xl;
  return LISTRE.test(btxt(P.x.q) + ' ' + (p.a || '') + ' ' + btxt(p.q));
}
const YESNO = /^(نعم|لا|True|False|Yes|No)(?![A-Za-z؀-ۿ])/;
const LONGO = o => o.e != null && o.e.length > 18;
const oline = o => `<div class="en xo" dir="ltr" lang="en">${en(o.e)}</div>`;
const olab = o => (o.e != null ? oline(o) : ar(o.a));
const trapRow = (o, w) => `<li>${LONGO(o) ? ar('لو كتبت:') + oline(o) : `${ar('لو كتبت')} ${o.e != null ? chip(en(o.e)) : '«' + ar(o.a) + '»'}:`}<span class="trw">${ar(w)}</span></li>`;
const enBox = h => `<div class="en paper" dir="ltr" lang="en">${h}</div>`;
const vrow = (yes, lab, why) => `<li class="${yes ? 'vy' : 'vn'}"><span class="vm" role="img" aria-label="${yes ? 'صح' : 'غلط'}">${yes ? '✓' : '✗'}</span><div class="vb">${lab}${why ? `<span class="vw">${ar(why)}</span>` : ''}</div></li>`;
const proofish = p => p.w === 'fill' || p.w === 'order';
function xwTip(P) {
  const p = P.p;
  if (proofish(p)) return 'اكتب البرهان كامل في ورقتك، وبعدين قارنه بالنموذج.';
  if (p.w === 'props') return 'لكل خاصية اكتب في ورقتك: نعم أو لا. واللي نعم برهنها، واللي لا اكتب لها مثال مضاد.';
  if (isList(P)) return 'اكتب حكمك على كل واحد وسببه في ورقتك، وبعدين قارن.';
  return p.opts.some(o => YESNO.test(o.a || o.e || '')) ? 'اكتب جوابك وسببه في ورقتك، وبعدين قارن.' : 'اكتب جوابك في ورقتك، وبعدين قارن.';
}
/* what stays on screen before you compare: the list to judge, or the properties to decide */
function xwPre(P, k) {
  const p = P.p;
  if (p.w === 'props') return `<ul class="xlist">${pnOf(p).map(([nm, e]) => `<li>${nm} ${m(e)}</li>`).join('')}</ul>`;
  if (isList(P)) return `<ul class="xlist">${ordOf(p.opts.length, k, p.fix).map(i => `<li>${olab(p.opts[i])}</li>`).join('')}</ul>`;
  return '';
}
/* the model answer; the reasons written for the wrong options become «أخطاء شائعة» */
function xwAns(P, k) {
  const p = P.p;
  let h = '', tr = '';
  if (p.w === 'choice' || p.w === 'multi') {
    const why = p.why || [], ord = ordOf(p.opts.length, k, p.fix);
    if (isList(P)) {
      const yes = i => (p.xv ? !!p.xv[i] : p.w === 'multi' ? p.ok.includes(i) : i === p.ok);
      h = `<ul class="xv">${ord.map(i => vrow(yes(i), olab(p.opts[i]), why[i])).join('')}</ul>${p.okWhy ? `<p>${ar(p.okWhy)}</p>` : ''}`;
    } else {
      const o = p.opts[p.ok], w0 = why[p.ok];
      h = (o.e != null ? enBox(en(o.e)) : `<p class="xa1">${ar(o.a)}</p>`) + (w0 ? `<p>${ar(w0)}</p>` : '');
      const bad = ord.filter(i => i !== p.ok && why[i] && why[i] !== w0);
      if (bad.length) tr = `<div class="traps"><p class="lbl">أخطاء شائعة</p><ul>${bad.map(i => trapRow(p.opts[i], why[i])).join('')}</ul></div>`;
    }
  } else if (p.w === 'props') {
    h = `<ul class="xv">${pnOf(p).map(([nm, e], i) => vrow(!!p.ans[i], `${nm} ${m(e)}: <b>${p.ans[i] ? 'نعم' : 'لا'}</b>`, p.why && p.why[i])).join('')}</ul>`;
  } else if (p.w === 'fill') {
    const ln = p.lines.map(line => line.split(/\{(\d+)\}/).map((seg, j) => (j % 2 ? `<mark>${esc(p.b[+seg].o[p.b[+seg].ok])}</mark>` : esc(seg))).join('')).join('\n');
    h = enBox(ln) + `<p class="tip">${ar('المظلل هو اللي كان فراغات، وهو قلب البرهان.')}</p>`;
  } else if (p.w === 'order') {
    const seq = (p.acc && p.acc[0]) || p.steps.map((_, i) => i);
    h = enBox(seq.map(i => en(p.steps[i])).join('\n'));
    if (p.acc && p.acc.length > 1) h += `<p class="tip">${ar('فيه أكثر من ترتيب صحيح، وهذا واحد منها.')}</p>`;
    if (p.bad) tr = `<div class="traps"><p class="lbl">انتبه</p><p>${ar(p.bad.length > 1 ? 'هذي خطوات غلط تتكرر في الحلول، لا تكتبها:' : 'هذي خطوة غلط تتكرر في الحلول، لا تكتبها:')}</p><div class="en" dir="ltr" lang="en">${p.bad.map(en).join('\n')}</div></div>`;
  }
  if (p.xany) h += `<p class="xany">${ar(p.xany)}</p>`;
  const sl = solIn(P.x) && P.mode !== 'x';
  /* a proof whose solution is written line by line with reasons needs no second copy above it */
  if (sl && proofish(p) && hasSt(P.x)) return `<div class="xans xp"><p class="lbl">${ar('البرهان مثل ما تكتبه في الاختبار، وليش كل سطر')}</p>${blocks(P.x.sol)}</div>${tr}`;
  return `<div class="xans"><p class="lbl">الجواب</p>${h}</div>${sl ? xsolHTML(P.x) : ''}${tr}`;
}
/* the full solution as you write it in the exam, with the reason for each line */
const hasSt = x => (x.sol || []).some(b => b && b.st);
const solLbl = x => (x.ex ? 'الحل النموذجي' : 'الحل') + (hasSt(x) ? ' مع الشرح' : '');
const xsolHTML = x => `<div class="xsol"><p class="lbl">${ar(hasSt(x) ? 'كيف تكتبه في الاختبار، وليش' : 'كيف تكتبه في الاختبار')}</p>${blocks(x.sol)}</div>`;
/* in write mode a one-part item that you compare shows its solution inside the answer box */
const solIn = x => XM && !!x.sol && x.parts.length === 1 && CONV.has(x.parts[0].w);
/* answers of the auto-checked widgets, for «ما عرفت، اعرض الجواب» */
function fmapEx(p) {
  const A = p.A.map(String), B = p.B.map(String);
  for (let t = 0; t < B.length ** A.length; t++) {
    let v = t;
    const mp = {};
    A.forEach(a => { mp[a] = B[v % B.length]; v = Math.floor(v / B.length); });
    if (p.any) return mp;
    const I = fmapInfo(p, mp), got = [I.inj, I.surj];
    if (p.want.every((w, i) => w == null || !!w === got[i])) return mp;
  }
  return null;
}
function autoAns(P) {
  const p = P.p;
  let h = '';
  if (p.w === 'num') h = enBox(esc(p.f.map(f => f.l + (/[[(]$/.test(f.l) ? '' : ' ') + fmtN(f.ans) + (f.r || '')).join('\n')));
  else if (p.w === 'groups') h = p.any ? `<p>${ar('أي توزيع على `' + p.k + '` مجموعات غير فاضية يصلح.')}</p>` : enBox(esc(p.ans.map(g => '{' + g.join(', ') + '}').join('\n')));
  else if (p.w === 'builder' && p.exact) h = enBox('R = ' + esc(setTxt(p.set.map(String), p.exact.map(([a, b]) => a + ',' + b))));
  else if (p.w === 'fmap') {
    const mp = p.exact ? Object.fromEntries(p.exact.map(([a, b]) => [String(a), String(b)])) : fmapEx(p);
    h = mp ? enBox(esc((p.fn || 'f') + ' = {' + p.A.map(a => '(' + a + ', ' + mp[String(a)] + ')').join(', ') + '}')) + (p.exact ? '' : `<p class="tip">${ar('هذا مثال واحد، وفيه غيره.')}</p>`) : `<p>${ar('ما فيه دالة بهالشروط.')}</p>`;
  }
  if (!h) h = `<p>${ar(P.x.sol ? 'شوف الحل تحت: فيه مثال.' : 'أي علاقة تحقق المطلوب فوق تصلح.')}</p>`;
  return `<div class="xans"><p class="lbl">الجواب</p>${h}</div>`;
}
const GRADES = [[1, 'صح'], [0.5, 'ناقص'], [0, 'غلط']];
const GRMSG = {
  1: '<b>تمام.</b> انحسب لك.',
  0.5: '<b>ناقص.</b> انحفظ في «راجع أخطائك»، ارجع له قبل الاختبار.',
  0: '<b>غلط.</b> انحفظ في «راجع أخطائك»، ارجع له قبل الاختبار.'
};
const GAVEUP = '<b>ما عرفته هالمرة.</b> انحفظ في «راجع أخطائك»، ارجع له بعدين.';
const retryRow = k => `<div class="row"><button type="button" class="btn ghost" data-act="retry" data-k="${k}" data-fk="retry-${k}">جرّب مرة ثانية</button></div>`;
function gradeHTML(k, s, c) {
  const btn = ([v, lab]) => `<button type="button" data-act="gr" data-k="${k}" data-v="${v}" data-fk="gr-${k}-${v}" aria-pressed="${s.g === v}">${lab}</button>`;
  return `<div class="grade" role="group" aria-label="صحح نفسك"><p class="lbl">${ar(c.exam ? 'قارن جوابك بالجواب، وصحح نفسك:' : 'قارن جوابك بالجواب فوق، وصحح نفسك:')}</p><span class="seg">${GRADES.map(btn).join('')}</span>${s.g == null ? `<p class="tip">${ar('ناقص: جوابك صح بس السبب ناقص، أو جزء منه غلط.')}</p>` : ''}</div>`;
}
W.xw = {
  init: () => ({ sh: 0, g: null, gu: 0 }),
  html(p, s, c) {
    const P = PARTS[c.k], show = c.exam ? c.sub : !!s.sh;
    if (!show) {
      const pre = xwPre(P, c.k);
      if (c.exam) return pre + `<p class="tip">${ar(proofish(p) ? 'اكتب البرهان على ورقة. بعد ما تسلّم يطلع لك النموذج وتصحح نفسك.' : 'اكتب جوابك على ورقة. بعد ما تسلّم يطلع لك الجواب وتصحح نفسك.')}</p>`;
      return pre + `<p class="tip">${ar(xwTip(P))}</p><div class="row"><button type="button" class="btn pri" data-act="cmp" data-k="${c.k}" data-fk="cmp-${c.k}">كتبت جوابي، قارن</button><button type="button" class="btn ghost" data-act="gu" data-k="${c.k}" data-fk="gu-${c.k}">ما عرفت، اعرض الجواب</button></div>`;
    }
    const h = xwAns(P, c.k);
    return c.exam || !s.gu ? h + gradeHTML(c.k, s, c) : h;
  },
  check: (p, s) => ({ ok: s.g === 1, score: s.g == null ? 0 : s.g, empty: s.g == null, msg: '' })
};


/* ---------- random questions (unlimited practice) ---------- */
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const ri = (r, a, b) => a + Math.floor(r() * (b - a + 1));
const pk = (r, arr) => arr[Math.floor(r() * arr.length)];
const par = x => (x < 0 ? '(' + fmtN(x) + ')' : String(x));
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
const QA = a => ({ a }), QE = e => ({ e });
const pairsOn = (set, f) => { const o = []; set.forEach(x => set.forEach(y => { if (f(x, y)) o.push([x, y]); })); return o; };
const keysOf = arr => arr.map(([a, b]) => a + ',' + b);
const relTxt = (set, arr) => setTxt(set.map(String), keysOf(arr)).replace(/-/g, '−');
const setStr = arr => '{' + arr.map(fmtN).join(', ') + '}';
const lin = terms => terms.filter(([c]) => c).map(([c, v], i) => {
  const ac = Math.abs(c), body = (ac === 1 && v ? '' : ac) + v;
  return i ? (c < 0 ? ' − ' : ' + ') + body : (c < 0 ? '−' : '') + body;
}).join('') || '0';
function whyRel(pr, pf) {
  const f = x => fmtN(+x), P = (a, b) => '(' + f(a) + ', ' + f(b) + ')';
  return [
    pr.refl === null ? pf[0] : '`' + P(pr.refl, pr.refl) + ' ∉ R`.',
    pr.sym === null ? pf[1] : '`' + P(pr.sym[0], pr.sym[1]) + ' ∈ R` لكن `' + P(pr.sym[1], pr.sym[0]) + ' ∉ R`.',
    pr.tr === null ? pf[2] : '`' + P(pr.tr[0], pr.tr[1]) + '` و `' + P(pr.tr[1], pr.tr[2]) + '` في `R`، لكن `' + P(pr.tr[0], pr.tr[2]) + ' ∉ R`.'
  ];
}
const G = {};

/* lesson 0 */
G.parity = { make(r) {
  const n = pk(r, [ri(r, -25, -2), ri(r, 2, 31), ri(r, -9, 12)]);
  const k = Math.floor(n / 2), rem = n - 2 * k;
  return {
    q: [QA('اكتب العدد `' + fmtN(n) + '` على الصورة `2k + r`، حيث `k` عدد صحيح، و `r` يا `0` يا `1`.')],
    p: { w: 'num', neg: true, f: [{ l: 'k =', ans: k }, { l: 'r =', ans: rem }] },
    sol: [QE(fmtN(n) + ' = 2 · ' + par(k) + ' + ' + rem), QA(rem ? 'الباقي `1`، فالعدد **فردي**.' : 'الباقي `0`، فالعدد **زوجي**.'), QA('مع السالب: انزل لأقرب عدد زوجي **أصغر** منه. مثلاً `−7 = −8 + 1 = 2 · (−4) + 1`.')]
  };
} };
G.divides = { make(r) {
  const a = ri(r, 2, 9), q = ri(r, -6, 9), yes = r() < 0.5, rem = yes ? 0 : ri(r, 1, a - 1), b = a * q + rem;
  const why = rem
    ? '`' + fmtN(b) + ' = ' + a + ' · ' + par(q) + ' + ' + rem + '`: يبقى باقي `' + rem + '`، فـ `' + a + ' ∤ ' + fmtN(b) + '`.'
    : '`' + fmtN(b) + ' = ' + a + ' · ' + par(q) + '`، و `' + par(q) + '` عدد صحيح، فـ `' + a + ' | ' + fmtN(b) + '`.';
  return { q: [QA('هل `' + a + ' | ' + fmtN(b) + '`؟')], p: { w: 'choice', opts: [{ a: 'نعم، يقسمه' }, { a: 'لا، ما يقسمه' }], ok: yes ? 0 : 1, why: [why, why] }, sol: [QA(why)] };
} };
G.factor = { make(r) {
  const n = pk(r, [2, 3, 4, 5, 6]), a = ri(r, 1, 6) * pk(r, [1, -1]), b = ri(r, 1, 6) * pk(r, [1, -1]);
  const left = lin([[n * a, 'x'], [n * b, 'y']]);
  return {
    q: [QA('طلّع العامل المشترك `' + n + '`، واكتب وش يبقى داخل القوس.'), QE(left + ' = ' + n + '( ? x + ? y )')],
    p: { w: 'num', neg: true, f: [{ l: 'x:', ans: a }, { l: 'y:', ans: b }] },
    sol: [QE(left + ' = ' + n + '(' + lin([[a, 'x'], [b, 'y']]) + ')'), QA('اقسم كل حد على `' + n + '`، والإشارة تبقى مع الحد.')]
  };
} };

/* lesson 1 */
const RULE1 = [
  ['x < y', (x, y) => x < y], ['x ≤ y', (x, y) => x <= y], ['x > y', (x, y) => x > y], ['x + y = 5', (x, y) => x + y === 5],
  ['x | y', (x, y) => y % x === 0], ['x + y is even', (x, y) => (x + y) % 2 === 0], ['|x − y| = 1', (x, y) => Math.abs(x - y) === 1],
  ['y = x + 1', (x, y) => y === x + 1], ['x − y is odd', (x, y) => Math.abs(x - y) % 2 === 1], ['x · y is even', (x, y) => (x * y) % 2 === 0],
  ['x = y', (x, y) => x === y], ['x + y ≤ 4', (x, y) => x + y <= 4], ['y = 2x', (x, y) => y === 2 * x]
];
G.pairs = { make(r) {
  const set = pk(r, [[1, 2, 3], [1, 2, 3, 4], [1, 2, 3, 4]]);
  let rule, ex;
  do { rule = pk(r, RULE1); ex = pairsOn(set, rule[1]); } while (!ex.length);
  return {
    q: [QE('Let A = ' + setStr(set) + '. List the relation R = {(x, y) ∈ A × A : ' + rule[0] + '}.'), QA('امشِ صف صف: ثبّت `x`، وجرّب كل `y`. اضغط كل زوج يحقق الشرط.')],
    p: { w: 'builder', set, exact: ex },
    sol: [QE('R = ' + relTxt(set, ex))]
  };
} };
G.inv = { make(r) {
  const set = [1, 2, 3], all = pairsOn(set, () => true), R = [];
  const n = ri(r, 2, 4);
  while (R.length < n) { const p = pk(r, all); if (!R.includes(p)) R.push(p); }
  const inv = R.map(([a, b]) => [b, a]);
  return {
    q: [QE('Let A = {1, 2, 3} and R = ' + relTxt(set, R) + '. Find the inverse relation R⁻¹.'), QA('اقلب كل زوج: `(a, b)` يصير `(b, a)`. اضغط الأزواج المقلوبة.')],
    p: { w: 'builder', set, exact: inv },
    sol: [QE('R⁻¹ = ' + relTxt(set, inv))]
  };
} };

/* lesson 2 */
const PF3 = ['كل عنصر له حلقة.', 'كل سهم له سهم راجع.', 'كل طريق من خطوتين له طريق مختصر.'];
G.props = { make(r) {
  const set = [1, 2, 3], all = pairsOn(set, () => true);
  let R;
  do { R = all.filter(() => r() < 0.4); } while (R.length < 2);
  if (r() < 0.4) set.forEach(x => { if (!R.some(([a, b]) => a === x && b === x)) R.push([x, x]); });
  if (r() < 0.3) R.slice().forEach(([a, b]) => { if (!R.some(([c, d]) => c === b && d === a)) R.push([b, a]); });
  const pr = relProps(set.map(String), keysOf(R));
  return {
    q: [QA('حدد الخواص الثلاث لهذي العلاقة. ارسمها بالأسهم في ورقة لو احتجت.'), QE('A = {1, 2, 3},  R = ' + relTxt(set, R))],
    p: { w: 'props', ans: holds(pr).map(v => (v ? 1 : 0)), why: whyRel(pr, PF3) },
    sol: [{ pic: { k: 'rel', set, R } }]
  };
} };
const SAMPLE = {
  '111': 'I', '110': 'I ∪ {(1, 2), (2, 1), (2, 3), (3, 2)}', '101': 'I ∪ {(1, 2)}', '100': 'I ∪ {(1, 2), (2, 3)}',
  '011': '{(1, 1)}', '010': '{(1, 2), (2, 1)}', '001': '{(1, 2)}', '000': '{(1, 2), (2, 3)}'
};
G.build = { make(r) {
  const want = [ri(r, 0, 1), ri(r, 0, 1), ri(r, 0, 1)], set = pk(r, [[1, 2, 3], [1, 2, 3, 4]]);
  return {
    q: [QA('ابنِ علاقة على `A = ' + setStr(set) + '` بالخواص المطلوبة تحت.')],
    p: { w: 'builder', set, targets: [{ l: 'R', want }] },
    sol: [QA('مثال واحد من حلول كثيرة، و `I` هي كل الحلقات:'), QE('R = ' + SAMPLE[want.join('')])]
  };
} };
/* rules on the integers: answers come from a brute-force check on −6..6 */
const ZSET = [0, 1, -1, 2, -2, 3, -3, 4, -4, 5, -5, 6, -6], NSET = range(1, 12);
const RULEZ = [
  ['x + y is even', (x, y) => mod(x + y, 2) === 0, ['`x + x = 2x` زوجي.', 'لو `x + y` زوجي، فـ `y + x` نفس العدد.', 'اجمع: `(x + y) + (y + z) = 2k + 2ℓ`، فـ `x + z = 2(k + ℓ − y)`.']],
  ['x − y is even', (x, y) => mod(x - y, 2) === 0, ['`x − x = 0 = 2 · 0`.', '`y − x = −(x − y) = 2(−k)`.', '`x − z = (x − y) + (y − z) = 2(k + ℓ)`.']],
  ['x − y is odd', (x, y) => mod(x - y, 2) === 1, ['', '`y − x = −(x − y)`، وسالب الفردي فردي.', '']],
  ['x ≤ y', (x, y) => x <= y, ['`x ≤ x` دايماً.', '', 'لو `x ≤ y` و `y ≤ z` فـ `x ≤ z`.']],
  ['x < y', (x, y) => x < y, ['', '', 'لو `x < y` و `y < z` فـ `x < z`.']],
  ['x² = y²', (x, y) => x * x === y * y, ['`x² = x²`.', 'المساواة تنقلب: `y² = x²`.', '`x² = y² = z²`.']],
  ['|x − y| ≤ 2', (x, y) => Math.abs(x - y) <= 2, ['`|x − x| = 0 ≤ 2`.', '`|y − x| = |x − y|`.', '']],
  ['x + 3y is a multiple of 4', (x, y) => mod(x + 3 * y, 4) === 0, ['`x + 3x = 4x`.', '`y + 3x = 4x + 4y − (x + 3y)`، والثلاثة مضاعفات لـ `4`.', 'اجمع: `x + 4y + 3z`، اطرح `4y`، يبقى `x + 3z` مضاعف لـ `4`.']],
  ['x + y is a multiple of 3', (x, y) => mod(x + y, 3) === 0, ['', '`y + x = x + y`.', '']],
  ['2x + y is a multiple of 3', (x, y) => mod(2 * x + y, 3) === 0, ['`2x + x = 3x`.', '`2y + x = 3x + 3y − (2x + y)`.', 'اجمع: `2x + 3y + z`، اطرح `3y`، يبقى `2x + z` مضاعف لـ `3`.']],
  ['x · y > 0', (x, y) => x * y > 0, ['', '`yx = xy`.', '`x` و `y` نفس الإشارة، و `y` و `z` نفس الإشارة، فـ `x` و `z` نفس الإشارة.']],
  ['x · y ≥ 0', (x, y) => x * y >= 0, ['`x · x = x² ≥ 0`.', '`yx = xy`.', '']],
  ['x ≠ y', (x, y) => x !== y, ['', 'لو `x ≠ y` فـ `y ≠ x`.', '']],
  ['|x| = |y|', (x, y) => Math.abs(x) === Math.abs(y), ['`|x| = |x|`.', '`|y| = |x|`.', '`|x| = |y| = |z|`.']],
  ['x + y > 0', (x, y) => x + y > 0, ['', '`y + x = x + y`.', '']],
  ['y = x + 1', (x, y) => y === x + 1, ['', '', '']],
  ['x | y', (x, y) => y % x === 0, ['`x = x · 1`.', '', 'لو `y = xa` و `z = yb` فـ `z = x(ab)`.'], 'ℕ']
];
G.rule = { make(r) {
  const [cond, f, pf, dom] = pk(r, RULEZ), set = dom === 'ℕ' ? NSET : ZSET;
  const pr = relProps(set.map(String), keysOf(pairsOn(set, f)));
  return {
    q: [QE('A relation R is defined on ' + (dom || 'ℤ') + ' by x R y if ' + cond + '. Is R reflexive? Symmetric? Transitive?')],
    p: { w: 'props', ans: holds(pr).map(v => (v ? 1 : 0)), why: whyRel(pr, pf) },
    sol: [QA('اللي تتحقق تحتاج برهان عام، واللي ما تتحقق يكفيها مثال مضاد واحد بأرقام.')]
  };
} };

/* lesson 3 */
function randGroups(r, els, k) {
  let lab;
  do { lab = els.map(() => ri(r, 1, k)); } while (new Set(lab).size < k);
  return range(1, k).map(g => els.filter((_, i) => lab[i] === g));
}
G.classes = { make(r) {
  const els = [1, 2, 3, 4, 5, 6], k = ri(r, 2, 4), gs = randGroups(r, els, k);
  const R = [];
  els.forEach(x => els.forEach(y => { if (gs.some(g => g.includes(x) && g.includes(y))) R.push([x, y]); }));
  return {
    q: [QA('هذي علاقة تكافؤ على `A = {1, 2, 3, 4, 5, 6}`. لكل عنصر، شوف مين مرتبط فيه، وحطهم في نفس الصنف.'), QE('R = ' + relTxt(els, R))],
    p: { w: 'groups', k: 4, els: els.map(String), ans: gs.map(g => g.map(String)) },
    sol: [QE(gs.map(g => '[' + g[0] + '] = ' + setStr(g)).join('\n'))]
  };
} };

/* lesson 4 */
const PARTOPTS = [{ a: 'نعم، تجزئة' }, { a: 'لا، فيه عنصر ناقص' }, { a: 'لا، فيه عنصر في مجموعتين' }, { a: 'لا، فيه مجموعة فاضية' }];
G.part = { make(r) {
  const els = [1, 2, 3, 4, 5, 6], kind = ri(r, 0, 3), gs = randGroups(r, els, ri(r, 2, 4)).map(g => g.slice());
  let why = 'كل مجموعة غير فاضية، وما فيه عنصر في مجموعتين، وكل عنصر من `1` إلى `6` موجود.';
  if (kind === 1) {
    const g = gs.find(x => x.length > 1) || gs[0];
    const out = g.splice(ri(r, 0, g.length - 1), 1)[0];
    if (!g.length) gs.splice(gs.indexOf(g), 1);
    why = 'العنصر `' + out + '` ما هو في أي مجموعة.';
  } else if (kind === 2) {
    const a = gs[0], b = gs[1], x = pk(r, b);
    a.push(x); a.sort((p, q) => p - q);
    why = 'العنصر `' + x + '` في مجموعتين: `' + setStr(a) + '` و `' + setStr(b) + '`.';
  } else if (kind === 3) {
    gs.splice(ri(r, 0, gs.length), 0, []);
    why = 'فيها `∅`، والتجزئة ما تقبل مجموعة فاضية.';
  }
  return {
    q: [QE('Let A = {1, 2, 3, 4, 5, 6}. Is P = {' + gs.map(g => (g.length ? setStr(g) : '∅')).join(', ') + '} a partition of A?')],
    p: { w: 'choice', opts: PARTOPTS, ok: kind, why: [why, why, why, why] },
    sol: [QA(why)]
  };
} };
G.count = { make(r) {
  const k = ri(r, 2, 4), sizes = range(1, k).map(() => ri(r, 1, 5));
  const n = sizes.reduce((a, b) => a + b, 0), ans = sizes.reduce((a, b) => a + b * b, 0);
  return {
    q: [QA('علاقة تكافؤ على مجموعة فيها `' + n + '` عناصر، وأحجام أصنافها ' + sizes.map(s => '`' + s + '`').join(' و ') + '. كم زوج في `R`؟')],
    p: { w: 'num', f: [{ l: '|R| =', ans }] },
    sol: [QE('|R| = ' + sizes.map(s => s + '²').join(' + ') + ' = ' + ans), QA('كل صنف فيه `m` عنصر يعطي `m²` زوج، لأن كل عنصرين داخل الصنف مرتبطين، حتى العنصر مع نفسه.')]
  };
} };

/* lesson 5 */
G.cong = { make(r) {
  const n = ri(r, 2, 9), a = ri(r, -20, 30), yes = r() < 0.5;
  let b = a - n * ri(r, -4, 4);
  if (!yes) b += ri(r, 1, n - 1);
  const d = a - b;
  const why = 'الفرق `' + fmtN(a) + ' − ' + par(b) + ' = ' + fmtN(d) + '`' + (yes ? '، وهو مضاعف لـ `' + n + '`: `' + fmtN(d) + ' = ' + n + ' · ' + par(d / n) + '`.' : '، وهو مو مضاعف لـ `' + n + '`.');
  return { q: [QA('صح أو غلط؟'), QE(fmtN(a) + ' ≡ ' + fmtN(b) + ' (mod ' + n + ')')], p: { w: 'choice', opts: [{ e: 'True' }, { e: 'False' }], ok: yes ? 0 : 1, why: [why, why] }, sol: [QA(why)] };
} };
G.res = { make(r) {
  const n = ri(r, 2, 9), a = ri(r, -30, 40), rr = mod(a, n);
  return {
    q: [QA('في أي صنف من أصناف `mod ' + n + '` يقع العدد `' + fmtN(a) + '`؟ اكتب الباقي من `0` إلى `' + (n - 1) + '`.')],
    p: { w: 'num', f: [{ l: fmtN(a) + ' ∈ [', r: ']', ans: rr }] },
    sol: [QE(fmtN(a) + ' = ' + n + ' · ' + par((a - rr) / n) + ' + ' + rr), QA('مع السالب: انزل لأقرب مضاعف لـ `' + n + '` **أصغر** من العدد. الباقي دايماً من `0` إلى `' + (n - 1) + '`.')]
  };
} };

/* lesson 6 */
G.zn = { make(r) {
  const n = pk(r, [5, 6, 7, 8, 9, 10, 11, 12]), a = ri(r, 1, n - 1), b = ri(r, 1, n - 1);
  const units = range(1, n - 1).filter(x => gcd(x, n) === 1), u = pk(r, units);
  const inv = units.find(y => (u * y) % n === 1);
  const f = [
    { l: '[' + a + '] + [' + b + '] = [', r: ']', ans: (a + b) % n, mod: n },
    { l: '[' + a + '] · [' + b + '] = [', r: ']', ans: (a * b) % n, mod: n },
    { l: '−[' + a + '] = [', r: ']', ans: mod(-a, n), mod: n },
    { l: '[' + u + ']⁻¹ = [', r: ']', ans: inv, mod: n }
  ];
  return {
    q: [QE('In ℤ' + subN(n) + ', compute:')],
    p: { w: 'num', f },
    sol: [QE('[' + a + '] + [' + b + '] = [' + (a + b) + '] = [' + (a + b) % n + ']\n[' + a + '] · [' + b + '] = [' + a * b + '] = [' + (a * b) % n + ']\n−[' + a + '] = [' + n + ' − ' + a + '] = [' + mod(-a, n) + ']\n[' + u + ']⁻¹ = [' + inv + '], since [' + u + '] · [' + inv + '] = [' + u * inv + '] = [1]')]
  };
} };
/* ===== chapter 10: functions ===== */
const fset = arr => '{' + arr.join(', ') + '}';
const fpairs = pr => '{' + pr.map(([a, b]) => '(' + a + ', ' + b + ')').join(', ') + '}';
function someOf(r, arr, lo, hi) {
  const k = ri(r, lo, hi), pool = arr.slice(), out = [];
  while (out.length < k && pool.length) out.push(pool.splice(Math.floor(r() * pool.length), 1)[0]);
  return arr.filter(x => out.includes(x));
}
function shuffleR(r, arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
function choiceOf(r, right, wrong, why) {
  const seen = new Set([right]), opts = [right];
  for (const w of wrong) if (!seen.has(w) && opts.length < 4) { seen.add(w); opts.push(w); }
  const order = shuffleR(r, opts.map((_, i) => i));
  return { w: 'choice', opts: order.map(i => ({ e: opts[i] })), ok: order.indexOf(0), why: order.map(i => why(i === 0)) };
}
const frac = (p, q) => { if (q < 0) { p = -p; q = -q; } const g = gcd(p, q) || 1; p /= g; q /= g; return q === 1 ? fmtN(p) : (p < 0 ? '−' : '') + Math.abs(p) + '/' + q; };
const ivl = (lo, hi, lc, rc) => (lc ? '[' : '(') + lo + ', ' + hi + (rc ? ']' : ')');

/* lesson 1 */
const ISFN = [{ a: 'نعم، دالة' }, { a: 'لا، فيه عنصر له صورتين' }, { a: 'لا، فيه عنصر ما له صورة' }];
G.isfn = { make(r) {
  const [A, B] = pk(r, [[['1', '2', '3'], ['x', 'y', 'z']], [['1', '2', '3', '4'], ['a', 'b', 'c']], [['a', 'b', 'c'], ['1', '2', '3', '4']], [['a', 'b', 'c', 'd'], ['x', 'y', 'z']]]);
  const kind = ri(r, 0, 2);
  let R = A.map(a => [a, pk(r, B)]), why;
  if (kind === 1) {
    const a = pk(r, A), b0 = R.find(p => p[0] === a)[1], b = pk(r, B.filter(x => x !== b0));
    R.push([a, b]);
    why = 'العنصر `' + a + '` له صورتين: `(' + a + ', ' + b0 + ')` و `(' + a + ', ' + b + ')`. والدالة تعطي كل عنصر صورة وحدة بس.';
  } else if (kind === 2) {
    const a = pk(r, A);
    R = R.filter(p => p[0] !== a);
    why = 'العنصر `' + a + '` من `A` ما يطلع منه ولا سهم، يعني ما له صورة.';
  } else {
    const lone = B.filter(b => !R.some(p => p[1] === b));
    why = 'كل عنصر من `A` يطلع منه سهم واحد بالضبط.' + (lone.length ? ' و `' + lone.join(', ') + '` في `B` ما عليها سهم، وهذا عادي.' : '');
  }
  R.sort((p, q) => A.indexOf(p[0]) - A.indexOf(q[0]) || B.indexOf(p[1]) - B.indexOf(q[1]));
  return {
    q: [QE('Let A = ' + fset(A) + ' and B = ' + fset(B) + '. Is R = ' + fpairs(R) + ' a function from A to B?')],
    p: { w: 'choice', opts: ISFN, ok: kind, why: [why, why, why] },
    sol: [{ pic: { k: 'fn', cols: [A, B], maps: [R], fl: ['R'] } }, QA(why)]
  };
} };
G.nfun = { make(r) {
  const m = ri(r, 1, 4), n = ri(r, 2, 4);
  return {
    q: [QE('|A| = ' + m + ' and |B| = ' + n + '. How many functions are there from A to B?')],
    p: { w: 'num', f: [{ l: '|B^A| =', ans: n ** m }] },
    sol: [QE('|B^A| = |B|^|A| = ' + n + '^' + m + ' = ' + n ** m), QA('كل عنصر من `A` يختار صورته من `' + n + '` خيارات، والاختيارات مستقلة: `' + Array(m).fill(n).join(' · ') + ' = ' + n ** m + '`.')]
  };
} };

/* lesson 2 */
G.fimg = { make(r) {
  const A = ['a', 'b', 'c', 'd', 'e'], B = ['1', '2', '3', '4', '5', '6'];
  const f = A.map(a => [a, pk(r, B)]), img = a => f.find(p => p[0] === a)[1];
  const head = 'Let A = {a, b, c, d, e}, B = {1, 2, 3, 4, 5, 6} and f : A → B, f = ' + fpairs(f) + '.';
  const pic = hot => ({ pic: { k: 'fn', cols: [A, B], maps: [f], hot } });
  if (r() < 0.5) {
    const C = someOf(r, A, 2, 3), FC = B.filter(b => C.some(a => img(a) === b));
    return {
      q: [QE(head + '\nLet C = ' + fset(C) + '. Find f(C).'), QA('اختر كل عناصر `f(C)`.')],
      p: { w: 'multi', opts: B.map(b => ({ e: b })), ok: FC.map(b => B.indexOf(b)), okWhy: '`f(C)` هي صور عناصر `C` بس.' },
      sol: [pic([C, FC]), QE(C.map(a => 'f(' + a + ') = ' + img(a)).join(',  ') + '\nf(C) = ' + fset(FC))]
    };
  }
  const D0 = someOf(r, B, 1, 3), PD = A.filter(a => D0.includes(img(a)));
  return {
    q: [QE(head + '\nLet D = ' + fset(D0) + '. Find f⁻¹(D).'), QA('اختر كل عناصر `f⁻¹(D)`. ولو ما فيه ولا عنصر، اختر `∅`.')],
    p: { w: 'multi', opts: A.map(a => ({ e: a })).concat([{ e: '∅' }]), ok: PD.length ? PD.map(a => A.indexOf(a)) : [A.length], okWhy: '`f⁻¹(D)` هي العناصر اللي صورتها داخل `D`.' },
    sol: [pic([PD, D0]), QE(D0.map(b => { const pre = A.filter(a => img(a) === b); return 'f⁻¹(' + b + ') = ' + (pre.length ? fset(pre) : '∅'); }).join('\n') + '\nf⁻¹(D) = ' + (PD.length ? fset(PD) : '∅'))]
  };
} };
G.fint = { make(r) {
  const a = pk(r, [2, 3, -1, -2, -3]), b = ri(r, -5, 6) || 3, lin1 = lin([[a, 'x'], [b, '']]);
  const lo = ri(r, -3, 2), hi = lo + ri(r, 1, 4), lc = r() < 0.5, rc = r() < 0.5, f = x => a * x + b;
  const why = good => (good ? 'نعوض الطرفين، ولأن ' + (a > 0 ? '`f` متزايدة، الترتيب والأقواس تبقى مثل ما هي.' : '`f` متناقصة، الطرفين يتبادلون **ومعهم أقواسهم**.') : 'عوّض الطرفين في `f`، وانتبه للأقواس' + (a < 0 ? ': المعامل سالب، فالطرفين يتبادلون مع أقواسهم.' : '.'));
  if (r() < 0.5) {
    const [y1, y2, c1, c2] = a > 0 ? [f(lo), f(hi), lc, rc] : [f(hi), f(lo), rc, lc];
    const right = ivl(fmtN(y1), fmtN(y2), c1, c2);
    const nb = [a * lo, a * hi].sort((u, v) => u - v);
    const wrong = [ivl(fmtN(f(lo)), fmtN(f(hi)), lc, rc), ivl(fmtN(y1), fmtN(y2), lc, rc), ivl(fmtN(y1), fmtN(y2), !c1, !c2), ivl(fmtN(nb[0]), fmtN(nb[1]), c1, c2), ivl(fmtN(y1), fmtN(y2), true, true), ivl(fmtN(y1), fmtN(y2), false, false)];
    return {
      q: [QE('f : ℝ → ℝ, f(x) = ' + lin1 + '. Find f(C) for C = ' + ivl(fmtN(lo), fmtN(hi), lc, rc) + '.')],
      p: choiceOf(r, right, wrong, why),
      sol: [QE('f(' + fmtN(lo) + ') = ' + fmtN(f(lo)) + ',  f(' + fmtN(hi) + ') = ' + fmtN(f(hi)) + '\nf(C) = ' + right)]
    };
  }
  const p = f(a > 0 ? lo : hi), q = f(a > 0 ? hi : lo);
  const D0 = ivl(fmtN(p), fmtN(q), a > 0 ? lc : rc, a > 0 ? rc : lc);
  const right = ivl(fmtN(lo), fmtN(hi), lc, rc);
  const nd = [p - b, q - b].sort((u, v) => u - v), dl = a > 0 ? lc : rc, dr = a > 0 ? rc : lc;
  const wrong = [ivl(fmtN(lo), fmtN(hi), rc, lc), ivl(fmtN(nd[0]), fmtN(nd[1]), lc, rc), ivl(fmtN(f(p)), fmtN(f(q)), dl, dr), ivl(fmtN(lo), fmtN(hi), !lc, !rc), ivl(fmtN(lo), fmtN(hi), true, true), ivl(fmtN(lo), fmtN(hi), false, false)];
  return {
    q: [QE('f : ℝ → ℝ, f(x) = ' + lin1 + '. Find f⁻¹(D) for D = ' + D0 + '.')],
    p: choiceOf(r, right, wrong, good => (good ? 'حل المتباينة: `' + fmtN(p) + ' ≤ ' + lin1 + ' ≤ ' + fmtN(q) + '` بنفس أنواع الأقواس.' + (a < 0 ? ' ولما تقسم على عدد سالب تنقلب المتباينة.' : '') : 'حل المتباينة اللي تقول إن `f(x)` داخل `D`' + (a < 0 ? '، ولما تقسم على `' + fmtN(a) + '` تنقلب المتباينة.' : '.'))),
    sol: [QE('f⁻¹(D) = {x ∈ ℝ : f(x) ∈ D}\n' + fmtN(p) + ' ≤ ' + lin1 + ' ≤ ' + fmtN(q) + '   (with the brackets of D)\n' + fmtN(p - b) + ' ≤ ' + lin([[a, 'x']]) + ' ≤ ' + fmtN(q - b) + '\nf⁻¹(D) = ' + right)]
  };
} };

/* lessons 3 and 4 */
G.fprops = { make(r) {
  const nA = ri(r, 2, 4), nB = ri(r, 2, 4), A = ['1', '2', '3', '4'].slice(0, nA), B = ['a', 'b', 'c', 'd'].slice(0, nB);
  const perm = shuffleR(r, B);
  const fixed = nA === nB && r() < 0.45 ? A.map((x, i) => [x, perm[i]]) : A.map(x => [x, pk(r, B)]);
  const mp = {};
  fixed.forEach(([x, y]) => { mp[x] = y; });
  const I = fmapInfo({ A, B }, mp);
  return {
    q: [QA('هذي دالة من `A` إلى `B`. هل هي متباينة؟ وهل هي شاملة؟'), QE('A = ' + fset(A) + ',  B = ' + fset(B) + ',  f = ' + fpairs(fixed))],
    p: { w: 'props', pn: 'fn', ans: [I.inj ? 1 : 0, I.surj ? 1 : 0],
      why: [I.inj ? 'كل عنصرين مختلفين في `A` صورهم مختلفة.' : '`f(' + I.dup[0] + ') = f(' + I.dup[1] + ') = ' + I.dup[2] + '` مع إن `' + I.dup[0] + ' ≠ ' + I.dup[1] + '`.',
        I.surj ? 'كل عنصر في `B` عليه سهم.' : '`' + I.lone[0] + '` في `B` ما عليه ولا سهم.'] },
    sol: [{ pic: { k: 'fn', cols: [A, B], maps: [fixed] } }, QA('متباينة: ما فيه عنصر في `B` عليه سهمين. شاملة: ما فيه عنصر في `B` بدون سهم.')]
  };
} };
const oneOver = a => (a < 0 ? '−1/' + (-a) : '1/' + a);
G.linzz = { make(r) {
  const kind = ri(r, 0, 4);
  let dom, rule, inj, surj, wi, ws;
  if (kind <= 1) {
    const a = kind === 0 ? pk(r, [2, 3, 5, -2, -3]) : pk(r, [1, -1]), b = ri(r, -9, 9);
    rule = 'f(n) = ' + lin([[a, 'n'], [b, '']]); dom = 'ℤ → ℤ'; inj = 1;
    wi = 'لو `f(a) = f(b)` فـ `' + lin([[a, 'a'], [b, '']]) + ' = ' + lin([[a, 'b'], [b, '']]) + '`، ونطلع منها `a = b`.';
    if (Math.abs(a) === 1) { surj = 1; ws = 'لأي `m ∈ ℤ` خذ `n = ' + (a === 1 ? lin([[1, 'm'], [-b, '']]) : lin([[b, ''], [-1, 'm']])) + '`، وهو عدد صحيح، و `f(n) = m`.'; }
    else { surj = 0; ws = 'العدد `' + fmtN(b + 1) + '` ما له أصل: `' + lin([[a, 'n'], [b, '']]) + ' = ' + fmtN(b + 1) + '` يعطي `n = ' + oneOver(a) + ' ∉ ℤ`.'; }
  } else if (kind === 2) {
    const a = pk(r, [2, 3, 5, -2, -4]), b = ri(r, -9, 9);
    rule = 'f(x) = ' + lin([[a, 'x'], [b, '']]); dom = 'ℝ → ℝ'; inj = 1; surj = 1;
    wi = 'لو `f(a) = f(b)` فـ `' + lin([[a, 'a'], [b, '']]) + ' = ' + lin([[a, 'b'], [b, '']]) + '`، ونطلع منها `a = b`.';
    ws = 'لأي `y ∈ ℝ` خذ `x = ' + (b ? '(y ' + (b < 0 ? '+ ' + (-b) : '− ' + b) + ')' : 'y') + '/' + par(a) + '`، وهو عدد حقيقي، و `f(x) = y`. هنا القسمة مسموحة لأن المجال `ℝ`.';
  } else if (kind === 3) {
    const h = ri(r, -3, 3), k = ri(r, -4, 6);
    rule = 'f(x) = ' + (h ? '(x ' + (h < 0 ? '+ ' + (-h) : '− ' + h) + ')²' : 'x²') + (k ? (k < 0 ? ' − ' + (-k) : ' + ' + k) : ''); dom = 'ℝ → ℝ'; inj = 0; surj = 0;
    wi = '`f(' + fmtN(h - 1) + ') = f(' + fmtN(h + 1) + ') = ' + fmtN(k + 1) + '` مع إن `' + fmtN(h - 1) + ' ≠ ' + fmtN(h + 1) + '`.';
    ws = 'المربع ما يكون سالب، فـ `f(x) ≥ ' + fmtN(k) + '`. يعني `' + fmtN(k - 1) + '` ما له أصل.';
  } else {
    const L = [
      ['f(n) = n²', 'ℤ → ℤ', 0, 0, '`f(1) = f(−1) = 1`.', '`2` ما له أصل، لأن ما فيه عدد صحيح مربعه `2`.'],
      ['f(n) = n + 1', 'ℕ → ℕ', 1, 0, 'لو `a + 1 = b + 1` فـ `a = b`.', '`1` ما له أصل: `n + 1 = 1` يعطي `n = 0 ∉ ℕ`.'],
      ['f(x) = x³', 'ℝ → ℝ', 1, 1, 'لو `a³ = b³` فـ `a = b`، لأن الجذر التكعيبي وحيد.', 'لأي `y` خذ `x = ∛y`، و `f(x) = y`.'],
      ['f(x) = eˣ', 'ℝ → ℝ', 1, 0, 'لو `eᵃ = eᵇ` ناخذ `ln` للطرفين: `a = b`.', '`eˣ > 0` دايماً، فـ `0` ما له أصل.'],
      ['f(x) = |x|', 'ℝ → ℝ', 0, 0, '`f(2) = f(−2) = 2`.', '`|x| ≥ 0`، فـ `−1` ما له أصل.'],
      ['f(n) = 2n', 'ℤ → E (E = even integers)', 1, 1, 'لو `2a = 2b` فـ `a = b`.', 'كل زوجي `m = 2k`، خذ `n = k ∈ ℤ`.']
    ];
    [rule, dom, inj, surj, wi, ws] = pk(r, L);
  }
  return {
    q: [QE('Let f : ' + dom + ' be defined by ' + rule + '. Is f one-to-one? Is f onto?')],
    p: { w: 'props', pn: 'fn', ans: [inj, surj], why: [wi, ws] },
    sol: [QA('اللي تتحقق تحتاج برهان عام بالقالب، واللي ما تتحقق يكفيها مثال مضاد واحد بأرقام.')]
  };
} };
G.pre = { make(r) {
  if (r() < 0.55) {
    const a = pk(r, [2, 3, 4, 5, -2, -3, 7]), b = ri(r, -9, 9), x = ri(r, -6, 8), y = a * x + b, rule = lin([[a, 'x'], [b, '']]);
    return {
      q: [QE('f(x) = ' + rule + '. Find x such that f(x) = ' + fmtN(y) + '.')],
      p: { w: 'num', neg: true, f: [{ l: 'x =', ans: x }] },
      sol: [QE(rule + ' = ' + fmtN(y) + '\n' + lin([[a, 'x']]) + ' = ' + fmtN(y - b) + '\nx = ' + fmtN(y - b) + ' / ' + par(a) + ' = ' + fmtN(x)), QA('اعزل `x`: انقل الثابت للطرف الثاني، بعدين اقسم على معامل `x`.')]
    };
  }
  const a = pk(r, [2, 3, 4, 6]), c = pk(r, [1, 2, 3, -1, -2]);
  const ds = [];
  for (let d = -Math.abs(a * c); d <= Math.abs(a * c); d++) if (d && (a * c) % d === 0) ds.push(d);
  const d = pk(r, ds), x = c + d, y = a * x / d;
  const den = lin([[1, 'x'], [-c, '']]), rule = a + 'x/(' + den + ')';
  return {
    q: [QE('f(x) = ' + rule + ',  x ≠ ' + fmtN(c) + '. Find x such that f(x) = ' + fmtN(y) + '.')],
    p: { w: 'num', neg: true, f: [{ l: 'x =', ans: x }] },
    sol: [QE('y(' + den + ') = ' + a + 'x\nxy ' + (c < 0 ? '+ ' + (-c) : '− ' + c) + 'y = ' + a + 'x\nx(y − ' + a + ') = ' + lin([[c, 'y']]) + '\nx = ' + lin([[c, 'y']]) + '/(y − ' + a + ') = ' + fmtN(c) + ' · ' + par(y) + '/(' + fmtN(y) + ' − ' + a + ') = ' + fmtN(x)), QA('اضرب في المقام، جمّع حدود `x` في طرف، وطلّع `x` عامل مشترك.')]
  };
} };

/* lesson 4 */
G.nbij = { make(r) {
  const n = ri(r, 2, 5), m = r() < 0.7 ? n : ri(r, 2, 5);
  let nb = 1;
  for (let i = 2; i <= n; i++) nb *= i;
  if (m !== n) nb = 0;
  return {
    q: [QE('|A| = ' + n + ' and |B| = ' + m + '. How many bijective functions are there from A to B? How many functions?')],
    p: { w: 'num', f: [{ l: 'bijections =', ans: nb }, { l: 'functions =', ans: m ** n }] },
    sol: [QE((m === n ? 'bijections: ' + n + '! = ' + range(1, n).reverse().join(' · ') + ' = ' + nb : 'bijections: 0, since |A| ≠ |B|') + '\nfunctions: |B|^|A| = ' + m + '^' + n + ' = ' + m ** n),
      QA(m === n ? 'في التقابل العنصر الأول له `' + n + '` اختيارات، واللي بعده أقل بواحد، لين آخر عنصر له اختيار واحد.' : 'ما فيه تقابل بين مجموعتين منتهيتين عدد عناصرهم مختلف.')]
  };
} };
G.ontox = { make(r) {
  let a, b, c;
  do { a = pk(r, [1, 2, 3, 4, 5, -2, -3]); b = ri(r, -5, 5); c = pk(r, [1, 2, 3, 4, -1, -2]); } while (a * c + b === 0);
  const num = lin([[a, 'x'], [b, '']]), den = lin([[1, 'x'], [-c, '']]), ya = lin([[1, 'y'], [-a, '']]), top = lin([[c, 'y'], [b, '']]);
  const right = '(' + top + ')/(' + ya + ')';
  const wrong = ['(' + lin([[c, 'y'], [-b, '']]) + ')/(' + ya + ')', '(' + top + ')/(' + lin([[a, ''], [-1, 'y']]) + ')',
    '(' + lin([[a, 'y'], [b, '']]) + ')/(' + lin([[1, 'y'], [-c, '']]) + ')', '(' + lin([[b, 'y'], [c, '']]) + ')/(' + ya + ')'];
  return {
    q: [QE('f : ℝ − {' + fmtN(c) + '} → ℝ − {' + fmtN(a) + '}, f(x) = (' + num + ')/(' + den + ').\nTo prove that f is onto, let y ∈ ℝ − {' + fmtN(a) + '}. Which x do you choose?')],
    p: choiceOf(r, right, wrong, good => (good ? 'حل `y = f(x)`: اضرب في المقام، جمّع حدود `x` في طرف، وطلّعها عامل مشترك.' : 'حل `y = f(x)` خطوة خطوة، وانتبه للإشارات. وتأكد: لو عوّضت `x` لازم يطلع `f(x) = y`.')),
    sol: [QE('y(' + den + ') = ' + num + '\n' + lin([[1, 'xy'], [-c, 'y']]) + ' = ' + num + '\nx(' + ya + ') = ' + top + '\nx = ' + right +
      '\nx ≠ ' + fmtN(c) + ': if x = ' + fmtN(c) + ', then ' + top + ' = ' + lin([[c, 'y'], [-a * c, '']]) + ', so ' + fmtN(b) + ' = ' + fmtN(-a * c) + ', which is impossible.'),
      QA('وفي البرهان لا تنسى السطرين: المقام `' + ya + '` مو صفر لأن `y ≠ ' + fmtN(a) + '`، و `x ≠ ' + fmtN(c) + '` بالتناقض.')]
  };
} };

/* lesson 5 */
G.fcomp = { make(r) {
  const a = pk(r, [2, 3, -1, 4, -2]), b = ri(r, -5, 6), c = pk(r, [1, 2, 3, -3]), dd = ri(r, -4, 5), quad = r() < 0.5;
  const f = x => a * x + b, g = quad ? x => x * x + dd : x => c * x + dd;
  const fs = lin([[a, 'x'], [b, '']]), gs = quad ? lin([[1, 'x²'], [dd, '']]) : lin([[c, 'x'], [dd, '']]);
  const k = ri(r, -3, 4);
  return {
    q: [QE('Let f, g : ℝ → ℝ, f(x) = ' + fs + ' and g(x) = ' + gs + '. Compute:')],
    p: { w: 'num', neg: true, f: [{ l: '(g ∘ f)(' + fmtN(k) + ') =', ans: g(f(k)) }, { l: '(f ∘ g)(' + fmtN(k) + ') =', ans: f(g(k)) }] },
    sol: [QE('(g ∘ f)(' + fmtN(k) + ') = g(f(' + fmtN(k) + ')) = g(' + fmtN(f(k)) + ') = ' + fmtN(g(f(k))) + '\n(f ∘ g)(' + fmtN(k) + ') = f(g(' + fmtN(k) + ')) = f(' + fmtN(g(k)) + ') = ' + fmtN(f(g(k)))), QA('`g ∘ f` معناها `f` أول، بعدين `g`. والترتيب يغير الجواب.')]
  };
} };

/* lesson 6 */
G.finv = { make(r) {
  if (r() < 0.6) {
    const a = pk(r, [2, 3, 4, 5, -2, -3]), b = ri(r, -9, 9) || 4, fs = lin([[a, 'x'], [b, '']]);
    const right = a > 0 ? '(x ' + (b < 0 ? '+ ' + (-b) : '− ' + b) + ')/' + a : '(' + fmtN(b) + ' − x)/' + (-a);
    const plus = a > 0 ? '(x ' + (b < 0 ? '− ' + (-b) : '+ ' + b) + ')/' + a : '(' + fmtN(-b) + ' − x)/' + (-a);
    const wrong = [plus, '1/(' + fs + ')', lin([[a, 'x'], [-b, '']]), '(x − ' + Math.abs(a) + ')/' + Math.abs(b)];
    return {
      q: [QE('f : ℝ → ℝ, f(x) = ' + fs + ' is bijective. Find f⁻¹(x).')],
      p: choiceOf(r, right, wrong, good => (good ? 'حل `y = ' + fs + '` لـ `x`، بعدين بدّل الحرف `y` بـ `x`.' : 'حل `y = ' + fs + '` لـ `x` خطوة خطوة. وتأكد: `f(f⁻¹(x))` لازم يرجع `x`.')),
      sol: [QE('y = ' + fs + '\n' + lin([[a, 'x']]) + ' = y ' + (b < 0 ? '+ ' + (-b) : '− ' + b) + '\nx = ' + (a > 0 ? '(y ' + (b < 0 ? '+ ' + (-b) : '− ' + b) + ')/' + a : '(' + fmtN(b) + ' − y)/' + (-a)) + '\nf⁻¹(x) = ' + right)]
    };
  }
  const a = pk(r, [2, 3, 4, 5]), c = pk(r, [1, 2, 3, 4, -1, -2]);
  const dc = lin([[1, 'x'], [-c, '']]), da = lin([[1, 'x'], [-a, '']]);
  const fs = a + 'x/(' + dc + ')', right = lin([[c, 'x']]) + '/(' + da + ')';
  const wrong = [fs, lin([[c, 'x']]) + '/(' + lin([[1, 'x'], [a, '']]) + ')', '(' + dc + ')/(' + a + 'x)', a + 'x/(' + da + ')'];
  return {
    q: [QE('f : ℝ − {' + fmtN(c) + '} → ℝ − {' + a + '}, f(x) = ' + fs + ', is bijective. Find f⁻¹(x).')],
    p: choiceOf(r, right, wrong, good => (good ? 'اضرب في المقام، جمّع حدود `x`، وطلّعها عامل مشترك.' : 'حل `y = ' + fs + '` لـ `x`: اضرب في المقام أول. وانتبه: `f⁻¹(x)` مو `1/f(x)`.')),
    sol: [QE('y(' + dc + ') = ' + a + 'x\nxy ' + (c < 0 ? '+ ' + (-c) : '− ' + c) + 'y = ' + a + 'x\nxy − ' + a + 'x = ' + lin([[c, 'y']]) + '\nx(y − ' + a + ') = ' + lin([[c, 'y']]) + '\nx = ' + lin([[c, 'y']]) + '/(y − ' + a + ')\nf⁻¹(x) = ' + right)]
  };
} };
G.perm = { make(r) {
  const n = pk(r, [3, 4, 4, 5]), N = range(1, n);
  const al = shuffleR(r, N), be = shuffleR(r, N), inv = r() < 0.4;
  const row = (nm, p) => [nm, ...p.map(String)];
  const tbl = { t: { head: ['x', ...N.map(String)], rows: [row('α(x)', al), row('β(x)', be)] } };
  if (inv) {
    const ai = N.map(y => al.indexOf(y) + 1);
    return {
      q: [QE('α and β are permutations of {' + N.join(', ') + '}:'), tbl, QE('Find α⁻¹.')],
      p: { w: 'num', f: N.map(x => ({ l: 'α⁻¹(' + x + ') =', ans: ai[x - 1] })) },
      sol: [QE(N.map(x => 'α(' + ai[x - 1] + ') = ' + x + '  ⟹  α⁻¹(' + x + ') = ' + ai[x - 1]).join('\n')), QA('اقلب الأسهم: دوّر الرقم في صف `α(x)`، واكتب اللي فوقه.')]
    };
  }
  const ab = N.map(x => al[be[x - 1] - 1]);
  return {
    q: [QE('α and β are permutations of {' + N.join(', ') + '}:'), tbl, QE('Find α ∘ β.')],
    p: { w: 'num', f: N.map(x => ({ l: '(α ∘ β)(' + x + ') =', ans: ab[x - 1] })) },
    sol: [QE(N.map(x => '(α ∘ β)(' + x + ') = α(β(' + x + ')) = α(' + be[x - 1] + ') = ' + ab[x - 1]).join('\n')), QA('`α ∘ β` معناها `β` أول: خذ `β(x)` من صفها، بعدين دوّره في الصف العلوي وانزل لـ `α`.')]
  };
} };

/* ===== chapter 11: cardinalities of sets ===== */
const SUPD = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const supN = n => String(n).split('').map(d => SUPD[+d]).join('');

/* lesson 0: the line from one interval onto another */
G.ilin = { make(r) {
  const [a, b] = pk(r, [[0, 1], [0, 1], [0, 2], [1, 2], [1, 3], [0, 3], [2, 4]]);
  const m = ri(r, 2, 5), k = ri(r, -6, 6), c = m * a + k, d = m * b + k;
  const [lc, rc] = pk(r, [[0, 0], [0, 0], [1, 1], [1, 0]]);
  const I1 = ivl(a, b, lc, rc), I2 = ivl(fmtN(c), fmtN(d), lc, rc);
  return {
    q: [QA('الخط من `' + I1 + '` إلى `' + I2 + '` هو `f(x) = mx + k`. وش `m` و `k`؟')],
    p: { w: 'num', neg: true, f: [{ l: 'm =', ans: m }, { l: 'k =', ans: k }] },
    sol: [QE('m = (' + fmtN(d) + ' − ' + par(c) + ')/(' + b + ' − ' + a + ') = ' + (d - c) + '/' + (b - a) + ' = ' + m + '.\n' +
      'f(' + a + ') = ' + fmtN(c) + ':   ' + m + ' · ' + a + ' + k = ' + fmtN(c) + ',  so k = ' + fmtN(k) + '.\n' +
      'f(x) = ' + lin([[m, 'x'], [k, '']]) + ', and f(' + b + ') = ' + fmtN(d) + '.'),
    QA('الطرف اليسار يروح لليسار، واليمين لليمين، والأقواس نفسها.')]
  };
} };

/* lesson 2: the zigzag list of ℤ */
const zf = n => (n % 2 ? (1 - n) / 2 : n / 2);
G.zig = { make(r) {
  const n = ri(r, 2, 30), z = ri(r, -12, 12), nz = z > 0 ? 2 * z : 1 - 2 * z;
  return {
    q: [QE('f : ℕ → ℤ,   f(n) = n/2 if n is even,   f(n) = (1 − n)/2 if n is odd.\nf(1), f(2), f(3), … = 0, 1, −1, 2, −2, 3, …'), QA('وش `f(' + n + ')`؟ ووش `n` اللي يعطي `f(n) = ' + fmtN(z) + '`؟')],
    p: { w: 'num', neg: true, f: [{ l: 'f(' + n + ') =', ans: zf(n) }, { l: 'n =', ans: nz }] },
    sol: [QE((n % 2 ? n + ' is odd:  f(' + n + ') = (1 − ' + n + ')/2 = ' + fmtN(zf(n)) : n + ' is even:  f(' + n + ') = ' + n + '/2 = ' + zf(n)) + '.\n' +
      (z > 0 ? z + ' > 0:  n = 2 · ' + z + ' = ' + nz + ',  and f(' + nz + ') = ' + nz + '/2 = ' + z
        : fmtN(z) + ' ≤ 0:  n = 1 − 2 · ' + par(z) + ' = ' + nz + ',  and f(' + nz + ') = (1 − ' + nz + ')/2 = ' + fmtN(z)) + '.'),
    QA('الموجب `z` مكانه `2z`، والصفر أو السالب مكانه `1 − 2z`.')]
  };
} };

/* lesson 3: f(m, n) = 2ᵐ⁻¹(2n − 1), both ways */
G.pmn = { make(r) {
  const m = ri(r, 1, 4), n = ri(r, 1, 6), v = 2 ** (m - 1) * (2 * n - 1);
  let k = ri(r, 2, 96);
  if (k === v) k += 1;
  let e = 0, q = k;
  while (q % 2 === 0) { q /= 2; e++; }
  const M = e + 1, N = (q + 1) / 2;
  return {
    q: [QE('f : ℕ × ℕ → ℕ,   f(m, n) = 2ᵐ⁻¹(2n − 1).'), QA('احسب `f(' + m + ', ' + n + ')`، وطلّع `(m, n)` اللي يعطي `' + k + '`.')],
    p: { w: 'num', f: [{ l: 'f(' + m + ', ' + n + ') =', ans: v }, { l: k + ':   m =', ans: M }, { l: k + ':   n =', ans: N }] },
    sol: [QE('f(' + m + ', ' + n + ') = 2' + supN(m - 1) + ' · (2 · ' + n + ' − 1) = ' + 2 ** (m - 1) + ' · ' + (2 * n - 1) + ' = ' + v + '.\n' +
      k + ' = 2' + supN(e) + ' · ' + q + ':   m − 1 = ' + e + ' and 2n − 1 = ' + q + ',  so m = ' + M + ' and n = ' + N + '.'),
    QA('العكس: اقسم على `2` لين يطلع عدد فردي. عدد القسمات `m − 1`، والفردي اللي بقى `2n − 1`.')]
  };
} };

/* lesson 4: the digits of b in the diagonal proof */
G.diag = { make(r) {
  const five = [0, 1, 2, 3].map(() => r() < 0.45);
  if (five.every(Boolean) || !five.some(Boolean)) { const j = ri(r, 0, 3); five[j] = !five[j]; }
  const rows = five.map((f5, i) => {
    const d = [0, 1, 2, 3, 4].map(() => ri(r, 0, 9));
    d[i] = f5 ? 5 : pk(r, [0, 1, 2, 3, 4, 6, 7, 8, 9]);
    if (d[4] === 9) d[4] = ri(r, 0, 8);
    if (d.every(x => !x)) d[4] = ri(r, 1, 8);
    return d;
  });
  const b = five.map(f5 => (f5 ? 4 : 5)), I = i => subN(i + 1);
  return {
    q: [QE('In the diagonal proof, suppose\n' + rows.map((d, i) => 'f(' + (i + 1) + ') = 0.' + d.join('') + '…').join('\n') + '\nbᵢ = 4 if aᵢᵢ = 5, and bᵢ = 5 if aᵢᵢ ≠ 5.'), QA('اكتب أول أربع خانات من `b`.')],
    p: { w: 'num', f: b.map((x, i) => ({ l: 'b' + I(i) + ' =', ans: x })) },
    sol: [QE(rows.map((d, i) => 'a' + I(i) + I(i) + ' = ' + d[i] + (d[i] === 5 ? ',  so b' : ' ≠ 5,  so b') + I(i) + ' = ' + b[i] + '.').join('\n') +
      '\nb = 0.' + b.join('') + '…  differs from f(n) in the n-th digit, for every n.'),
    QA('`aᵢᵢ` هي الخانة رقم `i` من العدد رقم `i`: تمشي على القطر.')]
  };
} };

/* lesson 4: finite, denumerable or uncountable */
const CARD = [
  ['{x ∈ ℤ : x² < 10}', 0, 'فيها `7` عناصر، من `−3` إلى `3`.'],
  ['{n ∈ ℕ : n divides 12}', 0, 'فيها `6` عناصر: `1, 2, 3, 4, 6, 12`.'],
  ['P({1, 2, 3})', 0, 'فيها `2³ = 8` مجموعات.'],
  ['{x ∈ ℝ : x² = 4}', 0, 'فيها عنصرين بس: `−2` و `2`.'],
  ['{n ∈ ℕ : n < 1}', 0, 'خالية، لأن `ℕ` يبدأ من `1`. والخالية منتهية.'],
  ['ℤ', 1, 'الترقيم المتعرج `0, 1, −1, 2, −2, …`.'],
  ['ℚ', 1, 'معدودة مع إنها كثيفة: `0, q₁, −q₁, q₂, −q₂, …`.'],
  ['E = {…, −2, 0, 2, 4, …}', 1, 'التقابل `n ↦ 2n` من `ℤ`، و `ℤ` `denumerable`.'],
  ['{n² : n ∈ ℕ}', 1, 'التقابل `n ↦ n²` من `ℕ`.'],
  ['ℕ × ℕ', 1, 'الأقطار، أو التقابل `2ᵐ⁻¹(2n − 1)`.'],
  ['{1/n : n ∈ ℕ}', 1, 'التقابل `1/n ↦ n` مع `ℕ`.'],
  ['the set of prime numbers', 1, 'مجموعة جزئية لا نهائية من `ℕ`.'],
  ['ℤ⁻ = {−1, −2, −3, …}', 1, 'التقابل `z ↦ −z` مع `ℕ`.'],
  ['ℚ ∩ (0, 1)', 1, 'مجموعة جزئية لا نهائية من `ℚ`.'],
  ['ℝ', 2, 'فيها `(0, 1)`، و `(0, 1)` غير معدودة.'],
  ['(0, 1)', 2, 'البرهان القطري.'],
  ['[2, 3]', 2, 'فيها `(2, 3)`، وكل فترة مفتوحة بحجم `ℝ`.'],
  ['the set I of irrational numbers', 2, 'لو كانت معدودة صارت `ℝ = ℚ ∪ I` معدودة.'],
  ['ℝ − ℤ', 2, 'لو كانت معدودة صارت `ℝ = (ℝ − ℤ) ∪ ℤ` معدودة.'],
  ['P(ℕ)', 2, 'لا نهائية، وكانتور يعطي `|ℕ| < |P(ℕ)|`، فما هي `denumerable`.'],
  ['(0, 0.001)', 2, 'فترة مفتوحة، وكل فترة مفتوحة بحجم `ℝ` مهما كانت قصيرة.']
];
const CARDO = [{ a: 'منتهية' }, { a: '`denumerable`: معدودة لا نهائية' }, { a: 'غير معدودة' }];
const cardWhy = (i, kind) => [
  'مو منتهية: عناصرها ما تخلص.',
  kind === 0 ? 'مو `denumerable`: هي منتهية، و `denumerable` لازم تكون لا نهائية.' : 'مو `denumerable`: أكبر من `ℕ`، فما تنرقّم.',
  kind === 0 ? 'مو غير معدودة: المنتهية معدودة.' : 'مو غير معدودة: تقدر ترقّمها، فهي معدودة.'
][i];
G.card = { make(r) {
  const [set, kind, why] = pk(r, CARD);
  return {
    q: [QE(set), QA('وش نوع هالمجموعة؟')],
    p: { w: 'choice', fix: 1, opts: CARDO, ok: kind, why: CARDO.map((_, i) => (i === kind ? why : cardWhy(i, kind) + ' ' + why)) },
    sol: [QA('المنتهية والـ `denumerable` كلها معدودة. وغير المعدودة: `ℝ` وفتراتها، والأعداد غير النسبية، و `P(ℕ)`.')]
  };
} };

/* lesson 5: the set B = {x ∈ A : x ∉ g(x)} of Cantor's proof */
G.cant = { make(r) {
  const n = r() < 0.7 ? 3 : 4, A = range(1, n);
  const g = A.map(() => A.filter(() => r() < 0.45));
  const S = s => (s.length ? setStr(s) : '∅');
  const B = A.filter(x => !g[x - 1].includes(x)), In = A.filter(x => g[x - 1].includes(x));
  const plus = A.find(x => !B.includes(x));
  const wrong = [S(In), S(A), '∅', S(g[0]), plus ? S(B.concat(plus).sort((x, y) => x - y)) : S(A.slice(1))];
  const p = choiceOf(r, S(B), wrong, ok => (ok ? 'تمشي على كل عنصر: يدخل `B` بس لو هو **مو** داخل صورته.' : 'هذي مو `B`. شيك كل عنصر: يدخل `B` بس لو هو **مو** داخل صورته.'));
  p.a = '`B =`';
  return {
    q: [QE('Let A = ' + setStr(A) + ' and g : A → P(A) with\n' + A.map(x => 'g(' + x + ') = ' + S(g[x - 1])).join(',   ') + '.\nFind B = {x ∈ A : x ∉ g(x)}.')],
    p,
    sol: [QE(A.map(x => (B.includes(x) ? x + ' ∉ g(' + x + ') = ' + S(g[x - 1]) + ',  so ' + x + ' ∈ B.' : x + ' ∈ g(' + x + ') = ' + S(g[x - 1]) + ',  so ' + x + ' ∉ B.')).join('\n') +
      '\nHence B = ' + S(B) + ', and B ≠ g(x) for every x ∈ A: they differ at x itself.')]
  };
} };

function gst(name) {
  let g = S.gen[name];
  if (!isObj(g) || !(g.seed > 0)) g = S.gen[name] = { seed: 1 + Math.floor(Math.random() * 999983), right: 0, solved: 0 };
  return g;
}
function genPart(name) {
  const g = gst(name), uid = 'g.' + name + '.' + g.seed, k = uid + '.0';
  if (!PARTS[k]) {
    const it = G[name].make(rng(g.seed));
    PARTS[k] = { x: { uid, gen: name, q: it.q, sol: it.sol, parts: [it.p] }, p: it.p, i: 0, mode: 'g', k };
  }
  return PARTS[k];
}
for (const c of CHS) {
  c.D.gen = (name, seed) => G[name].make(rng(seed));
  c.D.genSeed = name => withCh(c, () => gst(name).seed);
  c.D.genNames = () => Object.keys(G);
}


/* ---------- parts, items, steps ---------- */
function partHTML(k) {
  const P = PARTS[k], p = P.p, s = st(k), w = wOf(P);
  const exam = P.mode === 'x', sub = exam && S.test.sub, rv = XM && !exam && !!s.rv;
  const c = { k, exam, sub, lock: (sub && w !== 'self' && w !== 'xw') || rv };
  let fb = null;
  if (!exam && s.fb) fb = s.fb;
  if (sub && w !== 'self' && w !== 'xw') {
    const r = W[w].check(p, s);
    fb = { ok: r.ok, msg: r.empty ? '<b>ما جاوبت.</b>' : r.msg };
  }
  if ((w === 'num' || w === 'fill') && (sub || (!exam && s.fb))) c.marks = W[w].marks(p, s);
  c.fbOn = exam ? sub : s.v != null && !!s.fb;
  let h = `<div class="part" data-part="${k}">`;
  const pa = XM && p.xa != null ? p.xa : toWrite(p.a, [p]);
  if (pa) h += `<p class="pa">${ar(pa)}</p>`;
  if (p.q) h += blocks(p.q);
  h += W[w].html(p, s, c);
  if (!exam && NEEDCHK.has(w)) {
    if (rv) h += autoAns(P) + retryRow(k);
    else {
      const giveUp = XM && AUTO.has(w) && !S.done[k] && !(P.mode === 'g' && s.fb && s.fb.ok);
      h += `<div class="row"><button type="button" class="btn pri" data-act="chk" data-k="${k}" data-fk="chk-${k}">تحقق</button>${CLEAR.has(w) ? `<button type="button" class="btn ghost" data-act="clr" data-k="${k}" data-fk="clr-${k}">ابدأ من جديد</button>` : ''}${giveUp ? `<button type="button" class="btn ghost" data-act="rv" data-k="${k}" data-fk="rv-${k}">ما عرفت، اعرض الجواب</button>` : ''}</div>`;
    }
  }
  const fc = fb ? fb.c || (fb.ok ? 'ok' : 'no') : '';
  h += `<div class="fb${fc ? ' ' + fc : ''}" role="status">${fb ? fb.msg : ''}</div>`;
  if (w === 'xw' && !exam && s.sh && (s.gu || s.g != null)) h += retryRow(k);
  return h + '</div>';
}
const OKMARK = '<span class="okmark">تم</span>';
const REVMARK = '<span class="revmark">راجعها</span>';
const markOf = x => (itemDone(x) ? OKMARK : itemRev(x) ? REVMARK : '');
const nTxt = (n, w1, w2, w3, w11) => (n === 1 ? w1 : n === 2 ? w2 : '`' + n + '` ' + (n <= 10 ? w3 : w11));
const markTxt = n => (n === 1 ? 'درجة واحدة' : n === 2 ? 'درجتين' : '`' + n + '` درجات');
/* in write mode the solution stays hidden until every part of the item is solved, compared or given up */
function solBox(x) {
  if (!x.sol) return '';
  const on = solOn(x), body = on && !solIn(x) ? `<details class="sol"${XM ? ' open' : ''}><summary>${ar(solLbl(x))}</summary>${blocks(x.sol)}</details>` : '';
  return `<div class="solw" data-sol="${x.uid}" data-on="${on ? 1 : 0}">${body}</div>`;
}
function itemBody(x) {
  return `${blocks(XM && x.xq ? x.xq : x.q)}${x.parts.map((p, i) => partHTML(x.uid + '.' + i)).join('')}${x.hint ? `<details class="hint"><summary>تلميح</summary>${blocks(x.hint)}</details>` : ''}${solBox(x)}`;
}
function itemHTML(x) {
  const done = itemDone(x), rev = !done && itemRev(x), t = toWrite(x.t, x.parts);
  const head = `${t ? `<h3>${ar(t)}</h3>` : ''}${x.src ? `<span class="src">${ar(x.src)}</span>` : ''}${x.mk ? `<span class="mk">${ar(markTxt(x.mk))}</span>` : ''}${markOf(x)}`;
  return `<article class="card ex${x.ex ? ' exq' : ''}${done ? ' done' : ''}${rev ? ' rev' : ''}" data-ex="${x.uid}"><header class="ch">${head}</header>${itemBody(x)}</article>`;
}
function methodHTML(x) {
  let h = `<ol class="do">${x.do.map(d => `<li>${ar(d)}</li>`).join('')}</ol>`;
  if (x.write) h += `<div class="wrt"><p class="lbl">${ar(x.wl || 'اكتب في الورقة كذا:')}</p><div class="en paper" dir="ltr" lang="en">${en(x.write)}</div></div>`;
  if (x.traps) h += `<div class="traps"><p class="lbl">انتبه</p><ul>${x.traps.map(d => `<li>${ar(d)}</li>`).join('')}</ul></div>`;
  return h;
}
const thHTML = th => (Array.isArray(th) ? blocks(th) : `<p>${ar(th)}</p>`);
function workedHTML(w) {
  const id = w.uid, tot = w.steps.length, shown = Math.min(S.wk[id] || 0, tot);
  const li = w.steps.map((s, i) => `<li${i >= shown ? ' hidden' : ''}><span class="sn">${m(i + 1)}</span><div class="sb">${s.th ? `<div class="th"><p class="lbl">فكّر</p>${thHTML(s.th)}</div>` : ''}${s.wr ? `<div class="wr"><p class="lbl">اكتب</p><div class="en paper" dir="ltr" lang="en">${en(s.wr)}</div></div>` : ''}</div></li>`).join('');
  let btns = '';
  if (shown < tot) {
    btns += `<button type="button" class="btn pri" data-act="step" data-id="${id}" data-fk="step-${id}">${shown ? 'الخطوة الجاية' : 'ابدأ الحل'}: ${m(shown + 1)} من ${m(tot)}</button>`;
    btns += `<button type="button" class="btn" data-act="all" data-id="${id}" data-fk="all-${id}">اعرض الحل كامل</button>`;
  } else btns += `<button type="button" class="btn ghost" data-act="hide" data-id="${id}" data-fk="hide-${id}">خبّ الحل وجرّب لحالك</button>`;
  return `<div class="wk" data-wk="${id}">${blocks(w.q)}<ol class="wsteps">${li}</ol>${shown === 0 ? `<p class="tip">${ar('فكّر في أول خطوة قبل ما تضغط.')}</p>` : ''}<div class="row">${btns}</div></div>`;
}
/* two right answers are enough: after that the page says so, and the next question is only offered */
function gmetaHTML(name) {
  const r = gst(name).right;
  return ar('حليت صح: `' + r + '`') + (r >= 2 ? `<span class="enough">${ar((r === 2 ? 'حليته صح مرتين' : 'حليته صح `' + r + '` مرات') + '، وهذا يكفي. كمّل للي بعده.')}</span>` : '');
}
function genHTML(name) {
  const g = gst(name), P = genPart(name);
  return `<div class="gen" data-gen="${name}"><p class="gmeta">${gmetaHTML(name)}</p>${blocks(P.x.q)}${partHTML(P.k)}${solBox(P.x)}<div class="row"><button type="button" class="btn${g.right >= 2 ? ' ghost' : ''}" data-act="gnew" data-g="${name}" data-fk="gnew-${name}">سؤال جديد</button></div></div>`;
}
function stepHTML(stp, i) {
  const k = stp.k, check = k === 'check', done = check && itemDone(stp), rev = check && !done && itemRev(stp);
  const hh = toWrite(stp.h, stepItems(stp).flatMap(x => x.parts));
  let h = `<section class="st st-${k}${stp.opt ? ' st-opt' : ''}${done ? ' done' : ''}${rev ? ' rev' : ''}" data-step="${i}"${check ? ` data-ex="${stp.uid}"` : ''} tabindex="-1"><p class="kind">${stp.opt ? 'تمارين زيادة، اختيارية' : KIND[k]}${check ? markOf(stp) : ''}</p>`;
  if (hh) h += `<h2>${ar(hh)}</h2>`;
  if (k === 'idea' || k === 'sum') h += blocks(stp.b);
  else if (check) h += itemBody(stp);
  else if (k === 'method') h += methodHTML(stp);
  else if (k === 'worked') h += workedHTML(stp);
  else if (LISTK.has(k) && stp.opt) h += `<details class="opt"><summary>${ar('اعرض ' + nTxt(stp.items.length, 'تمرين واحد', 'تمرينين', 'تمارين', 'تمرين'))}</summary>${blocks(stp.b)}${stp.items.map(itemHTML).join('')}</details>`;
  else if (LISTK.has(k)) h += blocks(stp.b) + stp.items.map(itemHTML).join('');
  else if (k === 'gen') h += blocks(stp.b) + genHTML(stp.g);
  return h + '</section>';
}

/* ---------- views ---------- */
function progHTML(L) {
  const s = lessonStats(L);
  let t = 'قريت `' + s.rev + '` من `' + s.tot + '` خطوة';
  if (s.q) t += '، وحليت `' + s.qd + '` من `' + s.q + '` تمرين';
  if (s.e) t += '، و `' + s.ed + '` من `' + s.e + '` سؤال اختبار';
  if (s.r) t += '. و `' + s.r + '` ' + (s.r === 1 ? 'تمرين يحتاج' : 'تمارين تحتاج') + ' مراجعة';
  return `<div class="bar" aria-hidden="true"><i data-pct="${s.pct}"></i></div><p class="pmeta">${ar(t + '.')}</p>`;
}
function countdown() {
  const now = new Date(), d0 = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const days = Math.round((new Date(2026, 11, 20) - d0) / 86400000);
  if (days < 0) return '';
  const t = days === 0 ? 'النهائي اليوم. بالتوفيق!' : days === 1 ? 'باقي يوم واحد على النهائي: الأحد `20` ديسمبر.' : days === 2 ? 'باقي يومين على النهائي: الأحد `20` ديسمبر.' : 'باقي `' + days + '` أيام على النهائي: الأحد `20` ديسمبر.';
  return `<p class="count">${ar(t)}</p>`;
}
function clock(t) {
  const d = new Date(t), mi = d.getMinutes();
  let h = d.getHours();
  const pm = h >= 12;
  h = h % 12 || 12;
  return `${m(h + ':' + String(mi).padStart(2, '0'))} ${pm ? 'م' : 'ص'}`;
}
function planTimes() {
  let t = S.plan.t0 || Date.now();
  return D.PLAN.map(b => {
    const mins = b.L != null ? D.META[b.L].mins : b.mins, o = { b, mins, start: t };
    t += mins * 60000;
    return o;
  });
}
function planRow(o) {
  const b = o.b, time = `<p class="tt">${clock(o.start)}</p>`;
  if (b.brk) return `<li class="tli brk">${time}<div class="tb"><h3>${ar('استراحة `' + b.mins + '` دقايق')}</h3><p>${ar(b.a)}</p></div></li>`;
  if (b.rev) return `<li class="tli">${time}<div class="tb"><p class="tn">${ar('`' + b.mins + '` دقيقة')}</p><h3>${ar(b.t)}</h3><p>${ar(b.a)}</p><a class="btn" href="${H('sheet')}">افتح الملخص</a></div></li>`;
  const M = D.META[b.L], L = LES(b.L), tn = `<p class="tn">${ar('الدرس `' + M.n + '` · `' + M.mins + '` دقيقة')}`;
  if (!L) return `<li class="tli soon">${time}<div class="tb">${tn}</p><h3>${ar(M.t)}</h3><p>${ar(M.sub)}</p><p class="soonl">قيد التجهيز، ينزل هنا بعد شوي.</p></div></li>`;
  const s = lessonStats(L);
  return `<li class="tli${s.fin ? ' done' : ''}">${time}<div class="tb">${tn}${s.fin ? OKMARK : ''}</p><h3><a href="${H('lesson-' + M.n)}">${ar(M.t)}</a></h3><p>${ar(M.sub)}</p>${b.star ? `<p class="flag">${ar(b.star)}</p>` : ''}<div class="bar" aria-hidden="true"><i data-pct="${s.pct}"></i></div><p class="pmeta">${ar('قريت `' + s.rev + '` من `' + s.tot + '` خطوة.')}</p></div></li>`;
}
/* a faint drawing of the chapter's idea behind the plan's title: a partition (9), a function's arrows (10),
   the diagonal through the list of a diagonal proof (11) */
function heroArt() {
  const sw = 'fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"';
  const dots = pts => pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="currentColor"/>`).join('');
  let g;
  if (CH.n === 10) {
    const id = 'ha' + (++UID);
    const ar1 = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" ${sw} marker-end="url(#${id})"/>`;
    g = `<defs>${marker(id)}</defs><ellipse cx="52" cy="90" rx="40" ry="74" ${sw}/><ellipse cx="190" cy="90" rx="40" ry="74" ${sw}/>${dots([[52, 45], [52, 90], [52, 135], [190, 38], [190, 74], [190, 110], [190, 146]])}${ar1(62, 45, 176, 72)}${ar1(62, 90, 176, 40)}${ar1(62, 135, 176, 110)}`;
  } else if (CH.n === 11) {
    const P = [];
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) P.push([40 + 52 * j, 30 + 40 * i]);
    g = dots(P) + [0, 1, 2, 3].map(i => `<circle cx="${40 + 52 * i}" cy="${30 + 40 * i}" r="15" ${sw}/>`).join('') + `<line x1="20" y1="15" x2="214" y2="166" ${sw} stroke-dasharray="2 12"/>`;
  } else {
    g = `<rect x="6" y="6" width="230" height="168" rx="26" ${sw}/><path d="M92 6 C 78 66, 112 112, 84 174" ${sw}/><path d="M92 92 C 134 74, 186 106, 236 86" ${sw}/>${dots([[38, 52], [54, 120], [34, 150], [140, 40], [196, 52], [162, 130], [208, 140]])}`;
  }
  return `<svg class="hart" viewBox="0 0 242 180" aria-hidden="true" focusable="false">${g}</svg>`;
}
function viewPlan() {
  const T = planTimes(), t0 = S.plan.t0, last = T[T.length - 1], end = last.start + last.mins * 60000;
  const nx = LOADED().find(L => !lessonStats(L).fin);
  const I = INFO();
  let h = `<section class="hero">${heroArt()}<div class="in"><p class="eyebrow">${ar(I.eyebrow)}</p><h1>${ar(I.h1)}</h1>`;
  h += `<p class="lead">${ar(I.lead)}</p>`;
  if (t0) h += `<p class="started">${ar('بديت الساعة')} ${clock(t0)}${ar('، والخطة تخلص تقريباً')} ${clock(end)}.</p>`;
  h += '<div class="row">';
  if (!t0) h += `<button type="button" class="btn big on" data-act="plan" data-fk="plan">ابدأ الخطة الحين</button>`;
  if (nx) h += `<a class="btn big ${t0 ? 'on' : 'line'}" href="${H('lesson-' + nx.n)}">${ar((revOf(nx) > 1 ? 'كمّل' : 'افتح') + ' الدرس `' + nx.n + '`')}</a>`;
  if ((D.EXAMS || []).length) h += `<a class="btn big line" href="${H('exams')}">أسئلة الاختبارات</a>`;
  h += `</div>${countdown()}</div></section>`;
  h += exCard() + modeCard();
  h += `<section class="wrap"><h2>${t0 ? ar(I.mine) : 'الخطة لو بديت الحين'}</h2><ol class="tl">${T.map(planRow).join('')}</ol>`;
  if (t0) h += `<p class="sub">${ar('تأخرت أو تقدمت؟')} <button type="button" class="link" data-act="plan" data-fk="plan">احسب الأوقات من الحين</button></p>`;
  h += `</section><section class="wrap more2"><div class="card"><h3>اختبار تجريبي</h3><p>${ar(I.testCard)}</p><a class="btn" href="${H('test')}">افتح الاختبار</a></div>`;
  h += `<div class="card"><h3>ملخص ليلة الاختبار</h3><p>${ar(I.sheetCard)}</p><a class="btn" href="${H('sheet')}">افتح الملخص</a></div></section>`;
  h += `<section class="wrap"><p class="sub">${ar('تقدمك ينحفظ في هذا الجهاز بس.')} <button type="button" class="link" data-act="reset" data-fk="reset">امسح تقدمي</button></p></section>`;
  return h;
}
/* the switch between the two ways of practising, and the write-mode review list */
function modeHTML() {
  const b = (v, lab) => `<button type="button" data-act="mode" data-v="${v}" data-fk="mode-${v}" aria-pressed="${(v === 'x') === XM}">${lab}</button>`;
  return `<div class="mode" role="group" aria-label="طريقة التمارين"><span class="ml">التمارين:</span><span class="seg">${b('x', 'اكتب بيدك')}${b('c', 'اختر من خيارات')}</span></div>`;
}
function revItems() {
  const out = [];
  LOADED().forEach(L => L.steps.forEach(stp => stepItems(stp).forEach(x => { if (itemRev(x)) out.push([L, x]); })));
  return out;
}
function modeCard() {
  let h = `<section class="wrap"><div class="card modec"><h2>طريقة حل التمارين</h2>${modeHTML()}`;
  h += `<p class="sub">${ar(XM
    ? 'تحل في ورقتك، بعدين تضغط «قارن» وتصحح نفسك: صح أو ناقص أو غلط. مثل الاختبار بالضبط، ما فيه خيارات.'
    : 'تختار من خيارات وتتصحح فوراً. أسرع، بس الجواب قدامك قبل ما تفكر، والاختبار ما فيه خيارات.')} ${ar('كل طريقة لها تقدم لحالها.')}</p>`;
  if (XM) {
    const n = revItems().length;
    h += `<div class="row"><a class="btn" href="${H('review')}">${ar(n ? 'راجع أخطائك: `' + n + '`' : 'راجع أخطائك')}</a><span class="sub">${ar(n ? 'تمارين غلطت فيها أو ما عرفتها.' : 'اللي تغلط فيه يتجمع هنا.')}</span></div>`;
  }
  return h + '</div></section>';
}
function viewReview() {
  const list = XM ? revItems() : [];
  let h = `<header class="lhead"><div class="in"><p class="crumb"><a href="${H('plan')}">${ar(INFO().crumb)}</a></p><h1>راجع أخطائك</h1>`;
  if (!XM) h += `<p class="lead">${ar('هذي الصفحة تجمع التمارين اللي غلطت فيها أو ما عرفتها في طريقة «اكتب بيدك».')}</p>${modeHTML()}`;
  else if (!list.length) h += `<p class="lead">${ar('ما عندك ولا تمرين يحتاج مراجعة. اللي تصححه «ناقص» أو «غلط»، أو تضغط فيه «ما عرفت»، يتجمع هنا.')}</p>`;
  else h += `<p class="lead">${ar('عندك `' + list.length + '` ' + (list.length === 1 ? 'تمرين' : 'تمارين') + ' غلطت فيها أو ما عرفتها. اضغط «جرّب مرة ثانية» تحت كل واحد، وحله من جديد في ورقتك.')}</p>`;
  h += '</div></header><div class="wrap">';
  let last = null;
  for (const [L, x] of list) {
    if (L !== last) { h += `<h2 class="revh">${ar('الدرس `' + L.n + '`: ' + L.t)}</h2>`; last = L; }
    h += itemHTML(x);
  }
  return h + `<div class="row"><a class="btn pri" href="${H('plan')}">ارجع للخطة</a></div></div>`;
}
/* past exam questions of the chapter, grouped by type (D.EXAMS), most frequent first; the items are the lessons' own */
function exStats() {
  let n = 0, d = 0;
  (D.EXAMS || []).forEach(g => g.ids.forEach(u => { const x = IT[u]; if (x) { n++; if (itemDone(x)) d++; } }));
  return { n, d, pct: n ? Math.round(100 * d / n) : 0 };
}
function exProgHTML() {
  const s = exStats();
  return `<div class="bar" aria-hidden="true"><i data-pct="${s.pct}"></i></div><p class="pmeta">${ar('حليت `' + s.d + '` من `' + s.n + '` سؤال اختبار.')}</p>`;
}
function exCard() {
  const G = D.EXAMS || [];
  if (!G.length) return '';
  const s = exStats();
  return `<section class="wrap"><div class="card xcard"><p class="kind">المسار السريع</p><h2>أسئلة الاختبارات السابقة</h2><p>${ar('كل أسئلة الفصل في الاختبارات السابقة: ' + nTxt(s.n, 'سؤال واحد', 'سؤالين', 'أسئلة', 'سؤال') + ' في ' + nTxt(G.length, 'نوع واحد', 'نوعين', 'أنواع', 'نوع') + '، الأكثر تكراراً أول، وكل جواب مكتوب مثل ما تكتبه في الاختبار مع شرحه. لو وقتك ضيق ابدأ هنا، وارجع للدرس بس في النوع اللي تغلط فيه.')}</p><div data-xprog>${exProgHTML()}</div><div class="row"><a class="btn pri" href="${H('exams')}">افتح أسئلة الاختبارات</a></div></div></section>`;
}
function viewExams() {
  const G = D.EXAMS || [];
  if (!G.length) return viewEmpty('أسئلة الاختبارات');
  let h = `<header class="lhead"><div class="in"><p class="crumb"><a href="${H('plan')}">${ar(INFO().crumb)}</a></p><h1>أسئلة الاختبارات السابقة</h1>`;
  h += `<p class="lead">${ar('كل سؤال جا من هذا الفصل في اختبار سابق، مجمّع حسب نوعه. الأنواع مرتبة: الأكثر تكراراً والأقرب للنهائي أول. لكل نوع: اقرأ القالب، حل أسئلته في ورقتك، وإذا ضاع عليك شي افتح درسه.')}</p>`;
  h += `${modeHTML()}<div data-xprog>${exProgHTML()}</div></div></header><div class="wrap">`;
  h += `<nav class="xtoc" aria-label="أنواع الأسئلة"><p class="lbl">الأنواع</p><ol>${G.map((g, i) => `<li><button type="button" class="link" data-act="jump" data-id="xg-${i}" data-fk="jump-${i}">${ar(g.t)}</button> <span class="sub">${ar(nTxt(g.ids.length, 'سؤال واحد', 'سؤالين', 'أسئلة', 'سؤال'))}</span></li>`).join('')}</ol></nav>`;
  G.forEach((g, i) => {
    h += `<section class="xg" id="xg-${i}" tabindex="-1"><header class="xgh"><p class="kind">${ar('النوع `' + (i + 1) + '`')}${g.hot ? ` <span class="hot">${ar(g.hot)}</span>` : ''}</p><h2>${ar(g.t)}</h2><p class="xmeta">${ar(g.fr)}</p></header>`;
    if (g.tpl) h += `<details class="tpl"><summary>${ar('القالب: كيف يُكتب جواب هذا النوع')}</summary>${blocks(g.tpl)}</details>`;
    h += g.ids.map(u => IT[u]).filter(Boolean).map(itemHTML).join('');
    h += `<p class="sub"><a href="${H('lesson-' + g.L)}">${ar('شرح هذا النوع في الدرس `' + g.L + '`')}</a></p></section>`;
  });
  return h + `<div class="row"><a class="btn pri" href="${H('test')}">بعدها: الاختبار التجريبي</a><a class="btn" href="${H('plan')}">${ar(INFO().crumb)}</a></div></div>`;
}
function moreHTML(L) {
  const s = lessonStats(L);
  if (!s.fin) return `<button type="button" class="btn pri big" data-act="more" data-l="${L.n}" data-fk="more">كمّل</button><p class="sub">${ar('الخطوة `' + s.rev + '` من `' + s.tot + '`')} · <button type="button" class="link" data-act="showall" data-l="${L.n}" data-fk="showall">اعرض الدرس كامل</button></p>`;
  const nx = LES(L.n + 1);
  return `<div class="fin"><h2>${ar('خلصت الدرس `' + L.n + '`')}</h2><p>${ar('ارجع لأي تمرين ما حليته، وبعدها كمّل.')}</p><div class="row">${nx ? `<a class="btn pri big" href="${H('lesson-' + nx.n)}">${ar('الدرس الجاي: ' + nx.t)}</a>` : `<a class="btn pri big" href="${H('plan')}">ارجع للخطة</a>`}</div></div>`;
}
function viewLesson(L) {
  let h = `<header class="lhead"><div class="in"><p class="crumb"><a href="${H('plan')}">${ar(INFO().crumb)}</a></p><p class="lno">${ar('الدرس `' + L.n + '`' + (L.sec ? ' · القسم `' + L.sec + '`' : '') + ' · `' + L.mins + '` دقيقة')}</p><h1>${ar(L.t)}</h1>`;
  h += `<div class="goal"><p class="lbl">بنهاية الدرس تقدر:</p><ul>${L.goal.map(g => `<li>${ar(g)}</li>`).join('')}</ul></div>${modeHTML()}<div data-prog="${L.n}">${progHTML(L)}</div></div></header>`;
  h += `<div class="wrap"><div class="steps" data-steps="${L.n}">${L.steps.slice(0, revOf(L)).map(stepHTML).join('')}</div><div class="more" data-more="${L.n}">${moreHTML(L)}</div></div>`;
  return h;
}
function viewSoon(n) {
  const M = D.META[n];
  return `<section class="wrap"><p class="crumb"><a href="${H('plan')}">${ar(INFO().crumb)}</a></p><h1>${ar(M ? M.t : 'الدرس')}</h1><p>${ar('هذا الدرس قيد التجهيز، وبينزل هنا بعد شوي. ابدأ باللي قبله.')}</p><a class="btn pri" href="${H('plan')}">ارجع للخطة</a></section>`;
}
const testTotal = () => D.TEST.reduce((t, x) => t + x.parts.reduce((a, p) => a + p.mk, 0), 0);
const testMins = () => INFO().mins || 40;
function scoreTest() {
  let tot = 0;
  const per = D.TEST.map(x => {
    let sc = 0, mk = 0;
    x.parts.forEach((p, i) => { const k = x.id + '.' + i, r = W[wOf(PARTS[k])].check(p, st(k)); sc += p.mk * r.score; mk += p.mk; });
    tot += sc;
    return { x, sc, mk };
  });
  return { tot, per };
}
function resultHTML() {
  const { tot, per } = scoreTest();
  const rows = per.map((r, i) => `<tr><td>${m(i + 1)}</td><td>${m(fmtS(r.sc) + ' / ' + r.mk)}</td><td>${r.sc < r.mk - 1e-9 ? `<a href="${H('lesson-' + r.x.l)}">${ar('راجع الدرس `' + r.x.l + '`')}</a>` : OKMARK}</td></tr>`).join('');
  return `<h2 tabindex="-1" data-reshead>نتيجتك</h2><p class="score">${m(fmtS(tot))} <span class="sub">من</span> ${m(testTotal())}</p>
<p class="sub">${ar(XM
    ? 'الأسئلة المكتوبة تصححها بنفسك: تحت كل سؤال جوابه، قارن واختر صح أو ناقص أو غلط، وفي البراهين علّم النقاط اللي في حلك. والدرجة تتحدث مباشرة.'
    : 'أسئلة البرهان تتصحح بنفسك: تحت كل سؤال منها نموذج، علّم النقاط اللي في حلك، والدرجة تتحدث مباشرة.')}</p>
<div class="tw"><table class="res"><thead><tr><th scope="col">السؤال</th><th scope="col">درجتك</th><th scope="col">المراجعة</th></tr></thead><tbody>${rows}</tbody></table></div>`;
}
function timerTxt() {
  const left = Math.max(0, testMins() * 60 - Math.floor((Date.now() - S.test.t0) / 1000));
  if (!left) return ar('انتهى الوقت. سلّم الحين.');
  return ar('الوقت الباقي: `' + String(Math.floor(left / 60)).padStart(2, '0') + ':' + String(left % 60).padStart(2, '0') + '`');
}
function timerHTML() {
  if (S.test.sub) return '';
  if (!S.test.t0) return `<div class="row"><button type="button" class="btn" data-act="timer" data-fk="timer">ابدأ المؤقت: ${m(testMins())} دقيقة</button></div>`;
  return `<div class="row"><span class="timer" data-timer>${timerTxt()}</span><button type="button" class="btn ghost" data-act="timer" data-fk="timer">أوقف المؤقت</button></div>`;
}
function viewEmpty(h1) {
  return `<section class="wrap"><p class="crumb"><a href="${H('plan')}">${ar(INFO().crumb)}</a></p><h1>${h1}</h1><p>${ar('قيد التجهيز، وبينزل هنا بعد ما تخلص الدروس. ابدأ بالدروس من الخطة.')}</p><a class="btn pri" href="${H('plan')}">ارجع للخطة</a></section>`;
}
function viewTest() {
  if (!D.TEST.length) return viewEmpty('اختبار تجريبي');
  const sub = S.test.sub;
  let h = `<header class="lhead"><div class="in"><p class="crumb"><a href="${H('plan')}">${ar(INFO().crumb)}</a></p><h1>اختبار تجريبي</h1><p class="lead">${ar(INFO().testLead)}</p>`;
  if (!sub) h += `<p class="sub">${ar('ما فيه تصحيح فوري هنا. جاوب كل الأسئلة، وبعدين اضغط «سلّم الاختبار» تحت. أسئلة البرهان تكتبها على ورقة.')}</p>`;
  h += timerHTML() + '</div></header><div class="wrap">';
  if (sub) h += `<section class="card result" data-res>${resultHTML()}</section>`;
  h += D.TEST.map((x, qi) => {
    const mk = x.parts.reduce((a, p) => a + p.mk, 0);
    return `<article class="card ex exq" data-ex="${x.id}"><header class="ch"><h3>${ar('السؤال `' + (qi + 1) + '`')}</h3><span class="mk">${ar(markTxt(mk))}</span></header>${blocks(XM && x.xq ? x.xq : x.q)}${x.parts.map((p, i) => partHTML(x.id + '.' + i)).join('')}${sub && x.sol ? `<details class="sol"><summary>${hasSt(x) ? 'الحل النموذجي مع الشرح' : 'الحل النموذجي'}</summary>${blocks(x.sol)}</details>` : ''}</article>`;
  }).join('');
  h += `<div class="row">${sub ? '<button type="button" class="btn pri big" data-act="retest" data-fk="retest">أعد الاختبار من جديد</button>' : '<button type="button" class="btn pri big" data-act="sub" data-fk="sub">سلّم الاختبار</button>'}</div></div>`;
  return h;
}
function viewSheet() {
  if (!D.SHEET.length) return viewEmpty('ملخص ليلة الاختبار');
  return `<header class="lhead"><div class="in"><p class="crumb"><a href="${H('plan')}">${ar(INFO().crumb)}</a></p><h1>ملخص ليلة الاختبار</h1><p class="lead">${ar('الفصل كله في صفحة وحدة. التعاريف بالإنجليزي مثل ما تجي في الاختبار.')}</p></div></header><div class="wrap">${D.SHEET.map(s => `<section class="card"><h2>${ar(s.h)}</h2>${blocks(s.b)}</section>`).join('')}<div class="row"><a class="btn pri" href="${H('test')}">الاختبار التجريبي</a><a class="btn" href="${H('plan')}">${ar(INFO().crumb)}</a></div></div>`;
}

/* ---------- render ---------- */
function bars(root) { (root || document).querySelectorAll('[data-pct]').forEach(el => { el.style.width = el.dataset.pct + '%'; }); }
function renderTop() {
  const top = document.querySelector('.top');
  if (!top) return;
  const cur = view.startsWith('lesson-') || view === 'review' ? 'plan' : view;
  const tab = (v, lab) => `<a href="${H(v)}"${v === cur ? ' aria-current="page"' : ''}>${lab}</a>`;
  const chs = CHS.map(c => `<a class="chb" href="#${c.pre}plan"${c === CH ? ' aria-current="true"' : ''} aria-label="الفصل ${c.n}">${m(c.n)}</a>`).join('');
  top.innerHTML = `<div class="chs" role="group" aria-label="اختر الفصل"><span class="chl">الفصل</span>${chs}</div><div class="tabs">${tab('plan', 'الخطة')}${(D.EXAMS || []).length ? tab('exams', '<span class="xw">أسئلة </span>الاختبارات') : ''}${tab('test', '<span class="xw">اختبار </span>تجريبي')}${tab('sheet', 'الملخص')}</div>`;
  const t = INFO().title;
  if (t) document.title = plain(t);
}
function render() {
  const main = document.getElementById('main');
  if (view === 'plan') main.innerHTML = viewPlan();
  else if (view.startsWith('lesson-')) { const n = +view.slice(7), L = LES(n); main.innerHTML = L ? viewLesson(L) : viewSoon(n); }
  else if (view === 'test') main.innerHTML = viewTest();
  else if (view === 'review') main.innerHTML = viewReview();
  else if (view === 'exams') main.innerHTML = viewExams();
  else main.innerHTML = viewSheet();
  renderTop();
  bars(main);
}
function lastCh() {
  let n = null;
  try { n = localStorage.getItem(LASTKEY); } catch (e) { /* storage blocked */ }
  return CHS.find(c => String(c.n) === n) || CHS[CHS.length - 1];
}
function route() {
  const h = location.hash.slice(1);
  let c = CHS.find(x => x.pre && h.startsWith(x.pre)), v;
  if (c) v = h.slice(c.pre.length);
  else if (h) { c = CHS.find(x => !x.pre) || CHS[0]; v = h; }
  else { c = lastCh(); v = 'plan'; }
  if (!c.views.includes(v)) v = 'plan';
  const changed = v !== view || c !== CH;
  useCh(c);
  try { localStorage.setItem(LASTKEY, String(c.n)); } catch (e) { /* storage blocked */ }
  view = v;
  render();
  setupTimer();
  if (changed) { window.scrollTo(0, 0); const mn = document.getElementById('main'); if (mn) mn.focus({ preventScroll: true }); }
}
function setupTimer() {
  clearInterval(timerId);
  if (view !== 'test' || !S.test.t0 || S.test.sub) return;
  timerId = setInterval(() => {
    const el = document.querySelector('[data-timer]');
    if (!el) { clearInterval(timerId); return; }
    el.innerHTML = timerTxt();
  }, 1000);
}
function focusFk(fk, k) {
  let el = fk ? document.querySelector(`[data-fk="${fk}"]`) : null;
  if (!el && k) {
    const part = document.querySelector(`[data-part="${k}"]`);
    el = part && (part.querySelector('[data-act="pick"]') || part.querySelector('[data-act="chk"]') || part.querySelector('[data-act]'));
  }
  if (el) el.focus({ preventScroll: true });
}
function refreshProg() {
  document.querySelectorAll('[data-xprog]').forEach(el => { el.innerHTML = exProgHTML(); bars(el); });
  document.querySelectorAll('[data-prog]').forEach(el => { const L = LES(+el.dataset.prog); if (L) { el.innerHTML = progHTML(L); bars(el); } });
}
/* an item's «تم» / «راجعها» mark can change both ways in write mode (grades change, «جرّب مرة ثانية») */
function setMarks(el, x) {
  const d = itemDone(x), r = !d && itemRev(x), hd = el.querySelector('.ch, .kind');
  el.classList.toggle('done', d);
  el.classList.toggle('rev', r);
  if (hd) {
    hd.querySelectorAll('.okmark, .revmark').forEach(e => e.remove());
    if (d || r) hd.insertAdjacentHTML('beforeend', d ? OKMARK : REVMARK);
  }
}
function updSol(x) {
  const el = document.querySelector(`[data-sol="${x.uid}"]`);
  if (el && el.dataset.on !== (solOn(x) ? '1' : '0')) el.outerHTML = solBox(x);
}
function rerenderPart(k, fk) {
  const el = document.querySelector(`[data-part="${k}"]`);
  if (!el) return;
  const P = PARTS[k];
  el.outerHTML = partHTML(k);
  if (P.mode === 'p') {
    const card = document.querySelector(`[data-ex="${P.x.uid}"]`);
    if (card) setMarks(card, P.x);
    updSol(P.x);
    refreshProg();
  } else if (P.mode === 'g') {
    const gm = document.querySelector(`[data-gen="${P.x.gen}"] .gmeta`);
    if (gm) gm.innerHTML = gmetaHTML(P.x.gen);
    updSol(P.x);
  } else if (S.test.sub) {
    const res = document.querySelector('[data-res]');
    if (res) res.innerHTML = resultHTML();
  }
  focusFk(fk, k);
}
function rerenderWk(id, fk) {
  const el = document.querySelector(`[data-wk="${id}"]`);
  if (!el) return;
  el.outerHTML = workedHTML(WK[id]);
  const nf = document.querySelector(`[data-fk="${fk}"]`);
  if (nf) nf.focus({ preventScroll: true });
}
function rerenderFig(sel, fn, fk) {
  const el = document.querySelector(sel);
  if (!el) return;
  el.innerHTML = fn();
  focusFk(fk);
}
function runCheck(k, fk) {
  const P = PARTS[k], s = st(k);
  const r = W[wOf(P)].check(P.p, s);
  s.fb = { ok: r.vis != null ? r.vis : r.ok, msg: r.msg };
  if (r.ok) markDone(k);
  save();
  rerenderPart(k, fk);
}
const smooth = () => (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth');

/* ---------- events ---------- */
function onClick(e) {
  const t = e.target.closest('[data-act]');
  if (!t || t.disabled) return;
  const a = t.dataset.act, k = t.dataset.k, fk = t.dataset.fk;
  if (k && !PARTS[k]) return;
  const locked = k && PARTS[k].mode === 'x' && S.test.sub && !['self', 'xw'].includes(wOf(PARTS[k]));
  if (locked) return;
  const s = k ? st(k) : null;
  switch (a) {
    case 'jump': {
      const el = document.getElementById(t.dataset.id);
      if (el) { el.scrollIntoView({ behavior: smooth(), block: 'start' }); el.focus({ preventScroll: true }); }
      break;
    }
    case 'more': {
      const L = LES(+t.dataset.l);
      if (!L) break;
      const r = revOf(L);
      if (r >= L.steps.length) break;
      S.rev[L.n] = r + 1;
      save();
      const box = document.querySelector(`[data-steps="${L.n}"]`);
      box.insertAdjacentHTML('beforeend', stepHTML(L.steps[r], r));
      bars(box);
      document.querySelector(`[data-more="${L.n}"]`).innerHTML = moreHTML(L);
      refreshProg();
      const sec = box.querySelector(`[data-step="${r}"]`);
      if (sec) { sec.scrollIntoView({ block: 'start', behavior: smooth() }); sec.focus({ preventScroll: true }); }
      break;
    }
    case 'showall': { const L = LES(+t.dataset.l); if (L) { S.rev[L.n] = L.steps.length; save(); render(); focusFk('more'); } break; }
    case 'plan': S.plan.t0 = Date.now(); save(); render(); focusFk('plan'); break;
    case 'gnew': {
      const name = t.dataset.g, g = gst(name);
      delete S.ws['g.' + name + '.' + g.seed + '.0'];
      g.seed = (g.seed * 48271 + 11) % 2147483647 || 1;
      g.solved = 0;
      save();
      const box = document.querySelector(`[data-gen="${name}"]`);
      if (box) { box.outerHTML = genHTML(name); focusFk('gnew-' + name); }
      break;
    }
    case 'step': case 'all': case 'hide': {
      const id = t.dataset.id, w = WK[id];
      const cur = S.wk[id] || 0;
      S.wk[id] = a === 'step' ? Math.min(cur + 1, w.steps.length) : a === 'all' ? w.steps.length : 0;
      save();
      const done = S.wk[id] >= w.steps.length;
      rerenderWk(id, a === 'hide' ? 'step-' + id : done ? 'hide-' + id : fk);
      break;
    }
    case 'pv': s.v[+t.dataset.i] = +t.dataset.v; s.fb = null; save(); rerenderPart(k, fk); break;
    case 'chk': runCheck(k, fk); break;
    case 'clr': {
      const P = PARTS[k];
      if (P.p.w === 'builder') { s.r[s.t] = []; s.ok[s.t] = false; }
      else if (P.p.w === 'order') s.seq = [];
      else if (P.p.w === 'groups') s.g = {};
      else if (P.p.w === 'fmap') s.m = {};
      s.fb = null; save(); rerenderPart(k, fk);
      break;
    }
    case 'cell': {
      const arr = s.r[s.t] || (s.r[s.t] = []), pr = t.dataset.p, j = arr.indexOf(pr);
      if (j >= 0) arr.splice(j, 1); else arr.push(pr);
      s.ok[s.t] = false; s.fb = null; save(); rerenderPart(k, fk);
      break;
    }
    case 'tgt': s.t = +t.dataset.i; s.fb = null; save(); rerenderPart(k, fk); break;
    case 'fm': { const a2 = t.dataset.a, b2 = t.dataset.b; if (s.m[a2] === b2) delete s.m[a2]; else s.m[a2] = b2; s.fb = null; save(); rerenderPart(k, fk); break; }
    case 'opt': {
      const P = PARTS[k];
      s.v = +t.dataset.i;
      if (P.mode !== 'x') { const r = W.choice.check(P.p, s); s.fb = { ok: r.ok, msg: r.msg }; if (r.ok) markDone(k); }
      save(); rerenderPart(k, fk);
      break;
    }
    case 'mopt': {
      const i = +t.dataset.i, j = s.v.indexOf(i);
      if (j >= 0) s.v.splice(j, 1); else s.v.push(i);
      s.fb = null; save(); rerenderPart(k, fk);
      break;
    }
    case 'pick': s.seq.push(+t.dataset.i); s.fb = null; save(); rerenderPart(k, null); break;
    case 'unpick': s.seq.splice(+t.dataset.i, 1); s.fb = null; save(); rerenderPart(k, null); break;
    case 'brush': s.b = +t.dataset.i; save(); rerenderPart(k, fk); break;
    case 'gel': { const el = t.dataset.v; s.g[el] = s.g[el] === s.b ? 0 : s.b; s.fb = null; save(); rerenderPart(k, fk); break; }
    case 'open': s.open = true; save(); rerenderPart(k, 'rub-' + k + '-0'); break;
    /* write mode */
    case 'cmp': s.sh = 1; save(); rerenderPart(k, 'gr-' + k + '-1'); break;
    case 'gu': s.sh = 1; s.gu = 1; s.g = 0; s.fb = { ok: false, msg: GAVEUP }; unDone(k); save(); rerenderPart(k, 'retry-' + k); break;
    case 'gr': {
      const v = +t.dataset.v;
      if (!s.sh && PARTS[k].mode !== 'x') break;
      s.g = v;
      if (PARTS[k].mode !== 'x') {
        s.fb = { ok: v === 1, c: v === 0.5 ? 'hm' : '', msg: GRMSG[v] };
        if (v === 1) markDone(k); else unDone(k);
      }
      save(); rerenderPart(k, fk);
      break;
    }
    case 'retry': {
      const P = PARTS[k], w = wOf(P), n = W[w].init(P.p);
      n.w = w; boxOf(P)[k] = n; unDone(k); save();
      rerenderPart(k, w === 'xw' ? 'cmp-' + k : 'chk-' + k);
      break;
    }
    case 'rv': s.rv = 1; s.fb = null; save(); rerenderPart(k, 'retry-' + k); break;
    case 'mode': setMode(t.dataset.v); break;
    case 'hn': S.hero.n = +t.dataset.v; S.hero.pick = null; save(); rerenderFig('[data-hero]', heroInner, fk); break;
    case 'hp': S.hero.pick = +t.dataset.v; save(); rerenderFig('[data-hero]', heroInner, fk); break;
    case 'zop': S.zn.op = t.dataset.v; S.zn.cell = null; save(); rerenderFig('[data-zn]', znInner, fk); break;
    case 'zc': S.zn.cell = [+t.dataset.a, +t.dataset.b]; save(); rerenderFig('[data-zn]', znInner, fk); break;
    case 'timer': S.test.t0 = S.test.t0 ? 0 : Date.now(); save(); render(); setupTimer(); focusFk('timer'); break;
    case 'sub': {
      S.test.sub = true; S.test.t0 = 0; save(); render(); setupTimer();
      const hd = document.querySelector('[data-reshead]');
      if (hd) { hd.scrollIntoView({ block: 'start' }); hd.focus({ preventScroll: true }); }
      break;
    }
    case 'retest': S.test = { a: {}, sub: false, t0: 0 }; save(); render(); window.scrollTo(0, 0); break;
    case 'reset':
      if (t.dataset.arm === '1') { S = DEF(); if (XM) CH.SX = S; else CH.SC = S; save(); render(); focusFk('reset'); }
      else {
        t.dataset.arm = '1'; t.textContent = 'متأكد؟ اضغط مرة ثانية';
        setTimeout(() => { if (t.isConnected) { t.dataset.arm = ''; t.textContent = 'امسح تقدمي'; } }, 4000);
      }
      break;
    default: break;
  }
}
function setMode(v) {
  if ((v !== 'x' && v !== 'c') || v === CH.mode) return;
  CH.mode = v;
  try { localStorage.setItem(MODEKEY(CH), v); } catch (e) { /* storage blocked */ }
  useCh(CH);
  render();
  setupTimer();
  focusFk('mode-' + v);
}
function onChange(e) {
  const t = e.target, a = t.dataset && t.dataset.act;
  if (!a) return;
  if (a === 'zn') { S.zn.n = +t.value; S.zn.cell = null; save(); rerenderFig('[data-zn]', znInner, 'zn-sel'); return; }
  const k = t.dataset.k;
  if (!k || !PARTS[k]) return;
  const P = PARTS[k], s = st(k);
  if (a === 'fill') {
    if (P.mode === 'x' && S.test.sub) return;
    s.v[+t.dataset.i] = t.value === '' ? null : +t.value;
    s.fb = null; save(); rerenderPart(k, t.dataset.fk);
  } else if (a === 'rub') {
    s.c[+t.dataset.i] = t.checked;
    if (P.mode !== 'x') {
      const r = W.self.check(P.p, s);
      s.fb = r.ok ? { ok: true, msg: r.msg } : null;
      if (r.ok) markDone(k);
    }
    save(); rerenderPart(k, t.dataset.fk);
  }
}
function onInput(e) {
  const t = e.target;
  if (!t.dataset || t.dataset.act !== 'num') return;
  const k = t.dataset.k;
  if (!PARTS[k]) return;
  st(k).v[+t.dataset.i] = t.value;
  t.classList.remove('good', 'bad'); t.removeAttribute('aria-invalid');
  save();
}
function onKey(e) {
  const t = e.target;
  if (e.key === 'Enter' && t.dataset && t.dataset.act === 'num' && PARTS[t.dataset.k] && PARTS[t.dataset.k].mode !== 'x') {
    e.preventDefault();
    runCheck(t.dataset.k, t.dataset.fk);
  }
}

/* ---------- boot ---------- */
function start(data) {
  const SS = data && isObj(data.SS) ? data.SS : {};
  const SX = data && isObj(data.SX) ? data.SX : {}, MD = data && isObj(data.MD) ? data.MD : {};
  for (const c of CHS) {
    c.SC = restore(SS[c.n] || (c.n === 9 && data && data.S) || load(c.key));
    const sx = SX[c.n] || load(c.key + '-x');
    c.SX = sx ? restore(sx) : null;
    c.mode = MD[c.n] === 'x' || MD[c.n] === 'c' ? MD[c.n] : loadMode(c);
    c.PARTS = {}; c.WK = {}; c.IT = {};
    useCh(c);
    index();
    c.views = ['plan', ...D.META.map(M => 'lesson-' + M.n), 'exams', 'test', 'sheet', 'review'];
  }
  useCh(CHS[0]);
  if (window.__ch9off) window.__ch9off();
  document.addEventListener('click', onClick);
  document.addEventListener('change', onChange);
  document.addEventListener('input', onInput);
  document.addEventListener('keydown', onKey);
  window.addEventListener('hashchange', route);
  window.__ch9off = () => {
    document.removeEventListener('click', onClick);
    document.removeEventListener('change', onChange);
    document.removeEventListener('input', onInput);
    document.removeEventListener('keydown', onKey);
    window.removeEventListener('hashchange', route);
    clearInterval(timerId);
  };
  view = '';
  route();
}
window.claude?.hot?.snapshot?.(() => ({
  SS: Object.fromEntries(CHS.map(c => [c.n, c.SC])),
  SX: Object.fromEntries(CHS.filter(c => c.SX).map(c => [c.n, c.SX])),
  MD: Object.fromEntries(CHS.map(c => [c.n, c.mode]))
}));
if (window.claude?.hot?.ready) window.claude.hot.ready(start);
else start(window.claude?.hot?.data ?? {});
}
