# Quick edition, chapter 5: proof by contradiction, "there is no smallest ..." and its family.
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from h5 import *
from qh import twins, k1, rows, ar_ok, faq, ablock, save_ans, tools

UQ = 'الوحدة 2 · التناقض · 5.2'
TITLE = 'ما فيه أصغر عدد'

CHAIN = chain(['نفرض فيه أصغر عدد', 'ناخذ نصه', 'النص أصغر منه', 'تناقض'])
IDEA = ar_ok('«ما فيه أصغر» ما نقدر نثبتها مباشرة، لأن الأعداد ما تنتهي. فنستخدم التناقض: نفرض إن فيه أصغر عدد، ونطلّع عدد أصغر منه. '
             'وهذا مستحيل، لأنه «الأصغر».<br><b>التريك:</b> نص العدد. نص أي عدد موجب يظل موجب، ويصير أصغر منه.<br><b>احفظ السلسلة:</b>' +
             CHAIN.replace('    <div class="chain">', '<div class="chain" style="margin:1mm 0 0">'), 'idea')

P = []
P.append(page('p-ns', UQ, 'top', TITLE + tag('past', '3 درجات') + tag('sol', '25 دقيقة'),
    qbox(r'<span class="lb">Prove or disprove:</span> There is no smallest positive real number. <span class="mk">(3 marks)</span>',
         '', lab='السؤال · ميد نوفمبر (وجا في ميد 1447 والبنات)') +
    idea(IDEA) +
    rows([('1', 'نفرض', k1('Assume, to the contrary, that') + r' there is a smallest positive real number \(r\).',
           [('نفرض العكس: فيه أصغر عدد موجب، ونسميه حرف عشان نتكلم عنه.', r'\(r\)')]),
          ('2', 'النص', r'Since \(0 \lt \frac{r}{2} \lt r\), the number \(\frac{r}{2}\) is a positive real number smaller than \(r\).',
           [('ليش النص؟ لأن نص أي عدد موجب يظل موجب، ويصير أصغر منه.', r'\(0 \lt \frac{r}{2} \lt r\)'),
            ('تأكد بالأرقام: نص الواحد هو نص، وهو موجب وأصغر من الواحد.', r'\(0 \lt 0.5 \lt 1\)')]),
          ('3', 'تناقض', r'This contradicts that \(r\) is the smallest positive real number.',
           [('لقينا عدد موجب أصغر من «الأصغر». هذا مستحيل، يعني فرضنا غلط.', None)])],
         title='الحل: السطر الإنجليزي هو اللي تكتبه، وتحته كيف وليش') +
    faq([('ليش النص بالذات؟',
          [('أي عدد بين الصفر والعدد يصلح، بس النص أسهل شي تكتبه وتثبته.', None)]),
         ('لو السؤال «ما فيه أكبر عدد سالب»؟',
          [('نفس الفكرة: نص العدد السالب يظل سالب، وأقرب للصفر، يعني أكبر منه.', r'\(r \lt \frac{r}{2} \lt 0:\ \ -1 \lt -0.5 \lt 0\)')]),
         ('لو السؤال عن الأعداد النسبية؟',
          [('لازم توري إن النص نسبي بعد: لو العدد كسر، نصه كسر.', r'\(r = \frac{a}{b}\ \Rightarrow\ \frac{r}{2} = \frac{a}{2b}\)')]),
         ('وش أكتب في الاختبار بالضبط؟',
          [('الأسطر الإنجليزية الثلاثة بس.', None)])]), style='gap:1.6mm'))

NEG = tools([('كيف تكتب أول سطر في التناقض: اقلب الجملة', [
    ('«ما فيه» تنقلب «فيه».', r'There is no smallest … \(\to\) there is a smallest …'),
    ('«غير نسبي» تنقلب «نسبي».', r'\(\sqrt{2}\) is irrational \(\to\) \(\sqrt{2}\) is rational'),
    ('«ولا واحد يقدر» تنقلب «فيه واحد يقدر».', r'No odd integer can … \(\to\) there exists an odd integer that can …'),
    ('«إذا الشرط فالنتيجة» تنقلب: الشرط صح، والنتيجة غلط، مع بعض.', r'If \(P\), then \(Q\) \(\to\) \(P\) and not \(Q\)'),
    ('«و» تنقلب «أو»، و«أو» تنقلب «و».', r'\(5 \nmid x\) and \(5 \nmid y\) \(\to\) \(5 \mid x\) or \(5 \mid y\)'),
    ('«ما يقسم» تنقلب «يقسم»، و«أصغر من» تنقلب «أكبر من أو يساوي».', r'\(\nmid\ \to\ \mid,\ \ \lt\ \to\ \ge\)')])])

P.append(page('p-nsx', UQ, 'top', TITLE + ' (العكس، والتمارين)',
    NEG +
    twins([('q-ns1', 'توأم', r'Prove that there is no largest negative real number.', 's-ns1'),
           ('q-512', 'الخطة · 5.12', EX['5.12'], 's-512'),
           ('q-sl6', 'السلايدات · مثال 6', r'Prove that no odd integer can be expressed as the sum of three even integers.', 's-sl6'),
           ('q-sl7', 'السلايدات · مثال 7', r'Prove that if \(a\) is an even integer and \(b\) is an odd integer, then \(4 \nmid (a^2 + 2b^2)\).', 's-sl7'),
           ('q-533', 'نوع جديد · 5.33', EX['5.33'], 's-533')],
          'تمارين ما فيه أصغر عدد: من الأسهل للأصعب. حلها على ورقتك، وبعدها اضغط «الحل»'), style='gap:2.4mm'))

