# Quick edition, chapter 6: one mock exam in the format of the November and 1447 midterms, plus a spare question.
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from h5 import *
from qh import twins, k1, rows, ar_ok, ablock, save_ans

UQ = 'الوحدة 5 · الاختبار التجريبي'

def score():
    head = '<tr><th>الفقرة</th><th>النوع</th><th>الدرجة</th><th>لو نقصت، ارجع لـ</th></tr>'
    data = [('1.4', 'مجموع بالاستقراء', '4', 'p-u2'), ('1.5', 'قسمة بالاستقراء', '3', 'p-u3'), ('1.6', 'برهان المبدأ', '3', 'p-u1'),
            ('3', 'متتابعة بالقوي', '5', 'p-u4'), ('الإضافي', 'متباينة من عدد معيّن', 'احتياط', 'p-u3b')]
    body = ''.join('<tr><td>' + a + '</td><td>' + ar_ok(b) + '</td><td>' + c + '</td><td>' + ref(d) + '</td></tr>' for a, b, c, d in data)
    return '  <h3>صحّح نفسك</h3>\n  <table class="t">' + head + body + '<tr><th colspan="2">المجموع</th><th>15</th><th></th></tr></table>\n'

P = []
P.append(page('p-mock', UQ, 'top', 'اختبار تجريبي بشكل ميد 1447 ونوفمبر' + tag('past', '15 درجة') + tag('sol', '35 دقيقة'),
    idea(ar_ok('حلّه كأنك في الاختبار: شغّل مؤقت 35 دقيقة، واكتب البراهين كاملة على ورقة، بدون ما تطالع الشرح. '
               'بعدها اضغط «الحل» عند كل فقرة وصحّح نفسك. كل فقرة توأم سؤال جا قبل، أو مثال من السلايدات.', 'idea')) +
    twins([('q-m14', '1.4 · 4 درجات', r'<b>Question 1.</b> Prove or disprove the following. 4. For every positive integer \(n\), \(1 + 4 + 7 + \cdots + (3n - 2) = \frac{n(3n-1)}{2}\).', 's-m14'),
           ('q-m15', '1.5 · 3 درجات', r'5. For every positive integer \(n\), \(4 \mid (5^n - 1)\).', 's-m15'),
           ('q-m16', '1.6 · 3 درجات', r'6. For each positive integer \(n\), let \(P(n)\) be a statement. If (1) \(P(1)\) is true and (2) the implication: \(P(k) \Rightarrow P(k+1)\), is true for every positive integer \(k\), then \(P(n)\) is true for every positive integer \(n\).', 's-m16'),
           ('q-m3', '3 · 5 درجات', r'<b>Question 3: (1+4)</b> A sequence \(\{a_n\}\) is defined recursively by \(a_1 = 1\), \(a_2 = 5\), and \(a_n = 2a_{n-1} - a_{n-2}\) for \(n \ge 3\). 1. Find \(a_3\) and \(a_4\). 2. Use the Strong Principle of Mathematical Induction to prove that \(a_n = 4n - 3\) for every positive integer \(n\).', 's-m3'),
           ('q-mx', 'إضافي · احتياط', r'<b>Extra.</b> Prove that \(2^n \gt 2n + 1\) for every integer \(n \ge 3\).', 's-mx')],
          'الورقة') +
    score(), style='gap:2.4mm'))

A = []
A.append(ablock('الاختبار · 1.4', 's-m14', 'q-m14', rows([
    ('1', 'الأساس', r'The statement is true. We proceed by induction. Since \(1 = \frac{1 \cdot 2}{2}\), the formula holds for \(n = 1\).', []),
    ('2', 'الفرض', r'Assume that \(1 + 4 + \cdots + (3k - 2) = \frac{k(3k-1)}{2}\) for a positive integer \(k\).', []),
    ('3', 'المطلوب', r'We show that \(1 + 4 + \cdots + (3k + 1) = \frac{(k+1)(3k+2)}{2}\).',
     [('آخر حد: ثلاثة في العدد اللي بعده ناقص اثنين. وفي اليمين: ثلاثة في العدد اللي بعده ناقص واحد.', r'\(3(k+1) - 2 = 3k + 1,\ \ 3(k+1) - 1 = 3k + 2\)')]),
    ('4', 'الخطوة', r'Observe that \(1 + 4 + \cdots + (3k+1) = \big[1 + 4 + \cdots + (3k-2)\big] + (3k + 1) = \frac{k(3k-1)}{2} + (3k + 1) = \frac{3k^2 + 5k + 2}{2} = \frac{(k+1)(3k+2)}{2}\).',
     [('نفصل آخر حد ونعوّض الفرض، ونوحّد المقام، ونجمع، ونحلّل البسط.', r'\(3k^2 - k + 6k + 2 = (k+1)(3k+2)\)')]),
    ('5', 'الختام', r'By the Principle of Mathematical Induction, the formula holds for every positive integer \(n\).', [])])))

