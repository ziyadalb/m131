# Quick edition, chapter 6, lesson 1: the principle itself, least elements and well-ordered sets.
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from h5 import *
from qh import twins, k1, rows, ar_ok, faq, ablock, save_ans, method

UQ = 'الوحدة 1 · المبدأ والترتيب الحسن · 6.1'
SOLT = 'الحل: السطر الإنجليزي هو اللي تكتبه، وتحته كيف وليش'

METHOD = method([
    ('1. «هل المجموعة مرتبة ترتيب حسن؟»', [
        ('المعنى: كل مجموعة جزئية منها، غير خالية، لها أصغر عنصر.', r'well-ordered'),
        ('لو المجموعة منتهية، أو أعداد صحيحة تبدأ من عدد معيّن: نعم.', r'\(\{2, 3, 6, 10\},\ \ \{i \in \mathbb{Z} : i \ge m\}\)'),
        ('لو لقيت مجموعة جزئية منها ما لها أصغر عنصر: لا، واكتبها.', r'\((0, 1) \subseteq [0, 1]\)')]),
    ('2. «وش أصغر عنصر؟»', [
        ('لو أصغر حد داخل المجموعة، هو أصغر عنصر. ولو برا المجموعة، ما لها أصغر عنصر.', r'\([0, 1]:\ 0,\ \ \ (0, 1):\ \text{none}\)')]),
    ('3. «برهن إن أصغر عنصر وحيد»', [
        ('نفرض فيه اثنين. كل واحد أصغر من أو يساوي الثاني، فهم متساويين.', r'\(m_2 \ge m_1,\ \ m_1 \ge m_2\)')]),
    ('4. «برهن مبدأ الاستقراء»', [
        ('ست أسطر تحفظها: نفرض العكس، ونجمع الأعداد اللي تخرب في مجموعة، وناخذ أصغرها. هو مو الواحد، فاللي قبله يمشي، فهو يمشي. تناقض.', r'\(S = \{n \in \mathbb{N} : P(n) \text{ is false}\}\)')])])

SOL = [('1', 'نفرض', k1('Assume, to the contrary, that the theorem is false.') + r' Then conditions (1) and (2) are satisfied but there exist some positive integers \(n\) for which \(P(n)\) is a false statement.',
           [('نفرض العكس: الشرطين صح، بس فيه أعداد الجملة عندها غلط.', None)]),
          ('2', 'المجموعة', k1(r'Let \(S = \{n \in \mathbb{N} : P(n) \text{ is false}\}\).'),
           [('نجمع كل الأعداد اللي الجملة عندها غلط في مجموعة. وهي مو خالية، لأننا فرضنا إن فيه أعداد كذا.', None)]),
          ('3', 'أصغرها', r'Since \(S\) is a nonempty subset of \(\mathbb{N}\), it follows by the ' + k1('Well-Ordering Principle') + r' that \(S\) contains a least element \(s\).',
           [('مبدأ الترتيب الحسن: أي مجموعة جزئية غير خالية من الأعداد الطبيعية لها أصغر عنصر. نسميه حرف.', r'\(s\)')]),
          ('4', 'مو 1', r'Since \(P(1)\) is true, \(1 \notin S\). Thus, \(s \ge 2\) and \(s - 1 \in \mathbb{N}\).',
           [('الشرط الأول يقول الجملة صح عند الواحد، فالواحد مو في المجموعة. فأصغر عنصر 2 أو أكبر، واللي قبله عدد طبيعي.', r'\(s \ge 2\)')]),
          ('5', 'اللي قبله', r'Therefore, \(s - 1 \notin S\) and so \(P(s-1)\) is a true statement. By condition (2), \(P(s)\) is also true and so \(s \notin S\).',
           [('اللي قبل أصغر عنصر أصغر منه، فما يمكن يكون في المجموعة. يعني الجملة عنده صح.', r'\(s - 1 \lt s\)'),
            ('والشرط الثاني ينقل الصح من أي عدد للي بعده. فالجملة صح عند أصغر عنصر نفسه.', r'\(P(s-1) \Rightarrow P(s)\)')]),
          ('6', 'تناقض', r'This, however, contradicts our assumption that \(s \in S\).',
           [('طلع أصغر عنصر مو في المجموعة، وإحنا أخذناه منها. هذا تناقض، فالمبدأ صحيح.', None)])]

