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
    { id: 'e11', src: 'أمثلة تجزئة: ميد `2` من `1445` و `1446`', mk: 1, q: [E('Which of these are partitions of ℤ?'), A('اختر **كل** الصحيح.')],
      p: { w: 'multi', opts: [{ e: '{ℤ}' }, { e: '{ℤ⁺, {0}, ℤ⁻}' }, { e: '{ℤ⁺, ℤ⁻}' }, { e: '{even integers, odd integers}' }, { e: '{ℕ, ℤ⁻}' }], ok: [0, 1, 3],
        okWhy: '`{ℤ⁺, ℤ⁻}` و `{ℕ, ℤ⁻}` ناقصهم `0`، لأن `ℕ = ℤ⁺`.' } },
    { id: 'e12', src: 'ميد `2` · `1445` الفصل الأول', mk: 2, q: [E('Give an example of a partition of A = {1, 2}.')],
      p: { w: 'choice', opts: [{ e: '{{1}, {1, 2}}' }, { e: '{1, 2}' }, { e: '{{1}, {2}}' }, { e: '{{1}, {2}, ∅}' }], ok: 2,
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
