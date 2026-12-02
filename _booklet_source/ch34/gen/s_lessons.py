# Summary of chapters 3 and 4: every slides example, a method card per lesson, one exercise per lesson.
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from h5 import *
from qh import twins, k1, rows, ar_ok, ablock, save_ans, method

import json

class Seq(list):
    def __add__(self, other):
        return Seq(list(self) + list(other))

def head(lid, title, tags='', first=True):
    return Seq([{'k': 'title', 'html': '  <h2 class="t" id="' + lid + '">' + title + tags + '</h2>\n'}])

def M(groups):
    return Seq([{'k': 'method', 'html': method(groups)}])

from qh import brk, cells
NOTE47 = 'جا في ميد 1447 بأربع درجات، بالحرف.'
def exm(label, a, b, c=None):
    en, rr, note = (a, b, None) if c is None else (b, c, a)
    st = ('    <div class="r st"><div class="l"><i>' + ar_ok(label, 'label') + '</i></div><div class="v">' + brk(en) +
          (('<div class="ex2">' + cells([(note, None)], label) + '</div>') if note else '') + '</div></div>\n')
    tpl = rows(rr)
    head, tail = '  <div class="tpl">\n', '  </div>\n'
    assert tpl.startswith(head)
    return Seq([{'k': 'ex', 'label': label, 'tpl': head + st + tpl[len(head):]}])

def mine(qid, tagtxt, en, sid):
    return Seq([{'k': 'mine', 'html': twins([(qid, tagtxt, en, sid)], 'دورك: حلّه على ورقتك، وبعدها اضغط «الحل»')}])

R = ''
A = []

# ======================= lesson 1: 3.1 trivial and vacuous proofs =======================
L1 = (head('l1', 'الدرس 1: البرهان التافه والفارغ', tag('sol', '3.1')) +
    M([
        ('1. التافه: النتيجة صحيحة دايماً', [('لو النتيجة صحيحة لكل عدد، الجملة كلها صحيحة، مهما كان الشرط.', r'\(Q(x)\) always true')]),
        ('2. الفارغ: الشرط غلط دايماً', [('لو الشرط مستحيل يصير، الجملة صحيحة، مهما كانت النتيجة.', r'\(P(x)\) always false')]),
        ('3. كيف تعرف أي واحد', [('شوف الشرط أول: لو مستحيل، فارغ. وإلا شوف النتيجة: لو صحيحة دايماً، تافه.', None)])]) +
    exm('مثال 1', 'برهان تافه.', R + r'Let \(x \in \mathbb{R}\). If \(x \lt 0\), then \(x^2 + 1 \gt 0\).', [
        ('1', 'النتيجة', r'Since \(x^2 \ge 0\) for each real number \(x\), it follows that \(x^2 + 1 \gt x^2 \ge 0\). Hence, \(x^2 + 1 \gt 0\).',
         [('المربع ما يكون سالب أبداً، فلو زدنا عليه واحد صار أكبر من صفر. ما احتجنا الشرط أصلاً.', r'\(x^2 \ge 0\)')])]) +
    exm('مثال 2', 'برهان فارغ.', R + r'Let \(x \in \mathbb{R}\). If \(x^2 - 2x + 2 \le 0\), then \(x^3 \ge 8\).', [
        ('1', 'نكمل المربع', r'First observe that \(x^2 - 2x + 1 = (x-1)^2 \ge 0\). Therefore, \(x^2 - 2x + 2 = (x-1)^2 + 1 \ge 1 \gt 0\).',
         [('التريك: نكمل المربع. نكتب الشرط مربع وزايد عدد موجب، فيطلع موجب دايماً.', r'\(x^2 - 2x + 2 = (x - 1)^2 + 1\)')]),
        ('2', 'الختام', r'Thus, \(x^2 - 2x + 2 \le 0\) is false for all \(x \in \mathbb{R}\) and the implication is true.',
         [('الشرط مستحيل يصير، فالجملة صحيحة.', None)])]) +
    exm('مثال 3', 'برهان فارغ.', R + r'Let \(S = \{n \in \mathbb{Z} : n \ge 2\}\) and let \(n \in S\). If \(2n + \frac{2}{n} \lt 5\), then \(4n^2 + \frac{4}{n^2} \lt 25\).', [
        ('1', 'أول عدد', r'If \(n = 2\), then \(2n + \frac{2}{n} = 5\). Of course, \(5 \lt 5\) is false.', [('نبدأ من أول عدد في المجموعة: الاثنين.', r'\(4 + 1 = 5\)')]),
        ('2', 'الباقي', r'If \(n \ge 3\), then \(2n + \frac{2}{n} \gt 2n \ge 6\). Thus, \(2n + \frac{2}{n} \lt 5\) is false for all \(n \in S\), and the implication is true.',
         [('الكسر موجب، فالمجموع أكبر من ضعف العدد، وضعفه ستة أو أكثر.', None)])]) +
    exm('ميد 1447', r'6- If 3 is an even number, then \(3^2 = 9\). <span class="mk">(1 mark)</span>', [
        ('1', 'الحل', r'Since 3 is odd, “3 is even” is a false statement, and so the implication is true.',
         [('الشرط غلط، فالجملة صحيحة بدون ما نشوف النتيجة. وهذا حل الإجابة الرسمية.', None)])]) +
    mine('q-e1', 'تمرين 1', r'Let \(x \in \mathbb{R}\). If \(x^2 - 4x + 5 \le 0\), then \(x = 3\).', 's-e1'))

