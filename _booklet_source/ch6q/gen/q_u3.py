# Quick edition, chapter 6, lesson 3: divisibility, inequalities, other starting points, and the rest of 6.1/6.2.
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from h5 import *
from qh import twins, k1, rows, ar_ok, faq, ablock, save_ans, method

UQ = 'الوحدة 3 · القسمة والمتباينات · 6.1 و6.2'
SOLT = 'الحل: السطر الإنجليزي هو اللي تكتبه، وتحته كيف وليش'

METHOD = method([
    ('1. «يقسم» مع أس', [
        ('الفرض: اكتبه «يساوي العدد ضرب عدد صحيح»، وانقل الباقي عشان يصير الأس لحاله.', r'\(4^{3k} - 1 = 9x\ \Rightarrow\ 4^{3k} = 9x + 1\)'),
        ('الخطوة: افصل الأس في المطلوب، وعوّض، وطلّع العدد عامل مشترك.', r'\(4^{3k+3} - 1 = 64 \cdot 4^{3k} - 1\)'),
        ('ولو فيه أسين: نفس الشي، تطلّع واحد منهم من الفرض وتعوّضه.', r'\(3^{4k+1} = 7x + 5^{2k-1}\)')]),
    ('2. «أكبر من» مع أس', [
        ('ابدأ من الطرف اليسار للمطلوب، وافصل الأس، واستخدم الفرض. هنا تجيك «أكبر من».', r'\(2^{k+1} = 2 \cdot 2^k \gt 2k^2\)'),
        ('بعدها كبّر بالشرط خطوة خطوة، لين توصل الطرف اليمين للمطلوب.', r'\(2k^2 \ge \cdots \gt (k+1)^2\)'),
        ('ولو الشرط ما يمشي مع أول عدد، افصله وتحقق منه لحاله.', r'When \(k = 0\), \(\ldots\)')]),
    ('3. البداية مو الواحد', [('الأساس من أول عدد في الجملة، والفرض فيه نفس الشرط.', r'\(n \ge 5\): base \(n = 5\), assume \(k \ge 5\)')]),
    ('4. أعداد أو مجموعات كثيرة', [('افصل آخر واحد، واستخدم حالة الاثنين، وبعدها الفرض.', r'\(x_1 \cdots x_{k+1} = (x_1 \cdots x_k)\, x_{k+1}\)')]),
    ('5. «أصغر مثال مضاد»', [('تناقض: نفرض إن فيه أعداد تخرب، وناخذ أصغرها. نكتبه عدد أصغر منه وزايد، والأصغر يمشي، فنوصل إن أصغرها يمشي.', r'\(m = k + 1,\ \ 0 \le k \lt m\)')])])

