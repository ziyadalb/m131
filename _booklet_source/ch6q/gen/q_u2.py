# Quick edition, chapter 6, lesson 2: sums (and products) by induction.
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from h5 import *
from qh import twins, k1, rows, ar_ok, faq, ablock, save_ans, method

UQ = 'الوحدة 2 · المجموع بالاستقراء · 6.1'
SOLT = 'الحل: السطر الإنجليزي هو اللي تكتبه، وتحته كيف وليش'
END = r'By the Principle of Mathematical Induction, the formula holds for every positive integer \(n\).'

METHOD = method([
    ('1. مجموع عادي: خمس أسطر', [
        ('المطلوب: انسخ الجملة بالعدد اللي بعده، وبسّط آخر حد والطرف اليمين.', r'\(1 + 3 + \cdots + (2k+1) = (k+1)^2\)'),
        ('الخطوة: المجموع الجديد هو القديم وزايد آخر حد. عوّض القديم من الفرض، وبسّط.', r'\(\big[1 + \cdots + (2k-1)\big] + (2k+1)\)')]),
    ('2. مجموع كسور', [('نفس الأسطر. وبعد التعويض: وحّد المقامات، وحلّل البسط، واختصر.', r'\(\frac{k}{2k+4} + \frac{1}{(k+2)(k+3)}\)')]),
    ('3. ضرب بدل الجمع', [('نفس الشي، بس آخر حد تضربه في القديم بدل ما تجمعه.', r'\(\big[1 \cdot 3 \cdots (2k-1)\big](2k+1)\)')]),
    ('4. «بطريقة الجمع» بدون استقراء', [('اكتب المجموع مرتين، مرة من الأول ومرة بالعكس، واجمع كل حدين فوق بعض.', r'\(2S = 2n + 2n + \cdots + 2n\)')]),
    ('5. «برهن أو انفِ»', [('جرّب 1 و2 و3. لو مشت، برهنها بالاستقراء. ولو خربت، هذا مثال مضاد.', r'\(n = 1, 2, 3\)')])])

SOL = [('1', 'الأساس', 'The statement is true. ' + k1('We proceed by induction.') + r' Since \(1 = 1^2\), the formula holds for \(n = 1\).',
           [('جرّبنا وطلعت صح، فنبرهنها. وعند الواحد المجموع حد واحد، واليمين مربع الواحد.', r'\(2 \cdot 1 - 1 = 1 = 1^2\)')]),
          ('2', 'الفرض', k1('Assume that') + r' \(1 + 3 + 5 + \cdots + (2k-1) = k^2\) for a positive integer \(k\).',
           [('انسخ الجملة، والحرف الأصلي يصير حرف جديد. هذا الفرض، وبنستخدمه في الخطوة.', r'\(n \to k\)')]),
          ('3', 'المطلوب', k1('We show that') + r' \(1 + 3 + 5 + \cdots + (2k+1) = (k+1)^2\).',
           [('الحرف يصير العدد اللي بعده. وآخر حد يتبسط: ضعف العدد اللي بعده ناقص واحد.', r'\(2(k+1) - 1 = 2k + 1\)')]),
          ('4', 'الخطوة', r'Observe that \(1 + 3 + \cdots + (2k+1) = \big[1 + 3 + \cdots + (2k-1)\big] + (2k+1) = k^2 + 2k + 1 = (k+1)^2\).',
           [('المجموع الجديد هو القديم وزايد آخر حد. نحط القديم بين قوسين عشان يبان.', r'\(\big[1 + \cdots + (2k-1)\big] + (2k+1)\)'),
            ('اللي بين القوسين هو الطرف اليسار في الفرض بالضبط، فنعوّضه بمربع الحرف.', r'\(\big[\ldots\big] = k^2\)'),
            ('والباقي مربع كامل: مربع الحرف، وضعفه، وواحد.', r'\(k^2 + 2k + 1 = (k+1)^2\)')]),
          ('5', 'الختام', k1('By the Principle of Mathematical Induction,') + r' \(1 + 3 + 5 + \cdots + (2n-1) = n^2\) for every positive integer \(n\).',
           [('اكتب اسم المبدأ كامل، ورجّع الحرف الأصلي.', None)])]

