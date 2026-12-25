'use strict';
{
/* Make-up final page. bank.js holds the content (BANK: 18 slots, MORE: two more types, EXTRA, RELS, PROF, FORM2); this file
   draws the views: #home (the 40-mark map and what to do), #prof (how his three papers were made), #train (all slots),
   #r-3a (one slot), #paper (a full timed practice paper in one of two forms, graded by the student). Progress is kept in
   localStorage under KEY.
   Bidi rule, as on the chapter site: Arabic strings wrap numbers, Latin letters and symbols in backticks; ar() turns
   them into isolated LTR pieces. English lives in its own LTR boxes. */
const B = window.BANK, MORE = window.MORE, X = window.EXTRA, RELS = window.RELS, PROF = window.PROF;
const KEY = 'm131-alt-v1';
const ALL = [...B, ...MORE];
const SLOT = Object.fromEntries(ALL.map(s => [s.id, s]));
const TWIN = Object.fromEntries(ALL.flatMap(s => s.tw.map(t => [t.id, s])));
const FIRST = ['3a', '3b', '6', '4a', '5a', '2a', '2c'];
const REST = B.filter(s => !s.first).sort((p, q) => q.m - p.m).map(s => s.id);
const ORDER = [...FIRST, ...REST, ...MORE.map(s => s.id)];
const sum = (l, f = x => x.m) => l.reduce((a, x) => a + f(x), 0);
/* the two practice papers, as parts { k: key, q: question, p: part, m: marks, pool } */
const FORMS = {
  1: B.map(s => ({ k: s.id, q: s.q, p: s.id[1] || '', m: s.m, pool: s.tw })),
  2: window.FORM2.map(([q, p, m, ids], i) => ({ k: 'n' + i, q, p, m, pool: ids.map(id => TWIN[id].tw.find(t => t.id === id)) }))
};
const QM = [1, 2, 3, 4, 5, 6].map(q => [q, B.filter(s => s.q === q)]);        // the map of the final, question by question
const SCALE = [[60, 'D'], [65, 'D+'], [70, 'C'], [75, 'C+'], [80, 'B'], [85, 'B+'], [90, 'A'], [95, 'A+']];
const SHORT = {
  '1a': '`∈` و`⊆`', '1b': 'جدول صدق', '1c': 'نفي', '1d': '`⋃` و`⋂`', '2a': 'إذا وفقط إذا', '2b': 'تطابق', '2c': 'تناقض', '2d': 'مثال مضاد',
  '3a': 'استقراء: مجموع', '3b': 'استقراء: قسمة', '4a': 'علاقة تكافؤ وصنف', '4b': '`Zₙ`', '4c': 'مثال علاقة', '5a': 'دالة ومعكوسها', '5b': '`g ∘ f`',
  '5c': '`f : N → S`', '5d': 'تصنيف', '6': 'عملية `∗`: محايد ونظير وزمرة', p: 'مجموعة القوى والضرب', t: 'التجزئة'
};
const place = s => s.at || `السؤال \`${s.id.length > 1 ? s.q + '(' + s.id[1] + ')' : s.q}\``;

/* ---------- text ---------- */
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const chip = h => `<bdi class="m${h.length <= 24 ? ' nw' : ''}" dir="ltr">${h}</bdi>`;
const ar = s => esc(s).replace(/`([^`]+)`/g, (_, x) => chip(x)).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
const n = x => chip(esc(String(x)));
const plain = s => String(s).replace(/[`*]/g, '');
/* English line: a formula of up to LIM characters stays on one line. A longer one breaks only before =, ≤, … and,
   when a piece is still too long, before + or −. A last word such as "n." stays with the word before it. */
