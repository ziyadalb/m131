# Final review of chapters 5 and 6: twelve cards, the past questions, the expected exam, and the answers.
import sys, os, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from h5 import *
from qh import twins, k1, rows, ar_ok, ablock, save_ans, method, brk, cells
from ex5 import EX as EX5
from ex6 import EX as EX6

class Seq(list):
    def __add__(self, other):
        return Seq(list(self) + list(other))

def card(cid, n, title, tags, groups):
    """compact box: one line per group, the group name in bold at the start of its line"""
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

def lst(title, items, lab):
    """a list of questions; it may continue on the next page between questions"""
    h = ('  <h2 class="t">' + title + '</h2>\n') if title else ''
    tw = twins(items, lab)
    tws = [l + '\n' for l in tw.split('\n') if l.startswith('    <div class="tw"')]
    assert len(tws) == len(items)
    return Seq([{'k': 'list', 'title': h, 'label': ar_ok(lab), 'tws': tws}])

MK = lambda m: ' <span class="mk">(' + m + ')</span>'
A = []

# ================================ chapter 5 ================================
C1 = (card('c1', 1, 'المثال المضاد', tag('past', '2 إلى 3 درجات'), [
        ('تعرفه من', [('«برهن أو انفِ»، والجملة «لكل» أو «إذا… فإن…»، وتطلع غلط.', r'Prove or disprove: For every …')]),
        ('السلسلة', [('جرّب 1 و2 و3 لين يخرب عدد، واكتب ثلاث أسطر: غلط، والعدد مع حسابه، ومثال مضاد.', None)]),
        ('انتبه', [('أول عدد ممكن يمشي، فكمّل لين 4 أو 5. وممكن الجملة غلط لكل عدد، زي سؤال نوفمبر.', None)])]) +
      exm('نوفمبر 2026', r'Prove or disprove: If \(n\) is an odd integer, then \(n^2 - n\) is odd.' + MK('3 marks'), [
        ('1', 'غلط', 'The statement is false.',
         [('نجرّب فرديات: الواحد يعطي صفر، والثلاثة تعطي ستة. الاثنين زوجي، فالجملة غلط.', r'\(1 - 1 = 0,\ \ 9 - 3 = 6\)')]),
        ('2', 'المثال', k1(r'Let \(n = 3\).') + r' Then \(n\) is odd and \(n^2 - n = 6\), which is even. So \(n = 3\) is a counterexample.',
         [('يكفي عدد واحد: اكتبه، واكتب حسابه، وقل إنه مثال مضاد.', None)])], wid='w1'))

C2 = (card('c2', 2, 'ما فيه أصغر عدد', tag('past', '3 درجات'), [
        ('تعرفه من', [('«ما فيه أصغر» أو «ما فيه أكبر».', r'There is no smallest …')]),
        ('السلسلة', [('نفرض فيه أصغر عدد، وناخذ نصه، والنص أصغر منه، فتناقض.', r'\(0 \lt \frac{r}{2} \lt r\)')]),
        ('انتبه', [('لو «نسبي»: قل إن النص نسبي. ولو «أكبر سالب»: النص أكبر منه.', r'\(r \lt \frac{r}{2} \lt 0\)')])]) +
      exm('نوفمبر 2026', r'Prove or disprove: There is no smallest positive real number.' + MK('3 marks'), [
        ('1', 'نفرض', k1('Assume, to the contrary, that') + r' there is a smallest positive real number \(r\).', [('نفرض العكس، ونسمّي العدد حرف.', None)]),
        ('2', 'النص', r'Since \(0 \lt \frac{r}{2} \lt r\), the number \(\frac{r}{2}\) is a positive real number smaller than \(r\).',
         [('نص أي عدد موجب يظل موجب، ويصير أصغر منه.', r'\(0 \lt 0.5 \lt 1\)')]),
        ('3', 'تناقض', r'This contradicts that \(r\) is the smallest positive real number.', [])],
        note='وجا نفسه في ميد 1447 والبنات.', wid='w2'))

C3 = (card('c3', 3, 'الجذر غير نسبي', tag('past', '3 إلى 4 درجات'), [
        ('تعرفه من', [('«غير نسبي» مع جذر.', r'\(\sqrt{2}\) is irrational')]),
        ('السلسلة', [('كسر بأبسط صورة، نربّع، البسط زوجي، نعوّض، المقام زوجي، تناقض.', r'\(a^2 = 2b^2,\ a = 2c,\ b^2 = 2c^2\)')]),
        ('انتبه', [('لا تنسى «أبسط صورة». ولجذر 3: «يقسمه 3» بدل «زوجي». وللتكعيبي: نكعّب.', r'\(a^3 = 7b^3 \Rightarrow 7 \mid a\)')])]) +
      exm('نوفمبر 2026', r'Prove or disprove: The real number \(\sqrt{2}\) is irrational.' + MK('4 marks'), [
        ('1', 'نفرض', k1(r'Assume, to the contrary, that \(\sqrt{2}\) is rational.') + r' Then \(\sqrt{2} = \frac{a}{b}\), where \(a, b \in \mathbb{Z}\), \(b \ne 0\), and \(\frac{a}{b}\) is in lowest terms.',
         [('نسبي يعني كسر. و«أبسط صورة» هي اللي بنناقضها في الآخر.', None)]),
        ('2', 'نربّع', r'Squaring, \(a^2 = 2b^2\). Thus \(a^2\) is even, and so \(a\) is even.',
         [('نربّع عشان يروح الجذر. ولو المربع زوجي، العدد نفسه زوجي.', None)]),
        ('3', 'نعوّض', r'So \(a = 2c\), where \(c \in \mathbb{Z}\). Then \(4c^2 = 2b^2\), so \(b^2 = 2c^2\). Thus \(b^2\) is even, and so \(b\) is even.',
         [('نفس الحركة للمقام.', r'\((2c)^2 = 4c^2\)')]),
        ('4', 'تناقض', r'Hence 2 divides both \(a\) and \(b\), contradicting that \(\frac{a}{b}\) is in lowest terms.', [])], wid='w3'))

