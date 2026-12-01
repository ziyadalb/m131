// Measure every answer block (mm) and the space an answer page offers, from the built out.html.
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
(async () => {
  const dir = process.argv[2];
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.goto('file://' + path.join(dir, 'out.html'), { waitUntil: 'networkidle' });
  await p.emulateMedia({ media: 'print' });
  await p.evaluate(() => {             // same nowrap rule the build applies before printing
    document.querySelectorAll('.mx').forEach(el => {
      el.style.whiteSpace = 'nowrap';
      const w = el.getBoundingClientRect().width;
      const box = el.closest('p, li, td, th, .v, .qt, .idea, .note, .aa, .qq, .f, .stmt, .q, .tf, .cap, h2, h3, .err') || el.parentElement;
      if (w > 0.6 * box.clientWidth) el.style.whiteSpace = 'normal';
    });
  });
  const r = await p.evaluate(() => {
    const mm = 96 / 25.4;
    const blocks = Array.from(document.querySelectorAll('#am-all .ansb')).map(e => {
      const bh = e.getBoundingClientRect().height;
      const tpl = e.querySelector('.tpl');
      const th = tpl.getBoundingClientRect().height;
      const rows = Array.from(tpl.querySelectorAll(':scope > .r')).map(r => r.getBoundingClientRect().height);
      const sum = rows.reduce((a, c) => a + c, 0);
      return { h: bh / mm, head: (bh - th) / mm, over: (th - sum) / mm, rows: rows.map(x => x / mm) };
    });
    const h = blocks.map(b => b.h);
    const cap = document.getElementById('am-cap');
    const pr = cap.getBoundingClientRect();
    const padB = parseFloat(getComputedStyle(cap).paddingBottom);
    const t = cap.querySelector('h2.t').getBoundingClientRect();
    return { h, blocks, avail: (pr.bottom - padB - t.bottom) / mm };
  });
  fs.writeFileSync(path.join(dir, 'ans_measure.json'), JSON.stringify(r));
  console.log('blocks', r.h.length, '| avail per page', r.avail.toFixed(1), 'mm | total', r.h.reduce((a, c) => a + c, 0).toFixed(0), 'mm');
  await b.close();
})();
