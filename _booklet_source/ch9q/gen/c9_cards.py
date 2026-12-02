# Chapter 9 quiz booklet: dictionary, eight method cards (one worked book exercise each, "your turn" lists,
# same-method lists), and an answer for every book exercise 9.1 to 9.43 that is not worked in a card.
import sys, os, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from h5 import *
from qh import twins, k1, rows, ar_ok, save_ans, brk, cells

class Seq(list):
    def __add__(self, other):
        return Seq(list(self) + list(other))

def nid(num): return '9%02d' % int(num.split('.')[1])
def sid(num): return 's-' + nid(num)
def qid(num): return 'q-' + nid(num)
def wid(num): return 'w-' + nid(num)

REG = {}                       # exercise -> (kind, link target): w worked in a card, q your turn, k read the short answer
def reg(num, kind, target):
    if num in REG and REG[num][0] in ('w', 'q') and kind == 'k':
        return
    REG[num] = (kind, target)

def setlist(head, items, per, tail=''):
    """\\(head\\{i1, ..., in\\}tail\\) cut into pieces of `per` items, so a long listing can wrap between pieces"""
    ch = [items[i:i + per] for i in range(0, len(items), per)]
    out = []
    for j, c in enumerate(ch):
        s = ', '.join(c)
        if j == 0: s = head + r'\{' + s
        s += ',' if j < len(ch) - 1 else r'\}' + tail
        out.append(r'\(' + s + r'\)')
    return ' '.join(out)

def card(cid, n, title, tags, groups):
    h = '  <h2 class="t" id="' + cid + '">' + str(n) + '. ' + title + tags + '</h2>\n'
    lines = []
    for g, ex in groups:
        for i, (a, m) in enumerate(ex):
            lines.append(((('<b>' + g + ':</b> ') if i == 0 else '') + a, m))
    box = '  <div class="method keys"><div class="ex2">' + cells(lines, title) + '</div></div>\n'
    return Seq([{'k': 'head', 'html': h + box}])

def exm(label, en, rr, note=None, wid=None):
    ida = (' id="' + wid + '"') if wid else ''
    st = ('    <div class="r st"' + ida + '><div class="l"><i>' + ar_ok(label, 'label') + '</i></div><div class="v">' + brk(en) +
          (('<div class="ex2">' + cells([(note, None)], label) + '</div>') if note else '') + '</div></div>\n')
    tpl = rows(rr)
    head = '  <div class="tpl">\n'
    return Seq([{'k': 'ex', 'label': label, 'tpl': head + st + tpl[len(head):]}])

def wex(num, en, rr, note=None):
    """a book exercise worked in full inside its card"""
    reg(num, 'w', wid(num))
    return exm(num, en, rr, note, wid(num))

def turn(items):
    """your turn: (number, english); the answers are at the back"""
    for num, _ in items:
        reg(num, 'q', sid(num))
    tw = twins([(qid(n), n, en, sid(n)) for n, en in items], 'دورك: حلها وشيّك')
    tws = [l + '\n' for l in tw.split('\n') if l.startswith('    <div class="tw"')]
    return Seq([{'k': 'list', 'title': '', 'label': 'دورك: حلها وشيّك', 'tws': tws}])

def same(nums):
    """same method as the card: not for practice, the short answer is at the back"""
    for n in nums:
        reg(n, 'k', sid(n))
    html = ('  <div class="same"><span class="st">' + ar_ok('نفس الطريقة، ما تحتاج تحلها. جوابها المختصر:') + '</span>' +
            ''.join(go(sid(n), n) for n in nums) + '</div>\n')
    return Seq([{'k': 'head', 'html': html}])

A = []
def ans_q(num, rr):
    A.append('<div class="ansb">' + sh(ar_ok(num + ' · دورك'), sid(num), [(qid(num), 'السؤال')]) + rows(rr) + '</div>')

def ans_k(num, model, card_id, st, rr):
    stl = '    <div class="r st"><div class="l"><i>السؤال</i></div><div class="v">' + brk(st) + '</div></div>\n'
    head = '  <div class="tpl">\n'
    tpl = rows(rr)
    A.append('<div class="ansb">' + sh(ar_ok(num + ' · ' + model), sid(num), [(card_id, 'البطاقة')]) + head + stl + tpl[len(head):] + '</div>')

STAR = lambda t: tag('past', t)
EASY = lambda t: tag('sol', t)

# ================================ dictionary and ready sentences ================================
DICT = Seq([{'k': 'head', 'html':
    '  <h2 class="t" id="p-dict">القاموس والجمل الجاهزة' + EASY('3 دقايق') + '</h2>\n'
    '  <div class="method keys"><div class="ex2">' + cells([
        ('<b>انعكاسية:</b> كل عنصر مرتبط بنفسه.', r'\(x \rel x\) for every \(x \in A\)'),
        ('<b>تماثلية:</b> لو الأول مرتبط بالثاني، فالثاني مرتبط بالأول.', r'\(x \rel y \Rightarrow y \rel x\)'),
        ('<b>متعدية:</b> لو الأول بالثاني، والثاني بالثالث، فالأول بالثالث.', r'\(x \rel y,\ y \rel z \Rightarrow x \rel z\)'),
        ('<b>علاقة تكافؤ:</b> الخصائص الثلاث مع بعض.', 'equivalence relation'),
        ('<b>فئة التكافؤ:</b> كل العناصر المرتبطة بالعنصر.', r'\([a] = \{x \in A : x \rel a\}\)'),
        ('<b>تجزئة:</b> مجموعات غير خالية، ما تتقاطع، وتغطي المجموعة كلها.', 'partition')], 'dict') + '</div></div>\n'}])

READY = Seq([{'k': 'head', 'html': '  <h3>الجمل الجاهزة: احفظها، وتنفعك في أي سؤال</h3>\n' + rows([
    ('', 'انعكاسية', k1(r'Let \(a \in A\).') + ' Then … ' + k1(r'Thus \(a \rel a\), and \(R\) is reflexive.'), []),
    ('', 'تماثلية', k1(r'Assume that \(a \rel b\).') + ' Then … ' + k1(r'Hence \(b \rel a\), and \(R\) is symmetric.'), []),
    ('', 'متعدية', k1(r'Assume that \(a \rel b\) and \(b \rel c\).') + ' Then … ' + k1(r'Hence \(a \rel c\), and \(R\) is transitive.'), []),
    ('', 'تنفي', k1(r'\(R\) is not symmetric since') + r' \((a, b) \in R\) but \((b, a) \notin R\). ' + k1(r'\(R\) is not transitive. For example,') + r' \(0 \rel 2\) and \(2 \rel 4\), but \(0 \nrel 4\).',
     [('لو الخاصية غلط، يكفي مثال واحد: زوج من الأزواج، أو أرقام في القاعدة.', None)]),
    ('', 'الختام', k1(r'Therefore, \(R\) is an equivalence relation.'), [])])}])

