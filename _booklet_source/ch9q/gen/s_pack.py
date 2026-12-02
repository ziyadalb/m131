# Flow the lesson blocks into pages by measured height. An example may continue on the next page at a row boundary.
#   python3 s_pack.py measure  -> c_lessons.html with one tall page (all blocks) and one empty page
#   python3 s_pack.py pack     -> reads ../lesson_measure.json and writes the packed c_lessons.html
import sys, os, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from h5 import hdr, save, D

GAP = 1.2          # mm, flex gap between blocks on a page (must match the page style below)
SAFE = 1.0         # mm kept free at the bottom of every page
STYLE = 'gap:%smm' % GAP
TPL, TPL_END = '  <div class="tpl">\n', '  </div>\n'
ITEMS = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'items.json'), encoding='utf-8'))
import glob, re
from h5 import tag
ANS = []
for f in sorted(glob.glob(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'ans', '*.json'))):
    ANS += json.load(open(f, encoding='utf-8'))
ITEMS.append({'k': 'anstitle', 'lesson': 0, 'sec': '', 'exam': False,
              'html': '  <h2 class="t" id="p-answers">الحلول' + tag('sol', 'شيّك') + '</h2>\n'})
for b in ANS:
    inner = b[len('<div class="ansb">'):-len('</div>')]
    i = inner.index('  <div class="tpl">\n')
    ITEMS.append({'k': 'ans', 'lesson': 0, 'sec': '', 'exam': False, 'head': inner[:i], 'tpl': inner[i:],
                  'st': inner[i:].startswith('  <div class="tpl">\n    <div class="r st"'),
                  'label': re.search(r'<span>(.*?)</span>', inner[:i]).group(1)})

def split_rows(tpl):
    assert tpl.startswith(TPL) and tpl.endswith(TPL_END), tpl[:60]
    lines = [l + '\n' for l in tpl[len(TPL):-len(TPL_END)].split('\n') if l.strip()]
    assert all(l.startswith('    <div class="r') for l in lines)
    return lines

def cont_label(it):
    return '  <p class="cont">تكملة: ' + it['label'] + '</p>\n'

def block(it, rows=None, cont=False):
    if it['k'] == 'list':
        tws = it['tws'] if rows is None else rows
        lab = ('تكملة: ' if cont else '') + it['label']
        return ('<div class="it">\n' + ('' if cont else it['title']) + '  <div class="qbox ex"><div class="lab"><span>' + lab + '</span></div>\n' +
                ''.join(tws) + '  </div>\n</div>')
    if it['k'] not in ('ex', 'ans'):
        return '<div class="it">\n' + it['html'] + '</div>'
    lines = split_rows(it['tpl']) if rows is None else rows
    top = cont_label(it) if cont else it.get('head', '')
    cls = 'it ansb' if it['k'] == 'ans' else 'it'
    return '<div class="' + cls + '">\n' + top + TPL + ''.join(lines) + TPL_END + '</div>'

def section(pid, items_on_page, body, auto=False):
    secs = [it['sec'] for it in items_on_page if it['sec']]
    txt = secs[0] if secs else 'الحلول'
    st = STYLE + (';height:auto' if auto else '')
    return '<section class="page" id="' + pid + '" style="' + st + '">\n  ' + hdr(txt, '') + '\n' + body + '\n</section>\n'

mode = sys.argv[1] if len(sys.argv) > 1 else 'pack'
if mode == 'measure':
    tall = section('lm-all', ITEMS, '\n'.join(block(it) for it in ITEMS), auto=True)
    cap = section('lm-cap', ITEMS[:1], '<div class="it">\n' + cont_label({'label': 'مثال'}) + '</div>')
    save('c_lessons.html', [tall, cap])
    sys.exit(0)

m = json.load(open(os.path.join(D, 'lesson_measure.json')))
assert len(m['items']) == len(ITEMS), 'measure is stale: rerun measure'
avail, contH, gin = m['avail'] - SAFE, m['cont'], m['gin']
pages, cur, used = [], [], 0.0      # cur: list of (item, html)
def flush():
    global cur, used
    pages.append(cur); cur, used = [], 0.0

i = 0
while i < len(ITEMS):
    it, mi = ITEMS[i], m['items'][i]
    need = GAP + mi['h']
    if it['k'] not in ('ex', 'ans', 'list'):
        if used + need > avail and cur:
            flush(); continue
        cur.append((it, block(it))); used += need; i += 1
        continue
    lines = it['tws'] if it['k'] == 'list' else split_rows(it['tpl'])
    idx, first = 0, True
    while idx < len(lines):
        if it['k'] == 'list':
            top = ((mi['qh'] + gin) if (first and mi['qh']) else 0) + mi['over']
        else:
            top = ((mi['qh'] + gin) if it['k'] == 'ans' else 0) if first else (contH + gin)
            top += mi['over']
        space = avail - used - GAP
        k, s = 0, top
        while idx + k < len(lines) and s + mi['rows'][idx + k] <= space:
            s += mi['rows'][idx + k]; k += 1
        if k == len(lines) - idx:
            cur.append((it, block(it, lines[idx:], cont=not first))); used += GAP + s; idx = len(lines)
        elif k >= (2 if (first and (it['k'] == 'ex' or it.get('st'))) else 1):   # never leave a statement alone at the bottom
            cur.append((it, block(it, lines[idx:idx + k], cont=not first))); idx += k; first = False
            flush()
        elif cur:
            flush()
        else:
            cur.append((it, block(it, lines[idx:idx + 1], cont=not first))); idx += 1; first = False
            flush()
    i += 1
if cur:
    pages.append(cur)
P = [section('p-s%d' % (n + 1), [it for it, _ in pg], '\n'.join(h for _, h in pg)) for n, pg in enumerate(pages)]
save('c_lessons.html', P)
