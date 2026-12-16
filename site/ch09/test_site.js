// End-to-end check of the chapter 9 site in Chromium (Playwright).
// Run from anywhere: node site/ch09/test_site.js [screenshot-dir]
// Checks: content bidi rules (static), no console errors, every exercise solved right (ok) and wrong (not ok),
// every lesson reaches 100%, mock test scores 0 empty and 16 full, DOM bidi scan, no sideways scroll at 360/390 px.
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

/* ---------- static content check ---------- */
const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(ROOT, 'content.js'), 'utf8'), ctx);
const D = ctx.window.CH9;
const AR = /[؀-ۿ]/;
const FORBID = /[A-Za-z0-9=<>+−×÷≤≥≠≡∈∉⊆⊂⊇∩∪∅⟹⟸⟺→←↔∣∤ℤℕℝℚ⁻¹²³ⁿ₀-₉∀∃\[\]{}|\/\\^_%#~@$&*π√∞–-]/;
const ARKEYS = new Set(['a', 't', 'src', 'trap', 'extra', 'ask', 'cap', 'h', 'okWhy']);
const ARARR = new Set(['method', 'why', 'ul']);
const ENKEYS = new Set(['e', 'l', 'r']);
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
    if (v.length && v.every(x => typeof x === 'string')) {
      v.forEach((s, i) => { if (ARARR.has(key)) checkAr(s, `${where}[${i}]`); else if (ENARR.has(key)) checkEn(s, `${where}[${i}]`); });
    } else if (key === 'rows') v.forEach((r, i) => r.forEach(c => checkEn(String(c), `${where}[${i}]`)));
    else v.forEach((x, i) => walk(x, `${where}[${i}]`, key));
  } else if (v && typeof v === 'object') {
    for (const [k, x] of Object.entries(v)) walk(x, `${where}.${k}`, k);
  }
}
walk(D, 'CH9', '');
(function noDoubleOk(v, where) {
  if (Array.isArray(v)) v.forEach((x, i) => noDoubleOk(x, `${where}[${i}]`));
  else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) {
    if ((k === 'why' && Array.isArray(x)) || k === 'okWhy') [].concat(x).forEach((t, i) => ok(typeof t !== 'string' || !/^صح(\s|[:،.]|$)/.test(t), `feedback repeats «صح» at ${where}.${k}[${i}]`));
    else noDoubleOk(x, `${where}.${k}`);
  }
})(D, 'CH9');
ok(D.LESSONS.every(L => L.nav && L.nav.length <= 12), 'every lesson has a short nav title');
const engine = fs.readFileSync(path.join(ROOT, 'app.js'), 'utf8');
ok(!/[‎‏‪-‮⁦-⁩]/.test(engine + fs.readFileSync(path.join(ROOT, 'content.js'), 'utf8')), 'bidi control characters in source');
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