P = []
P.append(page('p-u2', UQ, 'top', 'المجموع بالاستقراء' + tag('past', '3 إلى 4 درجات') + tag('sol', '30 دقيقة'),
    METHOD +
    qbox(r'<span class="lb">Prove or disprove:</span> 4. For every positive integer \(n\), \(1 + 3 + 5 + \cdots + (2n - 1) = n^2\). <span class="mk">(4 marks)</span>',
         '', lab='السؤال · ميد نوفمبر (وجا في نهائي 1446، وهو تمرين 6.4 في الخطة)') +
    rows(SOL[:4], title=SOLT), style='gap:1.6mm'))

P.append(page('p-u2x', UQ, 'top', 'المجموع بالاستقراء (تكملة)، والتمارين',
    rows(SOL[4:], title='تكملة الحل') +
    faq([         ('وش يعني «آخر حد» في المطلوب؟',
          [('هو آخر حد في الفرض، بس بالعدد اللي بعده. مثلاً هنا:', r'\(2k - 1\ \to\ 2(k+1) - 1 = 2k + 1\)')]),
         ('كيف أعرف إن اللي بين القوسين هو الفرض؟',
          [('لأنه نفس الطرف اليسار في الفرض حرف بحرف. ولهذا نفصل آخر حد.', None)]),
         ('لو ما طلع الطرف اليمين على طول؟',
          [('فك الطرف اليمين للمطلوب لحاله، وقارن. أو طلّع العامل المشترك.', r'\((k+1)^2 = k^2 + 2k + 1\)')])]) +
    twins([('q-ex1', 'البنات · السلايدات مثال 1', r'For each positive integer \(n\), \(1 + 2 + 3 + \cdots + n = \frac{n(n+1)}{2}\). <span class="mk">(3 marks)</span>', 's-ex1'),
           ('q-t1', 'توأم', r'Prove that \(2 + 4 + 6 + \cdots + 2n = n(n+1)\) for every positive integer \(n\).', 's-t1'),
           ('q-65', 'الخطة · 6.5', EX['6.5'], 's-65'),
           ('q-t2', 'توأم', r'Prove that \(1^2 + 2^2 + \cdots + n^2 = \frac{n(n+1)(2n+1)}{6}\) for every positive integer \(n\).', 's-t2'),
           ('q-t3', 'توأم', r'Prove that \(1 \cdot 2 + 2 \cdot 3 + \cdots + n(n+1) = \frac{n(n+1)(n+2)}{3}\) for every positive integer \(n\).', 's-t3'),
           ('q-ex2', 'السلايدات · مثال 2', r'Prove that \(\frac{1}{2 \cdot 3} + \frac{1}{3 \cdot 4} + \cdots + \frac{1}{(n+1)(n+2)} = \frac{n}{2n+4}\) for every positive integer \(n\).', 's-ex2'),
           ('q-611', 'الخطة · 6.11', EX['6.11'], 's-611'),
           ('q-64b', 'الخطة · 6.4 الجزء 2', r'Prove that \(1 + 3 + 5 + \cdots + (2n-1) = n^2\) by adding \(1 + 3 + 5 + \cdots + (2n-1)\) and \((2n-1) + (2n-3) + \cdots + 1\).', 's-64b'),
           ('q-613', 'الكتاب · 6.13', r'Prove that \(1 \cdot 3 \cdot 5 \cdots (2n-1) = \frac{(2n)!}{2^n \cdot n!}\) for every positive integer \(n\).', 's-613')],
          'تمارين الدرس 2: من الأسهل للأصعب. حلها على ورقتك، وبعدها اضغط «الحل»'), style='gap:2.4mm'))

A = []
A.append(ablock('الدرس 2 · البنات، والسلايدات مثال 1', 's-ex1', 'q-ex1', rows([
    ('1', 'الأساس', r'We proceed by induction. Since \(1 = \frac{1 \cdot 2}{2}\), the formula holds for \(n = 1\).',
     [('عوّض الواحد: اليسار واحد، واليمين واحد ضرب اثنين على اثنين.', r'\(\frac{1 \cdot 2}{2} = 1\)')]),
    ('2', 'الفرض', r'Assume that \(1 + 2 + \cdots + k = \frac{k(k+1)}{2}\) for a positive integer \(k\).', []),
    ('3', 'المطلوب', r'We show that \(1 + 2 + \cdots + (k+1) = \frac{(k+1)(k+2)}{2}\).',
     [('العدد اللي بعده يدخل في القوسين: يصير الحرف وزايد واحد، والحرف وزايد اثنين.', r'\((k+1)\big((k+1)+1\big) = (k+1)(k+2)\)')]),
    ('4', 'الخطوة', r'Observe that \(1 + 2 + \cdots + (k+1) = \big[1 + 2 + \cdots + k\big] + (k+1) = \frac{k(k+1)}{2} + (k+1) = \frac{k(k+1) + 2(k+1)}{2} = \frac{(k+1)(k+2)}{2}\).',
     [('نفصل آخر حد، ونعوّض القوس من الفرض.', r'\(\big[\ldots\big] = \frac{k(k+1)}{2}\)'),
      ('نوحّد المقام: آخر حد نضربه في اثنين فوق وتحت.', r'\(k + 1 = \frac{2(k+1)}{2}\)'),
      ('وبعدها نطلّع العدد اللي بعده عامل مشترك من البسط.', r'\(k(k+1) + 2(k+1) = (k+1)(k+2)\)')]),
    ('5', 'الختام', r'By the Principle of Mathematical Induction, \(1 + 2 + \cdots + n = \frac{n(n+1)}{2}\) for every positive integer \(n\).', [])])))

