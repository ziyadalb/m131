'use strict';
{
/* Chapter 11, lesson 1 (section 11.1): numerically equivalent sets. Matching instead of counting, the definition of
   |A| = |B|, an infinite set equivalent to a part of itself (ℕ and the even positive integers), the template C1,
   Theorem 11.1 (≈ is an equivalence relation), finite sets and the Final 1445 fill-ins.
   Arabic strings: every number, Latin letter and math symbol goes inside backticks. English goes in E(). */
const A = a => ({ a }), E = e => ({ e }), PIC = pic => ({ pic });
const UL = (...ul) => ({ ul }), HL = hl => ({ hl }), NOTE = note => ({ note });
const T = (head, ...rows) => ({ t: { head, rows } });
const TF = [{ a: 'صح' }, { a: 'خطأ' }];

window.CH11.LESSONS[1] = { steps: [
  { k: 'idea', h: 'تعرف إن عددهم واحد بدون ما تعد', b: [
    A('فصل فيه طلاب وكراسي. كل طالب جالس على كرسي واحد، وما فيه كرسي فاضي. بدون ما تعد: **عدد الطلاب يساوي عدد الكراسي**، لأنك زاوجت كل طالب بكرسي.'),
    A('هذا التزاوج هو التقابل. وبه نقيس حجم أي مجموعة، حتى اللا نهائية اللي ما تقدر تعدها:'),
    E('Definition. Two sets A and B have the same cardinality, written |A| = |B|, if either A and B are both empty or there is a bijective function from A to B.\nSuch sets are called numerically equivalent (or equivalent), and we write A ≈ B.'),
    PIC({ k: 'fn', cols: [['1', '2', '3'], ['x', 'y', 'z']], maps: [[['1', 'y'], ['2', 'z'], ['3', 'x']]], names: ['A', 'B'], fl: ['f'], cap: 'تقابل من `A` إلى `B`، فـ `|A| = |B|`.' }),
    A('وللمنتهية: `|A| = |B|` بالضبط لما يكون عدد عناصرهم واحد. `{a, b, c}` و `{1, 2, 3}` متكافئتين، و `{1, 2}` و `{1, 2, 3}` لا.'),
    HL('التعريف جا بدرجتين في نهائيي `1445`. احفظه بالإنجليزي: `there is a bijective function from A to B`.')
  ] },
  { k: 'check', id: 'c1', q: [E('A = {1, 2, 3},  B = {x, y}'), A('هل `|A| = |B|`؟')],
    p: { w: 'choice', opts: [{ a: 'لا: أي دالة من `A` إلى `B` ترسل عنصرين لنفس العنصر' }, { a: 'نعم: نرسل `1` و `3` لـ `x`، و `2` لـ `y`' }, { a: 'نعم: الثنتين مجموعات منتهية' }], ok: 0,
      why: ['ثلاث عناصر على عنصرين: لازم يتكرر واحد، فما فيه دالة متباينة، وما فيه تقابل.', 'لو `1` و `3` راحوا لـ `x` صارت الدالة مو متباينة، فمو تقابل.', 'المنتهيتين لهم نفس الحجم بس لما عدد عناصرهم واحد.'] } },

  { k: 'idea', h: 'اللا نهائي غريب: الجزء ممكن يساوي الكل', b: [
    A('خذ `ℕ = {1, 2, 3, …}` والزوجية الموجبة `{2, 4, 6, …}`. الثانية جزء من الأولى، وناقص منها نص العناصر. ومع ذلك نقدر نزاوجهم:'),
    T(['n', '1', '2', '3', '4', '5', '…'], ['f(n) = 2n', '2', '4', '6', '8', '10', '…']),
    A('كل عدد طبيعي له شريك واحد، وكل زوجي موجب له شريك واحد. فـ `|ℕ| = |{2, 4, 6, …}|`.'),
    HL('في المنتهي الجزء دايماً أصغر من الكل. في اللا نهائي لا: `{2, 4, 6, …} ⊆ ℕ` ولهم نفس الحجم. فلا تحكم على الحجم بالاحتواء.')
  ] },
  { k: 'worked', id: 'w1', h: 'برهن إن `|ℕ| = |{2, 4, 6, …}|`', q: [E('Let A = {2, 4, 6, …} be the set of even positive integers. Prove that |ℕ| = |A|.')],
    steps: [
      { th: 'نعرّف الدالة اللي شفناها في الجدول.', wr: 'Define f : ℕ → A by f(n) = 2n.' },
      { th: 'نبيّن إن الصورة داخل `A`: `2n` زوجي وموجب.', wr: 'If n ∈ ℕ, then 2n is even and positive, so f(n) ∈ A.' },
      { th: 'متباينة: نبدأ بصورتين متساويتين.', wr: 'One-to-one: let f(n₁) = f(n₂). Then 2n₁ = 2n₂, so n₁ = n₂.' },
      { th: 'شاملة: نكتب عنصر `A` بتعريفه، `m = 2k` و `k` طبيعي، ونختار `n = k`.', wr: 'Onto: let m ∈ A. Then m = 2k for some k ∈ ℕ. Choose n = k ∈ ℕ. Then f(n) = 2k = m.' },
      { th: 'التقابل يعطي نفس الحجم، ونختم.', wr: 'So f is bijective, and |ℕ| = |A|.' }
    ] },
  { k: 'method', h: 'قالب «برهن إن `|A| = |B|`»',
    do: ['اختر دالة تزاوج العناصر، واكتب: `Define f : A → B by …`.', 'بيّن إن `f(x) ∈ B` لكل `x ∈ A`، وقل ليش.', '**متباينة:** من `f(x₁) = f(x₂)` لين `x₁ = x₂`.', '**شاملة:** `Let y ∈ B`، واكتبه بتعريفه، واختر `x`، وقل ليش `x ∈ A`، وعوّض.', 'اختم: `So f is bijective, and |A| = |B|`.'],
    wl: 'اللي ينكتب:',
    write: 'Define f : A → B by f(x) = … .\nIf x ∈ A, then f(x) ∈ B, because … .\nOne-to-one: let f(x₁) = f(x₂). Then … , so x₁ = x₂.\nOnto: let y ∈ B. Choose x = … . Then x ∈ A and f(x) = … = y.\nSo f is bijective, and |A| = |B|.',
    traps: ['ينسى يبيّن إن الصورة داخل `B`.', 'في الشمول يختار `x` وما يقول ليش هو في `A`.', 'تقدر تعرّف الدالة من `A` إلى `B` أو من `B` إلى `A`. الثنتين تعطي `|A| = |B|`، لأن معكوس التقابل تقابل.'] },

  { k: 'idea', h: 'نظرية `11.1`: «نفس الحجم» علاقة تكافؤ', b: [
    A('من الفصل `9`: علاقة التكافؤ انعكاسية وتناظرية ومتعدية. و «نفس الحجم» كذا، وكل خاصية تجي من شي تعرفه من الفصل `10`:'),
    T(['property', 'reason'], ['reflexive: A ≈ A', 'i_A : A → A is bijective'], ['symmetric: A ≈ B ⟹ B ≈ A', 'f bijective ⟹ f⁻¹ : B → A is bijective'], ['transitive: A ≈ B, B ≈ C ⟹ A ≈ C', 'f, g bijective ⟹ g ∘ f : A → C is bijective']),
    E('Theorem 11.1. Let S be a nonempty collection of nonempty sets. Define A R B if there is a bijective function from A to B. Then R is an equivalence relation.'),
    A('فـ `≈` تقسم المجموعات أصناف: كل صنف فيه المجموعات اللي لها نفس الحجم. والمنتهية تنقسم حسب عدد عناصرها.'),
    HL('برهانها جا بدرجتين في ميد `2` `1445`. ثلاث أسطر: المحايدة، والمعكوس، والتركيب.')
  ] },
  { k: 'check', id: 'c2', h: 'كمّل البرهان', q: [E('Prove that ≈ is an equivalence relation.')],
    p: { w: 'fill', lines: ['Reflexive: {0} : A → A is a bijection, so A ≈ A.', 'Symmetric: if f : A → B is a bijection, then {1} is a bijection, so B ≈ A.', 'Transitive: if f : A → B and g : B → C are bijections, then {2} is a bijection, so A ≈ C.'],
      b: [{ o: ['i_A', 'f', 'f⁻¹'], ok: 0 }, { o: ['f⁻¹ : B → A', 'f : B → A', 'f ∘ f : A → A'], ok: 0 }, { o: ['g ∘ f : A → C', 'f ∘ g : A → C', 'g : A → C'], ok: 0 }] } },

  { k: 'idea', h: 'المنتهية: الحجم هو العدد', b: [
    A('لو `A` منتهية فيها `n` عنصر، فـ `|A| = n`. وأي مجموعة متكافئة معها فيها `n` عنصر بالضبط. هذا يحل فراغ نهائيي `1445`:'),
    E('If C ≈ A and |A| = 2, then |C| = 2.'),
    A('والفراغ الثاني يحتاج قاعدة الاتحاد للمنتهية:'),
    E('|D ∪ B| = |D| + |B| − |D ∩ B|'),
    A('مثال: `D ≈ B` و `|B| = 3`، فـ `|D| = 3`. ولو `|D ∪ B| = 5`: `5 = 3 + 3 − |D ∩ B|`، فـ `|D ∩ B| = 1`.'),
    HL('الفكرة: `|D|` ما انعطت، بس `D ≈ B` تعطيك إياها.')
  ] },
  { k: 'check', id: 'c3', q: [A('`D ≈ B` و `|B| = 4` و `|D ∪ B| = 6`. احسب:')],
    p: { w: 'num', f: [{ l: '|D| =', ans: 4 }, { l: '|D ∩ B| =', ans: 2 }] },
    sol: [E('|D| = |B| = 4.\n|D ∪ B| = |D| + |B| − |D ∩ B|:   6 = 4 + 4 − |D ∩ B|,  so |D ∩ B| = 2.')] },

  { k: 'book', h: 'تمرين الخطة `11.1`', b: [A('نفس فكرة فراغات `1445`: الحجم هو عدد العناصر. احسب كل مجموعة، بعدين جمّع اللي لهم نفس العدد.')], items: [
    { id: 'k1', src: 'تمرين `11.1` · مهم للاختبار', q: [E('Let S = {A₁, A₂, A₃, A₄, A₅} be a collection of five subsets of A = {−5, −4, …, 5}, where\nA₁ = {x ∈ A : 1 < x² < 10}\nA₂ = {x ∈ A : (x + 2)(x − 4) > 0}\nA₃ = {x ∈ A : |x + 2| + |x − 3| ≤ 5}\nA₄ = {x ∈ A : 1/(x² + 1) > 2/5}\nA₅ = {x ∈ A : sin(πx/4) = 0}.\nA relation R is defined on S by Aᵢ R Aⱼ if Aᵢ and Aⱼ are numerically equivalent. Determine the distinct equivalence classes.')],
      parts: [
        { w: 'num', a: 'احسب عدد عناصر كل مجموعة:', f: [{ l: '|A₁| =', ans: 4 }, { l: '|A₂| =', ans: 4 }, { l: '|A₃| =', ans: 6 }, { l: '|A₄| =', ans: 3 }, { l: '|A₅| =', ans: 3 }] },
        { w: 'groups', a: 'وزّع المجموعات على الأصناف:', k: 3, els: ['A₁', 'A₂', 'A₃', 'A₄', 'A₅'], ans: [['A₁', 'A₂'], ['A₃'], ['A₄', 'A₅']] }
      ] }
  ] },
  { k: 'book', opt: 1, h: 'تمارين مكررة أو ما جت في الاختبارات', b: [A('مهاراتها تدربت عليها فوق مرتين، أو ما جت في أي اختبار سابق. ما تحتاجها إلا لو عندك وقت زيادة، وما تنحسب في تقدمك.')], items: [
    { id: 'k2', src: 'تمرين `11.2`', q: [E('(a) Let S be a collection of n ≥ 2 numerically equivalent sets. Prove that these sets can be shown to be numerically equivalent by means of n − 1 bijective functions between pairs of sets in S.\n(b) What other question is suggested by the problem in (a)?')],
      parts: [
        { w: 'order', a: '`(a)` رتّب البرهان:', steps: ['List the sets of S as A₁, A₂, …, Aₙ.', 'Since they are numerically equivalent, choose bijections fᵢ : Aᵢ → Aᵢ₊₁ for i = 1, 2, …, n − 1.', 'For i < j, the composition fⱼ₋₁ ∘ ⋯ ∘ fᵢ : Aᵢ → Aⱼ is a bijection, and so is its inverse Aⱼ → Aᵢ.', 'So these n − 1 bijections show that every two sets in S are numerically equivalent.'], bad: ['Choose a bijection between every two sets in S.'] },
        { w: 'choice', a: '`(b)` وش السؤال اللي يجي بعد `(a)`؟', opts: [{ a: 'هل يكفي أقل من `n − 1` تقابل؟ والجواب لا: كل تقابل يربط مجموعتين بس، فبأقل من `n − 1` تبقى مجموعة ما ترتبط بالباقي' }, { a: 'هل تكفي `n` تقابلات؟' }, { a: 'هل المجموعات منتهية؟' }], ok: 0,
          why: ['السؤال الطبيعي: هل `n − 1` أقل عدد؟ ونعم، هو الأقل.', '`n − 1` كفت، فـ `n` تكفي أكيد. هذا مو سؤال جديد.', 'التمرين ما يهمه منتهية ولا لا.'] }
      ],
      sol: [E('(a) The bijections f₁, …, fₙ₋₁ link A₁ to A₂, A₂ to A₃, …, Aₙ₋₁ to Aₙ. Compositions and inverses of bijections are bijections, so every Aᵢ and Aⱼ are linked.\n(b) Can fewer than n − 1 bijections do it? No: with fewer than n − 1 links, some set is not linked to the others.')] }
  ] },
  { k: 'exam', items: [
    { id: 'e1', src: 'نهائي `1445` الفصلين الأول والثاني، السؤال `3.1`', mk: 2, q: [E('When are two sets A and B called equivalent?')],
      p: { w: 'choice', opts: [{ e: 'When there is a bijective function from A to B.' }, { e: 'When there is a one-to-one function from A to B.' }, { e: 'When A ⊆ B and B ⊆ A.' }, { e: 'When A and B are both infinite.' }], ok: 0,
        why: ['هذا التعريف: تقابل يزاوج عناصرهم.', 'المتباينة بس تعطي `|A| ≤ |B|`.', 'هذا تعريف `A = B`، وهو أقوى بكثير.', '`ℕ` و `ℝ` لا نهائيتين، وحجمهم مختلف.'] } },
    { id: 'e2', src: 'ميد `2` · `1445` الفصل الثاني، السؤال `2.2`', mk: 1, q: [E('Give an example of two equivalent sets, and explain why they are equivalent.')],
      p: { w: 'self', model: [E('A = {1, 2} and B = {a, b}. The function f : A → B, f(1) = a, f(2) = b is a bijection, so A and B are equivalent.')],
        rub: [{ a: 'كتبت مجموعتين لهم نفس الحجم.', m: 0.5 }, { a: 'كتبت التقابل بينهم، وقلت إنه تقابل.', m: 0.5 }] } },
    { id: 'e3', src: 'ميد `2` · `1445` الفصل الأول، السؤال `2.2`', mk: 2, q: [E('Give an example of a mapping f : D → B such that f is a bijection, and explain why it is a mapping and why it is a bijection.')],
      p: { w: 'self', model: [E('D = {2}, B = {1}, f(2) = 1.\nMapping: every element of D has exactly one image.\nBijection: every element of B is the image of exactly one element of D.')],
        rub: [{ a: 'كتبت مجموعتين ودالة صريحة.', m: 1 }, { a: 'شرحت ليش هي دالة، وليش تقابل.', m: 1 }] } },
    { id: 'e4', src: 'ميد `2` · `1445` الفصل الثاني، السؤال `3` (هـ)', mk: 2, q: [E('Let A be a nonempty set. Prove that the relation ≈ (numerical equivalence) is an equivalence relation on P(A).')],
      p: { w: 'self', model: [E('Reflexive: for X ∈ P(A), i_X : X → X is a bijection, so X ≈ X.\nSymmetric: if X ≈ Y, there is a bijection f : X → Y. Then f⁻¹ : Y → X is a bijection, so Y ≈ X.\nTransitive: if X ≈ Y and Y ≈ Z, there are bijections f : X → Y and g : Y → Z. Then g ∘ f : X → Z is a bijection, so X ≈ Z.')],
        rub: [{ a: 'الانعكاسية بالمحايدة، والتناظر بالمعكوس.', m: 1 }, { a: 'التعدي بتركيب التقابلين.', m: 1 }] } },
    { id: 'e5', src: 'نهائي `1445` الفصلين الأول والثاني، السؤال `2.7` و `2.8`', mk: 1, q: [E('Fill in the blanks:\n(1) If C ≈ A and |A| = 2, then |C| = … .\n(2) If D ≈ B, |B| = 3 and |D ∪ B| = 5, then |D ∩ B| = … .')],
      p: { w: 'num', f: [{ l: '(1)  |C| =', ans: 2 }, { l: '(2)  |D ∩ B| =', ans: 1 }] } },
    { id: 'e6', src: 'نهائي `1443` السؤال `5(a)`', mk: 1, q: [E('True or false: If A is an infinite set and x ∉ A, then A ∪ {x} is infinite.')],
      p: { w: 'choice', opts: TF, ok: 0, why: ['`A ∪ {x}` فيها `A` كلها، و `A` لا نهائية.', 'لو كانت `A ∪ {x}` منتهية، كانت `A` المجموعة الجزئية منها منتهية بعد.'] } }
  ] },
  { k: 'sum', b: [UL(
    '`|A| = |B|` (متكافئتين) معناها فيه تقابل من `A` إلى `B`.',
    'في اللا نهائي الجزء ممكن يساوي الكل: `|ℕ| = |{2, 4, 6, …}|` بـ `f(n) = 2n`.',
    'القالب: عرّف `f`، وبيّن `f(x) ∈ B`، وبعدها التباين والشمول، واختم.',
    '`≈` علاقة تكافؤ: المحايدة، والمعكوس، والتركيب.',
    'المنتهية: `C ≈ A` يعني نفس عدد العناصر، و `|D ∪ B| = |D| + |B| − |D ∩ B|`.')] }
] };
}
