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
  { k: 'check', id: 'c1', q: [A('أي علاقة على `A = {1, 2, 3}` هي علاقة تكافؤ؟')], xq: [A('لكل علاقة تحت على `A = {1, 2, 3}`: هل هي علاقة تكافؤ؟ ولو لا، وش الخاصية اللي خربت؟')],
    p: { w: 'choice', xl: 1, opts: [{ e: '{(1, 2), (2, 1)}' }, { e: '{(1, 1), (2, 2), (3, 3), (1, 2)}' }, { e: '{(1, 1), (2, 2), (3, 3), (1, 2), (2, 1)}' }], ok: 2,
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
    { id: 'k4', q: [E('x R y if x + 3y is a multiple of 4 on ℤ. Which of these are in [1]?'), A('اختر **كل** الصحيح.')], xq: [E('x R y if x + 3y is a multiple of 4 on ℤ. Which of these are in [1]?'), A('لكل عدد تحت: داخل `[1]` ولا لا؟')],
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

  { k: 'book', h: 'تمارين الخطة لقسم `9.3`', b: [A('هذي تمارين الكتاب اللي في خطة المقرر لهذا القسم، بنفس أرقامها. ابدأ باللي مكتوب عليها «مهم للاختبار»، بعدها `9.25` و `9.26` و `9.29`.')], items: [
    { id: 'k24', src: 'تمرين `9.24`', q: [E('Let R be an equivalence relation on A = {a, b, c, d, e, f, g} such that a R c, c R d, d R g and b R f. If there are three distinct equivalence classes resulting from R, then determine these equivalence classes and determine all elements of R.')],
      parts: [
        { w: 'groups', a: 'وزّع العناصر على الأصناف الثلاثة:', k: 3, els: ['a', 'b', 'c', 'd', 'e', 'f', 'g'], ans: [['a', 'c', 'd', 'g'], ['b', 'f'], ['e']] },
        { w: 'num', a: 'كم زوج في `R`؟', f: [{ l: '|R| =', ans: 21 }] }
      ],
      hint: [A('بالتعدي، العناصر `a` و `c` و `d` و `g` في صنف واحد. وفكّر وين يروح `e` عشان يصير عدد الأصناف ثلاثة بالضبط.')],
      sol: [E('The classes are {a, c, d, g}, {b, f} and {e}.\nR = ({a, c, d, g} × {a, c, d, g}) ∪ ({b, f} × {b, f}) ∪ {(e, e)}\n  = {(a, a), (a, c), (a, d), (a, g), (c, a), (c, c), (c, d), (c, g), (d, a), (d, c), (d, d), (d, g),\n     (g, a), (g, c), (g, d), (g, g), (b, b), (b, f), (f, b), (f, f), (e, e)},\nso |R| = 4² + 2² + 1² = 21.')] },
    { id: 'k25', src: 'تمرين `9.25`', q: [E('Let A = {1, 2, 3, 4, 5, 6}. The relation\nR = {(1, 1), (1, 5), (2, 2), (2, 3), (2, 6), (3, 2), (3, 3), (3, 6), (4, 4), (5, 1), (5, 5), (6, 2), (6, 3), (6, 6)}\nis an equivalence relation on A. Determine the distinct equivalence classes.'), A('وزّع العناصر على الأصناف. ما يلزم تستخدم كل المجموعات.')],
      p: { w: 'groups', k: 4, els: ['1', '2', '3', '4', '5', '6'], ans: [['1', '5'], ['2', '3', '6'], ['4']] },
      hint: [A('الصنف `[1]` هو كل `x` فيه `(x, 1) ∈ R`. ابدأ بـ `1`، بعدين خذ أصغر عنصر ما دخل أي صنف.')],
      sol: [E('[1] = [5] = {1, 5},   [2] = [3] = [6] = {2, 3, 6},   [4] = {4}')] },
    { id: 'k26', src: 'تمرين `9.26`', q: [E('Let A = {1, 2, 3, 4, 5, 6}. The distinct equivalence classes resulting from an equivalence relation R on A are {1, 4, 5}, {2, 6} and {3}. What is R?'),
      A('ابنِ `R` في الجدول: كل عنصرين في نفس الصنف بينهم زوج في الاتجاهين، ومعها كل الحلقات.')],
      p: { w: 'builder', set: [1, 2, 3, 4, 5, 6], exact: [[1, 1], [1, 4], [1, 5], [4, 1], [4, 4], [4, 5], [5, 1], [5, 4], [5, 5], [2, 2], [2, 6], [6, 2], [6, 6], [3, 3]] },
      sol: [E('R = ({1, 4, 5} × {1, 4, 5}) ∪ ({2, 6} × {2, 6}) ∪ {(3, 3)}\n  = {(1, 1), (1, 4), (1, 5), (4, 1), (4, 4), (4, 5), (5, 1), (5, 4), (5, 5), (2, 2), (2, 6), (6, 2), (6, 6), (3, 3)},\nso |R| = 3² + 2² + 1² = 14.')] },
    { id: 'k27', src: 'تمرين `9.27`', q: [E('Let R be a relation defined on ℤ by a R b if a³ = b³. Show that R is an equivalence relation on ℤ and determine the distinct equivalence classes.')],
      parts: [
        { w: 'fill', a: 'كمّل البرهان:', lines: ['Reflexive: a³ = {0}, so a R a.', 'Symmetric: if a³ = b³,', '  then b³ = {1}, so b R a.', 'Transitive: if a³ = b³ and b³ = c³,', '  then a³ = {2}, so a R c.'],
          b: [{ o: ['3a', 'a³', 'b³'], ok: 1 }, { o: ['c³', 'a', 'a³'], ok: 2 }, { o: ['c³', 'b', '3c'], ok: 0 }] },
        { w: 'choice', a: '`[a] =`', opts: [{ e: '{a, −a}' }, { e: '{a}' }, { e: 'ℤ' }], ok: 1,
          why: ['`(−2)³ = −8` و `2³ = 8`، فـ `−2` مو مرتبط بـ `2`. التكعيب يحافظ على الإشارة.', 'لو `a³ = b³` فـ `a = b`، فكل صنف فيه عنصر واحد بس.', '`1³ ≠ 2³`، فـ `2 ∉ [1]`.'] }
      ],
      sol: [E('R is reflexive, symmetric and transitive because equality is.\nFor integers, a³ = b³ implies a = b, so [a] = {a} for every a ∈ ℤ.\nThe distinct classes are the sets {a}, a ∈ ℤ: …, {−1}, {0}, {1}, {2}, ….')] },
    { id: 'k28', src: 'تمرين `9.28` · مهم للاختبار', q: [E('(a) Let R be the relation defined on ℤ by a R b if a + b is even. Show that R is an equivalence relation and determine the distinct equivalence classes.\n(b) Suppose that "even" is replaced by "odd" in (a). Which of the properties reflexive, symmetric and transitive does R possess?'),
      A('الفرع `(a)` هو نفس سؤال نهائي `1447` المحلول فوق. اكتب برهانه من ذاكرتك، بعدين جاوب هنا.')],
      parts: [
        { w: 'choice', a: '`(a)` الأصناف:', xl: 0, opts: [{ e: 'one class: ℤ' }, { e: '[0] = the even integers and [1] = the odd integers' }, { e: '[0], [1], [2], [3]' }], ok: 1,
          why: ['`0 + 1 = 1` فردي، فـ `1 ∉ [0]`.', '`x + 0` زوجي بالضبط لما `x` زوجي، و `x + 1` زوجي بالضبط لما `x` فردي.', '`0 + 2 = 2` زوجي، فـ `2 ∈ [0]`، يعني `[0] = [2]`.'] },
        { w: 'props', a: '`(b)` لما الشرط «فردي»:', ans: [0, 1, 0], why: ['`a + a = 2a` زوجي دايماً، فمثلاً `1` مو مرتبط بنفسه.', '`b + a = a + b`.', '`1 R 2` و `2 R 1` لأن `1 + 2 = 3` فردي، لكن `1 + 1 = 2` زوجي.'] }
      ],
      sol: [E('(a) The proof is the solved Final 1447 question above.\n    The classes are [0] = {2k : k ∈ ℤ} and [1] = {2k + 1 : k ∈ ℤ}.\n(b) With "odd", R is symmetric only.\n    Not reflexive: 1 + 1 = 2 is even.   Symmetric: b + a = a + b.\n    Not transitive: 1 R 2 and 2 R 1, but 1 + 1 = 2 is not odd.')] },
    { id: 'k29', src: 'تمرين `9.29`', q: [E('Let R be an equivalence relation defined on a set A containing the elements a, b, c and d. Prove that if a R b, c R d and a R d, then b R c.')],
      p: { w: 'order', steps: ['Assume a R b, c R d and a R d.', 'Since R is symmetric, a R b gives b R a.', 'Since R is transitive, b R a and a R d give b R d.', 'Since R is symmetric, c R d gives d R c.', 'Since R is transitive, b R d and d R c give b R c.'],
        bad: ['Since a R b and a R d, we get b = d.'], acc: [[0, 1, 2, 3, 4], [0, 1, 3, 2, 4], [0, 3, 1, 2, 4]] },
      hint: [A('ابدأ من `b` وامشِ لين توصل `c`: من `b` إلى `a`، بعدين إلى `d`، بعدين إلى `c`.')] },
    { id: 'k30', src: 'تمرين `9.30`', q: [E('Let H = {2^m : m ∈ ℤ}. A relation R is defined on the set ℚ⁺ of positive rational numbers by a R b if a/b ∈ H.\n(a) Show that R is an equivalence relation.\n(b) Describe the elements in the equivalence class [3].')],
      parts: [
        { w: 'fill', a: '`(a)` كمّل البرهان:', lines: ['Reflexive: a/a = 1 = {0} ∈ H,', '  so a R a.', 'Symmetric: if a/b = 2^m,', '  then b/a = {1} ∈ H, so b R a.', 'Transitive: if a/b = 2^m', '  and b/c = 2^n, then', '  a/c = (a/b)(b/c) = {2} ∈ H, so a R c.'],
          b: [{ o: ['2^1', '2^0', '0'], ok: 1 }, { o: ['2^(−m)', '−2^m', '2^m'], ok: 0 }, { o: ['2^(mn)', '2^(m−n)', '2^(m+n)'], ok: 2 }] },
        { w: 'choice', a: '`(b)` `[3] =`', opts: [{ e: '{3, 6, 12, 24, …}' }, { e: '{3 · 2^m : m ∈ ℤ}' }, { e: '{2^m : m ∈ ℤ}' }], ok: 1,
          why: ['ناقصها الكسور: `3/2 ∈ [3]` لأن `(3/2)/3 = 2^(−1)`.', '`x ∈ [3]` يعني `x/3 = 2^m`، يعني `x = 3 · 2^m`.', 'هذي المجموعة هي `[1]`، والعدد `3` مو فيها.'] }
      ],
      sol: [E('(a) a/a = 2^0,   b/a = 2^(−m),   a/c = 2^(m+n).\n(b) x ∈ [3] ⟺ x/3 ∈ H ⟺ x = 3 · 2^m for some m ∈ ℤ.\n    [3] = {3 · 2^m : m ∈ ℤ} = {…, 3/4, 3/2, 3, 6, 12, …}.')] },
    { id: 'k32', src: 'تمرين `9.32`', q: [E('A relation R is defined on the set A = {a + b√2 : a, b ∈ ℚ, a + b√2 ≠ 0} by x R y if x/y ∈ ℚ. Show that R is an equivalence relation and determine the distinct equivalence classes.')],
      parts: [
        { w: 'multi', a: 'أي هذي في `[√2]`؟ اختر **كل** الصحيح.', xa: 'لكل عدد تحت: داخل `[√2]` ولا لا؟', opts: [{ e: '3√2' }, { e: '2' }, { e: '−√2/2' }, { e: '1 + √2' }], ok: [0, 2],
          okWhy: '`3√2/√2 = 3` و `(−√2/2)/√2 = −1/2` أعداد نسبية. أما `2/√2 = √2` و `(1 + √2)/√2` فمو نسبية.' },
        { w: 'choice', a: 'كم صنف؟', opts: [{ e: 'two: [1] and [√2]' }, { e: 'infinitely many' }, { e: 'one: A' }], ok: 1,
          why: ['`[1]` و `[√2]` و `[1 + √2]` ثلاث أصناف مختلفة، وفيه غيرها.', 'لكل `r ∈ ℚ` فيه صنف `[1 + r√2]`، وفوقها `[√2]`.', '`1/√2` مو نسبي، فـ `1` و `√2` في صنفين مختلفين.'] }
      ],
      sol: [E('Reflexive: x/x = 1 ∈ ℚ.\nSymmetric: if x/y = q ∈ ℚ, then q ≠ 0 (since x ≠ 0), so y/x = 1/q ∈ ℚ.\nTransitive: if x/y = q₁ and y/z = q₂ are in ℚ, then x/z = (x/y)(y/z) = q₁q₂ ∈ ℚ.\nClasses: [x] = {qx : q ∈ ℚ, q ≠ 0}. They are [√2] and [1 + r√2] for each r ∈ ℚ\n(r = 0 gives [1] = ℚ − {0}). So there are infinitely many classes.')] },
    { id: 'k33', src: 'تمرين `9.33`', q: [E('Let H = {4k : k ∈ ℤ}. A relation R is defined on ℤ by a R b if a − b ∈ H.\n(a) Show that R is an equivalence relation.\n(b) Determine the distinct equivalence classes.')],
      parts: [
        { w: 'fill', a: '`(a)` كمّل البرهان:', lines: ['Reflexive: a − a = 0', '         = 4 · {0} ∈ H.', 'Symmetric: if a − b = 4k,', '  then b − a = 4({1}) ∈ H.', 'Transitive: if a − b = 4k', '  and b − c = 4ℓ, then', '  a − c = (a − b) + (b − c) = 4({2}) ∈ H.'],
          b: [{ o: ['1', '0', 'a'], ok: 1 }, { o: ['k', '−k', '1/k'], ok: 1 }, { o: ['kℓ', 'k − ℓ', 'k + ℓ'], ok: 2 }] },
        { w: 'num', a: '`(b)` كم صنف؟', f: [{ l: 'number of classes =', ans: 4 }] }
      ],
      sol: [E('(a) a − a = 4 · 0,   b − a = 4(−k),   a − c = 4(k + ℓ).\n(b) a R b means a ≡ b (mod 4). The classes are [0], [1], [2], [3], where [r] = {4k + r : k ∈ ℤ}.')] },
    { id: 'k34', src: 'تمرين `9.34`', q: [E('Let H be a nonempty subset of ℤ. Suppose that the relation R defined on ℤ by a R b if a − b ∈ H is an equivalence relation. Verify the following:\n(a) 0 ∈ H.\n(b) If a ∈ H, then −a ∈ H.\n(c) If a, b ∈ H, then a + b ∈ H.'), A('كل فرع يجي من خاصية وحدة. اختر الخاصية، بعدين شوف البرهان في الحل.')],
      parts: [
        { w: 'choice', a: '`(a)` تجي من:', opts: [{ e: 'reflexive' }, { e: 'symmetric' }, { e: 'transitive' }], ok: 0,
          why: ['`0 R 0`، يعني `0 − 0 = 0 ∈ H`.', 'يكفي `0 R 0`، وهذا انعكاس.', 'يكفي `0 R 0`، وهذا انعكاس.'] },
        { w: 'choice', a: '`(b)` تجي من:', opts: [{ e: 'reflexive' }, { e: 'symmetric' }, { e: 'transitive' }], ok: 1,
          why: ['الانعكاس يعطيك `0 ∈ H` بس.', '`a − 0 = a ∈ H` يعني `a R 0`، فبالتناظر `0 R a`، يعني `0 − a = −a ∈ H`.', 'ما تحتاج سلسلة هنا: من `a R 0` تبي `0 R a`.'] },
        { w: 'choice', a: '`(c)` تجي من:', opts: [{ e: 'reflexive' }, { e: 'symmetric' }, { e: 'transitive' }], ok: 2,
          why: ['الانعكاس يعطيك `0 ∈ H` بس.', 'التناظر يعطيك `−a ∈ H`، والمطلوب `a + b`.', '`a R 0` لأن `a − 0 ∈ H`، و `0 R (−b)` لأن `0 − (−b) = b ∈ H`. فبالتعدي `a R (−b)`، يعني `a + b ∈ H`.'] }
      ],
      sol: [E('(a) R is reflexive, so 0 R 0, that is, 0 − 0 = 0 ∈ H.\n(b) Let a ∈ H. Then a − 0 = a ∈ H, so a R 0. By symmetry 0 R a, so 0 − a = −a ∈ H.\n(c) Let a, b ∈ H. Then a R 0 (since a − 0 = a ∈ H) and 0 R (−b) (since 0 − (−b) = b ∈ H).\n    By transitivity a R (−b), so a − (−b) = a + b ∈ H.')] },
    { id: 'k35', src: 'تمرين `9.35`', q: [E('Prove or disprove: There exist equivalence relations R₁ and R₂ on the set S = {a, b, c} such that R₁ ⊈ R₂, R₂ ⊈ R₁ and R₁ ∪ R₂ = S × S.')],
      parts: [
        { w: 'num', a: 'كم علاقة تكافؤ على `S`؟', f: [{ l: 'equivalence relations =', ans: 5 }] },
        { w: 'choice', a: 'العبارة:', opts: [{ e: 'True' }, { e: 'False' }], ok: 1,
          why: ['لو وحدة منهم `S × S` فالثانية داخلها. وغير كذا كل وحدة فيها `5` أزواج أو أقل، فالاتحاد ما يوصل `9`.', 'الاتحاد ما يوصل `9` أزواج، والتفصيل في الحل.'] }
      ],
      hint: [A('علاقات التكافؤ على `S` تقابل تجزئات `S`. بكم طريقة تقدر تقطّع `{a, b, c}`؟')],
      sol: [E('False. The equivalence relations on S come from the 5 partitions of S. With I = {(a, a), (b, b), (c, c)} they are\nI,  I ∪ {(a, b), (b, a)},  I ∪ {(a, c), (c, a)},  I ∪ {(b, c), (c, b)}  and  S × S.\nIf R₁ or R₂ is S × S, the other one is a subset of it.\nOtherwise |R₁|, |R₂| ≤ 5 and both contain the 3 pairs of I, so |R₁ ∪ R₂| ≤ 5 + 5 − 3 = 7 < 9 = |S × S|.')] }
  ] },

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
