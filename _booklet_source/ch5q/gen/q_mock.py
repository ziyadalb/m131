# Quick edition, chapter 5: one mock exam in the November format (16 marks) plus a spare question.
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from h5 import *
from qh import twins, k1, rows, ar_ok, ablock, save_ans

UQ = 'الوحدة 6 · الاختبار التجريبي'

def score():
    head = '<tr><th>الفقرة</th><th>النوع</th><th>الدرجة</th><th>لو نقصت، ارجع لـ</th></tr>'
    data = [('1.1', 'مثال مضاد', '3', 'p-ce'), ('1.2', 'ما فيه أصغر عدد', '3', 'p-ns'), ('1.3', 'الجذر غير نسبي', '4', 'p-qrt'),
            ('2', 'ثلاث طرق', '6', 'p-q3'), ('الإضافي', 'ما يوجد', 'احتياط', 'p-ex')]
    body = ''.join('<tr><td>' + a + '</td><td>' + ar_ok(b) + '</td><td>' + c + '</td><td>' + ref(d) + '</td></tr>' for a, b, c, d in data)
    return '  <h3>صحّح نفسك</h3>\n  <table class="t">' + head + body + '<tr><th colspan="2">المجموع</th><th>16</th><th></th></tr></table>\n'

P = []
P.append(page('p-mock', UQ, 'top', 'اختبار تجريبي بشكل ميد نوفمبر' + tag('past', '16 درجة') + tag('sol', '35 دقيقة'),
    idea(ar_ok('حلّه كأنك في الاختبار: شغّل مؤقت 35 دقيقة، واكتب البراهين كاملة على ورقة، بدون ما تطالع الشرح. '
               'بعدها اضغط «الحل» عند كل فقرة وصحّح نفسك. كل فقرة توأم سؤال جا قبل.', 'idea')) +
    twins([('q-m11', '1.1 · 3 درجات', r'<b>Question 1: (3+3+4)</b> Prove or disprove the following. 1. For every odd positive integer \(n\), \(3 \mid (n^2 + 2)\).', 's-m11'),
           ('q-m12', '1.2 · 3 درجات', r'2. There is no smallest positive rational number.', 's-m12'),
           ('q-m13', '1.3 · 4 درجات', r'3. The real number \(\sqrt{5}\) is irrational.', 's-m13'),
           ('q-m2', '2 · 6 درجات', r'<b>Question 2: (2+2+2)</b> Prove that if \(n\) is an odd integer, then \(3n + 5\) is even by 1. a direct proof. 2. a proof by contrapositive. 3. a proof by contradiction.', 's-m2'),
           ('q-m3', 'إضافي · احتياط', r'<b>Extra.</b> Disprove: There exists an even integer \(n\) such that \(n^2 + 3n + 1\) is even.', 's-m3')],
          'الورقة') +
    score(), style='gap:2.4mm'))

A = []
A.append(ablock('الاختبار · 1.1', 's-m11', 'q-m11', rows([
    ('1', 'نجرّب', 'The statement is false.',
     [('الفخ: العدد 1 يعطي 3، و 3 تقسم 3. بس العدد 3 يعطي 11.', r'\(1 + 2 = 3,\ \ 9 + 2 = 11\)')]),
    ('2', 'المثال', k1(r'Let \(n = 3\).') + r' Then \(n\) is odd and \(n^2 + 2 = 11\), but \(3 \nmid 11\). So \(n = 3\) is a counterexample.', [])])))

A.append(ablock('الاختبار · 1.2', 's-m12', 'q-m12', rows([
    ('1', 'نفرض', r'Assume, to the contrary, that \(r\) is the smallest positive rational number. Then \(r = \frac{a}{b}\), where \(a, b \in \mathbb{Z}\), \(b \ne 0\).', []),
    ('2', 'النص', r'Since \(0 \lt \frac{r}{2} \lt r\) and \(\frac{r}{2} = \frac{a}{2b}\) is rational, \(\frac{r}{2}\) is a smaller positive rational number, a contradiction.',
     [('نفس سؤال نوفمبر، وزيادة سطر إن النص نسبي: بسطه ومقامه أعداد صحيحة.', r'\(\frac{r}{2} = \frac{a}{2b}\)')])])))