C4 = (card('c4', 4, 'ثلاث طرق', tag('past', '6 درجات'), [
        ('تعرفه من', [('«بالطرق الثلاث»: مباشر، وعكس النقيض، وتناقض.', r'1. direct 2. contrapositive 3. contradiction')]),
        ('السلسلة', [('مباشر من الشرط. عكس النقيض من عكس النتيجة. تناقض من الشرط وعكس النتيجة مع بعض.', None)]),
        ('التريك', [('في عكس النقيض: اطرح أضعاف العدد والرقم الثابت، يبقى العدد لحاله.', r'\(n = (5n + 3) - 4n - 3\)')]),
        ('انتبه', [('عكس النقيض يبدأ من عكس النتيجة، مو عكس الشرط. وفي التناقض كل عدد بحرف مختلف.', None)])]) +
      exm('نوفمبر 2026', r'Prove that if \(n\) is an even integer, then \(5n + 3\) is odd by 1. a direct proof. 2. a proof by contrapositive. 3. a proof by contradiction.' + MK('2+2+2'), [
        ('(1)', 'مباشر', k1(r'Assume \(n\) is even.') + r' Then \(n = 2k\), \(k \in \mathbb{Z}\). So \(5n + 3 = 10k + 3 = 2(5k + 1) + 1\), where \(5k + 1 \in \mathbb{Z}\). Hence \(5n + 3\) is odd.',
         [('الفردي شكله ضعف عدد وزايد واحد، فنكتب الثلاثة اثنين وواحد.', r'\(10k + 3 = 10k + 2 + 1\)')]),
        ('(2)', 'عكس النقيض', k1(r'Assume \(5n + 3\) is even.') + r' Then \(5n + 3 = 2k\), \(k \in \mathbb{Z}\). So \(n = (5n + 3) - 4n - 3 = 2k - 4n - 3 = 2(k - 2n - 2) + 1\), where \(k - 2n - 2 \in \mathbb{Z}\). Hence \(n\) is odd.',
         [('التريك: نطرح أربعة أضعاف العدد والثلاثة، فيبقى العدد لحاله.', r'\(n = (5n + 3) - 4n - 3\)')]),
        ('(3)', 'تناقض', k1(r'Assume, to the contrary, that \(n\) is even and \(5n + 3\) is even.') + r' Then \(n = 2a\) and \(5n + 3 = 2b\), \(a, b \in \mathbb{Z}\). So \(10a + 3 = 2b\), and \(3 = 2(b - 5a)\). Thus 3 is even, a contradiction.',
         [('الشرط وعكس النتيجة مع بعض، وكل عدد بحرف. نعوّض، ويطلع إن الثلاثة زوجي.', r'\(3 = 2b - 10a\)')])], wid='w4'))

C5 = (card('c5', 5, 'التناقض في أي جملة', tag('sol', 'ما جا للحين'), [
        ('تعرفه من', [('«استخدم التناقض» مع جملة «إذا… فإن…».', r'Use a proof by contradiction …')]),
        ('السلسلة', [('نفرض الشرط وعكس النتيجة مع بعض، ونحسب لين نوصل لشي مستحيل.', None)]),
        ('اقلب صح', [('عكس «و» هو «أو»، وعكس «ما يقسم» هو «يقسم».', r'\(5 \nmid x\) and \(5 \nmid y\ \to\ 5 \mid x\) or \(5 \mid y\)')])]) +
      exm('الخطة 5.33', EX5['5.33'], [
        ('1', 'نفرض', r'Assume, to the contrary, that \(5 \nmid xy\) and that \(5 \mid x\) or \(5 \mid y\). Without loss of generality, \(5 \mid x\).',
         [('«بدون خسارة العموم» يعني الحالتين نفس الشي، فنحلّ وحدة.', None)]),
        ('2', 'نحسب', r'Then \(x = 5a\), \(a \in \mathbb{Z}\). So \(xy = 5(ay)\), where \(ay \in \mathbb{Z}\). Thus \(5 \mid xy\), a contradiction.', [])], wid='w5'))

C6 = (card('c6', 6, 'يوجد، وما يوجد', tag('sol', 'ما جا للحين'), [
        ('«يوجد» صحيحة', [('يكفي مثال واحد: اختر عدد، وتحقق إنه يمشي.', r'Let \(a = 1\) and \(b = 0\). Then …')]),
        ('«يوجد» غلط', [('لازم تثبت لكل عدد: خذ أي عدد، وأثبت العكس.', r'Let \(n\) be odd. Then …')]),
        ('انتبه', [('«لكل» الغلط يكفيها مثال واحد. بس «يوجد» الغلط ما يكفيها مثال.', None)])]) +
      exm('مثال 9', r'Prove that there exist real numbers \(a\) and \(b\) such that \((a + b)^2 = a^2 + b^2\).', [
        ('1', 'نختار', r'Let \(a = 1\) and \(b = 0\). Then \((a + b)^2 = 1^2 = 1 = 1^2 + 0^2 = a^2 + b^2\).',
         [('نفك القوس: يطلع زايد ضعف حاصل الضرب، فنبيه صفر، يعني واحد منهم صفر.', r'\((a + b)^2 = a^2 + 2ab + b^2\)')])], wid='w6') +
      exm('مثال 13', r'Disprove: There exists an odd integer \(n\) such that \(n^2 + 2n + 3\) is odd.', [
        ('1', 'كل عدد', r'Let \(n\) be odd. Then \(n = 2k + 1\), \(k \in \mathbb{Z}\), and \(n^2 + 2n + 3 = 4k^2 + 8k + 6 = 2(2k^2 + 4k + 3)\), which is even. Hence the statement is false.',
         [('«يوجد» غلط، فنثبتها لكل فردي: التعبير زوجي دايماً.', None)])]))