A.append(ablock('الدرس 2 · توأم: مجموع الزوجيات', 's-t1', 'q-t1', rows([
    ('1', 'الأساس', r'We proceed by induction. Since \(2 = 1 \cdot 2\), the formula holds for \(n = 1\).', []),
    ('2', 'الفرض', r'Assume that \(2 + 4 + \cdots + 2k = k(k+1)\) for a positive integer \(k\).', []),
    ('3', 'المطلوب', r'We show that \(2 + 4 + \cdots + 2(k+1) = (k+1)(k+2)\).', []),
    ('4', 'الخطوة', r'Observe that \(2 + 4 + \cdots + 2(k+1) = \big[2 + 4 + \cdots + 2k\big] + 2(k+1) = k(k+1) + 2(k+1) = (k+1)(k+2)\).',
     [('نفس الحركة: نفصل آخر حد، ونعوّض الفرض، ونطلّع العامل المشترك.', r'\(k(k+1) + 2(k+1) = (k+1)(k+2)\)')]),
    ('5', 'الختام', END, [])])))

A.append(ablock('الدرس 2 · الخطة 6.5', 's-65', 'q-65', rows([
    ('1', 'الأساس', r'We proceed by induction. Since \(1 = 2 \cdot 1^2 - 1\), the formula holds for \(n = 1\).', []),
    ('2', 'الفرض', r'Assume that \(1 + 5 + 9 + \cdots + (4k-3) = 2k^2 - k\) for a positive integer \(k\).', []),
    ('3', 'المطلوب', r'We show that \(1 + 5 + 9 + \cdots + (4k+1) = 2(k+1)^2 - (k+1)\).',
     [('آخر حد: أربعة في العدد اللي بعده، ناقص ثلاثة.', r'\(4(k+1) - 3 = 4k + 1\)')]),
    ('4', 'الخطوة', r'Observe that \(1 + 5 + \cdots + (4k+1) = \big[1 + 5 + \cdots + (4k-3)\big] + (4k+1) = 2k^2 - k + 4k + 1 = 2k^2 + 3k + 1\). Also, \(2(k+1)^2 - (k+1) = 2k^2 + 4k + 2 - k - 1 = 2k^2 + 3k + 1\).',
     [('التريك: لو ما عرفت ترتّب الناتج، فك الطرف اليمين للمطلوب لحاله، وشوف إن الاثنين نفس الشي.', r'\(2k^2 + 3k + 1\)')]),
    ('5', 'الختام', END, [])])))

A.append(ablock('الدرس 2 · توأم: مجموع المربعات', 's-t2', 'q-t2', rows([
    ('1', 'الأساس', r'We proceed by induction. Since \(1^2 = \frac{1 \cdot 2 \cdot 3}{6}\), the formula holds for \(n = 1\).', []),
    ('2', 'الفرض', r'Assume that \(1^2 + 2^2 + \cdots + k^2 = \frac{k(k+1)(2k+1)}{6}\) for a positive integer \(k\).', []),
    ('3', 'المطلوب', r'We show that \(1^2 + 2^2 + \cdots + (k+1)^2 = \frac{(k+1)(k+2)(2k+3)}{6}\).',
     [('في الطرف اليمين كل حرف يصير العدد اللي بعده. وضعفه وزايد واحد يطلع ضعف الحرف وزايد ثلاثة.', r'\(2(k+1) + 1 = 2k + 3\)')]),
    ('4', 'الخطوة', r'Observe that \(1^2 + \cdots + (k+1)^2 = \frac{k(k+1)(2k+1)}{6} + (k+1)^2 = \frac{(k+1)\big[k(2k+1) + 6(k+1)\big]}{6} = \frac{(k+1)(2k^2 + 7k + 6)}{6} = \frac{(k+1)(k+2)(2k+3)}{6}\).',
     [('بعد التعويض نوحّد المقام بستة، ونطلّع العدد اللي بعده عامل مشترك.', r'\((k+1)^2 = \frac{6(k+1)(k+1)}{6}\)'),
      ('وبعدها نحلّل اللي داخل القوس. تقدر تتأكد بالضرب.', r'\((k+2)(2k+3) = 2k^2 + 7k + 6\)')]),
    ('5', 'الختام', END, [])])))

