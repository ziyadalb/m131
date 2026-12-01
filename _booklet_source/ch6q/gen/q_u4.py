# Quick edition, chapter 6, lesson 4: the strong principle (sequences, and the rest of 6.3).
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from h5 import *
from qh import twins, k1, rows, ar_ok, faq, ablock, save_ans, method

UQ = 'الوحدة 4 · الاستقراء القوي · 6.3'
SOLT = 'الحل: السطر الإنجليزي هو اللي تكتبه، وتحته كيف وليش'

METHOD = method([
    ('1. «أوجد أول حدود»', [('عوّض في القانون: الحد الثالث من الأول والثاني، والرابع من الثاني والثالث.', r'\(a_3 = 2a_2 - a_1 = 5\)')]),
    ('2. «برهن الصيغة» بالاستقراء القوي', [
        ('الفرض: الصيغة صح لكل عدد من الواحد إلى الحرف الجديد، مو للحرف بس.', r'\(a_i = 2i - 1\) for \(1 \le i \le k\)'),
        ('حالة الواحد: المطلوب يصير الحد الثاني، وهو معطى. تحقق منه لحاله.', r'\(k = 1:\ a_2 = 3\)'),
        ('غير كذا: استخدم القانون، وعوّض الفرض مرتين، عند الحرف واللي قبله.', r'\(a_{k+1} = 2a_k - a_{k-1}\)'),
        ('الختام: اكتب «القوي» في اسم المبدأ.', r'By the Strong Principle of Mathematical Induction')]),
    ('3. «خمّن صيغة وبرهنها»', [('احسب أول أربع حدود، وشوف النمط، وبعدها برهن. ولو القانون يستخدم حد واحد قبل، يكفي الاستقراء العادي.', r'\(1, 2, 4, 8\ \to\ 2^{n-1}\)')]),
    ('4. «فيه عددين» زي الثلاثة والخمسة', [('الأساس لكل الأعداد اللي تحتاجها، وبعدها نطرح ثلاثة ونستخدم الفرض.', r'\(k + 1 = \big[(k+1) - 3\big] + 3\)')])])

SOL = [('(1)', 'أوجد', r'\(a_3 = 2a_2 - a_1 = 2 \cdot 3 - 1 = 5\) and \(a_4 = 2a_3 - a_2 = 2 \cdot 5 - 3 = 7\).',
           [('عوّض الثلاثة في القانون: ضعف الحد الثاني ناقص الأول.', r'\(n = 3:\ a_3 = 2a_2 - a_1\)'),
            ('وبعدها الأربعة: ضعف الثالث ناقص الثاني.', r'\(n = 4:\ a_4 = 2a_3 - a_2\)')]),
          ('1', 'الأساس', k1('We proceed by induction.') + r' Since \(a_1 = 2 \cdot 1 - 1 = 1\), the formula holds for \(n = 1\).',
           [('عوّض الواحد في الصيغة، وطلع نفس الحد الأول المعطى.', None)]),
          ('2', 'الفرض', k1(r'Assume for an arbitrary positive integer \(k\) that \(a_i = 2i - 1\) for all integers \(i\) with \(1 \le i \le k\).'),
           [('هذا الفرق الوحيد في القوي: نفرض الصيغة صح لكل الأعداد من الواحد إلى الحرف، مو للحرف بس.', r'\(1 \le i \le k\)')]),
          ('3', 'المطلوب', r'We show that \(a_{k+1} = 2(k+1) - 1 = 2k + 1\).', []),
          ('4', 'الواحد', r'If \(k = 1\), then \(a_{k+1} = a_2 = 3 = 2 \cdot 1 + 1\). So \(a_{k+1} = 2k + 1\) when \(k = 1\).',
           [('ليش نفصلها؟ القانون يشتغل من الحد الثالث. والحد الثاني معطى، فنتحقق منه لحاله.', r'\(n \ge 3\)')]),
          ('5', 'الخطوة', r'Hence, we may assume that \(k \ge 2\). Since \(k + 1 \ge 3\), it follows that \(a_{k+1} = 2a_k - a_{k-1} = 2(2k - 1) - (2k - 3) = 2k + 1\).',
           [('العدد الجديد ثلاثة أو أكبر، فنقدر نستخدم القانون.', r'\(a_{k+1} = 2a_k - a_{k-1}\)'),
            ('نعوّض الفرض مرتين: عند الحرف، وعند اللي قبله. والاثنين بين الواحد والحرف.', r'\(a_k = 2k - 1,\ \ a_{k-1} = 2(k-1) - 1 = 2k - 3\)'),
            ('نفك الأقواس، وانتبه للسالب قدام القوس الثاني.', r'\(4k - 2 - 2k + 3 = 2k + 1\)')]),
          ('6', 'الختام', k1('By the Strong Principle of Mathematical Induction,') + r' \(a_n = 2n - 1\) for all \(n \in \mathbb{N}\).',
           [('اكتب «القوي» في اسم المبدأ.', None)])]