const LIM = 24, NB = '\u00a0';
const WORD = /^\(?(?:[a-z’'-]*[a-z]{3,}[a-z’'-]*|is|so|if|in|of|or|to|we|by|as|at|be|an|on|it|no|do)[)\].,;:?!]*$/i;
const REL = /^[=≡≢≠≤≥<>⇒⇔]$/, OP = /^[=≡≢≠≤≥<>⇒⇔+−·×∘∗∩∪∖∈∉⊆⊈|∤∧∨:→R]$/;
const deep = (d, w) => Math.max(0, [...w].reduce((k, c) => k + ('([{'.includes(c) ? 1 : ')]}'.includes(c) ? -1 : 0), d));
const nw = x => `<span class="nw">${x}</span>`;
function cut(toks, sign) {                                  // pieces that start at a sign outside brackets
  const P = [[]];
  let d = 0;
  toks.forEach((w, i) => { if (i && !d && sign.test(w)) P.push([]); P[P.length - 1].push(w); d = deep(d, w); });
  if (P.length > 1 && P[0].join(' ').length <= 6) P.splice(0, 2, [...P[0], ...P[1]]);
  return P;
}
function formula(toks) {
  const fit = (p, big) => { const x = p.join(' '); return x.length > LIM ? big(p, x) : /[ /|]|\)\(/.test(x) ? nw(esc(x)) : esc(x); };
  const soft = (p, x) => esc(x.replace(/^(\S{1,6}) (\S) /, `$1${NB}$2${NB}`).replace(/^(\S) /, `$1${NB}`).replace(/[(\[][^()[\]]{1,16}[)\]]/g, y => y.replace(/ /g, NB)));
  return fit(toks, () => cut(toks, REL).map(p => fit(p, () => cut(p, OP).map(u => fit(u, soft)).join(' '))).join(' '));
}
function enLine(s) {
  const t = s.split(' '), out = [];
  let run = [], d = 0;
  const end = () => { if (run.length) out.push({ w: run.join(' '), h: formula(run), one: run.length === 1 }); run = []; d = 0; };
  t.forEach((w, i) => {
    const a = t[i - 1] || '', z = t[i + 1] || '';
    if (!w || (w === 'a' ? !(OP.test(a) || OP.test(z)) : w !== '(mod' && WORD.test(w))) { end(); out.push({ w, h: esc(w) }); return; }
    run.push(w);
    d = deep(d, w);
    if (!d && w !== ':' && /[.,;:?!]$/.test(w) && !(/^[a-z],?$/i.test(z) && run.every(u => /^[a-z],$/i.test(u)))) end();   // "x, y ∈ S" is one formula
  });
  end();
  return out.reduce((L, x, i) => {
    const tail = x.one && x.w.length <= 3 && (i === out.length - 1 || /[.,;:]$/.test(x.w)) && i && out[i - 1].w && out[i - 1].w.length <= 12;
    if (tail) L.push(nw(`${L.pop()} ${x.h}`)); else L.push(x.h);
    return L;
  }, []).join(' ');
}
const en = s => String(s).split('\n').map(enLine).join('\n');
const E = (s, c = '') => `<div class="en ${c}" dir="ltr" lang="en">${en(s)}</div>`;
const r1 = v => Math.round(v * 100) / 100;
const marks = v => (v === 1 ? 'درجة' : v === 1.5 ? `${n(v)} درجة` : v === 2 ? 'درجتين' : `${n(v)} درجات`);

/* ---------- saved state ---------- */
/* pre: the marks out of 60 before the final. The page may carry a starting value in <main data-pre> */
const DEF = () => ({ v: 1, g: {}, sh: {}, pre: document.querySelector('#main').dataset.pre || '', paper: null, hist: [] });
const isObj = x => !!x && typeof x === 'object' && !Array.isArray(x);
let S = DEF(), view = '', tick = 0;
function clean(o) {
  const s = DEF();
  if (!isObj(o) || o.v !== 1) return s;
  if (isObj(o.g)) s.g = o.g;
  if (isObj(o.sh)) s.sh = o.sh;
  if (typeof o.pre === 'string') s.pre = o.pre.slice(0, 5);
  const p = o.paper, f = isObj(p) && p.f === 2 ? 2 : 1;
  if (isObj(p) && isObj(p.ids) && FORMS[f].every(r => r.pool.some(t => t.id === p.ids[r.k]))) s.paper = { f, ids: p.ids, t0: +p.t0 || Date.now(), t1: +p.t1 || 0, gr: isObj(p.gr) ? p.gr : {} };
  if (Array.isArray(o.hist)) s.hist = o.hist.filter(h => isObj(h) && Number.isFinite(h.s)).slice(-6);
  return s;
}
function load() { try { return clean(JSON.parse(localStorage.getItem(KEY))); } catch (e) { return DEF(); } }
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* storage blocked: keep going */ } }

/* a slot is mastered after two questions graded right */
const right = s => s.tw.filter(t => S.g[t.id] === 1).length;
const mastered = s => right(s) >= 2;
const secured = () => sum(B.filter(mastered));
const pre = () => { const v = parseFloat(String(S.pre).replace(',', '.')); return v >= 0 && v <= 60 ? v : null; };

