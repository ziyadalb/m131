'use strict';
{
/* Engine for the chapter 9 site. Content lives in content.js (window.CH9).
   Bidi rule: Arabic strings mark every number, English word or symbol with backticks;
   ar() turns each marked piece into an isolated LTR <bdi>. English blocks are separate LTR boxes. */
const D = window.CH9;
const KEY = 'm131-ch09-v1';
const VIEWS = ['start', 'lesson-1', 'lesson-2', 'lesson-3', 'lesson-4', 'lesson-5', 'lesson-6', 'test', 'sheet'];
const PROPN = ['انعكاسية', 'تناظرية', 'متعدية'];
const PROPE = ['Reflexive', 'Symmetric', 'Transitive'];
const PROPX = ['الانعكاسية', 'التناظر', 'التعدي'];
const NEEDCHK = new Set(['props', 'builder', 'multi', 'num', 'fill', 'order', 'groups']);
const CLEAR = new Set(['builder', 'order', 'groups']);

const DEF = () => ({
  v: 1, done: {}, ws: {}, wk: {}, fast: false, last: '',
  test: { a: {}, sub: false, t0: 0 },
  hero: { n: 3, pick: null },
  zn: { n: 6, op: '·', cell: null }
});
let S = DEF();
let view = '';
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
function load() { try { const r = localStorage.getItem(KEY); return r ? JSON.parse(r) : null; } catch (e) { return null; } }
function restore(o) {
  const s = DEF();
  if (!o || typeof o !== 'object' || o.v !== 1) return s;
  for (const k of ['done', 'ws', 'wk']) if (o[k] && typeof o[k] === 'object') s[k] = o[k];
  s.fast = !!o.fast;
  s.last = typeof o.last === 'string' ? o.last : '';
  if (o.test && typeof o.test === 'object') {
    if (o.test.a && typeof o.test.a === 'object') s.test.a = o.test.a;
    s.test.sub = !!o.test.sub;
    s.test.t0 = +o.test.t0 || 0;
  }
  if (o.hero) {
    if ([2, 3, 4, 5, 6].includes(o.hero.n)) s.hero.n = o.hero.n;
    s.hero.pick = Number.isInteger(o.hero.pick) ? o.hero.pick : null;
  }
  if (o.zn) {
    if (o.zn.n >= 2 && o.zn.n <= 12) s.zn.n = o.zn.n;
    if (o.zn.op === '+' || o.zn.op === '·') s.zn.op = o.zn.op;
    s.zn.cell = Array.isArray(o.zn.cell) ? o.zn.cell : null;
  }
  return s;
}

/* ---------- index of parts ---------- */
const PARTS = {}, WK = {};
function index() {
  D.LESSONS.forEach(L => {
    L.worked.forEach(w => { WK[w.id] = w; });
    L.practice.forEach(x => x.parts.forEach((p, i) => { PARTS[x.id + '.' + i] = { x, p, i, mode: 'p', L }; }));
  });
  D.TEST.forEach(x => x.parts.forEach((p, i) => { PARTS[x.id + '.' + i] = { x, p, i, mode: 'x' }; }));
}
function st(k) {
  const P = PARTS[k];
  const box = P.mode === 'x' ? S.test.a : S.ws;
  let s = box[k];
  if (!s || s.w !== P.p.w) { s = W[P.p.w].init(P.p); s.w = P.p.w; box[k] = s; }
  return s;
}
const markDone = k => { if (PARTS[k].mode === 'p') S.done[k] = 1; };
const itemDone = x => x.parts.every((_, i) => S.done[x.id + '.' + i]);
function lessonStats(L) {
  let tot = 0, got = 0;
  L.practice.filter(x => !S.fast || x.star).forEach(x => x.parts.forEach((_, i) => { tot++; if (S.done[x.id + '.' + i]) got++; }));
  return { tot, got, pct: tot ? Math.round(100 * got / tot) : 0 };
}

/* ---------- blocks ---------- */
function blocks(arr) { return (arr || []).map(block).join(''); }
function block(b) {
  if (typeof b === 'string') return `<p>${ar(b)}</p>`;
  if (b.a != null) return `<p>${ar(b.a)}</p>`;
  if (b.e != null) return `<div class="en" dir="ltr" lang="en">${en(b.e)}</div>`;
  if (b.t) return mtable(b.t);
  if (b.ul) return `<ul class="ul">${b.ul.map(x => `<li>${ar(x)}</li>`).join('')}</ul>`;
  if (b.pic) return figure(b.pic);
  return '';
}
function mtable(t) {
  const head = `<tr>${t.head.map(c => `<th scope="col">${esc(c)}</th>`).join('')}</tr>`;
  const body = t.rows.map(r => `<tr>${r.map((c, i) => (i ? `<td>${esc(c)}</td>` : `<th scope="row">${esc(c)}</th>`)).join('')}</tr>`).join('');
  return `<div class="tw" dir="ltr"><table class="mt"><thead>${head}</thead><tbody>${body}</tbody></table></div>`;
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
  let inner = '';
  if (p.k === 'rel') inner = relSvg(p.set, p.R.map(([x, y]) => x + ',' + y), p);
  else if (p.k === 'bip') inner = bipSvg(p);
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
  init: () => ({ v: [null, null, null] }),
  html(p, s, c) {
    return `<div class="props">${PROPN.map((nm, i) => `<div class="prow"><span>${nm} ${m(PROPE[i])}</span><span class="seg">${[1, 0].map(v => `<button type="button" data-act="pv" data-k="${c.k}" data-i="${i}" data-v="${v}" data-fk="pv-${c.k}-${i}-${v}" aria-pressed="${s.v[i] === v}"${dis(c)}>${v ? 'نعم' : 'لا'}</button>`).join('')}</span></div>`).join('')}</div>`;
  },
  check(p, s) {
    if (s.v.some(v => v === null)) return { ok: false, score: 0, empty: true, msg: 'اختر جواب لكل خاصية.' };
    const bad = p.ans.map((a, i) => (a !== s.v[i] ? i : -1)).filter(i => i >= 0);
    if (bad.length) return { ok: false, score: 0, msg: `<b>مو صح.</b> راجع ${bad.map(i => PROPX[i]).join(' و ')}.` };
    const why = p.why ? `<ul>${p.why.map((w, i) => `<li>${p.ans[i] ? '' : 'مو '}${PROPN[i]}: ${ar(w)}</li>`).join('')}</ul>` : '';
    return { ok: true, score: 1, msg: '<b>صح.</b>' + why };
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
    h += `<div class="bwrap"><div class="tw" dir="ltr"><table class="grid"><thead>${head}</thead><tbody>${body}</tbody></table></div>${relSvg(set, sortPairs(set, [...R]))}</div>`;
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
    return `<div class="opts">${p.opts.map((o, i) => {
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
    return `<div class="opts">${p.opts.map((o, i) => {
      const on = s.v.includes(i);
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
      return `<div class="nrow" dir="ltr"><label class="nl" for="n-${c.k}-${i}">${esc(f.l)}</label><input id="n-${c.k}-${i}" class="ni${cls}" type="text" inputmode="numeric" autocomplete="off" spellcheck="false" data-act="num" data-k="${c.k}" data-i="${i}" data-fk="num-${c.k}-${i}" value="${esc(s.v[i] == null ? '' : s.v[i])}"${cls === ' bad' ? ' aria-invalid="true"' : ''}${dis(c)}>${f.r ? `<span class="nl">${esc(f.r)}</span>` : ''}</div>`;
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
      return `<select class="${cls}" data-act="fill" data-k="${c.k}" data-i="${i}" data-fk="fill-${c.k}-${i}" aria-label="blank ${i + 1}"${dis(c)}><option value="">…</option>${b.o.map((o, oi) => `<option value="${oi}"${s.v[i] === oi ? ' selected' : ''}>${esc(o)}</option>`).join('')}</select>`;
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

/* ---------- parts and cards ---------- */
function partHTML(x, p, i, mode) {
  const k = x.id + '.' + i, s = st(k);
  const exam = mode === 'x', sub = exam && S.test.sub;
  const c = { k, exam, sub, lock: sub && p.w !== 'self' };
  let fb = null;
  if (!exam && s.fb) fb = s.fb;
  if (sub && p.w !== 'self') {
    const r = W[p.w].check(p, s);
    fb = { ok: r.ok, msg: r.empty ? '<b>ما جاوبت.</b>' : r.msg };
  }
  if ((p.w === 'num' || p.w === 'fill') && (sub || (!exam && s.fb))) c.marks = W[p.w].marks(p, s);
  c.fbOn = exam ? sub : s.v != null && !!s.fb;
  let h = `<div class="part" data-part="${k}">`;
  if (p.a) h += `<p class="pa">${ar(p.a)}</p>`;
  if (p.q) h += blocks(p.q);
  h += W[p.w].html(p, s, c);
  if (!exam && NEEDCHK.has(p.w)) {
    h += `<div class="row"><button type="button" class="btn pri" data-act="chk" data-k="${k}" data-fk="chk-${k}">تحقق</button>${CLEAR.has(p.w) ? `<button type="button" class="btn ghost" data-act="clr" data-k="${k}" data-fk="clr-${k}">ابدأ من جديد</button>` : ''}</div>`;
  }
  h += `<div class="fb${fb ? (fb.ok ? ' ok' : ' no') : ''}" role="status">${fb ? fb.msg : ''}</div></div>`;
  return h;
}
const OKMARK = '<span class="okmark">تم</span>';
function exHTML(x) {
  const done = itemDone(x);
  return `<article class="card ex${done ? ' done' : ''}" data-ex="${x.id}">
<header class="ch"><h3>${x.star ? '<span class="star" aria-label="مهم">★</span> ' : ''}${ar(x.t)}</h3>${x.src ? `<span class="src">${ar(x.src)}</span>` : ''}${done ? OKMARK : ''}</header>
${blocks(x.q)}${x.parts.map((p, i) => partHTML(x, p, i, 'p')).join('')}
${x.hint ? `<details class="hint"><summary>تلميح</summary>${blocks(x.hint)}</details>` : ''}
${x.sol ? `<details class="sol"><summary>الحل</summary>${blocks(x.sol)}</details>` : ''}
</article>`;
}
function workedHTML(w) {
  const shown = Math.min(S.wk[w.id] || 0, w.steps.length), tot = w.steps.length;
  const steps = w.steps.map((stp, i) => `<li${i >= shown ? ' hidden' : ''}><span class="sn">${m(i + 1)}</span><div>${blocks(stp)}</div></li>`).join('');
  let btns = '';
  if (shown < tot) {
    btns += `<button type="button" class="btn pri" data-act="step" data-id="${w.id}" data-fk="step-${w.id}">الخطوة ${m(shown + 1)} من ${m(tot)}</button>`;
    btns += `<button type="button" class="btn" data-act="all" data-id="${w.id}" data-fk="all-${w.id}">اعرض الحل كامل</button>`;
  }
  if (shown > 0) btns += `<button type="button" class="btn ghost" data-act="hide" data-id="${w.id}" data-fk="hide-${w.id}">إخفاء الحل</button>`;
  return `<article class="card wk" data-wk="${w.id}" tabindex="-1">
<header class="ch"><h3>${ar(w.t)}</h3>${w.src ? `<span class="src">${ar(w.src)}</span>` : ''}</header>
${blocks(w.q)}<ol class="steps">${steps}</ol>
${shown === 0 ? `<p class="tip">${ar('فكّر في أول خطوة قبل ما تضغط.')}</p>` : ''}<div class="row">${btns}</div>
</article>`;
}

/* ---------- views ---------- */
function progHTML(L) {
  const s = lessonStats(L);
  const tail = s.tot && s.got === s.tot ? '. ممتاز، خلصت تمارين الدرس.' : '.';
  return `<div class="bar" aria-hidden="true"><i data-pct="${s.pct}"></i></div><p class="pmeta">${ar('حليت `' + s.got + '` من `' + s.tot + '` أجزاء' + (S.fast ? ' في المسار السريع' : '') + tail)}</p>`;
}
function fastToggle() {
  return `<div class="fastrow"><button type="button" class="tog" data-act="fast" data-fk="fast" aria-pressed="${S.fast}"><span class="star">★</span> المسار السريع</button><span class="sub">${ar(S.fast ? 'شغال: تشوف التمارين المهمة بس.' : 'يعرض التمارين المهمة بس، لو وقتك ضيق.')}</span></div>`;
}
function countdown() {
  const now = new Date(), t0 = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const d = Math.round((new Date(2026, 11, 20) - t0) / 86400000);
  if (d < 0) return '';
  let t;
  if (d === 0) t = 'النهائي اليوم، الله يوفقك.';
  else if (d === 1) t = 'باقي يوم واحد على النهائي: الأحد `20` ديسمبر.';
  else if (d === 2) t = 'باقي يومين على النهائي: الأحد `20` ديسمبر.';
  else if (d <= 10) t = 'باقي `' + d + '` أيام على النهائي: الأحد `20` ديسمبر.';
  else t = 'باقي `' + d + '` يوم على النهائي: الأحد `20` ديسمبر.';
  return `<p class="count">${ar(t)}</p>`;
}
function viewStart() {
  const nextV = /^lesson-[1-6]$/.test(S.last) ? S.last : 'lesson-1';
  const Ln = D.LESSONS[+nextV.slice(7) - 1];
  const started = Object.keys(S.done).length > 0 || !!S.last;
  let h = `<section class="hero"><h1>علاقات التكافؤ من الصفر</h1>
<p class="lead">${ar('شرح الفصل `9` في ست دروس قصيرة: فكرة بسيطة، وأمثلة محلولة تنكشف خطوة خطوة، وتمارين تحلها وتتصحح لك فوراً. وبالأخير اختبار تجريبي بأسلوب النهائي.')}</p>
<div class="row"><a class="btn pri" href="#${nextV}">${started ? 'كمّل: ' + ar(Ln.t) : 'ابدأ الدرس الأول'}</a><a class="btn" href="#test">الاختبار التجريبي</a><a class="btn" href="#sheet">ملخص ليلة الاختبار</a></div>
${countdown()}</section>`;
  h += `<figure class="fig" data-hero>${heroInner()}</figure>`;
  h += `<section><h2>الدروس</h2>${fastToggle()}<ol class="path">${D.LESSONS.map(L => {
    const s = lessonStats(L);
    return `<li><a href="#lesson-${L.n}"><div class="ptop"><span class="pnum">${m(L.n)}</span><span class="ptitle">${ar(L.t)}</span>${s.tot && s.got === s.tot ? OKMARK : ''}</div><p class="pmeta">${ar(L.ask)}</p><div class="bar" aria-hidden="true"><i data-pct="${s.pct}"></i></div><p class="pmeta">${ar('القسم `' + L.sec + '`، تقريباً `' + L.mins + '` دقيقة. حليت `' + s.got + '` من `' + s.tot + '`.')}</p></a></li>`;
  }).join('')}</ol></section>`;
  h += `<section class="two"><div class="card"><h2>${ar('وش يجيك في النهائي')}</h2>${blocks(D.HOME.exam)}</div><div class="card"><h2>كيف تذاكر هنا</h2>${blocks(D.HOME.how)}</div></section>`;
  h += `<div class="row"><button type="button" class="btn ghost" data-act="reset" data-fk="reset">امسح تقدمي</button></div>`;
  return h;
}
function viewLesson(L) {
  let h = `<header class="lhead"><p class="kick">${ar('الدرس `' + L.n + '` من `6`، القسم `' + L.sec + '`، تقريباً `' + L.mins + '` دقيقة')}</p><h1>${ar(L.t)}</h1><p class="lq">${ar(L.ask)}</p><div class="prog" data-prog="${L.n}">${progHTML(L)}</div></header>`;
  if (L.remind) h += `<section class="card remind"><h2>تذكير قبل نبدأ</h2>${blocks(L.remind)}</section>`;
  h += `<section><h2>الفكرة</h2>${blocks(L.idea)}${L.pic ? figure(L.pic) : ''}</section>`;
  h += `<section><h2>التعريف</h2>${blocks(L.defs)}</section>`;
  h += `<section><h2>الطريقة</h2><ol class="method">${L.method.map(s => `<li><span>${ar(s)}</span></li>`).join('')}</ol></section>`;
  h += `<section><h2>أمثلة محلولة</h2>${L.worked.map(workedHTML).join('')}</section>`;
  const vis = L.practice.filter(x => !S.fast || x.star), hid = L.practice.length - vis.length;
  h += `<section><h2>حل بنفسك</h2>${fastToggle()}${vis.map(exHTML).join('')}${hid ? `<p class="sub">${ar(hid === 1 ? 'فيه تمرين واحد مخفي لأن المسار السريع شغال.' : 'فيه `' + hid + '` تمارين مخفية لأن المسار السريع شغال.')}</p>` : ''}</section>`;
  h += `<aside class="trap"><h2>فخ الاختبار</h2><p>${ar(L.trap)}</p></aside>`;
  if (L.extra) h += `<p class="extra">${ar(L.extra)}</p>`;
  const prev = L.n > 1 ? `<a class="btn" href="#lesson-${L.n - 1}">الدرس السابق</a>` : '<a class="btn" href="#start">الرئيسية</a>';
  const next = L.n < 6 ? `<a class="btn pri" href="#lesson-${L.n + 1}">${ar('الدرس التالي: ' + D.LESSONS[L.n].t)}</a>` : '<a class="btn pri" href="#test">الاختبار التجريبي</a>';
  h += `<nav class="lnav" aria-label="التنقل بين الدروس">${prev}${next}</nav>`;
  return h;
}
const markTxt = n => (n === 1 ? 'درجة واحدة' : n === 2 ? 'درجتين' : '`' + n + '` درجات');
function scoreTest() {
  let tot = 0;
  const per = D.TEST.map(x => {
    let sc = 0, mk = 0;
    x.parts.forEach((p, i) => { const r = W[p.w].check(p, st(x.id + '.' + i)); sc += p.mk * r.score; mk += p.mk; });
    tot += sc;
    return { x, sc, mk };
  });
  return { tot, per };
}
function resultHTML() {
  const { tot, per } = scoreTest();
  const rows = per.map((r, i) => `<tr><td>${m(i + 1)}</td><td>${m(fmtS(r.sc) + ' / ' + r.mk)}</td><td>${r.sc < r.mk - 1e-9 ? `<a href="#lesson-${r.x.l}">${ar('راجع الدرس `' + r.x.l + '`')}</a>` : OKMARK}</td></tr>`).join('');
  return `<h2 tabindex="-1" data-reshead>نتيجتك</h2><p class="score">${m(fmtS(tot))} <span class="sub">من</span> ${m(16)}</p>
<p class="sub">${ar('أسئلة البرهان تتصحح بنفسك: تحت كل سؤال منها نموذج، علّم النقاط اللي في حلك، والدرجة تتحدث مباشرة.')}</p>
<div class="tw"><table class="res"><thead><tr><th scope="col">السؤال</th><th scope="col">درجتك</th><th scope="col">المراجعة</th></tr></thead><tbody>${rows}</tbody></table></div>`;
}
function timerTxt() {
  const left = Math.max(0, 40 * 60 - Math.floor((Date.now() - S.test.t0) / 1000));
  if (!left) return ar('انتهى الوقت. سلّم الحين.');
  return ar('الوقت الباقي: `' + String(Math.floor(left / 60)).padStart(2, '0') + ':' + String(left % 60).padStart(2, '0') + '`');
}
function timerHTML() {
  if (S.test.sub) return '';
  if (!S.test.t0) return `<div class="row"><button type="button" class="btn" data-act="timer" data-fk="timer">ابدأ المؤقت: ${m(40)} دقيقة</button></div>`;
  return `<div class="row"><span class="timer" data-timer>${timerTxt()}</span><button type="button" class="btn ghost" data-act="timer" data-fk="timer">أوقف المؤقت</button></div>`;
}
function viewTest() {
  const sub = S.test.sub;
  let h = `<header class="lhead"><h1>اختبار تجريبي</h1><p class="lq">${ar('`8` أسئلة، `16` درجة، `40` دقيقة. بأسلوب نهائي `1447`، وكل أسئلته جديدة.')}</p>`;
  if (!sub) h += `<p class="sub">${ar('ما فيه تصحيح فوري هنا. جاوب كل الأسئلة، وبعدين اضغط «سلّم الاختبار» تحت. أسئلة البرهان تكتبها على ورقة.')}</p>`;
  h += timerHTML() + '</header>';
  if (sub) h += `<section class="card result" data-res>${resultHTML()}</section>`;
  h += D.TEST.map((x, qi) => {
    const mk = x.parts.reduce((a, p) => a + p.mk, 0);
    return `<article class="card ex" data-ex="${x.id}"><header class="ch"><h3>${ar('السؤال `' + (qi + 1) + '`')}</h3><span class="src">${ar(markTxt(mk))}</span></header>${blocks(x.q)}${x.parts.map((p, i) => partHTML(x, p, i, 'x')).join('')}${sub && x.sol ? `<details class="sol"><summary>الحل النموذجي</summary>${blocks(x.sol)}</details>` : ''}</article>`;
  }).join('');
  h += `<div class="row">${sub ? '<button type="button" class="btn pri" data-act="retest" data-fk="retest">أعد الاختبار من جديد</button>' : '<button type="button" class="btn pri" data-act="sub" data-fk="sub">سلّم الاختبار</button>'}</div>`;
  return h;
}
function viewSheet() {
  return `<header class="lhead"><h1>ملخص ليلة الاختبار</h1><p class="lq">${ar('الفصل كله في صفحة وحدة. التعاريف بالإنجليزي مثل ما تجي في الاختبار.')}</p></header>${D.SHEET.map(s => `<section class="card"><h2>${ar(s.h)}</h2>${blocks(s.b)}</section>`).join('')}<div class="row"><a class="btn pri" href="#test">الاختبار التجريبي</a><a class="btn" href="#start">الرئيسية</a></div>`;
}

/* ---------- render ---------- */
function bars(root) { (root || document).querySelectorAll('[data-pct]').forEach(el => { el.style.width = el.dataset.pct + '%'; }); }
function renderPills() {
  const el = document.getElementById('pills');
  if (!el) return;
  el.innerHTML = D.LESSONS.map(L => {
    const s = lessonStats(L), done = s.tot && s.got === s.tot;
    return `<a class="pill" href="#lesson-${L.n}"${view === 'lesson-' + L.n ? ' aria-current="page"' : ''} aria-label="${esc('الدرس ' + L.n + ': ' + plain(L.t))}">${m(L.n)}<span class="pt">${ar(L.nav || L.t)}</span>${done ? '<span class="dn" aria-hidden="true">✓</span>' : ''}</a>`;
  }).join('') + `<a class="pill" href="#test"${view === 'test' ? ' aria-current="page"' : ''}>اختبار</a><a class="pill" href="#sheet"${view === 'sheet' ? ' aria-current="page"' : ''}>ملخص</a>`;
  const brand = document.querySelector('.brand');
  if (brand) { if (view === 'start') brand.setAttribute('aria-current', 'page'); else brand.removeAttribute('aria-current'); }
  const cur = el.querySelector('[aria-current="page"]');
  if (cur && el.scrollWidth > el.clientWidth) {
    const a = cur.getBoundingClientRect(), b = el.getBoundingClientRect();
    if (a.left < b.left || a.right > b.right) el.scrollLeft += (a.left + a.width / 2) - (b.left + b.width / 2);
  }
}
function render() {
  const main = document.getElementById('main');
  if (view === 'start') main.innerHTML = viewStart();
  else if (view.startsWith('lesson-')) main.innerHTML = viewLesson(D.LESSONS[+view.slice(7) - 1]);
  else if (view === 'test') main.innerHTML = viewTest();
  else main.innerHTML = viewSheet();
  renderPills();
  bars(main);
}
function route() {
  const h = location.hash.slice(1);
  const v = VIEWS.includes(h) ? h : 'start';
  const changed = v !== view;
  view = v;
  if (v.startsWith('lesson-')) { S.last = v; save(); }
  render();
  if (changed) { window.scrollTo(0, 0); document.getElementById('main').focus({ preventScroll: true }); }
  setupTimer();
}
function setupTimer() {
  clearInterval(timerId); timerId = 0;
  if (view === 'test' && S.test.t0 && !S.test.sub) {
    timerId = setInterval(() => {
      const el = document.querySelector('[data-timer]');
      if (el) el.innerHTML = timerTxt(); else { clearInterval(timerId); timerId = 0; }
    }, 1000);
  }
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
  document.querySelectorAll('[data-prog]').forEach(el => { el.innerHTML = progHTML(D.LESSONS[+el.dataset.prog - 1]); bars(el); });
  renderPills();
}
function rerenderPart(k, fk) {
  const el = document.querySelector(`[data-part="${k}"]`);
  if (!el) return;
  const P = PARTS[k];
  el.outerHTML = partHTML(P.x, P.p, P.i, P.mode);
  if (P.mode === 'p') {
    const card = document.querySelector(`[data-ex="${P.x.id}"]`);
    if (card) {
      const d = itemDone(P.x);
      card.classList.toggle('done', d);
      if (d && !card.querySelector('.ch .okmark')) card.querySelector('.ch').insertAdjacentHTML('beforeend', OKMARK);
    }
    refreshProg();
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
  else { const card = document.querySelector(`[data-wk="${id}"]`); if (card) card.focus({ preventScroll: true }); }
}
function rerenderFig(sel, fn, fk) {
  const el = document.querySelector(sel);
  if (!el) return;
  el.innerHTML = fn();
  focusFk(fk);
}
function runCheck(k, fk) {
  const P = PARTS[k], s = st(k);
  const r = W[P.p.w].check(P.p, s);
  s.fb = { ok: r.vis != null ? r.vis : r.ok, msg: r.msg };
  if (r.ok) markDone(k);
  save();
  rerenderPart(k, fk);
}

/* ---------- events ---------- */
function onClick(e) {
  const t = e.target.closest('[data-act]');
  if (!t || t.disabled) return;
  const a = t.dataset.act, k = t.dataset.k, fk = t.dataset.fk;
  if (k && !PARTS[k]) return;
  const locked = k && PARTS[k].mode === 'x' && S.test.sub && PARTS[k].p.w !== 'self';
  if (locked) return;
  const s = k ? st(k) : null;
  switch (a) {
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
    case 'opt': {
      const P = PARTS[k];
      s.v = +t.dataset.i;
      if (P.mode === 'p') { const r = W.choice.check(P.p, s); s.fb = { ok: r.ok, msg: r.msg }; if (r.ok) markDone(k); }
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
    case 'hn': S.hero.n = +t.dataset.v; S.hero.pick = null; save(); rerenderFig('[data-hero]', heroInner, fk); break;
    case 'hp': S.hero.pick = +t.dataset.v; save(); rerenderFig('[data-hero]', heroInner, fk); break;
    case 'zop': S.zn.op = t.dataset.v; S.zn.cell = null; save(); rerenderFig('[data-zn]', znInner, fk); break;
    case 'zc': S.zn.cell = [+t.dataset.a, +t.dataset.b]; save(); rerenderFig('[data-zn]', znInner, fk); break;
    case 'fast': S.fast = !S.fast; save(); render(); focusFk('fast'); break;
    case 'timer': S.test.t0 = S.test.t0 ? 0 : Date.now(); save(); render(); setupTimer(); focusFk('timer'); break;
    case 'sub': {
      S.test.sub = true; S.test.t0 = 0; save(); render(); setupTimer();
      const hd = document.querySelector('[data-reshead]');
      if (hd) { hd.scrollIntoView({ block: 'start' }); hd.focus({ preventScroll: true }); }
      break;
    }
    case 'retest': S.test = { a: {}, sub: false, t0: 0 }; save(); render(); window.scrollTo(0, 0); break;
    case 'reset':
      if (t.dataset.arm === '1') { S = DEF(); save(); render(); focusFk('reset'); }
      else {
        t.dataset.arm = '1'; t.textContent = 'متأكد؟ اضغط مرة ثانية';
        setTimeout(() => { if (t.isConnected) { t.dataset.arm = ''; t.textContent = 'امسح تقدمي'; } }, 4000);
      }
      break;
    default: break;
  }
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
    if (P.mode === 'p') {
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
  if (e.key === 'Enter' && t.dataset && t.dataset.act === 'num' && PARTS[t.dataset.k] && PARTS[t.dataset.k].mode === 'p') {
    e.preventDefault();
    runCheck(t.dataset.k, t.dataset.fk);
  }
}

/* ---------- boot ---------- */
function start(data) {
  S = restore(data && data.S ? data.S : load());
  index();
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
  route();
}
window.claude?.hot?.snapshot?.(() => ({ S }));
if (window.claude?.hot?.ready) window.claude.hot.ready(start);
else start(window.claude?.hot?.data ?? {});
}