EX5 = [('1', 'الأساس', k1('We proceed by induction.') + r' When \(n = 0\), \(4^{3n} - 1 = 0\). Since \(9 \mid 0\), the statement is true when \(n = 0\).',
           [('«غير سالب» يعني نبدأ من الصفر. وأي عدد أس صفر يطلع واحد.', r'\(4^0 - 1 = 1 - 1 = 0\)'),
            ('والصفر يقبل القسمة على أي عدد، لأنه تسعة ضرب صفر.', r'\(0 = 9 \cdot 0\)')]),
          ('2', 'الفرض', k1('Assume that') + r' \(9 \mid (4^{3k} - 1)\), where \(k\) is a nonnegative integer.', []),
          ('3', 'المطلوب', k1('We show that') + r' \(9 \mid (4^{3k+3} - 1)\).',
           [('الحرف يصير العدد اللي بعده: ثلاثة ضرب العدد اللي بعده تطلع ثلاثة أضعاف الحرف وزايد ثلاثة.', r'\(3(k+1) = 3k + 3\)')]),
          ('4', 'الخطوة', r'Since \(9 \mid (4^{3k} - 1)\), it follows that \(4^{3k} - 1 = 9x\) for some integer \(x\). Hence \(4^{3k} = 9x + 1\). Now observe that \(4^{3k+3} - 1 = 4^3 \cdot 4^{3k} - 1 = 64(9x + 1) - 1 = 64 \cdot 9x + 63 = 9(64x + 7)\).',
           [('التريك: نكتب الفرض «تسعة ضرب عدد صحيح»، وننقل الواحد عشان يصير الأس لحاله.', r'\(4^{3k} = 9x + 1\)'),
            ('نفصل الأس: الأس الجديد هو القديم وزايد ثلاثة، والأربعة أس ثلاثة تساوي 64.', r'\(4^{3k+3} = 4^3 \cdot 4^{3k}\)'),
            ('نعوّض ونفك القوس. و63 فيها تسعة سبع مرات، فنطلّع التسعة عامل مشترك.', r'\(64 - 1 = 63 = 9 \cdot 7\)')]),
          ('5', 'الختام', r'Since \(64x + 7\) is an integer, \(9 \mid (4^{3k+3} - 1)\). ' + k1('By the Principle of Mathematical Induction,') + r' \(9 \mid (4^{3n} - 1)\) for every nonnegative integer \(n\).',
           [('قل إن اللي في القوس عدد صحيح، وبعدها اسم المبدأ.', None)])]

P = []
P.append(page('p-u3', UQ, 'cand', 'القسمة بالاستقراء' + tag('sol', '45 دقيقة'),
    METHOD +
    qbox(r'<span class="lb">Result.</span> For every nonnegative integer \(n\), \(9 \mid (4^{3n} - 1)\).', '', lab='السلايدات · مثال 5 (وهو 6.12 في الكتاب)') +
    rows(EX5[:3], title=SOLT), style='gap:2mm'))

P.append(page('p-u3b', UQ, 'cand', 'مثال 5 (تكملة)، والمتباينة' + tag('sol', 'تابع الدرس 3'),
    rows(EX5[3:], title='تكملة الحل') +
    qbox(r'<span class="lb">Result.</span> For every integer \(n \ge 5\), \(2^n \gt n^2\).', '', lab='السلايدات · مثال 4 (وهو 6.10 في الكتاب)') +
    rows([('1', 'الأساس', r'We proceed by induction. Since \(2^5 \gt 5^2\), the inequality holds for \(n = 5\).',
           [('الجملة «لكل عدد من خمسة وفوق»، فالأساس عند الخمسة مو الواحد.', r'\(2^5 = 32 \gt 25 = 5^2\)')]),
          ('2', 'الفرض', k1(r'Assume that \(2^k \gt k^2\), where \(k \ge 5\).'),
           [('لازم تكتب الشرط في الفرض، لأنك بتستخدمه في الخطوة.', r'\(k \ge 5\)')]),
          ('3', 'المطلوب', r'We show that \(2^{k+1} \gt (k+1)^2\).', []),
          ('4', 'الخطوة', r'Observe that \(2^{k+1} = 2 \cdot 2^k \gt 2k^2 = k^2 + k^2 \ge k^2 + 5k = k^2 + 2k + 3k \ge k^2 + 2k + 15 \gt k^2 + 2k + 1 = (k+1)^2\).',
           [('نفصل الأس، ونستخدم الفرض: نضرب طرفيه في اثنين. هنا جات «أكبر من».', r'\(2 \cdot 2^k \gt 2k^2\)'),
            ('ضعف المربع نكتبه مربعين، ونكبّر الثاني بالشرط: الحرف خمسة أو أكبر، فمربعه أكبر من أو يساوي خمسة أضعافه.', r'\(k^2 = k \cdot k \ge 5k\)'),
            ('خمسة أضعافه نكتبها ضعفين وثلاثة أضعاف. والثلاثة أضعاف أكبر من أو يساوي 15، و15 أكبر من الواحد.', r'\(3k \ge 15 \gt 1\)'),
            ('وليش كذا بالضبط؟ لأن الهدف مفكوك هو المربع وضعفين وواحد، فنرتّب السلسلة عشان توصل له.', r'\((k+1)^2 = k^2 + 2k + 1\)')]),
          ('5', 'الختام', r'Therefore, \(2^{k+1} \gt (k+1)^2\). By the Principle of Mathematical Induction, \(2^n \gt n^2\) for every integer \(n \ge 5\).', [])],
         title=SOLT), style='gap:2mm'))