A.append(ablock('تمرين 1 · البرهان الفارغ', 's-e1', 'q-e1', rows([
    ('1', 'نكمل المربع', r'Observe that \(x^2 - 4x + 5 = (x - 2)^2 + 1 \ge 1 \gt 0\).',
     [('نفس مثال 2: نكمل المربع. نص معامل الحرف اثنين، ومربعه أربعة.', r'\(x^2 - 4x + 4 = (x - 2)^2\)')]),
    ('2', 'الختام', r'Thus, \(x^2 - 4x + 5 \le 0\) is false for all \(x \in \mathbb{R}\), and the implication is true.',
     [('الشرط مستحيل، فالجملة صحيحة. وما يهم إن النتيجة غريبة.', None)])])))

# ======================= lesson 2: 3.2 direct proofs =======================
L2 = (head('l2', 'الدرس 2: البرهان المباشر', tag('sol', '3.2'), first=False) +
    M([
        ('الخطوات', [
            ('1. افرض الشرط.', r'Assume that \(n\) is odd.'),
            ('2. اكتبه بالتعريف، ومعه حرف جديد عدد صحيح.', r'Then \(n = 2k + 1\) for some integer \(k\).'),
            ('3. عوّض في المطلوب ورتّبه: الزوجي اثنين ضرب قوس، والفردي اثنين ضرب قوس وزايد واحد.', r'\(3n + 7 = 2(3k + 5)\)'),
            ('4. قل إن اللي داخل القوس عدد صحيح، واختم.', r'Since \(3k + 5 \in \mathbb{Z}\), \(3n + 7\) is even.')])]) +
    exm('مثال 4', R + r'If \(n\) is an odd integer, then \(3n + 7\) is an even integer.', [
        ('1', 'الفرض', k1(r'Assume that \(n\) is an odd integer.') + r' Since \(n\) is odd, we can write \(n = 2k + 1\) for some integer \(k\).',
         [('نبدأ من الشرط، ونكتبه بتعريف الفردي.', r'\(n = 2k + 1\)')]),
        ('2', 'نعوّض', r'Now, \(3n + 7 = 3(2k + 1) + 7 = 6k + 3 + 7 = 6k + 10 = 2(3k + 5)\).',
         [('المطلوب زوجي، فنرتّب الناتج على شكل اثنين ضرب قوس.', r'\(6k + 10 = 2(3k + 5)\)')]),
        ('3', 'الختام', r'Since \(3k + 5\) is an integer, \(3n + 7\) is even.', [])]) +
    exm('مثال 5', R + r'If \(n\) is an even integer, then \(3n^5\) is an even integer.', [
        ('1', 'الفرض', r'Since \(n\) is an even integer, \(n = 2x\) for some integer \(x\).', []),
        ('2', 'نعوّض', r'Therefore, \(3n^5 = 3(2x)^5 = 3(32x^5) = 96x^5 = 2(48x^5)\). Since \(48x^5 \in \mathbb{Z}\), the integer \(3n^5\) is even.',
         [('الأس يدخل على الاثنين وعلى الحرف، واثنين أس خمسة تساوي 32.', r'\((2x)^5 = 32x^5\)')])]) +
    mine('q-e2', 'تمرين 2', r'Prove that if \(n\) is an odd integer, then \(n^2 + 3n\) is even.', 's-e2'))

A.append(ablock('تمرين 2 · البرهان المباشر', 's-e2', 'q-e2', rows([
    ('1', 'الفرض', r'Assume that \(n\) is odd. Then \(n = 2k + 1\) for some integer \(k\).', []),
    ('2', 'نعوّض', r'So \(n^2 + 3n = (2k+1)^2 + 3(2k+1) = 4k^2 + 4k + 1 + 6k + 3 = 4k^2 + 10k + 4 = 2(2k^2 + 5k + 2)\).',
     [('نفك المربع: مربع الأول، وضعف حاصل الضرب، ومربع الثاني.', r'\((2k+1)^2 = 4k^2 + 4k + 1\)')]),
    ('3', 'الختام', r'Since \(2k^2 + 5k + 2 \in \mathbb{Z}\), \(n^2 + 3n\) is even.', [])])))