/* ---------- known answers for relation builders ---------- */
const SOL = {
  '101': [[1, 1], [2, 2], [3, 3], [4, 4], [1, 2]],
  '011': [[1, 1]],
  '100': [[1, 1], [2, 2], [3, 3], [4, 4], [1, 2], [2, 3]],
  '010': [[1, 2], [2, 1]],
  '001': [[1, 2]]
};
const solFor = (want, set) => SOL[want.join('')].filter(([a, b]) => set.includes(String(a)) && set.includes(String(b)));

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
        if (over > 0) document.querySelectorAll('main *').forEach(el => {
          const b = el.getBoundingClientRect();
          if ((b.right > window.innerWidth + 1 || b.left < -1) && !el.closest('.tw,.pills')) culprits.push(el.tagName + '.' + el.className);
        });
        return { over, culprits: culprits.slice(0, 5) };
      });
      ok(r.over <= 0, `${label}: sideways scroll ${r.over}px at ${w}px ${r.culprits.join(' | ')}`);
    }
    await page.setViewportSize({ width: 390, height: 844 });
  }
  async function revealAll() {
    for (let i = 0; i < 40; i++) {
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
        if (mode === 'p') { for (let i = 0; i < 3; i++) await tap(`${P} [data-act="pv"][data-i="${i}"][data-v="1"]`); await chk(); await expect('no', 'wrong'); }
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
            if (mode === 'p' && ti === 0) { await chk(); await expect('no', 'empty relation'); }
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
          if (k === 'l6x1.0' && i === 0) v = '٢';
          await page.fill(`${P} input[data-i="${i}"]`, v);
        }
        if (k === 'l3x4.1') { await page.press(`${P} input[data-i="0"]`, 'Enter'); await expect('ok', 'Enter key'); }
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
          for (let i = 0; i < p.b.length; i++) await page.selectOption(`${P} select[data-i="${i}"]`, String(i === 0 ? (p.b[i].ok === 0 ? 1 : 0) : p.b[i].ok));
          await chk(); await expect('no', 'wrong');
        }
        for (let i = 0; i < p.b.length; i++) await page.selectOption(`${P} select[data-i="${i}"]`, String(p.b[i].ok));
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

  /* home */
  ok((await page.textContent('#main h1')).includes('علاقات التكافؤ'), 'home title');
  await tap('[data-act="hn"][data-v="5"]');
  ok((await page.$$('[data-hero] .room')).length === 5, 'hero: 5 rooms for n = 5');
  await tap('[data-act="hp"][data-v="7"]');
  ok((await page.textContent('[data-hero] .en')).includes('7 ≡ 2 (mod 5)'), 'hero readout for 7');
  await tap('[data-act="hp"][data-v="-3"]');
  ok((await page.textContent('[data-hero] .en')).includes('−3 ≡ 2 (mod 5)'), 'hero readout for −3');
  await scan('home');
  await overflow('home');
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, 'home-390.png'), fullPage: true });

  /* lessons */
  for (const L of D.LESSONS) {
    await go('lesson-' + L.n);
    ok((await page.textContent('#main h1')).length > 0, `lesson ${L.n} renders`);
    for (const x of L.practice) {
      for (let i = 0; i < x.parts.length; i++) await solve(x.id + '.' + i, x.parts[i], 'p');
      ok(await page.$eval(`[data-ex="${x.id}"]`, el => el.classList.contains('done')), `${x.id} card marked done`);
    }
    const pct = await page.$eval('[data-prog] [data-pct]', el => el.dataset.pct);
    ok(pct === '100', `lesson ${L.n} progress ${pct}%`);
    ok(!!(await page.$(`.pill[href="#lesson-${L.n}"] .dn`)), `lesson ${L.n} pill check mark`);
    if (L.n === 6) {
      await page.selectOption('[data-act="zn"]', '7');
      ok((await page.$$('[data-zn] tbody tr')).length === 7, 'Zn explorer rows for n = 7');
      await tap('[data-act="zop"][data-v="+"]');
      await tap('[data-act="zc"][data-a="3"][data-b="4"]');
      ok((await page.textContent('[data-zn] .en')).includes('[3] + [4] = [7] = [0]'), 'Zn readout 3 + 4 in Z7');
      await tap('[data-act="zop"][data-v="·"]');
      await page.selectOption('[data-act="zn"]', '6');
      await tap('[data-act="zc"][data-a="2"][data-b="3"]');
      ok((await page.textContent('[data-zn] .en')).includes('zero divisors'), 'Zn zero divisor readout');
    }
    await revealAll();
    await scan(`lesson ${L.n}`);
    await overflow(`lesson ${L.n}`);
    if (SHOTS && (L.n === 2 || L.n === 4)) await page.screenshot({ path: path.join(SHOTS, `lesson${L.n}-390.png`), fullPage: true });
  }

  /* fast track */
  await go('lesson-2');
  await tap('[data-act="fast"]');
  const nStar = D.LESSONS[1].practice.filter(x => x.star).length;
  ok((await page.$$('.card.ex')).length === nStar, 'fast track shows only starred exercises');
  await tap('[data-act="fast"]');
  ok((await page.$$('.card.ex')).length === D.LESSONS[1].practice.length, 'fast track off shows all');

  /* persistence */
  await page.reload();
  await page.waitForSelector('#main h1');
  ok((await page.$eval('[data-prog] [data-pct]', el => el.dataset.pct)) === '100', 'progress kept after reload');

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
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, 'test-390.png'), fullPage: true });

  /* sheet */
  await go('sheet');
  await scan('sheet');
  await overflow('sheet');

  /* top bar: fits on desktop, current pill in view on phones */
  for (const w of [1280, 920]) {
    await page.setViewportSize({ width: w, height: 900 });
    for (const v of ['start', 'lesson-6', 'sheet']) {
      await go(v);
      const over = await page.$eval('#pills', el => el.scrollWidth - el.clientWidth);
      ok(over <= 1, `top bar overflows by ${over}px at ${w}px on ${v}`);
    }
  }
  await page.setViewportSize({ width: 360, height: 800 });
  for (const v of ['lesson-1', 'lesson-6', 'test', 'sheet', 'lesson-2']) {
    await go(v);
    const seen = await page.$eval('#pills', el => { const a = el.querySelector('[aria-current="page"]').getBoundingClientRect(), b = el.getBoundingClientRect(); return a.left >= b.left - 1 && a.right <= b.right + 1; });
    ok(seen, `current pill out of view at 360px on ${v}`);
  }
  await page.setViewportSize({ width: 390, height: 844 });

  /* desktop and dark screenshots */
  if (SHOTS) {
    await page.setViewportSize({ width: 1280, height: 900 });
    await go('lesson-3');
    await page.screenshot({ path: path.join(SHOTS, 'lesson3-1280.png'), fullPage: false });
    await page.emulateMedia({ colorScheme: 'dark' });
    await go('start');
    await page.screenshot({ path: path.join(SHOTS, 'home-dark-1280.png'), fullPage: false });
    await go('lesson-6');
    await page.screenshot({ path: path.join(SHOTS, 'lesson6-dark-1280.png'), fullPage: true });
  }

  ok(errors.length === 0, 'console errors:\n  ' + errors.join('\n  '));
  if (forced) warns.push(`${forced} clicks needed a DOM click fallback`);
  await browser.close();
  server.close();
  console.log(`\n${passes} checks passed, ${fails.length} failed.`);
  if (warns.length) console.log('warnings:\n  ' + warns.join('\n  '));
  process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
