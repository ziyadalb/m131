# Helpers for the quick edition (on top of h5).
# Rule: no line mixes directions. English solution lines stand alone (read from the left);
# Arabic explanations are pure Arabic (read from the right); any formula an explanation needs
# sits in its own column on the left of that Arabic sentence.
import re
from h5 import go

AR_BAD = re.compile(r'\\\(|\\\[|[A-Za-z]|[=+×<>≤≥√∛]')

def ar_ok(t, where=''):
    """Arabic text must hold no formula, no Latin letter, no operator (digits alone are fine)."""
    plain = re.sub(r'<[^>]+>', '', t)
    m = AR_BAD.search(plain)
    assert not m, 'mixed text in Arabic (' + where + '): ...' + plain[max(0, m.start() - 25):m.start() + 25] + '...'
    return t

def twins(items, lab):
    out = '  <div class="qbox ex"><div class="lab"><span>' + ar_ok(lab, 'twins label') + '</span></div>\n'
    for qid, num, en, sol in items:
        out += ('    <div class="tw" id="' + qid + '"><span class="qt">' + en + '</span>'
                '<span class="side"><span class="tl">' + ar_ok(num, 'twin tag') + '</span>' + go(sol) + '</span></div>\n')
    return out + '  </div>\n'

def k1(t):
    """the part to memorize (highlighted)"""
    return '<span class="k1">' + t + '</span>'

def rows(items, title=''):
    """items: (label, name, english line you write, [(arabic, formula or None), ...])"""
    out = ('  <h3>' + ar_ok(title, 'title') + '</h3>\n') if title else ''
    out += '  <div class="tpl">\n'
    for lab, name, en, ex in items:
        l = (('<b class="n">' + lab + '</b>') if lab.isdigit() else lab) + (('<i>' + name + '</i>') if name else '')
        exh = ''
        if ex:
            cells = ''
            for a, m in ex:
                ar_ok(a, en[:40])
                cells += ('<div class="a">' + a + '</div><div class="m">' + m + '</div>') if m else ('<div class="a full">' + a + '</div>')
            exh = '<div class="ex2">' + cells + '</div>'
        out += '    <div class="r"><div class="l">' + l + '</div><div class="v">' + en + exh + '</div></div>\n'
    return out + '  </div>\n'

def cells(ex, where=''):
    out = ''
    for a, m in ex:
        ar_ok(a, where)
        out += ('<div class="a">' + a + '</div><div class="m">' + m + '</div>') if m else ('<div class="a full">' + a + '</div>')
    return out

def faq(items, title='أسئلة تجيك وأنت تذاكر'):
    """items: (question, [(arabic, formula or None), ...])"""
    out = '  <div class="faq">\n    <p class="ft">' + ar_ok(title) + '</p>\n'
    for q, ex in items:
        out += '    <p class="fq">' + ar_ok(q, 'faq q') + '</p><div class="ex2">' + cells(ex, q) + '</div>\n'
    return out + '  </div>\n'

def tools(blocks):
    """blocks: (name, [(arabic, formula or None), ...])"""
    out = '  <div class="tools">\n'
    for name, ex in blocks:
        out += '    <div class="tool"><p class="tn">' + ar_ok(name, 'tool') + '</p><div class="ex2">' + cells(ex, name) + '</div></div>\n'
    return out + '  </div>\n'

# ---- answers: each answer is a block; all blocks are packed into pages at the back ----
import os, json
from h5 import sh
ANS_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'ans')

def ablock(title, sid, qid, body):
    return '<div class="ansb">' + sh(ar_ok(title, 'answer title'), sid, [(qid, 'السؤال')]) + body + '</div>'

def save_ans(name, blocks):
    os.makedirs(ANS_DIR, exist_ok=True)
    with open(os.path.join(ANS_DIR, name + '.json'), 'w', encoding='utf-8') as f:
        json.dump(blocks, f, ensure_ascii=False)
    print(name, 'answers:', len(blocks))