A.append(ablock('الدرس 2 · توأم: مجموع حاصل ضرب عددين', 's-t3', 'q-t3', rows([
    ('1', 'الأساس', r'We proceed by induction. Since \(1 \cdot 2 = \frac{1 \cdot 2 \cdot 3}{3}\), the formula holds for \(n = 1\).', []),
    ('2', 'الفرض', r'Assume that \(1 \cdot 2 + \cdots + k(k+1) = \frac{k(k+1)(k+2)}{3}\) for a positive integer \(k\).', []),
    ('3', 'المطلوب', r'We show that \(1 \cdot 2 + \cdots + (k+1)(k+2) = \frac{(k+1)(k+2)(k+3)}{3}\).', []),
    ('4', 'الخطوة', r'Observe that \(1 \cdot 2 + \cdots + (k+1)(k+2) = \frac{k(k+1)(k+2)}{3} + (k+1)(k+2) = \frac{(k+1)(k+2)(k+3)}{3}\).',
     [('القوسين موجودين في الحدين، فنطلّعهم مرة وحدة، ويبقى ثلث الحرف وزايد واحد.', r'\((k+1)(k+2)\big[\frac{k}{3} + 1\big] = (k+1)(k+2) \cdot \frac{k+3}{3}\)')]),
    ('5', 'الختام', END, [])])))

A.append(ablock('الدرس 2 · السلايدات مثال 2', 's-ex2', 'q-ex2', rows([
    ('1', 'الأساس', r'We proceed by induction. Since \(\frac{1}{2 \cdot 3} = \frac{1}{6} = \frac{1}{2 \cdot 1 + 4}\), the formula holds for \(n = 1\).',
     [('عند الواحد المجموع فيه أول كسر بس.', None)]),
    ('2', 'الفرض', r'Assume that \(\frac{1}{2 \cdot 3} + \cdots + \frac{1}{(k+1)(k+2)} = \frac{k}{2k+4}\) for a positive integer \(k\).', []),
    ('3', 'المطلوب', r'We show that \(\frac{1}{2 \cdot 3} + \cdots + \frac{1}{(k+2)(k+3)} = \frac{k+1}{2k+6}\).',
     [('في آخر كسر كل قوس يزيد واحد. وفي اليمين: ضعف العدد اللي بعده وزايد أربعة.', r'\(2(k+1) + 4 = 2k + 6\)')]),
    ('4', 'الخطوة', r'Observe that \(\frac{1}{2 \cdot 3} + \cdots + \frac{1}{(k+2)(k+3)} = \frac{k}{2(k+2)} + \frac{1}{(k+2)(k+3)} = \frac{k(k+3) + 2}{2(k+2)(k+3)} = \frac{(k+1)(k+2)}{2(k+2)(k+3)} = \frac{k+1}{2k+6}\).',
     [('بعد التعويض نكتب المقام الأول ضعف القوس، عشان يبان المشترك.', r'\(2k + 4 = 2(k+2)\)'),
      ('نوحّد المقامات: الكسر الأول ناقصه القوس الثاني، والكسر الثاني ناقصه الاثنين.', r'\(\frac{k(k+3) + 2}{2(k+2)(k+3)}\)'),
      ('نفك البسط ونحلّله، ونشطب القوس اللي فوق وتحت.', r'\(k^2 + 3k + 2 = (k+1)(k+2)\)')]),
    ('5', 'الختام', END, [])])))