P = []
P.append(page('p-u4', UQ, 'top', 'المتتابعة بالاستقراء القوي' + tag('past', '1 و4 درجات') + tag('sol', '30 دقيقة'),
    METHOD +
    qbox(r'<span class="lb">Question 3: (1+4)</span> A sequence \(\{a_n\}\) is defined recursively by \(a_1 = 1\), \(a_2 = 3\), and \(a_n = 2a_{n-1} - a_{n-2}\) for \(n \ge 3\). 1. Find \(a_3\) and \(a_4\). 2. Use the Strong Principle of Mathematical Induction to prove that \(a_n = 2n - 1\) for every positive integer \(n\).',
         '', lab='السؤال · ميد نوفمبر (والبرهان جا في ميد 1447، وهو مثال 6 في السلايدات)') +
    rows(SOL[:4], title=SOLT), style='gap:1.6mm'))

P.append(page('p-u4x', UQ, 'top', 'المتتابعة (تكملة)، والتمارين',
    rows(SOL[4:], title='تكملة الحل') +
    faq([('ليش قوي ومو عادي؟',
          [('الحد الجديد يحتاج آخر حدين. والفرض العادي يعطيك حد واحد بس.', r'\(a_{k+1} = 2a_k - a_{k-1}\)')]),
         ('في حل ميد 1447 كتبوا الأساس للواحد والاثنين مع بعض. صح؟',
          [('صح، وهذي طريقة ثانية. المهم ما تنسى الحد الثاني.', r'\(a_1 = 1,\ a_2 = 3\)')])]) +
    twins([('q-ex7', 'السلايدات · مثال 7', r'A sequence \(\{a_n\}\) is defined recursively by \(a_1 = 1\), \(a_2 = 4\) and \(a_n = 2a_{n-1} - a_{n-2} + 2\) for \(n \ge 3\). Prove that \(a_n = n^2\) for all \(n \in \mathbb{N}\).', 's-ex7'),
           ('q-t5', 'توأم', r'A sequence \(\{a_n\}\) is defined recursively by \(a_1 = 2\), \(a_2 = 4\) and \(a_n = a_{n-1} + 2a_{n-2}\) for \(n \ge 3\). Find \(a_3\) and \(a_4\), and prove that \(a_n = 2^n\) for all \(n \in \mathbb{N}\).', 's-t5'),
           ('q-633', 'الخطة · 6.33', EX['6.33'], 's-633'),
           ('q-636', 'الخطة · 6.36', EX['6.36'], 's-636'),
           ('q-ex8', 'السلايدات · مثال 8', r'Prove that for each integer \(n \ge 8\), there are nonnegative integers \(a\) and \(b\) such that \(n = 3a + 5b\).', 's-ex8'),
           ('q-623', 'الكتاب · 6.23', r'Prove that if \(r\) is a nonzero real number such that \(r + \frac{1}{r}\) is an integer, then \(r^n + \frac{1}{r^n}\) is an integer for every positive integer \(n\).', 's-623')],
          'تمارين الدرس 4: من الأسهل للأصعب. حلها على ورقتك، وبعدها اضغط «الحل»'), style='gap:2.4mm'))

A = []
A.append(ablock('الدرس 4 · السلايدات مثال 7', 's-ex7', 'q-ex7', rows([
    ('1', 'الأساس', r'We proceed by induction. Since \(a_1 = 1 = 1^2\), the formula holds for \(n = 1\).', []),
    ('2', 'الفرض', r'Assume for an arbitrary positive integer \(k\) that \(a_i = i^2\) for every integer \(i\) with \(1 \le i \le k\).', []),
    ('3', 'المطلوب', r'We show that \(a_{k+1} = (k+1)^2\).', []),
    ('4', 'الواحد', r'Since \(a_2 = 4\), it follows that \(a_{k+1} = (k+1)^2\) when \(k = 1\).', []),
    ('5', 'الخطوة', r'Thus, we may assume that \(k \ge 2\). Hence \(k + 1 \ge 3\) and so \(a_{k+1} = 2a_k - a_{k-1} + 2 = 2k^2 - (k-1)^2 + 2 = 2k^2 - (k^2 - 2k + 1) + 2 = k^2 + 2k + 1 = (k+1)^2\).',
     [('نفس سؤال نوفمبر: القانون، وبعدها الفرض مرتين. وانتبه للسالب قدام القوس: يقلب كل اللي داخله.', r'\(-(k^2 - 2k + 1) = -k^2 + 2k - 1\)')]),
    ('6', 'الختام', r'By the Strong Principle of Mathematical Induction, \(a_n = n^2\) for all \(n \in \mathbb{N}\).', [])])))