P.append(page('p-u3x', UQ, 'cand', 'القسمة والمتباينات (أسئلة، وتمارين)',
    faq([('ليش هالمتباينة تبدأ من الخمسة؟',
          [('لأنها تخرب قبلها: عند الأربعة الطرفين متساويين.', r'\(2^4 = 16 = 4^2\)')]),
         ('وش فرق «يقسم» عن المتباينة في الخطوة؟',
          [('في القسمة نعوّض الفرض كمساواة. وفي المتباينة نستخدمه كـ«أكبر من»، وبعدها نكمّل بالشرط.', None)]),
         ('وش اللي يخلينا نبدأ من أي عدد؟',
          [('نظرية في السلايدات: الأعداد الصحيحة اللي تبدأ من عدد معيّن مرتبة ترتيب حسن، فالاستقراء يشتغل منها.', r'\(\{i \in \mathbb{Z} : i \ge m\}\) is well-ordered')])]) +
    twins([('q-611b', 'الكتاب · 6.11', r'Prove that \(3 \mid (2^{2n} - 1)\) for every nonnegative integer \(n\).', 's-611b'),
           ('q-616', 'الخطة · 6.16', EX['6.16'], 's-616'),
           ('q-ex3', 'السلايدات · مثال 3', r'Prove that \(2^n \gt n\) for every nonnegative integer \(n\).', 's-ex3'),
           ('q-622', 'الخطة · 6.22', EX['6.22'], 's-622'),
           ('q-627', 'الخطة · 6.27', EX['6.27'], 's-627'),
           ('q-619', 'الخطة · 6.19', EX['6.19'], 's-619'),
           ('q-pa', 'السلايدات · نظرية', r'Prove that if \(A\) is a finite set of cardinality \(n \ge 0\), then the cardinality of its power set \(\mathcal{P}(A)\) is \(2^n\).', 's-pa'),
           ('q-614', 'الكتاب · 6.14', r'Let \(x \in \mathbb{Z}\). Prove that for every integer \(n \ge 2\), \(x^n\) is even if and only if \(x\) is even.', 's-614'),
           ('q-615', 'الكتاب · 6.15', r'Prove that if \(A_1, A_2, \ldots, A_n\) are \(n \ge 2\) sets, then \(\overline{A_1 \cup A_2 \cup \cdots \cup A_n} = \overline{A_1} \cap \overline{A_2} \cap \cdots \cap \overline{A_n}\).', 's-615'),
           ('q-ex9', 'السلايدات · مثال 9', r'Use a proof by minimum counterexample to prove that \(6 \mid (n^3 - n)\) for every positive integer \(n\).', 's-ex9'),
           ('q-ex10', 'السلايدات · مثال 10', r'Use a proof by minimum counterexample to prove that \(3 \mid (2^{2n} - 1)\) for every nonnegative integer \(n\).', 's-ex10')],
          'تمارين الدرس 3: حلها على ورقتك، وبعدها اضغط «الحل»'), style='gap:2.4mm'))