# ======================= lesson 3: 3.3 proof by contrapositive =======================
L3 = (head('l3', 'الدرس 3: البرهان بعكس النقيض', tag('sol', '3.3')) +
    M([
        ('1. متى تستخدمه؟', [('لو الشرط صعب تبدأ منه، زي «التعبير زوجي»، والنتيجة سهلة، زي «العدد فردي».', r'\(5x - 7\) even \(\Rightarrow x\) odd')]),
        ('2. الخطوات', [
            ('افرض عكس النتيجة، واكتبه بالتعريف.', r'Assume that \(x\) is even. Then \(x = 2a\).'),
            ('عوّض في الشرط، ووصّل لعكسه. هذا يثبت الجملة الأصلية.', r'\(5x - 7 = 2(5a - 4) + 1\) is odd.')]),
        ('3. «إذا وفقط إذا»', [('برهانين: الجملة وعكسها. وكل واحد تختار له مباشر أو عكس النقيض.', r'(1) \(P \Rightarrow Q\) and (2) \(Q \Rightarrow P\)')])]) +
    exm('مثال 6', R + r'Let \(x \in \mathbb{Z}\). If \(5x - 7\) is even, then \(x\) is odd.', [
        ('1', 'نقلب', k1(r'Assume that \(x\) is even.') + r' Then \(x = 2a\) for some integer \(a\).',
         [('عكس النقيض: نفرض عكس النتيجة. عكس «فردي» هو «زوجي».', None)]),
        ('2', 'نعوّض', r'So \(5x - 7 = 5(2a) - 7 = 10a - 7 = 10a - 8 + 1 = 2(5a - 4) + 1\). Since \(5a - 4 \in \mathbb{Z}\), the integer \(5x - 7\) is odd.',
         [('التريك: الفردي يبي شكل «زوجي وزايد واحد»، فنكتب سالب سبعة سالب ثمانية وزايد واحد.', r'\(-7 = -8 + 1\)')])]) +
    exm('مثال 7', R + r'Let \(x \in \mathbb{Z}\). Then \(11x - 7\) is even if and only if \(x\) is odd.', [
        ('1', 'اتجاه 1', r'(1) Assume that \(x\) is odd. Then \(x = 2r + 1\), where \(r \in \mathbb{Z}\). So \(11x - 7 = 22r + 11 - 7 = 22r + 4 = 2(11r + 2)\), and \(11x - 7\) is even.',
         [('الاتجاه الأول مباشر: من الفردي للتعبير.', None)]),
        ('2', 'اتجاه 2', r'(2) For the converse, assume that \(x\) is even. Then \(x = 2s\), where \(s \in \mathbb{Z}\). So \(11x - 7 = 22s - 7 = 22s - 8 + 1 = 2(11s - 4) + 1\), and \(11x - 7\) is odd.',
         [('الاتجاه الثاني بعكس النقيض: نفرض العدد زوجي، ونطلّع التعبير فردي.', None)])]) +
    exm('نظرية', r'<span class="lb">Theorem.</span> Let \(x \in \mathbb{Z}\). Then \(x^2\) is even if and only if \(x\) is even.', [
        ('1', 'اتجاه 1', r'Assume that \(x\) is even. Then \(x = 2a\), so \(x^2 = 4a^2 = 2(2a^2)\) is even.', []),
        ('2', 'العكس', r'For the converse, assume that \(x\) is odd. Then \(x = 2b + 1\), so \(x^2 = 4b^2 + 4b + 1 = 2(2b^2 + 2b) + 1\) is odd.',
         [('نظرية نستخدمها كثير: لو المربع زوجي، العدد نفسه زوجي.', None)])]) +
    exm('مثال 8', R + r'Let \(x \in \mathbb{Z}\). If \(5x - 7\) is odd, then \(9x + 2\) is even.', [
        ('1', 'المساعدة', r'<b>Lemma.</b> If \(5x - 7\) is odd, then \(x\) is even. Proof: assume that \(x\) is odd, so \(x = 2y + 1\). Then \(5x - 7 = 10y - 2 = 2(5y - 1)\) is even.',
         [('التريك: نثبت جملة مساعدة أول بعكس النقيض: الفردي يعطي التعبير زوجي.', None)]),
        ('2', 'البرهان', r'Let \(5x - 7\) be odd. By the lemma, \(x\) is even, so \(x = 2z\) for some integer \(z\). Thus, \(9x + 2 = 18z + 2 = 2(9z + 1)\) is even.',
         [('وبعدها برهان مباشر: الشرط يعطي العدد زوجي، ونعوّض.', None)])]) +
    mine('q-e3', 'تمرين 3', r'Let \(x \in \mathbb{Z}\). Prove that if \(x^2 - 6x + 5\) is even, then \(x\) is odd.', 's-e3'))

A.append(ablock('تمرين 3 · عكس النقيض', 's-e3', 'q-e3', rows([
    ('1', 'نقلب', r'Assume that \(x\) is even. Then \(x = 2a\) for some integer \(a\).',
     [('الشرط فيه مربع وصعب نبدأ منه، فنفرض عكس النتيجة.', None)]),
    ('2', 'نعوّض', r'So \(x^2 - 6x + 5 = 4a^2 - 12a + 5 = 2(2a^2 - 6a + 2) + 1\).', [('الخمسة نكتبها أربعة وواحد.', r'\(5 = 4 + 1\)')]),
    ('3', 'الختام', r'Since \(2a^2 - 6a + 2 \in \mathbb{Z}\), \(x^2 - 6x + 5\) is odd.', [])])))


