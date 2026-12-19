// End-to-end check of the study site (chapters 9, 10 and 11) in Chromium (Playwright).
// Run from anywhere: node site/ch09/test_site.js [screenshot-dir]
// Checks, for every chapter: content bidi rules (static, and on 200 seeds of every random generator), unique ids,
// no console errors, plan view, every lesson stepped through with «كمّل», every worked example opened, every exercise
// answered wrong (not ok) then right (ok), random practice solved several rounds, 100% per lesson, mock test 0 empty
// and full marks when complete, DOM bidi scan, no sideways scroll at 360/390 px, top bar fit at 360/390/600/1280 px,
// chapter switch, separate saved progress per chapter. All of that runs in choice mode; then a write-mode pass
// («اكتب بيدك») per chapter: no options before «قارن», give up / retry / half grade, auto widgets' «اعرض الجواب»,
// solutions hidden until you try, progress, the review page, the mock test graded by hand, mode kept on reload.
'use strict';
const { chromium } = require('playwright');
const http = require('http');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = __dirname;
const SHOTS = process.argv[2] || '';
const fails = [], warns = [];
let passes = 0;
const ok = (cond, msg) => { if (cond) passes++; else { fails.push(msg); console.log('FAIL', msg); } };
const flags = {};

/* ---------- static content check ---------- */
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const SCRIPTS = [...html.matchAll(/<script src="([^"]+)"><\/script>/g)].map(m => m[1]);
ok(SCRIPTS[0] === 'content.js' && SCRIPTS[SCRIPTS.length - 1] === 'app.js', 'index.html loads content.js first and app.js last');
/* each chapter: its data file before its lessons, its exam track (x file) after them */
for (const [dat, les, xf, n] of [['content.js', /^lesson\d\.js$/, 'x9.js', 9], ['c10.js', /^c10l\d\.js$/, 'x10.js', 10], ['c11.js', /^c11l\d\.js$/, 'x11.js', 11]]) {
  const L = SCRIPTS.filter(f => les.test(f)), i0 = SCRIPTS.indexOf(dat), ix = SCRIPTS.indexOf(xf);
  ok(i0 >= 0 && L.length && L.every(f => SCRIPTS.indexOf(f) > i0 && SCRIPTS.indexOf(f) < ix), `chapter ${n}: ${dat} loads before its lessons, ${xf} after them`);
}
const ctx = { window: {} };
vm.createContext(ctx);
for (const f of SCRIPTS.slice(0, -1)) vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, { filename: f });
/* xm: the chapter starts in write mode */
const CHAPS = [{ n: 9, name: 'CH9', pre: '', key: 'm131-ch09-v2', xm: 1 }, { n: 10, name: 'CH10', pre: 'c10-', key: 'm131-ch10-v1' },
  { n: 11, name: 'CH11', pre: 'c11-', key: 'm131-ch11-v1', xm: 1 }]
  .map(c => ({ ...c, D: ctx.window[c.name] })).filter(c => c.D);
