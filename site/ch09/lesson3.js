'use strict';
{
/* Lesson 3 (section 9.3): equivalence relations, equivalence classes, the full proof template, finding [a].
   Arabic strings: every number, Latin letter and math symbol goes inside backticks. English goes in E(). */
const A = a => ({ a }), E = e => ({ e }), PIC = pic => ({ pic });
const UL = (...ul) => ({ ul }), HL = hl => ({ hl }), NOTE = note => ({ note });

const P1447 = 'Reflexive: Let x ∈ ℤ. Then x + x = 2x, which is even. So x R x.\n' +
  'Symmetric: Assume x R y. Then x + y = 2k for some k ∈ ℤ.\n  So y + x = x + y = 2k, which is even. Hence y R x.\n' +
  'Transitive: Assume x R y and y R z. Then x + y = 2k and y + z = 2ℓ for some k, ℓ ∈ ℤ.\n  Adding: x + 2y + z = 2k + 2ℓ, so x + z = 2(k + ℓ − y).\n  Since k + ℓ − y ∈ ℤ, x + z is even. Hence x R z.\n' +
  'Therefore R is an equivalence relation.\n\n[1] = {x ∈ ℤ : x + 1 is even} = {x ∈ ℤ : x is odd} = {2k + 1 : k ∈ ℤ}.';

window.CH9.LESSONS[3] = { steps: [
  { k: 'idea', h: 'علاقة التكافؤ: الثلاث مع بعض', b: [
    A('العلاقة **علاقة تكافؤ** إذا كانت انعكاسية **و** تناظرية **و** متعدية. الثلاث كلها، ولو وحدة ناقصة ما تصير تكافؤ.'),
    E('Definition. A relation R on a set A is an equivalence relation if R is reflexive, symmetric and transitive.'),
    A('الفكرة ببساطة: علاقة التكافؤ معناها «**نفس الشي** من ناحية معينة». أمثلة على `ℤ`:'),
    UL('`x = y`: نفس العدد.', '`x² = y²`: نفس المربع.', '`x + y` زوجي: نفس النوع، الاثنين زوجيين أو الاثنين فرديين.', '`|x| = |y|`: نفس القيمة المطلقة.')
  ] },
  { k: 'check', id: 'c1', q: [A('أي علاقة على `A = {1, 2, 3}` هي علاقة تكافؤ؟')],
    p: { w: 'choice', opts: [{ e: '{(1, 2), (2, 1)}' }, { e: '{(1, 1), (2, 2), (3, 3), (1, 2)}' }, { e: '{(1, 1), (2, 2), (3, 3), (1, 2), (2, 1)}' }], ok: 2,
      why: ['مو انعكاسية: `(1, 1) ∉ R`.', 'مو تناظرية: `(1, 2) ∈ R` و `(2, 1) ∉ R`.', 'انعكاسية وتناظرية ومتعدية.'] } },

  { k: 'idea', h: 'الصنف `[a]`: عائلة العنصر `a`', b: [
    A('لما تكون `R` علاقة تكافؤ، **صنف** العنصر `a` هو كل العناصر المرتبطة فيه. اسمه بالإنجليزي `equivalence class`، ونكتبه `[a]`:'),
    E('[a] = {x ∈ A : x R a}'),
    A('مثال: `A = {1, 2, 3, 4, 5, 6}`، و `x R y` إذا `x − y` مضاعف لـ `3`. مين مرتبط بـ `1`؟ `1` و `4`. ومين مرتبط بـ `2`؟ `2` و `5`. وبـ `3`؟ `3` و `6`.'),
    PIC({ k: 'rooms', groups: [['1', '4'], ['2', '5'], ['3', '6']], labels: ['[1] = [4]', '[2] = [5]', '[3] = [6]'], cap: 'ثلاث أصناف. كل عنصر في غرفة وحدة بالضبط، والغرف ما تتداخل.' }),
    HL('ثلاث حقائق: `a ∈ [a]` دايماً، والصنفين يا متساويين يا ما بينهم ولا عنصر مشترك، وكل عنصر في صنف واحد بالضبط.')
  ] },
  { k: 'check', id: 'c2', q: [A('في نفس المثال، وش هو `[5]`؟')],
    p: { w: 'choice', opts: [{ e: '{5}' }, { e: '{2, 5}' }, { e: '{1, 4}' }, { e: '{2, 5, 6}' }], ok: 1,
      why: ['`2 R 5` لأن `2 − 5 = −3` مضاعف لـ `3`.', 'العناصر اللي فرقها عن `5` مضاعف لـ `3`.', 'هذا صنف `1`.', '`6 − 5 = 1` مو مضاعف لـ `3`.'] } },
  { k: 'method', h: 'كيف تطلع الأصناف لعلاقة على مجموعة صغيرة',
    do: ['خذ أول عنصر، واجمع كل العناصر المرتبطة فيه: هذا صنفه.', 'خذ أول عنصر ما ظهر للحين، وسوّ نفس الشي.', 'كرر لين يدخل كل عنصر في صنف.', 'تأكد: الأصناف ما تتداخل، واتحادها `A` كلها.'],
    wl: 'مثال سريع:',
    write: 'A = {1, 2, 3, 4},  R = {(1, 1), (2, 2), (3, 3), (4, 4), (1, 3), (3, 1)}\n[1] = {1, 3} = [3],   [2] = {2},   [4] = {4}' },
  { k: 'gen', h: 'وزّع على الأصناف', b: [A('علاقة تكافؤ جديدة كل مرة. لوّن كل صنف بلون.')], g: 'classes' },

  { k: 'method', h: 'قالب برهان التكافؤ: سؤال الأربع درجات',
    do: ['**الانعكاسية:** ابدأ بـ `Let x ∈ ℤ`، وبيّن إن `x R x`.',
      '**التناظر:** ابدأ بـ `Assume x R y`، واكتبها معادلة فيها `k`، ووصّل لـ `y R x`.',
      '**التعدي:** ابدأ بـ `Assume x R y and y R z`، واكتب معادلتين فيهم `k` و `ℓ`. اجمعهم أو عوّض عشان تتخلص من `y`، ووصّل لـ `x R z`.',
      'اختم بجملة `Therefore R is an equivalence relation.`'],
    wl: 'الهيكل اللي تكتبه في الورقة دايماً:',
    write: 'Reflexive:  Let x ∈ ℤ. Then … . So x R x.\nSymmetric:  Assume x R y. Then … = 2k for some k ∈ ℤ.\n            So … = 2(…). Hence y R x.\nTransitive: Assume x R y and y R z.\n            Then … = 2k and … = 2ℓ for some k, ℓ ∈ ℤ.\n            Adding: … . So … = 2(…). Hence x R z.\nTherefore R is an equivalence relation.',
    traps: ['لا تثبت بأمثلة بأرقام. الإثبات لازم بحروف عامة.', 'لا تستخدم نفس الحرف `k` في المعادلتين.', 'لا تنسى `for some k ∈ ℤ`، وفي الآخر قل ليش اللي داخل القوس عدد صحيح.', 'في التعدي هدفك الوحيد: تتخلص من `y`.'] },
  { k: 'worked', id: 'w1', h: 'سؤال نهائي `1447` بأربع درجات، محلول', q: [E('A relation R is defined on ℤ by x R y if x + y is even. Prove that R is an equivalence relation, and find [1].')],
    steps: [
      { th: 'الانعكاسية: نبي `x R x`، يعني `x + x` زوجي. و `x + x = 2x`، وهذا زوجي على طول.', wr: 'Reflexive: Let x ∈ ℤ. Then x + x = 2x, which is even. So x R x.' },
      { th: 'التناظر: نفترض `x R y` ونكتبها معادلة. و `y + x` هو نفس `x + y`.', wr: 'Symmetric: Assume x R y. Then x + y = 2k for some k ∈ ℤ.\nSo y + x = x + y = 2k, which is even. Hence y R x.' },
      { th: 'التعدي: عندنا معادلتين فيهم `y`. نجمعهم، وبعدين ننقل `2y` للطرف الثاني ونطلع `2` عامل مشترك.', wr: 'Transitive: Assume x R y and y R z. Then x + y = 2k and y + z = 2ℓ for some k, ℓ ∈ ℤ.\nAdding: x + 2y + z = 2k + 2ℓ, so x + z = 2k + 2ℓ − 2y = 2(k + ℓ − y).\nSince k + ℓ − y ∈ ℤ, x + z is even. Hence x R z.' },
      { th: 'الثلاث تحققت، نختم بجملة وحدة.', wr: 'Therefore R is an equivalence relation.' },
      { th: 'الصنف `[1]`: كل `x` يحقق `x R 1`، يعني `x + 1` زوجي، يعني `x` فردي.', wr: '[1] = {x ∈ ℤ : x + 1 is even} = {x ∈ ℤ : x is odd} = {2k + 1 : k ∈ ℤ}.' }
    ] },
  { k: 'check', id: 'c3', h: 'كمّل التعدي', q: [E('R is defined on ℤ by x R y if x − y = 3k for some k ∈ ℤ. Complete the transitive part.')],
    p: { w: 'fill', lines: ['Assume x R y and y R z. Then x − y = 3k and y − z = {0} for some k, ℓ ∈ ℤ.', 'Adding: x − z = (x − y) + (y − z) = {1}.', 'Since {2} ∈ ℤ, x R z.'],
      b: [{ o: ['3k', '3ℓ', 'ℓ'], ok: 1 }, { o: ['3(k − ℓ)', 'k + ℓ', '3(k + ℓ)'], ok: 2 }, { o: ['k + ℓ', '3', 'x − z'], ok: 0 }] } },
  { k: 'try', h: 'رتّب برهان كامل', items: [
    { id: 'o1', q: [E('R is defined on ℤ by x R y if x − y is even. Prove that R is an equivalence relation.')],
      p: { w: 'order', steps: ['Reflexive: Let x ∈ ℤ. Then x − x = 0 = 2 · 0, so x R x.', 'Symmetric: Assume x R y, so x − y = 2k for some k ∈ ℤ.', 'Then y − x = 2(−k) and −k ∈ ℤ, so y R x.', 'Transitive: Assume x R y and y R z, so x − y = 2k and y − z = 2ℓ for some k, ℓ ∈ ℤ.', 'Adding: x − z = 2(k + ℓ) and k + ℓ ∈ ℤ, so x R z.', 'Therefore R is an equivalence relation.'],
        bad: ['For example, 4 R 2 since 4 − 2 = 2 is even.'] },
      sol: [A('الخطوة الدخيلة مثال بأرقام، والمثال ما يثبت خاصية لكل الأعداد.')] }
  ] },

  { k: 'idea', h: 'حيلة: علاقات «نفس القيمة»', b: [
    A('أي علاقة شكلها `f(x) = f(y)` هي علاقة تكافؤ على طول، لأن المساواة نفسها انعكاسية وتناظرية ومتعدية:'),
    E('Reflexive:  f(x) = f(x).\nSymmetric:  if f(x) = f(y), then f(y) = f(x).\nTransitive: if f(x) = f(y) and f(y) = f(z), then f(x) = f(z).'),
    A('أمثلة: `x² = y²` و `|x| = |y|`. والصنف `[a]` هو كل العناصر اللي لها نفس قيمة `a`:'),
    E('x R y if x² = y² on ℤ:\n[4] = {x ∈ ℤ : x² = 16} = {−4, 4},    [0] = {x ∈ ℤ : x² = 0} = {0}')
  ] },
  { k: 'method', h: 'كيف تطلع الصنف `[a]` لعلاقة على `ℤ`',
    do: ['اكتب التعريف: `[a] = {x ∈ ℤ : x R a}`.', 'عوّض `a` بالرقم في الشرط.', 'بسّط الشرط لين يصير وصف واضح.', 'اكتب الجواب بالكلام وبالرموز.'],
    wl: 'مثال:',
    write: 'x R y if x + y is even.\n[0] = {x ∈ ℤ : x + 0 is even} = {x ∈ ℤ : x is even} = {2k : k ∈ ℤ}\n[1] = {x ∈ ℤ : x + 1 is even} = {x ∈ ℤ : x is odd} = {2k + 1 : k ∈ ℤ}',
    traps: ['`[a]` مجموعة، مو رقم. اكتبها بين `{ }`.', 'لا تنسى `a` نفسه: `a ∈ [a]` دايماً.'] },
  { k: 'try', h: 'تمارين على الأصناف', items: [
    { id: 'k1', q: [E('x R y if x² = y² on ℤ. Find [−3].')],
      p: { w: 'choice', opts: [{ e: '{−3}' }, { e: '{9}' }, { e: '{−3, 3}' }, { e: '{3}' }], ok: 2,
        why: ['`3² = 9 = (−3)²`، فـ `3 ∈ [−3]`.', '`[−3]` أعداد مربعها `9`، مو المربع نفسه.', 'العددين اللي مربعهم `9`.', 'نسيت `−3` نفسه، و `a ∈ [a]` دايماً.'] } },
    { id: 'k2', q: [E('x R y if |x| = |y| on ℤ. How many elements are in [0]? In [7]?')],
      p: { w: 'num', f: [{ l: '|[0]| =', ans: 1 }, { l: '|[7]| =', ans: 2 }] }, sol: [E('[0] = {0},   [7] = {−7, 7}')] },
    { id: 'k3', q: [E('x R y if x − y is even on ℤ. Find [3].')],
      p: { w: 'choice', opts: [{ e: '{3}' }, { e: 'the even integers' }, { e: '{1, 3, 5}' }, { e: 'the odd integers' }], ok: 3,
        why: ['`5 − 3 = 2` زوجي، فـ `5 ∈ [3]`.', '`3` نفسه فردي، و `3 ∈ [3]`.', '`−1 − 3 = −4` زوجي، فـ `−1 ∈ [3]` كمان. الصنف لا نهائي.', '`x − 3` زوجي بالضبط لما `x` فردي.'] } },
    { id: 'k4', q: [E('x R y if x + 3y is a multiple of 4 on ℤ. Which of these are in [1]?'), A('اختر **كل** الصحيح.')],
      p: { w: 'multi', opts: [{ e: '5' }, { e: '−3' }, { e: '3' }, { e: '9' }], ok: [0, 1, 3],
        okWhy: '`x ∈ [1]` يعني `x + 3` مضاعف لـ `4`: `5 + 3 = 8` و `−3 + 3 = 0` و `9 + 3 = 12`، أما `3 + 3 = 6` فلا.' } }
  ] },

  { k: 'idea', h: 'حيلة الجمع والطرح لشروط مثل `x + 5y`', b: [
    A('بعض الأسئلة شرطها مو متناظر بالشكل، مثل «`x + 5y` زوجي». التناظر يبي `y + 5x`. الحيلة: اكتب المطلوب باستخدام المعطى:'),
    E('Assume x + 5y = 2k. Then\ny + 5x = 6x + 6y − (x + 5y) = 6x + 6y − 2k = 2(3x + 3y − k).'),
    A('وفي التعدي: اجمع الشرطين، وبعدين اطرح الحد اللي فيه `y`:'),
    E('(x + 5y) + (y + 5z) = 2k + 2ℓ\nx + 5z = 2k + 2ℓ − 6y = 2(k + ℓ − 3y)'),
    HL('قاعدة سريعة: «`px + qy` مضاعف لـ `n`» تكون علاقة تكافؤ بالضبط لما `n | (p + q)`. مثلاً «`x + 5y` زوجي»: `2 | 6`، فهي تكافؤ.')
  ] },
  { k: 'check', id: 'c4', h: 'جرّب الحيلة', q: [E('R is defined on ℤ by x R y if 2x + y is a multiple of 3. Complete the symmetric part.')],
    p: { w: 'fill', lines: ['Assume x R y. Then 2x + y = {0} for some k ∈ ℤ.', 'So 2y + x = 3x + 3y − (2x + y) = {1}.', 'Since x + y − k ∈ ℤ, 2y + x is a multiple of 3. Hence y R x.'],
      b: [{ o: ['2k', '3k', 'k'], ok: 1 }, { o: ['x + y − k', '3(x + y + k)', '3(x + y − k)'], ok: 2 }] } },

  { k: 'exam', items: [
    { id: 'e1', src: 'ميد `2` · `1446` الفصل الثاني', mk: 1, q: [E('When is a relation R on a set A an equivalence relation?')],
      p: { w: 'choice', opts: [{ e: 'R is reflexive and symmetric' }, { e: 'R is reflexive, symmetric and transitive' }, { e: 'R is symmetric and transitive' }, { e: 'R is reflexive, antisymmetric and transitive' }], ok: 1,
        why: ['ناقص التعدي.', 'الثلاث كلها.', 'ناقص الانعكاسية، والعلاقة `{(1, 1)}` على `{1, 2}` مثال.', 'هذي علاقة الترتيب الجزئي من المنهج القديم.'] } },
    { id: 'e2', src: 'نهائي `1447` الفصل الأول', mk: 4, q: [A('هذا نفس المثال المحلول فوق. اكتبه كامل في ورقة **بدون ما تطالع**، وبعدين افتح النموذج وصحح نفسك.'), E('A relation R is defined on ℤ by x R y if x + y is even. Prove that R is an equivalence relation, and find [1].')],
      p: { w: 'self', model: [E(P1447)],
        rub: [{ a: 'الانعكاسية: `x + x = 2x`.', m: 1 }, { a: 'التناظر: افترضت `x + y = 2k` ووصلت لـ `y + x = 2k`.', m: 1 }, { a: 'التعدي: معادلتين فيهم `k` و `ℓ`، جمعتهم، ووصلت لـ `x + z = 2(k + ℓ − y)`.', m: 1 }, { a: '`[1]` هي الأعداد الفردية.', m: 1 }] } },
    { id: 'e3', src: 'نهائي `1443`', q: [E('A relation R is defined on ℤ by x R y if x² = y². Prove that R is an equivalence relation, and find [0] and [4].')],
      parts: [
        { w: 'self', model: [E('Reflexive: Let x ∈ ℤ. Then x² = x², so x R x.\nSymmetric: Assume x R y. Then x² = y², so y² = x². Hence y R x.\nTransitive: Assume x R y and y R z. Then x² = y² and y² = z², so x² = z². Hence x R z.\nTherefore R is an equivalence relation.')],
          rub: [{ a: 'الخواص الثلاث بالمساواة، مثل حيلة «نفس القيمة».' }] },
        { w: 'choice', a: '`[0] =`', opts: [{ e: '{0}' }, { e: 'ℤ' }, { e: '∅' }], ok: 0, why: ['`x² = 0` بس لما `x = 0`.', '`1² = 1 ≠ 0`، فـ `1 ∉ [0]`.', '`0 ∈ [0]` دايماً، فالصنف مو فاضي.'] },
        { w: 'choice', a: '`[4] =`', opts: [{ e: '{4}' }, { e: '{−4, 4}' }, { e: '{16}' }], ok: 1, why: ['`(−4)² = 16 = 4²`، فـ `−4 ∈ [4]`.', 'العددين اللي مربعهم `16`.', 'الصنف فيه قيم `x`، مو المربع.'] }
      ] },
    { id: 'e4', src: 'ميد `2` · `1445` الفصل الأول', mk: 3, q: [E('Let A = {1, 2} and R = A × A. Show that R is an equivalence relation on A, and find [1].')],
      p: { w: 'choice', a: '`[1] =`', opts: [{ e: '{1}' }, { e: '{1, 2}' }, { e: '∅' }], ok: 1,
        why: ['`(2, 1) ∈ R`، فـ `2 ∈ [1]`.', '`R` فيها كل الأزواج، فكل عنصر مرتبط بـ `1`.', '`1 ∈ [1]` دايماً.'] },
      sol: [E('R = {(1, 1), (1, 2), (2, 1), (2, 2)} contains every pair of A × A,\nso R is reflexive, symmetric and transitive.\n[1] = {x ∈ A : x R 1} = {1, 2} = A.')] },
    { id: 'e5', src: 'نهائي `1445` الفصل الأول', mk: 3, q: [E('A relation R is defined on ℝ* by a R b if a = kb for some k ∈ ℝ*. Prove that R is an equivalence relation, and find [1].')],
      parts: [
        { w: 'fill', lines: ['Reflexive: a = {0} · a, and 1 ∈ ℝ*. So a R a.', 'Symmetric: if a = kb with k ∈ ℝ*, then b = {1} · a, and 1/k ∈ ℝ*. So b R a.', 'Transitive: if a = kb and b = ℓc with k, ℓ ∈ ℝ*, then a = {2} · c, and kℓ ∈ ℝ*. So a R c.'],
          b: [{ o: ['0', '1', 'a'], ok: 1 }, { o: ['k', '−k', '1/k'], ok: 2 }, { o: ['kℓ', 'k + ℓ', 'k/ℓ'], ok: 0 }] },
        { w: 'choice', a: '`[1] =`', opts: [{ e: '{1}' }, { e: 'ℝ⁺' }, { e: 'ℝ*' }, { e: '{−1, 1}' }], ok: 2,
          why: ['`2 = 2 · 1` و `2 ∈ ℝ*`، فـ `2 ∈ [1]`.', '`−5 = (−5) · 1` و `−5 ∈ ℝ*`، فـ `−5 ∈ [1]`.', 'كل `a ∈ ℝ*` يحقق `a = a · 1`.', '`7 = 7 · 1`، فـ `7 ∈ [1]`.'] }
      ] },
    { id: 'e6', src: 'ميد `2` · `1446` الفصل الأول، وجا مثله في `1445`', mk: 1, q: [E('Give an equivalence relation R on A = {1, 2} such that [x] = {x} for every x ∈ A.')],
      p: { w: 'builder', set: [1, 2], exact: [[1, 1], [2, 2]] },
      hint: [A('لو `[x] = {x}`، فكل عنصر مرتبط بنفسه بس.')],
      sol: [E('R = {(1, 1), (2, 2)}, the equality relation. Then [1] = {1} and [2] = {2}.')] }
  ] },
  { k: 'sum', b: [UL(
    'علاقة التكافؤ: انعكاسية وتناظرية ومتعدية.',
    '`[a] = {x ∈ A : x R a}`، و `a ∈ [a]` دايماً.',
    'البرهان: `Let x` للانعكاسية، `Assume x R y` للتناظر، `Assume x R y and y R z` للتعدي، وفي الآخر `Therefore`.',
    'في التعدي اجمع المعادلتين وتخلص من `y`، وحرفين مختلفين `k` و `ℓ`.',
    'علاقات «نفس القيمة» `f(x) = f(y)` تكافؤ على طول.')] }
] };
}