P = []
P.append(page('p-u1', UQ, 'top', 'برهان مبدأ الاستقراء' + tag('past', '3 درجات') + tag('sol', '20 دقيقة'),
    METHOD +
    qbox(r'<span class="lb">8-</span> For each positive integer \(n\), let \(P(n)\) be a statement. If (1) \(P(1)\) is true and (2) the implication: \(P(k) \Rightarrow P(k+1)\), is true for every positive integer \(k\), then \(P(n)\) is true for every positive integer \(n\). <span class="mk">(3 marks)</span>',
         '', lab='السؤال · ميد 1447 (وبرهانه في السلايدات)') +
    rows(SOL[:4], title=SOLT), style='gap:2mm'))

P.append(page('p-u1x', UQ, 'top', 'برهان المبدأ (تكملة)، والتمارين',
    rows(SOL[4:], title='تكملة الحل') +
    faq([('ليش برهان بالتناقض؟',
          [('الجملة عن كل الأعداد، وما نقدر نجرّبها كلها. فنفرض إن فيه عدد يخرب، ونوصل لشي مستحيل.', None)]),
         ('وش دخل الترتيب الحسن هنا؟',
          [('هو اللي يعطينا أصغر عدد يخرب. بدونه ما نقدر نقول «ناخذ أصغرها».', r'Well-Ordering Principle')]),
         ('ليش أصغر عنصر ما يمكن يكون الواحد؟',
          [('لأن الشرط الأول يقول الجملة صح عند الواحد. فالواحد مو من الأعداد اللي تخرب.', r'\(P(1)\) is true \(\Rightarrow 1 \notin S\)')]),
         ('وش أكتب في الاختبار بالضبط؟',
          [('الأسطر الإنجليزية الست بنفس الترتيب، لأن كل سطر يعتمد على اللي قبله.', None)])]) +
    twins([('q-least', 'السلايدات', r'Which of the following sets has a least element: \(\mathbb{N}\), \([0, 1]\), \((0, 1)\), and \(A = \{\frac{1}{n} : n \in \mathbb{N}\}\)?', 's-least'),
           ('q-wo', 'السلايدات', r'Is \(S = \{2, 3, 6, 10\}\) well-ordered? Is \(S = [0, 1]\) well-ordered?', 's-wo'),
           ('q-61', 'الخطة · 6.1', EX['6.1'], 's-61'),
           ('q-uniq', 'السلايدات · نظرية', r'Prove that if a set \(A\) of real numbers has a least element, then \(A\) has a unique least element.', 's-uniq'),
           ('q-max', 'توأم', r'A number \(M\) in a set \(A \subseteq \mathbb{R}\) is a largest element of \(A\) if \(x \le M\) for every \(x \in A\). Prove that if \(A\) has a largest element, then \(A\) has a unique largest element.', 's-max')],
          'تمارين الدرس 1: من الأسهل للأصعب. حلها على ورقتك، وبعدها اضغط «الحل»'), style='gap:2.4mm'))

A = []
A.append(ablock('الدرس 1 · السلايدات: أصغر عنصر', 's-least', 'q-least', rows([
    ('1', 'الطبيعية', r'\(\mathbb{N}\) has a least element, namely 1.', [('أصغر عدد طبيعي هو الواحد.', None)]),
    ('2', 'المغلقة', r'\([0, 1]\) has a least element, namely 0.', [('القوس المربع يعني الصفر داخل المجموعة، وهو أصغر شي فيها.', r'\(0 \in [0, 1]\)')]),
    ('3', 'المفتوحة', r'\((0, 1)\) has no least element: for every \(x \in (0, 1)\), \(\frac{x}{2} \in (0, 1)\) and \(\frac{x}{2} \lt x\).',
     [('القوس العادي يعني الصفر برا. وأي عدد تختاره، نصه أصغر منه وداخل المجموعة.', r'\(0 \lt \frac{x}{2} \lt x\)')]),
    ('4', 'الكسور', r'\(A\) has no least element: for every \(\frac{1}{n} \in A\), \(\frac{1}{n+1} \in A\) and \(\frac{1}{n+1} \lt \frac{1}{n}\).',
     [('الكسور تصغر وتقرب من الصفر وما توصله. فأي كسر تختاره، الكسر اللي بعده أصغر منه.', r'\(1, \frac{1}{2}, \frac{1}{3}, \ldots\)')])])))