A = []
A.append(ablock('الدرس 3 · الكتاب 6.11', 's-611b', 'q-611b', rows([
    ('1', 'الأساس', r'We proceed by induction. When \(n = 0\), \(2^{2n} - 1 = 0\). Since \(3 \mid 0\), the statement is true for \(n = 0\).', []),
    ('2', 'الفرض', r'Assume that \(3 \mid (2^{2k} - 1)\), where \(k\) is a nonnegative integer.', []),
    ('3', 'المطلوب', r'We show that \(3 \mid (2^{2k+2} - 1)\).', []),
    ('4', 'الخطوة', r'Since \(3 \mid (2^{2k} - 1)\), \(2^{2k} - 1 = 3x\) for some integer \(x\), so \(2^{2k} = 3x + 1\). Then \(2^{2k+2} - 1 = 4 \cdot 2^{2k} - 1 = 4(3x + 1) - 1 = 12x + 3 = 3(4x + 1)\).',
     [('نفس خطوات مثال 5: الأس زاد اثنين، فنضرب في اثنين تربيع، يعني أربعة.', r'\(2^{2k+2} = 2^2 \cdot 2^{2k}\)'),
      ('وأربعة ناقص واحد تطلع ثلاثة، فنطلّع الثلاثة عامل مشترك.', r'\(12x + 3 = 3(4x + 1)\)')]),
    ('5', 'الختام', r'Since \(4x + 1 \in \mathbb{Z}\), \(3 \mid (2^{2k+2} - 1)\). By the Principle of Mathematical Induction, \(3 \mid (2^{2n} - 1)\) for every nonnegative integer \(n\).', [])])))

A.append(ablock('الدرس 3 · الخطة 6.16', 's-616', 'q-616', rows([
    ('1', 'الأساس', r'We proceed by induction. When \(n = 1\), \(3^{4n+1} - 5^{2n-1} = 3^5 - 5 = 238 = 7 \cdot 34\). So the statement is true for \(n = 1\).',
     [('ثلاثة أس خمسة تساوي 243، وناقص خمسة تطلع 238، وهي سبعة ضرب 34.', r'\(3^5 = 243\)')]),
    ('2', 'الفرض', r'Assume that \(7 \mid (3^{4k+1} - 5^{2k-1})\) for a positive integer \(k\). Then \(3^{4k+1} - 5^{2k-1} = 7x\) for some integer \(x\), so \(3^{4k+1} = 7x + 5^{2k-1}\).',
     [('فيه أسين، فنطلّع الأول من الفرض ونخلي الثاني معه.', None)]),
    ('3', 'المطلوب', r'We show that \(7 \mid (3^{4k+5} - 5^{2k+1})\).',
     [('الأس الأول زاد أربعة، والثاني زاد اثنين.', r'\(4(k+1) + 1 = 4k + 5,\ \ 2(k+1) - 1 = 2k + 1\)')]),
    ('4', 'الخطوة', r'Observe that \(3^{4k+5} - 5^{2k+1} = 3^4 \cdot 3^{4k+1} - 5^2 \cdot 5^{2k-1} = 81(7x + 5^{2k-1}) - 25 \cdot 5^{2k-1} = 7 \cdot 81x + 56 \cdot 5^{2k-1} = 7(81x + 8 \cdot 5^{2k-1})\).',
     [('نفصل كل أس: ثلاثة أس أربعة تساوي 81، وخمسة تربيع 25.', r'\(3^4 = 81,\ \ 5^2 = 25\)'),
      ('بعد التعويض يبقى 81 ناقص 25 من نفس الحد، وتطلع 56، وهي سبعة ضرب ثمانية.', r'\(81 - 25 = 56 = 7 \cdot 8\)')]),
    ('5', 'الختام', r'Since \(81x + 8 \cdot 5^{2k-1} \in \mathbb{Z}\), \(7 \mid (3^{4k+5} - 5^{2k+1})\). By the Principle of Mathematical Induction, the statement is true for every positive integer \(n\).', [])])))