# ================================ card 1 · 9.1 ================================
C1 = (card('c1', 1, 'العلاقة والمعكوس', EASY('سهل وسريع'), [
        ('الطريقة', [('المجال الأوائل في الأزواج، والمدى الثواني، والمعكوس نقلب كل زوج.', r'\((a, s) \to (s, a)\)')]),
        ('بالقاعدة', [('المعكوس نفس القاعدة، بس نبدّل مكان الحرفين.', r'\(x + 4y \to y + 4x\)')]),
        ('انتبه', [('المجال والمدى مجموعات، فالعنصر المكرر نكتبه مرة وحدة.', None)])]) +
      wex('9.1', r'For the sets \(A = \{a, b, c\}\) and \(B = \{r, s, t, u\}\), let \(R = \{(a, s), (a, t), (b, t)\}\) be a relation from \(A\) to \(B\). Determine \(\text{dom}(R)\) and \(\text{range}(R)\).', [
        ('1', 'المجال', k1(r'\(\text{dom}(R) = \{a, b\}\).'), [('الأوائل في الأزواج، والمكرر مرة. وما فيه زوج يبدأ بهذا:', r'\(c \notin \text{dom}(R)\)')]),
        ('2', 'المدى', k1(r'\(\text{range}(R) = \{s, t\}\).'), [('الثواني في الأزواج. وهذولي ما جوا ثواني:', r'\(r, u \notin \text{range}(R)\)')])]) +
      wex('9.7', r'Determine the inverse relation \(R^{-1}\) for the relation \(R = \{(x, y) : x + 4y \text{ is odd}\}\) defined on \(\mathbb{N}\).', [
        ('1', 'نبدّل', r'\(R^{-1} = \{(x, y) : (y, x) \in R\} = \{(x, y) : y + 4x \text{ is odd}\}\).', [('نحط الثاني مكان الأول في القاعدة، والأول مكان الثاني.', r'\(x + 4y \to y + 4x\)')]),
        ('2', 'نبسّط', r'Since \(4x\) is even, \(y + 4x\) is odd if and only if \(y\) is odd. So \(R^{-1} = \{(x, y) : y \text{ is odd}\}\).', [('أربعة في أي عدد يطلع زوجي، والزوجي ما يغيّر الفردي.', None)])]) +
      turn([('9.4', r'Let \(A = \{a, b, c\}\) and \(B = \{1, 2, 3, 4\}\). Then \(R_1 = \{(a, 2), (a, 3), (b, 1), (b, 3), (c, 4)\}\) is a relation from \(A\) to \(B\), while ' +
                    setlist(r'R_2 = ', ['(1, b)', '(1, c)', '(2, a)', '(2, b)', '(3, c)', '(4, a)', '(4, c)'], 4) +
                    r' is a relation from \(B\) to \(A\). A relation \(R\) is defined on \(A\) by \(x \rel y\) if there exists \(z \in B\) such that \(x \mathrel{R_1} z\) and \(z \mathrel{R_2} y\). Express \(R\) by listing its elements.'),
            ('9.10', r'Let \(A\) be a set with \(|A| = 4\). What is the maximum number of elements that a relation \(R\) on \(A\) can contain so that \(R \cap R^{-1} = \emptyset\)?')]) +
      same(['9.5', '9.6', '9.8', '9.2', '9.3', '9.9']))

ans_q('9.4', [
    ('1', 'الطريقة', r'\(x \rel y\) if \(x \mathrel{R_1} z\) and \(z \mathrel{R_2} y\) for some \(z \in B\).', [('من كل حرف نمشي سهمين: سهم في الأولى لعدد، ومن العدد سهم في الثانية لحرف.', None)]),
    ('2', 'نمشي', r'\(a \to 2 \to a, b\);  \(a \to 3 \to c\);  \(b \to 1 \to b, c\);  \(b \to 3 \to c\);  \(c \to 4 \to a, c\).', []),
    ('3', 'الجواب', r'\(R = \{(a, a), (a, b), (a, c), (b, b), (b, c), (c, a), (c, c)\}\).', [])])
ans_q('9.10', [
    ('1', 'الفكرة', r'If \((x, y) \in R\), then \((y, x) \in R^{-1}\), so \((y, x) \notin R\). In particular, \((x, x) \notin R\).',
     [('من كل زوج ومقلوبه ناخذ واحد بس، والزوج من العنصر لنفسه ممنوع.', None)]),
    ('2', 'العدد', r'The 12 pairs \((x, y)\) with \(x \ne y\) form 6 sets \(\{(x, y), (y, x)\}\), and \(R\) contains at most one pair from each. So \(|R| \le 6\).', [('نشيل الأزواج من العنصر لنفسه، والباقي نصه.', r'\(16 - 4 = 12,\ \ 12 \div 2 = 6\)')]),
    ('3', 'مثال', r'For \(A = \{1, 2, 3, 4\}\), \(R = \{(1, 2), (1, 3), (1, 4), (2, 3), (2, 4), (3, 4)\}\) satisfies \(R \cap R^{-1} = \emptyset\). So the maximum is 6.', [])])
ans_k('9.5', 'مثل 9.1', 'c1', r'\(R = \{(1, 1), (1, 2), (1, 3), (2, 2), (2, 3), (3, 3)\}\) on \(\{1, 2, 3\}\). What is \(R^{-1}\)?', [
    ('1', 'نقلب', r'\(R^{-1} = \{(1, 1), (2, 1), (3, 1), (2, 2), (3, 2), (3, 3)\}\).', [])])
ans_k('9.6', 'مثل 9.7', 'c1', r'On \(\mathbb{N}\), \(a \rel b\) if \(a/b \in \mathbb{N}\). For \(c, d \in \mathbb{N}\), when is \(c \mathrel{R^{-1}} d\)?', [
    ('1', 'الجواب', r'\(c \mathrel{R^{-1}} d\) if and only if \(d \rel c\), that is, \(d/c \in \mathbb{N}\) (\(c\) divides \(d\)).', [])])
ans_k('9.8', 'مثل 9.7', 'c1', r'\(R = \{(x, y) : x \le y\}\) on \(\mathbb{N}\). What is \(R^{-1}\)?', [
    ('1', 'الجواب', r'\(R^{-1} = \{(x, y) : y \le x\} = \{(x, y) : x \ge y\}\).', [])])
ans_k('9.2', 'بطاقة 1', 'c1', r'\(B \subseteq \mathcal{P}(A)\) and \(x \rel Y\) if \(x \in Y\). Give an example of \(A\) and \(B\), and find \(R\).', [
    ('1', 'مثال', r'Let \(A = \{1, 2\}\) and \(B = \{\{1\}, \{1, 2\}\}\). Then \(R = \{(1, \{1\}), (1, \{1, 2\}), (2, \{1, 2\})\}\).', [('العنصر يرتبط بكل مجموعة هو داخلها.', None)])])
ans_k('9.3', 'بطاقة 1', 'c1', r'Determine all the relations on \(A = \{0, 1\}\).', [
    ('1', 'الكل', r'Since \(|A \times A| = 4\), there are \(2^4 = 16\) relations, the subsets of \(A \times A\): \(\emptyset\), \(\{(0, 0)\}\), \(\{(0, 1)\}\), \(\{(1, 0)\}\), \(\{(1, 1)\}\), \(\{(0, 0), (0, 1)\}\), \(\{(0, 0), (1, 0)\}\), \(\{(0, 0), (1, 1)\}\), \(\{(0, 1), (1, 0)\}\), \(\{(0, 1), (1, 1)\}\), \(\{(1, 0), (1, 1)\}\), \(\{(0, 0), (0, 1), (1, 0)\}\), \(\{(0, 0), (0, 1), (1, 1)\}\), \(\{(0, 0), (1, 0), (1, 1)\}\), \(\{(0, 1), (1, 0), (1, 1)\}\), \(A \times A\).',
     [('نكتبها مرتبة حسب عدد الأزواج، والسلايدات سوّت نفسها بالواحد والاثنين.', r'\(1 + 4 + 6 + 4 + 1 = 16\)')])])
ans_k('9.9', 'بطاقة 1', 'c1', r'\(|A| = |B| = 4\). (a) Prove or disprove: if \(R\) is a relation from \(A\) to \(B\) with \(|R| = 9\) and \(R = R^{-1}\), then \(A = B\). (b) Change (a) slightly to get a different answer.', [
    ('(a)', 'غلط', r'False: let \(A = \{1, 2, 3, 4\}\), \(B = \{1, 2, 3, 5\}\), \(R = \{1, 2, 3\} \times \{1, 2, 3\}\). Then \(|R| = 9\) and \(R = R^{-1}\), but \(A \ne B\).', []),
    ('(b)', 'صح', r'With \(|R| = 10\) it is true: \(R = R^{-1}\) gives \(R \subseteq (A \cap B) \times (A \cap B)\), so \(|A \cap B|^2 \ge 10\). Then \(|A \cap B| = 4\), and \(A = B\).',
     [('لو الزوج فيها فمقلوبه فيها، فكل عنصر في الأزواج موجود في المجموعتين.', r'\(3^2 = 9 \lt 10\)')])])