# ======================= lesson 4: 3.4 proof by cases =======================
L4 = (head('l4', 'الدرس 4: البرهان بالحالات', tag('past', 'ميد 1447 · نهائي 1447') + tag('sol', '3.4')) +
    M([
        ('1. متى؟', [('لو ما تدري العدد زوجي ولا فردي، أو السؤال فيه «نفس الزوجية».', r'If \(n \in \mathbb{Z}\), then …')]),
        ('2. الخطوات', [
            ('قسّم: الحالة الأولى زوجي، والثانية فردي.', r'Case 1. \(n\) is even. Case 2. \(n\) is odd.'),
            ('في كل حالة عوّض ورتّب، زي البرهان المباشر.', r'\(n = 2x,\ \ n = 2y + 1\)'),
            ('ولو الحالتين نفس الشي، احلّ وحدة واكتب «بدون خسارة العموم».', r'Without loss of generality, …')])]) +
    exm('مثال 9', R + r'If \(n \in \mathbb{Z}\), then \(n^2 + 3n + 5\) is an odd integer.', [
        ('1', 'زوجي', r'Case 1. \(n\) is even. Then \(n = 2x\), so \(n^2 + 3n + 5 = 4x^2 + 6x + 5 = 2(2x^2 + 3x + 2) + 1\), which is odd.',
         [('الخمسة نكتبها أربعة وواحد، عشان نطلّع الاثنين من الباقي.', r'\(5 = 4 + 1\)')]),
        ('2', 'فردي', r'Case 2. \(n\) is odd. Then \(n = 2y + 1\), so \(n^2 + 3n + 5 = (2y+1)^2 + 3(2y+1) + 5 = 4y^2 + 10y + 9 = 2(2y^2 + 5y + 4) + 1\), which is odd.',
         [('نفك المربع ونجمع: واحد وثلاثة وخمسة تطلع تسعة، يعني ثمانية وواحد.', r'\(9 = 8 + 1\)')])]) +
    exm('نظرية', NOTE47, r'<span class="lb">Theorem.</span> Let \(x, y \in \mathbb{Z}\). Then \(x\) and \(y\) are of the same parity if and only if \(x + y\) is even.', [
        ('1', 'نفس الزوجية', r'Assume that \(x\) and \(y\) are of the same parity. Case 1. Both are even: \(x = 2a\), \(y = 2b\), so \(x + y = 2(a + b)\). Case 2. Both are odd: \(x = 2a + 1\), \(y = 2b + 1\), so \(x + y = 2(a + b + 1)\). In both cases, \(x + y\) is even.',
         [('«نفس الزوجية» يعني الاثنين زوجيين أو الاثنين فرديين، فحالتين.', None)]),
        ('2', 'العكس', r'For the converse, assume that \(x\) and \(y\) are of opposite parity. Without loss of generality, \(x\) is even and \(y\) is odd: \(x = 2a\), \(y = 2b + 1\). Then \(x + y = 2(a + b) + 1\) is odd.',
         [('العكس بعكس النقيض: لو مختلفين في الزوجية، المجموع فردي. والحالتين متشابهة، فنحلّ وحدة.', None)])]) +
    exm('نظرية', r'<span class="lb">Theorem.</span> Let \(a, b \in \mathbb{Z}\). Then \(ab\) is even if and only if \(a\) is even or \(b\) is even.', [
        ('1', 'اتجاه 1', r'Assume that \(a\) is even or \(b\) is even. Without loss of generality, \(a = 2x\). Then \(ab = 2(xb)\) is even.', []),
        ('2', 'العكس', r'For the converse, assume that \(a\) and \(b\) are odd: \(a = 2x + 1\), \(b = 2y + 1\). Then \(ab = 4xy + 2x + 2y + 1 = 2(2xy + x + y) + 1\) is odd.',
         [('عكس «زوجي أو زوجي» هو «فردي وفردي». يعني فردي ضرب فردي يطلع فردي.', None)])]) +
    mine('q-e4', 'نهائي 1447 · 3 درجات', r'Show that \(5n^2 + 3n + 1\) is odd for all integers \(n\).', 's-e4'))

A.append(ablock('تمرين 4 · نهائي 1447: الحالات', 's-e4', 'q-e4', rows([
    ('1', 'زوجي', r'Case 1. \(n\) is even. Then \(n = 2x\), so \(5n^2 + 3n + 1 = 20x^2 + 6x + 1 = 2(10x^2 + 3x) + 1\), which is odd.', []),
    ('2', 'فردي', r'Case 2. \(n\) is odd. Then \(n = 2y + 1\), so \(5n^2 + 3n + 1 = 5(4y^2 + 4y + 1) + 6y + 3 + 1 = 20y^2 + 26y + 9 = 2(10y^2 + 13y + 4) + 1\), which is odd.',
     [('اجمع الأعداد لحالها: خمسة وثلاثة وواحد تطلع تسعة، يعني ثمانية وواحد.', r'\(9 = 8 + 1\)')]),
    ('3', 'طريقة ثانية', r'(The official answer uses the two theorems: if \(n\) is even, \(5n^2\) and \(3n\) are even; if \(n\) is odd, they are both odd. Either way, \(5n^2 + 3n\) is even, so \(5n^2 + 3n + 1\) is odd.)',
     [('هذي طريقة الإجابة الرسمية بنظرية الزوجية ونظرية حاصل الضرب. والطريقتين صح.', None)])])))


