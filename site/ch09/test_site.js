// End-to-end check of the chapter 9 site, version 2, in Chromium (Playwright).
// Run from anywhere: node site/ch09/test_site.js [screenshot-dir]
// Checks: content bidi rules (static, and on 200 seeds of every random generator), unique ids, no console errors,
// plan view, every lesson stepped through with «كمّل», every worked example opened, every exercise answered wrong
// (not ok) then right (ok), random practice solved several rounds, 100% per lesson, mock test 0 empty and 16 full,
// DOM bidi scan, no sideways scroll at 360/390 px, top bar fit at 360/1280 px.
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
const ctx = { window: {} };
vm.createContext(ctx);
for (const f of SCRIPTS.slice(0, -1)) vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, { filename: f });
const D = ctx.window.CH9;
const LOADED = D.META.map(M => D.LESSONS[M.n]).filter(Boolean);
console.log('lessons loaded:', LOADED.map((L, i) => D.LESSONS.indexOf(L)).join(', '));
const AR = /[؀-ۿ]/;
const FORBID = /[A-Za-z0-9=<>+−×÷≤≥≠≡∈∉⊆⊂⊇∩∪∅⟹⟸⟺→←↔∣∤ℤℕℝℚ⁻¹²³ⁿ₀-₉∀∃\[\]{}|\/\\^_%#~@$&*π√∞–-]/;
const ARKEYS = new Set(['a', 't', 'src', 'trap', 'extra', 'ask', 'cap', 'h', 'okWhy', 'hl', 'note', 'th', 'sub', 'wl', 'star']);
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
walk(D, 'CH9', '');
noDoubleOk(D, 'CH9');
const KINDS = new Set(['idea', 'check', 'method', 'worked', 'try', 'book', 'exam', 'gen', 'sum']);
const LISTK = new Set(['try', 'book', 'exam']);
const GENS_USED = new Set();
D.LESSONS.forEach((L, n) => {
  if (!L) return;
  const ids = new Set();
  L.steps.forEach((stp, si) => {
    ok(KINDS.has(stp.k), `lesson ${n} step ${si}: unknown kind ${stp.k}`);
    const own = stp.k === 'check' || stp.k === 'worked' ? [stp.id] : LISTK.has(stp.k) ? stp.items.map(x => x.id) : [];
    for (const id of own) { ok(id && !ids.has(id), `lesson ${n}: missing or repeated id ${id}`); ids.add(id); }
    if (stp.k === 'gen') GENS_USED.add(stp.g);
    if (stp.k === 'exam') stp.items.forEach(x => ok(x.src, `lesson ${n} exam item ${x.id} needs src`));
    if (stp.k === 'book') stp.items.forEach(x => ok(/^تمرين `9\.\d+`/.test(x.src || ''), `lesson ${n} book item ${x.id} needs its exercise number`));
  });
  ok(D.META[n] && D.META[n].goal.length >= 2, `lesson ${n} has META with goals`);
});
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
        if (mode === 'p') { for (let i = 0; i < 3; i++) await tap(`${P} [data-act="pv"][data-i="${i}"][data-v="${i ? p.ans[i] : 1 - p.ans[i]}"]`); await chk(); await expect('no', 'wrong'); }
        for (let i = 0; i < 3; i++) await tap(`${P} [data-act="pv"][data-i="${i}"][data-v="${p.ans[i]}"]`);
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
        if (mode === 'p') { await tap(`${P} [data-act="mopt"][data-i="0"]`); await chk(); await expect('no', 'wrong'); await tap(`${P} [data-act="mopt"][data-i="0"]`); }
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
    });
    if (fails.length > before + 3) fails.splice(before + 3);
  }
  console.log('generators checked:', Object.keys(gens).join(', '));

  /* plan */
  ok((await page.textContent('#main h1')).includes('الليلة'), 'plan title');
  ok((await page.$$('.tl .tli')).length === D.PLAN.length, 'plan rows');
  ok((await page.$$('.tli.soon')).length === D.PLAN.filter(b => b.L != null && !D.LESSONS[b.L]).length, 'plan marks lessons still coming');
  await tap('[data-act="plan"]');
  ok(!!(await page.$('.hero .started')), 'plan start time shown');
  await scan('plan');
  await overflow('plan');
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, 'plan-390.png'), fullPage: true });

  /* lessons */
  async function solveGen(name, rounds) {
    for (let r = 0; r < rounds; r++) {
      const seed = await page.evaluate(n => window.CH9.genSeed(n), name);
      const it = await page.evaluate(([n, s]) => window.CH9.gen(n, s), [name, seed]);
      const k = `g.${name}.${seed}.0`;
      ok(!!(await page.$(`[data-part="${k}"]`)), `gen ${name}: part ${k} on page`);
      await solve(k, it.p, 'p');
      const right = await page.textContent(`[data-gen="${name}"] .gmeta`);
      ok(right.includes(String(r + 1)), `gen ${name}: counter after ${r + 1} rounds reads ${right}`);
      await tap(`[data-act="gnew"][data-g="${name}"]`);
    }
  }
  for (const L of LOADED) {
    const n = D.LESSONS.indexOf(L);
    await go('lesson-' + n);
    ok((await page.textContent('#main h1')).length > 0, `lesson ${n} renders`);
    ok((await page.$$(`[data-steps="${n}"] > .st`)).length === 1, `lesson ${n} starts with one step`);
    for (let si = 0; si < L.steps.length; si++) {
      if (si) {
        await tap('[data-act="more"]');
        ok((await page.$$(`[data-steps="${n}"] > .st`)).length === si + 1, `lesson ${n}: «كمّل» shows step ${si + 1}`);
        ok(await page.evaluate(i => document.activeElement && document.activeElement.dataset.step === String(i), si), `lesson ${n}: focus moves to step ${si + 1}`);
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
        ok(await page.$eval(`[data-ex="${uid}"]`, el => el.classList.contains('done')), `${uid} marked done`);
      }
      if (stp.k === 'gen') await solveGen(stp.g, 3);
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
    ok(!(await page.$('[data-act="more"]')), `lesson ${n}: no «كمّل» after the last step`);
    ok(!!(await page.$('.fin')), `lesson ${n}: finish card`);
    const pct = await page.$eval('[data-prog] [data-pct]', el => el.dataset.pct);
    ok(pct === '100', `lesson ${n} progress ${pct}%`);
    const meta = await page.textContent('[data-prog] .pmeta');
    const tot = L.steps.flatMap(s => (s.k === 'check' ? [s] : LISTK.has(s.k) ? s.items : [])).length;
    ok((meta.match(/\d+/g) || []).length >= 4, `lesson ${n} progress text: ${meta}`);
    await revealAll();
    await scan(`lesson ${n}`);
    await overflow(`lesson ${n}`);
    if (SHOTS) await page.screenshot({ path: path.join(SHOTS, `lesson${n}-390.png`), fullPage: true });
  }

  /* persistence and plan after the lessons */
  await page.reload();
  await page.waitForSelector('#main h1');
  await go('plan');
  ok((await page.$$('.tli.done')).length === LOADED.length, 'plan marks finished lessons');
  await go('lesson-' + D.LESSONS.indexOf(LOADED[0]));
  ok((await page.$eval('[data-prog] [data-pct]', el => el.dataset.pct)) === '100', 'progress kept after reload');
  ok((await page.$$('.st')).length === LOADED[0].steps.length, 'revealed steps kept after reload');
  const missing = D.META.find(M => !D.LESSONS[M.n]);
  if (missing) { await go('lesson-' + missing.n); ok((await page.textContent('#main')).includes('قيد التجهيز'), 'missing lesson shows coming soon'); await scan('coming soon'); }

  /* mock test */
  await go('test');
  await tap('[data-act="sub"]');
  ok((await page.textContent('.score')).replace(/\s+/g, ' ').trim().startsWith('0 '), 'empty test scores 0');
  await tap('[data-act="retest"]');
  for (const x of D.TEST) for (let i = 0; i < x.parts.length; i++) if (x.parts[i].w !== 'self') await solve(x.id + '.' + i, x.parts[i], 'x');
  ok((await page.$$('.fb.ok, .fb.no')).length === 0, 'no feedback before submitting');
  await tap('[data-act="sub"]');
  for (const x of D.TEST) for (let i = 0; i < x.parts.length; i++) if (x.parts[i].w === 'self') await solve(x.id + '.' + i, x.parts[i], 'x');
  const score = (await page.textContent('.score')).replace(/\s+/g, ' ').trim();
  ok(score.startsWith('16 '), 'full test scores 16, got ' + score);
  ok((await page.$$('[data-res] a')).length === 0, 'no review links when everything is right');
  ok(await page.$eval('[data-part="t3.0"] [data-act="opt"]', b => b.disabled), 'answers locked after submitting');
  await revealAll();
  await scan('test');
  await overflow('test');
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, 'test-390.png'), fullPage: false });

  /* sheet */
  await go('sheet');
  await scan('sheet');
  await overflow('sheet');

  /* top bar fits and marks the current page */
  for (const w of [360, 1280]) {
    await page.setViewportSize({ width: w, height: 900 });
    for (const v of ['plan', 'test', 'sheet']) {
      await go(v);
      const r = await page.$eval('.top', el => ({ over: el.scrollWidth - el.clientWidth, h: el.getBoundingClientRect().height }));
      ok(r.over <= 1 && r.h <= 60, `top bar at ${w}px on ${v}: overflow ${r.over}, height ${r.h}`);
      ok((await page.$eval('.tabs [aria-current="page"]', a => a.getAttribute('href'))) === '#' + v, `current tab on ${v}`);
    }
  }
  await page.setViewportSize({ width: 390, height: 844 });

  /* desktop and dark screenshots */
  if (SHOTS) {
    await page.setViewportSize({ width: 1280, height: 900 });
    await go('plan');
    await page.screenshot({ path: path.join(SHOTS, 'plan-1280.png'), fullPage: false });
    await go('lesson-1');
    await page.screenshot({ path: path.join(SHOTS, 'lesson1-1280.png'), fullPage: false });
    await page.emulateMedia({ colorScheme: 'dark' });
    await go('plan');
    await page.screenshot({ path: path.join(SHOTS, 'plan-dark-1280.png'), fullPage: false });
    await go('lesson-0');
    await page.screenshot({ path: path.join(SHOTS, 'lesson0-dark-1280.png'), fullPage: false });
  }

  ok(errors.length === 0, 'console errors:\n  ' + errors.join('\n  '));
  if (forced) warns.push(`${forced} clicks needed a DOM click fallback`);
  await browser.close();
  server.close();
  console.log(`\n${passes} checks passed, ${fails.length} failed.`);
  if (warns.length) console.log('warnings:\n  ' + warns.join('\n  '));
  process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