A.append(ablock('الدرس 3 · السلايدات مثال 3', 's-ex3', 'q-ex3', rows([
    ('1', 'الأساس', r'We proceed by induction. The inequality holds for \(n = 0\) since \(2^0 = 1 \gt 0\).', []),
    ('2', 'الفرض', r'Assume that \(2^k \gt k\), where \(k\) is a nonnegative integer.', []),
    ('3', 'المطلوب', r'We show that \(2^{k+1} \gt k + 1\).', []),
    ('4', 'الصفر', r'When \(k = 0\), we have \(2^{k+1} = 2 \gt 1 = k + 1\).',
     [('السلسلة الجاية تحتاج الحرف واحد أو أكبر، فالصفر نتحقق منه لحاله.', None)]),
    ('5', 'الخطوة', r'We therefore assume that \(k \ge 1\). Then \(2^{k+1} = 2 \cdot 2^k \gt 2k = k + k \ge k + 1\).',
     [('نفصل الأس، ونستخدم الفرض. وضعف الحرف هو الحرف مرتين، والثاني أكبر من أو يساوي واحد.', r'\(k + k \ge k + 1\)')]),
    ('6', 'الختام', r'By the Principle of Mathematical Induction, \(2^n \gt n\) for every nonnegative integer \(n\).', [])])))

A.append(ablock('الدرس 3 · الخطة 6.22', 's-622', 'q-622', rows([
    ('1', 'الأساس', r'We proceed by induction. Since \(3^1 = 3 \gt 1 = 1^2\), the inequality holds for \(n = 1\).', []),
    ('2', 'الفرض', r'Assume that \(3^k \gt k^2\) for a positive integer \(k\).', []),
    ('3', 'المطلوب', r'We show that \(3^{k+1} \gt (k+1)^2\).', []),
    ('4', 'الواحد', r'When \(k = 1\), \(3^{k+1} = 9 \gt 4 = (k+1)^2\).', [('السلسلة تحتاج الحرف اثنين أو أكبر، فالواحد نتحقق منه لحاله.', None)]),
    ('5', 'الخطوة', r'So assume that \(k \ge 2\). Then \(3^{k+1} = 3 \cdot 3^k \gt 3k^2 = k^2 + k^2 + k^2 \ge k^2 + 2k + 2k \ge k^2 + 2k + 4 \gt k^2 + 2k + 1 = (k+1)^2\).',
     [('ثلاثة أضعاف المربع نكتبها ثلاث مربعات، ونخلي الأول زي ما هو.', r'\(3k^2 = k^2 + k^2 + k^2\)'),
      ('والحرف اثنين أو أكبر، فمربعه أكبر من أو يساوي ضعفه، وضعفه أكبر من أو يساوي أربعة.', r'\(k^2 \ge 2k,\ \ 2k \ge 4\)')]),
    ('6', 'الختام', r'By the Principle of Mathematical Induction, \(3^n \gt n^2\) for every positive integer \(n\).', [])])))

A.append(ablock('الدرس 3 · الخطة 6.27', 's-627', 'q-627', rows([
    ('1', 'الأساس', r'We proceed by induction. Since \(1 \le 2 - \frac{1}{1} = 1\), the inequality holds for \(n = 1\).', []),
    ('2', 'الفرض', r'Assume that \(1 + \frac{1}{4} + \cdots + \frac{1}{k^2} \le 2 - \frac{1}{k}\) for a positive integer \(k\).', []),
    ('3', 'المطلوب', r'We show that \(1 + \frac{1}{4} + \cdots + \frac{1}{(k+1)^2} \le 2 - \frac{1}{k+1}\).', []),
    ('4', 'الخطوة', r'Observe that \(1 + \frac{1}{4} + \cdots + \frac{1}{(k+1)^2} \le 2 - \frac{1}{k} + \frac{1}{(k+1)^2} = 2 - \frac{k^2 + k + 1}{k(k+1)^2} \lt 2 - \frac{k^2 + k}{k(k+1)^2} = 2 - \frac{1}{k+1}\).',
     [('نفصل آخر حد، ونعوّض الفرض. هنا تجي «أصغر من أو يساوي».', r'\(\big[\ldots\big] \le 2 - \frac{1}{k}\)'),
      ('اللي ننقصه من الاثنين نخليه كسر واحد بمقام موحّد.', r'\(\frac{1}{k} - \frac{1}{(k+1)^2} = \frac{k^2 + k + 1}{k(k+1)^2}\)'),
      ('التريك: لو صغّرنا البسط ننقص أقل، فالناتج يكبر. وبعدها الكسر يختصر.', r'\(\frac{k^2 + k}{k(k+1)^2} = \frac{k(k+1)}{k(k+1)^2} = \frac{1}{k+1}\)')]),
    ('5', 'الختام', r'By the Principle of Mathematical Induction, the inequality holds for every positive integer \(n\).', [])])))

