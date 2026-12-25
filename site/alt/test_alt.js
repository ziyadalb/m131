// Check of the make-up final page in Chromium (Playwright).
// Run from anywhere: node site/alt/test_alt.js [screenshot-dir]
// Static: bidi rules on every string of bank.js, unique ids, 40 marks in both practice papers, two closest twins per slot,
// balanced brackets, a link for every question of the three papers.
// In the browser: every slot (answers hidden, compare, grade, redo, mastered after two right), the map and the marks-needed
// table, the two types outside the map, the extra types, both practice papers from start to total (timer, reload in the
// middle, history, which questions are drawn), a paper saved by an older version, saved progress, broken or blocked storage, the kept state of claude.hot, a DOM bidi scan, no sideways scroll at 320-1280 px, tap targets, text size
// and contrast in both themes. (The mathematics is checked by analysis/final/prof_1448_checks.py.)
'use strict';
const { chromium } = require('playwright');
const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = __dirname, SHOTS = process.argv[2] || '';
const fails = [];
let passes = 0;
const ok = (cond, msg) => { if (cond) passes++; else { fails.push(msg); console.log('FAIL', msg); } };

/* ---------- static ---------- */
global.window = {};
require('./bank.js');
const { BANK: B, MORE, EXTRA: X, RELS, PROF, FORM2 } = global.window;
const ALL = [...B, ...MORE];
const AR = /[؀-ۿ]/;
const FORBID = /[A-Za-z0-9=<>+−×÷≤≥≠≡∈∉⊆⊂⊇∩∪∅⟹⟸⟺→←↔∣∤ℤℕℝℚ⁻¹²³ⁿ₀-₉∀∃\[\]{}|\/\\^_%#~@$&*π√∞–-]/;
function checkAr(s, where) {
  if ((s.match(/`/g) || []).length % 2) { ok(false, `odd backticks at ${where}: ${s}`); return; }
  const m = s.replace(/`[^`]*`/g, ' ').replace(/\*\*/g, '').match(FORBID);
  ok(!m, `unisolated "${m && m[0]}" in Arabic at ${where}: ${s.slice(0, 80)}`);
  for (const c of s.match(/`[^`]*`/g) || []) ok(!AR.test(c), `Arabic inside chip at ${where}: ${c}`);
}
function checkEn(s, where) {
  ok(!AR.test(s), `Arabic inside English at ${where}: ${s.slice(0, 80)}`);
  const st = [];
  let good = true;
  if (!/[\[(][^\[\]()]*,[^\[\]()]*[\])]/.test(s)) for (const c of s) {                    // half-open intervals close with the other bracket
    if ('([{'.includes(c)) st.push(c);
    else if (')]}'.includes(c)) good = good && '([{'.indexOf(st.pop()) === ')]}'.indexOf(c);
  }
  ok(good && !st.length, `unbalanced brackets at ${where}: ${s.slice(0, 90)}`);
}
function checkSol(sol, where) {
  ok(Array.isArray(sol) && sol.length > 0, `${where}: has a solution`);
  sol.forEach((b, i) => {
    if (b.st) b.st.forEach(([th, wr], j) => {
      ok(th || wr, `${where}.${i}.${j}: empty row`);
      if (th) checkAr(th, `${where}.${i}.${j}`);
      if (wr) checkEn(wr, `${where}.${i}.${j}`);
    });
    else if (b.tt) { b.tt.h.forEach(h => checkEn(h, where)); b.tt.r.forEach(r => { ok([...r].length === b.tt.h.length, `${where}: table row width`); [...r].forEach(c => checkEn(c, where)); }); }
    else checkAr(b.a, `${where}.${i}`);
  });
}
const ids = new Set();
const qcheck = (t, where) => { ok(t.id && !ids.has(t.id), `repeated id ${t.id}`); ids.add(t.id); checkEn(t.q, where); checkSol(t.sol, where); };
ok(B.length === 18 && B.reduce((a, s) => a + s.m, 0) === 40, '18 slots, 40 marks');
ok(B.filter(s => s.first).reduce((a, s) => a + s.m, 0) === 22, 'the slots to start with carry 22 marks');
for (const s of ALL) {
  if (s.at) checkAr(s.at, `${s.id}.at`);
  for (const k of ['name', 'kind', 'from', 'did', 'idea']) checkAr(s[k], `${s.id}.${k}`);
  s.how.concat(s.trap).forEach(x => checkAr(x, `${s.id} steps`));
  ok(s.tw.filter(t => t.top).length === 2 && s.tw.length >= 4, `${s.id}: two closest twins, and more`);
  qcheck(s.orig, `${s.id} original`);
  s.tw.forEach(t => { checkAr(t.src, t.id); qcheck(t, t.id); });
}
for (const x of X) { for (const k of ['name', 'from', 'why']) checkAr(x[k], `${x.id}.${k}`); qcheck(x, x.id); }
RELS.forEach(r => { checkEn(r[3], 'RELS'); checkAr(r[4], 'RELS'); });
[...PROF.final, ...PROF.mid, ...PROF.alt].forEach(r => { checkEn(r[0], 'PROF'); checkAr(r[2], 'PROF'); checkAr(r[3], 'PROF'); });
PROF.same.forEach(([t, id, ...qs]) => { checkAr(t, 'PROF.same'); qs.forEach(q => checkEn(q, 'PROF.same')); ok(B.some(s => s.id === id) && qs.length === 3 && qs[1] && qs[2], `PROF.same ${id}`); });
/* the piece shown for a paper is in that paper's question here (a sum is shown with two terms before the dots) */
const flat = x => x.replace(/\s+/g, ' ').replace(/(\d \+ \d) \+ \d \+ ⋯/, '$1 + ⋯');
PROF.same.forEach(([, id, mid, alt, fin]) => {
  const s = B.find(x => x.id === id), of = re => s.tw.filter(t => re.test(t.src)).map(t => flat(t.q));
  const all = (qs, piece) => qs.some(q => piece.split(', A ').every((x, i) => q.includes(i ? 'A ' + x : x)));
  ok(all([flat(s.orig.q)], fin), `${id}: the final asked "${fin}"`);
  ok(all(of(/^بديل ميد/), alt), `${id}: the make-up midterm asked "${alt}"`);
  ok(!mid || id === '2c' || all([...of(/ميد `2`/), ...B.find(x => x.id === '2c').tw.map(t => t.q)], mid), `${id}: the midterm asked "${mid}"`);
});
ok(FORM2.reduce((a, r) => a + r[2], 0) === 40 && FORM2.every(r => r[3].length > 1 && r[3].every(q => ALL.some(s => s.tw.some(t => t.id === q)))), 'the second paper: 40 marks, known questions');
ok(FORM2.every(r => !r[1] || r[3].every(q => !ALL.flatMap(s => s.tw).find(t => t.id === q).q.includes(`(${r[1][0] === 'i' ? 'i' : 'a'})`))), 'the second paper: a part and its question never use the same labels');

/* ---------- in the browser ---------- */
function domScan() {
  const AR = /[؀-ۿ]/, FORBID = /[A-Za-z0-9=<>+−×÷≤≥≠≡∈∉⊆⊂⊇∩∪∅⟹⟸⟺→←↔∣∤ℤℕℝℚ⁻¹²³ⁿ₀-₉∀∃\[\]{}|\/\\^_%#~@$&*π√∞–`-]/;
  const bad = [], w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let n;
  while ((n = w.nextNode())) {
    const t = n.nodeValue, el = n.parentElement;
    if (!t.trim() || el.closest('script,style')) continue;
    if (/[‎‏‪-‮⁦-⁩]/.test(t)) bad.push('bidi char: ' + t);
    /* the map rows are laid out left to right, their labels are not */
    const ltr = el.closest('.m,.en,[dir="ltr"],.mb i');
    if (ltr && !ltr.matches('.mb i')) { if (AR.test(t)) bad.push('Arabic in LTR: ' + t); }
    else if (FORBID.test(t)) bad.push('unisolated: «' + t.trim().slice(0, 60) + '» in ' + el.tagName + '.' + el.className);
  }
  return bad;
}
/* sideways scroll, small targets, small text, low contrast */
function layout(theme) {
  const out = [], W = window.innerWidth;
  // a formula kept on one line must not stick out of its box
  document.querySelectorAll('.en .nw, bdi.nw').forEach(e => {
    const box = e.closest('.en, p, li, h1, h2, h3, summary, a, button, th, td');
    if (!box || box.closest('.scroll')) return;
    const a = e.getBoundingClientRect(), b = box.getBoundingClientRect();
    if (a.width && (a.right > b.right + 1 || a.left < b.left - 1) && out.length < 6) out.push('sticks out: ' + e.textContent);
  });
  const over = document.documentElement.scrollWidth - W;
  if (over > 0) {
    out.push('sideways ' + over);
    document.querySelectorAll('body *').forEach(e => { const b = e.getBoundingClientRect(); if ((b.right > W + 1 || b.left < -1) && !e.closest('.scroll') && out.length < 6) out.push(e.tagName + '.' + e.className); });
  }
  document.querySelectorAll('button,input,summary,.top a,.mb,.recipes a,.list a,.btn,.crumb a,.tq').forEach(e => {
    const b = e.getBoundingClientRect();
    if (b.width && b.height < 43.5) out.push(`target ${Math.round(b.height)}px: ${e.id || e.textContent.trim().slice(0, 30)}`);
    if (b.width && b.width < 36) out.push(`target ${Math.round(b.width)}px wide: ${e.id || e.textContent.trim().slice(0, 30)}`);
    if (b.width && e.scrollWidth > e.clientWidth + 1 && e.clientWidth) out.push('squeezed: ' + e.textContent.trim().slice(0, 40));
  });
  const rgb = c => {
    let m = c.match(/^rgba?\(([\d.]+), ([\d.]+), ([\d.]+)(?:, ([\d.]+))?\)/);
    if (m) return [+m[1], +m[2], +m[3], m[4] === undefined ? 1 : +m[4]];
    m = c.match(/^color\(srgb ([\d.e-]+) ([\d.e-]+) ([\d.e-]+)(?: \/ ([\d.]+))?\)/);
    return m ? [m[1] * 255, m[2] * 255, m[3] * 255, m[4] === undefined ? 1 : +m[4]] : null;
  };
  const mix = (a, b) => [0, 1, 2].map(i => a[i] * a[3] + b[i] * (1 - a[3])).concat(1);
  const lum = c => { const f = c.slice(0, 3).map(v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * f[0] + .7152 * f[1] + .0722 * f[2]; };
  const bgOf = e => { const st = []; for (; e; e = e.parentElement) { const c = rgb(getComputedStyle(e).backgroundColor); if (!c) return null; if (c[3]) st.push(c); if (c[3] === 1) break; } return st.reduceRight((a, c) => mix(c, a), [255, 255, 255, 1]); };
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), seen = new Set();
  let n;
  while ((n = w.nextNode())) {
    const e = n.parentElement;
    if (!n.nodeValue.trim() || seen.has(e) || e.closest('script,style')) continue;
    seen.add(e);
    if (!e.getClientRects().length) continue;
    const s = getComputedStyle(e), fs = parseFloat(s.fontSize), a = rgb(s.color), b = bgOf(e);
    if (fs < 12.9 && !e.closest('.mb')) out.push(`text ${fs}px: ${n.nodeValue.trim().slice(0, 30)}`);
    if (fs < 12) out.push(`map text ${fs}px`);
    if (!a || !b) { out.push('colour not read: ' + s.color); continue; }
    const la = lum(mix(a, b)), lb = lum(b), r = (Math.max(la, lb) + .05) / (Math.min(la, lb) + .05);
    if (r < (fs >= 24 || (fs >= 18.6 && +s.fontWeight >= 700) ? 3 : 4.5)) out.push(`${theme} contrast ${r.toFixed(2)}: ${e.tagName}.${e.className} ${n.nodeValue.trim().slice(0, 30)}`);
  }
  return [...new Set(out)].slice(0, 12);
}

const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8' };
(async () => {
  const t0 = Date.now();
  const server = http.createServer((q, r) => {
    const f = path.join(ROOT, path.normalize(decodeURIComponent(q.url.split('?')[0]).replace(/^\/$/, '/index.html')));
    if (!f.startsWith(ROOT) || !fs.existsSync(f)) { r.writeHead(404); r.end(); return; }
    r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' });
    r.end(fs.readFileSync(f));
  });
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const base = `http://127.0.0.1:${server.address().port}/index.html`;
  const proxy = process.env.HTTPS_PROXY || process.env.https_proxy;
  const browser = await chromium.launch(proxy ? { proxy: { server: proxy, bypass: '127.0.0.1,localhost' } } : {});
  async function open(opt = {}, init) {
    const c = await browser.newContext({ viewport: { width: 390, height: 844 }, ignoreHTTPSErrors: true, ...opt });
    if (init) await c.addInitScript(init);
    const p = await c.newPage();
    p.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_/.test(m.text())) ok(false, 'console: ' + m.text()); });
    p.on('pageerror', e => ok(false, 'page error: ' + e));
    await p.goto(base, { waitUntil: 'domcontentloaded' });
    await p.waitForSelector('.map');
    return p;
  }
  const go = async (p, h) => { await p.evaluate(x => { location.hash = x; }, h); await p.waitForFunction(x => location.hash === '#' + x && document.querySelector('#main').firstElementChild, h); await p.waitForTimeout(15); };
  const txt = (p, s) => p.$eval(s, e => e.textContent.replace(/\s+/g, ' ').trim());

  /* 1. every slot: hidden answer, compare, grade, redo, mastered; then the map and the saved progress */
  async function flow(slots) {
    const p = await open();
    ok((await p.$$('.mb')).length === 18, 'the map has 18 tiles');
    ok(await p.$eval('#pre', e => e.value === '') && /اكتب مجموعك/.test(await txt(p, '#need')), 'no total is assumed');
    await p.fill('#pre', '36');
    ok(/0 من 40/.test(await txt(p, '.cap')), 'nothing mastered at the start');
    ok(await p.$$eval('.mb', t => t.every(a => /^#r-/.test(a.getAttribute('href')))), 'tiles link to the slots');
    ok(await p.$$eval('.mb', t => t.every(a => getComputedStyle(a).paddingLeft === '8px')), 'tiles keep their padding');
    let sec = 0;
    for (const s of slots) {
      await go(p, 'r-' + s.id);
      const tops = s.tw.filter(t => t.top), rest = s.tw.filter(t => !t.top);
      ok((await p.$$('.card.q')).length === s.tw.length, `${s.id}: all its questions are there`);
      ok((await p.$$('.ans')).length === 0, `${s.id}: no answer shows before comparing`);
      ok(await p.$eval('details', d => !d.open), `${s.id}: the other questions start folded`);
      ok((await p.$$('.rels > div')).length === (s.grid ? 8 : 0), `${s.id}: the table of eight only where it belongs`);
      await p.click('#show-' + tops[0].id);
      ok(await p.$eval('#q-' + tops[0].id, e => !!e.querySelector('.ans') && e.contains(document.activeElement)), `${tops[0].id}: answer shows, focus stays in the card`);
      await p.click(`#grade-${tops[0].id}-0`);
      ok(/راجعها/.test(await txt(p, `#q-${tops[0].id} .src`)), `${tops[0].id}: a wrong one is marked for review`);
      await p.click(`#grade-${tops[0].id}-05`);
      ok(await p.$eval(`#grade-${tops[0].id}-05`, b => b.getAttribute('aria-pressed') === 'true'), `${tops[0].id}: half`);
      await p.click('#hide-' + tops[0].id);
      ok(await p.$eval('#q-' + tops[0].id, e => !e.querySelector('.ans')), `${tops[0].id}: hidden again`);
      await p.click('#show-' + tops[0].id);
      await p.click(`#grade-${tops[0].id}-1`);
      ok(/باقي سؤال/.test(await txt(p, '#cnt')), `${s.id}: one more to go`);
      await p.click('#show-' + tops[1].id);
      await p.click(`#grade-${tops[1].id}-1`);
      ok(/مضبوطة/.test(await txt(p, '#cnt')), `${s.id}: mastered after two`);
      await p.$eval('details', d => { d.open = true; });
      for (const t of rest) { await p.click('#show-' + t.id); await p.click(`#grade-${t.id}-1`); }
      ok((await p.$$('.card.q.done')).length === s.tw.length, `${s.id}: all graded right`);
      if (s.at) {
        ok(/^بديل ميد 2، السؤال [13]/.test(await txt(p, '.no')), `${s.id}: says where it came from`);
        await go(p, 'home');
        ok((await txt(p, '.cap')).includes(`${sec} من 40`), `${s.id}: not counted in the 40 marks`);
        continue;
      }
      sec += s.m;
      if (s === slots[0] || s === slots.filter(x => !x.at).pop()) {
        await go(p, 'home');
        ok((await txt(p, '.cap')).includes(`${sec} من 40`), `the map counts ${sec} marks`);
        ok((await p.$$('.mb.ok')).length === slots.indexOf(s) + 1, 'mastered tiles');
      }
    }
    await p.reload(); await p.waitForSelector('.map');
    ok((await p.$$('.mb.ok')).length === slots.filter(s => !s.at).length, 'progress kept after a reload');
    await p.context().close();
  }

  /* 1b. everything mastered (two right in each slot), the source lists, the extra types */
  async function extras() {
    const g = Object.fromEntries(B.flatMap(s => s.tw.filter(t => t.top).map(t => [t.id, 1])));
    const p = await open({}, `if (!localStorage.getItem('m131-alt-v1')) localStorage.setItem('m131-alt-v1', ${JSON.stringify(JSON.stringify({ v: 1, g, sh: {}, pre: '36', paper: null, hist: [] }))});`);
    await go(p, 'prof');
    ok(await p.$$eval('.trace .tq', (l, ok) => l.length === 34 && l.every(a => ok.includes(a.getAttribute('href').slice(1))), [...ALL.map(s => 'r-' + s.id), ...X.map(x => x.id)]), 'each question of the three papers links to its slot');
    ok((await p.$$('.vs tbody tr')).length === 5 && await p.$$eval('.vs tr', r => r.every(x => x.children.length === 3)), 'the midterm against its make-up');
    ok((await p.$$('.chain li')).length === PROF.same.length && (await p.$$('.chain dd')).length === PROF.same.flatMap(r => r.slice(2)).filter(Boolean).length, 'the types he came back to');
    ok(await p.$$eval('.bars', l => l.length === 3 && l.every(u => { const v = [...u.querySelectorAll('.bv')].map(x => +x.textContent); return [40, 25].includes(v.reduce((a, x) => a + x, 0)); })), 'the bars of each paper add up');
    await go(p, 'train');
    ok((await p.$$('.list li')).length === 20 && (await p.$$('.list li.ok')).length === 18, 'the training list shows 18 mastered slots and the two others');
    ok(await p.$$eval('#extra details, #slides details', l => l.map(d => d.id.slice(2)).join()) === X.map(x => x.id).join(), 'the extra types: every one, those of earlier papers first');
    ok((await p.$$('#extra details')).length === X.filter(x => !x.sl).length && (await p.$$('#slides details')).length === X.filter(x => x.sl).length, 'the two groups of extra types');
    for (const x of [X[0], X[4], X.find(x => x.sl)]) {
      await go(p, x.id);
      ok(await p.$eval('#d-' + x.id, d => d.open && Math.abs(d.getBoundingClientRect().top - 72) < 400 && !d.querySelector('.ans')), `#${x.id} opens its extra type`);
    }
    await go(p, 'train');
    for (const x of X) {
      await p.$eval('#d-' + x.id, d => { d.open = true; });
      await p.click('#show-' + x.id);
      await p.click(`#grade-${x.id}-1`);
    }
    await go(p, 'home');
    ok(/40 من 40/.test(await txt(p, '.cap')), 'all 40 marks');
    ok(await p.$$eval('.wrap a[href^="#r-"], .wrap a[href^="#x"]', (l, ok) => l.length > 6 && l.every(a => ok.includes(a.getAttribute('href').slice(1))), [...ALL.map(s => 'r-' + s.id), ...X.map(x => x.id)]), 'the links of the first screen open something');
    ok(/مجموعك 76/.test(await txt(p, '#need')), 'total with 36 before the final');
    await p.reload(); await p.waitForSelector('.map');
    ok((await p.$$('.mb.ok')).length === 18, 'progress kept after a reload');
    await p.context().close();
  }

  /* 2. marks needed */
  async function needs() {
    const p = await open();
    const rows = async v => { await p.fill('#pre', v); return p.$$eval('.need li', l => l.map(x => x.textContent.replace(/\s+/g, ' ').trim())); };
    let r = await rows('36');
    ok(r.length === 4 && /^60 \(D\) ?24 من 40/.test(r[0]) && /^70 \(C\) ?34 من 40/.test(r[2]), 'needed for 36: ' + r.join(' / '));
    r = await rows('41.5');
    ok(/^60 \(D\) ?18.5 من 40/.test(r[0]) && r.length === 5, 'needed for 41.5: ' + r.join(' / '));
    r = await rows('60');
    ok(r.length === 7 && /^95 \(A\+\) ?35 من 40/.test(r[6]), 'needed for 60: ' + r.join(' / '));
    ok((await rows('10')).length === 0 && /أعلى مجموع ممكن 50/.test(await txt(p, '#need')), 'needed for 10');
    await p.fill('#pre', '70');
    ok(/اكتب رقم/.test(await txt(p, '#need')), 'a number out of range is refused');
    await p.fill('#pre', '37');
    await p.reload(); await p.waitForSelector('.map');
    ok(await p.$eval('#pre', e => e.value === '37'), 'the total before the final is kept');
    await p.context().close();
    // the published page may carry a starting total in <main data-pre>; what the student types replaces it
    const c = await browser.newContext({ viewport: { width: 390, height: 844 }, ignoreHTTPSErrors: true });
    await c.route('**/index.html*', r => r.fulfill({ contentType: 'text/html; charset=utf-8', body: fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8').replace('<main id="main"', '<main id="main" data-pre="36"') }));
    const w = await c.newPage();
    await w.goto(base); await w.waitForSelector('.map');
    ok(await w.$eval('#pre', e => e.value === '36') && (await w.$$('.need li')).length === 4, 'a starting total carried by the page');
    await w.fill('#pre', '');
    ok(/اكتب مجموعك/.test(await txt(w, '#need')), 'the starting total can be cleared');
    await w.reload(); await w.waitForSelector('.map');
    ok(await w.$eval('#pre', e => e.value === ''), 'a cleared total stays cleared');
    await c.close();
  }

  /* 3. a full paper, in each form */
  const F1 = B.map(s => ({ k: s.id, m: s.m, pool: s.tw }));
  const F2 = FORM2.map(([, , m, q], i) => ({ k: 'n' + i, m, pool: q.map(id => ALL.flatMap(s => s.tw).find(t => t.id === id)) }));
  async function paper(form, rows, heads) {
    const p = await open();
    await p.fill('#pre', '36');
    await go(p, 'paper');
    ok((await p.$$('[data-act="start"]')).length === 2, 'two forms to choose from');
    await p.click('#start-' + form);
    const got = () => p.evaluate(() => JSON.parse(localStorage.getItem('m131-alt-v1')).paper);
    let a = await got();
    ok(a.f === form && rows.every(r => { const t = r.pool.find(x => x.id === a.ids[r.k]); return t && (t.top || !r.pool.some(x => x.top)); }), `form ${form}: the first paper takes the closest questions`);
    ok((await p.$$('.pp')).length === rows.length && (await p.$$('.pp .sol')).length === 0, `form ${form}: ${rows.length} questions, no solutions yet`);
    ok((await p.$$eval('.pq h2', h => h.map(x => x.textContent.trim()))).join(' ') === heads, `form ${form}: the questions and their marks`);
    ok(await p.$$eval('.pp .en.ask', (l, qs) => l.map(e => e.textContent.replace(/\u00a0/g, ' ')).join('|') === qs.join('|'), rows.map(r => r.pool.find(x => x.id === a.ids[r.k]).q)), `form ${form}: the drawn questions are shown, in order`);
    const c1 = await txt(p, '#clock');
    await p.waitForTimeout(1300);
    ok(c1 !== await txt(p, '#clock'), 'the clock runs');
    await p.reload(); await p.waitForSelector('.pp');
    ok(JSON.stringify((await got()).ids) === JSON.stringify(a.ids), 'the paper survives a reload');
    await p.click('#submit');
    ok((await p.$$('.pp .sol')).length === rows.length, 'solutions after submitting');
    ok(/^0 من 40/.test(await txt(p, '#res')), 'starts at 0');
    for (const r of rows) await p.click(`#pg-${r.k}-1`);
    ok(/^40 من 40/.test(await txt(p, '#res')) && /يصير 76/.test(await txt(p, '#res')), 'full marks: ' + await txt(p, '#res'));
    const [x, y] = [rows[2], rows[rows.length - 1]], left = 40 - x.m - y.m / 2;
    await p.click(`#pg-${y.k}-05`); await p.click(`#pg-${x.k}-0`);
    ok((await txt(p, '#res')).startsWith(left + ' من 40'), 'half and zero: ' + await txt(p, '#res'));
    await p.click('#new');
    ok((await p.$$('.hist li')).length === 1 && (await txt(p, '.hist')).includes(String(left)), 'the result is kept');
    await p.click('#start-' + form);
    const c = await got();
    ok(rows.every(r => {                                          // graded right before: another question comes, the closest one left first
      const t = r.pool.find(q => q.id === c.ids[r.k]), was = a.ids[r.k];
      if (r === x || r === y) return !!t;
      return t.id !== was && (t.top || !r.pool.some(q => q.top && q.id !== was));
    }), `form ${form}: the second paper brings other questions`);
    ok(!Object.keys(c.gr).length, 'a new paper starts ungraded');
    await p.click('#drop');
    ok(!!(await p.$('#start-1')), 'a paper can be dropped');
    await go(p, 'home');
    ok((await p.$$('.mb.half')).length >= (form === 1 ? 15 : 9), `form ${form}: questions graded right in a paper count on the map`);
    await p.context().close();
  }

  /* 4. storage: broken, blocked, and the state kept by the host page */
  async function storage() {
    for (const bad of ['nonsense', '{"v":1,"g":5,"sh":null,"pre":9,"paper":{"ids":{"1a":"zz"}},"hist":[1,{"s":"x"}]}', '{"v":1,"paper":{"f":2,"ids":{"n0":"zz"}}}', '{"v":7}', 'null']) {
      const p = await open({}, `try { localStorage.setItem('m131-alt-v1', ${JSON.stringify(bad)}); } catch (e) {}`);
      ok((await p.$$('.mb')).length === 18, 'opens with broken storage: ' + bad.slice(0, 20));
      await go(p, 'paper');
      ok(!!(await p.$('#start-1')), 'no broken paper');
      await p.context().close();
    }
    const old = JSON.stringify({ v: 1, g: {}, sh: {}, pre: '', hist: [], paper: { ids: Object.fromEntries(B.map(s => [s.id, s.tw[0].id])), t0: 1, t1: 2, gr: { '1a': 1 } } });
    const o = await open({}, `if (!localStorage.getItem('m131-alt-v1')) localStorage.setItem('m131-alt-v1', ${JSON.stringify(old)});`);
    await go(o, 'paper');
    ok((await o.$$('.pp')).length === 18 && (await txt(o, '#res')).startsWith(B[0].m + ' من 40'), 'a paper saved before there were two forms');
    await o.context().close();
    const p = await open({}, `Object.defineProperty(window, 'localStorage', { get() { throw new Error('blocked'); } });`);
    await go(p, 'r-3a'); await p.click('#show-3a-1'); await p.click('#grade-3a-1-1');
    ok(/باقي سؤال/.test(await txt(p, '#cnt')), 'works without storage');
    await p.context().close();
    const q = await open({}, `window.claude = { hot: { data: null, snapshot(f) { window.__snap = f; }, ready(f) { f({ v: 1, g: { '3a-1': 1, '3a-2': 1 }, sh: {}, pre: '40', paper: null, hist: [] }); } } };`);
    ok((await q.$$('.mb.ok')).length === 1 && await q.$eval('#pre', e => e.value === '40'), 'starts from the state the host kept');
    ok(await q.evaluate(() => window.__snap().pre === '40'), 'hands its state to the host');
    await q.context().close();
  }

  /* 5. layout of every view, in both themes */
  const VIEWS = ['home', 'prof', 'train', ...ALL.map(s => 'r-' + s.id), 'paper', 'paper2'];
  async function looks(theme, views) {
    const p = await open({ colorScheme: theme });
    for (const v of views) {
      const pp = /^paper/.test(v);
      await go(p, pp ? 'paper' : v);
      if (pp) {
        const at = await p.evaluate(layout, theme);
        ok(!at.length && !(await p.evaluate(domScan)).length, `${v}: the two forms: ${at.join(' | ')}`);
        await p.click(v === 'paper' ? '#start-1' : '#start-2'); ok(!(await p.evaluate(domScan)).length, v + ': bidi'); await p.click('#submit');
      }
      if (v === 'home' || pp || v === 'prof') { /* as is */ } else {
        await p.$$eval('details', d => d.forEach(x => { x.open = true; }));
        for (const b of await p.$$eval('[data-act="show"]', l => l.map(x => x.id))) await p.click('#' + b);
      }
      await p.$$eval('details', d => d.forEach(x => { x.open = true; }));
      const bad = await p.evaluate(domScan);
      ok(!bad.length, `${v} bidi: ${bad.slice(0, 4).join(' | ')}`);
      if (/^r-/.test(v) || v === 'train') {                                                // the page shows each English line whole
        const shown = new Set(await p.$$eval('.en', l => l.map(e => e.textContent.replace(/\u00a0/g, ' '))));
        const qs = v === 'train' ? X : (s => [s.orig, ...s.tw])(ALL.find(s => 'r-' + s.id === v));
        const lost = qs.flatMap(t => [t.q, ...t.sol.flatMap(b => (b.st || []).map(l => l[1]))]).filter(l => l && !shown.has(l));
        ok(!lost.length, `${v}: lines shown as written: ${lost.slice(0, 3).join(' | ')}`);
      }
      for (const w of [320, 360, 390, 768, 1280]) {
        await p.setViewportSize({ width: w, height: 844 });
        const r = await p.evaluate(layout, theme);
        ok(!r.length, `${v} at ${w}px (${theme}): ${r.join(' | ')}`);
      }
      await p.setViewportSize({ width: 390, height: 844 });
      if (pp) await p.click('#new');
    }
    await p.context().close();
  }
  async function shots() {
    if (!SHOTS) return;
    fs.mkdirSync(SHOTS, { recursive: true });
    const seed = `localStorage.setItem('m131-alt-v1', JSON.stringify({ v: 1, g: { '3a-1': 1, '3a-2': 1, '1c-1': 1, '1c-2': 1, '4a-1': 1, '6-1': .5 }, sh: { '4a-1': 1 }, pre: '36', paper: null, hist: [] }));`;
    for (const [nm, opt, list] of [['m-light', { viewport: { width: 390, height: 844 }, colorScheme: 'light' }, ['home', 'prof', 'train', 'paper', 'r-p', 'r-t', 'r-4a', 'r-3b']],
      ['m-dark', { viewport: { width: 390, height: 844 }, colorScheme: 'dark' }, ['home', 'r-4a']],
      ['d-light', { viewport: { width: 1280, height: 900 }, colorScheme: 'light' }, ['home', 'prof', 'r-6']]]) {
      const p = await open(opt, seed);
      await p.evaluate(() => document.fonts.ready);
      for (const v of list) { await go(p, v); await p.waitForTimeout(150); await p.screenshot({ path: path.join(SHOTS, `${nm}-${v}.png`), fullPage: true }); }
      if (nm === 'm-light') { await go(p, 'paper'); await p.click('#start-2'); await p.screenshot({ path: path.join(SHOTS, `${nm}-paper2.png`), fullPage: true }); }
      await p.context().close();
    }
  }
  const timed = async (nm, f) => { const t = Date.now(); await f; if (process.env.TIMES) console.log(nm, ((Date.now() - t) / 1000).toFixed(1) + ' s'); };
  const part = (i, k) => VIEWS.filter((_, j) => j % k === i);
  await Promise.all([...[0, 1, 2, 3].map(i => timed('flow ' + i, flow(ALL.filter((_, j) => j % 4 === i)))), timed('extras', extras()), timed('needs', needs()), timed('paper 1', paper(1, F1, 'Question 1 [7] Question 2 [9] Question 3 [6] Question 4 [7] Question 5 [7] Question 6 [4]')),
    timed('paper 2', paper(2, F2, 'Question 1 [6] Question 2 [3] Question 3 [2] Question 4 [8] Question 5 [3] Question 6 [6] Question 7 [5] Question 8 [3] Question 9 [4]')), timed('storage', storage()), timed('shots', shots()),
    ...['light', 'dark'].flatMap(t => [0, 1, 2, 3].map(i => timed(`looks ${t} ${i}`, looks(t, part(i, 4)))))]);
  await browser.close();
  server.close();
  console.log(`${passes} passed, ${fails.length} failed, ${((Date.now() - t0) / 1000).toFixed(1)} s`);
  process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