# ======================= lesson 5: 3.5 proof evaluations =======================
L5 = (head('l5', 'الدرس 5: تقييم البراهين', tag('past', 'نهائي 1447') + tag('sol', '3.5')) +
    M([
        ('1. «وش اللي انبرهن؟»', [('شوف من وين بدأ البرهان، ووين وصل. الجملة: إذا اللي بدأ منه، فإن اللي وصله. وعكس نقيضها نفس الجملة.', r'Assume … \(\Rightarrow\) … is even')]),
        ('2. «قيّم البرهان»: دوّر هالأخطاء', [
            ('أعداد معيّنة بدل حروف: هذا مثال، مو برهان.', r'Let \(x = 6\) and \(y = 2\).'),
            ('نفس الحرف لعددين: كأنه فرضهم مرتبطين.', r'\(m = 2k\) and \(n = 2k + 1\)'),
            ('وبعد ما تلقى الخطأ، اكتب البرهان الصح.', None)])]) +
    exm('مثال 10', r'Proof. Assume that \(n\) is an odd integer. Then \(n = 2k + 1\). Then \(3n - 5 = 6k - 2 = 2(3k - 1)\). Since \(3k - 1\) is an integer, \(3n - 5\) is even. Which is proved? (1) \(3n - 5\) is an even integer. (2) If \(n\) is odd, then \(3n - 5\) is even. (3) If \(3n - 5\) is even, then \(n\) is odd. (4) If \(3n - 5\) is odd, then \(n\) is even.', [
        ('1', 'الجواب', r'Statements (2) and (4) are proved.',
         [('البرهان بدأ من «فردي» ووصل «التعبير زوجي»، وهذا رقم 2. ورقم 4 عكس نقيضه، فهو نفس الجملة.', None)]),
        ('2', 'ليش لا', r'(1) is false for \(n = 2\). (3) is the converse of (2), and the proof above does not prove it.',
         [('رقم 1 بدون شرط، ويخرب عند الاثنين. ورقم 3 عكس الجملة، مو عكس نقيضها.', None)])]) +
    exm('مثال 11', R + r'If \(x\) and \(y\) are integers of the same parity, then \(x - y\) is even. Proposed proof: Case 1. Let \(x = 6\) and \(y = 2\); then \(x - y = 4\). Case 2. Let \(x = 7\) and \(y = 1\); then \(x - y = 6\).', [
        ('1', 'الخطأ', r'The proof only checks two examples. This is not a proof.', [('أمثلة بأرقام ما تثبت «لكل». لازم حروف.', None)]),
        ('2', 'الصح', r'Case 1. \(x = 2a\), \(y = 2b\): \(x - y = 2(a - b)\). Case 2. \(x = 2a + 1\), \(y = 2b + 1\): \(x - y = 2(a - b)\). So \(x - y\) is even.', [])]) +
    exm('مثال 12', R + r'If \(m\) is even and \(n\) is odd, then \(3m + 5n\) is odd. Proposed proof: \(m = 2k\) and \(n = 2k + 1\). So \(3m + 5n = 16k + 5 = 2(8k + 2) + 1\).', [
        ('1', 'الخطأ', r'The proof uses the same \(k\) for \(m\) and \(n\), so it only covers \(n = m + 1\).',
         [('نفس الحرف يعني ربطنا العددين ببعض، والسؤال عن أي زوجي وأي فردي.', None)]),
        ('2', 'الصح', r'Let \(m = 2a\) and \(n = 2b + 1\), where \(a, b \in \mathbb{Z}\). Then \(3m + 5n = 6a + 10b + 5 = 2(3a + 5b + 2) + 1\), which is odd.', [])]) +
    mine('q-e5', 'نهائي 1447 · درجتين', r'Evaluate the proposed proof of the following result: “If \(x\) and \(y\) are even numbers, then \(x + y\) is even.” Proof: Take the even numbers \(x = 2k\) and \(y = 2k\) for some integer \(k\). Observe that \(x + y = 2k + 2k = 4k = 2(2k)\). Since \(2k\) is an integer, \(x + y\) is even.', 's-e5'))

A.append(ablock('تمرين 5 · نهائي 1447: قيّم البرهان', 's-e5', 'q-e5', rows([
    ('1', 'الخطأ', r'The proof is not correct: it takes \(x = y = 2k\), while \(x\) and \(y\) must be arbitrary even integers.',
     [('نفس الحرف للعددين يعني فرض إنهم متساويين. والسؤال عن أي عددين زوجيين.', None)]),
    ('2', 'الصح', r'Let \(x = 2a\) and \(y = 2b\), where \(a, b \in \mathbb{Z}\). Then \(x + y = 2a + 2b = 2(a + b)\). Since \(a + b \in \mathbb{Z}\), \(x + y\) is even.', [])])))