for (const c of CHAPS) {
  c.LOADED = c.D.META.map(M => c.D.LESSONS[M.n]).filter(Boolean);
  console.log(`chapter ${c.n} lessons loaded:`, c.LOADED.map(L => c.D.LESSONS.indexOf(L)).join(', '));
}
const AR = /[؀-ۿ]/;
const FORBID = /[A-Za-z0-9=<>+−×÷≤≥≠≡∈∉⊆⊂⊇∩∪∅⟹⟸⟺→←↔∣∤ℤℕℝℚ⁻¹²³ⁿ₀-₉∀∃\[\]{}|\/\\^_%#~@$&*π√∞–-]/;
const ARKEYS = new Set(['a', 't', 'src', 'trap', 'extra', 'ask', 'cap', 'h', 'okWhy', 'hl', 'note', 'th', 'sub', 'wl', 'star', 'xa', 'xany', 'fr', 'hot',
  'title', 'eyebrow', 'h1', 'lead', 'mine', 'crumb', 'testCard', 'sheetCard', 'testLead']);
const ARARR = new Set(['why', 'ul', 'ol', 'goal', 'do', 'traps', 'b', 'q', 'sol', 'hint', 'model', 'th']);
const ENKEYS = new Set(['e', 'l', 'r', 'wr', 'write']);
const ENARR = new Set(['lines', 'steps', 'bad', 'o', 'head', 'els']);
function checkAr(s, where) {
  if ((s.match(/`/g) || []).length % 2) { ok(false, `odd backticks at ${where}: ${s}`); return; }
  const rest = s.replace(/`[^`]*`/g, ' ').replace(/\*\*/g, '');
  const m = rest.match(FORBID);
  ok(!m, `unisolated "${m && m[0]}" in Arabic at ${where}: ${s.slice(0, 80)}`);
  for (const c of s.match(/`[^`]*`/g) || []) ok(!AR.test(c), `Arabic inside chip at ${where}: ${c}`);
}
const checkEn = (s, where) => ok(!AR.test(s), `Arabic inside English at ${where}: ${s.slice(0, 80)}`);
function walk(v, where, key) {
  if (typeof v === 'string') {
    if (ARKEYS.has(key)) checkAr(v, where);
    else if (ENKEYS.has(key)) checkEn(v, where);
  } else if (Array.isArray(v)) {
    if (key === 'say') v.forEach((r, i) => { checkEn(r[0], `${where}[${i}][0]`); checkEn(r[1], `${where}[${i}][1]`); checkAr(r[2], `${where}[${i}][2]`); });
    else if (key === 'rows') v.forEach((r, i) => r.forEach(c => checkEn(String(c), `${where}[${i}]`)));
    else if (key === 'st') v.forEach((r, i) => {
      ok(Array.isArray(r) && r.length === 2 && (r[0] || r[1]), `${where}[${i}]: a solution row is [reason, line]`);
      if (r[0] != null) checkAr(r[0], `${where}[${i}][0]`);
      if (r[1] != null) checkEn(r[1], `${where}[${i}][1]`);
    });
    else if (v.length && v.every(x => typeof x === 'string')) {
      v.forEach((s, i) => { if (ARARR.has(key)) checkAr(s, `${where}[${i}]`); else if (ENARR.has(key)) checkEn(s, `${where}[${i}]`); });
    } else v.forEach((x, i) => walk(x, `${where}[${i}]`, key));
  } else if (v && typeof v === 'object') {
    for (const [k, x] of Object.entries(v)) walk(x, `${where}.${k}`, k);
  }
}
function noDoubleOk(v, where) {
  if (Array.isArray(v)) v.forEach((x, i) => noDoubleOk(x, `${where}[${i}]`));
  else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) {
    if ((k === 'why' && Array.isArray(x)) || k === 'okWhy') [].concat(x).forEach((t, i) => ok(typeof t !== 'string' || !/^صح(\s|[:،.]|$)/.test(t), `feedback repeats «صح» at ${where}.${k}[${i}]`));
    else noDoubleOk(x, `${where}.${k}`);
  }
}
const KINDS = new Set(['idea', 'check', 'method', 'worked', 'try', 'book', 'exam', 'gen', 'sum']);
const LISTK = new Set(['try', 'book', 'exam']);
const GENS_USED = new Set();
for (const c of CHAPS) {
  const D = c.D, BOOK = new RegExp('^تمرين `' + c.n + '\\.\\d+');
  walk(D, c.name, '');
  noDoubleOk(D, c.name);
  ok(D.INFO && D.INFO.h1 && D.INFO.crumb && D.INFO.mins > 0, `chapter ${c.n} has INFO texts`);
  D.LESSONS.forEach((L, n) => {
    if (!L) return;
    const ids = new Set();
    L.steps.forEach((stp, si) => {
      ok(KINDS.has(stp.k), `ch ${c.n} lesson ${n} step ${si}: unknown kind ${stp.k}`);
      const own = stp.k === 'check' || stp.k === 'worked' ? [stp.id] : LISTK.has(stp.k) ? stp.items.map(x => x.id) : [];
      for (const id of own) { ok(id && !ids.has(id), `ch ${c.n} lesson ${n}: missing or repeated id ${id}`); ids.add(id); }
      if (stp.k === 'gen') GENS_USED.add(stp.g);
      if (stp.k === 'exam') stp.items.forEach(x => ok(x.src, `ch ${c.n} lesson ${n} exam item ${x.id} needs src`));
      if (stp.k === 'book') stp.items.forEach(x => ok(BOOK.test(x.src || ''), `ch ${c.n} lesson ${n} book item ${x.id} needs its exercise number`));
    });
    ok(D.META[n] && D.META[n].goal.length >= 2, `ch ${c.n} lesson ${n} has META with goals`);
  });
  /* the exam track: every exam item sits in exactly one group and has a solution written as in the exam;
     every exercise left in the lessons (not the optional ones) has one too */
  const SO = D.SOLS || {}, all = new Set(), exU = [], core = [];
  D.LESSONS.forEach((L, n) => L && L.steps.forEach(stp => (stp.k === 'check' ? [stp] : LISTK.has(stp.k) ? stp.items : []).forEach(x => {
    const u = n + '.' + x.id;
    all.add(u);
    if (stp.k === 'exam') exU.push(u);
    else if ((stp.k === 'try' || stp.k === 'book') && !stp.opt) core.push(u);
  })));
  for (const k of Object.keys(SO)) ok(all.has(k), `ch ${c.n} SOLS ${k}: no such item`);
  const inG = (D.EXAMS || []).flatMap(g => g.ids);
  ok(inG.length && new Set(inG).size === inG.length, `ch ${c.n} EXAMS: groups exist and no id is in two groups`);
  for (const u of exU) ok(inG.includes(u), `ch ${c.n} EXAMS: exam item ${u} is in no group`);
  for (const u of inG) ok(exU.includes(u), `ch ${c.n} EXAMS: ${u} is not an exam item`);
  (D.EXAMS || []).forEach((g, i) => ok(g.t && g.fr && D.LESSONS[g.L] && g.ids.length, `ch ${c.n} EXAMS group ${i}: needs t, fr, L and ids`));
  for (const u of exU.concat(core)) ok(!!SO[u], `ch ${c.n} ${u}: needs a solution written as in the exam (SOLS)`);
  c.SO = SO;
}
/* the solution an item shows (SOLS replaces sol, or the model of a lone self part), and where it shows */
const soloSelf = x => { const ps = x.parts || [x.p]; return ps.length === 1 && ps[0].w === 'self'; };
const hasSol = (c, uid, x) => (c.SO[uid] ? !soloSelf(x) : !!x.sol);
/* write mode: in a chapter that starts in it (9, 11) every choice part worded as a pick from the options («أي …»، "which
   of …") says how write mode shows it (xl), and every list (xl: 1, multi) is reworded to judge each one (xq or xa) */
const LISTRE = /(^|[\s(«*])أي(\s|$)|\b[Ww]hich (of|one|ones|set|sets|is|are)\b/;
const btxt = bl => (bl || []).map(b => (b && (b.a || b.e)) || '').join(' ');
for (const c of CHAPS.filter(c => c.xm)) c.D.LESSONS.forEach((L, n) => L && L.steps.forEach(stp => {
  const items = stp.k === 'check' ? [stp] : LISTK.has(stp.k) ? stp.items : [];
  items.forEach(x => (x.parts || [x.p]).forEach((p, i) => {
    const where = `ch ${c.n} lesson ${n} ${x.id}.${i}`;
    if (p.w === 'choice' && LISTRE.test(btxt(x.q) + ' ' + (p.a || '') + ' ' + btxt(p.q))) ok(p.xl === 0 || p.xl === 1, `${where}: worded as a pick, needs xl`);
    if (p.xl === 1 || p.w === 'multi') ok(!!(x.xq || p.xa), `${where}: list needs xq or xa wording`);
    if (p.xv) ok(p.xv.length === p.opts.length, `${where}: xv length`);
  }));
}));
const engine = fs.readFileSync(path.join(ROOT, 'app.js'), 'utf8');
ok(!/[‎‏‪-‮⁦-⁩]/.test(engine + SCRIPTS.slice(0, -1).map(f => fs.readFileSync(path.join(ROOT, f), 'utf8')).join('')), 'bidi control characters in source');
console.log(`static content check: ${fails.length ? 'problems above' : 'clean'}`);

/* ---------- DOM bidi scan (runs in the page) ---------- */
function domScan() {
  const AR = /[؀-ۿ]/;
  const FORBID = /[A-Za-z0-9=<>+−×÷≤≥≠≡∈∉⊆⊂⊇∩∪∅⟹⟸⟺→←↔∣∤ℤℕℝℚ⁻¹²³ⁿ₀-₉∀∃\[\]{}|\/\\^_%#~@$&*π√∞–-]/;
  const BIDI = /[‎‏‪-‮⁦-⁩]/;
  const bad = [];
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let n;
  while ((n = w.nextNode())) {
    const t = n.nodeValue;
    if (!t.trim()) continue;
    const el = n.parentElement;
    if (el.closest('script,style,svg,select,option,textarea')) continue;
    if (BIDI.test(t)) bad.push('bidi char: ' + t);
    const ltr = el.closest('.m,.en,[dir="ltr"]');
    if (ltr) { if (AR.test(t)) bad.push('Arabic in LTR: ' + t); }
    else if (FORBID.test(t)) bad.push('unisolated in Arabic: «' + t.trim().slice(0, 60) + '» in <' + el.tagName.toLowerCase() + ' class="' + el.className + '">');
  }
  document.querySelectorAll('.m').forEach(e => { if (e.getAttribute('dir') !== 'ltr') bad.push('chip without dir: ' + e.textContent); });
  document.querySelectorAll('.en').forEach(e => { if (e.getAttribute('dir') !== 'ltr') bad.push('English block without dir'); });
  return bad;
}

/* ---------- known answers for relation builders with targets ---------- */
const SOL = {
  '111': [[1, 1], [2, 2], [3, 3], [4, 4]],
  '110': [[1, 1], [2, 2], [3, 3], [4, 4], [1, 2], [2, 1], [2, 3], [3, 2]],
  '101': [[1, 1], [2, 2], [3, 3], [4, 4], [1, 2]],
  '100': [[1, 1], [2, 2], [3, 3], [4, 4], [1, 2], [2, 3]],
  '011': [[1, 1]],
  '010': [[1, 2], [2, 1]],
  '001': [[1, 2]],
  '000': [[1, 2], [2, 3]]
};
/* brute force: first function A → B whose one-to-one / onto flags match want (null = any), or first that does not */
function findFn(A, B, want, neg) {
  const n = A.length, m = B.length;
  for (let code = 0; code < m ** n; code++) {
    const mp = {}, hit = {};
    let c = code;
    for (const a of A) { mp[a] = B[c % m]; c = Math.floor(c / m); hit[mp[a]] = (hit[mp[a]] || 0) + 1; }
    const inj = Object.values(hit).every(v => v === 1), surj = B.every(b => hit[b]);
    const match = [inj, surj].every((v, i) => want[i] == null || !!want[i] === v);
    if (match !== !!neg) return mp;
  }
  return null;
}
const solFor = (want, set) => SOL[want.join('')].filter(([a, b]) => a <= set.length && b <= set.length).map(([a, b]) => [set[a - 1], set[b - 1]]);

(async () => {
  const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8' };
  const server = http.createServer((req, res) => {
    let p = decodeURIComponent(req.url.split('?')[0]);
    if (p === '/') p = '/index.html';
    const f = path.join(ROOT, path.normalize(p));
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' });
    fs.createReadStream(f).pipe(res);
  });
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const base = `http://127.0.0.1:${server.address().port}/index.html`;

  const proxy = process.env.HTTPS_PROXY || process.env.https_proxy;
  const browser = await chromium.launch(proxy ? { proxy: { server: proxy, bypass: '127.0.0.1,localhost' } } : {});
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, ignoreHTTPSErrors: true });
  const page = await context.newPage();
  const errors = [];
  page.on('console', m => { if (m.type() === 'error') (/fonts\.g/.test(m.text()) ? warns : errors).push(m.text()); });
  page.on('pageerror', e => errors.push(String(e)));

  const go = async v => { await page.evaluate(h => { location.hash = h; }, v); await page.waitForTimeout(60); };
  let forced = 0;
  async function tap(sel) {
    const loc = page.locator(sel).first();
    try { await loc.click({ timeout: 2500 }); }
    catch (e) { forced++; await page.$eval(sel, el => el.click()); }
  }
  const fb = k => page.$eval(`[data-part="${k}"] .fb`, el => (el.classList.contains('ok') ? 'ok' : el.classList.contains('no') ? 'no' : el.textContent.trim() ? 'text' : 'empty'));
  async function overflow(label) {
    for (const w of [360, 390]) {
      await page.setViewportSize({ width: w, height: 800 });
      await page.waitForTimeout(80);
      const r = await page.evaluate(() => {
        const over = document.documentElement.scrollWidth - window.innerWidth;
        const culprits = [];
        if (over > 0) document.querySelectorAll('body *').forEach(el => {
          const b = el.getBoundingClientRect();
          if ((b.right > window.innerWidth + 1 || b.left < -1) && !el.closest('.tw')) culprits.push(el.tagName + '.' + el.className);
        });
        return { over, culprits: culprits.slice(0, 5) };
      });
      ok(r.over <= 0, `${label}: sideways scroll ${r.over}px at ${w}px ${r.culprits.join(' | ')}`);
    }
    await page.setViewportSize({ width: 390, height: 844 });
  }
  async function revealAll() {
    for (let i = 0; i < 60; i++) {
      const b = await page.$('[data-act="all"]');
      if (!b) break;
      await b.click();
    }
    await page.$$eval('details', ds => ds.forEach(d => { d.open = true; }));
  }
  async function scan(label) {
    const bad = await page.evaluate(domScan);
    ok(bad.length === 0, `${label}: bidi scan\n  ${bad.slice(0, 8).join('\n  ')}`);
  }

  async function solve(k, p, mode) {
    const P = `[data-part="${k}"]`;
    const chk = async () => { if (mode === 'p') await tap(`${P} [data-act="chk"]`); };
    const expect = async (want, what) => { if (mode === 'p') ok((await fb(k)) === want, `${k} ${p.w} ${what}: expected ${want}, got ${await fb(k)}`); };
    switch (p.w) {
      case 'props':
        if (mode === 'p') { for (let i = 0; i < p.ans.length; i++) await tap(`${P} [data-act="pv"][data-i="${i}"][data-v="${i ? p.ans[i] : 1 - p.ans[i]}"]`); await chk(); await expect('no', 'wrong'); }
        for (let i = 0; i < p.ans.length; i++) await tap(`${P} [data-act="pv"][data-i="${i}"][data-v="${p.ans[i]}"]`);
        await chk(); await expect('ok', 'right');
        break;
      case 'builder': {
        const set = p.set.map(String);
        if (p.exact) {
          if (mode === 'p') {
            const ex = new Set(p.exact.map(e => e.join(',')));
            const wrong = set.flatMap(a => set.map(b => a + ',' + b)).find(x => !ex.has(x));
            await tap(`${P} [data-act="cell"][data-p="${wrong}"]`); await chk(); await expect('no', 'wrong');
            await tap(`${P} [data-act="clr"]`);
          }
          for (const pr of p.exact) await tap(`${P} [data-act="cell"][data-p="${pr.join(',')}"]`);
          await chk(); await expect('ok', 'right');
        } else {
          for (let ti = 0; ti < p.targets.length; ti++) {
            if (p.targets.length > 1) await tap(`${P} [data-act="tgt"][data-i="${ti}"]`);
            if (mode === 'p' && ti === 0 && p.targets[ti].want.join('') !== '011') { await chk(); await expect('no', 'empty relation'); }
            for (const pr of solFor(p.targets[ti].want, set)) await tap(`${P} [data-act="cell"][data-p="${pr.join(',')}"]`);
            await chk(); await expect('ok', 'target ' + p.targets[ti].l);
          }
        }
        break;
      }
      case 'choice':
        if (mode === 'p') {
          await tap(`${P} [data-act="opt"][data-i="${p.ok === 0 ? 1 : 0}"]`);
          await expect('no', 'wrong');
          ok(!!(await page.$(`${P} .opt.no`)), `${k} wrong option not marked`);
        }
        await tap(`${P} [data-act="opt"][data-i="${p.ok}"]`);
        await expect('ok', 'right');
        break;
      case 'multi':
        if (mode === 'p') { const w0 = p.ok.length === 1 && p.ok[0] === 0 ? 1 : 0; await tap(`${P} [data-act="mopt"][data-i="${w0}"]`); await chk(); await expect('no', 'wrong'); await tap(`${P} [data-act="mopt"][data-i="${w0}"]`); }
        for (const i of p.ok) await tap(`${P} [data-act="mopt"][data-i="${i}"]`);
        await chk(); await expect('ok', 'right');
        break;
      case 'num': {
        if (mode === 'p') {
          for (let i = 0; i < p.f.length; i++) await page.fill(`${P} input[data-i="${i}"]`, String(p.f[i].ans + 1));
          await chk(); await expect('no', 'wrong');
          ok((await page.$$(`${P} .ni.bad`)).length === p.f.length, `${k} wrong fields not marked`);
        }
        for (let i = 0; i < p.f.length; i++) {
          const f = p.f[i];
          let v = String(f.mod ? f.ans + f.mod : f.ans);
          if (!flags.arabicDigits && !f.mod && /^\d$/.test(v)) { v = String.fromCharCode(0x660 + +v); flags.arabicDigits = 1; }
          await page.fill(`${P} input[data-i="${i}"]`, v);
        }
        if (mode === 'p' && !flags.enter && flags.arabicDigits) { flags.enter = 1; await page.press(`${P} input[data-i="0"]`, 'Enter'); await expect('ok', 'Enter key'); }
        else { await chk(); await expect('ok', 'right'); }
        if (mode === 'p' && p.f.some(f => f.mod)) {
          ok((await page.textContent(`${P} .fb`)).includes('أصغر ممثل'), `${k} least residue tip missing`);
          for (let i = 0; i < p.f.length; i++) await page.fill(`${P} input[data-i="${i}"]`, String(p.f[i].ans));
          await chk(); await expect('ok', 'least residues');
          ok(!(await page.textContent(`${P} .fb`)).includes('أصغر ممثل'), `${k} tip shown for least residues`);
        }
        break;
      }
      case 'fill':
        if (mode === 'p') {
          for (let i = 0; i < p.b.length; i++) await page.selectOption(`${P} select[data-i="${i}"]`, { value: String(i === 0 ? (p.b[i].ok === 0 ? 1 : 0) : p.b[i].ok) });
          await chk(); await expect('no', 'wrong');
        }
        for (let i = 0; i < p.b.length; i++) await page.selectOption(`${P} select[data-i="${i}"]`, { value: String(p.b[i].ok) });
        await chk(); await expect('ok', 'right');
        break;
      case 'order': {
        if (mode === 'p') { await tap(`${P} [data-act="pick"][data-i="${p.steps.length}"]`); await chk(); await expect('no', 'distractor'); await tap(`${P} [data-act="clr"]`); }
        const seqs = p.acc ? [p.acc[p.acc.length - 1], p.acc[0]] : [p.steps.map((_, i) => i)];
        for (let si = 0; si < seqs.length; si++) {
          if (si) await tap(`${P} [data-act="clr"]`);
          for (const i of seqs[si]) await tap(`${P} [data-act="pick"][data-i="${i}"]`);
          await chk(); await expect('ok', 'order ' + seqs[si].join(''));
        }
        break;
      }
      case 'groups': {
        const assign = async gs => {
          for (let g = 0; g < gs.length; g++) {
            await tap(`${P} [data-act="brush"][data-i="${g + 1}"]`);
            for (const el of gs[g]) await tap(`${P} [data-act="gel"][data-v="${el}"]`);
          }
        };
        if (mode === 'p' && !p.any) { await assign([p.els]); await chk(); await expect('no', 'one group'); await tap(`${P} [data-act="clr"]`); }
        const gs = p.any ? Array.from({ length: p.k }, (_, g) => p.els.filter((_, i) => i % p.k === g)) : p.ans;
        await assign(gs);
        await chk(); await expect('ok', 'right');
        break;
      }
      case 'fmap': {
        const As = p.A.map(String), Bs = p.B.map(String);
        const target = p.exact ? Object.fromEntries(p.exact.map(([a, b]) => [String(a), String(b)])) : p.any ? Object.fromEntries(As.map(a => [a, Bs[0]])) : findFn(As, Bs, p.want, false);
        ok(!!target, `${k} fmap: no function matches ${JSON.stringify(p.want)}`);
        if (!target) break;
        const put = async mp => { for (const a of As) if (mp[a] != null) await tap(`${P} [data-act="fm"][data-a="${a}"][data-b="${mp[a]}"]`); };
        if (mode === 'p') {
          if (As.length > 1) { await put(Object.fromEntries(As.slice(0, -1).map(a => [a, target[a]]))); await chk(); await expect('no', 'incomplete'); await tap(`${P} [data-act="clr"]`); }
          if (!p.any) {
            const bad = p.exact ? { ...target, [As[0]]: Bs.find(b => b !== target[As[0]]) } : findFn(As, Bs, p.want, true);
            if (bad) { await put(bad); await chk(); await expect('no', 'wrong function'); await tap(`${P} [data-act="clr"]`); }
          }
        }
        await put(target);
        await chk(); await expect('ok', 'right');
        break;
      }
      case 'self':
        if (mode === 'p') await tap(`${P} [data-act="open"]`);
        for (let i = 0; i < p.rub.length; i++) {
          await tap(`${P} input[data-act="rub"][data-i="${i}"]`);
          if (mode === 'p' && i === p.rub.length - 2) ok((await fb(k)) === 'empty', `${k} self done too early`);
        }
        await expect('ok', 'all ticked');
        break;
      default: ok(false, 'unknown widget ' + p.w);
    }
  }

  await page.goto(base);
  await page.waitForSelector('#main h1');
  await page.waitForTimeout(400);

  /* generators: bidi rules and complete reasons on 200 seeds each */
  const names = await page.evaluate(() => window.CH9.genNames());
  for (const g of GENS_USED) ok(names.includes(g), `lesson uses unknown generator ${g}`);
  const gens = await page.evaluate(() => { const D = window.CH9, o = {}; for (const n of D.genNames()) { o[n] = []; for (let s = 1; s <= 200; s++) o[n].push(D.gen(n, s)); } return o; });
  for (const [n, list] of Object.entries(gens)) {
    const before = fails.length;
    list.forEach((it, i) => {
      walk(it, `gen.${n}[${i}]`, '');
      noDoubleOk(it, `gen.${n}[${i}]`);
      if (it.p.w === 'props') ok(it.p.why.every(w => typeof w === 'string' && w.trim()), `gen ${n} seed ${i + 1}: empty reason ${JSON.stringify(it.q)}`);
      if (it.p.w === 'builder' && it.p.exact) ok(it.p.exact.length > 0, `gen ${n} seed ${i + 1}: empty answer`);
      if (it.p.w === 'choice') ok(it.p.opts.length >= 2 && it.p.ok >= 0 && it.p.ok < it.p.opts.length && new Set(it.p.opts.map(o => o.e || o.a)).size === it.p.opts.length, `gen ${n} seed ${i + 1}: choice options ${JSON.stringify(it.p.opts)}`);
      if (it.p.w === 'multi') ok(it.p.ok.length > 0, `gen ${n} seed ${i + 1}: empty multi answer`);
    });
    if (fails.length > before + 3) fails.splice(before + 3);
  }
  console.log('generators checked:', Object.keys(gens).join(', '));

  /* no hash: the newest chapter opens first */
  ok((await page.evaluate(() => location.hash)) === '' && (await page.$eval('.chs [aria-current="true"]', a => a.getAttribute('href'))) === '#' + CHAPS[CHAPS.length - 1].pre + 'plan', 'first visit opens the newest chapter');

  /* chapters 9 and 11 start in write mode, chapter 10 in choice mode; the checks below run in choice mode first */
  const pressed = v => page.getAttribute(`[data-act="mode"][data-v="${v}"]`, 'aria-pressed');
  for (const c of CHAPS) {
    await go(c.pre + 'plan');
    ok((await pressed(c.xm ? 'x' : 'c')) === 'true', `ch ${c.n} starts in ${c.xm ? 'write' : 'choice'} mode`);
    if (c.xm) { await tap('[data-act="mode"][data-v="c"]'); ok((await pressed('c')) === 'true', `ch ${c.n}: switch to choice mode`); }
  }

  async function solveGen(c, name, rounds) {
    for (let r = 0; r < rounds; r++) {
      const seed = await page.evaluate(([cn, n]) => window[cn].genSeed(n), [c.name, name]);
      const it = await page.evaluate(([cn, n, s]) => window[cn].gen(n, s), [c.name, name, seed]);
      const k = `g.${name}.${seed}.0`;
      ok(!!(await page.$(`[data-part="${k}"]`)), `gen ${name}: part ${k} on page`);
      await solve(k, it.p, 'p');
      const right = await page.textContent(`[data-gen="${name}"] .gmeta`);
      ok(right.includes(String(r + 1)), `gen ${name}: counter after ${r + 1} rounds reads ${right}`);
      await tap(`[data-act="gnew"][data-g="${name}"]`);
    }
  }

  for (const c of CHAPS) {
    const D = c.D, LOADED = c.LOADED, pre = c.pre, tag = `ch ${c.n}`;
    const plainTxt = x => String(x).replace(/`/g, '').replace(/\*\*/g, '');

    /* plan */
    await go(pre + 'plan');
    ok((await page.textContent('#main h1')).replace(/\s+/g, ' ').includes(plainTxt(D.INFO.h1)), `${tag}: plan title`);
    ok((await page.$$('.tl .tli')).length === D.PLAN.length, `${tag}: plan rows`);
    ok((await page.$$('.tli.soon')).length === D.PLAN.filter(b => b.L != null && !D.LESSONS[b.L]).length, `${tag}: plan marks lessons still coming`);
    ok((await page.$eval('.chs [aria-current="true"]', a => a.getAttribute('href'))) === '#' + pre + 'plan', `${tag}: chapter switch marks the chapter`);
    await tap('[data-act="plan"]');
    ok(!!(await page.$('.hero .started')), `${tag}: plan start time shown`);
    await scan(`${tag} plan`);
    await overflow(`${tag} plan`);
    if (SHOTS) await page.screenshot({ path: path.join(SHOTS, `c${c.n}-plan-390.png`), fullPage: true });

    /* lessons */
    for (const L of LOADED) {
      const n = D.LESSONS.indexOf(L);
      await go(pre + 'lesson-' + n);
      ok((await page.textContent('#main h1')).length > 0, `${tag} lesson ${n} renders`);
      ok((await page.$$(`[data-steps="${n}"] > .st`)).length === 1, `${tag} lesson ${n} starts with one step`);
      for (let si = 0; si < L.steps.length; si++) {
        if (si) {
          await tap('[data-act="more"]');
          ok((await page.$$(`[data-steps="${n}"] > .st`)).length === si + 1, `${tag} lesson ${n}: «كمّل» shows step ${si + 1}`);
          ok(await page.evaluate(i => document.activeElement && document.activeElement.dataset.step === String(i), si), `${tag} lesson ${n}: focus moves to step ${si + 1}`);
          if (L.steps[si].opt) {
            ok(!(await page.$eval(`[data-step="${si}"] details.opt`, d => d.open)), `${tag} lesson ${n}: optional exercises start folded`);
            await page.$eval(`[data-step="${si}"] details.opt`, d => { d.open = true; });
          }
        }
        const stp = L.steps[si];
        if (stp.k === 'worked') {
          const id = n + '.' + stp.id;
          ok((await page.$$(`[data-wk="${id}"] .wsteps li:not([hidden])`)).length === 0, `worked ${id} starts hidden`);
          for (let j = 0; j < stp.steps.length; j++) await tap(`[data-act="step"][data-id="${id}"]`);
          ok((await page.$$(`[data-wk="${id}"] .wsteps li:not([hidden])`)).length === stp.steps.length, `worked ${id} fully shown`);
          ok(!!(await page.$(`[data-act="hide"][data-id="${id}"]`)), `worked ${id} offers hide`);
        }
        const items = stp.k === 'check' ? [stp] : LISTK.has(stp.k) ? stp.items : [];
        for (const x of items) {
          const uid = n + '.' + x.id, parts = x.parts || [x.p];
          for (let i = 0; i < parts.length; i++) await solve(uid + '.' + i, parts[i], 'p');
          ok(await page.$eval(`[data-ex="${uid}"]`, el => el.classList.contains('done')), `${tag} ${uid} marked done`);
        }
        if (stp.k === 'gen') await solveGen(c, stp.g, 3);
      }
      if (await page.$('[data-hero]')) {
        await tap('[data-act="hn"][data-v="5"]');
        ok((await page.$$('[data-hero] .room')).length === 5, 'hero: 5 rooms for n = 5');
        await tap('[data-act="hp"][data-v="7"]');
        ok((await page.textContent('[data-hero] .en')).includes('7 ≡ 2 (mod 5)'), 'hero readout for 7');
        await tap('[data-act="hp"][data-v="-3"]');
        ok((await page.textContent('[data-hero] .en')).includes('−3 ≡ 2 (mod 5)'), 'hero readout for −3');
      }
      if (await page.$('[data-zn]')) {
        await page.selectOption('[data-act="zn"]', { value: '7' });
        ok((await page.$$('[data-zn] tbody tr')).length === 7, 'Zn explorer rows for n = 7');
        await tap('[data-act="zop"][data-v="+"]');
        await tap('[data-act="zc"][data-a="3"][data-b="4"]');
        ok((await page.textContent('[data-zn] .en')).includes('[3] + [4] = [7] = [0]'), 'Zn readout 3 + 4 in Z7');
        await tap('[data-act="zop"][data-v="·"]');
        await page.selectOption('[data-act="zn"]', { value: '6' });
        await tap('[data-act="zc"][data-a="2"][data-b="3"]');
        ok((await page.textContent('[data-zn] .en')).includes('zero divisors'), 'Zn zero divisor readout');
      }
      ok(!(await page.$('[data-act="more"]')), `${tag} lesson ${n}: no «كمّل» after the last step`);
      ok(!!(await page.$('.fin')), `${tag} lesson ${n}: finish card`);
      const pct = await page.$eval('[data-prog] [data-pct]', el => el.dataset.pct);
      ok(pct === '100', `${tag} lesson ${n} progress ${pct}%`);
      const meta = await page.textContent('[data-prog] .pmeta');
      ok((meta.match(/\d+/g) || []).length >= 4, `${tag} lesson ${n} progress text: ${meta}`);
      await revealAll();
      await scan(`${tag} lesson ${n}`);
      await overflow(`${tag} lesson ${n}`);
      if (SHOTS) await page.screenshot({ path: path.join(SHOTS, `c${c.n}-lesson${n}-390.png`), fullPage: true });
    }

    /* past exam questions page: the lessons' own exam items, grouped */
    await go(pre + 'exams');
    const exN = D.EXAMS.reduce((a, g) => a + g.ids.length, 0);
    ok((await page.$$('#main .xg')).length === D.EXAMS.length, `${tag}: exams page shows every group`);
    ok((await page.$$('#main .xg [data-ex]')).length === exN, `${tag}: exams page shows every exam question`);
    ok((await page.textContent('[data-xprog] .pmeta')).includes(String(exN)) && (await page.$eval('[data-xprog] [data-pct]', el => el.dataset.pct)) === '100', `${tag}: exam questions solved in the lessons count here`);
    await tap('[data-act="jump"][data-id="xg-1"]');
    ok(await page.evaluate(() => document.activeElement && document.activeElement.id === 'xg-1'), `${tag}: the list of types jumps to a type`);
    await revealAll();
    await scan(`${tag} exams`);
    await overflow(`${tag} exams`);
    if (SHOTS) await page.screenshot({ path: path.join(SHOTS, `c${c.n}-exams-390.png`), fullPage: true });

    /* persistence and plan after the lessons */
    await page.reload();
    await page.waitForSelector('#main h1');
    await go(pre + 'plan');
    ok((await page.$$('.tli.done')).length === LOADED.length, `${tag}: plan marks finished lessons`);
    await go(pre + 'lesson-' + D.LESSONS.indexOf(LOADED[0]));
    ok((await page.$eval('[data-prog] [data-pct]', el => el.dataset.pct)) === '100', `${tag}: progress kept after reload`);
    ok((await page.$$('.st')).length === LOADED[0].steps.length, `${tag}: revealed steps kept after reload`);
    ok(await page.evaluate(k => !!localStorage.getItem(k), c.key), `${tag}: progress saved under ${c.key}`);
    const missing = D.META.find(M => !D.LESSONS[M.n]);
    if (missing) { await go(pre + 'lesson-' + missing.n); ok((await page.textContent('#main')).includes('قيد التجهيز'), `${tag}: missing lesson shows coming soon`); await scan(`${tag} coming soon`); }

    /* mock test */
    await go(pre + 'test');
    if (D.TEST.length) {
      const total = D.TEST.reduce((t, x) => t + x.parts.reduce((a, p) => a + p.mk, 0), 0);
      await tap('[data-act="sub"]');
      ok((await page.textContent('.score')).replace(/\s+/g, ' ').trim().startsWith('0 '), `${tag}: empty test scores 0`);
      await tap('[data-act="retest"]');
      for (const x of D.TEST) for (let i = 0; i < x.parts.length; i++) if (x.parts[i].w !== 'self') await solve(x.id + '.' + i, x.parts[i], 'x');
      ok((await page.$$('.fb.ok, .fb.no')).length === 0, `${tag}: no feedback before submitting`);
      await tap('[data-act="sub"]');
      for (const x of D.TEST) for (let i = 0; i < x.parts.length; i++) if (x.parts[i].w === 'self') await solve(x.id + '.' + i, x.parts[i], 'x');
      const score = (await page.textContent('.score')).replace(/\s+/g, ' ').trim();
      ok(score.startsWith(total + ' ') && score.endsWith(' ' + total), `${tag}: full test scores ${total}, got ${score}`);
      ok((await page.$$('[data-res] a')).length === 0, `${tag}: no review links when everything is right`);
      const lockK = D.TEST.flatMap(x => x.parts.map((p, i) => [x.id + '.' + i, p.w])).find(([, w]) => w === 'choice');
      if (lockK) ok(await page.$eval(`[data-part="${lockK[0]}"] [data-act="opt"]`, b => b.disabled), `${tag}: answers locked after submitting`);
      await revealAll();
      if (SHOTS) await page.screenshot({ path: path.join(SHOTS, `c${c.n}-test-390.png`), fullPage: false });
    } else ok((await page.textContent('#main')).includes('قيد التجهيز'), `${tag}: empty test shows coming soon`);
    await scan(`${tag} test`);
    await overflow(`${tag} test`);

    /* sheet */
    await go(pre + 'sheet');
    if (!D.SHEET.length) ok((await page.textContent('#main')).includes('قيد التجهيز'), `${tag}: empty sheet shows coming soon`);
    await scan(`${tag} sheet`);
    await overflow(`${tag} sheet`);

    /* top bar fits and marks the current page */
    for (const w of [360, 390, 600, 1280]) {
      await page.setViewportSize({ width: w, height: 900 });
      for (const v of ['plan', 'exams', 'test', 'sheet']) {
        await go(pre + v);
        const r = await page.$eval('.top', el => ({ over: el.scrollWidth - el.clientWidth, h: el.getBoundingClientRect().height,
          squeezed: [...el.querySelectorAll('.chl, .chs a, .tabs a')].filter(k => getComputedStyle(k).display !== 'none' && k.scrollWidth > k.clientWidth + 1).map(k => k.textContent.trim()) }));
        ok(r.over <= 1 && r.h <= 60 && !r.squeezed.length, `${tag}: top bar at ${w}px on ${v}: overflow ${r.over}, height ${r.h}, squeezed: ${r.squeezed.join(', ')}`);
        ok((await page.$eval('.tabs [aria-current="page"]', a => a.getAttribute('href'))) === '#' + pre + v, `${tag}: current tab on ${v}`);
      }
    }
    await page.setViewportSize({ width: 390, height: 844 });
  }

  /* chapter switch: links work, and the last chapter opened is remembered */
  if (CHAPS.length > 1) {
    await go(CHAPS[0].pre + 'plan');
    await tap(`.chs a[href="#${CHAPS[1].pre}plan"]`);
    await page.waitForTimeout(60);
    ok((await page.evaluate(() => location.hash)) === '#' + CHAPS[1].pre + 'plan', 'chapter switch goes to the other chapter');
    await go(CHAPS[0].pre + 'lesson-1');
    await page.evaluate(() => { history.replaceState(null, '', location.pathname); });
    await page.reload();
    await page.waitForSelector('#main h1');
    ok((await page.$eval('.chs [aria-current="true"]', a => a.getAttribute('href'))) === '#' + CHAPS[0].pre + 'plan', 'no hash reopens the last chapter used');
    ok(await page.evaluate(ks => ks.every(k => !!localStorage.getItem(k)), CHAPS.map(c => c.key)), 'each chapter keeps its own saved progress');
  }

  /* ---------- write mode («اكتب بيدك») ---------- */
  const CONV = new Set(['choice', 'multi', 'props', 'fill', 'order']);
  const AUTO = new Set(['num', 'builder', 'groups', 'fmap']);
  const PICKS = '[data-act="opt"], [data-act="mopt"], [data-act="pv"], [data-act="pick"], select';
  const hasIn = async (k, sel) => !!(await page.$(`[data-part="${k}"] ${sel}`));
  const cntIn = async (k, sel) => (await page.$$(`[data-part="${k}"] ${sel}`)).length;
  const pickCount = k => page.$$eval(`[data-part="${k}"] :is(${PICKS})`, els => els.length);
  const scoreTxt = async () => (await page.textContent('.score')).replace(/\s+/g, ' ').trim();
  async function solveX(k, p, card, how) {
    const P = `[data-part="${k}"]`;
    if (CONV.has(p.w)) {
      ok((await pickCount(k)) === 0, `${k} ${p.w}: options hidden in write mode`);
      if (p.w === 'multi' || p.xl === 1) ok((await cntIn(k, '.xlist li')) === p.opts.length, `${k}: list of ${p.opts.length} to judge`);
      if (p.xl === 0 || p.w === 'fill' || p.w === 'order') ok(!(await hasIn(k, '.xlist')), `${k}: no list`);
      if (how.giveUp) {
        await tap(`${P} [data-act="gu"]`);
        ok((await hasIn(k, '.xans')) && (await fb(k)) === 'no', `${k}: «ما عرفت» shows the answer and counts wrong`);
        if (card) ok(await page.$eval(card, el => el.classList.contains('rev') && !!el.querySelector('.revmark')), `${k}: item marked for review`);
        ok((await page.textContent('[data-prog] .pmeta')).includes('مراجعة'), `${k}: lesson progress counts it for review`);
        await tap(`${P} [data-act="retry"]`);
        ok((await hasIn(k, '[data-act="cmp"]')) && !(await hasIn(k, '.xans')), `${k}: «جرّب مرة ثانية» starts over`);
      }
      await tap(`${P} [data-act="cmp"]`);
      ok((await hasIn(k, '.xans')) && (await cntIn(k, '[data-act="gr"]')) === 3, `${k}: «قارن» shows the answer and three grades`);
      if (how.half) {
        await tap(`${P} [data-act="gr"][data-v="0.5"]`);
        ok(await page.$eval(`${P} .fb`, el => el.classList.contains('hm')), `${k}: «ناقص» feedback`);
        if (card) ok(await page.$eval(card, el => el.classList.contains('rev')), `${k}: «ناقص» marks the item for review`);
      }
      await tap(`${P} [data-act="gr"][data-v="1"]`);
      ok((await fb(k)) === 'ok', `${k}: «صح» counts`);
      return;
    }
    if (AUTO.has(p.w)) {
      ok(await hasIn(k, '[data-act="rv"]'), `${k} ${p.w}: offers «اعرض الجواب»`);
      if (how.reveal) {
        await tap(`${P} [data-act="rv"]`);
        ok((await hasIn(k, '.xans')) && !(await hasIn(k, '[data-act="chk"]')), `${k} ${p.w}: «اعرض الجواب» shows the answer and locks the widget`);
        await tap(`${P} [data-act="retry"]`);
        ok(await hasIn(k, '[data-act="chk"]'), `${k}: «جرّب مرة ثانية» unlocks`);
      }
    }
    await solve(k, p, 'p');
  }
  /* a solution shows open under the item, or inside the answer box of a one-part item */
  const solSeen = async sel => !!(await page.$(`${sel} [data-sol] details, ${sel} .xsol, ${sel} .xans.xp`));
  async function solveGenX(c, name, rounds) {
    for (let r = 0; r < rounds; r++) {
      const seed = await page.evaluate(([cn, n]) => window[cn].genSeed(n), [c.name, name]);
      const it = await page.evaluate(([cn, n, s]) => window[cn].gen(n, s), [c.name, name, seed]);
      const k = `g.${name}.${seed}.0`, G = `[data-gen="${name}"]`;
      ok(!!(await page.$(`[data-part="${k}"]`)), `gen ${name}: part ${k} on page (write mode)`);
      if (it.sol) ok(!(await solSeen(G)), `gen ${name}: solution hidden before you try`);
      await solveX(k, it.p, null, {});
      ok((await page.textContent(`${G} .gmeta`)).includes(String(r + 1)), `gen ${name} (write mode): counter after ${r + 1} rounds`);
      if (it.sol) ok(await solSeen(G), `gen ${name}: solution shown after`);
      await tap(`[data-act="gnew"][data-g="${name}"]`);
    }
  }
  for (const c of CHAPS) {
    const D = c.D, pre = c.pre, tag = `ch ${c.n} write`;
    await go(pre + 'plan');
    await tap('[data-act="mode"][data-v="x"]');
    ok((await pressed('x')) === 'true' && (await page.evaluate(k => localStorage.getItem(k), c.key + '-mode')) === 'x', `${tag}: switch to write mode, saved`);
    ok(!!(await page.$('.modec a[href="#' + pre + 'review"]')), `${tag}: plan links the review page`);
    let firstExam = null;
    for (const L of c.LOADED) {
      const n = D.LESSONS.indexOf(L);
      await go(pre + 'lesson-' + n);
      ok((await page.$$(`[data-steps="${n}"] > .st`)).length === L.steps.length, `${tag} lesson ${n}: opens as far as you read`);
      const wk = L.steps.find(stp => stp.k === 'worked');
      if (wk) ok((await page.$$(`[data-wk="${n}.${wk.id}"] .wsteps li:not([hidden])`)).length === 0, `${tag} lesson ${n}: worked examples start closed`);
      const did = {};
      await page.$$eval('details.opt', ds => ds.forEach(d => { d.open = true; }));
      for (const stp of L.steps) {
        const items = stp.k === 'check' ? [stp] : LISTK.has(stp.k) ? stp.items : [];
        for (const x of items) {
          const uid = n + '.' + x.id, parts = x.parts || [x.p], card = `[data-ex="${uid}"]`;
          if (hasSol(c, uid, x)) ok(!(await solSeen(card)), `${uid}: solution hidden before you try`);
          for (let i = 0; i < parts.length; i++) {
            const p = parts[i], how = {};
            if (CONV.has(p.w) && !did.gu) how.giveUp = did.gu = true;
            else if (CONV.has(p.w) && !did.half) how.half = did.half = true;
            if (AUTO.has(p.w) && !did.rv) how.reveal = did.rv = true;
            await solveX(uid + '.' + i, p, parts.length === 1 ? card : null, how);
          }
          ok(await page.$eval(card, el => el.classList.contains('done') && !el.classList.contains('rev')), `${tag} ${uid} done`);
          if (hasSol(c, uid, x)) ok(await solSeen(card), `${uid}: solution shown after`);
          if (!firstExam && stp.k === 'exam' && parts.some(p => CONV.has(p.w))) firstExam = { n, uid, i: parts.findIndex(p => CONV.has(p.w)) };
        }
        if (stp.k === 'gen') await solveGenX(c, stp.g, 2);
      }
      const meta = await page.textContent('[data-prog] .pmeta'), nums = (meta.match(/\d+/g) || []).map(Number);
      ok(nums.length >= 4 && nums[2] === nums[3] && (nums.length < 6 || nums[4] === nums[5]) && !meta.includes('مراجعة'), `${tag} lesson ${n} progress: ${meta}`);
      await revealAll();
      await scan(`${tag} lesson ${n}`);
      await overflow(`${tag} lesson ${n}`);
      if (SHOTS) await page.screenshot({ path: path.join(SHOTS, `c${c.n}-write-lesson${n}-390.png`), fullPage: true });
    }

    /* the exams page in write mode: the written answers count, and every answer shows with its reasons */
    await go(pre + 'exams');
    ok((await page.$eval('[data-xprog] [data-pct]', el => el.dataset.pct)) === '100', `${tag}: exams page counts the questions answered in the lessons`);
    ok((await page.$$('#main .xg [data-ex].done')).length === D.EXAMS.reduce((a, g) => a + g.ids.length, 0), `${tag}: every exam question shows as done`);
    await revealAll();
    await scan(`${tag} exams`);
    await overflow(`${tag} exams`);
    if (SHOTS) await page.screenshot({ path: path.join(SHOTS, `c${c.n}-write-exams-390.png`), fullPage: true });

    /* the review page: give up on one exam question, find it there, solve it there */
    ok(!!firstExam, `${tag}: an exam question to review`);
    if (firstExam) {
      const { n, uid, i } = firstExam, k = uid + '.' + i;
      await go(pre + 'lesson-' + n);
      await tap(`[data-part="${k}"] [data-act="retry"]`);
      await tap(`[data-part="${k}"] [data-act="gu"]`);
      await go(pre + 'plan');
      ok((await page.textContent('.modec')).replace(/\s+/g, ' ').includes('راجع أخطائك: 1'), `${tag}: plan counts one to review`);
      await go(pre + 'review');
      const cards = await page.$$eval('[data-ex]', els => els.map(e => e.dataset.ex));
      ok(cards.length === 1 && cards[0] === uid, `${tag}: review lists ${uid}, got ${cards.join(' ')}`);
      await scan(`${tag} review`);
      await overflow(`${tag} review`);
      if (SHOTS) await page.screenshot({ path: path.join(SHOTS, `c${c.n}-write-review-390.png`), fullPage: true });
      await tap(`[data-part="${k}"] [data-act="retry"]`);
      await tap(`[data-part="${k}"] [data-act="cmp"]`);
      await tap(`[data-part="${k}"] [data-act="gr"][data-v="1"]`);
      ok(await page.$eval(`[data-ex="${uid}"]`, el => el.classList.contains('done')), `${tag}: solved from the review page`);
      await page.reload();
      await page.waitForSelector('#main h1');
      ok(!(await page.$('[data-ex]')) && (await page.textContent('#main')).includes('ما عندك'), `${tag}: review page empty after solving`);
    }

    /* mock test: written answers graded by hand after submitting */
    await go(pre + 'test');
    const total = D.TEST.reduce((t, x) => t + x.parts.reduce((a, p) => a + p.mk, 0), 0);
    await tap('[data-act="sub"]');
    ok((await scoreTxt()).startsWith('0 '), `${tag}: empty test scores 0`);
    await tap('[data-act="retest"]');
    for (const x of D.TEST) for (let i = 0; i < x.parts.length; i++) {
      const p = x.parts[i], k = x.id + '.' + i;
      if (CONV.has(p.w)) ok((await pickCount(k)) === 0 && !(await hasIn(k, '[data-act="cmp"]')) && !(await hasIn(k, '.xans')), `${tag} test ${k}: written on paper, answer after submitting`);
      else if (p.w !== 'self') await solve(k, p, 'x');
    }
    await tap('[data-act="sub"]');
    let half = null;
    for (const x of D.TEST) for (let i = 0; i < x.parts.length; i++) {
      const p = x.parts[i], k = x.id + '.' + i;
      if (CONV.has(p.w)) {
        ok(await hasIn(k, '.xans'), `${tag} test ${k}: answer shown after submitting`);
        await tap(`[data-part="${k}"] [data-act="gr"][data-v="1"]`);
        if (!half) half = { k, mk: p.mk };
      } else if (p.w === 'self') await solve(k, p, 'x');
    }
    let sc = await scoreTxt();
    ok(sc.startsWith(total + ' ') && sc.endsWith(' ' + total), `${tag}: full test scores ${total}, got ${sc}`);
    if (half) {
      await tap(`[data-part="${half.k}"] [data-act="gr"][data-v="0.5"]`);
      sc = await scoreTxt();
      ok(sc.startsWith(String(Math.round((total - half.mk / 2) * 10) / 10) + ' '), `${tag}: «ناقص» gives half of ${half.mk}: ${sc}`);
      await tap(`[data-part="${half.k}"] [data-act="gr"][data-v="1"]`);
    }
    await revealAll();
    await scan(`${tag} test`);
    await overflow(`${tag} test`);
    if (SHOTS) await page.screenshot({ path: path.join(SHOTS, `c${c.n}-write-test-390.png`), fullPage: true });

    /* the mode stays after a reload; the choice-mode progress is untouched */
    await page.reload();
    await page.waitForSelector('#main h1');
    await go(pre + 'plan');
    ok((await pressed('x')) === 'true', `${tag}: write mode kept after reload`);
    ok(await page.evaluate(k => !!localStorage.getItem(k), c.key + '-x'), `${tag}: progress saved under ${c.key}-x`);
    await tap('[data-act="mode"][data-v="c"]');
    await go(pre + 'lesson-' + D.LESSONS.indexOf(c.LOADED[1]));
    const cm = ((await page.textContent('[data-prog] .pmeta')).match(/\d+/g) || []).map(Number);
    ok(cm[2] === cm[3], `${tag}: choice-mode progress kept (${cm.join(' ')})`);
    ok(await page.$$eval('[data-act="opt"]', b => b.length > 0), `${tag}: options back in choice mode`);
    if (c.xm) { await go(pre + 'plan'); await tap('[data-act="mode"][data-v="x"]'); }
  }

  /* desktop and dark screenshots */
  if (SHOTS) {
    await page.setViewportSize({ width: 1280, height: 900 });
    for (const c of CHAPS) {
      await go(c.pre + 'plan');
      await page.screenshot({ path: path.join(SHOTS, `c${c.n}-plan-1280.png`), fullPage: false });
      await go(c.pre + 'lesson-1');
      await page.screenshot({ path: path.join(SHOTS, `c${c.n}-lesson1-1280.png`), fullPage: false });
    }
    await page.emulateMedia({ colorScheme: 'dark' });
    await go(CHAPS[CHAPS.length - 1].pre + 'lesson-2');
    await page.screenshot({ path: path.join(SHOTS, 'dark-lesson2-1280.png'), fullPage: false });
  }

  ok(errors.length === 0, 'console errors:\n  ' + errors.join('\n  '));
  if (forced) warns.push(`${forced} clicks needed a DOM click fallback`);
  await browser.close();
  server.close();
  console.log(`\n${passes} checks passed, ${fails.length} failed.`);
  if (warns.length) console.log('warnings:\n  ' + warns.join('\n  '));
  process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