A.append(ablock('الدرس 3 · الخطة 6.19', 's-619', 'q-619', rows([
    ('1', 'الأساس', r'We proceed by induction. For \(n = 2\), the implication is the given fact: if \(x_1 x_2 = 0\), then \(x_1 = 0\) or \(x_2 = 0\).',
     [('الجملة تبدأ من الاثنين، وحالة الاثنين معطاة في السؤال.', None)]),
    ('2', 'الفرض', r'Assume for an integer \(k \ge 2\) that if \(x_1, x_2, \ldots, x_k\) are any \(k\) real numbers with \(x_1 x_2 \cdots x_k = 0\), then at least one of them is 0.', []),
    ('3', 'المطلوب', r'Let \(x_1, x_2, \ldots, x_{k+1}\) be real numbers with \(x_1 x_2 \cdots x_{k+1} = 0\). We show that at least one of them is 0.', []),
    ('4', 'الخطوة', r'Observe that \((x_1 x_2 \cdots x_k)\, x_{k+1} = 0\). By the fact for two numbers, \(x_1 x_2 \cdots x_k = 0\) or \(x_{k+1} = 0\). If \(x_{k+1} = 0\), we are done. If \(x_1 x_2 \cdots x_k = 0\), then by the inductive hypothesis, \(x_i = 0\) for some \(i\) with \(1 \le i \le k\).',
     [('التريك: نشوف حاصل الضرب كعددين بس: الكبير بين القوسين، وآخر واحد.', r'\((x_1 \cdots x_k) \cdot x_{k+1}\)'),
      ('حالة الاثنين تقول واحد منهم صفر. لو آخر واحد خلصنا، ولو القوس نستخدم الفرض.', None)]),
    ('5', 'الختام', r'By the Principle of Mathematical Induction, the implication is true for every integer \(n \ge 2\).', [])])))

A.append(ablock('الدرس 3 · السلايدات: عدد المجموعات الجزئية', 's-pa', 'q-pa', rows([
    ('1', 'الأساس', r'We proceed by induction. If \(|A| = 0\), then \(A = \emptyset\), so \(\mathcal{P}(A) = \{\emptyset\}\) and \(|\mathcal{P}(A)| = 1 = 2^0\).',
     [('المجموعة الخالية لها مجموعة جزئية وحدة: نفسها.', None)]),
    ('2', 'الفرض', r'Assume that if \(B\) is any set with \(|B| = k\) for some nonnegative integer \(k\), then \(|\mathcal{P}(B)| = 2^k\).', []),
    ('3', 'المطلوب', r'Let \(C = \{c_1, c_2, \ldots, c_{k+1}\}\). We show that \(|\mathcal{P}(C)| = 2^{k+1}\).', []),
    ('4', 'الخطوة', r'By the inductive hypothesis, there are \(2^k\) subsets of \(\{c_1, \ldots, c_k\}\), that is, \(2^k\) subsets of \(C\) not containing \(c_{k+1}\). Every subset of \(C\) containing \(c_{k+1}\) is \(D \cup \{c_{k+1}\}\), where \(D \subseteq \{c_1, \ldots, c_k\}\), and again there are \(2^k\) such subsets. So \(|\mathcal{P}(C)| = 2^k + 2^k = 2^{k+1}\).',
     [('نقسم المجموعات الجزئية قسمين: اللي ما فيها آخر عنصر، واللي فيها.', None),
      ('اللي ما فيها مجموعات جزئية من المجموعة بدون آخر عنصر، وعددها من الفرض. واللي فيها نفس العدد، لأن كل وحدة منها وحدة من الأولى وزايد آخر عنصر.', r'\(2^k + 2^k = 2 \cdot 2^k = 2^{k+1}\)')]),
    ('5', 'الختام', r'By the Principle of Mathematical Induction, if \(|A| = n\), then \(|\mathcal{P}(A)| = 2^n\) for every nonnegative integer \(n\).', [])])))