# ======================= lesson 6: 4.1 divisibility =======================
L6 = (head('l6', 'الدرس 6: القسمة', tag('past', 'ميد 1447') + tag('sol', '4.1')) +
    M([
        ('1. التعريف', [('«يقسم»: الثاني يساوي الأول ضرب عدد صحيح.', r'\(a \mid b \iff b = ac\) for some \(c \in \mathbb{Z}\)')]),
        ('2. الخطوات', [
            ('كل «يقسم» في الشرط اكتبها مساواة بحرف جديد.', r'\(a \mid b\ \Rightarrow\ b = ax\)'),
            ('عوّض، وطلّع العدد اللي يقسم عامل مشترك.', r'\(c = (ax)y = a(xy)\)'),
            ('لو «ما يقسم» في الشرط: اقلب بعكس النقيض.', r'\(5 \nmid \ldots\ \to\ 5 \mid \ldots\)'),
            ('«ما يقسمه ثلاثة» يعني الباقي واحد أو اثنين: حالتين.', r'\(x = 3p + 1\) or \(x = 3p + 2\)')])]) +
    exm('مثال 1', R + r'Let \(a, b, c \in \mathbb{Z}\) with \(a \ne 0\) and \(b \ne 0\). If \(a \mid b\) and \(b \mid c\), then \(a \mid c\).', [
        ('1', 'الفرض', r'Assume that \(a \mid b\) and \(b \mid c\). Then \(b = ax\) and \(c = by\), where \(x, y \in \mathbb{Z}\).', []),
        ('2', 'نعوّض', r'Therefore, \(c = by = (ax)y = a(xy)\). Since \(xy\) is an integer, \(a \mid c\).', [('نعوّض الأولى في الثانية، ونطلّع العدد الأول.', None)])]) +
    exm('مثال 2', R + r'Let \(x \in \mathbb{Z}\). If \(2 \mid (x^2 - 1)\), then \(4 \mid (x^2 - 1)\).', [
        ('1', 'فردي', r'Assume that \(2 \mid (x^2 - 1)\). So \(x^2 - 1 = 2y\), and \(x^2 = 2y + 1\) is odd. It follows that \(x\) is odd, so \(x = 2z + 1\) for some integer \(z\).',
         [('المربع فردي، فالعدد نفسه فردي، من نظرية المربع في الدرس 3.', None)]),
        ('2', 'نعوّض', r'Then \(x^2 - 1 = (2z + 1)^2 - 1 = 4z^2 + 4z = 4(z^2 + z)\). Since \(z^2 + z \in \mathbb{Z}\), \(4 \mid (x^2 - 1)\).', [])]) +
    exm('مثال 3', NOTE47, R + r'Let \(n \in \mathbb{Z}\). If \(5 \nmid (n^2 + 4)\), then \(5 \nmid (n - 1)\) and \(5 \nmid (n + 1)\).', [
        ('1', 'نقلب', k1(r'Assume that \(5 \mid (n - 1)\) or \(5 \mid (n + 1)\).') + ' We consider these two cases.',
         [('عكس النقيض: عكس «ما يقسم وما يقسم» هو «يقسم أو يقسم». وفيه «أو»، فحالتين.', None)]),
        ('2', 'حالة 1', r'Case 1. \(5 \mid (n - 1)\). Then \(n = 5a + 1\), so \(n^2 + 4 = 25a^2 + 10a + 5 = 5(5a^2 + 2a + 1)\).',
         [('الواحد وأربعة تطلع خمسة، فنطلّع الخمسة.', r'\((5a + 1)^2 + 4\)')]),
        ('3', 'حالة 2', r'Case 2. \(5 \mid (n + 1)\). Then \(n = 5b - 1\), so \(n^2 + 4 = 25b^2 - 10b + 5 = 5(5b^2 - 2b + 1)\). In both cases, \(5 \mid (n^2 + 4)\).', [])]) +
    exm('مثال 4', R + r'Let \(x, y \in \mathbb{Z}\). Then \(3 \mid xy\) if and only if \(3 \mid x\) or \(3 \mid y\).', [
        ('1', 'اتجاه 1', r'Assume that \(3 \mid x\) or \(3 \mid y\). Without loss of generality, \(x = 3z\). Then \(xy = 3(zy)\), so \(3 \mid xy\).', []),
        ('2', 'العكس', r'For the converse, assume that \(3 \nmid x\) and \(3 \nmid y\). Then \(x = 3p + 1\) or \(3p + 2\), and \(y = 3q + 1\) or \(3q + 2\): four cases. Case 1: \(xy = (3p + 1)(3q + 1) = 3(3pq + p + q) + 1\), so \(3 \nmid xy\). The other cases are similar.',
         [('بعكس النقيض. وكل عدد له حالتين، فالمجموع أربع حالات، وكلها نفس الطريقة.', None)])]) +
    mine('q-e6', 'تمرين 6', r'Let \(n \in \mathbb{Z}\). Prove that if \(3 \nmid (n^2 + 2)\), then \(3 \mid n\).', 's-e6'))

A.append(ablock('تمرين 6 · القسمة بعكس النقيض', 's-e6', 'q-e6', rows([
    ('1', 'نقلب', r'Assume that \(3 \nmid n\). Then \(n = 3q + 1\) or \(n = 3q + 2\) for some integer \(q\).',
     [('عكس النقيض: عكس «يقسم» هو «ما يقسم»، والباقي واحد أو اثنين: حالتين.', None)]),
    ('2', 'حالة 1', r'Case 1. \(n = 3q + 1\). Then \(n^2 + 2 = 9q^2 + 6q + 3 = 3(3q^2 + 2q + 1)\).', [('واحد واثنين تطلع ثلاثة، فنطلّع الثلاثة.', None)]),
    ('3', 'حالة 2', r'Case 2. \(n = 3q + 2\). Then \(n^2 + 2 = 9q^2 + 12q + 6 = 3(3q^2 + 4q + 2)\). In both cases, \(3 \mid (n^2 + 2)\).', [])])))


# ======================= lesson 7: 4.2 congruence =======================
L7 = (head('l7', 'الدرس 7: التطابق', tag('sol', '4.2')) +
    M([
        ('1. التعريف', [
            ('العددين متطابقين لو الفرق بينهم يقبل القسمة على العدد.', r'\(a \equiv b \pmod{n} \iff n \mid (a - b)\)'),
            ('أمثلة: الفرق 15 يقبل القسمة على 3، والفرق 10 ما يقبل القسمة على 6.', r'\(17 \equiv 2 \pmod 3,\ \ 14 \not\equiv 4 \pmod 6\)')]),
        ('2. الخطوات', [
            ('حوّل كل تطابق في الشرط إلى فرق يساوي العدد ضرب حرف جديد.', r'\(a - b = nx,\ \ c - d = ny\)'),
            ('في الجمع: اجمع المعادلتين. وفي الضرب: اكتب كل عدد لحاله، واضرب.', r'\(a = b + nx,\ \ c = d + ny\)'),
            ('طلّع العدد عامل مشترك، وارجع للتطابق.', r'\(ac - bd = n(\ldots)\)')])]) +
    exm('مثال 5', R + r'Let \(a, b, c, d, n \in \mathbb{Z}\), \(n \ge 2\). If \(a \equiv b \pmod{n}\) and \(c \equiv d \pmod{n}\), then \(a + c \equiv b + d \pmod{n}\).', [
        ('1', 'الفرض', r'Assume that \(a \equiv b \pmod{n}\) and \(c \equiv d \pmod{n}\). Then \(a - b = nx\) and \(c - d = ny\) for some integers \(x\) and \(y\).', []),
        ('2', 'نجمع', r'Adding these two equations, \((a + c) - (b + d) = nx + ny = n(x + y)\). Since \(x + y\) is an integer, \(n \mid [(a + c) - (b + d)]\). Hence, \(a + c \equiv b + d \pmod{n}\).',
         [('نرتّب: الأعداد اللي على اليسار مع بعض، واللي على اليمين مع بعض.', None)])]) +
    exm('مثال 6', R + r'With the same assumptions, \(ac \equiv bd \pmod{n}\).', [
        ('1', 'الفرض', r'Then \(a - b = nx\) and \(c - d = ny\), where \(x, y \in \mathbb{Z}\). Thus, \(a = b + nx\) and \(c = d + ny\).',
         [('في الضرب نكتب كل عدد لحاله، عشان نضربهم.', None)]),
        ('2', 'نضرب', r'So \(ac = (b + nx)(d + ny) = bd + dnx + bny + n^2xy = bd + n(dx + by + nxy)\). Thus \(ac - bd = n(dx + by + nxy)\), and \(ac \equiv bd \pmod{n}\).',
         [('نفك القوسين. وكل حد غير الأول فيه العدد، فنطلّعه.', None)])]) +
    mine('q-e7', 'تمرين 7', r'Let \(a, b, n \in \mathbb{Z}\), \(n \ge 2\). Prove that if \(a \equiv b \pmod{n}\), then \(a^2 \equiv b^2 \pmod{n}\).', 's-e7'))

