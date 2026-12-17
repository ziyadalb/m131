'use strict';
{
/* Lesson 2 (section 9.2): reflexive, symmetric, transitive; checking them, building examples, proofs and counterexamples, R = R⁻¹.
   Arabic strings: every number, Latin letter and math symbol goes inside backticks. English goes in E(). */
const A = a => ({ a }), E = e => ({ e }), PIC = pic => ({ pic });
const UL = (...ul) => ({ ul }), HL = hl => ({ hl }), NOTE = note => ({ note });
const I3 = [[1, 1], [2, 2], [3, 3]];

window.CH9.LESSONS[2] = { steps: [
  { k: 'idea', h: 'الخاصية الأولى: الانعكاسية', b: [
    A('العلاقة **انعكاسية** إذا **كل** عنصر في `A` مرتبط بنفسه. وبالرسم: كل نقطة عليها حلقة.'),
    E('R is reflexive if x R x for every x ∈ A.'),
    A('على `A = {1, 2, 3}`:'),
    E('R₁ = {(1, 1), (2, 2), (3, 3), (1, 2)}    reflexive\nR₂ = {(1, 1), (2, 2)}                    not reflexive, since (3, 3) ∉ R₂'),
    NOTE('كلمة **كل** مهمة: لو عنصر واحد بس ما عليه حلقة، العلاقة مو انعكاسية.')
  ] },
  { k: 'check', id: 'c1', q: [A('على `A = {1, 2, 3}`، هل هذي العلاقة انعكاسية؟'), E('R = {(1, 1), (2, 2), (1, 3)}')],
    p: { w: 'choice', opts: [{ a: 'نعم' }, { a: 'لا' }], ok: 1,
      why: ['`(3, 3) ∉ R`، يعني `3` ما عليه حلقة.', '`(3, 3) ∉ R`، فالعنصر `3` خربها.'] } },

  { k: 'idea', h: 'الثانية: التناظر', b: [
    A('العلاقة **تناظرية** إذا كل ما كان `x` مرتبط بـ `y`، يكون `y` مرتبط بـ `x`. وبالرسم: **كل سهم له سهم راجع**.'),
    E('R is symmetric if x R y implies y R x.'),
    E('{(1, 2), (2, 1), (3, 3)}    symmetric\n{(1, 2)}                    not symmetric, since (1, 2) ∈ R but (2, 1) ∉ R'),
    HL('الحلقات ما تخرب التناظر أبداً، لأن `(x, x)` راجعه هو نفسه.')
  ] },
  { k: 'check', id: 'c2', q: [A('هل هذي العلاقة تناظرية؟'), E('R = {(1, 2), (2, 1), (2, 3)}')],
    p: { w: 'choice', opts: [{ a: 'نعم' }, { a: 'لا' }], ok: 1,
      why: ['`(2, 3) ∈ R` لكن راجعه `(3, 2)` مو موجود.', '`(2, 3) ∈ R` لكن `(3, 2) ∉ R`.'] } },

  { k: 'idea', h: 'الثالثة: التعدي', b: [
    A('العلاقة **متعدية** إذا كل ما كان `x R y` و `y R z`، يكون `x R z`. وبالرسم: **كل طريق من خطوتين** `x → y → z` لازم يكون له طريق مباشر `x → z`.'),
    E('R is transitive if x R y and y R z imply x R z.'),
    E('{(1, 2), (2, 3), (1, 3)}    transitive\n{(1, 2), (2, 3)}            not transitive, since (1, 2), (2, 3) ∈ R but (1, 3) ∉ R'),
    HL('**الفخ الكبير:** `z` ممكن تكون نفس `x`. العلاقة `{(1, 2), (2, 1)}` فيها الطريق `1 → 2 → 1`، فتحتاج `(1, 1)`. وهي ناقصة، فهي **مو متعدية**.')
  ] },
  { k: 'check', id: 'c3', q: [A('على `A = {1, 2}`، هل هذي العلاقة متعدية؟'), E('R = {(1, 2), (2, 1), (1, 1)}')],
    p: { w: 'choice', opts: [{ a: 'نعم' }, { a: 'لا' }], ok: 1,
      why: ['الطريق `2 → 1 → 2` يحتاج `(2, 2)`، وهو مو موجود.', 'الطريق `2 → 1 → 2` يحتاج `(2, 2)`، و `(2, 2) ∉ R`.'] } },
  { k: 'idea', h: 'الخواص الثلاث بالصور', b: [
    PIC({ k: 'props3' }),
    A('احفظ الصور الثلاث. أي علاقة صغيرة ارسمها، وبعدين اسأل: هل كل نقطة عليها حلقة؟ هل كل سهم له راجع؟ هل كل طريق من خطوتين له اختصار؟')
  ] },

  { k: 'method', h: 'كيف تفحص الخواص الثلاث لعلاقة صغيرة',
    do: ['**الانعكاسية:** مر على كل عنصر في `A`، وتأكد إن `(x, x)` في `R`.',
      '**التناظر:** لكل زوج `(x, y)` في `R`، دوّر على `(y, x)`.',
      '**التعدي:** لكل زوجين يتلاقون في النص، `(x, y)` و `(y, z)`، تأكد إن `(x, z)` في `R`. ولا تنسى لما `z = x`.',
      'إذا خاصية فشلت، اكتب الأزواج اللي خربتها. هذا هو المثال المضاد، وهو اللي يعطيك الدرجة.'],
    wl: 'لو خاصية ما تتحقق، اكتب السبب كذا:',
    write: 'R is not reflexive, since (3, 3) ∉ R.\nR is not symmetric, since (1, 2) ∈ R but (2, 1) ∉ R.\nR is not transitive, since (1, 2), (2, 3) ∈ R but (1, 3) ∉ R.',
    traps: ['الانعكاسية تحتاج **كل** الحلقات، وبعضها ما يكفي.', 'علاقة فيها حلقات بس، مثل `{(1, 1)}`، تناظرية ومتعدية.', 'العلاقة الفاضية `∅` تناظرية ومتعدية لأن ما فيه سهم يخرب، لكنها مو انعكاسية.'] },
  { k: 'worked', id: 'w1', h: 'مثال محلول', q: [E('Let A = {1, 2, 3} and R = {(1, 1), (2, 2), (3, 3), (1, 2), (2, 3)}.\nIs R reflexive? Symmetric? Transitive?'),
    PIC({ k: 'rel', set: [1, 2, 3], R: [[1, 1], [2, 2], [3, 3], [1, 2], [2, 3]] })],
    steps: [
      { th: 'الانعكاسية: نمر على `1` و `2` و `3`. الحلقات الثلاث كلها موجودة.', wr: 'R is reflexive, since (1, 1), (2, 2), (3, 3) ∈ R.' },
      { th: 'التناظر: نمر على الأسهم اللي مو حلقات. أول سهم `(1, 2)`: هل راجعه `(2, 1)` موجود؟ لا. خلاص، ما نحتاج نكمل.', wr: 'R is not symmetric, since (1, 2) ∈ R but (2, 1) ∉ R.' },
      { th: 'التعدي: ندور طريق من خطوتين: `1 → 2 → 3`. هل الاختصار `(1, 3)` موجود؟ لا.', wr: 'R is not transitive, since (1, 2), (2, 3) ∈ R but (1, 3) ∉ R.' }
    ] },
  { k: 'try', h: 'دورك: حدد الخواص', b: [A('كل العلاقات على `A = {1, 2, 3}`. ارسمها في ورقة لو احتجت.')], items: [
    { id: 'p1', q: [E('R = {(1, 1), (2, 2), (3, 3), (1, 3), (3, 1)}')], p: { w: 'props', ans: [1, 1, 1],
      why: ['كل عنصر عليه حلقة.', 'السهم `(1, 3)` له راجع `(3, 1)`.', 'الطريق `1 → 3 → 1` اختصاره `(1, 1)` موجود، و `3 → 1 → 3` اختصاره `(3, 3)` موجود.'] } },
    { id: 'p2', q: [E('R = {(1, 2), (2, 1)}')], p: { w: 'props', ans: [0, 1, 0],
      why: ['ما فيه ولا حلقة.', 'السهمين راجعين لبعض.', '`(1, 2)` و `(2, 1)` في `R` لكن `(1, 1) ∉ R`. هذا الفخ المشهور.'] } },
    { id: 'p3', q: [E('R = {(1, 2), (2, 3), (1, 3)}')], p: { w: 'props', ans: [0, 0, 1],
      why: ['`(1, 1) ∉ R`.', '`(1, 2) ∈ R` لكن `(2, 1) ∉ R`.', 'الطريق الوحيد `1 → 2 → 3`، واختصاره `(1, 3)` موجود.'] } },
    { id: 'p4', q: [E('R = {(1, 1), (2, 2), (3, 3), (1, 2), (2, 1), (2, 3), (3, 2)}')], p: { w: 'props', ans: [1, 1, 0],
      why: ['كل الحلقات موجودة.', 'كل سهم له راجع.', '`(1, 2)` و `(2, 3)` في `R`، لكن `(1, 3) ∉ R`.'] } },
    { id: 'p5', q: [E('R = {(1, 1), (2, 2), (1, 2), (2, 1)}')], p: { w: 'props', ans: [0, 1, 1],
      why: ['`(3, 3) ∉ R`.', '`(1, 2)` و `(2, 1)` راجعين لبعض.', 'الطرق `1 → 2 → 1` و `2 → 1 → 2` اختصاراتها `(1, 1)` و `(2, 2)` موجودة.'] } },
    { id: 'p6', q: [E('R = ∅')], p: { w: 'props', ans: [0, 1, 1],
      why: ['ولا حلقة موجودة.', 'ما فيه سهم يخرب التناظر.', 'ما فيه طريق يخرب التعدي.'] } }
  ] },
  { k: 'gen', h: 'تمرن بلا حد', b: [A('علاقة جديدة كل مرة. الجواب يطلع مع السبب.')], g: 'props' },

  { k: 'method', h: 'كيف تبني مثال بخواص محددة',
    do: ['ابدأ من الانعكاسية: لو تبيها حط كل الحلقات، ولو ما تبيها خل حلقة وحدة على الأقل ناقصة.',
      'لو تبي تخرب التناظر: حط سهم بدون راجعه، مثل `(1, 2)` لحاله.',
      'لو تبي تخرب التعدي: حط طريق `1 → 2 → 3` بدون `(1, 3)`، أو `1 → 2 → 1` بدون `(1, 1)`.',
      'بعد ما تبني، افحص الخواص الثلاث من جديد، لأن إضافة زوج ممكن تغير خاصية ثانية.'],
    wl: 'وفي الورقة اكتب العلاقة وسبب كل خاصية:',
    write: 'Example (reflexive and transitive, not symmetric) on A = {1, 2, 3}:\nR = {(1, 1), (2, 2), (3, 3), (1, 2)}.\nNot symmetric: (1, 2) ∈ R but (2, 1) ∉ R.',
    traps: ['أصغر مثال هو الأفضل: كل زوج زيادة يحتاج فحص زيادة.'] },
  { k: 'worked', id: 'w2', h: 'مثال محلول: نبني علاقة', q: [E('Give an example of a relation R on A = {1, 2, 3} that is reflexive and symmetric, but not transitive.')],
    steps: [
      { th: 'انعكاسية: نحط الحلقات الثلاث.', wr: 'Start: (1, 1), (2, 2), (3, 3).' },
      { th: 'نبي نخرب التعدي: نحط طريق `1 → 2 → 3` بدون `(1, 3)`.', wr: 'Add (1, 2) and (2, 3).' },
      { th: 'لازم تبقى تناظرية: كل سهم نضيف راجعه.', wr: 'Add (2, 1) and (3, 2).' },
      { th: 'نجمع ونتأكد: كل الحلقات موجودة، وكل سهم له راجع، والطريق `1 → 2 → 3` ما له اختصار.', wr: 'R = {(1, 1), (2, 2), (3, 3), (1, 2), (2, 1), (2, 3), (3, 2)}.\nNot transitive: (1, 2), (2, 3) ∈ R but (1, 3) ∉ R.' }
    ] },
  { k: 'try', h: 'دورك: ابنِ الأمثلة', items: [
    { id: 'b1', q: [A('ابنِ ثلاث علاقات على `A = {1, 2, 3}`. كل زر فوق علاقة مستقلة بخواص مختلفة.')],
      p: { w: 'builder', set: [1, 2, 3], targets: [{ l: 'R₁', want: [1, 0, 0] }, { l: 'R₂', want: [0, 1, 1] }, { l: 'R₃', want: [1, 1, 0] }] },
      hint: [A('`R₁`: كل الحلقات، ومعها الطريق `1 → 2 → 3` بدون `(1, 3)`. `R₂`: جرّب حلقة وحدة بس.')],
      sol: [E('R₁ = {(1, 1), (2, 2), (3, 3), (1, 2), (2, 3)}\nR₂ = {(1, 1)}\nR₃ = {(1, 1), (2, 2), (3, 3), (1, 2), (2, 1), (2, 3), (3, 2)}')] }
  ] },
  { k: 'gen', h: 'ابنِ بلا حد', g: 'build' },

  { k: 'idea', h: 'لما تكون `A` كبيرة: برهان أو مثال مضاد', b: [
    A('لو العلاقة معرفة بقاعدة على `ℤ` أو `ℝ`، ما تقدر ترسمها. فكل خاصية لها حالتين:'),
    UL('إذا **تتحقق**: برهان عام بحروف، بالقوالب تحت.', 'إذا **ما تتحقق**: مثال مضاد واحد بأرقام.'),
    E('Reflexive:   Let x ∈ ℤ. Then … . So x R x.\nSymmetric:   Assume x R y. Then … . So y R x.\nTransitive:  Assume x R y and y R z. Then … . So x R z.'),
    HL('هذي القوالب الثلاث هي هيكل سؤال الأربع درجات في الدرس الجاي. احفظ بداياتها: `Let` ثم `Assume` ثم `Assume … and …`.')
  ] },
  { k: 'worked', id: 'w3', h: 'مثال محلول: برهان ومثال مضاد', q: [E('A relation R is defined on ℤ by x R y if x ≤ y. Is R reflexive? Symmetric? Transitive?')],
    steps: [
      { th: 'الانعكاسية: هل `x ≤ x` لكل عدد؟ نعم دايماً. فنكتب برهان عام.', wr: 'Reflexive: Let x ∈ ℤ. Since x ≤ x, x R x.' },
      { th: 'التناظر: لو `x ≤ y`، هل لازم `y ≤ x`؟ لا. نجرب أرقام: `1 ≤ 2` لكن `2 ≤ 1` غلط. هذا مثال مضاد.', wr: 'Not symmetric: 1 R 2 since 1 ≤ 2, but (2, 1) ∉ R since 2 > 1.' },
      { th: 'التعدي: لو `x ≤ y` و `y ≤ z`، فأكيد `x ≤ z`. برهان عام.', wr: 'Transitive: Assume x R y and y R z. Then x ≤ y and y ≤ z, so x ≤ z. Hence x R z.' }
    ] },
  { k: 'check', id: 'c4', h: 'كمّل برهان التناظر', q: [E('R is defined on ℤ by x R y if x − y is even. Prove that R is symmetric.')],
    p: { w: 'fill', lines: ['Assume x R y. Then x − y = {0} for some k ∈ ℤ.', 'So y − x = −(x − y) = {1}.', 'Since {2} ∈ ℤ, y − x is even. Hence y R x.'],
      b: [{ o: ['2k + 1', '2k', 'k'], ok: 1 }, { o: ['2(−k)', '2k', '−2'], ok: 0 }, { o: ['k', '2', '−k'], ok: 2 }] } },
  { k: 'gen', h: 'تمرن على قواعد على `ℤ`', b: [A('حدد الخواص. اللي تتحقق فكر كيف تبرهنها، واللي ما تتحقق دوّر لها مثال مضاد بأرقام.')], g: 'rule' },

  { k: 'idea', h: 'لو `R = R⁻¹` فالعلاقة تناظرية', b: [
    A('تذكر من الدرس `1`: `R⁻¹` تقلب كل زوج. لو `R = R⁻¹`، يعني كل زوج مقلوبه موجود، وهذا هو التناظر بالضبط.'),
    A('البرهان اللي جا في الاختبار، سطر سطر:'),
    E('Assume R = R⁻¹. Let (x, y) ∈ R.\nBy the definition of R⁻¹, (y, x) ∈ R⁻¹.\nSince R⁻¹ = R, (y, x) ∈ R.\nTherefore R is symmetric.')
  ] },
  { k: 'book', h: 'تمارين الخطة لقسم `9.2`', b: [A('هذي تمارين الكتاب اللي في خطة المقرر لهذا القسم، بنفس أرقامها. ابدأ بـ `9.18`، لأن «ابنِ مثال بخواص محددة» يتكرر في الاختبارات.')], items: [
    { id: 'k11', src: 'تمرين `9.11`', q: [E('Let A = {a, b, c, d} and let R = {(a, a), (a, b), (a, c), (a, d), (b, b), (b, c), (b, d), (c, c), (c, d), (d, d)} be a relation on A. Which of the properties reflexive, symmetric and transitive does the relation R possess? If R does not possess one of these properties, explain why.')],
      p: { w: 'props', ans: [1, 0, 1], why: ['الحلقات `(a, a)` و `(b, b)` و `(c, c)` و `(d, d)` كلها موجودة.', '`(a, b) ∈ R` لكن `(b, a) ∉ R`.', '`R` هي «أصغر من أو يساوي» على الترتيب `a`، `b`، `c`، `d`، وهذي متعدية.'] },
      sol: [E('R is reflexive and transitive.\nR is not symmetric, since (a, b) ∈ R but (b, a) ∉ R.')] },
    { id: 'k12', src: 'تمرين `9.12`', q: [E('Let S = {a, b, c}. Then R = {(a, a), (a, b), (a, c)} is a relation on S. Which of the properties reflexive, symmetric and transitive does the relation R possess? Justify your answers.')],
      p: { w: 'props', ans: [0, 0, 1], why: ['`(b, b) ∉ R`.', '`(a, b) ∈ R` لكن `(b, a) ∉ R`.', 'كل سهمين ورا بعض يبدون بـ `(a, a)`، واختصارهم موجود. مثلاً `(a, a)` و `(a, b)` اختصارهم `(a, b) ∈ R`.'] },
      sol: [E('Not reflexive: (b, b) ∉ R.\nNot symmetric: (a, b) ∈ R but (b, a) ∉ R.\nTransitive: if (x, y), (y, z) ∈ R, then y = a, so x = a and (x, z) = (a, z) ∈ R.')] },
    { id: 'k13', src: 'تمرين `9.13`', q: [E('Let S = {a, b, c}. Then R = {(a, b)} is a relation on S. Which of the properties reflexive, symmetric and transitive does the relation R possess?')],
      p: { w: 'props', ans: [0, 0, 1], why: ['`(a, a) ∉ R`.', '`(a, b) ∈ R` لكن `(b, a) ∉ R`.', 'ما فيه سهمين ورا بعض، لأن ما فيه سهم يطلع من `b`. فما فيه شي يخرب التعدي.'] } },
    { id: 'k14', src: 'تمرين `9.14`', q: [E('Let A = {a, b, c, d}. Give an example (with justification) of a relation R on A that has none of the following properties: reflexive, symmetric, transitive.')],
      p: { w: 'builder', set: ['a', 'b', 'c', 'd'], targets: [{ l: 'R', want: [0, 0, 0] }] },
      sol: [E('R = {(a, b), (b, c)}.\nNot reflexive: (a, a) ∉ R.\nNot symmetric: (a, b) ∈ R but (b, a) ∉ R.\nNot transitive: (a, b), (b, c) ∈ R but (a, c) ∉ R.')] },
    { id: 'k15', src: 'تمرين `9.15`', q: [E('A relation R is defined on ℤ by a R b if |a − b| ≤ 2. Which of the properties reflexive, symmetric and transitive does the relation R possess? If R does not possess one of these properties, explain why.')],
      p: { w: 'props', ans: [1, 1, 0], why: ['`|a − a| = 0 ≤ 2`.', '`|b − a| = |a − b|`.', '`0 R 2` و `2 R 4`، لكن `|0 − 4| = 4 > 2`.'] },
      sol: [E('Reflexive: |a − a| = 0 ≤ 2.\nSymmetric: if |a − b| ≤ 2, then |b − a| = |a − b| ≤ 2.\nNot transitive: 0 R 2 and 2 R 4, but |0 − 4| = 4 > 2, so 0 is not related to 4.')] },
    { id: 'k16', src: 'تمرين `9.16`', q: [E('Let A = {a, b, c, d}. How many relations defined on A are reflexive, symmetric and transitive and contain the ordered pairs (a, b), (b, c), (c, d)?')],
      p: { w: 'num', f: [{ l: 'number of relations =', ans: 1 }] },
      hint: [A('بالتناظر والتعدي: `a` مرتبط بـ `b`، و `b` بـ `c`، و `c` بـ `d`. فمين مرتبط بمين في الأخير؟')],
      sol: [E('By symmetry and transitivity, every two of a, b, c, d are related, so R = A × A.\nHence exactly one such relation exists.')] },
    { id: 'k17', src: 'تمرين `9.17`', q: [E('Let R = ∅ be the empty relation on a nonempty set A. Which of the properties reflexive, symmetric and transitive does R possess?')],
      p: { w: 'props', ans: [0, 1, 1], why: ['`A` مو فاضية، فخذ `a ∈ A`: الزوج `(a, a)` مو في `∅`.', 'ما فيه زوج في `R` يخرب التناظر.', 'ما فيه زوجين في `R` يخربون التعدي.'] },
      sol: [E('Not reflexive: A ≠ ∅, so there is a ∈ A, and (a, a) ∉ R.\nSymmetric and transitive: no pair in R can break them (the conditions are vacuously true).')] },
    { id: 'k18', src: 'تمرين `9.18` · مهم للاختبار', q: [E('Let A = {1, 2, 3, 4}. Give an example of a relation on A that is:\n(a) reflexive and symmetric but not transitive.\n(b) reflexive and transitive but not symmetric.\n(c) symmetric and transitive but not reflexive.\n(d) reflexive but neither symmetric nor transitive.\n(e) symmetric but neither reflexive nor transitive.\n(f) transitive but neither reflexive nor symmetric.'),
      A('اختر الفرع من الأزرار، وابنِ علاقته في الجدول. كل فرع علاقة مستقلة.')],
      p: { w: 'builder', set: [1, 2, 3, 4], targets: [{ l: '(a)', want: [1, 1, 0] }, { l: '(b)', want: [1, 0, 1] }, { l: '(c)', want: [0, 1, 1] }, { l: '(d)', want: [1, 0, 0] }, { l: '(e)', want: [0, 1, 0] }, { l: '(f)', want: [0, 0, 1] }] },
      hint: [A('لما تبيها انعكاسية ابدأ من `I = {(1, 1), (2, 2), (3, 3), (4, 4)}`. ولما ما تبيها، لا تحط كل الحلقات.')],
      sol: [E('One answer for each part, with I = {(1, 1), (2, 2), (3, 3), (4, 4)}:\n(a) I ∪ {(1, 2), (2, 1), (2, 3), (3, 2)}\n(b) I ∪ {(1, 2)}\n(c) {(1, 1), (1, 2), (2, 1), (2, 2)}\n(d) I ∪ {(1, 2), (2, 3)}\n(e) {(1, 2), (2, 1)}\n(f) {(1, 2)}')] },
    { id: 'k19', src: 'تمرين `9.19`', q: [E('A relation R is defined on ℤ by x R y if x · y ≥ 0. Prove or disprove the following: (a) R is reflexive, (b) R is symmetric, (c) R is transitive.')],
      p: { w: 'props', ans: [1, 1, 0], why: ['`x · x = x² ≥ 0`.', '`y · x = x · y`.', '`1 R 0` و `0 R (−1)`، لكن `1 · (−1) = −1 < 0`.'] },
      sol: [E('(a) True: x · x = x² ≥ 0.\n(b) True: if x · y ≥ 0, then y · x = x · y ≥ 0.\n(c) False: 1 R 0 and 0 R (−1), since 1 · 0 = 0 ≥ 0 and 0 · (−1) = 0 ≥ 0,\n    but 1 · (−1) = −1 < 0.')] },
    { id: 'k23', src: 'تمرين `9.23`', q: [E('A relation R is defined on ℕ by a R b if either a | b or b | a. Determine which of the properties reflexive, symmetric and transitive are possessed by R.')],
      p: { w: 'props', ans: [1, 1, 0], why: ['`a | a`.', 'الشرط «`a | b` أو `b | a`» ما يتغير لو بدّلت `a` و `b`.', '`2 R 1` و `1 R 3`، لكن `2 ∤ 3` و `3 ∤ 2`.'] },
      sol: [E('Reflexive: a | a.\nSymmetric: the condition does not change when a and b are swapped.\nNot transitive: 2 R 1 and 1 R 3 (since 1 | 2 and 1 | 3), but 2 ∤ 3 and 3 ∤ 2.')] }
  ] },

  { k: 'exam', items: [
    { id: 'e1', src: 'نهائي `1446` الفصل الأول', mk: 1, q: [E('When is a relation R on A symmetric?')],
      p: { w: 'choice', opts: [{ e: '(x, x) ∈ R for every x ∈ A' }, { e: '(x, y) ∈ R implies (y, x) ∈ R' }, { e: '(x, y), (y, z) ∈ R implies (x, z) ∈ R' }, { e: '(x, y), (y, x) ∈ R implies x = y' }], ok: 1,
        why: ['هذي الانعكاسية.', 'كل سهم له سهم راجع.', 'هذا التعدي.', 'هذي ضد التناظر، وكانت في المنهج القديم.'] },
      sol: [E('R is symmetric if whenever (x, y) ∈ R, then (y, x) ∈ R.')] },
    { id: 'e2', src: 'ميد `2` · `1446` الفصل الأول', mk: 1, q: [E('Give an example of a relation on A = {1, 2} that is symmetric, but neither reflexive nor transitive.')],
      p: { w: 'builder', set: [1, 2], targets: [{ l: 'R', want: [0, 1, 0] }] },
      sol: [E('R = {(1, 2), (2, 1)}.\nNot reflexive: (1, 1) ∉ R. Not transitive: (1, 2), (2, 1) ∈ R but (1, 1) ∉ R.')] },
    { id: 'e3', src: 'نهائي `1447` الفصل الأول', mk: 1, q: [E('Give an example of a relation R on A = {1, 2, 3} that is symmetric and transitive but not reflexive.')],
      p: { w: 'builder', set: [1, 2, 3], targets: [{ l: 'R', want: [0, 1, 1] }] },
      sol: [E('For example, R = {(1, 1)}.\nNot reflexive: (2, 2) ∉ R.\nSymmetric: its only pair (1, 1) is its own reverse.\nTransitive: the only path 1 → 1 → 1 ends in (1, 1) ∈ R.'), A('حلول ثانية صحيحة: `∅` أو `{(1, 1), (2, 2)}` أو `{(1, 1), (1, 2), (2, 1), (2, 2)}`.')] },
    { id: 'e4', src: 'ميد `2` · `1446` الفصل الثاني', mk: 1, q: [E('Give an example of a relation on ℝ that is symmetric, not reflexive and not transitive.')],
      p: { w: 'choice', xany: 'مثالك ممكن يختلف. يصلح إذا كان تناظري، ومو انعكاسي (فيه عدد `x` بدون `(x, x)`)، ومو متعدي (فيه `(a, b)` و `(b, c)` بدون `(a, c)`).', opts: [{ e: 'R = {(1, 1)}' }, { e: 'R = {(x, y) : x ≤ y}' }, { e: 'R = {(1, 2), (2, 1)}' }, { e: 'R = ℝ × ℝ' }], ok: 2,
        why: ['هذي متعدية: الطريق الوحيد `1 → 1 → 1` نهايته موجودة.', 'هذي انعكاسية لأن `x ≤ x`.', 'تناظرية، ومو انعكاسية لأن `(1, 1) ∉ R`، ومو متعدية لأن `(1, 2)` و `(2, 1)` فيها و `(1, 1)` لا.', 'هذي فيها كل الأزواج، فهي انعكاسية وتناظرية ومتعدية.'] } },
    { id: 'e5', src: 'ميد `2` · `1446` الفصل الأول', mk: 1, q: [E('If R = R⁻¹, then R is necessarily …')],
      p: { w: 'choice', opts: [{ e: 'reflexive' }, { e: 'symmetric' }, { e: 'transitive' }, { e: 'an equivalence relation' }], ok: 1,
        why: ['`R = ∅` تحقق `R = R⁻¹` وهي مو انعكاسية.', 'كل زوج مقلوبه موجود.', '`{(1, 2), (2, 1)}` تحقق `R = R⁻¹` وهي مو متعدية.', 'مو لازم تكون انعكاسية ولا متعدية.'] } },
    { id: 'e6', src: 'ميد `2` · `1445` الفصل الثاني', mk: 2, q: [E('Let R be a relation on A. Prove: if R = R⁻¹, then R is symmetric.')],
      p: { w: 'order', steps: ['Assume R = R⁻¹, and let (x, y) ∈ R.', 'By the definition of R⁻¹, (y, x) ∈ R⁻¹.', 'Since R⁻¹ = R, (y, x) ∈ R.', 'Therefore R is symmetric.'], bad: ['Since (x, y) ∈ R, we get x = y.'] },
      sol: [E('Assume R = R⁻¹, and let (x, y) ∈ R. Then (y, x) ∈ R⁻¹ by the definition of R⁻¹.\nSince R⁻¹ = R, (y, x) ∈ R. Therefore R is symmetric.')] }
  ] },
  { k: 'sum', b: [UL(
    '**انعكاسية:** حلقة على كل عنصر. `x R x` لكل `x ∈ A`.',
    '**تناظرية:** كل سهم له راجع. `x R y ⟹ y R x`.',
    '**متعدية:** كل طريق من خطوتين له اختصار، حتى لو `z = x`.',
    'اللي تتحقق تحتاج برهان عام، واللي ما تتحقق يكفيها مثال مضاد بأرقام.',
    '`R = R⁻¹` يعني تناظرية.')] }
] };
}