A.append(ablock('الدرس 3 · الكتاب 6.14', 's-614', 'q-614', rows([
    ('1', 'الأساس', r'We proceed by induction. For \(n = 2\): if \(x = 2a\), then \(x^2 = 2(2a^2)\) is even; if \(x = 2a + 1\), then \(x^2 = 2(2a^2 + 2a) + 1\) is odd. So \(x^2\) is even if and only if \(x\) is even.',
     [('نشيّك الحالتين: الزوجي مربعه زوجي، والفردي مربعه فردي. فالمربع زوجي بالضبط لما العدد زوجي.', None)]),
    ('2', 'الفرض', r'Assume for an integer \(k \ge 2\) that \(x^k\) is even if and only if \(x\) is even.', []),
    ('3', 'المطلوب', r'We show that \(x^{k+1}\) is even if and only if \(x\) is even.', []),
    ('4', 'الاتجاه 1', r'If \(x\) is even, then \(x = 2a\), so \(x^{k+1} = 2(2^k a^{k+1})\) is even.',
     [('الزوجي أس أي عدد يظل زوجي: نطلّع منه اثنين.', r'\((2a)^{k+1} = 2 \cdot 2^k a^{k+1}\)')]),
    ('5', 'الاتجاه 2', r'If \(x\) is odd, then \(x^k\) is odd by the inductive hypothesis, so \(x^{k+1} = x \cdot x^k\) is a product of two odd integers, which is odd.',
     [('هذا عكس النقيض: نثبت إن الفردي يعطي فردي. والفرض يقول الأس الأصغر فردي، وفردي ضرب فردي يطلع فردي.', r'\(x^{k+1} = x \cdot x^k\)')]),
    ('6', 'الختام', r'Hence \(x^{k+1}\) is even if and only if \(x\) is even. By the Principle of Mathematical Induction, the result holds for every integer \(n \ge 2\).', [])])))

A.append(ablock('الدرس 3 · الكتاب 6.15', 's-615', 'q-615', rows([
    ('1', 'الأساس', r"We proceed by induction. For \(n = 2\), \(\overline{A_1 \cup A_2} = \overline{A_1} \cap \overline{A_2}\) is De Morgan's law.",
     [('حالة المجموعتين هي قانون دي مورغان اللي درسناه.', None)]),
    ('2', 'الفرض', r'Assume for an integer \(k \ge 2\) that \(\overline{A_1 \cup \cdots \cup A_k} = \overline{A_1} \cap \cdots \cap \overline{A_k}\) for any \(k\) sets.', []),
    ('3', 'المطلوب', r'Let \(A_1, \ldots, A_{k+1}\) be sets. We show that \(\overline{A_1 \cup \cdots \cup A_{k+1}} = \overline{A_1} \cap \cdots \cap \overline{A_{k+1}}\).', []),
    ('4', 'الخطوة', r'Observe that \(\overline{A_1 \cup \cdots \cup A_{k+1}} = \overline{(A_1 \cup \cdots \cup A_k) \cup A_{k+1}} = \overline{A_1 \cup \cdots \cup A_k} \cap \overline{A_{k+1}} = (\overline{A_1} \cap \cdots \cap \overline{A_k}) \cap \overline{A_{k+1}}\).',
     [('نفس تريك 6.19: نشوف الاتحاد الكبير كمجموعتين بس، ونطبّق قانون الاثنين.', r'\(\overline{X \cup Y} = \overline{X} \cap \overline{Y}\)'),
      ('وبعدها نعوّض اللي بين القوسين من الفرض.', None)]),
    ('5', 'الختام', r'By the Principle of Mathematical Induction, the result holds for every integer \(n \ge 2\).', [])])))

