# Quick edition, chapter 5: the "irrational root" type, explained for a medium-to-weak student.
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from h5 import *
from qh import twins, k1, rows, ar_ok, faq, ablock, save_ans

UQ = 'الوحدة 3 · غير نسبي · 5.2'
TITLE = 'الجذر غير نسبي'

CHAIN = chain(['نفرض كسر بأبسط صورة', 'نربّع', 'البسط زوجي', 'نعوّض', 'المقام زوجي', 'تناقض'])
IDEA = ar_ok('«غير نسبي» يعني ما ينكتب كسر أبداً. وما نقدر نجرّب كل الكسور، فنسوي حركة المحقق: '
             'نفرض العكس (إنه ينكتب كسر بأبسط صورة)، ونمشي بالحساب لين يطلع شي مستحيل: البسط والمقام الاثنين زوجيين، مع إن الكسر مبسط. '
             'والمستحيل يعني إن فرضنا غلط.<br><b>احفظ السلسلة:</b>' +
             CHAIN.replace('    <div class="chain">', '<div class="chain" style="margin:1mm 0 0">'), 'idea')

P = []
P.append(page('p-qrt', UQ, 'top', TITLE + tag('past', '3 إلى 4 درجات') + tag('sol', '30 دقيقة'),
    qbox(r'<span class="lb">Prove or disprove:</span> The real number \(\sqrt{2}\) is irrational. <span class="mk">(4 marks)</span>',
         '', lab='السؤال · ميد نوفمبر (وتوأمه الجذر التكعيبي لـ 7 في نهائي 1446)') +
    idea(IDEA) +
    rows([('1', 'نفرض', r'Assume, to the contrary, that \(\sqrt{2}\) is rational. Then \(\sqrt{2} = \frac{a}{b}\), where \(a, b \in \mathbb{Z}\), \(b \ne 0\), and ' + k1(r'\(\frac{a}{b}\) is in lowest terms') + '.',
           [('نفرض العكس: جذر 2 نسبي، يعني ينكتب كسر.', r'\(\sqrt{2} = \frac{a}{b}\)'),
            ('البسط (اللي فوق) والمقام (اللي تحت) أعداد صحيحة، والمقام مو صفر لأن ما فيه قسمة على صفر.', r'\(a, b \in \mathbb{Z},\ \ b \ne 0\)'),
            ('ونقول إن الكسر بأبسط صورة. هذا مسموح، لأن أي كسر نقدر نبسطه. مثلاً:', r'\(\frac{6}{4} = \frac{3}{2}\)'),
            ('وهذي الجملة أهم شي في البرهان، لأنها اللي بنناقضها في الآخر. لا تنساها.', None)]),
          ('2', 'نربّع', k1('Squaring,') + r' \(2 = \frac{a^2}{b^2}\), so \(a^2 = 2b^2\). Thus \(a^2\) is even, and so \(a\) is even.',
           [('ليش نربّع؟ عشان نتخلص من الجذر، لأن مربع الجذر هو العدد نفسه.', r'\((\sqrt{2})^2 = 2\)'),
            ('واللي نسويه في طرف نسويه في الثاني. والكسر يتربّع فوق وتحت.', r'\(\left(\frac{a}{b}\right)^2 = \frac{a^2}{b^2}\)'),
            ('نضرب الطرفين في مربع المقام عشان يروح الكسر.', r'\(a^2 = 2b^2\)'),
            ('الحين مربع البسط يساوي 2 ضرب عدد صحيح، يعني زوجي.', r'\(a^2 = 2 \cdot (b^2)\)'),
            ('ولو المربع زوجي فالعدد نفسه زوجي، لأن لو كان فردي كان مربعه فردي.', r'\(3^2 = 9,\ \ 4^2 = 16\)')]),
          ('3', 'نعوّض', r'So \(a = 2c\), where \(c \in \mathbb{Z}\). Then \(4c^2 = 2b^2\), so \(b^2 = 2c^2\). Thus \(b^2\) is even, and so \(b\) is even.',
           [('البسط زوجي، يعني ضعف عدد صحيح. هالعدد ما نعرفه، فنعطيه حرف جديد.', r'\(a = 2c\)'),
            ('نرجع للمعادلة اللي قبل، ونحط مكان البسط.', r'\((2c)^2 = 2b^2\)'),
            ('التربيع يدخل على الاثنين: مربع 2 ضرب مربع الحرف.', r'\((2c)^2 = 4c^2\)'),
            ('نقسم الطرفين على 2.', r'\(b^2 = 2c^2\)'),
            ('نفس حركة السطر 2 بالضبط: مربع المقام ضعف عدد صحيح، يعني زوجي، فالمقام زوجي.', None)])],
         title='الحل: السطر الإنجليزي هو اللي تكتبه، وتحته كيف وليش'), style='gap:1.6mm'))