A.append(ablock('الدرس 1 · السلايدات: الترتيب الحسن', 's-wo', 'q-wo', rows([
    ('1', 'المنتهية', r'\(\{2, 3, 6, 10\}\) is well-ordered, since every nonempty finite set of real numbers is well-ordered.',
     [('أي مجموعة جزئية منها فيها أعداد قليلة، ونشوف أصغرها على طول.', None)]),
    ('2', 'الفترة', r'\([0, 1]\) is not well-ordered, since \((0, 1)\) is a nonempty subset of \([0, 1]\) having no least element.',
     [('صحيح إن لها أصغر عنصر، بس هذا ما يكفي. الشرط على كل مجموعة جزئية، والفترة المفتوحة داخلها وما لها أصغر عنصر.', r'\((0, 1) \subseteq [0, 1]\)')])])))

A.append(ablock('الدرس 1 · الخطة 6.1', 's-61', 'q-61', rows([
    ('(a)', 'لا', r'Not well-ordered: \(T = \{x \in \mathbb{Q} : x \gt -10\}\) is a nonempty subset of \(S\) with no least element.',
     [('الكسور اللي أكبر من سالب 10 تقرب منه وما لها أول. أي كسر تختاره، المتوسط بينه وبين سالب 10 كسر أصغر منه.', r'\(-10 \lt \frac{r - 10}{2} \lt r\)')]),
    ('(b)', 'نعم', r'Well-ordered, since \(S\) is a nonempty finite set.', [('خمسة أعداد بس، فهي منتهية.', None)]),
    ('(c)', 'لا', r'Not well-ordered: \(T = \{x \in \mathbb{Q} : 0 \lt x \le 1\}\) is a nonempty subset of \(S\) with no least element.',
     [('نفس فكرة الفترة المفتوحة: نص أي كسر موجب كسر موجب أصغر منه.', r'\(0 \lt \frac{x}{2} \lt x\)')]),
    ('(d)', 'نعم', r'Well-ordered: every nonempty subset of \(S\) is a nonempty subset of \(\mathbb{N}\), so it has a least element by the Well-Ordering Principle.',
     [('الأعداد الأولية أعداد طبيعية. وأي مجموعة جزئية غير خالية من الطبيعية لها أصغر عنصر.', None)])])))

A.append(ablock('الدرس 1 · السلايدات: أصغر عنصر وحيد', 's-uniq', 'q-uniq', rows([
    ('1', 'نفرض', r'Let \(m_1\) and \(m_2\) be least elements of \(A\).', [('عشان نثبت «وحيد»، نفرض فيه اثنين ونوري إنهم نفس العدد.', None)]),
    ('2', 'نقارن', r'Since \(m_1\) is a least element, \(m_2 \ge m_1\). Also, since \(m_2\) is a least element, \(m_1 \ge m_2\).',
     [('الأصغر أصغر من أو يساوي كل عنصر، والثاني واحد من العناصر. ونفس الشي بالعكس.', None)]),
    ('3', 'الختام', r'Therefore, \(m_1 = m_2\).', [('كل واحد أكبر من أو يساوي الثاني، فلازم يتساوون.', None)])])))

A.append(ablock('الدرس 1 · توأم: أكبر عنصر وحيد', 's-max', 'q-max', rows([
    ('1', 'نفرض', r'Let \(M_1\) and \(M_2\) be largest elements of \(A\).', []),
    ('2', 'نقارن', r'Since \(M_1\) is a largest element and \(M_2 \in A\), \(M_2 \le M_1\). Since \(M_2\) is a largest element and \(M_1 \in A\), \(M_1 \le M_2\).',
     [('نفس برهان الأصغر بالضبط، بس الإشارة تنقلب.', None)]),
    ('3', 'الختام', r'Therefore, \(M_1 = M_2\).', [])])))

save('c_1pmi.html', P)
save_ans('1_u1', A)