# ================================ chapter 6 ================================
C7 = (card('c7', 7, 'المجموع بالاستقراء', tag('past', '3 إلى 4 درجات'), [
        ('تعرفه من', [('مجموع فيه نقاط وآخر حد، و«لكل عدد موجب».', r'\(1 + 3 + \cdots + (2n-1) = n^2\)')]),
        ('السلسلة', [('الأساس، والفرض بالحرف الجديد، والمطلوب بالعدد اللي بعده، والقديم وزايد آخر حد، واسم المبدأ.', None)]),
        ('انتبه', [('آخر حد في المطلوب: عوّض العدد اللي بعده فيه. ولا تنسى اسم المبدأ.', r'\(2(k+1) - 1 = 2k + 1\)')])]) +
      exm('نوفمبر 2026', r'Prove or disprove: For every positive integer \(n\), \(1 + 3 + 5 + \cdots + (2n - 1) = n^2\).' + MK('4 marks'), [
        ('1', 'الأساس', 'The statement is true. ' + k1('We proceed by induction.') + r' Since \(1 = 1^2\), the formula holds for \(n = 1\).', []),
        ('2', 'الفرض', k1('Assume that') + r' \(1 + 3 + \cdots + (2k-1) = k^2\) for a positive integer \(k\).', [('انسخ الجملة، والحرف الأصلي يصير حرف جديد.', None)]),
        ('3', 'المطلوب', k1('We show that') + r' \(1 + 3 + \cdots + (2k+1) = (k+1)^2\).', [('آخر حد: ضعف العدد اللي بعده ناقص واحد.', r'\(2(k+1) - 1 = 2k + 1\)')]),
        ('4', 'الخطوة', r'Observe that \(1 + 3 + \cdots + (2k+1) = \big[1 + 3 + \cdots + (2k-1)\big] + (2k+1) = k^2 + 2k + 1 = (k+1)^2\).',
         [('المجموع الجديد هو القديم وزايد آخر حد. والقديم هو الفرض، فنعوّضه.', r'\(\big[\ldots\big] = k^2\)')]),
        ('5', 'الختام', k1('By the Principle of Mathematical Induction,') + r' \(1 + 3 + \cdots + (2n-1) = n^2\) for every positive integer \(n\).', [])],
        note='وهو تمرين 6.4، وجا في نهائي 1446 بعد.', wid='w7'))

C8 = (card('c8', 8, 'المتتابعة بالاستقراء القوي', tag('past', '1 و4 درجات'), [
        ('تعرفه من', [('متتابعة بقانون يستخدم حدين قبل.', r'\(a_n = 2a_{n-1} - a_{n-2}\)')]),
        ('السلسلة', [('أوجد بالتعويض. الأساس. الفرض لكل عدد لين الحرف. حالة الواحد لحالها. القانون والفرض مرتين. وكلمة «القوي» في الختام.', None)]),
        ('انتبه', [('القانون يشتغل من الحد الثالث، فالحد الثاني تتحقق منه لحاله.', r'\(k = 1:\ a_2 = 3\)')])]) +
      exm('نوفمبر 2026', r'A sequence \(\{a_n\}\) is defined recursively by \(a_1 = 1\), \(a_2 = 3\), and \(a_n = 2a_{n-1} - a_{n-2}\) for \(n \ge 3\). 1. Find \(a_3\) and \(a_4\). 2. Use the Strong Principle of Mathematical Induction to prove that \(a_n = 2n - 1\) for every positive integer \(n\).' + MK('1+4'), [
        ('(1)', 'أوجد', r'\(a_3 = 2a_2 - a_1 = 2 \cdot 3 - 1 = 5\) and \(a_4 = 2a_3 - a_2 = 2 \cdot 5 - 3 = 7\).', [('عوّض في القانون: الثالث من الثاني والأول، والرابع من الثالث والثاني.', None)]),
        ('1', 'الأساس', r'We proceed by induction. Since \(a_1 = 2 \cdot 1 - 1 = 1\), the formula holds for \(n = 1\).', []),
        ('2', 'الفرض', k1(r'Assume for an arbitrary positive integer \(k\) that \(a_i = 2i - 1\) for all integers \(i\) with \(1 \le i \le k\).'),
         [('هذا الفرق الوحيد في القوي: الفرض لكل الأعداد من الواحد إلى الحرف.', None)]),
        ('3', 'الواحد', r'We show that \(a_{k+1} = 2k + 1\). If \(k = 1\), then \(a_{k+1} = a_2 = 3 = 2 \cdot 1 + 1\).', [('القانون يبدأ من الحد الثالث، فالحد الثاني نتحقق منه لحاله.', None)]),
        ('4', 'الخطوة', r'So assume \(k \ge 2\). Since \(k + 1 \ge 3\), \(a_{k+1} = 2a_k - a_{k-1} = 2(2k - 1) - (2k - 3) = 2k + 1\).',
         [('نعوّض الفرض مرتين: عند الحرف، وعند اللي قبله.', r'\(a_{k-1} = 2(k-1) - 1 = 2k - 3\)')]),
        ('5', 'الختام', k1('By the Strong Principle of Mathematical Induction,') + r' \(a_n = 2n - 1\) for all \(n \in \mathbb{N}\).', [])],
        note='والبرهان نفسه جا في ميد 1447، وهو مثال 6 في السلايدات.', wid='w8'))