# ================================ card 2 · properties of a listed relation ================================
R11 = ['(a, a)', '(a, b)', '(a, c)', '(a, d)', '(b, b)', '(b, c)', '(b, d)', '(c, c)', '(c, d)', '(d, d)']
C2 = (card('c2', 2, 'الخصائص لعلاقة مكتوبة بالأزواج', STAR('★ متوقع'), [
        ('انعكاسية', [('كل عنصر في المجموعة لازم زوجه مع نفسه. واحد ناقص يكفي، واكتبه.', r'\((b, b) \notin R\)')]),
        ('تماثلية', [('لكل زوج: مقلوبه موجود؟ واحد ناقص يكفي.', r'\((a, b) \in R,\ (b, a) \notin R\)')]),
        ('متعدية', [('لكل زوجين يتسلسلون، يعني الثاني يبدأ بآخر الأول: الزوج من البداية للنهاية موجود؟', r'\((x, y), (y, z) \Rightarrow (x, z)\)')]),
        ('التريك', [('في المتعدية، الأزواج اللي من العنصر لنفسه ما تحتاج تشييك. بس انتبه: الزوج ومقلوبه يبون العنصر مع نفسه.', r'\((a, b), (b, a) \Rightarrow (a, a)\)')]),
        ('انتبه', [('لو ما فيه ولا تسلسل، فهي متعدية. وهذي تجي كثير.', r'\(\{(a, b)\}\) is transitive')])]) +
      wex('9.11', r'Let \(A = \{a, b, c, d\}\) and let ' + setlist('R = ', R11, 5) + r' be a relation on \(A\). Which of the properties reflexive, symmetric and transitive does the relation \(R\) possess? If \(R\) does not possess one of these properties, explain why.', [
        ('1', 'انعكاسية', k1(r'\(R\) is reflexive since') + r' \((a, a), (b, b), (c, c), (d, d) \in R\).', [('الحروف الأربعة كلها مرتبطة بنفسها.', None)]),
        ('2', 'تماثلية', k1(r'\(R\) is not symmetric since') + r' \((a, b) \in R\) but \((b, a) \notin R\).', [('زوج واحد مقلوبه ناقص يكفي، واكتبه بالاسم.', None)]),
        ('3', 'متعدية', r'The pairs \((x, y), (y, z) \in R\) with \(x \ne y\) and \(y \ne z\) are \((a, b), (b, c)\); \((a, b), (b, d)\); \((a, c), (c, d)\); \((b, c), (c, d)\). Since \((a, c), (a, d), (b, d) \in R\), ' + k1(r'\(R\) is transitive.') + r' (Pairs with \(x = y\) or \(y = z\) need no check.)',
         [('نكتب كل تسلسل بين حروف مختلفة، ونتأكد إن زوجه موجود: أربع تسلسلات، وكلها زوجها موجود.', None),
          ('وبطريقة أسرع: العلاقة هي «قبل أو يساوي» في ترتيب الحروف.', r'\(a, b, c, d\)')])]) +
      turn([('9.12', r'Let \(S = \{a, b, c\}\). Then \(R = \{(a, a), (a, b), (a, c)\}\) is a relation on \(S\). Which of the properties reflexive, symmetric and transitive does the relation \(R\) possess? Justify your answers.'),
            ('9.13', r'Let \(S = \{a, b, c\}\). Then \(R = \{(a, b)\}\) is a relation on \(S\). Which of the properties reflexive, symmetric and transitive does the relation \(R\) possess?'),
            ('9.17', r'Let \(R = \emptyset\) be the empty relation on a nonempty set \(A\). Which of the properties reflexive, symmetric and transitive does \(R\) possess?')]))

ans_q('9.12', [
    ('1', 'انعكاسية', r'\(R\) is not reflexive since \((b, b) \notin R\).', []),
    ('2', 'تماثلية', r'\(R\) is not symmetric since \((a, b) \in R\) but \((b, a) \notin R\).', []),
    ('3', 'متعدية', r'\(R\) is transitive. If \((x, y), (y, z) \in R\), then \(y = a\) (every pair in \(R\) begins with \(a\)), and \((x, a) \in R\) gives \(x = a\). So \((x, z) = (a, z) = (y, z) \in R\).',
     [('كل الأزواج تبدأ بنفس الحرف، فأي تسلسل يمر بالزوج اللي من الحرف لنفسه، وهذا ما يخرب شي.', None)])])
ans_q('9.13', [
    ('1', 'انعكاسية', r'\(R\) is not reflexive since \((a, a) \notin R\).', []),
    ('2', 'تماثلية', r'\(R\) is not symmetric since \((a, b) \in R\) but \((b, a) \notin R\).', []),
    ('3', 'متعدية', r'\(R\) is transitive, since there are no pairs \((x, y), (y, z) \in R\) (no pair begins with \(b\)). So the condition is never violated.', [('ما فيه زوجين يتسلسلون، فالشرط ما ينكسر أبد.', None)])])
ans_q('9.17', [
    ('1', 'انعكاسية', r'\(R\) is not reflexive: since \(A \ne \emptyset\), there is \(x \in A\), and \((x, x) \notin R\).', []),
    ('2', 'الباقي', r'\(R\) is symmetric and transitive, since \(R\) has no ordered pairs; so no pair can violate these conditions.', [])])

# ================================ card 3 · properties of a relation given by a rule ================================
C3 = (card('c3', 3, 'الخصائص لعلاقة بقاعدة', STAR('★ متوقع'), [
        ('انعكاسية', [('عوّض نفس العدد مكان الاثنين.', r'\(|a - a| = 0 \le 2\)')]),
        ('تماثلية', [('افرض إنها تمشي من الأول للثاني، وبيّن إنها تمشي بالعكس.', r'\(|b - a| = |a - b|\)')]),
        ('متعدية', [('لو تحس إنها غلط: ثلاث أعداد صغيرة، الوسط قريب من الاثنين، والطرفين بعيدين عن بعض.', r'\(0 \rel 2,\ 2 \rel 4,\ 0 \nrel 4\)')]),
        ('انتبه', [('الصح يبي برهان بالحروف، والغلط يكفيه مثال واحد بأرقام.', None)])]) +
      wex('9.15', r'A relation \(R\) is defined on \(\mathbb{Z}\) by \(a \rel b\) if \(|a - b| \le 2\). Which of the properties reflexive, symmetric and transitive does the relation \(R\) possess? If \(R\) does not possess one of these properties, explain why.', [
        ('1', 'انعكاسية', k1(r'Let \(a \in \mathbb{Z}\).') + r' Since \(|a - a| = 0 \le 2\), \(a \rel a\). ' + k1(r'So \(R\) is reflexive.'), [('نعوّض نفس العدد مكان الاثنين: الفرق صفر.', None)]),
        ('2', 'تماثلية', k1(r'Assume that \(a \rel b\).') + r' Then \(|a - b| \le 2\). Since \(|b - a| = |a - b| \le 2\), \(b \rel a\). ' + k1(r'So \(R\) is symmetric.'),
         [('المسافة من الأول للثاني نفس المسافة من الثاني للأول.', r'\(|3 - 1| = |1 - 3| = 2\)')]),
        ('3', 'متعدية', k1(r'\(R\) is not transitive. For example,') + r' \(0 \rel 2\) and \(2 \rel 4\) since \(|0 - 2| = 2 \le 2\) and \(|2 - 4| = 2 \le 2\). However, \(|0 - 4| = 4 \gt 2\). So \(0 \nrel 4\).',
         [('نختار وسط يبعد اثنين عن كل طرف، فالطرفين يبعدون أربعة.', None)])],
        note='نفس مثال السلايدات، بس فيه المسافة واحد بدل اثنين.') +
      turn([('9.19', r'A relation \(R\) is defined on \(\mathbb{Z}\) by \(x \rel y\) if \(x \cdot y \ge 0\). Prove or disprove the following: (a) \(R\) is reflexive, (b) \(R\) is symmetric, (c) \(R\) is transitive.'),
            ('9.23', r'A relation \(R\) is defined on \(\mathbb{N}\) by \(a \rel b\) if either \(a \mid b\) or \(b \mid a\). Determine which of the properties reflexive, symmetric and transitive are possessed by \(R\).')]) +
      same(['9.22', '9.28', '9.38']))

ans_q('9.19', [
    ('(a)', 'صح', r'Let \(x \in \mathbb{Z}\). Since \(x \cdot x = x^2 \ge 0\), \(x \rel x\). So \(R\) is reflexive.', []),
    ('(b)', 'صح', r'Assume that \(x \rel y\). Then \(xy \ge 0\). Since \(yx = xy \ge 0\), \(y \rel x\). So \(R\) is symmetric.', []),
    ('(c)', 'غلط', r'\(R\) is not transitive. For example, \(1 \rel 0\) and \(0 \rel (-1)\) since \(1 \cdot 0 = 0 \ge 0\) and \(0 \cdot (-1) = 0 \ge 0\). However, \(1 \cdot (-1) = -1 \lt 0\). So \(1 \nrel (-1)\).',
     [('الصفر مرتبط بكل عدد، فنحطه في الوسط بين موجب وسالب.', None)])])