A.append(ablock('الاختبار · 1.5', 's-m15', 'q-m15', rows([
    ('1', 'الأساس', r'The statement is true. We proceed by induction. Since \(5^1 - 1 = 4\) and \(4 \mid 4\), it is true for \(n = 1\).', []),
    ('2', 'الفرض', r'Assume that \(4 \mid (5^k - 1)\) for a positive integer \(k\). Then \(5^k - 1 = 4x\) for some integer \(x\), so \(5^k = 4x + 1\).', []),
    ('3', 'المطلوب', r'We show that \(4 \mid (5^{k+1} - 1)\).', []),
    ('4', 'الخطوة', r'Observe that \(5^{k+1} - 1 = 5 \cdot 5^k - 1 = 5(4x + 1) - 1 = 20x + 4 = 4(5x + 1)\).',
     [('نفس خطوات القسمة: نفصل الأس، ونعوّض، وخمسة ناقص واحد تطلع أربعة.', r'\(5 - 1 = 4\)')]),
    ('5', 'الختام', r'Since \(5x + 1 \in \mathbb{Z}\), \(4 \mid (5^{k+1} - 1)\). By the Principle of Mathematical Induction, \(4 \mid (5^n - 1)\) for every positive integer \(n\).', [])])))

A.append(ablock('الاختبار · 1.6', 's-m16', 'q-m16', rows([
    ('1', 'نفرض', r'Assume, to the contrary, that the theorem is false. Then (1) and (2) are satisfied but there exist positive integers \(n\) for which \(P(n)\) is false.', []),
    ('2', 'المجموعة', r'Let \(S = \{n \in \mathbb{N} : P(n) \text{ is false}\}\). Since \(S\) is a nonempty subset of \(\mathbb{N}\), by the Well-Ordering Principle \(S\) contains a least element \(s\).', []),
    ('3', 'مو 1', r'Since \(P(1)\) is true, \(1 \notin S\). Thus, \(s \ge 2\) and \(s - 1 \in \mathbb{N}\).', []),
    ('4', 'تناقض', r'Therefore, \(s - 1 \notin S\), so \(P(s-1)\) is true. By (2), \(P(s)\) is true, and so \(s \notin S\). This contradicts that \(s \in S\).',
     [('نفس الأسطر الست في الدرس 1، بس مجموعة في أربع.', None)])])))

A.append(ablock('الاختبار · 3', 's-m3', 'q-m3', rows([
    ('(1)', 'أوجد', r'\(a_3 = 2a_2 - a_1 = 2 \cdot 5 - 1 = 9\) and \(a_4 = 2a_3 - a_2 = 2 \cdot 9 - 5 = 13\).', []),
    ('1', 'الأساس', r'We proceed by induction. Since \(a_1 = 4 \cdot 1 - 3 = 1\), the formula holds for \(n = 1\).', []),
    ('2', 'الفرض', r'Assume for an arbitrary positive integer \(k\) that \(a_i = 4i - 3\) for all integers \(i\) with \(1 \le i \le k\).', []),
    ('3', 'المطلوب', r'We show that \(a_{k+1} = 4(k+1) - 3 = 4k + 1\).', []),
    ('4', 'الواحد', r'If \(k = 1\), then \(a_{k+1} = a_2 = 5 = 4 \cdot 1 + 1\).', []),
    ('5', 'الخطوة', r'So assume that \(k \ge 2\). Since \(k + 1 \ge 3\), \(a_{k+1} = 2a_k - a_{k-1} = 2(4k - 3) - (4k - 7) = 4k + 1\).',
     [('نفس سؤال نوفمبر، بس الصيغة تغيرت. والحد اللي قبل: أربعة في العدد اللي قبل ناقص ثلاثة.', r'\(4(k-1) - 3 = 4k - 7\)')]),
    ('6', 'الختام', r'By the Strong Principle of Mathematical Induction, \(a_n = 4n - 3\) for every positive integer \(n\).', [])])))

A.append(ablock('الاختبار · الإضافي', 's-mx', 'q-mx', rows([
    ('1', 'الأساس', r'We proceed by induction. Since \(2^3 = 8 \gt 7 = 2 \cdot 3 + 1\), the inequality holds for \(n = 3\).', []),
    ('2', 'الفرض', r'Assume that \(2^k \gt 2k + 1\), where \(k \ge 3\).', []),
    ('3', 'المطلوب', r'We show that \(2^{k+1} \gt 2(k+1) + 1 = 2k + 3\).', []),
    ('4', 'الخطوة', r'Observe that \(2^{k+1} = 2 \cdot 2^k \gt 2(2k + 1) = 4k + 2 = (2k + 3) + (2k - 1) \gt 2k + 3\).',
     [('بعد الفرض نكتب الناتج الهدف وزايد الباقي، والباقي موجب لأن الحرف ثلاثة أو أكبر.', r'\(2k - 1 \gt 0\)')]),
    ('5', 'الختام', r'By the Principle of Mathematical Induction, \(2^n \gt 2n + 1\) for every integer \(n \ge 3\).', [])])))

save('f_mock.html', P)
save_ans('5_mock', A)