C9 = (card('c9', 9, 'برهان مبدأ الاستقراء', tag('past', '3 درجات'), [
        ('تعرفه من', [('السؤال هو نص المبدأ نفسه.', r'If (1) \(P(1)\) is true and (2) …')]),
        ('السلسلة', [('تناقض، ومجموعة اللي تخرب، وأصغر عنصر فيها، وهو مو الواحد، واللي قبله يمشي، فهو يمشي، تناقض.', None)])]) +
      exm('ميد 1447', r'For each positive integer \(n\), let \(P(n)\) be a statement. If (1) \(P(1)\) is true and (2) the implication: \(P(k) \Rightarrow P(k+1)\), is true for every positive integer \(k\), then \(P(n)\) is true for every positive integer \(n\).' + MK('3 marks'), [
        ('1', 'نفرض', k1('Assume, to the contrary, that the theorem is false.') + r' Then (1) and (2) are satisfied but there exist positive integers \(n\) for which \(P(n)\) is false.', []),
        ('2', 'المجموعة', r'Let \(S = \{n \in \mathbb{N} : P(n) \text{ is false}\}\). Since \(S\) is a nonempty subset of \(\mathbb{N}\), by the Well-Ordering Principle \(S\) contains a least element \(s\).',
         [('أي مجموعة جزئية غير خالية من الطبيعية لها أصغر عنصر.', None)]),
        ('3', 'مو 1', r'Since \(P(1)\) is true, \(1 \notin S\). Thus, \(s \ge 2\) and \(s - 1 \in \mathbb{N}\).', []),
        ('4', 'تناقض', r'Therefore, \(s - 1 \notin S\), so \(P(s-1)\) is true. By (2), \(P(s)\) is true, and so \(s \notin S\). This contradicts that \(s \in S\).',
         [('اللي قبل أصغر عنصر يمشي، والشرط الثاني ينقل المشي للي بعده.', None)])], wid='w9'))

C10 = (card('c10', 10, 'القسمة بالاستقراء', tag('sol', 'ما جا للحين'), [
        ('تعرفه من', [('«يقسم» وفيه أس فيه الحرف.', r'\(9 \mid (4^{3n} - 1)\)')]),
        ('السلسلة', [('الأساس. الفرض «ضرب عدد صحيح» ونطلّع الأس لحاله. نفصل الأس في المطلوب ونعوّض. ونطلّع العدد.', r'\(4^{3k} = 9x + 1\)')]),
        ('انتبه', [('«غير سالب» يعني تبدأ من الصفر. وقل إن اللي في القوس عدد صحيح.', None)])]) +
      exm('مثال 5', r'Prove that \(9 \mid (4^{3n} - 1)\) for every nonnegative integer \(n\).', [
        ('1', 'الأساس', r'We proceed by induction. When \(n = 0\), \(4^{3n} - 1 = 0\), and \(9 \mid 0\).', [('أي عدد أس صفر يساوي واحد، والصفر يقبل القسمة على أي عدد.', None)]),
        ('2', 'الفرض', r'Assume that \(9 \mid (4^{3k} - 1)\), where \(k \ge 0\). Then \(4^{3k} - 1 = 9x\) for some integer \(x\), so \(4^{3k} = 9x + 1\).', []),
        ('3', 'الخطوة', r'Then \(4^{3k+3} - 1 = 4^3 \cdot 4^{3k} - 1 = 64(9x + 1) - 1 = 64 \cdot 9x + 63 = 9(64x + 7)\).',
         [('الأس زاد ثلاثة، فنضرب في أربعة أس ثلاثة، يعني 64. و63 فيها تسعة سبع مرات.', r'\(64 - 1 = 63 = 9 \cdot 7\)')]),
        ('4', 'الختام', r'Since \(64x + 7 \in \mathbb{Z}\), \(9 \mid (4^{3k+3} - 1)\). By the Principle of Mathematical Induction, \(9 \mid (4^{3n} - 1)\) for every nonnegative integer \(n\).', [])], wid='w10'))

C11 = (card('c11', 11, 'المتباينة بالاستقراء', tag('sol', 'ما جا للحين'), [
        ('تعرفه من', [('«أكبر من» مع أس، وغالباً «من عدد معيّن وفوق».', r'\(2^n \gt n^2\), \(n \ge 5\)')]),
        ('السلسلة', [('الأساس من أول عدد. نفصل الأس، ونستخدم الفرض، ونكبّر بالشرط لين نوصل.', r'\(2 \cdot 2^k \gt 2k^2 \ge \cdots\)')]),
        ('انتبه', [('اكتب الشرط في الفرض، لأنك بتستخدمه.', r'\(k \ge 5 \Rightarrow k^2 \ge 5k\)')])]) +
      exm('مثال 4', r'Prove that \(2^n \gt n^2\) for every integer \(n \ge 5\).', [
        ('1', 'الأساس', r'We proceed by induction. Since \(2^5 = 32 \gt 25 = 5^2\), the inequality holds for \(n = 5\).', []),
        ('2', 'الفرض', r'Assume that \(2^k \gt k^2\), where \(k \ge 5\). We show that \(2^{k+1} \gt (k+1)^2\).', []),
        ('3', 'الخطوة', r'Observe that \(2^{k+1} = 2 \cdot 2^k \gt 2k^2 = k^2 + k^2 \ge k^2 + 5k = k^2 + 2k + 3k \ge k^2 + 2k + 15 \gt k^2 + 2k + 1 = (k+1)^2\).',
         [('بعد الفرض نكبّر بالشرط: المربع أكبر من أو يساوي خمسة أضعاف العدد، وثلاثة أضعافه 15 أو أكثر.', r'\(k^2 \ge 5k,\ \ 3k \ge 15\)')]),
        ('4', 'الختام', r'By the Principle of Mathematical Induction, \(2^n \gt n^2\) for every integer \(n \ge 5\).', [])], wid='w11'))