ans_q('9.23', [
    ('1', 'انعكاسية', r'Let \(a \in \mathbb{N}\). Since \(a \mid a\), \(a \rel a\). So \(R\) is reflexive.', []),
    ('2', 'تماثلية', r'Assume that \(a \rel b\). Then \(a \mid b\) or \(b \mid a\); that is, \(b \mid a\) or \(a \mid b\). So \(b \rel a\), and \(R\) is symmetric.', []),
    ('3', 'متعدية', r'\(R\) is not transitive. For example, \(2 \rel 1\) and \(1 \rel 3\) since \(1 \mid 2\) and \(1 \mid 3\). However, \(2 \nmid 3\) and \(3 \nmid 2\). So \(2 \nrel 3\).',
     [('الواحد يقسم كل عدد، فنحطه في الوسط بين عددين ما يقسمون بعض.', None)])])
ans_k('9.22', 'مثل 9.15', 'c3', r'Polynomials of degree at most 3; \(p \rel q\) if \(p\) and \(q\) have a root in common. Which of the three properties does \(R\) have?', [
    ('1', 'الجواب', r'Not reflexive: \(p = x^2 + 1\) has no real root, so \(p \nrel p\). Symmetric: a common root of \(p\) and \(q\) is a common root of \(q\) and \(p\). Not transitive: \(x - 1 \rel (x - 1)(x - 2)\) and \((x - 1)(x - 2) \rel x - 2\), but \(x - 1\) and \(x - 2\) have no common root.',
     [('الوسط يشترك مع الأول بجذر، ومع الثالث بجذر ثاني.', None)])])
ans_k('9.38', 'مثل 9.23', 'c3', r'On \(\mathbb{N}\), \(a \rel b\) if \(a \mid 2b\) or \(b \mid 2a\). Prove or disprove: \(R\) is an equivalence relation.', [
    ('1', 'غلط', r'False: \(R\) is not transitive. \(3 \rel 1\) since \(1 \mid 6\), and \(1 \rel 5\) since \(1 \mid 10\). However, \(3 \nmid 10\) and \(5 \nmid 6\). So \(3 \nrel 5\).',
     [('الواحد في الوسط زي 9.23. وتجنّب الاثنين، لأنه يقسم ضعف أي عدد.', None)])])

# ================================ card 4 · build an example ================================
C4 = (card('c4', 4, 'كوّن مثال', EASY('مهم'), [
        ('القطع', [('الأزواج من العنصر لنفسه تعطي انعكاسية. والزوج مع مقلوبه يحافظ على التماثل.', r'\(D = \{(1, 1), (2, 2), (3, 3), (4, 4)\}\)')]),
        ('تخرّب', [('زوج بدون مقلوبه يخرب التماثل. وزوجين يتسلسلون بدون زوجهم يخربون التعدي.', r'\((1, 2), (2, 3)\) but not \((1, 3)\)')]),
        ('انتبه', [('بعد ما تكتب المثال، اكتب سبب كل خاصية: موجودة أو لا.', None)])]) +
      wex('9.18', r'Let \(A = \{1, 2, 3, 4\}\). Give an example of a relation on \(A\) that is: (a) reflexive and symmetric but not transitive. (b) reflexive and transitive but not symmetric. (c) symmetric and transitive but not reflexive. (d) reflexive but neither symmetric nor transitive. (e) symmetric but neither reflexive nor transitive. (f) transitive but neither reflexive nor symmetric.', [
        ('', 'البداية', k1(r'Let \(D = \{(1, 1), (2, 2), (3, 3), (4, 4)\}\).') + r' Any relation on \(A\) containing \(D\) is reflexive.', []),
        ('(a)', '', r'\(R = D \cup \{(1, 2), (2, 1), (2, 3), (3, 2)\}\) is reflexive and symmetric, but not transitive since \((1, 2), (2, 3) \in R\) and \((1, 3) \notin R\).', [('زوجين مع مقلوبهم، والتسلسل اللي بينهم ناقص زوجه.', None)]),
        ('(b)', '', r'\(R = D \cup \{(1, 2)\}\) is reflexive and transitive, but not symmetric since \((1, 2) \in R\) and \((2, 1) \notin R\).', [('زوج واحد بدون مقلوبه. والتعدي سليم، لأن أي تسلسل فيه زوج من عنصر لنفسه.', None)]),
        ('(c)', '', r'\(R = \{(1, 1), (1, 2), (2, 1), (2, 2)\}\) is symmetric and transitive, but not reflexive since \((3, 3) \notin R\).', []),
        ('(d)', '', r'\(R = D \cup \{(1, 2), (2, 3)\}\) is reflexive, not symmetric since \((2, 1) \notin R\), and not transitive since \((1, 2), (2, 3) \in R\) and \((1, 3) \notin R\).', []),
        ('(e)', '', r'\(R = \{(1, 2), (2, 1)\}\) is symmetric, not reflexive since \((1, 1) \notin R\), and not transitive since \((1, 2), (2, 1) \in R\) but \((1, 1) \notin R\).', [('الزوج ومقلوبه يبون العنصر مع نفسه، وهو ناقص.', None)]),
        ('(f)', '', r'\(R = \{(1, 2)\}\) is transitive, since there are no pairs \((x, y), (y, z) \in R\); it is not reflexive since \((1, 1) \notin R\), and not symmetric since \((2, 1) \notin R\).', [])]) +
      turn([('9.14', r'Let \(A = \{a, b, c, d\}\). Give an example (with justification) of a relation \(R\) on \(A\) that has none of the following properties: reflexive, symmetric, transitive.')]) +
      same(['9.16', '9.20', '9.21']))

ans_q('9.14', [
    ('1', 'المثال', r'Let \(R = \{(a, b), (b, c)\}\). \(R\) is not reflexive since \((a, a) \notin R\); not symmetric since \((a, b) \in R\) but \((b, a) \notin R\); and not transitive since \((a, b), (b, c) \in R\) but \((a, c) \notin R\).',
     [('زوجين يتسلسلون: بدون زوجهم، وبدون مقلوب، وبدون عنصر مع نفسه.', None)])])
ans_k('9.16', 'بطاقة 4', 'c4', r'\(A = \{a, b, c, d\}\). How many relations on \(A\) are reflexive, symmetric and transitive and contain \((a, b), (b, c), (c, d)\)?', [
    ('1', 'واحدة', r'Exactly one, \(R = A \times A\): by transitivity, \(a, b, c, d\) are all in one equivalence class, so \([a] = A\).', [])])
ans_k('9.20', 'بطاقة 4', 'c4', r'The maximum number of elements in a relation on a 3-element set that has none of the properties reflexive, symmetric, transitive.', [
    ('1', 'سبعة', r'The maximum is 7. Some \((x, x)\) and some \((y, z)\) with \(y \ne z\) are not in \(R\), so \(|R| \le 9 - 2 = 7\). And \(R = (A \times A) - \{(a, a), (b, c)\}\) works: \((a, a) \notin R\); \((c, b) \in R\) but \((b, c) \notin R\); \((a, b), (b, a) \in R\) but \((a, a) \notin R\).',
     [('لازم ينقص زوج من عنصر لنفسه، وزوج بين عنصرين مختلفين.', None)])])
ans_k('9.21', 'مثل 9.14', 'c4', r'Prove or disprove: if some relation on \(\{a_1, a_2\}\) has none of the three properties, then some relation on \(\{b_1, b_2, b_3\}\) has none of them.', [
    ('1', 'صح', r'True, since the conclusion is true: \(R_2 = \{(b_1, b_2), (b_2, b_3)\}\) is not reflexive, not symmetric since \((b_2, b_1) \notin R_2\), and not transitive since \((b_1, b_3) \notin R_2\).',
     [('لو النتيجة صحيحة، الجملة كلها صحيحة.', None)])])

# ================================ card 5 · classes and partitions ================================
R24 = ['(a, a)', '(a, c)', '(a, d)', '(a, g)', '(c, a)', '(c, c)', '(c, d)', '(c, g)', '(d, a)', '(d, c)', '(d, d)', '(d, g)',
       '(g, a)', '(g, c)', '(g, d)', '(g, g)', '(b, b)', '(b, f)', '(f, b)', '(f, f)', '(e, e)']