A.append(ablock('تمرين 7 · التطابق', 's-e7', 'q-e7', rows([
    ('1', 'الفرض', r'Assume that \(a \equiv b \pmod{n}\). Then \(a - b = nx\) for some integer \(x\).', []),
    ('2', 'نحلّل', r'So \(a^2 - b^2 = (a - b)(a + b) = nx(a + b) = n[x(a + b)]\). Since \(x(a + b) \in \mathbb{Z}\), \(n \mid (a^2 - b^2)\). Hence, \(a^2 \equiv b^2 \pmod{n}\).',
     [('التريك: فرق مربعين يتحلل لقوسين، وواحد منهم هو الفرق اللي عندنا.', r'\(a^2 - b^2 = (a - b)(a + b)\)')])])))

# ======================= lesson 8: 4.3 real numbers =======================
L8 = (head('l8', 'الدرس 8: الأعداد الحقيقية', tag('sol', 'السلايدات'), first=False) +
    M([
        ('1. حقائق تحتاجها', [('المربع، وأي أس زوجي، ما يطلع سالب. والسالب أس فردي يظل سالب.', r'\(a^2 \ge 0,\ \ a \lt 0 \Rightarrow a^3 \lt 0\)')]),
        ('2. حاصل ضرب يساوي صفر', [('حالتين: الأول صفر، أو مو صفر فنضرب في مقلوبه.', r'\(xy = 0 \Rightarrow x = 0\) or \(y = 0\)')]),
        ('3. معادلة تكعيبية', [('حلّل بالتجميع: طلّع عامل مشترك من كل حدين، ويطلع قوس مشترك.', r'\(x^2(x - 7) + 3(x - 7)\)')])]) +
    exm('مثال 7', R + r'Let \(x, y \in \mathbb{R}\). If \(xy = 0\), then \(x = 0\) or \(y = 0\).', [
        ('1', 'حالة 1', r'Assume that \(xy = 0\). Case 1. \(x = 0\). Then we have the desired conclusion.', []),
        ('2', 'حالة 2', r'Case 2. \(x \ne 0\). Multiplying \(xy = 0\) by \(\frac{1}{x}\), we obtain \(\frac{1}{x}(xy) = 0\). Since \(\frac{1}{x}(xy) = (\frac{1}{x}x)y = y\), it follows that \(y = 0\).',
         [('نقدر نضرب في المقلوب لأن العدد مو صفر. والعدد ضرب مقلوبه يساوي واحد.', None)])]) +
    exm('مثال 8', R + r'Let \(x \in \mathbb{R}\). If \(x^3 - 7x^2 + 3x - 21 = 0\), then \(x = 7\).', [
        ('1', 'نحلّل', r'Observe that \(x^3 - 7x^2 + 3x - 21 = x^2(x - 7) + 3(x - 7) = (x^2 + 3)(x - 7) = 0\).',
         [('التريك: من أول حدين نطلّع مربع العدد، ومن آخر حدين ثلاثة، فيطلع نفس القوس.', None)]),
        ('2', 'الختام', r'Therefore, \(x - 7 = 0\) or \(x^2 + 3 = 0\). Since \(x^2 + 3 \ne 0\), it follows that \(x = 7\).',
         [('مربع العدد وزايد ثلاثة موجب دايماً، فما يصير صفر.', r'\(x^2 + 3 \ge 3\)')])]) +
    mine('q-e8', 'تمرين 8', r'Let \(x \in \mathbb{R}\). Prove that if \(x^3 + 2x^2 + 5x + 10 = 0\), then \(x = -2\).', 's-e8'))

A.append(ablock('تمرين 8 · الأعداد الحقيقية', 's-e8', 'q-e8', rows([
    ('1', 'نحلّل', r'Observe that \(x^3 + 2x^2 + 5x + 10 = x^2(x + 2) + 5(x + 2) = (x^2 + 5)(x + 2) = 0\).',
     [('نفس تريك مثال 8: من أول حدين مربع العدد، ومن آخر حدين خمسة.', None)]),
    ('2', 'الختام', r'So \(x + 2 = 0\) or \(x^2 + 5 = 0\). Since \(x^2 + 5 \ne 0\), it follows that \(x = -2\).', [])])))