C12 = (card('c12', 12, 'الترتيب الحسن وأصغر عنصر', tag('sol', 'ما جا للحين'), [
        ('«مرتبة ترتيب حسن؟»', [('منتهية، أو أعداد صحيحة تبدأ من عدد: نعم. ولو فيها مجموعة جزئية بدون أصغر عنصر: لا.', r'\((0, 1) \subseteq [0, 1]\)')]),
        ('«أصغر عنصر وحيد»', [('نفرض فيه اثنين، وكل واحد أصغر من أو يساوي الثاني، فهم متساويين.', r'\(m_2 \ge m_1,\ \ m_1 \ge m_2\)')])]) +
      exm('نظرية', r'Prove that if a set \(A\) of real numbers has a least element, then \(A\) has a unique least element.', [
        ('1', 'البرهان', r'Let \(m_1\) and \(m_2\) be least elements of \(A\). Since \(m_1\) is a least element, \(m_2 \ge m_1\). Since \(m_2\) is a least element, \(m_1 \ge m_2\). Therefore, \(m_1 = m_2\).',
         [('الأصغر أصغر من أو يساوي كل عنصر، والثاني واحد من العناصر.', None)])], wid='w12'))

CARDS5 = C1 + C2 + C3 + C4 + C5 + C6
CARDS6 = C7 + C8 + C9 + C10 + C11 + C12

# ================================ past questions ================================
PAST = (lst('الأسئلة السابقة: حلها كأنك في الاختبار', [
            ('pq-1', '1.1 · بطاقة 1', r'Prove or disprove: If \(n\) is an odd integer, then \(n^2 - n\) is odd.' + MK('3 marks'), 'w1'),
            ('pq-2', '1.2 · بطاقة 2', r'There is no smallest positive real number.' + MK('3 marks'), 'w2'),
            ('pq-3', '1.3 · بطاقة 3', r'The real number \(\sqrt{2}\) is irrational.' + MK('4 marks'), 'w3'),
            ('pq-4', '1.4 · بطاقة 7', r'For every positive integer \(n\), \(1 + 3 + 5 + \cdots + (2n - 1) = n^2\).' + MK('4 marks'), 'w7'),
            ('pq-5', '2 · بطاقة 4', r'Prove that if \(n\) is an even integer, then \(5n + 3\) is odd, by the three ways.' + MK('2+2+2'), 'w4'),
            ('pq-6', '3 · بطاقة 8', r'\(a_1 = 1\), \(a_2 = 3\), \(a_n = 2a_{n-1} - a_{n-2}\). Find \(a_3\) and \(a_4\), and prove that \(a_n = 2n - 1\).' + MK('1+4'), 'w8')],
            'ميد نوفمبر 2026 (الفصلين 5 و6 كلها)') +
        lst('', [('q-p1', 'ميد 1447', r'For every odd positive integer \(n\), \(3 \mid (n^2 - 1)\).' + MK('2 marks'), 's-p1'),
                 ('pq-7', 'ميد 1447 · بطاقة 9', r'Prove the Principle of Mathematical Induction (the statement in card 9).' + MK('3 marks'), 'w9')],
            'ميد 1447 (وفيه بعد «ما فيه أصغر عدد» والمتتابعة، وهم فوق)') +
        lst('', [('q-p2', 'البنات', r'For every even positive integer \(n\), \(12 \mid (n^2 - 4)\).', 's-p2'),
                 ('q-p3', 'البنات', r'Prove that if \(n\) is an even integer, then \(5n + 1\) is odd, by the three ways.', 's-p3'),
                 ('q-p4', 'البنات', r'For each positive integer \(n\), \(1 + 2 + 3 + \cdots + n = \frac{n(n+1)}{2}\).' + MK('3 marks'), 's-p4')],
            'ميد البنات') +
        lst('', [('q-p5', 'ميد 1446', r'Prove that if \(n\) is an odd integer, then \(7n - 5\) is even, by the three ways.', 's-p5'),
                 ('q-p6', 'نهائي 1446', r'Use a proof by contradiction to prove that \(\sqrt[3]{7}\) is irrational.', 's-p6')],
            'ميد 1446، ونهائي 1446'))

A.append(ablock('ميد 1447 · مثال مضاد', 's-p1', 'q-p1', rows([
    ('1', 'غلط', 'The statement is false.', [('الفخ: الواحد يعطي صفر، والثلاثة تقسم الصفر. بس الثلاثة تعطي ثمانية.', r'\(1 - 1 = 0,\ \ 9 - 1 = 8\)')]),
    ('2', 'المثال', r'Let \(n = 3\). Then \(n\) is odd and \(n^2 - 1 = 8\), but \(3 \nmid 8\). So \(n = 3\) is a counterexample.', [])])))
A.append(ablock('البنات · مثال مضاد', 's-p2', 'q-p2', rows([
    ('1', 'غلط', 'The statement is false.', [('الفخ: الاثنين يعطي صفر، والأربعة تعطي 12، والاثنين يمشون. بس الستة تعطي 32.', r'\(0,\ 12,\ 32\)')]),
    ('2', 'المثال', r'Let \(n = 6\). Then \(n\) is even and \(n^2 - 4 = 32\), but \(12 \nmid 32\). So \(n = 6\) is a counterexample.', [])])))
A.append(ablock('البنات · ثلاث طرق', 's-p3', 'q-p3', rows([
    ('(1)', 'مباشر', r'Assume \(n\) is even. Then \(n = 2k\), \(k \in \mathbb{Z}\). So \(5n + 1 = 10k + 1 = 2(5k) + 1\), where \(5k \in \mathbb{Z}\). Hence \(5n + 1\) is odd.', []),
    ('(2)', 'عكس النقيض', r'Assume \(5n + 1\) is even. Then \(5n + 1 = 2k\). So \(n = (5n + 1) - 4n - 1 = 2k - 4n - 1 = 2(k - 2n - 1) + 1\), where \(k - 2n - 1 \in \mathbb{Z}\). Hence \(n\) is odd.',
     [('نفس تريك نوفمبر: نطرح أربعة أضعاف العدد والواحد.', r'\(n = (5n + 1) - 4n - 1\)')]),
    ('(3)', 'تناقض', r'Assume, to the contrary, that \(n\) is even and \(5n + 1\) is even. Then \(n = 2a\), \(5n + 1 = 2b\). So \(1 = 2b - 10a = 2(b - 5a)\). Thus 1 is even, a contradiction.', [])])))