A.append(ablock('الدرس 4 · توأم: متتابعة قوى الاثنين', 's-t5', 'q-t5', rows([
    ('(1)', 'أوجد', r'\(a_3 = a_2 + 2a_1 = 4 + 4 = 8\) and \(a_4 = a_3 + 2a_2 = 8 + 8 = 16\).', []),
    ('1', 'الأساس', r'We proceed by induction. Since \(a_1 = 2 = 2^1\), the formula holds for \(n = 1\).', []),
    ('2', 'الفرض', r'Assume for an arbitrary positive integer \(k\) that \(a_i = 2^i\) for every integer \(i\) with \(1 \le i \le k\).', []),
    ('3', 'المطلوب', r'We show that \(a_{k+1} = 2^{k+1}\).', []),
    ('4', 'الواحد', r'Since \(a_2 = 4 = 2^2\), the formula holds when \(k = 1\).', []),
    ('5', 'الخطوة', r'So assume that \(k \ge 2\). Then \(k + 1 \ge 3\), and so \(a_{k+1} = a_k + 2a_{k-1} = 2^k + 2 \cdot 2^{k-1} = 2^k + 2^k = 2^{k+1}\).',
     [('اثنين ضرب اثنين أس العدد اللي قبل: الأس يزيد واحد.', r'\(2 \cdot 2^{k-1} = 2^k\)')]),
    ('6', 'الختام', r'By the Strong Principle of Mathematical Induction, \(a_n = 2^n\) for all \(n \in \mathbb{N}\).', [])])))

A.append(ablock('الدرس 4 · الخطة 6.33', 's-633', 'q-633', rows([
    ('1', 'نخمّن', r'Since \(a_1 = 1\), \(a_2 = 2\), \(a_3 = 4\) and \(a_4 = 8\), we conjecture that \(a_n = 2^{n-1}\) for every positive integer \(n\).',
     [('كل حد ضعف اللي قبله، فهي قوى الاثنين: الأس أقل من رقم الحد بواحد.', r'\(2^0, 2^1, 2^2, 2^3\)')]),
    ('2', 'الأساس', r'We verify this by induction. Since \(a_1 = 1 = 2^0\), the formula holds for \(n = 1\).', []),
    ('3', 'الفرض', r'Assume that \(a_k = 2^{k-1}\) for a positive integer \(k\).',
     [('هنا الفرض العادي يكفي، لأن القانون يستخدم حد واحد قبل.', None)]),
    ('4', 'الخطوة', r'Since \(k + 1 \ge 2\), \(a_{k+1} = 2a_k = 2 \cdot 2^{k-1} = 2^k\).', []),
    ('5', 'الختام', r'By the Principle of Mathematical Induction, \(a_n = 2^{n-1}\) for every positive integer \(n\).', [])])))

A.append(ablock('الدرس 4 · الخطة 6.36: فيبوناتشي', 's-636', 'q-636', rows([
    ('(a)', 'القانون', r'\(F_1 = F_2 = 1\) and \(F_n = F_{n-1} + F_{n-2}\) for \(n \ge 3\).',
     [('كل حد مجموع اللي قبله واللي قبل قبله.', r'\(1, 1, 2, 3, 5, 8\)')]),
    ('(b)', 'الفكرة', r'We show by induction on \(k \ge 1\) that \(F_{3k-2}\) and \(F_{3k-1}\) are odd and \(F_{3k}\) is even.',
     [('التريك: الزوجية تتكرر كل ثلاث حدود: فردي، فردي، زوجي. فنثبت كل ثلاثة مع بعض.', None)]),
    ('1', 'الأساس', r'For \(k = 1\): \(F_1 = 1\) and \(F_2 = 1\) are odd, and \(F_3 = 2\) is even.', []),
    ('2', 'الخطوة', r'Assume that \(F_{3k-2}\) and \(F_{3k-1}\) are odd and \(F_{3k}\) is even. Then \(F_{3k+1} = F_{3k} + F_{3k-1}\) is odd, \(F_{3k+2} = F_{3k+1} + F_{3k}\) is odd, and \(F_{3k+3} = F_{3k+2} + F_{3k+1}\) is even.',
     [('زوجي وفردي يطلع فردي، وفردي وزوجي فردي، وفردي وفردي زوجي.', None)]),
    ('3', 'الختام', r'By the Principle of Mathematical Induction, this holds for every \(k \ge 1\). Since every positive integer \(n\) is \(3k - 2\), \(3k - 1\) or \(3k\) for some \(k \ge 1\), \(F_n\) is even if and only if \(n = 3k\). That is, \(2 \mid F_n\) if and only if \(3 \mid n\).', [])])))

