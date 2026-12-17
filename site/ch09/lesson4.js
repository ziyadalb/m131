'use strict';
{
/* Lesson 4 (section 9.4 with partitions from 1.5): partitions, partitions of number sets, partition and equivalence relation, class theorems.
   Arabic strings: every number, Latin letter and math symbol goes inside backticks. English goes in E(). */
const A = a => ({ a }), E = e => ({ e }), PIC = pic => ({ pic });
const UL = (...ul) => ({ ul }), HL = hl => ({ hl }), NOTE = note => ({ note });
const SAY = (...say) => ({ say });
const PO = [{ a: 'نعم، تجزئة' }, { a: 'لا، فيه عنصر ناقص' }, { a: 'لا، فيه عنصر في مجموعتين' }, { a: 'لا، فيه مجموعة فاضية' }];
const PQ = (ok, w) => ({ w: 'choice', opts: PO, ok, why: [w, w, w, w] });

window.CH9.LESSONS[4] = { steps: [
  { k: 'idea', h: 'وش هي التجزئة؟', b: [
    A('**التجزئة** إنك تقطّع المجموعة `A` لقطع. والقطع لازم تحقق ثلاث شروط:'),
    UL('كل قطعة **مو فاضية**.', 'القطع **ما تتداخل**: ما فيه عنصر في قطعتين.', 'القطع مع بعض **تغطي** `A` كلها: ما فيه عنصر ناقص.'),
    PIC({ k: 'part', cap: 'تجزئة `A = {1, 2, 3, 4, 5, 6}` إلى ثلاث قطع: `{1, 4, 5}` و `{2, 6}` و `{3}`.' }),
    E('Definition. A partition of a set A is a collection P of subsets of A such that\n(1) every set in P is nonempty,\n(2) the sets in P are pairwise disjoint, and\n(3) the union of the sets in P is A.')
  ] },
  { k: 'check', id: 'c1', q: [A('خذ `A = {1, 2, 3, 4}`. هل هذي تجزئة لـ `A`؟'), E('P = {{1, 2}, {3}}')],
    p: PQ(1, 'العنصر `4` ما هو في أي قطعة، فالاتحاد مو `A`.') },
  { k: 'check', id: 'c2', q: [A('ونفس `A`. هل هذي تجزئة؟'), E('P = {{1, 2}, {2, 3, 4}}')],
    p: PQ(2, 'العنصر `2` في قطعتين، فالقطع متداخلة.') },

  { k: 'idea', h: 'الفترات: اقرأ الأقواس صح', b: [
    A('أسئلة التجزئة على `ℝ` تجي بفترات، فلازم تفرق بين القوسين:'),
    SAY(['(a, b)', 'open interval', 'الأعداد بين `a` و `b`، **بدون** الطرفين.'],
      ['[a, b]', 'closed interval', 'الأعداد بين `a` و `b` **مع** الطرفين.'],
      ['[a, b)', 'half-open', 'مع `a` وبدون `b`.'],
      ['(−∞, a)', 'all x < a', 'كل الأعداد الأصغر من `a`. وعند `∞` القوس دايماً مفتوح.']),
    HL('**القاعدة الذهبية:** في التجزئة بالفترات افحص **الأطراف**، وكل طرف لازم يكون في فترة وحدة بالضبط. وافحص **الصفر** مع `ℝ⁺` و `ℝ⁻`.')
  ] },
  { k: 'check', id: 'c3', q: [A('هل `1` داخل الفترة `(−∞, 1)`؟')],
    p: { w: 'choice', opts: [{ a: 'نعم' }, { a: 'لا' }], ok: 1, why: ['القوس عند `1` مفتوح، فـ `1` مو داخل.', 'القوس مفتوح عند `1`، يعني الفترة فيها الأعداد الأصغر من `1` بس.'] } },

  { k: 'method', h: 'كيف تجاوب: هل `P` تجزئة لـ `A`؟',
    do: ['**مو فاضية:** افحص كل مجموعة في `P`.', '**ما تتداخل:** دوّر عنصر في مجموعتين. مع الفترات افحص كل طرف.', '**تغطي:** دوّر عنصر من `A` ناقص. مع الأعداد افحص `0` والأطراف.', 'اكتب الجواب: لو «نعم» اكتب الشروط الثلاثة، ولو «لا» اكتب العنصر اللي خرب.'],
    wl: 'شكل الجواب في الورقة:',
    write: 'No. 0 ∈ ℝ but 0 ∉ ℝ⁺ and 0 ∉ ℝ⁻, so the union of the sets in P is not ℝ.\n\nYes. (1) Each set in P is nonempty.\n(2) The sets are pairwise disjoint.\n(3) The union of the sets in P is ℝ.\nSo P is a partition of ℝ.',
    traps: ['`0` مو موجب ولا سالب: `{ℝ⁺, ℝ⁻}` ناقصها `0`.', 'القوس المفتوح `(` ما يشمل الطرف، والمقفل `[` يشمله.', 'التجزئة مجموعة **مجموعات**: `{1, 2}` مو تجزئة، لكن `{{1}, {2}}` تجزئة.'] },
  { k: 'worked', id: 'w1', h: 'سؤال نهائي `1447` بدرجتين، محلول', q: [E('Is P = {(−∞, −1), [−1, 1], (1, ∞)} a partition of ℝ? Explain.')],
    steps: [
      { th: 'مو فاضية: كل فترة فيها أعداد، مثل `−5` و `0` و `5`.', wr: '(1) Each set in P is nonempty: −5 ∈ (−∞, −1), 0 ∈ [−1, 1], 5 ∈ (1, ∞).' },
      { th: 'التداخل: نفحص الأطراف. `−1`: القوس في الأولى مفتوح، وفي الثانية مقفل، فهو في الثانية بس. و `1`: في الثانية بس، لأن الثالثة مفتوحة عنده.', wr: '(2) The sets are pairwise disjoint: −1 ∈ [−1, 1] only, and 1 ∈ [−1, 1] only.' },
      { th: 'التغطية: أي عدد يا أصغر من `−1`، يا بين `−1` و `1`، يا أكبر من `1`. ما فيه عدد ناقص.', wr: '(3) Their union is ℝ.' },
      { th: 'الشروط الثلاثة تحققت.', wr: 'Therefore P is a partition of ℝ.' }
    ] },
  { k: 'try', h: 'دورك: تجزئة أو لا؟', items: [
    { id: 't1', q: [E('A = {1, 2, 3, 4, 5, 6},   P = {{1, 3, 5}, {2, 4, 6}}')], p: PQ(0, 'القطعتين مو فاضية، وما بينهم عنصر مشترك، ومع بعض فيهم كل العناصر.') },
    { id: 't2', q: [E('Is P = {(−∞, 0), [0, 5], [5, ∞)} a partition of ℝ?')], p: PQ(2, 'العدد `5` في `[0, 5]` وفي `[5, ∞)`.') },
    { id: 't3', q: [E('Is P = {(−∞, 2], (2, 3), (3, ∞)} a partition of ℝ?')], p: PQ(1, 'العدد `3` مو في `(2, 3)` ولا في `(3, ∞)`.') },
    { id: 't4', q: [E('A = {1, 2, 3},   P = {{1}, {2, 3}, ∅}')], p: PQ(3, 'فيها `∅`، والتجزئة ما تقبل مجموعة فاضية.') },
    { id: 't5', q: [E('Is P = {E, O} a partition of ℤ, where E is the set of even integers and O is the set of odd integers?')], p: PQ(0, 'كل عدد صحيح يا زوجي يا فردي، وما فيه عدد زوجي وفردي مع بعض.') }
  ] },
  { k: 'gen', h: 'تمرن بلا حد', g: 'part' },

  { k: 'idea', h: 'التجزئة وعلاقة التكافؤ وجهين لنفس الشي', b: [
    A('أصناف أي علاقة تكافؤ تعطيك تجزئة: كل صنف قطعة. والعكس: أي تجزئة تعطيك علاقة تكافؤ: `x R y` إذا `x` و `y` في نفس القطعة.'),
    E('Theorem. If R is an equivalence relation on A, the distinct equivalence classes of R form a partition of A.\nConversely, a partition P of A gives the equivalence relation: x R y if x and y belong to the same set in P.'),
    A('مثال: التجزئة `{{1, 2}, {3}}` لـ `A = {1, 2, 3}` تعطي:'),
    E('R = {(1, 1), (1, 2), (2, 1), (2, 2), (3, 3)}'),
    HL('عدد أزواج `R` يساوي مجموع مربعات أحجام القطع. هنا `2² + 1² = 5`.')
  ] },
  { k: 'check', id: 'c4', q: [A('التجزئة `{{1}, {2, 3, 4}}` لـ `A = {1, 2, 3, 4}`. كم زوج في علاقة التكافؤ اللي تعطيها؟')],
    p: { w: 'num', f: [{ l: '|R| =', ans: 10 }] }, sol: [E('|R| = 1² + 3² = 1 + 9 = 10')] },
  { k: 'gen', h: 'عد الأزواج', g: 'count' },

  { k: 'idea', h: 'خواص الأصناف: أدواتك في البراهين', b: [
    A('لو `R` علاقة تكافؤ على `A`، و `a, b ∈ A`:'),
    E('(1) a ∈ [a].\n(2) x ∈ [a] if and only if x R a.\n(3) [a] = [b] if and only if a R b.\n(4) If [a] ∩ [b] ≠ ∅, then [a] = [b].'),
    UL('`(1)` لأن العلاقة انعكاسية: `a R a`.', '`(2)` هذا تعريف الصنف.', '`(3)` الصنفين متساويين بالضبط لما يكون العنصرين مرتبطين. هذي أهم أداة.', '`(4)` يعني الصنفين يا متساويين يا ما بينهم ولا عنصر مشترك.'),
    HL('أي برهان في هذا الدرس: حوّل كلام الأصناف لكلام عن العلاقة بـ `(2)` و `(3)`، اشتغل بالخواص الثلاث، وارجع.')
  ] },
  { k: 'worked', id: 'w2', h: 'برهان قصير محلول', q: [E('Let R be an equivalence relation on A. Prove: if [a] ⊆ [b], then [a] = [b].')],
    steps: [
      { th: 'وش نعرف عن `a`؟ أهم شي: `a ∈ [a]` دايماً.', wr: 'Assume [a] ⊆ [b]. Since a ∈ [a], we get a ∈ [b].' },
      { th: 'نحول `a ∈ [b]` لكلام عن العلاقة بالأداة `(2)`.', wr: 'So a R b.' },
      { th: 'وبالأداة `(3)` نرجع للأصناف.', wr: 'By the theorem, a R b implies [a] = [b].' }
    ] },
  { k: 'check', id: 'c5', h: 'كمّل البرهان', q: [E('Let R be an equivalence relation on A. Prove: if a R b and b R c, then [a] = [c].')],
    p: { w: 'fill', lines: ['Assume a R b and b R c.', 'By the theorem, a R b gives [a] = {0}, and b R c gives [b] = {1}.', 'Therefore [a] = {2}.'],
      b: [{ o: ['[c]', '[b]', '{a}'], ok: 1 }, { o: ['[a]', '[c]', '∅'], ok: 1 }, { o: ['[b] ∩ [c]', '∅', '[c]'], ok: 2 }] } },

  { k: 'book', h: 'تمارين الخطة لقسم `9.4`', b: [
    A('هذي تمارين الكتاب اللي في خطة المقرر، بنفس أرقامها. ابدأ باللي مكتوب عليها «مهم للاختبار».'),
    A('التمارين `9.37` و `9.39` و `9.40` نفس نوع سؤال النهائي: أثبت إنها علاقة تكافؤ وطلّع الأصناف. اكتب البرهان كامل في ورقة، بعدين كمّل الفراغات هنا وقارن بالحل.')
  ], items: [
    { id: 'k36', src: 'تمرين `9.36`', q: [E('Give an example of an equivalence relation R on the set A = {v, w, x, y, z} such that there are exactly three distinct equivalence classes. What are the equivalence classes for your example?'),
      A('وزّع العناصر على ثلاث أصناف بالطريقة اللي تبيها. أي توزيع على ثلاث مجموعات غير فاضية يعطي مثال صحيح.')],
      p: { w: 'groups', k: 3, any: true, els: ['v', 'w', 'x', 'y', 'z'] },
      sol: [E('For example, take the classes {v, w}, {x, y} and {z}. Then\nR = {(v, v), (w, w), (x, x), (y, y), (z, z), (v, w), (w, v), (x, y), (y, x)},\n[v] = [w] = {v, w},   [x] = [y] = {x, y},   [z] = {z}.'),
        A('هنا عدد أزواج `R` يساوي `2² + 2² + 1² = 9`. ولو أخذت الأصناف `{v, w, x}` و `{y}` و `{z}` يصير العدد `3² + 1² + 1² = 11`.')] },
    { id: 'k37', src: 'تمرين `9.37` · مهم للاختبار', q: [E('A relation R is defined on ℕ by a R b if a² + b² is even. Prove that R is an equivalence relation. Determine the distinct equivalence classes.')],
      parts: [
        { w: 'fill', a: 'كمّل التعدي:', lines: ['Transitive: assume a² + b² = 2k', '  and b² + c² = 2ℓ for some k, ℓ ∈ ℤ.', '  Adding: a² + 2b² + c² = 2k + 2ℓ.', '  So a² + c² = {0}', '             = 2({1}).', 'Hence a² + c² is even, and a R c.'],
          b: [{ o: ['2k − 2ℓ', '2k + 2ℓ − 2b²', '2k + 2ℓ + 2b²'], ok: 1 }, { o: ['k + ℓ − b²', 'k + ℓ', 'kℓ − b²'], ok: 0 }] },
        { w: 'choice', a: 'الأصناف:', opts: [{ e: 'one class: ℕ' }, { e: 'two classes: [1] = {1, 3, 5, …} and [2] = {2, 4, 6, …}' }, { e: 'four classes: [1], [2], [3], [4]' }], ok: 1,
          why: ['`1² + 2² = 5` فردي، فـ `1` و `2` مو في نفس الصنف.', '`a² + b²` زوجي بالضبط لما `a` و `b` نفس الزوجية، لأن `a²` له نفس زوجية `a`.', '`1² + 3² = 10` زوجي، فـ `1` و `3` في نفس الصنف.'] }
      ],
      hint: [A('في التعدي: اجمع المعادلتين، وبعدين اطرح `2b²` من الطرفين.')],
      sol: [E('Reflexive: a² + a² = 2a² is even, so a R a.\nSymmetric: if a² + b² is even, then b² + a² = a² + b² is even, so b R a.\nTransitive: if a² + b² = 2k and b² + c² = 2ℓ, then\n  a² + c² = 2k + 2ℓ − 2b² = 2(k + ℓ − b²) is even, so a R c.\nHence R is an equivalence relation.\n\n[1] = {x ∈ ℕ : x² + 1 is even} = {x ∈ ℕ : x is odd} = {1, 3, 5, …}\n[2] = {x ∈ ℕ : x² + 4 is even} = {x ∈ ℕ : x is even} = {2, 4, 6, …}\n(x² is even exactly when x is even.)')] },
    { id: 'k38', src: 'تمرين `9.38`', q: [E('Let R be a relation defined on the set ℕ by a R b if either a | 2b or b | 2a. Prove or disprove: R is an equivalence relation.')],
      p: { w: 'props', ans: [1, 1, 0], why: ['`a | 2a` لأن `2a = a · 2`.', 'الشرط «`a | 2b` أو `b | 2a`» ما يتغير لو بدّلت `a` و `b`.', '`3 R 1` لأن `1 | 6`، و `1 R 5` لأن `1 | 10`. لكن `3 ∤ 10` و `5 ∤ 6`، فـ `3` مو مرتبط بـ `5`.'] },
      hint: [A('العدد `1` يقسم كل عدد. جرّب سلسلة تمر بـ `1`.')],
      sol: [E('Disprove. R is reflexive (a | 2a) and symmetric (the condition does not change when a and b are swapped),\nbut R is not transitive:\n3 R 1 since 1 | 6, and 1 R 5 since 1 | 10,\nbut 3 ∤ 10 and 5 ∤ 6, so 3 is not related to 5.\nTherefore R is not an equivalence relation.')] },
    { id: 'k39', src: 'تمرين `9.39` · مهم للاختبار', q: [E('Let S be a nonempty subset of ℤ and let R be a relation defined on S by x R y if 3 | (x + 2y).\n(a) Prove that R is an equivalence relation.\n(b) If S = {−7, −6, −2, 0, 1, 4, 5, 7}, then what are the distinct equivalence classes in this case?')],
      parts: [
        { w: 'fill', a: '`(a)` كمّل التناظر والتعدي:', lines: ['Reflexive: x + 2x = 3x, so 3 | (x + 2x) and x R x.', 'Symmetric: assume x + 2y = 3k. Then', '  y + 2x = 3x + 3y − (x + 2y)', '         = 3({0}), so y R x.', 'Transitive: assume x + 2y = 3k', '  and y + 2z = 3ℓ.', '  Adding: x + 3y + 2z = 3k + 3ℓ,', '  so x + 2z = 3({1}), and x R z.'],
          b: [{ o: ['x + y − k', 'x + y + k', 'k − x'], ok: 0 }, { o: ['k + ℓ', 'k + ℓ − y', 'k + ℓ + y'], ok: 1 }] },
        { w: 'groups', a: '`(b)` وزّع عناصر `S` على الأصناف:', k: 3, els: ['−7', '−6', '−2', '0', '1', '4', '5', '7'], ans: [['−6', '0'], ['−2', '1', '4', '7'], ['−7', '5']] }
      ],
      hint: [A('في `(b)`: لاحظ إن `x + 2y = (x − y) + 3y`. يعني `3 | (x + 2y)` بالضبط لما `3 | (x − y)`، فوزّع العناصر حسب باقيها على `3`.')],
      sol: [E('(a) Reflexive: x + 2x = 3x.\n    Symmetric: y + 2x = 3x + 3y − (x + 2y) = 3(x + y − k).\n    Transitive: x + 2z = 3k + 3ℓ − 3y = 3(k + ℓ − y).\n(b) x R y exactly when x ≡ y (mod 3). The distinct classes are\n    [0] = {−6, 0},   [1] = {−2, 1, 4, 7},   [5] = {−7, 5}.')] },
    { id: 'k40', src: 'تمرين `9.40` · مهم للاختبار', q: [E('A relation R is defined on ℤ by x R y if 3x − 7y is even. Prove that R is an equivalence relation. Determine the distinct equivalence classes.')],
      parts: [
        { w: 'fill', a: 'كمّل البرهان:', lines: ['Reflexive: 3x − 7x = −4x', '         = 2({0}), so x R x.', 'Symmetric: assume 3x − 7y = 2k. Then', '  3y − 7x = (3x − 7y) − 10x + 10y', '         = 2({1}), so y R x.', 'Transitive: assume 3x − 7y = 2k', '  and 3y − 7z = 2ℓ.', '  Adding: 3x − 4y − 7z = 2k + 2ℓ,', '  so 3x − 7z = 2({2}), and x R z.'],
          b: [{ o: ['−2x', '−4x', '2x'], ok: 0 }, { o: ['k + 5x − 5y', 'k − 5x + 5y', 'k − 10x'], ok: 1 }, { o: ['k + ℓ − 2y', 'k + ℓ + 2y', 'k + ℓ'], ok: 1 }] },
        { w: 'choice', a: 'الأصناف:', opts: [{ e: '[0] = the even integers and [1] = the odd integers' }, { e: '[0], [1], …, [6]' }, { e: 'one class: ℤ' }], ok: 0,
          why: ['`3x − 7y` زوجي بالضبط لما `x` و `y` نفس الزوجية.', '`3 · 2 − 7 · 0 = 6` زوجي، فـ `2 ∈ [0]`. الأصناف هنا ما لها دخل بـ `7`.', '`3 · 1 − 7 · 0 = 3` فردي، فـ `1 ∉ [0]`.'] }
      ],
      sol: [E('Reflexive: 3x − 7x = −4x = 2(−2x).\nSymmetric: 3y − 7x = (3x − 7y) − 10x + 10y = 2(k − 5x + 5y).\nTransitive: 3x − 7z = 2k + 2ℓ + 4y = 2(k + ℓ + 2y).\n[0] = {x ∈ ℤ : 3x is even} = {2k : k ∈ ℤ},   [1] = {2k + 1 : k ∈ ℤ}.')] },
    { id: 'k41', src: 'تمرين `9.41`', q: [E('(a) Prove that the intersection of two equivalence relations on a nonempty set is an equivalence relation.\n(b) Consider the equivalence relations R₂ and R₃ defined on ℤ by a R₂ b if a ≡ b (mod 2) and a R₃ b if a ≡ b (mod 3). By (a), R₁ = R₂ ∩ R₃ is an equivalence relation on ℤ. Determine the distinct equivalence classes in R₁.')],
      parts: [
        { w: 'order', a: '`(a)` رتّب البرهان:', steps: ['Let R and S be equivalence relations on A, and let T = R ∩ S.', 'Reflexive: for every a ∈ A, (a, a) ∈ R and (a, a) ∈ S, so (a, a) ∈ T.', 'Symmetric: if (a, b) ∈ T, then (a, b) ∈ R and (a, b) ∈ S. So (b, a) ∈ R and (b, a) ∈ S, that is, (b, a) ∈ T.', 'Transitive: if (a, b), (b, c) ∈ T, then both pairs are in R and in S. So (a, c) ∈ R and (a, c) ∈ S, that is, (a, c) ∈ T.'],
          bad: ['Transitive: if (a, b) ∈ R and (b, c) ∈ S, then (a, c) ∈ T.'] },
        { w: 'choice', a: '`(b)` الشرط `a R₁ b` معناه:', opts: [{ e: 'a ≡ b (mod 2) or a ≡ b (mod 3)' }, { e: 'a ≡ b (mod 5)' }, { e: 'a ≡ b (mod 6)' }], ok: 2,
          why: ['التقاطع معناه الشرطين **مع بعض**، مو واحد منهم بس.', '`0 ≡ 5 (mod 5)`، لكن `5 − 0 = 5` فردي، فـ `0` و `5` مو مرتبطين بـ `R₂`.', 'الفرق `a − b` يقبل القسمة على `2` وعلى `3`، يعني يقبل القسمة على `6`.'] },
        { w: 'num', a: '`(b)` كم صنف؟', f: [{ l: 'number of classes =', ans: 6 }] }
      ],
      hint: [A('في `(b)`: عددين مرتبطين بـ `R₁` لما يكون فرقهم زوجي **و** يقبل القسمة على `3` بنفس الوقت.')],
      sol: [E('(a) Reflexive, symmetric and transitive each hold in R and in S, so they hold in R ∩ S.\n(b) a R₁ b ⟺ 2 | (a − b) and 3 | (a − b) ⟺ 6 | (a − b) ⟺ a ≡ b (mod 6).\n    (If n = 3m is even, then m is even, so n = 6j.)\n    The distinct classes are [0], [1], [2], [3], [4], [5], where [r] = {6k + r : k ∈ ℤ}.')] },
    { id: 'k42', src: 'تمرين `9.42`', q: [E('Prove or disprove: The union of two equivalence relations on a nonempty set is an equivalence relation.')],
      parts: [
        { w: 'choice', a: 'العبارة:', opts: [{ e: 'True: prove it' }, { e: 'False: disprove it' }], ok: 1,
          why: ['اتحاد علاقتين تكافؤ دايماً انعكاسي وتناظري، لكن التعدي ممكن يخرب. شوف المثال المضاد في الحل.', 'التعدي ممكن يخرب في الاتحاد.'] },
        { w: 'choice', a: 'أي مثال مضاد يصلح على `A = {1, 2, 3}`؟', xa: 'اكتب مثال مضاد على `A = {1, 2, 3}`.', xl: 0,
          xany: 'مثالك ممكن يختلف. يصلح إذا `R₁` و `R₂` علاقتين تكافؤ، واتحادهم مو متعدي.', opts: [
          { e: 'R₁ = {(1, 1), (2, 2), (3, 3), (1, 2), (2, 1)},  R₂ = {(1, 1), (2, 2), (3, 3), (2, 3), (3, 2)}' },
          { e: 'R₁ = R₂ = {(1, 1), (2, 2), (3, 3)}' },
          { e: 'R₁ = {(1, 1), (2, 2), (3, 3)},  R₂ = A × A' }], ok: 0,
          why: ['الاتحاد فيه `(1, 2)` و `(2, 3)` بدون `(1, 3)`، فهو مو متعدي.', 'اتحادهم `{(1, 1), (2, 2), (3, 3)}`، وهذي علاقة تكافؤ.', 'اتحادهم `A × A`، وهذي علاقة تكافؤ.'] }
      ],
      sol: [E('False. Let A = {1, 2, 3},\nR₁ = {(1, 1), (2, 2), (3, 3), (1, 2), (2, 1)} and R₂ = {(1, 1), (2, 2), (3, 3), (2, 3), (3, 2)}.\nBoth are equivalence relations on A. But (1, 2), (2, 3) ∈ R₁ ∪ R₂ while (1, 3) ∉ R₁ ∪ R₂,\nso R₁ ∪ R₂ is not transitive. Hence R₁ ∪ R₂ is not an equivalence relation.')] }
  ] },

  { k: 'exam', b: [A('هذا القسم أكثر شي تكرر في الاختبارات السابقة، فحله كله.')], items: [
    { id: 'e1', src: 'ميد `2` · `1445` الفصل الثاني، وتكرر في `1446`', mk: 2, q: [E('When is P = {A₁, A₂, …, Aₙ} a partition of a set A?')],
      p: { w: 'self', model: [E('P is a partition of A if\n(1) Aᵢ ≠ ∅ for every i,\n(2) Aᵢ ∩ Aⱼ = ∅ for i ≠ j, and\n(3) A₁ ∪ A₂ ∪ … ∪ Aₙ = A.')],
        rub: [{ a: 'كل مجموعة مو فاضية.', m: 1 }, { a: 'المجموعات ما تتقاطع.', m: 0.5 }, { a: 'اتحادها `A`.', m: 0.5 }] } },
    { id: 'e2', src: 'ميد `2` · `1446` الفصل الثاني', mk: 1, q: [E('When is P NOT a partition of A?')],
      p: { w: 'choice', opts: [{ e: 'when all three conditions fail' }, { e: 'when some set in P is empty, or two sets in P intersect, or the union is not A' }, { e: 'when P has only one set' }], ok: 1,
        why: ['يكفي شرط واحد يفشل.', 'أي شرط واحد يفشل يكفي.', '`{A}` تجزئة لـ `A` إذا `A` مو فاضية.'] } },
    { id: 'e3', src: 'نهائي `1445` الفصل الأول', mk: 2, q: [E('Is {ℝ⁺, ℝ⁻} a partition of ℝ? Explain.')], p: PQ(1, '`0 ∈ ℝ` لكن `0 ∉ ℝ⁺` و `0 ∉ ℝ⁻`.') },
    { id: 'e4', src: 'نهائي `1445` الفصل الثاني', mk: 2, q: [E('Is {ℤ⁺, ℤ⁻} a partition of ℤ? Explain.')], p: PQ(1, '`0 ∈ ℤ` لكن `0` مو موجب ولا سالب.') },
    { id: 'e5', src: 'نهائي `1446` الفصل الأول', mk: 1, q: [E('Is {(−∞, 1), (1, ∞)} a partition of ℝ?')], p: PQ(1, 'العدد `1` ناقص، لأن القوسين مفتوحين عنده.') },
    { id: 'e6', src: 'نهائي `1446` الفصل الثاني', mk: 1, q: [E('Is {(−∞, 1], [1, ∞)} a partition of ℝ?')], p: PQ(2, 'العدد `1` في الفترتين، لأن القوسين مقفلين عنده.') },
    { id: 'e7', src: 'نهائي `1447` الفصل الأول', mk: 2, q: [E('Is P = {(−∞, −1), [−1, 1], (1, ∞)} a partition of ℝ? Explain.'), A('هذا المثال المحلول فوق. جاوب، وبعدين اكتب التبرير في ورقة وقارنه بالنموذج.')],
      parts: [
        PQ(0, 'كل فترة مو فاضية، والأطراف `−1` و `1` كل واحد في فترة وحدة، والاتحاد `ℝ`.'),
        { w: 'self', model: [E('Yes. (1) Each set in P is nonempty.\n(2) The sets are pairwise disjoint: −1 ∈ [−1, 1] only, 1 ∈ [−1, 1] only.\n(3) Their union is ℝ.')],
          rub: [{ a: 'كتبت الشروط الثلاثة.' }, { a: 'فحصت الطرفين `−1` و `1`.' }] }
      ] },
    { id: 'e8', src: 'ميد `1` · `1447` الفصل الأول', mk: 3, q: [E('Show that P = {ℤ⁺, ℤ⁻, {0}} is a partition of ℤ.')],
      p: { w: 'self', model: [E('(1) Each set is nonempty: 1 ∈ ℤ⁺, −1 ∈ ℤ⁻, 0 ∈ {0}.\n(2) The sets are pairwise disjoint: a positive integer is not negative, and 0 is neither positive nor negative.\n(3) Their union is ℤ: every integer is positive, negative or 0.\nTherefore P is a partition of ℤ.')],
        rub: [{ a: 'مو فاضية، مع عنصر من كل مجموعة.', m: 1 }, { a: 'ما تتقاطع.', m: 1 }, { a: 'اتحادها `ℤ`.', m: 1 }] } },
    { id: 'e9', src: 'ميد `1` بديل · `1447`', mk: 3, q: [E('Show that P = {ℤ} is a partition of ℤ.')],
      p: { w: 'self', model: [E('(1) ℤ ≠ ∅, since 0 ∈ ℤ.\n(2) P has only one set, so there are no two different sets that could intersect.\n(3) The union of the sets in P is ℤ itself.\nTherefore P is a partition of ℤ.')],
        rub: [{ a: '`ℤ` مو فاضية.', m: 1 }, { a: 'ما فيه مجموعتين عشان يتقاطعون.', m: 1 }, { a: 'الاتحاد هو `ℤ`.', m: 1 }] } },
    { id: 'e10', src: 'ميد `2` · `1446` الفصل الأول', mk: 1, q: [E('{{1, 3}, {2}} is a … of {1, 2, 3}.')],
      p: { w: 'choice', opts: [{ e: 'partition' }, { e: 'relation' }, { e: 'equivalence class' }], ok: 0,
        why: ['قطعتين غير فاضية، ما تتداخل، وتغطي `{1, 2, 3}`.', 'العلاقة مجموعة أزواج، وهذي مجموعة مجموعات.', 'الصنف مجموعة وحدة، وهذي مجموعتين.'] } },
    { id: 'e11', src: 'أمثلة تجزئة: ميد `2` من `1445` و `1446`', mk: 1, q: [E('Which of these are partitions of ℤ?'), A('اختر **كل** الصحيح.')], xq: [E('Which of these are partitions of ℤ?'), A('لكل وحدة تحت: تجزئة ولا لا؟ ولو لا، وش الشرط اللي خربت؟')],
      p: { w: 'multi', opts: [{ e: '{ℤ}' }, { e: '{ℤ⁺, {0}, ℤ⁻}' }, { e: '{ℤ⁺, ℤ⁻}' }, { e: '{even integers, odd integers}' }, { e: '{ℕ, ℤ⁻}' }], ok: [0, 1, 3],
        okWhy: '`{ℤ⁺, ℤ⁻}` و `{ℕ, ℤ⁻}` ناقصهم `0`، لأن `ℕ = ℤ⁺`.' } },
    { id: 'e12', src: 'ميد `2` · `1445` الفصل الأول', mk: 2, q: [E('Give an example of a partition of A = {1, 2}.')],
      p: { w: 'choice', xany: 'مثالك ممكن يختلف: لـ `{1, 2}` تجزئتين بس، `{{1}, {2}}` و `{{1, 2}}`، والثنتين صحيحة.', opts: [{ e: '{{1}, {1, 2}}' }, { e: '{1, 2}' }, { e: '{{1}, {2}}' }, { e: '{{1}, {2}, ∅}' }], ok: 2,
        why: ['العنصر `1` في مجموعتين.', 'هذي مجموعة أعداد، والتجزئة مجموعة **مجموعات**.', 'قطعتين غير فاضية، ما تتداخل، واتحادهم `{1, 2}`. و `{{1, 2}}` كمان صحيحة.', 'فيها `∅`.'] } },
    { id: 'e13', src: 'نهائي `1445` الفصل الثاني', mk: 3, q: [E('P = {ℝ⁺, ℝ⁻} is a partition of ℝ*. Find the equivalence relation R it gives, and find [1].')],
      parts: [
        { w: 'choice', a: '`x R y` إذا:', opts: [{ e: 'x = y' }, { e: 'xy > 0' }, { e: 'x + y > 0' }], ok: 1,
          why: ['`1` و `2` في نفس القطعة `ℝ⁺`، فلازم `1 R 2`.', 'نفس القطعة يعني نفس الإشارة، يعني ضربهم موجب.', '`5` و `−1` مجموعهم موجب، لكنهم في قطعتين مختلفتين.'] },
        { w: 'choice', a: '`[1] =`', opts: [{ e: '{1}' }, { e: 'ℝ*' }, { e: 'ℝ⁺' }], ok: 2,
          why: ['كل عدد موجب مرتبط بـ `1`.', '`−1 · 1 < 0`، فـ `−1 ∉ [1]`.', 'القطعة اللي فيها `1`.'] }
      ],
      sol: [E('R = (ℝ⁺ × ℝ⁺) ∪ (ℝ⁻ × ℝ⁻), that is, x R y if xy > 0.\n[1] = ℝ⁺.')] },
    { id: 'e14', src: 'ميد `2` · `1446` الفصل الأول', mk: 1, q: [E('Let R be an equivalence relation on A. If [a] ⊆ [b], then [a] … [b].')],
      p: { w: 'choice', opts: [{ e: '=' }, { e: '≠' }, { e: '∩ … = ∅' }], ok: 0, why: ['الأصناف يا متساوية يا ما تتقاطع. وهنا `a ∈ [a] ⊆ [b]`، فهي متساوية.', '`a ∈ [a] ⊆ [b]`، يعني `a R b`، يعني `[a] = [b]`.', '`a` في الاثنين، فتقاطعهم مو فاضي.'] } },
    { id: 'e15', src: 'نهائي `1446` الفصل الثاني', mk: 3, q: [E('Let R be an equivalence relation on A. Prove: if [a] ⊆ [b], then [a] = [b].')],
      p: { w: 'order', steps: ['Assume [a] ⊆ [b].', 'Since R is reflexive, a ∈ [a], so a ∈ [b].', 'By the definition of [b], a R b.', 'By the theorem, a R b implies [a] = [b].'], bad: ['Since [a] ⊆ [b], we get a = b.'] } },
    { id: 'e16', src: 'ميد `2` · `1446` الفصل الثاني', mk: 2, q: [E('Let R be an equivalence relation on A. Prove: if a R b and b R c, then [a] = [c].')],
      p: { w: 'order', steps: ['Assume a R b and b R c.', 'By transitivity, a R c.', 'By the theorem, a R c implies [a] = [c].'], bad: ['Then a = b = c.'] },
      sol: [A('وفيه حل ثاني: `[a] = [b]` و `[b] = [c]`، فـ `[a] = [c]`.')] },
    { id: 'e17', src: 'ميد `2` · `1445` الفصل الثاني', mk: 2, q: [E('Let R be an equivalence relation on A. Prove: if [a] ≠ [b], then [a] ∩ [b] = ∅.')],
      p: { w: 'order', steps: ['Suppose [a] ∩ [b] ≠ ∅, and let x ∈ [a] ∩ [b].', 'Then x R a and x R b.', 'By symmetry a R x, and by transitivity a R b.', 'So [a] = [b], which contradicts [a] ≠ [b]. Hence [a] ∩ [b] = ∅.'], bad: ['Since [a] ≠ [b], a ∉ [a].'] } },
    { id: 'e18', src: 'ميد `2` · `1445` الفصل الأول', mk: 3, q: [E('Let R be an equivalence relation on A. Prove: a R b if and only if [a] = [b].')],
      p: { w: 'order', steps: ['(⟹) Assume a R b, and let x ∈ [a]. Then x R a.', 'Since x R a and a R b, x R b by transitivity. So x ∈ [b], and [a] ⊆ [b].', 'Since a R b, b R a by symmetry, and the same argument gives [b] ⊆ [a]. So [a] = [b].', '(⟸) Assume [a] = [b]. Since a ∈ [a], we get a ∈ [b].', 'So a R b.'], bad: ['Since a R b, a = b and so [a] = [b].'] } }
  ] },
  { k: 'sum', b: [UL(
    'التجزئة: قطع مو فاضية، ما تتداخل، وتغطي `A`.',
    'مع الأعداد افحص `0`، ومع الفترات افحص الأطراف والأقواس.',
    'أصناف علاقة التكافؤ تجزئة، والتجزئة تعطي علاقة تكافؤ: نفس القطعة.',
    '`|R|` يساوي مجموع مربعات أحجام القطع.',
    'أدوات البراهين: `a ∈ [a]`، و `x ∈ [a] ⟺ x R a`، و `[a] = [b] ⟺ a R b`.')] }
] };
}
