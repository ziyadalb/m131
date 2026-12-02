// Measure every lesson block (mm), the parts of each example, and the space a lesson page offers, from out.html.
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
    const items = Array.from(document.querySelectorAll('#lm-all > .it')).map(e => {
      const h = e.getBoundingClientRect().height;
      const box = e.querySelector(':scope > .qbox.ex');
      if (box && !e.querySelector(':scope > .tpl')) {          // a list of questions: rows are the questions
        const tws = Array.from(box.querySelectorAll(':scope > .tw')).map(x => x.getBoundingClientRect().height);
        const t = e.querySelector(':scope > h2');
        return { h: h / mm, qh: t ? t.getBoundingClientRect().height / mm : 0, over: (box.getBoundingClientRect().height - tws.reduce((a, c) => a + c, 0)) / mm, rows: tws.map(x => x / mm) };
      }
      const q = e.querySelector(':scope > .qbox') || e.querySelector(':scope > h3.sh'), tpl = e.querySelector(':scope > .tpl');
      if (!tpl) return { h: h / mm, qh: 0, over: 0, rows: [] };
      const rows = Array.from(tpl.querySelectorAll(':scope > .r')).map(x => x.getBoundingClientRect().height);
      const sum = rows.reduce((a, c) => a + c, 0);
      return { h: h / mm, qh: q ? q.getBoundingClientRect().height / mm : 0, over: (tpl.getBoundingClientRect().height - sum) / mm, rows: rows.map(x => x / mm) };
    });
    const gin = parseFloat(getComputedStyle(document.querySelector('#lm-all > .it')).rowGap) / mm;
    const cap = document.getElementById('lm-cap');
    const pr = cap.getBoundingClientRect();
    const padB = parseFloat(getComputedStyle(cap).paddingBottom);
    const hd = cap.querySelector('.hdr').getBoundingClientRect();
    const cont = cap.querySelector('.cont').getBoundingClientRect().height / mm;
    return { items, gin, cont, avail: (pr.bottom - padB - hd.bottom) / mm };
  });
  fs.writeFileSync(path.join(dir, 'lesson_measure.json'), JSON.stringify(r));
  console.log('items', r.items.length, '| avail per page', r.avail.toFixed(1), 'mm | total', r.items.reduce((a, c) => a + c.h, 0).toFixed(0), 'mm | gap in', r.gin.toFixed(2));
  await b.close();
})();