A.append(ablock('البنات · مجموع بالاستقراء', 's-p4', 'q-p4', rows([
    ('1', 'الأساس', r'We proceed by induction. Since \(1 = \frac{1 \cdot 2}{2}\), the formula holds for \(n = 1\).', []),
    ('2', 'الفرض', r'Assume that \(1 + 2 + \cdots + k = \frac{k(k+1)}{2}\) for a positive integer \(k\). We show that \(1 + 2 + \cdots + (k+1) = \frac{(k+1)(k+2)}{2}\).', []),
    ('3', 'الخطوة', r'Observe that \(1 + 2 + \cdots + (k+1) = \frac{k(k+1)}{2} + (k+1) = \frac{k(k+1) + 2(k+1)}{2} = \frac{(k+1)(k+2)}{2}\).',
     [('نوحّد المقام، ونطلّع العدد اللي بعده عامل مشترك.', r'\(k(k+1) + 2(k+1) = (k+1)(k+2)\)')]),
    ('4', 'الختام', r'By the Principle of Mathematical Induction, the formula holds for every positive integer \(n\).', [])])))
A.append(ablock('ميد 1446 · ثلاث طرق', 's-p5', 'q-p5', rows([
    ('(1)', 'مباشر', r'Assume \(n\) is odd. Then \(n = 2k + 1\). So \(7n - 5 = 14k + 2 = 2(7k + 1)\), where \(7k + 1 \in \mathbb{Z}\). Hence \(7n - 5\) is even.', []),
    ('(2)', 'عكس النقيض', r'Assume \(7n - 5\) is odd. Then \(7n - 5 = 2k + 1\). So \(n = (7n - 5) - 6n + 5 = 2k + 6 - 6n = 2(k + 3 - 3n)\). Hence \(n\) is even.',
     [('هنا الرقم الثابت سالب، فنجمعه بدل ما نطرحه.', r'\(n = (7n - 5) - 6n + 5\)')]),
    ('(3)', 'تناقض', r'Assume, to the contrary, that \(n\) is odd and \(7n - 5\) is odd. Then \(n = 2a + 1\), \(7n - 5 = 2b + 1\). So \(14a + 2 = 2b + 1\), and \(1 = 2(b - 7a)\). Thus 1 is even, a contradiction.', [])])))
A.append(ablock('نهائي 1446 · الجذر التكعيبي', 's-p6', 'q-p6', rows([
    ('1', 'نفرض', r'Assume, to the contrary, that \(\sqrt[3]{7}\) is rational. Then \(\sqrt[3]{7} = \frac{a}{b}\), \(a, b \in \mathbb{Z}\), \(b \ne 0\), and \(\frac{a}{b}\) is in lowest terms.', []),
    ('2', 'نكعّب', r'Cubing, \(a^3 = 7b^3\). So \(7 \mid a^3\). Since 7 is prime, \(7 \mid a\).', [('نكعّب بدل ما نربّع. والسبعة أولي، فلو قسم المكعب قسم العدد.', None)]),
    ('3', 'نعوّض', r'So \(a = 7c\). Then \(343c^3 = 7b^3\), so \(b^3 = 49c^3 = 7(7c^3)\). Thus \(7 \mid b^3\), and so \(7 \mid b\).', [('سبعة تكعيب 343، وتقسيمها على سبعة يعطي 49.', r'\((7c)^3 = 343c^3\)')]),
    ('4', 'تناقض', r'Hence 7 divides both \(a\) and \(b\), contradicting that \(\frac{a}{b}\) is in lowest terms.', [])])))

# ================================ expected questions ================================
EXPECT = (lst('الأسئلة المتوقعة: اختبار بشكل نوفمبر 2026', [
            ('q-m1', '1.1 · فخ أول عدد', r'<b>Question 1.</b> Prove or disprove the following. 1. For every odd positive integer \(n\), \(5 \mid (n^2 + 4)\).' + MK('3 marks'), 's-m1'),
            ('q-m2', '1.2 · الخطة 5.12', r'2. There is no largest negative rational number.' + MK('3 marks'), 's-m2'),
            ('q-m3', '1.3 · الخطة 5.21', r'3. The real number \(\sqrt{3}\) is irrational.' + MK('4 marks'), 's-m3'),
            ('q-m4', '1.4 · الخطة 6.5', r'4. For every positive integer \(n\), \(1 + 5 + 9 + \cdots + (4n - 3) = 2n^2 - n\).' + MK('4 marks'), 's-m4'),
            ('q-m5', '2 · أرقام ثانية', r'<b>Question 2.</b> Prove that if \(n\) is an odd integer, then \(9n + 7\) is even by 1. a direct proof. 2. a proof by contrapositive. 3. a proof by contradiction.' + MK('2+2+2'), 's-m5'),
            ('q-m6', '3 · السلايدات مثال 7', r'<b>Question 3.</b> A sequence \(\{a_n\}\) is defined recursively by \(a_1 = 1\), \(a_2 = 4\) and \(a_n = 2a_{n-1} - a_{n-2} + 2\) for \(n \ge 3\). 1. Find \(a_3\) and \(a_4\). 2. Use the Strong Principle of Mathematical Induction to prove that \(a_n = n^2\) for every positive integer \(n\).' + MK('1+4'), 's-m6')],
            'كل فقرة: تمرين خطة ما جا للحين، أو مثال سلايدات ما جا، أو سؤال قبل بأرقام ثانية') +
          lst('', [('pq-8', 'السلايدات · مثال 5', r'Prove that \(9 \mid (4^{3n} - 1)\) for every nonnegative integer \(n\).', 'w10'),
                   ('pq-9', 'السلايدات · مثال 4', r'Prove that \(2^n \gt n^2\) for every integer \(n \ge 5\).', 'w11'),
                   ('q-x1', 'الكتاب 6.11', r'Prove that \(3 \mid (2^{2n} - 1)\) for every nonnegative integer \(n\).', 's-x1'),
                   ('q-x2', 'السلايدات · مثال 3', r'Prove that \(2^n \gt n\) for every nonnegative integer \(n\).', 's-x2')],
            'وممكن يجي بعد: الاستقراء بالقسمة والمتباينات') +
          lst('', [('q-x3', 'الخطة 5.39', EX5['5.39'], 's-x3'),
                   ('q-x4', 'الخطة 6.1', EX6['6.1'], 's-x4'),
                   ('pq-10', 'الخطة 5.33', r'Use a proof by contradiction: if \(5 \nmid xy\), then \(5 \nmid x\) and \(5 \nmid y\).', 'w5'),
                   ('pq-11', 'السلايدات · مثال 9 و13', r'Existence: \((a + b)^2 = a^2 + b^2\) for some \(a, b\); and no odd \(n\) makes \(n^2 + 2n + 3\) odd.', 'w6')],
            'وممكن يجي بعد: الباقي'))