R25 = ['(1, 1)', '(1, 5)', '(2, 2)', '(2, 3)', '(2, 6)', '(3, 2)', '(3, 3)', '(3, 6)', '(4, 4)', '(5, 1)', '(5, 5)', '(6, 2)', '(6, 3)', '(6, 6)']
R26 = ['(1, 1)', '(1, 4)', '(1, 5)', '(4, 1)', '(4, 4)', '(4, 5)', '(5, 1)', '(5, 4)', '(5, 5)', '(2, 2)', '(2, 6)', '(6, 2)', '(6, 6)', '(3, 3)']
C5 = (card('c5', 5, 'الفئات والتجزئة', STAR('★ التجزئة'), [
        ('للفئات', [('فئة العنصر: كل اللي مرتبطين فيه. ابدأ بأول عنصر، وبعده أول عنصر ما دخل فئة.', r'\([1] = \{x : (x, 1) \in R\}\)')]),
        ('للعلاقة', [('كل فئة تعطي كل الأزواج من عناصرها، والعنصر مع نفسه بعد.', r'\(\{2, 6\} \to (2, 2), (2, 6), (6, 2), (6, 6)\)')]),
        ('العدد', [('فئة فيها ثلاث عناصر تعطي تسعة أزواج، يعني مربع عددها.', r'\(3^2 + 2^2 + 1^2 = 14\)')]),
        ('انتبه', [('الفئات المختلفة ما تتقاطع، ومع بعض تغطي المجموعة كلها. وهذي هي التجزئة.', None)])]) +
      wex('9.24', r'Let \(R\) be an equivalence relation on \(A = \{a, b, c, d, e, f, g\}\) such that \(a \rel c\), \(c \rel d\), \(d \rel g\) and \(b \rel f\). If there are three distinct equivalence classes resulting from \(R\), then determine these equivalence classes and determine all elements of \(R\).', [
        ('1', 'نربط', r'Since \(a \rel c\), \(c \rel d\), \(d \rel g\) and \(R\) is transitive, \(a, c, d, g\) belong to the same class. Since \(b \rel f\), \(b\) and \(f\) belong to the same class.', [('التعدي يربط السلسلة كلها في فئة وحدة.', r'\(a \to c \to d \to g\)')]),
        ('2', 'الفئات', r'Since there are exactly three classes, these two classes are different and \(e\) is in neither. So the classes are ' + k1(r'\([a] = \{a, c, d, g\}\), \([b] = \{b, f\}\) and \([e] = \{e\}\).'),
         [('لو اجتمعوا، أو دخل العنصر الباقي في وحدة منهم، تصير الفئات أقل من ثلاث.', None)]),
        ('3', 'الأزواج', setlist('R = ', R24, 7) + '.', [('كل فئة تعطي مربع عددها أزواج.', r'\(16 + 4 + 1 = 21\)')])]) +
      turn([('9.25', r'Let \(A = \{1, 2, 3, 4, 5, 6\}\). The relation ' + setlist('R = ', R25, 7) + r' is an equivalence relation on \(A\). Determine the distinct equivalence classes.'),
            ('9.26', r'Let \(A = \{1, 2, 3, 4, 5, 6\}\). The distinct equivalence classes resulting from an equivalence relation \(R\) on \(A\) are \(\{1, 4, 5\}\), \(\{2, 6\}\) and \(\{3\}\). What is \(R\)?'),
            ('9.36', r'Give an example of an equivalence relation \(R\) on the set \(A = \{v, w, x, y, z\}\) such that there are exactly three distinct equivalence classes. What are the equivalence classes for your example?')]))

ans_q('9.25', [
    ('1', 'الواحد', r'\([1] = \{x \in A : x \rel 1\} = \{1, 5\}\).', [('نشوف الأزواج اللي ثانيها واحد.', r'\((1, 1), (5, 1)\)')]),
    ('2', 'الباقي', r'Since \(2 \notin [1]\), \([2] = \{2, 3, 6\}\). Since \(4 \notin [1] \cup [2]\), \([4] = \{4\}\). So the distinct classes are \(\{1, 5\}\), \(\{2, 3, 6\}\) and \(\{4\}\).',
     [('أول عدد ما دخل فئة، نحسب فئته، لين كل الأعداد تدخل.', None)])])
ans_q('9.26', [
    ('1', 'الجواب', setlist('R = ', R26, 7) + '.', [('كل الأزواج داخل كل فئة، والعنصر مع نفسه بعد.', r'\(9 + 4 + 1 = 14\)')])])
ans_q('9.36', [
    ('1', 'نقسم', r'Take the partition \(\{\{v, w\}, \{x, y\}, \{z\}\}\) of \(A\), and let \(R\) consist of all pairs inside each set: ' +
     setlist('R = ', ['(v, v)', '(v, w)', '(w, v)', '(w, w)', '(x, x)', '(x, y)', '(y, x)', '(y, y)', '(z, z)'], 5) + '.', [('نقسم العناصر لثلاث مجموعات غير خالية، وأي تقسيم يمشي.', None)]),
    ('2', 'الفئات', r'The equivalence classes are \([v] = \{v, w\}\), \([x] = \{x, y\}\) and \([z] = \{z\}\).', [])])

# ================================ card 6 · prove it is an equivalence relation, then the classes ================================
VAR = [('9.28', r'\(a + b\) even', r'\(a + a = 2a\)', r'\(b + a = a + b\)', r'\(a + c = (a + b) + (b + c) - 2b\)'),
       ('9.37', r'\(a^2 + b^2\) even', r'\(a^2 + a^2 = 2a^2\)', r'\(b^2 + a^2 = a^2 + b^2\)', r'\(a^2 + c^2 = (a^2 + b^2) + (b^2 + c^2) - 2b^2\)'),
       ('9.39', r'\(3 \mid (x + 2y)\)', r'\(x + 2x = 3x\)', r'\(y + 2x = 3(x + y) - (x + 2y)\)', r'\(x + 2z = (x + 2y) + (y + 2z) - 3y\)'),
       ('9.33', r'\(a - b \in H\)', r'\(a - a = 0\)', r'\(b - a = -(a - b)\)', r'\(a - c = (a - b) + (b - c)\)'),
       ('9.30، 9.32', r'\(a/b \in H\)', r'\(a/a = 1\)', r'\(b/a = 1/(a/b)\)', r'\(a/c = (a/b)(b/c)\)'),
       ('9.27', r'\(a^3 = b^3\)', r'\(a^3 = a^3\)', r'\(b^3 = a^3\)', r'\(a^3 = b^3 = c^3\)')]
def var_table():
    out = ('  <h3>' + ar_ok('لو القاعدة شكلها غير: نفس الفقرات الثلاث، والحساب من هالجدول') + '</h3>\n'
           '  <table class="var"><tr><th>التمرين</th><th>القاعدة</th><th>انعكاسية</th><th>تماثلية</th><th>متعدية</th></tr>')
    for n, r, a, s, t in VAR:
        out += '<tr><td class="n">' + n + '</td><td class="en">' + r + '</td><td class="en">' + a + '</td><td class="en">' + s + '</td><td class="en">' + t + '</td></tr>'
    return Seq([{'k': 'head', 'html': out + '</table>\n'}])