A.append(ablock('الدرس 4 · السلايدات مثال 8', 's-ex8', 'q-ex8', rows([
    ('1', 'الأساس', r'We proceed by induction. Since \(8 = 3 \cdot 1 + 5 \cdot 1\), the statement is true for \(n = 8\).', []),
    ('2', 'الفرض', r'Assume for each integer \(i\) with \(8 \le i \le k\), where \(k \ge 8\) is an arbitrary integer, that there are nonnegative integers \(s\) and \(t\) such that \(i = 3s + 5t\).', []),
    ('3', 'المطلوب', r'We show that there are nonnegative integers \(x\) and \(y\) such that \(k + 1 = 3x + 5y\).', []),
    ('4', '9 و10', r'Since \(9 = 3 \cdot 3 + 5 \cdot 0\) and \(10 = 3 \cdot 0 + 5 \cdot 2\), this is true if \(k + 1 = 9\) and \(k + 1 = 10\).',
     [('الخطوة بتطرح ثلاثة. فلو العدد 9 أو 10، يطلع أصغر من 8 والفرض ما يشمله. فنتحقق منها لحالها.', r'\(9 - 3 = 6,\ \ 10 - 3 = 7\)')]),
    ('5', 'الخطوة', r'Hence, we may assume that \(k + 1 \ge 11\). Thus, \(8 \le (k+1) - 3 \lt k\). By the induction hypothesis, there are nonnegative integers \(a\) and \(b\) such that \((k+1) - 3 = 3a + 5b\), and so \(k + 1 = 3(a+1) + 5b\).',
     [('العدد ناقص ثلاثة بين 8 والحرف، فالفرض يشمله. وبعدها نرجّع الثلاثة: تزيد الأول واحد.', r'\(x = a + 1,\ \ y = b\)')]),
    ('6', 'الختام', r'By the Strong Principle of Mathematical Induction, the statement is true for every integer \(n \ge 8\).', [])])))

A.append(ablock('الدرس 4 · الكتاب 6.23', 's-623', 'q-623', rows([
    ('1', 'الأساس', r'We proceed by induction. For \(n = 1\), \(r + \frac{1}{r}\) is an integer by assumption.', []),
    ('2', 'الفرض', r'Assume for a positive integer \(k\) that \(r^i + \frac{1}{r^i}\) is an integer for every integer \(i\) with \(1 \le i \le k\).', []),
    ('3', 'الواحد', r'If \(k = 1\), then \(r^2 + \frac{1}{r^2} = \big(r + \frac{1}{r}\big)^2 - 2\) is an integer.',
     [('مربع المجموع فيه اثنين زيادة: ضعف حاصل ضرب العدد في مقلوبه.', r'\(\big(r + \frac{1}{r}\big)^2 = r^2 + 2 + \frac{1}{r^2}\)')]),
    ('4', 'الخطوة', r'If \(k \ge 2\), then \(\big(r^k + \frac{1}{r^k}\big)\big(r + \frac{1}{r}\big) = r^{k+1} + \frac{1}{r^{k+1}} + r^{k-1} + \frac{1}{r^{k-1}}\). So \(r^{k+1} + \frac{1}{r^{k+1}} = \big(r^k + \frac{1}{r^k}\big)\big(r + \frac{1}{r}\big) - \big(r^{k-1} + \frac{1}{r^{k-1}}\big)\), which is an integer by the inductive hypothesis.',
     [('التريك: نضرب حالة الحرف في حالة الواحد. يطلع اللي نبيه، وزايد حالة العدد اللي قبل.', None),
      ('وكل اللي في الطرف اليمين أعداد صحيحة من الفرض. والصحيح ضرب صحيح ناقص صحيح يطلع صحيح.', None)]),
    ('5', 'الختام', r'By the Strong Principle of Mathematical Induction, \(r^n + \frac{1}{r^n}\) is an integer for every positive integer \(n\).', [])])))

save('e_4str.html', P)
save_ans('4_u4', A)