A = []
A.append(ablock('التناقض · توأم: ما فيه أكبر عدد سالب', 's-ns1', 'q-ns1', rows([
    ('1', 'نفرض', r'Assume, to the contrary, that there is a largest negative real number \(r\).',
     [('نفس السطر الأول، بس «أكبر سالب».', None)]),
    ('2', 'النص', r'Since \(r \lt \frac{r}{2} \lt 0\), \(\frac{r}{2}\) is a negative real number larger than \(r\), a contradiction.',
     [('نص السالب يظل سالب، بس أقرب للصفر، يعني أكبر منه. مثلاً نص سالب واحد هو سالب نص.', r'\(-1 \lt -0.5 \lt 0\)')])])))

A.append(ablock('التناقض · الخطة 5.12', 's-512', 'q-512', rows([
    ('1', 'نفرض', r'Assume, to the contrary, that there is a largest negative rational number \(r\). Then \(r = \frac{a}{b}\), where \(a, b \in \mathbb{Z}\), \(b \ne 0\).',
     [('نسبي يعني كسر، فنكتبه بسط ومقام.', r'\(r = \frac{a}{b}\)')]),
    ('2', 'النص', r'Since \(r \lt \frac{r}{2} \lt 0\) and \(\frac{r}{2} = \frac{a}{2b}\) is rational, \(\frac{r}{2}\) is a negative rational number larger than \(r\), a contradiction.',
     [('نفس حركة التوأم. والزيادة الوحيدة: نوري إن النص نسبي، لأن بسطه ومقامه أعداد صحيحة والمقام مو صفر.', r'\(\frac{r}{2} = \frac{a}{2b}\)')])])))

A.append(ablock('التناقض · السلايدات مثال 6', 's-sl6', 'q-sl6', rows([
    ('1', 'نفرض', r'Assume, to the contrary, that an odd integer \(n\) satisfies \(n = x + y + z\) for some even integers \(x, y, z\).',
     [('«ما فيه» نثبتها بالتناقض: نفرض إن فيه عدد فردي يساوي مجموع ثلاث زوجيات.', None)]),
    ('2', 'نحسب', r'Then \(x = 2a\), \(y = 2b\), \(z = 2c\), where \(a, b, c \in \mathbb{Z}\). So \(n = 2a + 2b + 2c = 2(a + b + c)\), where \(a + b + c \in \mathbb{Z}\).',
     [('كل زوجي ضعف عدد صحيح، وكل واحد بحرف. وبعدها نطلّع 2 عامل مشترك.', r'\(2a + 2b + 2c = 2(a + b + c)\)')]),
    ('3', 'تناقض', r'Thus \(n\) is even, a contradiction.', [('طلع العدد زوجي، وإحنا فارضينه فردي.', None)])])))

A.append(ablock('التناقض · السلايدات مثال 7', 's-sl7', 'q-sl7', rows([
    ('1', 'نفرض', r'Assume, to the contrary, that \(a\) is even, \(b\) is odd, and \(4 \mid (a^2 + 2b^2)\). Then \(a = 2x\), \(b = 2y + 1\), and \(a^2 + 2b^2 = 4z\), where \(x, y, z \in \mathbb{Z}\).',
     [('نفرض الشرط وعكس النتيجة مع بعض. والعكس: 4 يقسم التعبير، يعني التعبير 4 ضرب عدد صحيح.', r'\(a^2 + 2b^2 = 4z\)')]),
    ('2', 'نحسب', r'So \((2x)^2 + 2(2y + 1)^2 = 4z\), that is, \(4x^2 + 8y^2 + 8y + 2 = 4z\). Hence \(2 = 4(z - x^2 - 2y^2 - 2y)\).',
     [('نفك الأقواس: مربع الفردي فيه زايد واحد في الآخر، والاثنين اللي قدامه يضاعفونه.', r'\(2(2y + 1)^2 = 8y^2 + 8y + 2\)'),
      ('وننقل كل الحروف للطرف الثاني عشان يبقى الرقم 2 لحاله، ونطلّع 4 عامل مشترك.', r'\(2 = 4z - 4x^2 - 8y^2 - 8y\)')]),
    ('3', 'تناقض', r'Thus \(4 \mid 2\), a contradiction.',
     [('يعني 4 يقسم 2، وهذا مستحيل لأن 2 أصغر من 4 ومو صفر.', None)])])))

A.append(ablock('التناقض · نوع جديد: الخطة 5.33', 's-533', 'q-533', rows([
    ('1', 'نفرض', r'Assume, to the contrary, that \(5 \nmid xy\) and that \(5 \mid x\) or \(5 \mid y\). Without loss of generality, \(5 \mid x\).',
     [('عكس «ما يقسم الأول وما يقسم الثاني» هو «يقسم الأول أو يقسم الثاني». عكس «و» هو «أو».', None),
      ('و«بدون خسارة العموم» معناها: الحالتين نفس الشي بالضبط، فنحل وحدة بس.', None)]),
    ('2', 'نحسب', r'Then \(x = 5a\), where \(a \in \mathbb{Z}\). So \(xy = 5(ay)\), where \(ay \in \mathbb{Z}\).',
     [('5 يقسم الأول، يعني الأول 5 ضرب عدد صحيح. نضرب في الثاني.', r'\(xy = 5ay = 5(ay)\)')]),
    ('3', 'تناقض', r'Thus \(5 \mid xy\), a contradiction.', [('طلع 5 يقسم حاصل الضرب، وإحنا فارضين إنه ما يقسمه.', None)])])))

save('c_2ns.html', P)
save_ans('2_ns', A)