A.append(ablock('الاختبار · 1.3', 's-m13', 'q-m13', rows([
    ('1', 'نفرض', r'Assume, to the contrary, that \(\sqrt{5}\) is rational. Then \(\sqrt{5} = \frac{a}{b}\), \(a, b \in \mathbb{Z}\), \(b \ne 0\), \(\frac{a}{b}\) in lowest terms.', []),
    ('2', 'نربّع', r'Squaring, \(a^2 = 5b^2\). Thus \(5 \mid a^2\). Since 5 is prime, \(5 \mid a\).',
     [('نفس السلسلة، و«زوجي» صارت «يقسمه 5». والخمسة أولي، فلو قسم المربع يقسم العدد نفسه.', None)]),
    ('3', 'نعوّض', r'So \(a = 5c\), \(c \in \mathbb{Z}\). Then \(25c^2 = 5b^2\), so \(b^2 = 5c^2\). Thus \(5 \mid b^2\), and so \(5 \mid b\).', []),
    ('4', 'تناقض', r'Hence 5 divides both \(a\) and \(b\), contradicting that \(\frac{a}{b}\) is in lowest terms.', [])])))

A.append(ablock('الاختبار · 2', 's-m2', 'q-m2', rows([
    ('(1)', 'مباشر', k1(r'Assume \(n\) is odd.') + r' Then \(n = 2k + 1\), \(k \in \mathbb{Z}\). So \(3n + 5 = 6k + 8 = 2(3k + 4)\), where \(3k + 4 \in \mathbb{Z}\). Hence \(3n + 5\) is even.',
     [('نعوّض: ثلاثة في الفردي، وزايد خمسة. والمطلوب زوجي، فنطلّع 2 بس.', r'\(3(2k + 1) + 5 = 6k + 8\)')]),
    ('(2)', 'عكس النقيض', k1(r'Assume \(3n + 5\) is odd.') + r' Then \(3n + 5 = 2k + 1\), \(k \in \mathbb{Z}\). So \(n = (3n + 5) - 2n - 5 = 2k - 2n - 4 = 2(k - n - 2)\), where \(k - n - 2 \in \mathbb{Z}\). Hence \(n\) is even.',
     [('نفس التريك: نشيل ضعفين من العدد (المعامل ناقص واحد)، ونشيل الخمسة.', r'\(n = (3n + 5) - 2n - 5\)')]),
    ('(3)', 'تناقض', k1(r'Assume, to the contrary, that \(n\) is odd and \(3n + 5\) is odd.') + r' Then \(n = 2a + 1\), \(3n + 5 = 2b + 1\), \(a, b \in \mathbb{Z}\). So \(6a + 8 = 2b + 1\), and \(7 = 2(b - 3a)\). Thus 7 is even, a contradiction.',
     [('نعوّض، ونجمع الحروف في طرف والأرقام في طرف: ثمانية ناقص واحد تطلع سبعة.', r'\(7 = 2b - 6a\)')])])))

A.append(ablock('الاختبار · الإضافي', 's-m3', 'q-m3', rows([
    ('1', 'كل عدد', r'Let \(n\) be even. Then \(n = 2k\), \(k \in \mathbb{Z}\), and \(n^2 + 3n + 1 = 4k^2 + 6k + 1 = 2(2k^2 + 3k) + 1\), which is odd.',
     [('«يوجد» غلط، فنثبتها لكل زوجي: ناخذ أي زوجي ونوري إن التعبير فردي.', None)]),
    ('2', 'الختام', r'So \(n^2 + 3n + 1\) is odd for every even integer \(n\), and the statement is false.', [])])))

save('f_mock.html', P)
save_ans('6_mock', A)