P.append(page('p-qrt2', UQ, 'top', TITLE + ' (تكملة)',
    rows([('4', 'تناقض', r'Hence 2 divides both \(a\) and \(b\), contradicting that \(\frac{a}{b}\) is in lowest terms.',
           [('طلع البسط زوجي والمقام زوجي، يعني 2 يقسمهم مع بعض، فالكسر يتبسط. مثل:', r'\(\frac{6}{4}\)'),
            ('بس إحنا فارضين في السطر 1 إنه بأبسط صورة. الاثنين ما يصيرون مع بعض، فهذا هو المستحيل. يعني فرضنا غلط، وجذر 2 غير نسبي.', None)])],
         title='تكملة الحل') +
    faq([('ليش نفرض إنه نسبي، وإحنا نبي نثبت إنه غير نسبي؟',
          [('هذي طريقة التناقض: نفرض العكس، ونوري إنه يوصلنا لشي مستحيل. فالعكس غلط، والأصل صح.', None)]),
         ('من وين جا الحرف الجديد في السطر 3؟',
          [('البسط زوجي، يعني ضعف عدد صحيح ما نعرفه. فنعطيه اسم جديد، وأي حرف ما استخدمناه يصلح.', r'\(a = 2c\)')]),
         ('لو جا جذر 3 أو جذر 5؟',
          [('نفس السلسلة بالضبط، بس بدل «زوجي» نقول «يقسمه 3» أو «يقسمه 5».', r'\(a^2 = 3b^2 \ \Rightarrow\ 3 \mid a\)')]),
         ('وش أكتب في الاختبار بالضبط؟',
          [('الأسطر الإنجليزية الأربعة بس. الشرح العربي عشان تفهم، ما تكتبه.', None)])]) +
    twins([('q-521', 'توأم · 5.21', r'Prove that \(\sqrt{3}\) is irrational. [Hint: for an integer \(a\), \(3 \mid a^2\) if and only if \(3 \mid a\).]', 's-521'),
           ('q-cube', 'نهائي 1446', r'Use a proof by contradiction to prove that \(\sqrt[3]{7}\) is irrational.', 's-cube'),
           ('q-518', 'نوع جديد · 5.18', r'Prove that the product of an irrational number and a nonzero rational number is irrational.', 's-518'),
           ('q-rsum', 'توأم 5.18', r'Prove that the sum of a rational number and an irrational number is irrational.', 's-rsum')],
          'تمارين: من الأسهل للأصعب. حلها على ورقتك، وبعدها اضغط «الحل»'), style='gap:1.8mm'))

A = []
A.append(ablock('الجذر · توأم: جذر 3', 's-521', 'q-521',
    rows([('1', 'نفرض', r'Assume, to the contrary, that \(\sqrt{3}\) is rational. Then \(\sqrt{3} = \frac{a}{b}\), \(a, b \in \mathbb{Z}\), \(b \ne 0\), \(\frac{a}{b}\) in lowest terms.',
           [('نفس السطر 1 في جذر 2.', None)]),
          ('2', 'نربّع', r'Squaring, \(a^2 = 3b^2\). Thus \(3 \mid a^2\), and so \(3 \mid a\).',
           [('نربّع ونضرب في مربع المقام، زي جذر 2.', r'\(a^2 = 3b^2\)'),
            ('يعني مربع البسط يساوي 3 ضرب عدد صحيح، يعني 3 يقسمه.', r'\(3 \mid a^2\)'),
            ('والتلميح اللي في السؤال يعطيك اللي بعدها: لو 3 يقسم المربع، يقسم العدد نفسه.', r'\(3 \mid a\)')]),
          ('3', 'نعوّض', r'So \(a = 3c\), \(c \in \mathbb{Z}\). Then \(9c^2 = 3b^2\), so \(b^2 = 3c^2\). Thus \(3 \mid b^2\), and so \(3 \mid b\).',
           [('3 يقسم البسط، يعني البسط 3 ضرب عدد صحيح. نعوّض، والتربيع يدخل على الاثنين.', r'\((3c)^2 = 9c^2 = 3b^2\)'),
            ('نقسم على 3، فيطلع 3 يقسم مربع المقام، فيقسم المقام بنفس التلميح.', r'\(b^2 = 3c^2\)')]),
          ('4', 'تناقض', r'Hence 3 divides both \(a\) and \(b\), contradicting that \(\frac{a}{b}\) is in lowest terms.',
           [('3 يقسم البسط والمقام مع بعض، والكسر بأبسط صورة. مستحيل.', None)])])))