C6 = (card('c6', 6, 'أثبت إنها تكافؤ، وأوجد الفئات', STAR('★ أهم بطاقة'), [
        ('السلسلة', [('ثلاث فقرات بالجمل الجاهزة: انعكاسية، وتماثلية، ومتعدية. وبعدها الفئات.', None)]),
        ('الحساب', [('في التماثلية: المطلوب يساوي الأصل وزايد شي زوجي. وفي المتعدية: نجمع المعادلتين.', r'\(3b - 7a = (3a - 7b) + (-10a + 10b)\)')]),
        ('الفئات', [('فئة الصفر أول. وبعدها عدد ما دخلها، لين تغطي كل الأعداد.', r'\([0] = \{x \in \mathbb{Z} : x \rel 0\}\)')])]) +
      wex('9.40', r'A relation \(R\) is defined on \(\mathbb{Z}\) by \(x \rel y\) if \(3x - 7y\) is even. Prove that \(R\) is an equivalence relation. Determine the distinct equivalence classes.', [
        ('1', 'انعكاسية', k1(r'Let \(a \in \mathbb{Z}\).') + r' Then \(3a - 7a = -4a = 2(-2a)\). Since \(-2a \in \mathbb{Z}\), \(3a - 7a\) is even. ' + k1(r'Thus \(a \rel a\), and \(R\) is reflexive.'),
         [('نعوّض نفس الحرف مكان الاثنين، ونطلّع اثنين برا القوس.', None)]),
        ('2', 'تماثلية', k1(r'Assume that \(a \rel b\).') + r' Then \(3a - 7b = 2k\), where \(k \in \mathbb{Z}\). Observe that \(3b - 7a = (3a - 7b) + (-10a + 10b) = 2k - 10a + 10b = 2(k - 5a + 5b)\). Since \(k - 5a + 5b \in \mathbb{Z}\), \(3b - 7a\) is even. ' + k1(r'Hence \(b \rel a\), and \(R\) is symmetric.'),
         [('المطلوب بالعكس. نطرح الأصل منه، والباقي كله زوجي، فنضيفه للأصل.', r'\((3b - 7a) - (3a - 7b) = -10a + 10b\)')]),
        ('3', 'متعدية', k1(r'Assume that \(a \rel b\) and \(b \rel c\).') + r' Then \(3a - 7b = 2k\) and \(3b - 7c = 2\ell\), where \(k, \ell \in \mathbb{Z}\). Adding, \(3a - 4b - 7c = 2k + 2\ell\). So \(3a - 7c = 2k + 2\ell + 4b = 2(k + \ell + 2b)\). Since \(k + \ell + 2b \in \mathbb{Z}\), \(3a - 7c\) is even. ' + k1(r'Hence \(a \rel c\), and \(R\) is transitive. Therefore, \(R\) is an equivalence relation.'),
         [('نجمع المعادلتين، والحرف اللي في الوسط ننقله للطرف الثاني.', r'\(-7b + 3b = -4b\)')]),
        ('4', 'الفئات', r'\([0] = \{x \in \mathbb{Z} : x \rel 0\} = \{x \in \mathbb{Z} : 3x \text{ is even}\} = \{x \in \mathbb{Z} : x \text{ is even}\} = \{0, \pm 2, \pm 4, \ldots\}\).',
         [('نعوّض صفر مكان الحرف الثاني. وثلاثة في عدد تطلع زوجي بس إذا العدد زوجي.', None)]),
        ('5', 'الباقي', r'Since \(1 \notin [0]\), \([1] = \{x \in \mathbb{Z} : 3x - 7 \text{ is even}\} = \{x \in \mathbb{Z} : x \text{ is odd}\} = \{\pm 1, \pm 3, \ldots\}\). ' + k1(r'Since \([0]\) and \([1]\) produce a partition of \(\mathbb{Z}\), these are the only equivalence classes.'),
         [('الواحد ما دخل فئة الصفر، فنحسب فئته. والفئتين غطّوا كل الأعداد، فخلصنا.', None)])],
        note='نفس مثال 4 في السلايدات بالحرف، بس بأرقام ثانية.') +
      var_table() +
      turn([('9.28', r'(a) Let \(R\) be the relation defined on \(\mathbb{Z}\) by \(a \rel b\) if \(a + b\) is even. Show that \(R\) is an equivalence relation and determine the distinct equivalence classes. (b) Suppose that “even” is replaced by “odd” in (a). Which of the properties reflexive, symmetric and transitive does \(R\) possess?'),
            ('9.33', r'Let \(H = \{4k : k \in \mathbb{Z}\}\). A relation \(R\) is defined on \(\mathbb{Z}\) by \(a \rel b\) if \(a - b \in H\). (a) Show that \(R\) is an equivalence relation. (b) Determine the distinct equivalence classes.'),
            ('9.39', r'Let \(S\) be a nonempty subset of \(\mathbb{Z}\) and let \(R\) be a relation defined on \(S\) by \(x \rel y\) if \(3 \mid (x + 2y)\). (a) Prove that \(R\) is an equivalence relation. (b) If \(S = \{-7, -6, -2, 0, 1, 4, 5, 7\}\), then what are the distinct equivalence classes in this case?')]) +
      same(['9.27', '9.30', '9.32', '9.37']))

ans_q('9.28', [
    ('(a)', 'انعكاسية', r'Let \(a \in \mathbb{Z}\). Then \(a + a = 2a\) is even. Thus \(a \rel a\), and \(R\) is reflexive.', []),
    ('', 'تماثلية', r'Assume that \(a \rel b\). Then \(a + b\) is even. Since \(b + a = a + b\), \(b + a\) is even. Hence \(b \rel a\), and \(R\) is symmetric.', []),
    ('', 'متعدية', r'Assume that \(a \rel b\) and \(b \rel c\). Then \(a + b = 2k\) and \(b + c = 2\ell\), where \(k, \ell \in \mathbb{Z}\). Adding, \(a + 2b + c = 2k + 2\ell\). So \(a + c = 2(k + \ell - b)\), where \(k + \ell - b \in \mathbb{Z}\). Hence \(a \rel c\), and \(R\) is an equivalence relation.', []),
    ('', 'الفئات', r'\([0] = \{x \in \mathbb{Z} : x + 0 \text{ is even}\} = \{0, \pm 2, \pm 4, \ldots\}\) and \([1] = \{x \in \mathbb{Z} : x + 1 \text{ is even}\} = \{\pm 1, \pm 3, \ldots\}\).', []),
    ('(b)', 'فردي', r'\(R\) is not reflexive: \(1 + 1 = 2\) is not odd, so \(1 \nrel 1\). \(R\) is symmetric, since \(b + a = a + b\). \(R\) is not transitive: \(1 \rel 2\) and \(2 \rel 1\), but \(1 \nrel 1\).',
     [('الزوج ومقلوبه يبون العدد مع نفسه، وهو مو مرتبط بنفسه.', None)])])
ans_q('9.33', [
    ('(a)', 'انعكاسية', r'Let \(a \in \mathbb{Z}\). Then \(a - a = 0 = 4 \cdot 0 \in H\). Thus \(a \rel a\).', []),
    ('', 'تماثلية', r'Assume that \(a \rel b\). Then \(a - b = 4k\), where \(k \in \mathbb{Z}\). So \(b - a = 4(-k) \in H\), since \(-k \in \mathbb{Z}\). Hence \(b \rel a\).', []),
    ('', 'متعدية', r'Assume that \(a \rel b\) and \(b \rel c\). Then \(a - b = 4k\) and \(b - c = 4\ell\), where \(k, \ell \in \mathbb{Z}\). Adding, \(a - c = 4(k + \ell) \in H\). Hence \(a \rel c\), and \(R\) is an equivalence relation.', []),
    ('(b)', 'الفئات', r'\([0] = \{4k : k \in \mathbb{Z}\}\), \([1] = \{4k + 1 : k \in \mathbb{Z}\}\), \([2] = \{4k + 2 : k \in \mathbb{Z}\}\) and \([3] = \{4k + 3 : k \in \mathbb{Z}\}\).',
     [('الفرق من مضاعفات الأربعة، يعني نفس الباقي لما نقسم على أربعة. والبواقي أربعة.', None)])])
ans_q('9.39', [
    ('(a)', 'انعكاسية', r'Let \(x \in S\). Then \(x + 2x = 3x\), so \(3 \mid (x + 2x)\). Thus \(x \rel x\).', []),
    ('', 'تماثلية', r'Assume that \(x \rel y\). Then \(x + 2y = 3k\), where \(k \in \mathbb{Z}\). So \(y + 2x = 3(x + y) - (x + 2y) = 3(x + y - k)\). Thus \(3 \mid (y + 2x)\), and \(y \rel x\).',
     [('نكتب المطلوب: ثلاثة في مجموعهم، ناقص الأصل.', r'\(3x + 3y - x - 2y = y + 2x\)')]),
    ('', 'متعدية', r'Assume that \(x \rel y\) and \(y \rel z\). Then \(x + 2y = 3k\) and \(y + 2z = 3\ell\). Adding, \(x + 3y + 2z = 3k + 3\ell\). So \(x + 2z = 3(k + \ell - y)\). Thus \(x \rel z\), and \(R\) is an equivalence relation.', []),
    ('(b)', 'الفئات', r'The distinct equivalence classes are \(\{-6, 0\}\), \(\{-2, 1, 4, 7\}\) and \(\{-7, 5\}\).', [('العددين في نفس الفئة إذا الفرق بينهم يقبل القسمة على ثلاثة.', r'\(x + 2y = (x - y) + 3y\)')])])
