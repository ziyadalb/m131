'use strict';
{
/* Chapter 10, lesson 4 (section 10.3): bijective functions. T6 = T2 + T4, the rational function of slides example 12
   (with the x ≠ 2 step the slide leaves out), counting n! bijections, |A| = |B| finite ⟹ (one-to-one ⟺ onto),
   the identity, functions on ℤₙ, and the Chapter 11 questions that are bijection proofs.
   Arabic strings: every number, Latin letter and math symbol goes inside backticks. English goes in E(). */
const A = a => ({ a }), E = e => ({ e }), PIC = pic => ({ pic });
const UL = (...ul) => ({ ul }), HL = hl => ({ hl }), NOTE = note => ({ note });
const T = (head, ...rows) => ({ t: { head, rows } });
const BIJ = [{ a: 'تقابل' }, { a: 'مو متباينة' }, { a: 'مو شاملة' }];

window.CH10.LESSONS[4] = { steps: [
  { k: 'idea', h: 'التقابل: متباينة وشاملة مع بعض', b: [
    A('الدالة **تقابل** (`bijective`) إذا كانت متباينة وشاملة. بالأسهم: كل عنصر في `B` عليه سهم واحد **بالضبط**.'),
    E('Definition. A function f : A → B is bijective (a one-to-one correspondence) if it is both one-to-one and onto.'),
    A('التقابل يزوّج عناصر `A` بعناصر `B`: كل عنصر له شريك واحد، وما أحد يبقى بلا شريك. من مثال `11` في السلايدات:'),
    PIC({ k: 'fn', cols: [['a', 'b', 'c'], ['x', 'y', 'z']], maps: [[['a', 'y'], ['b', 'z'], ['c', 'x']]], fl: ['f₂'], cap: '`f₂ = {(a, y), (b, z), (c, x)}`: كل عنصر في `B` عليه سهم واحد بالضبط.' }),
    T(['', 'one-to-one', 'onto', 'bijective'], ['arrows into each element of B', 'at most 1', 'at least 1', 'exactly 1'], ['finite sets', '|A| ≤ |B|', '|A| ≥ |B|', '|A| = |B|']),
    HL('برهان التقابل ما فيه شي جديد: تبرهن إنها متباينة، وبعدها إنها شاملة، بالقالبين اللي تعلمتهم في الدرس `3`.')
  ] },
  { k: 'check', id: 'c1', q: [A('ابنِ تقابل من `A = {1, 2, 3}` إلى `B = {a, b, c}`.')],
    p: { w: 'fmap', A: ['1', '2', '3'], B: ['a', 'b', 'c'], want: [1, 1] } },

  { k: 'idea', h: 'كم تقابل فيه؟ `n!`', b: [
    A('مثال `11` في السلايدات كتب كل التقابلات من `{a, b, c}` إلى `{x, y, z}`، وطلعت `6`. ليش `6`؟'),
    UL('`a` له `3` اختيارات.', '`b` له اختيارين: ما يقدر ياخذ صورة `a`، لأن الدالة متباينة.', '`c` له اختيار واحد: اللي باقي.'),
    E('Theorem. If A and B are finite sets with |A| = |B| = n, then there are n! bijective functions from A to B.\nFor n = 3:  3! = 3 · 2 · 1 = 6.'),
    HL('ولو `|A| ≠ |B|`، ما فيه ولا تقابل.')
  ] },
  { k: 'check', id: 'c2', q: [A('`|A| = |B| = 4`. كم تقابل من `A` إلى `B`؟ وكم دالة من `A` إلى `B` كلها؟ تذكر من الدرس `1`: عدد الدوال `|B|^|A|`.')],
    p: { w: 'num', f: [{ l: 'bijections =', ans: 24 }, { l: 'functions =', ans: 256 }] },
    sol: [E('bijections: 4! = 4 · 3 · 2 · 1 = 24\nfunctions:   4⁴ = 256')] },
  { k: 'gen', h: 'عدد التقابلات وعدد الدوال', b: [A('مجموعات جديدة كل مرة. التقابلات `n!` بس لما `|A| = |B| = n`، والدوال كلها `|B|^|A|`.')], g: 'nbij' },

  { k: 'idea', h: 'لما `|A| = |B|`: وحدة تكفي', b: [
    E('Theorem. Let A and B be finite nonempty sets with |A| = |B|, and let f : A → B be a function. Then f is one-to-one if and only if f is onto.'),
    A('ليش؟ لو `|A| = |B| = n` والدالة متباينة، صورها `n` عناصر مختلفة في `B`، يعني غطت `B` كلها. ولو شاملة، `n` أسهم تغطي `n` عناصر، فما يبقى عنصر عليه سهمين.'),
    HL('هذا للمجموعات **المنتهية** بس. على `ℤ`: `f(n) = 2n` متباينة ومو شاملة، مع إن المجال والمجال المقابل نفس المجموعة.')
  ] },
  { k: 'check', id: 'c3', q: [E('A = {1, 2, 3, 4},  B = {a, b, c, d},  f = {(1, c), (2, a), (3, d), (4, b)}'), A('`f` متباينة. هل لازم تتحقق من الشمول بعد؟')],
    p: { w: 'choice', opts: [{ a: 'لا، `|A| = |B|` فهي شاملة تلقائياً' }, { a: 'نعم، دايماً لازم' }, { a: 'لا، لأن كل متباينة شاملة' }], ok: 0,
      why: ['المجموعتين منتهيتين ولهم نفس العدد، فالنظرية تعطيك الشمول.', 'مع مجموعتين منتهيتين و `|A| = |B|`، وحدة تكفي.', 'مو صحيح بشكل عام: `f(n) = 2n` على `ℤ` متباينة ومو شاملة.'] } },

  { k: 'idea', h: 'الدالة المحايدة `i_A`', b: [
    E('Definition. For a nonempty set A, the function i_A : A → A defined by i_A(a) = a for each a ∈ A is called the identity function on A.\nExample: for S = {1, 2, 3},  i_S = {(1, 1), (2, 2), (3, 3)}.'),
    PIC({ k: 'fn', cols: [['1', '2', '3'], ['1', '2', '3']], maps: [[['1', '1'], ['2', '2'], ['3', '3']]], names: ['S', 'S'], fl: ['i_S'], cap: 'كل عنصر يروح لنفسه.' }),
    A('وهي تقابل دايماً: لو `i_A(a) = i_A(b)` فـ `a = b`، ولأي `y ∈ A` خذ `x = y`.'),
    HL('تعريفها جا سؤال بدرجة في ميد `2` `1446`، ومثال عليها جا بدرجة في الفصل الثاني. وبترجع في الدرس `6`: `f⁻¹ ∘ f = i_A`.')
  ] },

  { k: 'method', h: 'برهان التقابل (القالب `T6`)',
    do: ['اكتب الخطة: `We show that f is one-to-one and onto.`', '**متباينة:** `Assume f(a) = f(b)`، ثم الجبر لين `a = b`.', '**شاملة:** المسودة: حل `y = f(x)`. بعدين `Let y ∈ B. Choose x = …`.', 'بيّن إن `x ∈ A`، وعوّض لين `f(x) = y`.', 'اختم: `Therefore f is bijective.`'],
    wl: 'الهيكل:',
    write: 'We show that f is one-to-one and onto.\n(1) One-to-one: Assume f(a) = f(b), where a, b ∈ A. … So a = b.\n(2) Onto: Let y ∈ B. Choose x = … . Then x ∈ A and f(x) = … = y.\nTherefore f is bijective.',
    traps: ['لا تبرهن وحدة وتنسى الثانية. التقابل يحتاج الاثنين.', 'في الشمول لا تنسى `x ∈ A`، خصوصاً لو فيه قيمة ممنوعة أو المجال `ℤ`.', 'بعض الأسئلة تطلب كمان إن `f` «`mapping`»، يعني دالة. أضف قبلهم سطر `x = y ⟹ f(x) = f(y)`.'] },
  { k: 'worked', id: 'w1', h: 'برهن إنها تقابل', q: [E('Prove that f : ℝ → ℝ, f(x) = 6 − 2x is bijective.')],
    steps: [
      { th: 'نكتب الخطة: نبرهن الخاصيتين.', wr: 'We show that f is one-to-one and onto.' },
      { th: 'متباينة: نبدأ بصورتين متساويتين.', wr: 'Assume that f(a) = f(b), where a, b ∈ ℝ. Then 6 − 2a = 6 − 2b.' },
      { th: 'نطرح `6` من الطرفين، بعدين نقسم على `−2`.', wr: 'So −2a = −2b, and a = b. Thus f is one-to-one.' },
      { th: 'شاملة، المسودة أول: نحل `y = 6 − 2x` لـ `x`.', wr: '[Scratch: y = 6 − 2x ⟹ 2x = 6 − y ⟹ x = (6 − y)/2.]' },
      { th: 'نكتب البرهان بـ `y` عام، ونتأكد إن `x ∈ ℝ`، ونعوّض.', wr: 'Let y ∈ ℝ. Choose x = (6 − y)/2. Then x ∈ ℝ and\nf(x) = 6 − 2 · (6 − y)/2 = 6 − (6 − y) = y. Thus f is onto.' },
      { th: 'جمعنا الاثنين، فنختم.', wr: 'Therefore f is bijective.' }
    ] },
  { k: 'check', id: 'c4', h: 'رتّب البرهان', q: [E('Prove that f : ℤ → ℤ, f(n) = 7 − n is bijective.'), A('رتّب الأسطر. فيه سطرين زيادة غلط.')],
    p: { w: 'order', steps: ['Assume that f(a) = f(b), where a, b ∈ ℤ.', 'Then 7 − a = 7 − b, so a = b. Thus f is one-to-one.', 'Let m ∈ ℤ. Choose n = 7 − m.', 'Then n ∈ ℤ and f(n) = 7 − (7 − m) = m. Thus f is onto.', 'Therefore f is bijective.'],
      bad: ['Assume that a = b, where a, b ∈ ℤ.', 'Choose m = 7 − n.'], acc: [[0, 1, 2, 3, 4], [2, 3, 0, 1, 4]] } },

  { k: 'idea', h: 'الدالة الكسرية: مثال `12` من السلايدات', b: [
    A('هذا النوع يحبه الاختبار: المجال والمجال المقابل ناقص منهم قيمة.'),
    E('Result. f : ℝ − {2} → ℝ − {3}, f(x) = 3x/(x − 2) is bijective.'),
    A('**متباينة:** نضرب في المقامين، ونطلع `a = b`:'),
    E('Assume f(a) = f(b), where a, b ∈ ℝ − {2}. Then 3a/(a − 2) = 3b/(b − 2).\nSo 3a(b − 2) = 3b(a − 2), that is, 3ab − 6a = 3ab − 6b.\nHence −6a = −6b, and a = b. So f is one-to-one.'),
    A('**شاملة:** المسودة من الدرس `0`: `y = 3x/(x − 2)` يعطي `x = 2y/(y − 3)`. وفيه خطوة السلايد ما كتبها، ولازم تكتبها: إن `x ≠ 2`.'),
    E('Let y ∈ ℝ − {3}. Choose x = 2y/(y − 3). This is defined, since y ≠ 3.\nAlso x ≠ 2: if 2y/(y − 3) = 2, then 2y = 2y − 6, so 0 = −6, which is impossible.\nSo x ∈ ℝ − {2}, and\nf(x) = 3 · (2y/(y − 3)) / (2y/(y − 3) − 2) = 6y / (2y − 2(y − 3)) = 6y/6 = y.\nSo f is onto. Therefore f is bijective.'),
    HL('في الكسرية سطرين يفرقون بين برهان كامل وبرهان ناقص: المقام ما يصير صفر لأن `y ≠ 3`، و `x ≠ 2` بالتناقض.')
  ] },
  { k: 'worked', id: 'w2', h: 'تقابل بدالة كسرية', q: [E('Prove that f : ℝ − {−1} → ℝ − {4}, f(x) = 4x/(x + 1) is bijective.')],
    steps: [
      { th: 'متباينة: نفترض صورتين متساويتين، ونضرب في المقامين.', wr: 'Assume f(a) = f(b), where a, b ∈ ℝ − {−1}. Then 4a/(a + 1) = 4b/(b + 1).\nSo 4a(b + 1) = 4b(a + 1), that is, 4ab + 4a = 4ab + 4b.' },
      { th: 'نشيل `4ab` من الطرفين، ونقسم على `4`.', wr: 'Hence 4a = 4b, and a = b. So f is one-to-one.' },
      { th: 'شاملة، المسودة: نحل `y = 4x/(x + 1)` لـ `x`. نضرب في `x + 1`، ونجمع حدود `x` في طرف.', wr: '[Scratch: y(x + 1) = 4x ⟹ yx − 4x = −y ⟹ x(y − 4) = −y ⟹ x = y/(4 − y).]' },
      { th: 'نبدأ البرهان. المقام `4 − y` مو صفر، لأن `y ≠ 4`.', wr: 'Let y ∈ ℝ − {4}. Choose x = y/(4 − y), which is defined since y ≠ 4.' },
      { th: 'نبيّن إن `x ≠ −1` بالتناقض.', wr: 'If y/(4 − y) = −1, then y = y − 4, so 0 = −4, which is impossible. So x ∈ ℝ − {−1}.' },
      { th: 'نعوّض، ونضرب البسط والمقام في `4 − y`.', wr: 'f(x) = 4 · (y/(4 − y)) / (y/(4 − y) + 1) = 4y / (y + (4 − y)) = 4y/4 = y.\nSo f is onto. Therefore f is bijective.' }
    ] },
  { k: 'check', id: 'c5', h: 'كمّل برهان الشمول', q: [E('f : ℝ − {3} → ℝ − {1}, f(x) = (x + 2)/(x − 3). Show that f is onto.')],
    p: { w: 'fill', lines: ['Let y ∈ ℝ with y ≠ 1. Choose x = {0}.', 'If x = 3, then 3y + 2 = 3y − 3, so {1}, which is impossible. So x ≠ 3.', 'f(x) = ((3y + 2)/(y − 1) + 2) / ((3y + 2)/(y − 1) − 3) = 5y/5 = y.', 'So f is onto.'],
      b: [{ o: ['(3y + 2)/(y − 1)', '(y + 2)/(y − 3)', '(3y − 2)/(y + 1)'], ok: 0 }, { o: ['2 = −3', '0 = 0', 'y = 1'], ok: 0 }] },
    sol: [E('[Scratch: y(x − 3) = x + 2 ⟹ yx − x = 3y + 2 ⟹ x(y − 1) = 3y + 2 ⟹ x = (3y + 2)/(y − 1).]')] },
  { k: 'gen', h: 'مسودة الشمول للكسرية', b: [A('دالة كسرية جديدة كل مرة. اختر `x` اللي تكتبه في `Choose x = …`، وبعدها افتح الحل وشوف سطر `x ≠ c`.')], g: 'ontox' },

  { k: 'idea', h: 'دوال على `ℤₙ`: لازم تكون معرفة جيداً', b: [
    A('من الفصل `9`: الصنف الواحد له أسماء كثيرة. في `ℤ₅` مثلاً `[1] = [6]`. فلو عرّفنا دالة بقاعدة على الممثل، لازم نتأكد إن الأسماء المختلفة لنفس الصنف تعطي نفس الصورة. هذا معنى `well-defined` هنا.'),
    E('f : ℤ₅ → ℤ₅, f([a]) = [2a + 3].\nWell-defined: let [a] = [b]. Then 5 | (a − b), so 5 | 2(a − b) = (2a + 3) − (2b + 3).\nHence [2a + 3] = [2b + 3], that is, f([a]) = f([b]).'),
    A('ومثال على دالة **مو** معرفة جيداً:'),
    E('g : ℤ₄ → ℤ₆, g([a]) = [a].\nIn ℤ₄, [0] = [4]. But g([0]) = [0] and g([4]) = [4], and [0] ≠ [4] in ℤ₆.\nSo the same class gets two images, and g is not well-defined.'),
    HL('بعدها تحسب الصور واحدة واحدة. ولأن `ℤₙ` منتهية، إذا طلعت الصور كلها مختلفة فهي تقابل.')
  ] },
  { k: 'check', id: 'c6', q: [E('f : ℤ₄ → ℤ₄, f([a]) = [3a].'), A('احسب الصور، واكتب كل صنف بأصغر ممثل له.')],
    parts: [
      { w: 'num', f: [{ l: 'f([0]) = [', r: ']', ans: 0, mod: 4 }, { l: 'f([1]) = [', r: ']', ans: 3, mod: 4 }, { l: 'f([2]) = [', r: ']', ans: 2, mod: 4 }, { l: 'f([3]) = [', r: ']', ans: 1, mod: 4 }] },
      { w: 'choice', a: 'إذن `f`:', opts: BIJ, ok: 0, why: ['الصور `[0]` و `[3]` و `[2]` و `[1]` كلها مختلفة، وتغطي `ℤ₄`.', 'الصور الأربع مختلفة.', 'كل صنف في `ℤ₄` طلع صورة.'] }
    ] },

  { k: 'idea', h: 'أسئلة الفصل `11` هي نفس البرهان', b: [
    A('في الفصل `11`: «`|A| = |B|`» أو «`A` و `B` متكافئتين» معناها فيه تقابل من `A` إلى `B`. فالسؤال يصير: اختر دالة، وبرهن إنها تقابل. جات كذا في نهائي `1447` بدرجتين:'),
    E('Show that |E| = |ℤ|, where E is the set of even integers.\nDefine f : ℤ → E by f(n) = 2n.\nOne-to-one: if f(a) = f(b), then 2a = 2b, so a = b.\nOnto: let m ∈ E. Then m = 2k for some k ∈ ℤ. Choose n = k. Then n ∈ ℤ and f(n) = 2k = m.\nSo f is bijective, and |E| = |ℤ|.'),
    HL('الفرق الوحيد: في الشمول، عنصر `E` تكتبه بالتعريف `m = 2k`، وبعدها تختار `n = k`.')
  ] },

  { k: 'try', h: 'تمارين على الدرس كله', items: [
    { id: 't1', q: [E('Let f : ℝ − {0} → ℝ, f(x) = 1/x.')], p: { w: 'props', pn: 'fn', ans: [1, 0],
      why: ['`1/a = 1/b` يعطي `a = b`.', '`1/x = 0` ما له حل، فـ `0` ما له أصل. ولو كان المجال المقابل `ℝ − {0}` كانت تقابل.'] } },
    { id: 't2', q: [E('Let f : ℤ → ℤ, f(n) = −n.')], p: { w: 'props', pn: 'fn', ans: [1, 1],
      why: ['`−a = −b` يعطي `a = b`.', 'لأي `m ∈ ℤ` خذ `n = −m ∈ ℤ`، و `f(n) = m`.'] } },
    { id: 't3', q: [A('ابنِ تقابل من `A = {1, 2, 3, 4}` إلى `B = {a, b, c, d}`.')],
      p: { w: 'fmap', A: ['1', '2', '3', '4'], B: ['a', 'b', 'c', 'd'], want: [1, 1] } },
    { id: 't4', q: [A('خذ `A = {1, 2, 3, 4, 5}`. كم تقابل من `A` إلى `A`؟ وكم واحد منهم يحقق `f(1) = 1`؟')],
      p: { w: 'num', f: [{ l: 'bijections =', ans: 120 }, { l: 'with f(1) = 1:', ans: 24 }] },
      sol: [E('5! = 120. If f(1) = 1 is fixed, the other 4 elements are matched in 4! = 24 ways.')] },
    { id: 't5', q: [A('خذ `f : ℝ − {1} → ℝ − {3}` بالقاعدة `f(x) = 3x/(x − 1)`.')],
      parts: [
        { w: 'choice', a: 'في برهان الشمول، `x =`', opts: [{ e: 'y/(y − 3)' }, { e: '3y/(y − 1)' }, { e: 'y/(3 − y)' }], ok: 0,
          why: ['`y(x − 1) = 3x` يعطي `x(y − 3) = y`.', 'هذي نفس القاعدة بحرف `y`، مو الحل.', 'انتبه للإشارة: `x(y − 3) = y`.'] },
        { w: 'choice', a: 'وليش `x ≠ 1`؟', opts: [{ a: 'لو `y/(y − 3) = 1` فـ `0 = −3`' }, { a: 'لأن `y ≠ 3`' }, { a: 'ما يحتاج نبيّنها' }], ok: 0,
          why: ['`y = y − 3` يعطي `0 = −3`، وهذا مستحيل.', '`y ≠ 3` تضمن إن المقام مو صفر بس.', 'لازم: `x` لازم يكون في المجال `ℝ − {1}`.'] }
      ] },
    { id: 't6', q: [E('g : ℤ₄ → ℤ₆, g([a]) = [a]. Is g well-defined?')],
      p: { w: 'choice', opts: [{ a: 'لا' }, { a: 'نعم' }], ok: 0,
        why: ['في `ℤ₄` عندنا `[1] = [5]`، لكن `[1] ≠ [5]` في `ℤ₆`.', 'جرّب `[1] = [5]` في `ℤ₄`: صورهم في `ℤ₆` مختلفة.'] } },
    { id: 't7', q: [E('Prove that f : ℝ → ℝ, f(x) = 2 − 5x is bijective.'), A('اكتب البرهان في ورقة، بعدين صحح نفسك.')],
      p: { w: 'self', model: [E('One-to-one: assume f(a) = f(b), where a, b ∈ ℝ. Then 2 − 5a = 2 − 5b, so −5a = −5b and a = b.\nOnto: let y ∈ ℝ. Choose x = (2 − y)/5. Then x ∈ ℝ and f(x) = 2 − 5 · (2 − y)/5 = 2 − (2 − y) = y.\nTherefore f is bijective.')],
        rub: [{ a: 'برهنت التباين: `f(a) = f(b)` لين `a = b`.' }, { a: 'اخترت `x = (2 − y)/5` لـ `y` عام، وكتبت إنه في `ℝ`.' }, { a: 'عوّضت وطلع `f(x) = y`، وختمت بالتقابل.' }] } }
  ] },

  { k: 'book', h: 'تمارين الخطة: `10.30` إلى `10.33`', b: [A('`10.30` و `10.32` نفس سؤال النهائي بالضبط. اكتبهم كاملين في ورقة.')], items: [
    { id: 'k30', src: 'تمرين `10.30` · مهم للاختبار', q: [E('Prove that the function f : ℝ → ℝ defined by f(x) = 7x − 2 is bijective.')],
      parts: [
        { w: 'choice', a: 'المسودة: `x =`', opts: [{ e: '(y + 2)/7' }, { e: '(y − 2)/7' }, { e: '7y − 2' }], ok: 0,
          why: ['`7x − 2 = y` يعطي `7x = y + 2`.', 'انتبه: `−2` تنتقل للطرف الثاني موجبة.', 'هذي القاعدة نفسها، مو الحل.'] },
        { w: 'self', a: 'اكتب البرهان كامل، بعدين صحح نفسك:', model: [E('One-to-one: assume f(a) = f(b), where a, b ∈ ℝ. Then 7a − 2 = 7b − 2, so 7a = 7b and a = b.\nOnto: let y ∈ ℝ. Choose x = (y + 2)/7. Then x ∈ ℝ and f(x) = 7 · (y + 2)/7 − 2 = y.\nTherefore f is bijective.')],
          rub: [{ a: 'برهنت التباين من `f(a) = f(b)` لين `a = b`.' }, { a: 'للشمول بديت بـ `y` عام، واخترت `x = (y + 2)/7 ∈ ℝ`.' }, { a: 'عوّضت وطلع `f(x) = y`، وختمت بالتقابل.' }] }
      ] },
    { id: 'k31', src: 'تمرين `10.31`', q: [E('Let f : ℤ₅ → ℤ₅ be a function defined by f([a]) = [2a + 3].\n(a) Show that f is well-defined.   (b) Determine whether f is bijective.')],
      parts: [
        { w: 'order', a: '`(a)` رتّب البرهان:', steps: ['Let [a], [b] ∈ ℤ₅ with [a] = [b].', 'Then a ≡ b (mod 5), so 5 | (a − b).', 'So 5 | 2(a − b) = (2a + 3) − (2b + 3).', 'Hence [2a + 3] = [2b + 3], that is, f([a]) = f([b]).'], bad: ['Then a = b.'] },
        { w: 'num', a: '`(b)` احسب الصور بأصغر ممثل:', f: [{ l: 'f([0]) = [', r: ']', ans: 3, mod: 5 }, { l: 'f([1]) = [', r: ']', ans: 0, mod: 5 }, { l: 'f([2]) = [', r: ']', ans: 2, mod: 5 }, { l: 'f([3]) = [', r: ']', ans: 4, mod: 5 }, { l: 'f([4]) = [', r: ']', ans: 1, mod: 5 }] },
        { w: 'choice', a: 'إذن `f`:', opts: BIJ, ok: 0, why: ['الصور الخمس مختلفة، وتغطي `ℤ₅` كلها.', 'الصور الخمس مختلفة.', 'كل صنف في `ℤ₅` طلع صورة.'] }
      ],
      sol: [E('(a) If [a] = [b], then 5 | (a − b), so 5 | 2(a − b) = (2a + 3) − (2b + 3), and [2a + 3] = [2b + 3].\n(b) f([0]) = [3], f([1]) = [5] = [0], f([2]) = [7] = [2], f([3]) = [9] = [4], f([4]) = [11] = [1].\nThe images are distinct and cover ℤ₅, so f is bijective.')] },
    { id: 'k32', src: 'تمرين `10.32` · مهم للاختبار', q: [E('Prove that the function f : ℝ − {2} → ℝ − {5} defined by f(x) = (5x + 1)/(x − 2) is bijective.')],
      parts: [
        { w: 'choice', a: 'المسودة: `x =`', opts: [{ e: '(2y + 1)/(y − 5)' }, { e: '(2y − 1)/(y + 5)' }, { e: '(5y + 1)/(y − 2)' }], ok: 0,
          why: ['`y(x − 2) = 5x + 1` يعطي `x(y − 5) = 2y + 1`.', 'راجع الإشارات: `yx − 5x = 2y + 1`.', 'هذي القاعدة نفسها بحرف `y`.'] },
        { w: 'choice', a: 'وكيف تبيّن إن `x ≠ 2`؟', opts: [{ a: 'لو `(2y + 1)/(y − 5) = 2` فـ `1 = −10`' }, { a: 'لأن `y ≠ 5`' }, { a: 'لأن `x ∈ ℝ`' }], ok: 0,
          why: ['`2y + 1 = 2y − 10` يعطي `1 = −10`، مستحيل.', '`y ≠ 5` تضمن إن المقام مو صفر بس.', 'المطلوب `x ∈ ℝ − {2}`، مو `x ∈ ℝ` بس.'] },
        { w: 'self', a: 'اكتب البرهان كامل، بعدين صحح نفسك:', model: [E('One-to-one: assume f(a) = f(b), where a, b ∈ ℝ − {2}. Then (5a + 1)/(a − 2) = (5b + 1)/(b − 2).\nSo (5a + 1)(b − 2) = (5b + 1)(a − 2), that is, 5ab − 10a + b − 2 = 5ab − 10b + a − 2.\nHence −11a = −11b, and a = b.\nOnto: let y ∈ ℝ − {5}. Choose x = (2y + 1)/(y − 5), defined since y ≠ 5.\nIf x = 2, then 2y + 1 = 2y − 10, so 1 = −10, impossible. So x ∈ ℝ − {2}, and\nf(x) = (5(2y + 1) + (y − 5)) / ((2y + 1) − 2(y − 5)) = 11y/11 = y.\nTherefore f is bijective.')],
          rub: [{ a: 'التباين: ضربت في المقامين، ووصلت `a = b`.' }, { a: 'الشمول: اخترت `x = (2y + 1)/(y − 5)`، وذكرت إن `y ≠ 5`.' }, { a: 'بيّنت إن `x ≠ 2` بالتناقض.' }, { a: 'عوّضت وطلع `f(x) = y`، وختمت بالتقابل.' }] }
      ] },
    { id: 'k33', src: 'تمرين `10.33`', q: [E('Let A = [0, 1]. Give an example of two different bijective functions f₁ and f₂ from A to A, neither of which is the identity function.'), A('اختر كل دالة من هذي تكون تقابل من `[0, 1]` إلى `[0, 1]`.')],
      p: { w: 'multi', opts: [{ e: 'f(x) = 1 − x' }, { e: 'f(x) = x²' }, { e: 'f(x) = x/2' }, { e: 'f(x) = 2x' }, { e: 'f(x) = √x' }], ok: [0, 1, 4],
        okWhy: '`1 − x` تقلب الفترة، و `x²` و `√x` متزايدة وتاخذ `0` لـ `0` و `1` لـ `1`. أما `x/2` فما توصل لـ `(1/2, 1]`، و `2x` تطلع برا `[0, 1]`.' },
      sol: [E('f₁(x) = 1 − x: if 1 − a = 1 − b then a = b; for y ∈ [0, 1], x = 1 − y ∈ [0, 1] and f₁(x) = y.\nf₂(x) = x²: if a² = b² with a, b ≥ 0 then a = b; for y ∈ [0, 1], x = √y ∈ [0, 1] and f₂(x) = y.')] }
  ] },

  { k: 'exam', items: [
    { id: 'e1', src: 'ميد `2` · `1446` الفصل الأول', mk: 4, q: [E('Prove that f : ℝ → ℝ, f(x) = x + 1 is a bijection.')],
      p: { w: 'self', model: [E('One-to-one: assume f(a) = f(b), where a, b ∈ ℝ. Then a + 1 = b + 1, so a = b.\nOnto: let y ∈ ℝ. Choose x = y − 1. Then x ∈ ℝ and f(x) = (y − 1) + 1 = y.\nTherefore f is a bijection.')],
        rub: [{ a: 'بديت التباين بـ `f(a) = f(b)` لعنصرين عامين.', m: 1 }, { a: 'وصلت لـ `a = b`.', m: 1 }, { a: 'للشمول: `y` عام، واخترت `x = y − 1 ∈ ℝ`.', m: 1 }, { a: 'عوّضت وطلع `f(x) = y`، وختمت بالتقابل.', m: 1 }] },
      sol: [NOTE('اختبارات `1446` كانت تطلب أحياناً إن `f` «`mapping`» بعد. لو انطلبت، أضف: `x = y ⟹ x + 1 = y + 1 ⟹ f(x) = f(y)`.')] },
    { id: 'e2', src: 'نهائي `1447` السؤال `5(iv)`', mk: 2, q: [E('Show that |E| = |ℤ|, where E is the set of even integers.')],
      p: { w: 'self', model: [E('Define f : ℤ → E by f(n) = 2n.\nOne-to-one: if f(a) = f(b), then 2a = 2b, so a = b.\nOnto: let m ∈ E. Then m = 2k for some k ∈ ℤ. Choose n = k ∈ ℤ. Then f(n) = 2k = m.\nSo f is bijective, and |E| = |ℤ|.')],
        rub: [{ a: 'عرّفت `f(n) = 2n` من `ℤ` إلى `E`، وبرهنت التباين.', m: 1 }, { a: 'برهنت الشمول بـ `m = 2k` و `n = k`، وختمت بـ `|E| = |ℤ|`.', m: 1 }] } },
    { id: 'e3', src: 'نهائي `1446` الفصل الأول، السؤال `5(c)`', mk: 4, q: [E('Show that ℤ⁻ and ℕ have the same cardinality, where ℤ⁻ is the set of negative integers.')],
      p: { w: 'self', model: [E('Define f : ℤ⁻ → ℕ by f(z) = −z. If z ∈ ℤ⁻, then z < 0, so −z ∈ ℕ.\nMapping: if z = w, then −z = −w, so f(z) = f(w).\nOne-to-one: if f(z) = f(w), then −z = −w, so z = w.\nOnto: let n ∈ ℕ. Choose z = −n. Then z ∈ ℤ⁻ and f(z) = n.\nSo f is a bijection, and |ℤ⁻| = |ℕ|.')],
        rub: [{ a: 'عرّفت `f(z) = −z`، وبيّنت إن صورتها في `ℕ`.', m: 1 }, { a: 'بيّنت إنها دالة: `z = w ⟹ f(z) = f(w)`.', m: 1 }, { a: 'برهنت التباين.', m: 1 }, { a: 'برهنت الشمول بـ `z = −n ∈ ℤ⁻`، وختمت.', m: 1 }] } },
    { id: 'e4', src: 'ميد `2` · `1446` الفصل الثاني', mk: 4, q: [E('Let A = {1/n : n ∈ ℕ}. Show that A is countable, using f : A → ℕ, f(1/n) = n.')],
      p: { w: 'self', model: [E('Well-defined: if 1/n = 1/m, then n = m, so f(1/n) = f(1/m).\nOne-to-one: if f(1/n) = f(1/m), then n = m, so 1/n = 1/m.\nOnto: let n ∈ ℕ. Choose x = 1/n. Then x ∈ A and f(x) = n.\nSo f is a bijection, |A| = |ℕ|, and A is countable.')],
        rub: [{ a: 'بيّنت إنها معرفة جيداً: `1/n = 1/m ⟹ n = m`.', m: 1 }, { a: 'برهنت التباين.', m: 1 }, { a: 'برهنت الشمول بـ `x = 1/n ∈ A`.', m: 1 }, { a: 'ختمت بـ `|A| = |ℕ|`، فهي قابلة للعد.', m: 1 }] } },
    { id: 'e5', src: 'ميد `2` · `1445` الفصل الأول', mk: 2, q: [E('Give an example of a bijection f : D → B, and explain why it is a mapping and why it is bijective.')],
      p: { w: 'self', model: [E('D = {2}, B = {1}, f(2) = 1, that is, f = {(2, 1)}.\nMapping: the only element 2 of D has exactly one image, 1.\nOne-to-one: D has one element, so no two distinct elements share an image.\nOnto: the only element 1 of B is f(2). So f is a bijection.')],
        rub: [{ a: 'كتبت مجموعتين ودالة صريحة.', m: 1 }, { a: 'شرحت ليش هي دالة، وليش متباينة وشاملة.', m: 1 }] },
      sol: [A('أي مثال صحيح ياخذ الدرجة، مثل `i_A` على أي مجموعة. المهم تشرح الثلاث: دالة، متباينة، شاملة.')] },
    { id: 'e6', src: 'نهائي `1445` الفصل الثاني', mk: 2, q: [E('When are two sets A and B called equivalent (|A| = |B|)?')],
      p: { w: 'choice', opts: [{ e: 'If there is a bijection from A to B.' }, { e: 'If there is a one-to-one function from A to B.' }, { e: 'If A ⊆ B and B ⊆ A.' }], ok: 0,
        why: ['هذا التعريف: تقابل يزوّج عناصرهم.', 'التباين بس يعطي `|A| ≤ |B|`.', 'هذا تعريف `A = B`، وهو أقوى بكثير.'] } },
    { id: 'e7', src: 'ميد `2` · `1446` الفصل الأول', mk: 1, q: [E('When is a mapping called the identity mapping?')],
      p: { w: 'choice', opts: [{ e: 'f : A → A with f(x) = x for all x ∈ A' }, { e: 'f : A → B with f(x) = x for some x ∈ A' }, { e: 'f : A → A with f(x) = c for all x ∈ A' }], ok: 0,
        why: ['كل عنصر يروح لنفسه، ومن `A` لنفسها.', 'لازم **كل** عنصر، ومن `A` إلى `A`.', 'هذي الدالة الثابتة.'] } },
    { id: 'e8', src: 'ميد `2` · `1446` الفصل الثاني', mk: 1, q: [E('Give an example of an identity mapping.')],
      p: { w: 'choice', opts: [{ e: 'i = {(1, 1), (2, 2), (3, 3)} on {1, 2, 3}' }, { e: 'f = {(1, 2), (2, 1)} on {1, 2}' }, { e: 'f = {(1, 1), (2, 1)} on {1, 2}' }], ok: 0,
        why: ['كل عنصر يروح لنفسه.', 'هذي تقابل، بس مو المحايدة: `f(1) = 2`.', 'هذي مو المحايدة: `f(2) = 1`.'] } }
  ] },
  { k: 'sum', b: [UL(
    'التقابل يعني متباينة وشاملة. بالأسهم: كل عنصر في `B` عليه سهم واحد بالضبط.',
    'البرهان (`T6`): `Assume f(a) = f(b)` لين `a = b`، ثم `Let y ∈ B. Choose x = …` مع `x ∈ A` و `f(x) = y`.',
    'الكسرية: المقام ما يصير صفر لأن `y` مو القيمة الممنوعة، و `x` مو القيمة الممنوعة بالتناقض.',
    'منتهية و `|A| = |B| = n`: فيه `n!` تقابل، والتباين `⟺` الشمول.',
    'المحايدة `i_A(a) = a` تقابل دايماً.',
    'على `ℤₙ`: بيّن إنها معرفة جيداً، بعدين احسب الصور.',
    '`|A| = |B|` في الفصل `11` معناها: اختر دالة وبرهن إنها تقابل.')] }
] };
}