# ======================= lesson 9: 4.4 to 4.6 sets =======================
L9 = (head('l9', 'الدرس 9: المجموعات', tag('past', 'ميد 1447') + tag('sol', '4.4 إلى 4.6')) +
    M([
        ('1. «مجموعة جزء من مجموعة»', [('خذ عنصر من الأولى، وأثبت إنه في الثانية.', r'Let \(x \in A\). … Thus \(x \in B\).')]),
        ('2. «مجموعتين متساويتين»', [('اتجاهين: كل وحدة جزء من الثانية.', r'\(A \subseteq B\) and \(B \subseteq A\)')]),
        ('3. حاصل الضرب الديكارتي', [('العنصر زوج: الأول من المجموعة الأولى، والثاني من الثانية.', r'\((x, y) \in A \times B \iff x \in A,\ y \in B\)')])]) +
    exm('مثال 9', R + r'For every two sets \(A\) and \(B\), \(A - B = A \cap \overline{B}\).', [
        ('1', 'الاتجاه 1', r'Let \(x \in A - B\). Then \(x \in A\) and \(x \notin B\), so \(x \in \overline{B}\). Therefore, \(x \in A \cap \overline{B}\). Hence, \(A - B \subseteq A \cap \overline{B}\).',
         [('الفرق يعني في الأولى ومو في الثانية. و«مو في الثانية» يعني في مكمّلتها.', None)]),
        ('2', 'الاتجاه 2', r'Let \(y \in A \cap \overline{B}\). Then \(y \in A\) and \(y \in \overline{B}\), so \(y \notin B\). Thus, \(y \in A - B\). Hence, \(A \cap \overline{B} \subseteq A - B\).', [])]) +
    exm('مثال 10', R + r'Let \(A\) and \(B\) be sets. Then \(A \cup B = A\) if and only if \(B \subseteq A\).', [
        ('1', 'اتجاه 1', r'(By contrapositive.) Assume that \(B \not\subseteq A\). Then there is \(x \in B\) with \(x \notin A\). Since \(x \in B\), \(x \in A \cup B\). But \(x \notin A\), so \(A \cup B \ne A\).',
         [('عكس «جزء من» هو: فيه عنصر في الأولى مو في الثانية.', None)]),
        ('2', 'اتجاه 2', r'Assume that \(B \subseteq A\). Clearly, \(A \subseteq A \cup B\). Let \(y \in A \cup B\). Then \(y \in A\) or \(y \in B\). If \(y \in B\), then \(y \in A\), since \(B \subseteq A\). So \(A \cup B \subseteq A\), and \(A \cup B = A\).',
         [('التساوي اتجاهين، والأول واضح. والثاني فيه «أو»، فحالتين.', None)])]) +
    exm('مثال 11', NOTE47, R + r'For sets \(A\), \(B\) and \(C\), \(A \times (B \cup C) = (A \times B) \cup (A \times C)\).', [
        ('1', 'الاتجاه 1', r'Let \((x, y) \in A \times (B \cup C)\). Then \(x \in A\) and \(y \in B \cup C\). Thus, \(y \in B\) or \(y \in C\), say the former. Then \((x, y) \in A \times B\), and so \((x, y) \in (A \times B) \cup (A \times C)\).',
         [('«نقول الأولى»: الحالتين نفس الشي، فنحلّ وحدة.', None)]),
        ('2', 'الاتجاه 2', r'Let \((x, y) \in (A \times B) \cup (A \times C)\). Then \((x, y) \in A \times B\) or \((x, y) \in A \times C\), say the former. Then \(x \in A\) and \(y \in B \subseteq B \cup C\). Hence, \((x, y) \in A \times (B \cup C)\).', [])]) +
    mine('q-e9', 'تمرين 9', r'Prove that for sets \(A\), \(B\) and \(C\), \(A \times (B \cap C) = (A \times B) \cap (A \times C)\).', 's-e9'))

A.append(ablock('تمرين 9 · المجموعات', 's-e9', 'q-e9', rows([
    ('1', 'الاتجاه 1', r'Let \((x, y) \in A \times (B \cap C)\). Then \(x \in A\), \(y \in B\) and \(y \in C\). So \((x, y) \in A \times B\) and \((x, y) \in A \times C\). Thus, \((x, y) \in (A \times B) \cap (A \times C)\).',
     [('هنا «و» مو «أو»، فما فيه حالات.', None)]),
    ('2', 'الاتجاه 2', r'Let \((x, y) \in (A \times B) \cap (A \times C)\). Then \(x \in A\), \(y \in B\) and \(y \in C\). So \(y \in B \cap C\), and \((x, y) \in A \times (B \cap C)\).', []),
    ('3', 'الختام', r'Hence, \(A \times (B \cap C) = (A \times B) \cap (A \times C)\).', [])])))


LESSONS = [(1, '3.1', True, L1), (2, '3.2', False, L2), (3, '3.3', False, L3), (4, '3.4', True, L4), (5, '3.5', True, L5),
           (6, '4.1', True, L6), (7, '4.2', False, L7), (8, 'السلايدات', False, L8), (9, '4.4 إلى 4.6', True, L9)]
ITEMS = []
for n, sec, exam, seq in LESSONS:
    seq = list(seq)
    assert seq[0]['k'] == 'title' and seq[1]['k'] == 'method'
    ITEMS.append({'k': 'head', 'lesson': n, 'sec': sec, 'exam': exam, 'html': seq[0]['html'] + seq[1]['html']})
    for it in seq[2:]:
        it = dict(it); it['lesson'] = n; it['sec'] = sec; it['exam'] = exam
        ITEMS.append(it)
with open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'items.json'), 'w', encoding='utf-8') as f:
    json.dump(ITEMS, f, ensure_ascii=False)
print('items:', len(ITEMS))
save_ans('1_ex', A)