ans_k('9.27', 'مثل 9.40', 'c6', r'On \(\mathbb{Z}\), \(a \rel b\) if \(a^3 = b^3\). Show that \(R\) is an equivalence relation, and find the classes.', [
    ('1', 'الجواب', r'Reflexive: \(a^3 = a^3\). Symmetric: if \(a^3 = b^3\), then \(b^3 = a^3\). Transitive: if \(a^3 = b^3\) and \(b^3 = c^3\), then \(a^3 = c^3\). Since \(a^3 = b^3\) implies \(a = b\), the classes are \([a] = \{a\}\) for \(a \in \mathbb{Z}\).',
     [('هي «يساوي» بعد التكعيب، فكل عدد فئته لحاله.', None)])])
ans_k('9.30', 'مثل 9.40', 'c6', r'\(H = \{2^m : m \in \mathbb{Z}\}\); on \(\mathbb{Q}^+\), \(a \rel b\) if \(a/b \in H\). Show that \(R\) is an equivalence relation, and describe \([3]\).', [
    ('(a)', 'الثلاث', r'Reflexive: \(a/a = 1 = 2^0 \in H\). Symmetric: if \(a/b = 2^m\), then \(b/a = 2^{-m} \in H\). Transitive: if \(a/b = 2^m\) and \(b/c = 2^n\), then \(a/c = (a/b)(b/c) = 2^{m+n} \in H\).',
     [('مع القسمة: العدد على نفسه واحد، والمقلوب، والضرب.', None)]),
    ('(b)', 'الفئة', r'\([3] = \{x \in \mathbb{Q}^+ : x/3 \in H\} = \{3 \cdot 2^m : m \in \mathbb{Z}\} = \{\ldots, \frac{3}{4}, \frac{3}{2}, 3, 6, 12, \ldots\}\).', [])])
ans_k('9.32', 'مثل 9.30', 'c6', r'On \(A = \{a + b\sqrt{2} : a, b \in \mathbb{Q},\ a + b\sqrt{2} \ne 0\}\), \(x \rel y\) if \(x/y \in \mathbb{Q}\). Show that \(R\) is an equivalence relation, and find the classes.', [
    ('1', 'الثلاث', r'Reflexive: \(x/x = 1 \in \mathbb{Q}\). Symmetric: if \(x/y = q \in \mathbb{Q}\), then \(q \ne 0\) and \(y/x = 1/q \in \mathbb{Q}\). Transitive: if \(x/y\) and \(y/z\) are rational, so is \(x/z = (x/y)(y/z)\).', []),
    ('2', 'الفئات', r'\([1] = \{a : a \in \mathbb{Q},\ a \ne 0\}\), and \([r + \sqrt{2}] = \{q(r + \sqrt{2}) : q \in \mathbb{Q},\ q \ne 0\}\) for each \(r \in \mathbb{Q}\).',
     [('أي عدد فيه جذر: نطلّع معامل الجذر برا.', r'\(a + b\sqrt{2} = b\left(\frac{a}{b} + \sqrt{2}\right)\)')])])
ans_k('9.37', 'مثل 9.28', 'c6', r'On \(\mathbb{N}\), \(a \rel b\) if \(a^2 + b^2\) is even. Prove that \(R\) is an equivalence relation, and find the classes.', [
    ('1', 'الثلاث', r'Reflexive: \(a^2 + a^2 = 2a^2\) is even. Symmetric: \(b^2 + a^2 = a^2 + b^2\). Transitive: if \(a^2 + b^2 = 2k\) and \(b^2 + c^2 = 2\ell\), then \(a^2 + c^2 = 2(k + \ell - b^2)\) is even.', []),
    ('2', 'الفئات', r'\([1] = \{x \in \mathbb{N} : x^2 + 1 \text{ is even}\} = \{1, 3, 5, \ldots\}\) and \([2] = \{x \in \mathbb{N} : x^2 + 4 \text{ is even}\} = \{2, 4, 6, \ldots\}\).',
     [('نفس 9.28 بالمربعات، والطبيعية تبدأ من الواحد.', None)])])

# ================================ card 7 · general proofs ================================
C7 = (card('c7', 7, 'براهين عامة', EASY('لو بقى وقت'), [
        ('السلسلة', [('ابدأ من المعطى. التماثل يقلب الزوج، والتعدي يربط زوجين. واكتب اسم الخاصية كل مرة.', r'\(a \rel b \Rightarrow b \rel a\)')]),
        ('انتبه', [('«برهن أو انفِ» عن الاتحاد: غلط، ومثال صغير على ثلاث أعداد يكفي.', None)])]) +
      wex('9.29', r'Let \(R\) be an equivalence relation defined on a set \(A\) containing the elements \(a, b, c\) and \(d\). Prove that if \(a \rel b\), \(c \rel d\) and \(a \rel d\), then \(b \rel c\).', [
        ('1', 'نقلب', k1(r'Assume that \(a \rel b\), \(c \rel d\) and \(a \rel d\).') + r' Since \(R\) is symmetric, \(b \rel a\) and \(d \rel c\).', [('المطلوب يبدأ من الثاني، فنقلب الأزواج اللي نحتاجها.', None)]),
        ('2', 'نربط', r'Since \(b \rel a\), \(a \rel d\) and \(R\) is transitive, \(b \rel d\). Since \(b \rel d\) and \(d \rel c\), again by transitivity, ' + k1(r'\(b \rel c\).'),
         [('نمشي من الثاني للثالث، والتعدي يربط كل خطوتين.', r'\(b \to a \to d \to c\)')])]) +
      turn([('9.41', r'(a) Prove that the intersection of two equivalence relations on a nonempty set is an equivalence relation. (b) Consider the equivalence relations \(R_2\) and \(R_3\) defined on \(\mathbb{Z}\) by \(a \mathrel{R_2} b\) if \(a \equiv b \pmod{2}\) and \(a \mathrel{R_3} b\) if \(a \equiv b \pmod{3}\). By (a), \(R_1 = R_2 \cap R_3\) is an equivalence relation on \(\mathbb{Z}\). Determine the distinct equivalence classes in \(R_1\).'),
            ('9.42', r'Prove or disprove: The union of two equivalence relations on a nonempty set is an equivalence relation.')]) +
      same(['9.31', '9.34', '9.35', '9.43']))

ans_q('9.41', [
    ('(a)', 'نفرض', r'Let \(R\) and \(S\) be equivalence relations on a nonempty set \(A\), and let \(T = R \cap S\).', []),
    ('', 'انعكاسية', r'Let \(a \in A\). Then \((a, a) \in R\) and \((a, a) \in S\), so \((a, a) \in T\).', []),
    ('', 'تماثلية', r'Assume that \((a, b) \in T\). Then \((a, b) \in R\) and \((a, b) \in S\). So \((b, a) \in R\) and \((b, a) \in S\). Thus \((b, a) \in T\).', []),
    ('', 'متعدية', r'Assume that \((a, b), (b, c) \in T\). Then \((a, b), (b, c) \in R\), so \((a, c) \in R\); similarly \((a, c) \in S\). Thus \((a, c) \in T\), and \(T\) is an equivalence relation.',
     [('كل خاصية: نطبقها في الأولى، ونطبقها في الثانية، فتطلع في التقاطع.', None)]),
    ('(b)', 'الفئات', r'\(a \mathrel{R_1} b\) if and only if \(2 \mid (a - b)\) and \(3 \mid (a - b)\), that is, \(6 \mid (a - b)\). So the distinct classes are \([r] = \{6k + r : k \in \mathbb{Z}\}\) for \(r = 0, 1, 2, 3, 4, 5\).',
     [('يقسمه اثنين وثلاثة، يعني يقسمه ستة. فست فئات حسب الباقي.', None)])])
ans_q('9.42', [
    ('1', 'غلط', r'The statement is false. Let \(A = \{1, 2, 3\}\), \(R = \{(1, 1), (2, 2), (3, 3), (1, 2), (2, 1)\}\) and \(S = \{(1, 1), (2, 2), (3, 3), (2, 3), (3, 2)\}\). Then \(R\) and \(S\) are equivalence relations on \(A\).', []),
    ('2', 'المثال', r'However, \((1, 2), (2, 3) \in R \cup S\) but \((1, 3) \notin R \cup S\). So \(R \cup S\) is not transitive, and it is not an equivalence relation.',
     [('الاتحاد ياخذ التسلسل من الاثنتين، بس الزوج من الأول للأخير مو في أي وحدة منهم.', None)])])