A.append(ablock('الجذر · نهائي 1446: الجذر التكعيبي لـ 7', 's-cube', 'q-cube',
    rows([('1', 'نفرض', r'Assume, to the contrary, that \(\sqrt[3]{7}\) is rational. Then \(\sqrt[3]{7} = \frac{a}{b}\), \(a, b \in \mathbb{Z}\), \(b \ne 0\), \(\frac{a}{b}\) in lowest terms.', []),
          ('2', 'نكعّب', r'Cubing, \(a^3 = 7b^3\). Thus \(7 \mid a^3\). Since 7 is prime, \(7 \mid a\).',
           [('ليش نكعّب؟ الجذر تكعيبي، فما يروح إلا بالتكعيب.', r'\((\sqrt[3]{7})^3 = 7\)'),
            ('نكعّب الكسر فوق وتحت، ونضرب في مكعب المقام.', r'\(a^3 = 7b^3\)'),
            ('ليش 7 يقسم البسط نفسه؟ لأن 7 أولي، والأولي لو قسم حاصل ضرب يقسم واحد من العوامل. والمكعب هو العدد مضروب في نفسه 3 مرات.', r'\(a^3 = a \cdot a \cdot a\)')]),
          ('3', 'نعوّض', r'So \(a = 7c\), \(c \in \mathbb{Z}\). Then \(343c^3 = 7b^3\), so \(b^3 = 49c^3 = 7(7c^3)\). Thus \(7 \mid b^3\), and so \(7 \mid b\).',
           [('البسط 7 ضرب عدد صحيح. نعوّض، والتكعيب يدخل على الاثنين.', r'\((7c)^3 = 343c^3 = 7b^3\)'),
            ('نقسم على 7، ونطلّع 7 برا عشان يبان إنه يقسمها. فبنفس الحركة 7 يقسم المقام.', r'\(b^3 = 49c^3 = 7(7c^3)\)')]),
          ('4', 'تناقض', r'Hence 7 divides both \(a\) and \(b\), contradicting that \(\frac{a}{b}\) is in lowest terms.', [])])))

A.append(ablock('الجذر · نوع جديد: الخطة 5.18', 's-518', 'q-518',
    rows([('1', 'نفرض', r'Assume, to the contrary, that \(x\) is irrational, \(r \ne 0\) is rational, and \(rx\) is rational.',
           [('نفس فكرة الجذر: «غير نسبي» نثبتها بالتناقض، فنفرض إن حاصل الضرب نسبي.', None)]),
          ('2', 'نطلّعه', r'Then \(r = \frac{p}{q}\) and \(rx = \frac{m}{n}\), where \(p, q, m, n \in \mathbb{Z}\), \(p, q, n \ne 0\). So ' + k1(r'\(x = \frac{rx}{r}\)') + r' \(= \frac{mq}{np}\).',
           [('نكتب العددين النسبيين ككسور.', r'\(r = \frac{p}{q},\ \ rx = \frac{m}{n}\)'),
            ('ليش نقسم؟ عشان يطلع العدد غير النسبي لحاله، ونشوف إنه كسر.', r'\(x = \frac{rx}{r}\)'),
            ('والقسمة على كسر يعني الضرب في مقلوبه. مثلاً القسمة على نص يعني الضرب في 2.', r'\(\frac{m}{n} \cdot \frac{q}{p} = \frac{mq}{np}\)'),
            ('والمقام الجديد مو صفر، لأن العدد النسبي مو صفر.', r'\(np \ne 0\)')]),
          ('3', 'تناقض', r'Since \(mq, np \in \mathbb{Z}\) and \(np \ne 0\), \(x\) is rational, a contradiction.',
           [('طلع كسر من أعداد صحيحة، يعني نسبي، وهو غير نسبي. هذا التناقض.', None)])])))

A.append(ablock('الجذر · توأم 5.18: المجموع', 's-rsum', 'q-rsum', rows([
    ('1', 'نفرض', r'Assume, to the contrary, that \(r\) is rational, \(x\) is irrational, and \(r + x\) is rational.',
     [('نفس فكرة الضرب: نفرض إن المجموع نسبي، ونطلّع العدد غير النسبي لحاله.', None)]),
    ('2', 'نطلّعه', r'Then \(r = \frac{a}{b}\) and \(r + x = \frac{c}{d}\), where \(a, b, c, d \in \mathbb{Z}\), \(b, d \ne 0\). So ' + k1(r'\(x = (r + x) - r\)') + r' \(= \frac{c}{d} - \frac{a}{b} = \frac{bc - ad}{bd}\).',
     [('نطرح النسبي من المجموع، فيبقى العدد غير النسبي.', r'\(x = (r + x) - r\)'),
      ('ونطرح الكسرين بتوحيد المقامات: نضرب فوق وتحت.', r'\(\frac{c}{d} - \frac{a}{b} = \frac{bc - ad}{bd}\)')]),
    ('3', 'تناقض', r'Since \(bc - ad, bd \in \mathbb{Z}\) and \(bd \ne 0\), \(x\) is rational, a contradiction.',
     [('طلع كسر من أعداد صحيحة والمقام مو صفر، يعني نسبي، وهو غير نسبي.', None)])])))

save('c_q2.html', P)
save_ans('3_rt', A)
