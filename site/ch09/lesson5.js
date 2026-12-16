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
    { id: 'r1', q: [E('Modulo 4, which of these integers are in [3]?'), A('اختر **كل** الصحيح.')],
      p: { w: 'multi', opts: [{ e: '7' }, { e: '−1' }, { e: '2' }, { e: '11' }, { e: '−6' }, { e: '3' }], ok: [0, 1, 3, 5],
        okWhy: '`7 = 4 + 3` و `−1 = 4 · (−1) + 3` و `11 = 8 + 3`، أما `2` و `−6 = 4 · (−2) + 2` فباقيهم `2`.' } },
    { id: 'r2', q: [E('How many distinct equivalence classes does congruence modulo 7 have?')],
      p: { w: 'num', f: [{ l: 'number of classes =', ans: 7 }] }, sol: [E('[0], [1], [2], [3], [4], [5], [6]')] },
    { id: 'r3', q: [E('Modulo 5, which set is [2]?')],
      p: { w: 'choice', opts: [{ e: '{2, 7, 12, 17, …}' }, { e: '{2}' }, { e: '{5k + 2 : k ∈ ℤ}' }], ok: 2,
        why: ['ناقصها السالب: `−3 ∈ [2]` لأن `−3 = 5 · (−1) + 2`.', 'الصنف لا نهائي: `7 ≡ 2 (mod 5)`.', 'كل الأعداد اللي باقيها `2`، الموجبة والسالبة.'] } },
    { id: 'r4', q: [E('Group the integers −4, −3, …, 5 into their equivalence classes modulo 3.')],
      p: { w: 'groups', k: 3, els: ['−4', '−3', '−2', '−1', '0', '1', '2', '3', '4', '5'], ans: [['−3', '0', '3'], ['−2', '1', '4'], ['−4', '−1', '2', '5']] },
      hint: [A('طلّع باقي كل عدد على `3`. مثلاً `−4 = 3 · (−2) + 2`.')],
      sol: [E('[0]: −3, 0, 3\n[1]: −2, 1, 4\n[2]: −4, −1, 2, 5')] },
    { id: 'r5', t: 'برهان قصير', q: [E('Prove that if a ≡ b (mod n), then a + c ≡ b + c (mod n) for every c ∈ ℤ.')],
      p: { w: 'fill', lines: ['Assume a ≡ b (mod n). Then a − b = {0} for some k ∈ ℤ.', 'So (a + c) − (b + c) = {1} = nk.', 'Hence a + c ≡ {2} (mod n).'],
        b: [{ o: ['nk', 'n + k', 'k'], ok: 0 }, { o: ['a + b', 'a − b', 'c'], ok: 1 }, { o: ['b', 'b + c', 'a + c'], ok: 1 }] } }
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