A.append(ablock('الدرس 2 · الخطة 6.11', 's-611', 'q-611', rows([
    ('1', 'الأساس', r'We proceed by induction. Since \(\frac{1}{3 \cdot 4} = \frac{1}{12} = \frac{1}{3 \cdot 1 + 9}\), the formula holds for \(n = 1\).', []),
    ('2', 'الفرض', r'Assume that \(\frac{1}{3 \cdot 4} + \cdots + \frac{1}{(k+2)(k+3)} = \frac{k}{3k+9}\) for a positive integer \(k\).', []),
    ('3', 'المطلوب', r'We show that \(\frac{1}{3 \cdot 4} + \cdots + \frac{1}{(k+3)(k+4)} = \frac{k+1}{3k+12}\).', []),
    ('4', 'الخطوة', r'Observe that \(\frac{1}{3 \cdot 4} + \cdots + \frac{1}{(k+3)(k+4)} = \frac{k}{3(k+3)} + \frac{1}{(k+3)(k+4)} = \frac{k(k+4) + 3}{3(k+3)(k+4)} = \frac{(k+1)(k+3)}{3(k+3)(k+4)} = \frac{k+1}{3k+12}\).',
     [('نفس خطوات مثال 2 بالضبط: المقام الأول ثلاثة أضعاف القوس، ونوحّد، ونحلّل، ونشطب.', r'\(k^2 + 4k + 3 = (k+1)(k+3)\)')]),
    ('5', 'الختام', END, [])])))

A.append(ablock('الدرس 2 · الخطة 6.4 الجزء 2: بطريقة الجمع', 's-64b', 'q-64b', rows([
    ('1', 'مرتين', r'Let \(S = 1 + 3 + 5 + \cdots + (2n-1)\). Then also \(S = (2n-1) + (2n-3) + \cdots + 1\).',
     [('نكتب نفس المجموع مرتين: مرة من الأول، ومرة من الآخر.', None)]),
    ('2', 'نجمع', r'Adding the two sums term by term, \(2S = 2n + 2n + \cdots + 2n\), where there are \(n\) terms.',
     [('كل حدين فوق بعض مجموعهم ضعف الحرف. وعدد الحدود هو الحرف نفسه.', r'\(1 + (2n-1) = 2n,\ \ 3 + (2n-3) = 2n\)')]),
    ('3', 'الختام', r'So \(2S = n \cdot 2n = 2n^2\), and therefore \(S = n^2\).', [('نقسم الطرفين على اثنين.', None)])])))

A.append(ablock('الدرس 2 · الكتاب 6.13: حاصل ضرب', 's-613', 'q-613', rows([
    ('1', 'الأساس', r'We proceed by induction. Since \(1 = \frac{2!}{2^1 \cdot 1!}\), the formula holds for \(n = 1\).',
     [('مضروب العدد: ضرب كل الأعداد من الواحد لين العدد. مضروب الاثنين اثنين.', r'\(\frac{2!}{2 \cdot 1!} = \frac{2}{2} = 1\)')]),
    ('2', 'الفرض', r'Assume that \(1 \cdot 3 \cdot 5 \cdots (2k-1) = \frac{(2k)!}{2^k \cdot k!}\) for a positive integer \(k\).', []),
    ('3', 'المطلوب', r'We show that \(1 \cdot 3 \cdot 5 \cdots (2k+1) = \frac{(2k+2)!}{2^{k+1} \cdot (k+1)!}\).', []),
    ('4', 'الخطوة', r'Observe that \(1 \cdot 3 \cdots (2k+1) = \big[1 \cdot 3 \cdots (2k-1)\big](2k+1) = \frac{(2k)!\,(2k+1)}{2^k \cdot k!} = \frac{(2k+1)!}{2^k \cdot k!} \cdot \frac{2k+2}{2(k+1)} = \frac{(2k+2)!}{2^{k+1} \cdot (k+1)!}\).',
     [('هنا ضرب، فنفصل آخر عامل ونضربه في الفرض.', r'\(\big[\ldots\big](2k+1)\)'),
      ('مضروب ضعف الحرف ضرب العدد اللي بعده، يطلع مضروب اللي بعده.', r'\((2k)!\,(2k+1) = (2k+1)!\)'),
      ('التريك: نضرب فوق وتحت في نفس العدد، يعني نضرب في كسر يساوي واحد.', r'\(\frac{2k+2}{2(k+1)} = 1\)'),
      ('فوق: المضروب يكمل للعدد اللي بعده.', r'\((2k+1)!\,(2k+2) = (2k+2)!\)'),
      ('وتحت: الاثنين تزيد الأس واحد، والعدد اللي بعده يكمّل مضروبه.', r'\(2^k \cdot 2 = 2^{k+1},\ \ k!\,(k+1) = (k+1)!\)')]),
    ('5', 'الختام', END, [])])))

save('c_2sum.html', P)
save_ans('2_u2', A)