A.append(ablock('الدرس 3 · السلايدات مثال 9: أصغر مثال مضاد', 's-ex9', 'q-ex9', rows([
    ('1', 'نفرض', r'Assume, to the contrary, that there are positive integers \(n\) such that \(6 \nmid (n^3 - n)\). Then there is a smallest such positive integer; call it \(m\).',
     [('نفرض إن فيه أعداد تخرب، وناخذ أصغرها. وهو موجود بسبب الترتيب الحسن.', None)]),
    ('2', 'مو صغير', r'If \(n = 1\), then \(n^3 - n = 0\); if \(n = 2\), then \(n^3 - n = 6\). Since \(6 \mid 0\) and \(6 \mid 6\), \(m \ge 3\). So we can write \(m = k + 2\), where \(1 \le k \lt m\).',
     [('الواحد والاثنين يمشون، فأصغر عدد يخرب ثلاثة أو أكبر. فنكتبه عدد أصغر منه وزايد اثنين.', None)]),
    ('3', 'نحسب', r'Observe that \(m^3 - m = (k+2)^3 - (k+2) = (k^3 + 6k^2 + 12k + 8) - (k + 2) = (k^3 - k) + (6k^2 + 12k + 6)\).',
     [('نفك المكعب، ونرتّب عشان يطلع نفس التعبير للعدد الأصغر.', r'\((k+2)^3 = k^3 + 6k^2 + 12k + 8\)')]),
    ('4', 'الأصغر', r'Since \(k \lt m\), \(6 \mid (k^3 - k)\). Hence \(k^3 - k = 6x\) for some integer \(x\). So \(m^3 - m = 6x + 6(k^2 + 2k + 1) = 6(x + k^2 + 2k + 1)\).',
     [('العدد الأصغر أصغر من أصغر عدد يخرب، فهو يمشي.', None)]),
    ('5', 'تناقض', r'Since \(x + k^2 + 2k + 1\) is an integer, \(6 \mid (m^3 - m)\), which produces a contradiction.', [])])))

A.append(ablock('الدرس 3 · السلايدات مثال 10: أصغر مثال مضاد', 's-ex10', 'q-ex10', rows([
    ('1', 'نفرض', r'Assume, to the contrary, that there are nonnegative integers \(n\) for which \(3 \nmid (2^{2n} - 1)\). Let \(m\) be the smallest such integer.', []),
    ('2', 'مو صفر', r'Since \(3 \mid (2^{2n} - 1)\) when \(n = 0\), \(m \ge 1\). So \(m = k + 1\), where \(0 \le k \lt m\). Thus \(3 \mid (2^{2k} - 1)\), so \(2^{2k} = 3x + 1\) for some integer \(x\).',
     [('الصفر يمشي، فأصغر عدد يخرب واحد أو أكبر. واللي قبله يمشي لأنه أصغر منه.', None)]),
    ('3', 'نحسب', r'Observe that \(2^{2m} - 1 = 2^{2k+2} - 1 = 4 \cdot 2^{2k} - 1 = 4(3x + 1) - 1 = 12x + 3 = 3(4x + 1)\).',
     [('نفس حساب الاستقراء بالضبط. الفرق بس في الكلام اللي قبله.', None)]),
    ('4', 'تناقض', r'Since \(4x + 1\) is an integer, \(3 \mid (2^{2m} - 1)\), which produces a contradiction.', [])])))

save('d_3div.html', P)
save_ans('3_u3', A)