/* ---------- answers ---------- */
function block(b) {
  if (b.st) return `<ol class="stl">${b.st.map(([th, wr]) => `<li>${wr ? E(wr, 'paper') : ''}${th ? `<p class="why">${ar(th)}</p>` : ''}</li>`).join('')}</ol>`;
  if (b.tt) return table(b.tt.h, b.tt.r);
  return `<p>${ar(b.a)}</p>`;
}
function table(h, rows) {
  const cls = h[0] === 'Set' ? 'cls' : 'truth';
  return `<div class="scroll" dir="ltr" lang="en"><table class="${cls}"><thead><tr>${h.map(x => `<th scope="col"${x.length < 9 ? ' class="nw"' : ''}>${en(x)}</th>`).join('')}</tr></thead><tbody>${
    rows.map(r => `<tr>${[...r].map(c => `<td>${en(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}
const answer = t => t.sol.map(block).join('');

const GRADES = [[1, 'صح', 'ok'], [.5, 'ناقص', 'mid'], [0, 'غلط', 'no']];
function gradeRow(act, id, val, names = GRADES) {
  return `<div class="grade" role="group" aria-label="قيّم جوابك">${names.map(([v, t, c]) =>
    `<button type="button" class="gb ${c}" id="${act}-${id}-${String(v).replace('.', '')}" data-act="${act}" data-id="${id}" data-g="${v}" aria-pressed="${val === v}">${t}</button>`).join('')}</div>`;
}
/* one practice question: write it on paper, compare, grade yourself */
function card(t) {
  const open = !!S.sh[t.id], g = S.g[t.id];
  const done = g === 1 ? '<span class="okm">✓ صح</span>' : g != null ? '<span class="rev">راجعها</span>' : '';
  return `<article class="card q${g === 1 ? ' done' : ''}" id="q-${t.id}">
    <p class="src">${ar(t.src || t.from)} ${done}</p>${E(t.q, 'ask')}
    ${open
      ? `<div class="ans"><h3>الجواب مثل ما تكتبه</h3>${answer(t)}<p class="gl">كيف كان جوابك؟</p>${gradeRow('grade', t.id, g)}
         <button type="button" class="link" data-act="hide" data-id="${t.id}" id="hide-${t.id}">خبّ الجواب وحلها من جديد</button></div>`
      : `<button type="button" class="btn pri" data-act="show" data-id="${t.id}" id="show-${t.id}">كتبت جوابي، قارن</button>`}
  </article>`;
}
const find = id => (TWIN[id] ? TWIN[id].tw.find(t => t.id === id) : X.find(x => x.id === id));

/* ---------- home ---------- */
function map() {
  return `<div class="map">${QM.map(([q, ss]) => `<div class="mr">${ss.map(s => {
    const k = right(s), ok = mastered(s);
    const lab = `السؤال ${s.id.length > 1 ? s.q + '(' + s.id[1] + ')' : s.q}: ${plain(SHORT[s.id])}، ${s.m} درجة${ok ? '، مضبوطة' : ''}`;
    return `<a class="mb${s.first ? ' first' : ''}${ok ? ' ok' : k ? ' half' : ''}" style="flex-grow:${s.m}" href="#r-${s.id}" aria-label="${esc(lab)}">
      <b dir="ltr">${s.id.length > 1 ? s.q + '(' + s.id[1] + ')' : s.q}</b><span class="mk">${ok ? '✓' : ''} ${n(s.m)}</span><i>${ar(SHORT[s.id])}</i></a>`;
  }).join('')}</div>`).join('')}</div>`;
}
function need() {
  const p = pre();
  if (!S.pre.trim()) return `<p>${ar('اكتب مجموعك، ويطلع لك كم تحتاج لكل تقدير.')}</p>`;
  if (p == null) return `<p class="bad">${ar('اكتب رقم من `0` إلى `60`.')}</p>`;
  const rows = SCALE.map(([t, l]) => [t, l, r1(t - p)]).filter(r => r[2] > 0 && r[2] <= 40);
  const sec = secured(), best = rows[rows.length - 1];
  return `<ul class="need">${rows.map(([t, l, x]) => `<li><span class="nl">${n(t)} ${n('(' + l + ')')}</span>
      <span class="nb"><i style="width:${x / 40 * 100}%"></i></span><span class="nv">${n(x)} من ${n(40)}</span></li>`).join('')}</ul>
    ${best ? `<p>${ar(best[2] < 40 ? `عشان توصل \`${best[0]}\` تقدر تخسر \`${r1(40 - best[2])}\` بس من الـ \`40\`، يعني ما فيه خانة تنترك.` : `عشان توصل \`${best[0]}\` لازم الـ \`40\` كاملة.`)}</p>` : ''}
    <p class="small">${ar(`أعلى مجموع ممكن \`${r1(p + 40)}\`. ${sec ? `واللي ضبطته للحين \`${r1(sec)}\` من \`40\`: لو جبته كامل وما جبت غيره، مجموعك \`${r1(p + sec)}\`.` : ''}`)}</p>`;
}
function home() {
  const sec = secured();
  return `<header class="hero"><div class="in">
    <h1>${ar('كل سؤال جابه له أصل عندك')}</h1>
    <p class="lead">${ar('تتبعت النهائي وميد `2` وبديله سؤال سؤال. كلها من السلايدات أو الكتاب أو نهائي `1447`. فالأرجح إن بديلك نفس الأنواع بأسئلة ثانية، ويمكن بترتيب جديد.')}</p>
    ${map()}
    <p class="cap">${ar(`خريطة النهائي، \`40\` درجة. اضغط أي خانة وتدرب عليها. الأبيض ابدأ فيه، والأخضر ضبطته: \`${r1(sec)}\` من \`40\`.`)}</p>
  </div></header>
  <div class="wrap">
    <section><h2>وش تحتاج في البديل</h2>
      <p class="pre"><label for="pre">مجموعك قبل النهائي</label> <input id="pre" inputmode="decimal" autocomplete="off" dir="ltr" value="${esc(S.pre)}"> <span>${ar('من `60`')}</span></p>
      <div id="need">${need()}</div>
      <p class="small">${ar('حسبتها على خطة المقرر: الميدين `50`، والتمارين `10`، والنهائي `40`. والتقديرات على سلم الجامعة المعروف.')}</p>
    </section>
    <section><h2>${ar('ابدأ بهذي الستة: `22` درجة من `40`')}</h2>
      <ol class="recipes">${[['3a', '3b'], ['6'], ['4a'], ['5a'], ['2a'], ['2c']].map(g => {
        const ss = g.map(i => SLOT[i]), m = sum(ss), ok = ss.every(mastered);
        const t = g.length > 1 ? 'الاستقراء' : SLOT[g[0]].name;
        return `<li class="${ok ? 'ok' : ''}"><a href="#r-${(ss.find(s => !mastered(s)) || ss[0]).id}"><span class="fm">${n(m)}</span><span><b>${ar(t)}</b><small>${ar(FIVE[g[0]])}</small></span></a></li>`;
      }).join('')}</ol>
      <p class="small">${ar('المجموع بالاستقراء، والزوجي والفردي، و«ما فيه أصغر أو أكبر»: هذي الثلاث جات في أوراقه الثلاث كلها.')}</p>
    </section>
    <section><h2>كيف تذاكر من هالصفحة</h2>
      <ol class="num">
        <li>${ar('افتح الخانة، واقرأ الفكرة والخطوات وحل سؤاله الأصلي.')}</li>
        <li>${ar('حل أسئلة «الأقرب» على ورق، وبعدها قارن وقيّم نفسك. سؤالين صح يعني الخانة مضبوطة.')}</li>
        <li>${ar('لما تخضر الخريطة، سوّ نموذج كامل بالوقت، وبعده النموذج اللي بترتيب جديد.')}</li>
      </ol>
      <p class="row"><a class="btn pri" href="#r-${(ORDER.map(i => SLOT[i]).find(s => !mastered(s)) || SLOT['3a']).id}">${sec ? 'كمّل' : 'ابدأ'}</a><a class="btn" href="#prof">شف كيف يكتب</a></p>
    </section>
    <section><h2>وش ممكن يفاجئك</h2>
      <ul class="ul">
        <li>${ar('**ترتيب ودرجات ثانية.** بديل الميد ما مشى على ترتيب العادي. فاحفظ نوع السؤال، مو رقمه.')}</li>
        <li>${ar('**أسئلة قصيرة من الفصل `1`.** بديل الميد جاب نوعين ما كانت في العادي ولا في النهائي:')} <a href="#r-p">مجموعة القوى والضرب</a>، و<a href="#r-t">التجزئة</a>.</li>
        <li>${ar('**النهايات، قسم `14.3`.** كانت `5` درجات في نهائي `1447`، وهي في الخطة، وما جابها للحين. إذا بقي لك وقت بعد الخانات افتح:')} <a href="#x4">سؤال نهايات محلول</a></li>
        <li>${ar('**نوع من السلايدات أو من أوراق `1447` ما استعمله:** مثل برهان بالحالات أو تقييم برهان. كلها محلولة في «احتياط»، آخر صفحة «تدرّب».')}</li>
      </ul>
      <p class="small">${ar('هذا توقع مبني على ثلاث أوراق، والقرار عند الدكتور. نصوص تمارين الكتاب للفصول `1` إلى `4` والفصل `15` مو كلها عندي، فاللي كتبت جنبه «من ذاكرتي» قارنه بكتابك.')}</p>
    </section>
  </div>`;
}
const FIVE = {
  '3a': 'قالب واحد لسؤالين: مجموع وقسمة', '6': 'سؤال كامل من التعويض', '4a': 'ثلاث خواص، وصنف واحد', '5a': 'متباينة وشاملة، والمعكوس يطلع معهم', '2a': 'برهانين قصيرين',
  '2c': 'ثلاث سطور: `r/2` أو `r + 1`'
};

/* ---------- how he writes ---------- */
const bar = (rows, tot) => `<ul class="bars">${rows.map(([t, v, c]) => `<li><span class="bl">${ar(t)}</span><span class="bb"><i class="${c}" style="width:${v / tot * 100}%"></i></span><span class="bv">${n(v)}</span></li>`).join('')}</ul>`;
const KIND = { v: ['بالنص', 'v'], c: ['غيّر شي واحد', 'c'], k: ['نفس النوع', 'k'] };
/* where each question is practised here: the final's own slots, and the closest slot for the questions of the two midterms */
const MIDS = { 1.1: 'r-2d', 1.2: 'r-2c', 1.3: 'r-2c', 1.4: 'r-3a', 2: 'x10', 3: 'r-3b' };
const ALTS = { '1(i)': 'r-1a', '1(ii)(a)': 'r-p', '1(ii)(b)': 'r-p', 2: 'r-1d', 3: 'r-t', '4(i)': 'r-2a', '4(ii)': 'r-2c', '4(iii)(a)': 'r-1c', '4(iii)(b)': 'r-1c', 5: 'r-3a' };
const trace = (rows, to) => `<ul class="trace${to === ALTS ? ' long' : ''}">${rows.map(([q, m, src, did, k]) => `<li><a class="tq" href="#${to ? to[q] : 'r-' + q.replace(/[()]/g, '')}">${n(q)}</a><span class="tm">${marks(m)}</span><span class="tk ${KIND[k][1]}">${KIND[k][0]}</span>
  <span class="ts">${ar(src)}</span><span class="td">${ar(did)}</span></li>`).join('')}</ul>`;
/* what he asked in each paper, one row for each type he came back to */
const chain = () => `<ul class="chain">${PROF.same.map(([t, id, ...qs]) => `<li><a href="#r-${id}">${ar(t)}</a><dl>${['ميد `2`', 'بديله', 'النهائي'].map((w, i) => (qs[i]
  ? `<div><dt>${ar(w)}</dt><dd class="m" dir="ltr" lang="en">${en(qs[i])}</dd></div>` : '')).join('')}</dl></li>`).join('')}</ul>`;
const VS = [
  ['الفصول', '`5` و`6` بس', '`1` و`2` و`3` و`5` و`6`'], ['البراهين', '`24` درجة من `25`', '`9` درجات من `25`'], ['عدد الأسئلة', '`3`', '`5`'],
  ['أطول سؤال', 'جذر `2`، أو الاستقراء القوي', 'مجموع بالاستقراء'], ['منقول بالنص', '`19` درجة', '`3` درجات']
];
function prof() {
  const total = (rows, f) => r1(sum(rows.filter(f), r => r[1]));
  const F = PROF.final, M = PROF.mid, A = PROF.alt, st = w => r => r[2].startsWith(w), kd = k => r => r[4] === k;
  const from = (rows, tot) => bar([['السلايدات', total(rows, st('سلايدات')), 's'], ['تمارين الخطة', total(rows, st('تمرين')), 'p'], ['نهائي `1447`', total(rows, st('نهائي')), 'o'], ['أمثلة الكتاب', total(rows, st('مثال')), 'b']].filter(r => r[1]), tot);
  return `<div class="wrap">
    <h1>كيف يكتب دكتورك الاختبار</h1>
    <p class="lead">${ar('من ثلاث أوراق كتبها بنفسه: ميد `2` في نوفمبر، وبديله في ديسمبر، ونهائي `1448`. المجموع `90` درجة.')}</p>
    <section><h2>${ar('البديل كان أسهل، بس أوسع')}</h2>
      <p>${ar('هذا ميد `2` مقابل بديله. ما عدّل ورقته القديمة: كتب ورقة جديدة، أسئلتها أقصر، وفصولها أكثر.')}</p>
      <table class="vs"><thead><tr><td></td><th scope="col">العادي</th><th scope="col">البديل</th></tr></thead><tbody>${
        VS.map(r => `<tr><th scope="row">${ar(r[0])}</th><td>${ar(r[1])}</td><td>${ar(r[2])}</td></tr>`).join('')}</tbody></table>
      <ul class="ul">
        <li>${ar('**اللي رجع:** `9` درجات من `25` على نفس أنواع العادي. أصغر صارت أكبر، و`5n + 3` صارت `3n + 1`، ومجموع الأعداد الفردية صار مجموع كل الأعداد.')}</li>
        <li>${ar('**اللي شاله:** جذر `2`، والاستقراء القوي، والبرهان بثلاث طرق.')}</li>
        <li>${ar('**اللي دخّله:** `16` درجة قصيرة من الفصل `1` و`2`: أمثلة مجموعات، واتحاد وتقاطع، ونفي.')}</li>
      </ul>
      <p>${ar('**وأهم شي:** البديل سبق النهائي، و`19` من درجاته الـ `25` على أنواع رجعت في النهائي.')}</p>
      <p class="small">${ar('ورقة البديل مطبوعة على نفس قالب ميد `2`: نفس الترويسة ونفس المربع. فاعتبرتها من نفس الدكتور.')}</p>
    </section>
    <section><h2>الأنواع اللي يرجع لها</h2>
      <p>${ar('أول ثلاث جات في أوراقه كلها. اضغط النوع وتدرب عليه.')}</p>${chain()}
    </section>
    <section><h2>وش أتوقع في بديلك</h2>
      <ol class="num">
        <li>${ar('**الأرجح:** نفس الأنواع، بترتيب ودرجات من عنده. يعني الخانات الـ `18`، ومعها مجموعة القوى والتجزئة. ويمكن تكون الأسئلة أقصر.')}</li>
        <li>${ar('**ممكن:** نفس ورقة النهائي خانة خانة، وفي كل سؤال تغيير بسيط.')}</li>
        <li>${ar('**أبعد:** أنواع ما جابها للحين، وأولها النهايات.')}</li>
      </ol>
      <p>${ar('لا تعتمد إنه بيكون أسهل. النهائي يغطي كل الفصول، وما عندي بديل نهائي كتبه هو عشان أقارن.')}</p>
      <p class="row"><a class="btn pri" href="#train">تدرّب على الخانات</a><a class="btn" href="#paper">نموذج بترتيب جديد</a></p>
    </section>
    <section><h2>${ar(`السلايدات أول مصدر: \`${total([...F, ...M, ...A], st('سلايدات'))}\` من \`90\``)}</h2>
      <h3>${ar('النهائي، `40` درجة')}</h3>${from(F, 40)}
      <h3>${ar('ميد `2`، `25` درجة')}</h3>${from(M, 25)}
      <h3>${ar('بديل ميد `2`، `25` درجة')}</h3>${from(A, 25)}
      <p>${ar(`وكم يغيّر؟ بالنص: \`${total(F, kd('v'))}\` من \`40\` في النهائي، و\`${total(M, kd('v'))}\` من \`25\` في الميد، و\`${total(A, kd('v'))}\` بس من \`25\` في البديل. فلا تحفظ الجواب، احفظ الخطوات.`)}</p>
    </section>
    <section><h2>عاداته، ودليل كل وحدة</h2>
      <ol class="num">
        <li>${ar('**ما يخترع نوع سؤال.** الـ `90` درجة كلها من أنواع موجودة في السلايدات أو الكتاب أو أوراق `1447`.')}</li>
        <li>${ar('**يبدأ من ورقة السنة الماضية ويبدل اللي داخلها.** `19` درجة من النهائي على نفس أنواع نهائي `1447`. وفي الميد نقل سؤالين من ميد `1447` بالنص.')}</li>
        <li>${ar('**يغيّر شي واحد.** رقم: `a + b − 1` صارت `a + b + 3`. أو قوس: `[−1/n, 1/n]` صارت `(−1/n, 1/n)`. أو مجموعة: `real` صارت `rational`. أو يزيد طلب صغير: «أوجد المعكوس»، `Explain`.')}</li>
        <li>${ar('**يكتب لك الطريقة في السؤال:** بالاستقراء، بالتناقض، بجدول الصدق.')}</li>
        <li>${ar('**يحب البرهان القصير.** ما طلب البرهان القطري ولا كانتور. وأطول برهان في النهائي علاقة التكافؤ.')}</li>
        <li>${ar('**يمشي بترتيب الفصول تقريباً** في الورق الثلاث: المجموعات والمنطق أول، وبعدها البراهين، وبعدها الاستقراء، وفي النهائي العلاقات والدوال والزمر آخر شي.')}</li>
      </ol>
      <p class="small">${ar('وفيه بديل ثاني عندنا، ميد `1` لسنة `1447`، وكاتبه غيره. ذاك كان نسخة: نفس الـ `10` أسئلة بنفس الترتيب والدرجات، وفي `8` منها تغيير بسيط. عشان كذا خليت لك نموذجين: واحد بترتيب النهائي، وواحد بترتيب جديد.')}</p>
    </section>
    <section><h2>النهائي، خانة خانة</h2><p class="small">اضغط رقم السؤال وتدرب على خانته.</p>${trace(F)}</section>
    <section><h2>${ar('ميد `2`، سؤال سؤال')}</h2>${trace(M, MIDS)}</section>
    <section><h2>${ar('بديل ميد `2`، سؤال سؤال')}</h2>${trace(A, ALTS)}</section>
  </div>`;
}

/* ---------- training ---------- */
function rowOf(id) {
  const s = SLOT[id], k = Math.min(right(s), 2), ok = mastered(s);
  return `<li class="${ok ? 'ok' : ''}"><a href="#r-${id}"><span class="fm">${n(s.m)}</span><span><b>${ar(s.name)}</b><small>${ar(`${place(s)} · ${s.kind}`)}</small></span>
    <span class="pg">${ok ? '✓' : n(k + '/2')}</span></a></li>`;
}
const extra = (x, one) => `<details${S.sh[x.id] || x.id === one ? ' open' : ''} id="d-${x.id}"><summary><span>${ar(x.name)}${S.g[x.id] === 1 ? ' <span class="okm">✓</span>' : ''}</span></summary><p class="small">${ar(x.why)}</p>${card(x)}</details>`;
function train(one) {
  return `<div class="wrap">
    <h1>تدرّب خانة خانة</h1>
    <p class="lead">${ar('كل خانة فيها الفكرة، وسؤاله محلول، وأسئلة مشابهة تكتبها بيدك وتقارن. سؤالين صح يكفون.')}</p>
    <section><h2>${ar('ابدأ بهذي: `22` درجة')}</h2><ol class="list">${FIRST.map(rowOf).join('')}</ol></section>
    <section><h2>${ar('وبعدها: `18` درجة')}</h2><ol class="list">${REST.map(rowOf).join('')}</ol></section>
    <section><h2>جابها في بديل الميد بس</h2><p>${ar('ما كانت في النهائي، بس هو كتبها. وهي قصيرة، فلا تتركها.')}</p><ol class="list">${MORE.map(s => rowOf(s.id)).join('')}</ol></section>
    <section id="extra"><h2>${ar('احتياط: جات في أوراق `1447` أو في الميد')}</h2>
      <p>${ar('بعد ما تخلص كل اللي فوق.')}</p>${X.filter(x => !x.sl).map(x => extra(x, one)).join('')}</section>
    <section id="slides"><h2>احتياط: في السلايدات، وما جابها للحين</h2>
      <p>${ar('بديل الميد أخذ `23` من `25` درجة من أمثلة السلايدات. هذي أنواع أمثلة ما استعملها، القصيرة أول.')}</p>${X.filter(x => x.sl).map(x => extra(x, one)).join('')}</section>
  </div>`;
}
function slot(id) {
  const s = SLOT[id], at = ORDER.indexOf(id), nx = SLOT[ORDER[at + 1]], pv = SLOT[ORDER[at - 1]];
  /* after the two closest guesses: questions with a source first, variations written here last */
  const real = t => (/تمرين|مثال|ميد|نهائي|نظرية|نتيجة/.test(t.src) ? 0 : 1);
  const near = s.tw.filter(t => t.top), more = s.tw.filter(t => !t.top).sort((p, q) => real(p) - real(q));
  const openMore = more.some(t => S.sh[t.id] || S.g[t.id] != null) || near.every(t => S.g[t.id] === 1);
  return `<div class="wrap">
    <p class="crumb"><a href="#train">كل الخانات</a></p>
    <p class="no">${ar(place(s) + ' · ')}${marks(s.m)} · ${ar(s.ch.replace(/(\d+)/, '`$1`'))}</p>
    <h1>${ar(s.name)}</h1>
    <p class="from"><b>أصله:</b> ${ar(s.from)}. <b>وش سوى:</b> ${ar(s.did)}.</p>
    <section class="card idea"><h2>الفكرة</h2><p>${ar(s.idea)}</p>
      <h3>خطوات الحل</h3><ol class="num">${s.how.map(x => `<li>${ar(x)}</li>`).join('')}</ol>
      <div class="trap"><h3>ينقص الدرجة</h3><ul>${s.trap.map(x => `<li>${ar(x)}</li>`).join('')}</ul></div>
    </section>
    ${s.grid ? `<section class="card"><h2>كل التركيبات الثمان</h2><p>${ar('لو طلب أي تركيبة من الخواص، جوابها هنا.')}</p>${rels()}</section>` : ''}
    <section class="card"><h2>سؤاله محلول</h2>${E(s.orig.q, 'ask')}<h3>الجواب مثل ما تكتبه</h3>${answer(s.orig)}</section>
    <section><h2>الأقرب للبديل</h2><p class="small">${ar('اكتب جوابك على ورق أول، وبعدها اضغط «قارن».')} <span id="cnt">${cnt(s)}</span></p>${near.map(card).join('')}</section>
    <section><details${openMore ? ' open' : ''}><summary><span>${ar(`زيادة: \`${more.length}\` أسئلة من نفس النوع`)}</span></summary>${more.map(card).join('')}</details></section>
    <p class="row end">${nx ? `<a class="btn pri" href="#r-${nx.id}"><span>الجاي: ${ar(SHORT[nx.id])}</span></a>` : '<a class="btn pri" href="#paper">سوّ نموذج كامل</a>'}${pv ? `<a class="btn" href="#r-${pv.id}"><span>السابق: ${ar(SHORT[pv.id])}</span></a>` : ''}</p>
  </div>`;
}
const cnt = s => { const k = right(s); return k >= 2 ? '<b class="okm">✓ الخانة مضبوطة</b>' : k ? ar('باقي سؤال واحد صح وتنضبط الخانة.') : ''; };
function rels() {
  return `<div class="rels">${RELS.map(([a, b, c, r, miss]) => `<div><p class="rp">${[['انعكاسية', a], ['تناظرية', b], ['متعدية', c]].map(([t, v]) => `<span class="${v === 'نعم' ? 'y' : 'x'}">${v === 'نعم' ? '✓' : '✗'} ${t}</span>`).join('')}</p>
    ${E('R = ' + r.replace(/\((\d),(\d)\)/g, '($1,\u00a0$2)'), 'paper')}${miss ? `<p class="why">${ar(miss)}</p>` : ''}</div>`).join('')}</div>`;
}

/* ---------- full paper ---------- */
const PG = [[1, 'كاملة', 'ok'], [.5, 'نصفها', 'mid'], [0, 'صفر', 'no']];
const partName = r => (r.p ? `(${r.p})` : '');
const parts = p => FORMS[p.f];
const byQ = rows => [...new Set(rows.map(r => r.q))].map(q => [q, rows.filter(r => r.q === q)]);
const score = p => r1(sum(parts(p), r => r.m * (p.gr[r.k] || 0)));
const hms = t => { const s = Math.max(0, Math.floor(t / 1000)), p = x => String(x).padStart(2, '0'); return `${Math.floor(s / 3600)}:${p(Math.floor(s / 60) % 60)}:${p(s % 60)}`; };
function result(p) {
  const R = parts(p), g = R.filter(r => p.gr[r.k] != null).length, v = score(p), b = pre();
  return `<p class="big">${n(v)} من ${n(40)}</p><p>${g < R.length ? ar(`صححت \`${g}\` من \`${R.length}\`.`) : b != null ? ar(`مع مجموعك \`${b}\` يصير \`${r1(b + v)}\`.`) : ''}</p>`;
}
function paper() {
  const p = S.paper;
  if (!p) {
    const form = (f, t, d) => `<section class="card"><h2>${t}</h2><p>${ar(d)}</p><button type="button" class="btn pri big" data-act="start" data-id="${f}" id="start-${f}" aria-label="ابدأ النموذج: ${t}">ابدأ</button></section>`;
    return `<div class="wrap"><h1>نموذج بديل كامل</h1>
      <p class="lead">${ar('`40` درجة، تحلها على ورق وبدون ما تفتح شي. إذا خلصت يطلع الحل، وتصحح لنفسك.')}</p>
      ${form(1, 'بترتيب النهائي', '`18` فقرة في `6` أسئلة، نفس خانات ورقته ودرجاتها.')}
      ${form(2, 'بترتيب جديد', '`15` فقرة في `9` أسئلة. نفس أنواعه، بس بترتيب ودرجات ثانية، ومعها مجموعة القوى والتجزئة، مثل ما سوى في بديل الميد.')}
      <p class="small">${ar('كل مرة تطلع أسئلة ثانية، وتبدأ من الأقرب اللي ما ضبطته. الوقت يمشي قدامك. نهائي `1447` كان `3` ساعات، ووقت البديل ما أعرفه.')}</p>
      ${S.hist.length ? `<section><h2>نتائجك</h2><ul class="hist">${S.hist.map((h, i) => `<li><span>${ar(`النموذج \`${i + 1}\``)}</span><span class="bb"><i class="s" style="width:${h.s / 40 * 100}%"></i></span><span>${n(h.s)}</span></li>`).join('')}</ul></section>` : ''}
    </div>`;
  }
  const sub = !!p.t1;
  return `<div class="wrap"><h1>${sub ? 'صحّح نموذجك' : 'نموذج تدريب'}</h1>
    <div class="clock${sub ? ' off' : ''}"><span>${sub ? 'خلصت في' : 'الوقت'} <bdi id="clock" class="m" dir="ltr">${hms((p.t1 || Date.now()) - p.t0)}</bdi></span>
      ${sub ? '' : '<button type="button" class="btn pri" data-act="submit" id="submit">خلصت، ورني الحل</button>'}</div>
    ${sub ? `<section class="card res" id="res">${result(p)}</section>` : ''}
    ${byQ(parts(p)).map(([q, rs]) => `<section class="pq"><h2 dir="ltr" lang="en">Question ${q} <span>[${sum(rs)}]</span></h2>
      ${rs.map(r => { const t = r.pool.find(x => x.id === p.ids[r.k]);
        return `<div class="pp" id="p-${r.k}">${rs.length > 1 ? `<p class="pn" dir="ltr">${partName(r)} [${r.m}]</p>` : ''}${E(t.q, 'ask')}
          ${sub ? `<details class="sol"><summary>الحل</summary>${answer(t)}</details>${gradeRow('pg', r.k, p.gr[r.k], PG)}` : ''}</div>`; }).join('')}</section>`).join('')}
    <p class="row end">${sub ? '<button type="button" class="btn pri" data-act="new" id="new">احفظ النتيجة، ونموذج جديد</button>' : '<button type="button" class="btn pri" data-act="submit" id="submit2">خلصت، ورني الحل</button>'}
      ${sub ? '' : '<button type="button" class="btn" data-act="drop" id="drop">الغ هذا النموذج</button>'}</p>
  </div>`;
}
/* one question for each part: the closest ones not yet graded right, then any not yet graded right, then any */
function draw(f) {
  const ids = {};
  for (const r of FORMS[f]) {
    const fresh = r.pool.filter(t => S.g[t.id] !== 1), top = fresh.filter(t => t.top), from = top.length ? top : fresh.length ? fresh : r.pool;
    ids[r.k] = from[Math.floor(Math.random() * from.length)].id;
  }
  return { f, ids, t0: Date.now(), t1: 0, gr: {} };
}

/* ---------- routing and events ---------- */
const $ = s => document.querySelector(s);
const main = $('#main');
const isX = h => X.some(x => x.id === h);                      /* #x4 opens one of the extra types on the training page */
function route() {
  const h = location.hash.slice(1);
  return ['home', 'prof', 'train', 'paper'].includes(h) || (h.startsWith('r-') && SLOT[h.slice(2)]) || isX(h) ? h : 'home';
}
function render(top) {
  view = route();
  const v = view.startsWith('r-') || isX(view) ? 'train' : view;
  main.innerHTML = view.startsWith('r-') ? slot(view.slice(2)) : isX(view) ? train(view) : { home, prof, train: () => train(), paper }[view]();
  document.querySelectorAll('.top a').forEach(a => (a.dataset.v === v ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
  clearInterval(tick);
  if (view === 'paper' && S.paper && !S.paper.t1) tick = setInterval(() => { const c = $('#clock'); if (c && S.paper) c.textContent = hms(Date.now() - S.paper.t0); }, 1000);
  if (isX(view)) $('#d-' + view).scrollIntoView();
  else if (top) window.scrollTo(0, 0);
}
function swap(id, focus) {
  const t = find(id), el = $('#q-' + id);
  if (!el) return;
  el.outerHTML = card(t);
  const c = $('#cnt');
  if (c && TWIN[id]) c.innerHTML = cnt(TWIN[id]);
  const f = focus && document.getElementById(focus);
  if (f) f.focus({ preventScroll: true });
}
const ACT = {
  show(id) { S.sh[id] = 1; save(); swap(id, `grade-${id}-1`); },
  hide(id) { delete S.sh[id]; save(); swap(id, 'show-' + id); $('#q-' + id).scrollIntoView({ block: 'nearest' }); },
  grade(id, b) { S.g[id] = +b.dataset.g; save(); swap(id, b.id); },
  start(id) { S.paper = draw(+id); save(); render(true); },
  submit() { S.paper.t1 = Date.now(); save(); render(true); },
  pg(id, b) {
    const p = S.paper, g = +b.dataset.g;
    p.gr[id] = g;
    S.g[p.ids[id]] = g;
    save();
    b.parentNode.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    $('#res').innerHTML = result(p);
  },
  new() { if (Object.keys(S.paper.gr).length) S.hist = [...S.hist, { s: score(S.paper) }].slice(-6); S.paper = null; save(); render(true); },
  drop() { S.paper = null; save(); render(true); }
};
function start(kept) {
  S = kept && kept.v ? clean(kept) : load();
  main.addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (b) ACT[b.dataset.act](b.dataset.id, b); });
  main.addEventListener('input', e => { if (e.target.id === 'pre') { S.pre = e.target.value.slice(0, 5); save(); $('#need').innerHTML = need(); } });
  window.addEventListener('hashchange', () => { render(true); main.focus({ preventScroll: true }); });
  render();
}
const hot = window.claude && window.claude.hot;
if (hot && hot.snapshot) hot.snapshot(() => S);
if (hot && hot.ready) hot.ready(start); else start(hot && hot.data);
}