A.append(ablock('المتوقع 1.1 · مثال مضاد', 's-m1', 'q-m1', rows([
    ('1', 'غلط', 'The statement is false.', [('الفخ: الواحد يعطي خمسة، والخمسة تقسمها. بس الثلاثة تعطي 13.', r'\(1 + 4 = 5,\ \ 9 + 4 = 13\)')]),
    ('2', 'المثال', r'Let \(n = 3\). Then \(n\) is odd and \(n^2 + 4 = 13\), but \(5 \nmid 13\). So \(n = 3\) is a counterexample.', [])])))
A.append(ablock('المتوقع 1.2 · الخطة 5.12', 's-m2', 'q-m2', rows([
    ('1', 'نفرض', r'Assume, to the contrary, that there is a largest negative rational number \(r\). Then \(r = \frac{a}{b}\), where \(a, b \in \mathbb{Z}\), \(b \ne 0\).', []),
    ('2', 'النص', r'Since \(r \lt \frac{r}{2} \lt 0\) and \(\frac{r}{2} = \frac{a}{2b}\) is rational, \(\frac{r}{2}\) is a negative rational number larger than \(r\), a contradiction.',
     [('نص السالب يظل سالب وأقرب للصفر، يعني أكبر منه. والنص كسر، فهو نسبي.', r'\(-1 \lt -0.5 \lt 0\)')])])))
A.append(ablock('المتوقع 1.3 · الخطة 5.21', 's-m3', 'q-m3', rows([
    ('1', 'نفرض', r'Assume, to the contrary, that \(\sqrt{3}\) is rational. Then \(\sqrt{3} = \frac{a}{b}\), \(a, b \in \mathbb{Z}\), \(b \ne 0\), \(\frac{a}{b}\) in lowest terms.', []),
    ('2', 'نربّع', r'Squaring, \(a^2 = 3b^2\). So \(3 \mid a^2\), and so \(3 \mid a\).', [('نفس سلسلة جذر 2، بس «زوجي» تصير «يقسمه 3».', None)]),
    ('3', 'نعوّض', r'So \(a = 3c\). Then \(9c^2 = 3b^2\), so \(b^2 = 3c^2\). Thus \(3 \mid b^2\), and so \(3 \mid b\).', []),
    ('4', 'تناقض', r'Hence 3 divides both \(a\) and \(b\), contradicting that \(\frac{a}{b}\) is in lowest terms.', [])])))
A.append(ablock('المتوقع 1.4 · الخطة 6.5', 's-m4', 'q-m4', rows([
    ('1', 'الأساس', r'We proceed by induction. Since \(1 = 2 \cdot 1^2 - 1\), the formula holds for \(n = 1\).', []),
    ('2', 'الفرض', r'Assume that \(1 + 5 + \cdots + (4k - 3) = 2k^2 - k\) for a positive integer \(k\). We show that \(1 + 5 + \cdots + (4k + 1) = 2(k+1)^2 - (k+1)\).',
     [('آخر حد: أربعة في العدد اللي بعده ناقص ثلاثة.', r'\(4(k+1) - 3 = 4k + 1\)')]),
    ('3', 'الخطوة', r'Observe that \(1 + 5 + \cdots + (4k+1) = (2k^2 - k) + (4k + 1) = 2k^2 + 3k + 1\), and \(2(k+1)^2 - (k+1) = 2k^2 + 3k + 1\).',
     [('لو ما عرفت ترتّب، فك الطرف اليمين لحاله وقارن.', None)]),
    ('4', 'الختام', r'By the Principle of Mathematical Induction, the formula holds for every positive integer \(n\).', [])])))
A.append(ablock('المتوقع 2 · ثلاث طرق', 's-m5', 'q-m5', rows([
    ('(1)', 'مباشر', r'Assume \(n\) is odd. Then \(n = 2k + 1\). So \(9n + 7 = 18k + 16 = 2(9k + 8)\), where \(9k + 8 \in \mathbb{Z}\). Hence \(9n + 7\) is even.', []),
    ('(2)', 'عكس النقيض', r'Assume \(9n + 7\) is odd. Then \(9n + 7 = 2k + 1\). So \(n = (9n + 7) - 8n - 7 = 2k - 8n - 6 = 2(k - 4n - 3)\). Hence \(n\) is even.',
     [('نفس التريك: نطرح ثمانية أضعاف العدد والسبعة.', r'\(n = (9n + 7) - 8n - 7\)')]),
    ('(3)', 'تناقض', r'Assume, to the contrary, that \(n\) is odd and \(9n + 7\) is odd. Then \(n = 2a + 1\), \(9n + 7 = 2b + 1\). So \(18a + 16 = 2b + 1\), and \(15 = 2(b - 9a)\). Thus 15 is even, a contradiction.', [])])))