ans_k('9.31', 'بطاقة 7', 'c7', r'\(R\) is circular if \(x \rel y\) and \(y \rel z\) imply \(z \rel x\). Prove: \(R\) is an equivalence relation if and only if \(R\) is circular and reflexive.', [
    ('1', 'الأول', r'Let \(R\) be an equivalence relation. Then \(R\) is reflexive. If \(x \rel y\) and \(y \rel z\), then \(x \rel z\) since \(R\) is transitive, so \(z \rel x\) since \(R\) is symmetric. Thus \(R\) is circular.', []),
    ('2', 'العكس', r'Let \(R\) be circular and reflexive. Symmetric: if \(x \rel y\), then \(x \rel y\) and \(y \rel y\) give \(y \rel x\). Transitive: if \(x \rel y\) and \(y \rel z\), then \(z \rel x\), so \(x \rel z\) by symmetry.',
     [('للتماثل: نستخدم الدائرية مع الثاني وهو مرتبط بنفسه.', None)])])
ans_k('9.34', 'بطاقة 7', 'c7', r'\(a \rel b\) if \(a - b \in H\) is an equivalence relation on \(\mathbb{Z}\). Verify: (a) \(0 \in H\). (b) If \(a \in H\), then \(-a \in H\). (c) If \(a, b \in H\), then \(a + b \in H\).', [
    ('(a)', '', r'Let \(a \in \mathbb{Z}\). Since \(R\) is reflexive, \(a \rel a\), so \(0 = a - a \in H\).', []),
    ('(b)', '', r'Let \(a \in H\). Then \(a - 0 \in H\), so \(a \rel 0\). By symmetry, \(0 \rel a\), so \(0 - a = -a \in H\).', []),
    ('(c)', '', r'Let \(a, b \in H\). Then \(a \rel 0\), and \(0 \rel (-b)\) since \(0 - (-b) = b \in H\). By transitivity, \(a \rel (-b)\), so \(a - (-b) = a + b \in H\).', [])])
ans_k('9.35', 'بطاقة 7', 'c7', r'Prove or disprove: there are equivalence relations \(R_1, R_2\) on \(S = \{a, b, c\}\) with \(R_1 \nsubseteq R_2\), \(R_2 \nsubseteq R_1\) and \(R_1 \cup R_2 = S \times S\).', [
    ('1', 'غلط', r'False. Neither relation is \(S \times S\); otherwise it would contain the other. Any other equivalence relation on \(S\) contains at most 2 of the 6 pairs \((x, y)\) with \(x \ne y\). So \(R_1 \cup R_2\) contains at most 4 of them, and \(R_1 \cup R_2 \ne S \times S\).', [])])
ans_k('9.43', 'بطاقة 7', 'c7', r'\(R\) is an equivalence relation on \(A = \{a_1, a_2, \ldots, a_n\}\). Prove that \(\sum_{i=1}^{n} |[a_i]|\) is even if and only if \(n\) is even.', [
    ('1', 'الفئات', r'Let the distinct classes have sizes \(m_1, \ldots, m_k\). They form a partition of \(A\), so \(m_1 + \cdots + m_k = n\). Each class is counted once for each of its elements, so \(\sum_{i=1}^{n} |[a_i]| = m_1^2 + \cdots + m_k^2\).',
     [('الفئات تجزئة، وكل فئة تنحسب مرة لكل عنصر فيها.', r'\(3 + 3 + 3 = 3^2\)')]),
    ('2', 'الزوجية', r'Since \(m_j^2 - m_j = m_j(m_j - 1)\) is even, \(\sum_{i=1}^{n} |[a_i]| - n\) is even. So \(\sum_{i=1}^{n} |[a_i]|\) is even if and only if \(n\) is even.', [])])

# ================================ card 8 · the two theorems of 9.4 ================================
C8 = (card('c8', 8, 'نظريات 9.4: الفئات والتجزئة', STAR('★ التجزئة'), [
        ('الفكرة', [('نثبت تساوي مجموعتين باحتواء من الجهتين، والأدوات: التعدي والتماثل.', r'\([a] \subseteq [b],\ [b] \subseteq [a]\)')]),
        ('نتيجة', [('أي فئتين: يا متساويتين، يا ما بينهم ولا عنصر.', r'\([a] = [b]\) or \([a] \cap [b] = \emptyset\)')])]) +
      exm('نظرية', r'Let \(R\) be an equivalence relation on a nonempty set \(A\) and let \(a\) and \(b\) be elements of \(A\). Then \([a] = [b]\) if and only if \(a \rel b\).', [
        ('1', 'نفرض', k1(r'Assume that \(a \rel b\).') + r' We show that \([a] \subseteq [b]\) and \([b] \subseteq [a]\).', []),
        ('2', 'الأولى', r'Let \(x \in [a]\). Then \(x \rel a\). Since \(a \rel b\) and \(R\) is transitive, \(x \rel b\). Therefore, \(x \in [b]\) and so \([a] \subseteq [b]\).', []),
        ('3', 'الثانية', r'Next, let \(y \in [b]\). Thus \(y \rel b\). Since \(a \rel b\) and \(R\) is symmetric, \(b \rel a\). By transitivity, \(y \rel a\). Therefore, \(y \in [a]\) and so \([b] \subseteq [a]\). Hence \([a] = [b]\).',
         [('هنا نقلب الزوج أول بالتماثل، وبعدها التعدي.', None)]),
        ('4', 'العكس', k1(r'For the converse, assume that \([a] = [b]\).') + r' Because \(R\) is reflexive, \(a \in [a]\). Since \([a] = [b]\), \(a \in [b]\). Consequently, \(a \rel b\).',
         [('العنصر دايم في فئته، لأنه مرتبط بنفسه.', None)])], wid='w-t1') +
      exm('التجزئة', r'Let \(R\) be an equivalence relation defined on a nonempty set \(A\). Then the set of distinct equivalence classes resulting from \(R\) is a partition of \(A\).', [
        ('1', 'غير خالية', r'Each equivalence class \([a]\) is nonempty since \(a \in [a]\), and so each element of \(A\) belongs to at least one equivalence class.', [('كل عنصر داخل فئته، فما فيه فئة خالية، وكل عنصر له فئة.', None)]),
        ('2', 'وحدة بس', r'We show that every element of \(A\) belongs to exactly one equivalence class. If some element \(x\) of \(A\) belongs to two equivalence classes, say \([a]\) and \([b]\), then \(x \rel a\) and \(x \rel b\). By symmetry \(a \rel x\), and by transitivity \(a \rel b\). So \([a] = [b]\) by the theorem.',
         [('لو عنصر في فئتين، فالفئتين هم نفس الفئة بالنظرية اللي فوق.', None)]),
        ('3', 'الختام', r'Hence, every element of \(A\) belongs to a unique equivalence class, and the distinct equivalence classes form a partition of \(A\).', [])], wid='w-t2'))

# ================================ items for the page flow ================================
GROUPS = [(1, 'القاموس والجمل الجاهزة', DICT + READY), (2, '9.1 · العلاقة والمعكوس', C1), (3, '9.2 · الخصائص الثلاث', C2 + C3 + C4),
          (4, '9.3 و9.4 · التكافؤ والفئات', C5 + C6 + C7 + C8)]
ITEMS = []
for n, sec, seq in GROUPS:
    for it in seq:
        it = dict(it); it['lesson'] = n; it['sec'] = sec; it['exam'] = False
        ITEMS.append(it)
here = os.path.dirname(os.path.abspath(__file__))
with open(os.path.join(here, 'items.json'), 'w', encoding='utf-8') as f:
    json.dump(ITEMS, f, ensure_ascii=False)
with open(os.path.join(here, 'reg.json'), 'w', encoding='utf-8') as f:
    json.dump(REG, f, ensure_ascii=False)
# every book exercise 9.1 .. 9.43 is worked, or has an answer at the back
missing = [n for n in ('9.%d' % i for i in range(1, 44)) if n not in REG]
noans = [n for n, (k, t) in REG.items() if k != 'w' and ('id="' + t + '"') not in ''.join(A)]
assert not missing and not noans, (missing, noans)
print('items:', len(ITEMS), '| exercises:', len(REG), {k: sum(1 for v in REG.values() if v[0] == k) for k in 'wqk'})
save_ans('1_c9', A)
