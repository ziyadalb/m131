# Quick edition: all answer blocks at the back, packed by measured height.
# A long answer may continue on the next page at a row boundary, under a "(تكملة)" heading.
#   python3 q_ans.py measure   -> writes g_ans.html for measuring (one tall page + one empty page)
#   python3 q_ans.py pack      -> reads ../ans_measure.json and writes the packed g_ans.html
import sys, os, re, json, glob
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from h5 import *
from qh import ANS_DIR

GAP = 1.8          # mm, flex gap on answer pages
SAFE = 2.0         # mm kept free at the bottom of every page
TITLE = 'الحلول' + tag('sol', 'شيّك')
OPEN, TPL, TPL_END = '<div class="ansb">', '  <div class="tpl">\n', '  </div>\n'

blocks = []
for f in sorted(glob.glob(os.path.join(ANS_DIR, '*.json'))):
    with open(f, encoding='utf-8') as fh:
        blocks += json.load(fh)

def parse(b):
    assert b.startswith(OPEN) and b.endswith('</div>'), b[:60]
    inner = b[len(OPEN):-len('</div>')]
    i = inner.index(TPL)
    head, rest = inner[:i], inner[i + len(TPL):]
    assert rest.endswith(TPL_END), rest[-40:]
    lines = [l + '\n' for l in rest[:-len(TPL_END)].split('\n') if l.strip()]
    assert all(l.startswith('    <div class="r">') for l in lines), 'unexpected row markup'
    title = re.search(r'<span>(.*?)</span>', head).group(1)
    cont = '  <h3 class="sh"><span>' + title + ' (تكملة)</span></h3>\n'
    return head, cont, lines

def piece(heading, lines):
    return OPEN + heading + TPL + ''.join(lines) + TPL_END + '</div>'

mode = sys.argv[1] if len(sys.argv) > 1 else 'pack'
if mode == 'measure':
    tall = page('am-all', 'الحلول', '', TITLE, '\n'.join(blocks), sol=True, style='height:auto;gap:%smm' % GAP)
    cap = page('am-cap', 'الحلول', '', TITLE, '', sol=True, style='gap:%smm' % GAP)
    save('g_ans.html', [tall, cap])
    sys.exit(0)

with open(os.path.join(D, 'ans_measure.json')) as fh:
    m = json.load(fh)
assert len(m['blocks']) == len(blocks), 'measure is stale: rerun measure'
avail = m['avail'] - SAFE
pages, cur, used = [], [], 0.0
for b, mb in zip(blocks, m['blocks']):
    head, cont, lines = parse(b)
    assert len(lines) == len(mb['rows']), 'row count mismatch'
    idx, first = 0, True
    while idx < len(lines):
        base = mb['head'] + mb['over']
        space = avail - used - GAP
        k, s = 0, base
        while idx + k < len(lines) and s + mb['rows'][idx + k] <= space:
            s += mb['rows'][idx + k]; k += 1
        if k == len(lines) - idx:                     # the rest fits here
            cur.append(piece(head if first else cont, lines[idx:])); used += GAP + s; idx = len(lines)
        elif k >= 1:                                  # part fits: split at a row boundary
            cur.append(piece(head if first else cont, lines[idx:idx + k])); idx += k; first = False
            pages.append(cur); cur, used = [], 0.0
        elif cur:                                     # nothing fits: next page
            pages.append(cur); cur, used = [], 0.0
        else:                                         # a single row taller than a page (should not happen)
            cur.append(piece(head if first else cont, lines[idx:idx + 1])); idx += 1; first = False
            pages.append(cur); cur, used = [], 0.0
if cur:
    pages.append(cur)
P = [page('p-ans%d' % (i + 1), 'الحلول', '', TITLE, '\n'.join(pg), sol=True, style='gap:%smm' % GAP) for i, pg in enumerate(pages)]
save('g_ans.html', P)