A.append(ablock('المتوقع 3 · السلايدات مثال 7', 's-m6', 'q-m6', rows([
    ('(1)', 'أوجد', r'\(a_3 = 2a_2 - a_1 + 2 = 8 - 1 + 2 = 9\) and \(a_4 = 2a_3 - a_2 + 2 = 18 - 4 + 2 = 16\).', []),
    ('1', 'الأساس', r'We proceed by induction. Since \(a_1 = 1 = 1^2\), the formula holds for \(n = 1\).', []),
    ('2', 'الفرض', r'Assume for an arbitrary positive integer \(k\) that \(a_i = i^2\) for all integers \(i\) with \(1 \le i \le k\). We show that \(a_{k+1} = (k+1)^2\).', []),
    ('3', 'الواحد', r'If \(k = 1\), then \(a_{k+1} = a_2 = 4 = 2^2\).', []),
    ('4', 'الخطوة', r'So assume \(k \ge 2\). Since \(k + 1 \ge 3\), \(a_{k+1} = 2a_k - a_{k-1} + 2 = 2k^2 - (k-1)^2 + 2 = k^2 + 2k + 1 = (k+1)^2\).',
     [('انتبه للسالب قدام القوس: يقلب كل اللي داخله.', r'\(-(k^2 - 2k + 1) = -k^2 + 2k - 1\)')]),
    ('5', 'الختام', r'By the Strong Principle of Mathematical Induction, \(a_n = n^2\) for every positive integer \(n\).', [])])))
A.append(ablock('ممكن يجي · الكتاب 6.11', 's-x1', 'q-x1', rows([
    ('1', 'الأساس', r'We proceed by induction. When \(n = 0\), \(2^{2n} - 1 = 0\), and \(3 \mid 0\).', []),
    ('2', 'الفرض', r'Assume that \(3 \mid (2^{2k} - 1)\), where \(k \ge 0\). Then \(2^{2k} = 3x + 1\) for some integer \(x\).', []),
    ('3', 'الخطوة', r'Then \(2^{2k+2} - 1 = 4 \cdot 2^{2k} - 1 = 4(3x + 1) - 1 = 12x + 3 = 3(4x + 1)\).', [('نفس بطاقة 10: الأس زاد اثنين، فنضرب في أربعة.', None)]),
    ('4', 'الختام', r'Since \(4x + 1 \in \mathbb{Z}\), \(3 \mid (2^{2k+2} - 1)\). By the Principle of Mathematical Induction, the result holds for every nonnegative integer \(n\).', [])])))
A.append(ablock('ممكن يجي · السلايدات مثال 3', 's-x2', 'q-x2', rows([
    ('1', 'الأساس', r'We proceed by induction. Since \(2^0 = 1 \gt 0\), the inequality holds for \(n = 0\).', []),
    ('2', 'الفرض', r'Assume that \(2^k \gt k\), where \(k \ge 0\). We show that \(2^{k+1} \gt k + 1\). When \(k = 0\), \(2^1 = 2 \gt 1\).', [('السلسلة الجاية تحتاج العدد واحد أو أكبر، فالصفر لحاله.', None)]),
    ('3', 'الخطوة', r'So assume \(k \ge 1\). Then \(2^{k+1} = 2 \cdot 2^k \gt 2k = k + k \ge k + 1\).', []),
    ('4', 'الختام', r'By the Principle of Mathematical Induction, \(2^n \gt n\) for every nonnegative integer \(n\).', [])])))
A.append(ablock('ممكن يجي · الخطة 5.39', 's-x3', 'q-x3', rows([
    ('(a)', 'مباشر', r'Assume \(x \le y\). Multiplying by \(x \gt 0\), \(x^2 \le xy\). Multiplying by \(y \gt 0\), \(xy \le y^2\). Hence \(x^2 \le xy \le y^2\).',
     [('الضرب في عدد موجب ما يقلب الإشارة.', None)]),
    ('(b)', 'عكس النقيض', r'Assume \(x^2 \gt y^2\). Then \(x^2 - y^2 = (x - y)(x + y) \gt 0\). Since \(x + y \gt 0\), \(x - y \gt 0\), so \(x \gt y\).',
     [('فرق مربعين يتحلل لقوسين. والثاني موجب، فالأول موجب.', r'\(x^2 - y^2 = (x - y)(x + y)\)')]),
    ('(c)', 'تناقض', r'Assume, to the contrary, that \(x \le y\) and \(x^2 \gt y^2\). Then \((x - y)(x + y) \gt 0\). Since \(x + y \gt 0\), \(x \gt y\), contradicting \(x \le y\).', [])])))
A.append(ablock('ممكن يجي · الخطة 6.1', 's-x4', 'q-x4', rows([
    ('(a)', 'لا', r'Not well-ordered: \(\{x \in \mathbb{Q} : x \gt -10\}\) is a nonempty subset of \(S\) with no least element.', [('أي كسر تختاره، المتوسط بينه وبين سالب 10 أصغر منه.', None)]),
    ('(b)', 'نعم', r'Well-ordered, since \(S\) is a nonempty finite set.', []),
    ('(c)', 'لا', r'Not well-ordered: \(\{x \in \mathbb{Q} : 0 \lt x \le 1\}\) is a nonempty subset of \(S\) with no least element.', [('نص أي كسر موجب أصغر منه.', None)]),
    ('(d)', 'نعم', r'Well-ordered: every nonempty subset of \(S\) is a nonempty subset of \(\mathbb{N}\), so it has a least element.', [])])))

# ================================ items for the page flow ================================
GROUPS = [(1, 'الفصل 5 · البطاقات', CARDS5), (2, 'الفصل 6 · البطاقات', CARDS6), (3, 'الأسئلة السابقة', PAST), (4, 'الأسئلة المتوقعة', EXPECT)]
ITEMS = []
for n, sec, seq in GROUPS:
    for it in seq:
        it = dict(it); it['lesson'] = n; it['sec'] = sec; it['exam'] = False
        ITEMS.append(it)
with open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'items.json'), 'w', encoding='utf-8') as f:
    json.dump(ITEMS, f, ensure_ascii=False)
print('items:', len(ITEMS))
save_ans('1_review', A)
