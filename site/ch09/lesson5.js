'use strict';
{
/* Lesson 5 (section 9.5): congruence modulo n, remainders, the equivalence proof, classes mod n.
   Arabic strings: every number, Latin letter and math symbol goes inside backticks. English goes in E(). */
const A = a => ({ a }), E = e => ({ e }), PIC = pic => ({ pic });
const UL = (...ul) => ({ ul }), HL = hl => ({ hl }), NOTE = note => ({ note });
const T = (head, ...rows) => ({ t: { head, rows } });

window.CH9.LESSONS[5] = { steps: [
  { k: 'idea', h: 'التطابق: نفس المكان على الساعة', b: [
    A('على ساعة الحائط، بعد `14` ساعة من الساعة `12` يصير العقرب على `2`. يعني `14` و `2` نفس المكان، لأن الفرق بينهم `12`.'),
    PIC({ k: 'clock', cap: 'ساعة بمقياس `12`: العدد `14` في نفس مكان `2`، لأن `14 − 2 = 12`.' }),
    E('Definition. Let n ≥ 2 be an integer. a ≡ b (mod n) if n | (a − b),\nthat is, a − b = nk for some k ∈ ℤ.'),
    A('تنقرا `a is congruent to b modulo n`. وعشان تحكم: احسب الفرق `a − b`، وشوف هل هو مضاعف لـ `n`:'),
    T(['', 'a − b', ''], ['17 ≡ 5 (mod 12)', '12 = 12 · 1', 'true'], ['3 ≡ −1 (mod 4)', '4 = 4 · 1', 'true'], ['−8 ≡ 7 (mod 5)', '−15 = 5 · (−3)', 'true'], ['7 ≡ 2 (mod 3)', '5', 'false'])
  ] },
  { k: 'check', id: 'c1', q: [A('صح أو غلط؟'), E('19 ≡ 4 (mod 5)')],
    p: { w: 'choice', opts: [{ e: 'True' }, { e: 'False' }], ok: 0, why: ['`19 − 4 = 15 = 5 · 3`، مضاعف لـ `5`.', '`19 − 4 = 15 = 5 · 3`، فهي صحيحة.'] } },
  { k: 'gen', h: 'صح أو غلط بلا حد', g: 'cong' },

  { k: 'idea', h: 'الباقي: أسرع طريقة', b: [
    A('كل عدد صحيح `a` ينكتب `a = nq + r` والباقي `r` من `0` إلى `n − 1`. والعددين متطابقين بالضبط لما يكون لهم **نفس الباقي** على `n`:'),
    E('17 = 12 · 1 + 5   and   5 = 12 · 0 + 5\nsame remainder 5, so 17 ≡ 5 (mod 12)'),
    A('مع السالب: انزل لأقرب مضاعف لـ `n` **أصغر** من العدد، عشان يطلع الباقي موجب:'),
    E('−7 = 3 · (−3) + 2      remainder 2, so −7 ≡ 2 (mod 3)'),
    NOTE('غلط شائع: `−7 = 3 · (−2) − 1`. الباقي ما يكون سالب، فانزل خطوة زيادة.')
  ] },
  { k: 'check', id: 'c2', q: [A('وش باقي `−11` على `4`؟')],
    p: { w: 'num', f: [{ l: 'r =', ans: 1 }] }, hint: [A('أقرب مضاعف لـ `4` أصغر من `−11` هو `−12`.')], sol: [E('−11 = 4 · (−3) + 1')] },
  { k: 'gen', h: 'طلّع الباقي', g: 'res' },

  { k: 'worked', id: 'w1', h: 'برهان: التطابق علاقة تكافؤ', q: [E('Let n ≥ 2. Prove that congruence modulo n is an equivalence relation on ℤ.')],
    steps: [
      { th: 'الانعكاسية: الفرق `x − x = 0`، و `0` مضاعف لأي `n`.', wr: 'Reflexive: Let x ∈ ℤ. Then x − x = 0 = n · 0, so x ≡ x (mod n).' },
      { th: 'التناظر: لما نقلب الفرق تنقلب الإشارة، و `−k` بعد عدد صحيح.', wr: 'Symmetric: Assume x ≡ y (mod n). Then x − y = nk for some k ∈ ℤ.\nSo y − x = n(−k), and −k ∈ ℤ. Hence y ≡ x (mod n).' },
      { th: 'التعدي: نجمع الفرقين، و `y` تروح لحالها.', wr: 'Transitive: Assume x ≡ y and y ≡ z (mod n). Then x − y = nk and y − z = nℓ for some k, ℓ ∈ ℤ.\nAdding: x − z = n(k + ℓ), and k + ℓ ∈ ℤ. Hence x ≡ z (mod n).' },
      { th: 'نختم.', wr: 'Therefore congruence modulo n is an equivalence relation on ℤ.' }
    ] },

  { k: 'idea', h: 'أصناف `mod n`: غرف البواقي', b: [
    A('فيه `n` أصناف بالضبط: `[0]` و `[1]` إلى `[n − 1]`. والصنف `[r]` كل الأعداد اللي باقيها `r`:'),
    E('[r] = {nk + r : k ∈ ℤ}\n\nmod 3:  [0] = {…, −3, 0, 3, 6, …}\n        [1] = {…, −2, 1, 4, 7, …}\n        [2] = {…, −1, 2, 5, 8, …}'),
    PIC({ k: 'hero' }),
    HL('الغرف ما تتداخل وتغطي كل الأعداد، يعني أصناف `mod n` تجزئة لـ `ℤ`، مثل ما شفت في الدرس `4`.')
  ] },
  { k: 'try', h: 'تمارين على الأصناف', items: [
    { id: 'r1', q: [E('Modulo 4, which of these integers are in [3]?'), A('اختر **كل** الصحيح.')], xq: [E('Modulo 4, which of these integers are in [3]?'), A('لكل عدد تحت: داخل `[3]` ولا لا؟')],
      p: { w: 'multi', opts: [{ e: '7' }, { e: '−1' }, { e: '2' }, { e: '11' }, { e: '−6' }, { e: '3' }], ok: [0, 1, 3, 5],
        okWhy: '`7 = 4 + 3` و `−1 = 4 · (−1) + 3` و `11 = 8 + 3`، أما `2` و `−6 = 4 · (−2) + 2` فباقيهم `2`.' } },
    { id: 'r2', q: [E('How many distinct equivalence classes does congruence modulo 7 have?')],
      p: { w: 'num', f: [{ l: 'number of classes =', ans: 7 }] }, sol: [E('[0], [1], [2], [3], [4], [5], [6]')] },
    { id: 'r3', q: [E('Modulo 5, which set is [2]?')], xq: [E('Modulo 5, find [2].')],
      p: { w: 'choice', xl: 0, opts: [{ e: '{2, 7, 12, 17, …}' }, { e: '{2}' }, { e: '{5k + 2 : k ∈ ℤ}' }], ok: 2,
        why: ['ناقصها السالب: `−3 ∈ [2]` لأن `−3 = 5 · (−1) + 2`.', 'الصنف لا نهائي: `7 ≡ 2 (mod 5)`.', 'كل الأعداد اللي باقيها `2`، الموجبة والسالبة.'] } },
    { id: 'r4', q: [E('Group the integers −4, −3, …, 5 into their equivalence classes modulo 3.')],
      p: { w: 'groups', k: 3, els: ['−4', '−3', '−2', '−1', '0', '1', '2', '3', '4', '5'], ans: [['−3', '0', '3'], ['−2', '1', '4'], ['−4', '−1', '2', '5']] },
      hint: [A('طلّع باقي كل عدد على `3`. مثلاً `−4 = 3 · (−2) + 2`.')],
      sol: [E('[0]: −3, 0, 3\n[1]: −2, 1, 4\n[2]: −4, −1, 2, 5')] },
    { id: 'r5', t: 'برهان قصير', q: [E('Prove that if a ≡ b (mod n), then a + c ≡ b + c (mod n) for every c ∈ ℤ.')],
      p: { w: 'fill', lines: ['Assume a ≡ b (mod n). Then a − b = {0} for some k ∈ ℤ.', 'So (a + c) − (b + c) = {1} = nk.', 'Hence a + c ≡ {2} (mod n).'],
        b: [{ o: ['nk', 'n + k', 'k'], ok: 0 }, { o: ['a + b', 'a − b', 'c'], ok: 1 }, { o: ['b', 'b + c', 'a + c'], ok: 1 }] } }
  ] },

  { k: 'book', h: 'تمارين الخطة لقسم `9.5`', b: [A('هذي تمارين الكتاب اللي في خطة المقرر لهذا القسم، بنفس أرقامها. التمارين من `9.49` إلى `9.52` نفس نوع سؤال النهائي، فابدأ باللي مكتوب عليها «مهم للاختبار».')], items: [
    { id: 'k44', src: 'تمرين `9.44`', q: [E('Classify each of the following statements as true or false.')],
      parts: [
        { w: 'choice', a: '`(a)  25 ≡ 9 (mod 8)`', opts: [{ e: 'True' }, { e: 'False' }], ok: 0, why: ['`25 − 9 = 16 = 8 · 2`.', '`25 − 9 = 16`، و `8 | 16`.'] },
        { w: 'choice', a: '`(b)  −17 ≡ 9 (mod 8)`', opts: [{ e: 'True' }, { e: 'False' }], ok: 1, why: ['`−17 − 9 = −26`، و `−26` مو مضاعف لـ `8`.', '`−17 − 9 = −26`، و `8 ∤ −26`.'] },
        { w: 'choice', a: '`(c)  −14 ≡ −14 (mod 4)`', opts: [{ e: 'True' }, { e: 'False' }], ok: 0, why: ['الفرق `0 = 4 · 0`. وكل عدد يطابق نفسه.', 'الفرق `0`، و `4 | 0`.'] },
        { w: 'choice', a: '`(d)  25 ≡ −3 (mod 11)`', opts: [{ e: 'True' }, { e: 'False' }], ok: 1, why: ['`25 − (−3) = 28`، و `28` مو مضاعف لـ `11`.', '`25 − (−3) = 28`، و `11 ∤ 28`.'] }
      ],
      sol: [E('(a) True: 25 − 9 = 16 = 8 · 2.\n(b) False: −17 − 9 = −26, and 8 ∤ −26.\n(c) True: −14 − (−14) = 0 = 4 · 0.\n(d) False: 25 − (−3) = 28, and 11 ∤ 28.')] },
    { id: 'k45', src: 'تمرين `9.45` · مهم للاختبار', q: [E('A relation R is defined on ℤ by a R b if 3a + 5b ≡ 0 (mod 8). Prove that R is an equivalence relation.')],
      p: { w: 'fill', lines: ['Reflexive: 3a + 5a = 8a,', '  so 3a + 5a ≡ 0 (mod 8) and a R a.', 'Symmetric: assume 3a + 5b = 8k. Then', '  3b + 5a = 8a + 8b − (3a + 5b)', '         = 8({0}), so b R a.', 'Transitive: assume 3a + 5b = 8k', '  and 3b + 5c = 8ℓ.', '  Adding: 3a + 8b + 5c = 8k + 8ℓ,', '  so 3a + 5c = 8({1}), and a R c.'],
        b: [{ o: ['a + b + k', 'a + b − k', 'k − a − b'], ok: 1 }, { o: ['k + ℓ − b', 'k + ℓ + b', 'k + ℓ'], ok: 0 }] },
      hint: [A('الحيلة: `3 + 5 = 8`. في التناظر اكتب `3b + 5a` على شكل `8a + 8b` ناقص الشرط الأصلي.')],
      sol: [E('Reflexive: 3a + 5a = 8a.\nSymmetric: 3b + 5a = 8a + 8b − (3a + 5b) = 8(a + b − k).\nTransitive: 3a + 5c = 8k + 8ℓ − 8b = 8(k + ℓ − b).\nSo R is an equivalence relation. (Its classes turn out to be the classes mod 8.)')] },
    { id: 'k46', src: 'تمرين `9.46`', q: [E('Let R be the relation defined on ℤ by a R b if a + b ≡ 0 (mod 3). Show that R is not an equivalence relation.')],
      p: { w: 'props', ans: [0, 1, 0], why: ['`1 + 1 = 2`، و `3 ∤ 2`، فـ `1` مو مرتبط بنفسه.', '`b + a = a + b`.', '`1 R 2` و `2 R 1` لأن `1 + 2 = 3`، لكن `1` مو مرتبط بـ `1`.'] },
      sol: [E('R is not reflexive: 1 + 1 = 2 ≢ 0 (mod 3), so 1 is not related to 1.\nHence R is not an equivalence relation. (One failing property with a counterexample is enough.)')] },
    { id: 'k47', src: 'تمرين `9.47`', q: [E('The relation R on ℤ defined by a R b if a² ≡ b² (mod 4) is known to be an equivalence relation. Determine the distinct equivalence classes.'),
      A('وزّع الأعداد من `0` إلى `7` على الأصناف. ما يلزم تستخدم كل المجموعات.')],
      p: { w: 'groups', k: 4, els: ['0', '1', '2', '3', '4', '5', '6', '7'], ans: [['0', '2', '4', '6'], ['1', '3', '5', '7']] },
      hint: [A('طلّع باقي `a²` على `4` لكل `a` من `0` إلى `3`.')],
      sol: [E('0² = 0, 1² = 1, 2² = 4 ≡ 0, 3² = 9 ≡ 1 (mod 4).\nSo x² ≡ 0 (mod 4) if x is even and x² ≡ 1 (mod 4) if x is odd.\nThere are two classes: [0] = {2k : k ∈ ℤ} and [1] = {2k + 1 : k ∈ ℤ}.')] },
    { id: 'k48', src: 'تمرين `9.48`', q: [E('The relation R defined on ℤ by x R y if x³ ≡ y³ (mod 4) is known to be an equivalence relation. Determine the distinct equivalence classes.'),
      A('وزّع الأعداد من `0` إلى `7` على الأصناف. ما يلزم تستخدم كل المجموعات.')],
      p: { w: 'groups', k: 4, els: ['0', '1', '2', '3', '4', '5', '6', '7'], ans: [['0', '2', '4', '6'], ['1', '5'], ['3', '7']] },
      hint: [A('`0³ = 0` و `1³ = 1` و `2³ = 8` و `3³ = 27`. طلّع باقي كل واحد على `4`.')],
      sol: [E('0³ = 0, 1³ = 1, 2³ = 8 ≡ 0, 3³ = 27 ≡ 3 (mod 4).\nThe three classes are [0] = {2k : k ∈ ℤ}, [1] = {4k + 1 : k ∈ ℤ} and [3] = {4k + 3 : k ∈ ℤ}.')] },
    { id: 'k49', src: 'تمرين `9.49` · مهم للاختبار', q: [E('A relation R is defined on ℤ by a R b if 5a ≡ 2b (mod 3). Prove that R is an equivalence relation and determine the distinct equivalence classes.')],
      parts: [
        { w: 'fill', a: 'كمّل البرهان:', lines: ['Reflexive: 5a − 2a = 3a,', '  so 5a ≡ 2a (mod 3) and a R a.', 'Symmetric: assume 5a − 2b = 3k. Then', '  5b − 2a = 3a + 3b − (5a − 2b)', '         = 3({0}), so b R a.', 'Transitive: assume 5a − 2b = 3k', '  and 5b − 2c = 3ℓ.', '  Adding: 5a + 3b − 2c = 3k + 3ℓ,', '  so 5a − 2c = 3({1}), and a R c.'],
          b: [{ o: ['a + b − k', 'k − a − b', 'a − b + k'], ok: 0 }, { o: ['k + ℓ + b', 'k + ℓ − b', 'k − ℓ'], ok: 1 }] },
        { w: 'num', a: 'كم صنف؟', f: [{ l: 'number of classes =', ans: 3 }] }
      ],
      hint: [A('للأصناف: `5a − 2b = 3a + 2(a − b)`. يعني `a R b` بالضبط لما `3 | 2(a − b)`، وهذا بالضبط لما `3 | (a − b)`.')],
      sol: [E('Reflexive: 5a − 2a = 3a.\nSymmetric: 5b − 2a = 3a + 3b − (5a − 2b) = 3(a + b − k).\nTransitive: 5a − 2c = 3k + 3ℓ − 3b = 3(k + ℓ − b).\nClasses: 5a − 2b = 3a + 2(a − b), so a R b ⟺ 3 | 2(a − b) ⟺ 3 | (a − b) ⟺ a ≡ b (mod 3).\n(If 3 | 2n, then 3 | 4n = 3n + n, so 3 | n.)\nThe classes are [0], [1], [2], where [r] = {3k + r : k ∈ ℤ}.')] },
    { id: 'k50', src: 'تمرين `9.50` · مهم للاختبار', q: [E('A relation R is defined on ℤ by a R b if 2a + 2b ≡ 0 (mod 4). Prove that R is an equivalence relation and determine the distinct equivalence classes.')],
      parts: [
        { w: 'fill', a: 'كمّل التعدي:', lines: ['Transitive: assume 2a + 2b = 4k', '  and 2b + 2c = 4ℓ.', '  Adding: 2a + 4b + 2c = 4k + 4ℓ,', '  so 2a + 2c = 4({0}), and a R c.'],
          b: [{ o: ['k + ℓ', 'k + ℓ + b', 'k + ℓ − b'], ok: 2 }] },
        { w: 'num', a: 'كم صنف؟', f: [{ l: 'number of classes =', ans: 2 }] }
      ],
      hint: [A('لا تستعجل وتقول `4` أصناف. جرّب: هل `0` مرتبط بـ `2`؟ وهل `1` مرتبط بـ `3`؟')],
      sol: [E('Reflexive: 2a + 2a = 4a.   Symmetric: 2b + 2a = 2a + 2b.\nTransitive: 2a + 2c = 4k + 4ℓ − 4b = 4(k + ℓ − b).\n2a + 2b ≡ 0 (mod 4) ⟺ 4 | 2(a + b) ⟺ a + b is even.\nSo there are only two classes: [0] = the even integers and [1] = the odd integers (not four).')] },
    { id: 'k51', src: 'تمرين `9.51` · مهم للاختبار', q: [E('Let R be the relation defined on ℤ by a R b if 2a + 3b ≡ 0 (mod 5). Prove that R is an equivalence relation and determine the distinct equivalence classes.')],
      parts: [
        { w: 'fill', a: 'كمّل البرهان:', lines: ['Reflexive: 2a + 3a = 5a, so a R a.', 'Symmetric: assume 2a + 3b = 5k. Then', '  2b + 3a = 5a + 5b − (2a + 3b)', '         = 5({0}), so b R a.', 'Transitive: assume 2a + 3b = 5k', '  and 2b + 3c = 5ℓ.', '  Adding: 2a + 5b + 3c = 5k + 5ℓ,', '  so 2a + 3c = 5({1}), and a R c.'],
          b: [{ o: ['a + b + k', 'k − a − b', 'a + b − k'], ok: 2 }, { o: ['k + ℓ − b', 'k + ℓ + b', 'kℓ − b'], ok: 0 }] },
        { w: 'num', a: 'كم صنف؟', f: [{ l: 'number of classes =', ans: 5 }] }
      ],
      hint: [A('للأصناف: `2a + 3b = 2(a − b) + 5b`. يعني `a R b` بالضبط لما `5 | (a − b)`.')],
      sol: [E('Reflexive: 2a + 3a = 5a.\nSymmetric: 2b + 3a = 5a + 5b − (2a + 3b) = 5(a + b − k).\nTransitive: 2a + 3c = 5k + 5ℓ − 5b = 5(k + ℓ − b).\nClasses: 2a + 3b = 2(a − b) + 5b, so a R b ⟺ 5 | 2(a − b) ⟺ 5 | (a − b) ⟺ a ≡ b (mod 5).\n(If 5 | 2n, then 5 | 6n = 5n + n, so 5 | n.)\nThe classes are [0], [1], [2], [3], [4].')] },
    { id: 'k52', src: 'تمرين `9.52` · مهم للاختبار', q: [E('Let R be the relation defined on ℤ by a R b if a² ≡ b² (mod 5). Prove that R is an equivalence relation and determine the distinct equivalence classes.')],
      parts: [
        { w: 'fill', a: 'كمّل البرهان:', lines: ['Reflexive: a² − a² = 0 = 5 · 0,', '  so a R a.', 'Symmetric: if a² − b² = 5k,', '  then b² − a² = 5({0}), so b R a.', 'Transitive: if a² − b² = 5k', '  and b² − c² = 5ℓ, then', '  a² − c² = (a² − b²) + (b² − c²)', '         = 5({1}), so a R c.'],
          b: [{ o: ['k', '−k', '1/k'], ok: 1 }, { o: ['k + ℓ', 'k − ℓ', 'kℓ'], ok: 0 }] },
        { w: 'groups', a: 'وزّع الأعداد من `0` إلى `9` على الأصناف. ما يلزم تستخدم كل المجموعات.', k: 5, els: ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'], ans: [['0', '5'], ['1', '4', '6', '9'], ['2', '3', '7', '8']] }
      ],
      hint: [A('المربعات بمقياس `5`: `0² = 0` و `1² = 1` و `2² = 4` و `3² = 9 ≡ 4` و `4² = 16 ≡ 1`.')],
      sol: [E('Squares mod 5: 0 → 0, 1 → 1, 2 → 4, 3 → 4, 4 → 1.\nSo the three classes are\n[0] = {5k : k ∈ ℤ},\n[1] = {5k + 1, 5k + 4 : k ∈ ℤ} = {5k ± 1 : k ∈ ℤ},\n[2] = {5k + 2, 5k + 3 : k ∈ ℤ} = {5k ± 2 : k ∈ ℤ}.')] },
    { id: 'k53', src: 'تمرين `9.53`', q: [E('For an integer n ≥ 2, the relation R defined on ℤ by a R b if a ≡ b (mod n) is an equivalence relation. Equivalently, a R b if a − b = kn for some k ∈ ℤ. Define a relation R on the set ℝ of real numbers by a R b if a − b = kπ for some k ∈ ℤ. Is this relation R on ℝ an equivalence relation? If not, explain why. If yes, prove this and determine [0], [π] and [√2].')],
      parts: [
        { w: 'choice', a: 'هل هي علاقة تكافؤ؟', opts: [{ e: 'Yes' }, { e: 'No' }], ok: 0,
          why: ['`a − a = 0 · π`، و `b − a = (−k)π`، و `a − c = (k + ℓ)π`.', 'الخواص الثلاث تتحقق: `a − a = 0 · π`، و `b − a = (−k)π`، و `a − c = (k + ℓ)π`.'] },
        { w: 'choice', a: '`[π] =`', opts: [{ e: '{π}' }, { e: '{kπ : k ∈ ℤ}, the same set as [0]' }, { e: '{π + k : k ∈ ℤ}' }], ok: 1,
          why: ['`3π − π = 2π`، فـ `3π ∈ [π]`.', '`π − 0 = 1 · π`، فـ `π R 0`، يعني `[π] = [0]`.', '`(π + 1) − π = 1`، و `1` مو مضاعف صحيح لـ `π`.'] },
        { w: 'choice', a: '`[√2] =`', opts: [{ e: '{k√2 : k ∈ ℤ}' }, { e: '{√2 + kπ : k ∈ ℤ}' }, { e: '{√2 · kπ : k ∈ ℤ}' }], ok: 1,
          why: ['`2√2 − √2 = √2`، و `√2` مو مضاعف صحيح لـ `π`.', '`x ∈ [√2]` يعني `x − √2 = kπ`.', '`0` في هذي المجموعة، لكن `0 − √2` مو مضاعف لـ `π`.'] }
      ],
      sol: [E('Yes. Reflexive: a − a = 0 = 0 · π.\nSymmetric: if a − b = kπ, then b − a = (−k)π.\nTransitive: if a − b = kπ and b − c = ℓπ, then a − c = (k + ℓ)π.\n[0] = {kπ : k ∈ ℤ} = [π]   (since π − 0 = 1 · π),\n[√2] = {√2 + kπ : k ∈ ℤ}.')] }
  ] },

  { k: 'exam', items: [
    { id: 'e1', src: 'ميد `2` · `1446` الفصل الثاني', mk: 3, q: [E('Let n ≥ 2. A relation R is defined on ℤ by x R y if x − y = qn for some q ∈ ℤ. Prove that R is an equivalence relation.')],
      p: { w: 'order', steps: ['Reflexive: Let x ∈ ℤ. Then x − x = 0 = 0 · n, so x R x.', 'Symmetric: Assume x R y, so x − y = qn for some q ∈ ℤ.', 'Then y − x = (−q)n and −q ∈ ℤ, so y R x.', 'Transitive: Assume x R y and y R z, so x − y = qn and y − z = q′n for some q, q′ ∈ ℤ.', 'Adding: x − z = (q + q′)n and q + q′ ∈ ℤ, so x R z.', 'Therefore R is an equivalence relation.'],
        bad: ['For example, 7 R 2 when n = 5, since 7 − 2 = 5.'] },
      sol: [A('نفس المثال المحلول فوق، بس بحرف `q` بدل `k`. اكتبه مرة في ورقة بنفسك.')] }
  ] },
  { k: 'sum', b: [UL(
    '`a ≡ b (mod n)` يعني `n | (a − b)`، يعني `a − b = nk`.',
    'أسرع طريقة: نفس الباقي على `n`. ومع السالب انزل لأقرب مضاعف أصغر.',
    'البرهان: `x − x = n · 0`، و `y − x = n(−k)`، و `x − z = n(k + ℓ)`.',
    'فيه `n` أصناف: `[0]` إلى `[n − 1]`، و `[r] = {nk + r : k ∈ ℤ}`.')] }
] };
}
