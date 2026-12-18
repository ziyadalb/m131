'use strict';
{
/* Chapter 9 exam track.
   EXAMS: the past exam questions grouped by type, most frequent first (the page #exams). ids are lesson item uids (lesson.id).
   SOLS: solutions written as you write them in the exam, with the reason for each line, keyed by item uid.
   Each value replaces the item's sol; for an item that is a lone self part it replaces the part's model instead.
   ST(['Arabic reason', 'English line you write'], ...). Arabic strings: numbers, letters and symbols in backticks. */
const A = a => ({ a }), E = e => ({ e }), ST = (...st) => ({ st });
const C = window.CH9;

C.SOLS = {
  /* ---------- lesson 1 ---------- */
  '1.e1': [ST(
    ['تعريف قصير بسطر واحد. اكتبه كذا بالضبط.', 'R is a relation from A to B if R ⊆ A × B.'],
    ['ولو طلب «علاقة على `A`»: هي علاقة من `A` إلى `A` نفسها.', 'A relation on A is a relation from A to A, that is, R ⊆ A × A.'],
    ['انتبه: `R` مجموعة أزواج، فهي **جزئية** `⊆` من `A × B`، مو عنصر `∈` فيها.', null])],

  /* ---------- lesson 2 ---------- */
  '2.e1': [ST(
    ['التعريف بالأزواج: كل زوج مقلوبه موجود.', 'R is symmetric if whenever (x, y) ∈ R, then (y, x) ∈ R.'],
    ['أو بنفس المعنى بالرمز `R`:', 'Equivalently: x R y implies y R x, for all x, y ∈ A.'])],
  '2.e2': [ST(
    ['زوج ومقلوبه يعطونك التناظر، ولا تحط ولا حلقة.', 'R = {(1, 2), (2, 1)}.'],
    ['تبرر كل خاصية بسطر.', 'Symmetric: the reverse of each pair of R is in R.'],
    ['مو انعكاسية: يكفي عنصر بدون حلقة.', 'Not reflexive: (1, 1) ∉ R.'],
    ['مو متعدية: طريق `1 → 2 → 1` نهايته `(1, 1)` مو موجودة.', 'Not transitive: (1, 2) ∈ R and (2, 1) ∈ R, but (1, 1) ∉ R.'])],
  '2.e3': [ST(
    ['تبي مو انعكاسية: خلّ عنصر بدون حلقة. وأسهل شي علاقة فيها حلقة وحدة.', 'R = {(1, 1)}.'],
    ['مو انعكاسية: العنصر `2` بدون حلقة.', 'Not reflexive: (2, 2) ∉ R.'],
    ['تناظرية: الزوج الوحيد مقلوبه هو نفسه.', 'Symmetric: the only pair (1, 1) is its own reverse.'],
    ['متعدية: الطريق الوحيد `1 → 1 → 1` نهايته موجودة.', 'Transitive: the only pairs (x, y), (y, z) in R are (1, 1), (1, 1), and (1, 1) ∈ R.'],
    ['حلول ثانية صحيحة: `∅` أو `{(1, 1), (2, 2)}` أو `{(1, 1), (1, 2), (2, 1), (2, 2)}`.', null])],
  '2.e4': [ST(
    ['العلاقة على `ℝ` تقدر تكون أزواج قليلة. نفس فكرة `{(1, 2), (2, 1)}`.', 'R = {(1, 2), (2, 1)} is a relation on ℝ.'],
    [null, 'Symmetric: (1, 2) and (2, 1) are both in R.'],
    ['عدد واحد بدون `(x, x)` يكفي.', 'Not reflexive: (1, 1) ∉ R.'],
    [null, 'Not transitive: (1, 2), (2, 1) ∈ R but (1, 1) ∉ R.'])],
  '2.e5': [ST(
    ['الفراغ كلمة وحدة.', 'symmetric'],
    ['السبب: لو `(x, y) ∈ R` فـ `(y, x) ∈ R⁻¹ = R`. وما يلزم تكون انعكاسية: `R = ∅` تحقق `R = R⁻¹`.', 'If (x, y) ∈ R, then (y, x) ∈ R⁻¹ = R.'])],
  '2.e6': [ST(
    ['تبدأ بالفرض، وبعدين زوج عام من `R`.', 'Assume R = R⁻¹, and let (x, y) ∈ R.'],
    ['تعريف `R⁻¹`: نقلب كل زوج.', 'By the definition of R⁻¹, (y, x) ∈ R⁻¹.'],
    ['هنا تستخدم الفرض.', 'Since R⁻¹ = R, (y, x) ∈ R.'],
    ['هذا بالضبط تعريف التناظر.', 'Therefore R is symmetric.'])],

  /* ---------- lesson 3 ---------- */
  '3.e1': [ST(
    ['الثلاث خواص كلها، ولا تنسى وحدة.', 'R is an equivalence relation on A if R is reflexive, symmetric and transitive.'])],
  '3.e2': [ST(
    ['**الانعكاس:** عنصر عام، وتكتب `x + x` بصورة `2` ضرب عدد صحيح.', 'Reflexive: Let x ∈ ℤ. Then x + x = 2x, which is even. So x R x.'],
    ['**التناظر:** الفرض بصورة `2k`، وتنقل نفس المعادلة للترتيب الثاني.', 'Symmetric: Assume x R y. Then x + y = 2k for some k ∈ ℤ.\nSo y + x = x + y = 2k, which is even. Hence y R x.'],
    ['**التعدي:** فرضين، وكل واحد بحرف مختلف `k` و `ℓ`.', 'Transitive: Assume x R y and y R z.\nThen x + y = 2k and y + z = 2ℓ for some k, ℓ ∈ ℤ.'],
    ['حيلة الجمع: تجمع المعادلتين، وتطلّع `x + z` لحاله.', 'Adding: x + 2y + z = 2k + 2ℓ, so x + z = 2(k + ℓ − y).'],
    ['لازم تقول إن اللي داخل القوس عدد صحيح، وإلا البرهان ناقص.', 'Since k + ℓ − y ∈ ℤ, x + z is even. Hence x R z.'],
    ['الجملة الأخيرة لها درجة.', 'Therefore R is an equivalence relation.'],
    ['**الصنف:** تكتب التعريف، وبعدين تبسّطه: `x + 1` زوجي بالضبط لما `x` فردي.', '[1] = {x ∈ ℤ : x + 1 is even} = {x ∈ ℤ : x is odd} = {2k + 1 : k ∈ ℤ}.'])],
  '3.e3': [ST(
    ['**الانعكاس:** أي عدد مربعه يساوي مربعه.', 'Reflexive: Let x ∈ ℤ. Then x² = x², so x R x.'],
    ['**التناظر:** المساواة تنقلب.', 'Symmetric: Assume x R y. Then x² = y², so y² = x². Hence y R x.'],
    ['**التعدي:** مساواتين متتاليتين.', 'Transitive: Assume x R y and y R z. Then x² = y² and y² = z², so x² = z². Hence x R z.'],
    [null, 'Therefore R is an equivalence relation.'],
    ['**الأصناف:** `[a]` هي الأعداد اللي مربعها `a²`.', '[0] = {x ∈ ℤ : x² = 0} = {0}.'],
    ['`4² = 16`، والعددين اللي مربعهم `16` هم `4` و `−4`.', '[4] = {x ∈ ℤ : x² = 16} = {−4, 4}.'])],
  '3.e4': [ST(
    ['`R = A × A` فيها كل الأزواج الممكنة.', 'R = A × A = {(1, 1), (1, 2), (2, 1), (2, 2)}.'],
    ['أي زوج تحتاجه للخواص الثلاث موجود، لأن كل الأزواج موجودة.', 'Reflexive: (1, 1), (2, 2) ∈ R.\nSymmetric and transitive: every pair of A × A is in R, so any pair the definitions require is in R.'],
    [null, 'Therefore R is an equivalence relation on A.'],
    ['الصنف: كل عنصر مرتبط بـ `1`.', '[1] = {x ∈ A : x R 1} = {1, 2} = A.'])],
  '3.e5': [ST(
    ['**الانعكاس:** المعامل `k = 1`.', 'Reflexive: Let a ∈ ℝ*. Then a = 1 · a and 1 ∈ ℝ*. So a R a.'],
    ['**التناظر:** تقسم على `k`، ويجوز لأن `k ≠ 0`.', 'Symmetric: Assume a R b, so a = kb for some k ∈ ℝ*.\nThen b = (1/k)a and 1/k ∈ ℝ*. So b R a.'],
    ['**التعدي:** تعوّض `b` في الأولى.', 'Transitive: Assume a R b and b R c, so a = kb and b = ℓc for some k, ℓ ∈ ℝ*.\nThen a = k(ℓc) = (kℓ)c and kℓ ∈ ℝ*. So a R c.'],
    [null, 'Therefore R is an equivalence relation.'],
    ['أي `a ∈ ℝ*` يحقق `a = a · 1`، فكلهم في `[1]`.', '[1] = {a ∈ ℝ* : a = k · 1 for some k ∈ ℝ*} = ℝ*.'])],
  '3.e6': [ST(
    ['`[x] = {x}` يعني كل عنصر مرتبط بنفسه بس، فالعلاقة هي التساوي.', 'R = {(1, 1), (2, 2)}.'],
    ['تتأكد إنها تكافؤ:', 'R is reflexive, and it is symmetric and transitive since its only pairs are (1, 1) and (2, 2).'],
    [null, '[1] = {1} and [2] = {2}.'])],

  /* ---------- lesson 4 ---------- */
  '4.e1': [ST(
    ['تعريف يتكرر. تكتب الشروط الثلاثة كلها.', 'P = {A₁, A₂, …, Aₙ} is a partition of A if:'],
    ['ولا مجموعة فاضية.', '(1) Aᵢ ≠ ∅ for every i,'],
    ['أي مجموعتين **مختلفتين** ما بينهم عنصر مشترك. لا تنسى `i ≠ j`.', '(2) Aᵢ ∩ Aⱼ = ∅ for every i ≠ j, and'],
    ['المجموعات مع بعض تغطي `A` كلها.', '(3) A₁ ∪ A₂ ∪ … ∪ Aₙ = A.'])],
  '4.e2': [ST(
    ['نفي التعريف: يكفي شرط **واحد** يخرب، و «و» تصير «أو».', 'P is not a partition of A if some set in P is empty,\nor two different sets in P have a common element,\nor the union of the sets in P is not A.'])],
  '4.e3': [ST(
    ['الجواب أول شي، نعم أو لا.', 'No.'],
    ['عنصر يخرب شرط. الصفر مو موجب ولا سالب.', '0 ∈ ℝ, but 0 ∉ ℝ⁺ and 0 ∉ ℝ⁻.'],
    ['تسمّي الشرط اللي خرب.', 'So ℝ⁺ ∪ ℝ⁻ ≠ ℝ, and {ℝ⁺, ℝ⁻} is not a partition of ℝ.'])],
  '4.e4': [ST(
    [null, 'No.'],
    ['نفس سؤال `ℝ`: الصفر ناقص.', '0 ∈ ℤ, but 0 ∉ ℤ⁺ and 0 ∉ ℤ⁻.'],
    [null, 'So ℤ⁺ ∪ ℤ⁻ ≠ ℤ, and {ℤ⁺, ℤ⁻} is not a partition of ℤ.'])],
  '4.e5': [ST(
    [null, 'No.'],
    ['افحص الطرف `1`: القوسين مفتوحين عنده، فما هو في ولا فترة.', '1 ∈ ℝ, but 1 ∉ (−∞, 1) and 1 ∉ (1, ∞).'],
    [null, 'So the union of the sets is not ℝ, and the collection is not a partition of ℝ.'])],
  '4.e6': [ST(
    [null, 'No.'],
    ['القوسين مقفلين عند `1`، فـ `1` في الفترتين.', '1 ∈ (−∞, 1] and 1 ∈ [1, ∞).'],
    ['الشرط اللي خرب: المجموعات لازم ما تتقاطع.', 'So (−∞, 1] ∩ [1, ∞) = {1} ≠ ∅, and the collection is not a partition of ℝ.'])],
  '4.e7': [ST(
    ['الجواب أول شي.', 'Yes, P is a partition of ℝ.'],
    ['مو فاضية: عنصر من كل فترة يكفي.', '(1) Each set in P is nonempty: −5 ∈ (−∞, −1), 0 ∈ [−1, 1], 5 ∈ (1, ∞).'],
    ['التداخل يصير بس عند الأطراف: `−1` مقفل في الثانية بس، و `1` مقفل في الثانية بس.', '(2) The sets are pairwise disjoint: −1 and 1 belong only to [−1, 1].'],
    ['التغطية: كل عدد يقع في وحدة من الحالات الثلاث.', '(3) Every x ∈ ℝ satisfies x < −1, −1 ≤ x ≤ 1 or x > 1, so the union of the sets in P is ℝ.'],
    ['الجملة الأخيرة تربط الشروط بالجواب.', 'Therefore P is a partition of ℝ.'])],
  '4.e8': [ST(
    ['عنصر من كل مجموعة.', '(1) Each set in P is nonempty: 1 ∈ ℤ⁺, −1 ∈ ℤ⁻ and 0 ∈ {0}.'],
    ['تفحص الأزواج الثلاثة من المجموعات مرة وحدة بجملة.', '(2) The sets are pairwise disjoint: no integer is both positive and negative, and 0 is neither positive nor negative.'],
    ['كل عدد صحيح يا موجب يا سالب يا صفر.', '(3) Every n ∈ ℤ satisfies n > 0, n < 0 or n = 0, so ℤ⁺ ∪ ℤ⁻ ∪ {0} = ℤ.'],
    [null, 'Therefore P is a partition of ℤ.'])],
  '4.e9': [ST(
    ['المجموعة الوحيدة مو فاضية.', '(1) ℤ ≠ ∅, since 0 ∈ ℤ.'],
    ['شرط «ما تتقاطع» عن مجموعتين **مختلفتين**، وهنا ما فيه إلا وحدة، فهو صحيح.', '(2) P has only one set, so no two different sets of P intersect.'],
    [null, '(3) The union of the sets in P is ℤ.'],
    [null, 'Therefore P is a partition of ℤ.'])],
  '4.e10': [ST(
    ['الفراغ كلمة وحدة.', 'partition'],
    ['السبب لو طلبه: الشروط الثلاثة.', '{1, 3} and {2} are nonempty and disjoint, and {1, 3} ∪ {2} = {1, 2, 3}.'])],
  '4.e11': [ST(
    ['مجموعة وحدة تكفي إذا هي `ℤ` كلها.', '{ℤ}: a partition of ℤ.'],
    ['نفس سؤال ميد `1` `1447`.', '{ℤ⁺, {0}, ℤ⁻}: a partition of ℤ.'],
    ['الصفر ناقص.', '{ℤ⁺, ℤ⁻}: not a partition, since 0 is in neither set.'],
    ['كل عدد صحيح زوجي أو فردي، وما يكون الثنين.', '{even integers, odd integers}: a partition of ℤ.'],
    ['`ℕ` في كتابنا تبدأ من `1`، فهي `ℤ⁺`، والصفر ناقص.', '{ℕ, ℤ⁻}: not a partition, since ℕ = ℤ⁺ and 0 is missing.'])],
  '4.e12': [ST(
    ['مجموعات غير فاضية، ما تتقاطع، واتحادها `{1, 2}`.', '{{1}, {2}}'],
    ['التجزئة مجموعة **مجموعات**: لا تكتب `{1, 2}` لحالها.', 'Another answer: {{1, 2}}.'])],
  '4.e13': [ST(
    ['القاعدة: علاقة التجزئة تربط عنصرين إذا كانوا في نفس المجموعة. ونفس المجموعة هنا يعني نفس الإشارة.', 'x R y if x and y lie in the same set of P, that is, if xy > 0.'],
    ['وبالأزواج:', 'R = (ℝ⁺ × ℝ⁺) ∪ (ℝ⁻ × ℝ⁻).'],
    ['الصنف هو المجموعة اللي فيها العنصر.', '[1] = {x ∈ ℝ* : x · 1 > 0} = ℝ⁺.'])],
  '4.e14': [ST(
    ['الفراغ رمز واحد.', '[a] = [b]'],
    ['السبب: `a` في صنفه، فهو في `[b]`.', 'Since a ∈ [a] ⊆ [b], a R b, and so [a] = [b].'])],
  '4.e15': [ST(
    ['تبدأ بالفرض.', 'Assume [a] ⊆ [b].'],
    ['الأداة: كل عنصر في صنفه، بسبب الانعكاس.', 'Since R is reflexive, a R a, so a ∈ [a]. Hence a ∈ [b].'],
    ['`[b] = {x ∈ A : x R b}`، فـ `a ∈ [b]` معناها `a R b`.', 'By the definition of [b], a R b.'],
    ['النظرية تحوّل العلاقة لتساوي أصناف.', 'By the theorem (a R b if and only if [a] = [b]), [a] = [b].'])],
  '4.e16': [ST(
    [null, 'Assume a R b and b R c.'],
    ['التعدي يربط `a` بـ `c` مباشرة.', 'Since R is transitive, a R c.'],
    ['وفيه حل ثاني: `[a] = [b]` و `[b] = [c]`.', 'By the theorem, a R c implies [a] = [c].'])],
  '4.e17': [ST(
    ['برهان بالتناقض: تفرض عكس المطلوب، وتاخذ عنصر من التقاطع.', 'Suppose, to the contrary, that [a] ∩ [b] ≠ ∅, and let x ∈ [a] ∩ [b].'],
    ['معنى `x ∈ [a]` هو `x R a`.', 'Then x R a and x R b.'],
    ['تقلب `x R a` بالتناظر، وبعدين التعدي.', 'By symmetry, a R x. Since a R x and x R b, a R b by transitivity.'],
    ['وصلت لعكس الفرض.', 'So [a] = [b], which contradicts [a] ≠ [b]. Hence [a] ∩ [b] = ∅.'])],
  '4.e18': [ST(
    ['**الاتجاه الأول:** تثبت `[a] ⊆ [b]` بعنصر عام.', '(⟹) Assume a R b, and let x ∈ [a]. Then x R a.'],
    [null, 'Since x R a and a R b, x R b by transitivity. So x ∈ [b], and [a] ⊆ [b].'],
    ['الاحتواء الثاني بنفس الطريقة بعد ما تقلب العلاقة.', 'Since a R b, b R a by symmetry, and the same argument gives [b] ⊆ [a]. So [a] = [b].'],
    ['**الاتجاه الثاني:** قصير، `a` في صنفه.', '(⟸) Assume [a] = [b]. Since a ∈ [a], a ∈ [b], so a R b.'])],

  /* ---------- lesson 5 ---------- */
  '5.e1': [ST(
    ['**الانعكاس:** `0` مضاعف لـ `n`.', 'Reflexive: Let x ∈ ℤ. Then x − x = 0 = 0 · n, so x R x.'],
    ['**التناظر:** تضرب في `−1`.', 'Symmetric: Assume x R y, so x − y = qn for some q ∈ ℤ.\nThen y − x = (−q)n and −q ∈ ℤ, so y R x.'],
    ['**التعدي:** تجمع المعادلتين، فـ `y` يروح.', 'Transitive: Assume x R y and y R z, so x − y = qn and y − z = rn for some q, r ∈ ℤ.\nAdding: x − z = (q + r)n and q + r ∈ ℤ, so x R z.'],
    [null, 'Therefore R is an equivalence relation.'])],

  /* ---------- lesson 6 ---------- */
  '6.e1': [ST(
    ['تجمع عادي، وبعدين تاخذ الباقي على `9`.', '[3] + [7] = [10] = [1]'],
    [null, '[3] + [3] = [6]'],
    ['النظير الجمعي: `[9 − a]`.', '−[4] = [9 − 4] = [5]'],
    [null, '[3] · [7] = [21] = [3]'],
    ['`9` يقبل القسمة على `9`، فالجواب `[0]`.', '[3] · [3] = [9] = [0]'],
    ['النظير الضربي: تدوّر `[b]` بحيث `[4][b] = [1]`، وتكتب التحقق.', '[4]⁻¹ = [7], since [4] · [7] = [28] = [1].'])],
  '6.e2': [ST(
    ['تنقل `−[4]` للجهة الثانية.', '[2]x = [4] + [4] = [8].'],
    ['تحتاج نظير `[2]` في `ℤ₉`.', '[2]⁻¹ = [5], since [2] · [5] = [10] = [1].'],
    ['تضرب الطرفين في النظير.', 'x = [5] · [8] = [40] = [4].'],
    ['التحقق: `[2][4] − [4] = [4]`.', 'Check: [2] · [4] − [4] = [8] − [4] = [4].'])],
  '6.e3': [ST(
    [null, '[3] + [6] = [9] = [2]'],
    [null, '−[4] = [7 − 4] = [3]'],
    [null, '[3] · [6] = [18] = [4]'],
    [null, '[4]⁻¹ = [2], since [4] · [2] = [8] = [1].'])]
};

C.EXAMS = [
  { t: 'هل `P` تجزئة؟ اشرح أو برهن', L: 4, hot: 'متوقع في النهائي',
    fr: 'جا في كل نهائي من `1445` إلى `1447`، وفي ميد `1` و ميد `2`.',
    tpl: [ST(
      ['لو الجواب لا: «`No`»، وعنصر يخرب شرط، وتسمّي الشرط.', 'No. 0 ∈ ℝ, but 0 ∉ ℝ⁺ and 0 ∉ ℝ⁻,\nso the union of the sets in P is not ℝ.'],
      ['لو الجواب نعم: الشروط الثلاثة، وكل شرط بسببه.', 'Yes. (1) Each set in P is nonempty: …\n(2) The sets are pairwise disjoint: …\n(3) The union of the sets in P is ℝ: …\nTherefore P is a partition of ℝ.'],
      ['وين تدوّر: الصفر، وأطراف الفترات (مفتوح ولا مقفل)، والمجموعة الفاضية.', null])],
    ids: ['4.e7', '4.e3', '4.e4', '4.e5', '4.e6', '4.e8', '4.e9', '4.e11'] },
  { t: 'برهن إن `R` علاقة تكافؤ، وطلّع الصنف', L: 3, hot: 'متوقع في النهائي',
    fr: 'جا في نهائي `1447` بـ `4` درجات، وفي نهائي `1445` و `1443`، وفي ميد `2`.',
    tpl: [ST(
      ['ثلاث فقرات، كل وحدة تبدأ باسم الخاصية.', 'Reflexive: Let x ∈ ℤ. Then … so x R x.\nSymmetric: Assume x R y. Then … so y R x.\nTransitive: Assume x R y and y R z. Then … so x R z.\nTherefore R is an equivalence relation.'],
      ['الصنف: التعريف، وبعدين تبسّطه.', '[a] = {x ∈ ℤ : x R a} = …'])],
    ids: ['3.e2', '3.e3', '3.e5', '3.e4', '5.e1'] },
  { t: 'تعاريف: التجزئة والتكافؤ والتناظر والعلاقة', L: 4,
    fr: 'أسئلة سطر واحد تتكرر في الميد والنهائي. تعريف التجزئة جا مرتين، وتعريف العلاقة مرتين.',
    ids: ['4.e1', '4.e2', '3.e1', '2.e1', '1.e1'] },
  { t: 'مثال علاقة بخواص محددة', L: 2, hot: 'متوقع في النهائي',
    fr: 'جا في نهائي `1447` السؤال `1(iv)`، وفي ميد `2` ثلاث مرات.',
    tpl: [ST(
      ['تكتب العلاقة، وبعدين سطر لكل خاصية: اللي تتحقق تقول ليش، واللي ما تتحقق تكتب الزوج الناقص.', 'R = {…}.\nSymmetric: …\nNot reflexive: (2, 2) ∉ R.\nNot transitive: (1, 2), (2, 1) ∈ R but (1, 1) ∉ R.'])],
    ids: ['2.e3', '2.e2', '2.e4', '3.e6'] },
  { t: 'خواص الأصناف: براهين قصيرة', L: 4,
    fr: 'جا `5` مرات: نهائي `1446` وميد `2` أربع مرات.',
    tpl: [ST(
      ['الأدوات الثلاث: `a ∈ [a]`، و `x ∈ [a]` معناها `x R a`، و `a R b` بالضبط لما `[a] = [b]`.', 'a ∈ [a];  x ∈ [a] ⟺ x R a;  a R b ⟺ [a] = [b].'])],
    ids: ['4.e14', '4.e15', '4.e16', '4.e17', '4.e18'] },
  { t: 'أمثلة تجزئة، والعلاقة اللي تعطيها', L: 4,
    fr: 'جا في ميد `2` `1445` و `1446`، ونهائي `1445`.',
    ids: ['4.e12', '4.e10', '4.e13'] },
  { t: 'لو `R = R⁻¹`', L: 2,
    fr: 'جا في ميد `2` مرتين.',
    ids: ['2.e5', '2.e6'] },
  { t: 'الحساب في `ℤₙ`', L: 6,
    fr: 'جا في نهائيات `1445` و `1446`، وما جا في نهائي `1447`. أولويته أقل.',
    ids: ['6.e1', '6.e2', '6.e3'] }
];
/* practice items left in the lessons (exercises and plan exercises), written the same way */
Object.assign(C.SOLS, {
  '0.c8': [ST(
    ['الفرض بالصورة: الزوجي `2k` والفردي `2ℓ + 1`، وكل واحد بحرف.', 'Assume x = 2k and y = 2ℓ + 1 for some k, ℓ ∈ ℤ.'],
    ['تجمع، وتطلّع `2` عامل مشترك عشان تبان صورة الفردي.', 'Then x + y = 2k + 2ℓ + 1 = 2(k + ℓ) + 1.'],
    ['لازم تقول إن اللي داخل القوس عدد صحيح.', 'Since k + ℓ ∈ ℤ, x + y is odd.'])],
  '0.x1': [ST(
    ['الزوجي هو اللي ينكتب `2k` مع `k` عدد صحيح.', 'Yes. 0 = 2 · 0 and 0 ∈ ℤ, so 0 is even.'])],
  '0.x4': [ST(
    ['`(a, b) ∈ ℤ⁺ × ℤ` إذا الأول موجب والثاني أي عدد صحيح.', '(a, b) ∈ ℤ⁺ × ℤ if and only if a ∈ ℤ⁺ and b ∈ ℤ.'],
    [null, '(1, −5) ∈ ℤ⁺ × ℤ and (3, 0) ∈ ℤ⁺ × ℤ.'],
    ['الصفر مو موجب.', '(0, 3) ∉ ℤ⁺ × ℤ, since 0 ∉ ℤ⁺.'])],
  '0.x5': [ST(
    ['الفرض بالصورة.', 'Assume x is odd. Then x = 2k + 1 for some k ∈ ℤ.'],
    ['تربّع، وتطلّع `2` من أول حدين.', 'So x² = 4k² + 4k + 1 = 2(2k² + 2k) + 1.'],
    ['العدد داخل القوس صحيح.', 'Since 2k² + 2k ∈ ℤ, x² is odd.'],
    ['لا تبرهن بمثال مثل `3² = 9`: المثال ما يثبت «لكل `x`».', null])],
  '1.t1': [ST(
    ['تمر على كل `x`، وتكتب كل `y` يحقق الشرط. و `≤` تشمل المساواة.', 'x = 1: y = 1, 2, 3;   x = 2: y = 2, 3;   x = 3: y = 3.'],
    [null, 'R = {(1, 1), (1, 2), (1, 3), (2, 2), (2, 3), (3, 3)}'])],
  '1.t3': [ST(
    ['`x | y` يعني `y` مضاعف لـ `x`. العدد `1` يقسم الكل، وكل عدد يقسم نفسه.', 'x = 1: y = 1, 2, 3, 4;   x = 2: y = 2, 4;   x = 3: y = 3;   x = 4: y = 4.'],
    [null, 'R = {(1, 1), (1, 2), (1, 3), (1, 4), (2, 2), (2, 4), (3, 3), (4, 4)}'])],
  '1.t4': [ST(
    ['العكسية تقلب كل زوج.', 'R⁻¹ = {(y, x) : (x, y) ∈ R}'],
    ['الأزواج `(a, a)` تبقى مثل ما هي.', 'R⁻¹ = {(1, 1), (2, 1), (3, 1), (2, 2), (3, 2), (3, 3)}'])],
  '1.t6': [ST(
    ['`4y` زوجي دايماً، فـ `x + 4y` فردي بالضبط لما `x` فردي.', 'Since 4y is even, x + 4y is odd if and only if x is odd.\nSo R = {(x, y) ∈ ℕ × ℕ : x is odd}.'],
    ['العكسية تقلب الأدوار، فالشرط ينتقل للإحداثي الثاني.', 'R⁻¹ = {(x, y) ∈ ℕ × ℕ : (y, x) ∈ R} = {(x, y) ∈ ℕ × ℕ : y is odd}.'])],
  '2.c4': [ST(
    ['الفرض بالصورة `2k`.', 'Assume x R y. Then x − y = 2k for some k ∈ ℤ.'],
    ['`y − x` هو سالب `x − y`.', 'So y − x = −(x − y) = 2(−k).'],
    [null, 'Since −k ∈ ℤ, y − x is even. Hence y R x.'])],
  '2.p2': [ST(
    ['يكفي عنصر بدون حلقة.', 'Not reflexive: (1, 1) ∉ R.'],
    ['كل زوج مقلوبه موجود.', 'Symmetric: (1, 2) and (2, 1) are both in R.'],
    ['الفخ المشهور: `1 → 2 → 1` يحتاج `(1, 1)`.', 'Not transitive: (1, 2), (2, 1) ∈ R but (1, 1) ∉ R.'])],
  '2.p4': [ST(
    [null, 'Reflexive: (1, 1), (2, 2), (3, 3) ∈ R.'],
    [null, 'Symmetric: each pair has its reverse in R: (1, 2), (2, 1) and (2, 3), (3, 2).'],
    ['الطريق `1 → 2 → 3` يحتاج الاختصار `(1, 3)`.', 'Not transitive: (1, 2), (2, 3) ∈ R but (1, 3) ∉ R.'])],
  '2.k15': [ST(
    [null, 'Reflexive: for every a ∈ ℤ, |a − a| = 0 ≤ 2, so a R a.'],
    ['القيمة المطلقة ما تتغير لو بدّلت الترتيب.', 'Symmetric: if a R b, then |b − a| = |a − b| ≤ 2, so b R a.'],
    ['مثال مضاد بأرقام: خطوتين كل وحدة `2` تعطي فرق `4`.', 'Not transitive: 0 R 2 and 2 R 4, but |0 − 4| = 4 > 2, so 0 is not related to 4.'])],
  '2.k17': [ST(
    ['`A` مو فاضية، فيه عنصر `a`، وحلقته مو موجودة.', 'Not reflexive: A ≠ ∅, so there is a ∈ A, and (a, a) ∉ R = ∅.'],
    ['الشرط «لو `(x, y) ∈ R`» ما يتحقق أبداً، فما فيه شي يخرب التناظر.', 'Symmetric: there is no pair (x, y) ∈ R, so the condition holds vacuously.'],
    [null, 'Transitive: there are no pairs (x, y), (y, z) ∈ R, so the condition holds vacuously.'])],
  '2.k18': [ST(
    ['لما تبيها انعكاسية تبدأ من كل الحلقات.', 'Let I = {(1, 1), (2, 2), (3, 3), (4, 4)}.'],
    ['الطريق `1 → 2 → 3` بدون `(1, 3)` يخرب التعدي.', '(a) I ∪ {(1, 2), (2, 1), (2, 3), (3, 2)}'],
    ['سهم بدون راجع يخرب التناظر، وما فيه طريق يحتاج اختصار.', '(b) I ∪ {(1, 2)}'],
    ['الحلقتين `(3, 3)` و `(4, 4)` ناقصة، فما هي انعكاسية.', '(c) {(1, 1), (1, 2), (2, 1), (2, 2)}'],
    ['`(1, 2)` بدون `(2, 1)`، و `1 → 2 → 3` بدون `(1, 3)`.', '(d) I ∪ {(1, 2), (2, 3)}'],
    [null, '(e) {(1, 2), (2, 1)}'],
    ['سهم واحد: ما فيه طريق من سهمين، فهي متعدية.', '(f) {(1, 2)}'])],
  '2.k19': [ST(
    [null, '(a) True: for every x ∈ ℤ, x · x = x² ≥ 0, so x R x.'],
    [null, '(b) True: if x · y ≥ 0, then y · x = x · y ≥ 0, so y R x.'],
    ['الصفر يربط الموجب بالسالب، وهذا يخرب التعدي.', '(c) False: 1 R 0 and 0 R (−1), since 1 · 0 = 0 ≥ 0 and 0 · (−1) = 0 ≥ 0,\nbut 1 · (−1) = −1 < 0, so 1 is not related to −1.'])],
  '3.c3': [ST(
    ['فرضين، وكل واحد بحرف.', 'Assume x R y and y R z. Then x − y = 3k and y − z = 3ℓ for some k, ℓ ∈ ℤ.'],
    ['تجمع، فـ `y` يروح.', 'Adding: x − z = (x − y) + (y − z) = 3k + 3ℓ = 3(k + ℓ).'],
    [null, 'Since k + ℓ ∈ ℤ, x R z.'])],
  '3.o1': [ST(
    ['**الانعكاس:** `0` زوجي.', 'Reflexive: Let x ∈ ℤ. Then x − x = 0 = 2 · 0, so x R x.'],
    ['**التناظر:** تضرب في `−1`.', 'Symmetric: Assume x R y, so x − y = 2k for some k ∈ ℤ.\nThen y − x = 2(−k) and −k ∈ ℤ, so y R x.'],
    ['**التعدي:** تجمع المعادلتين.', 'Transitive: Assume x R y and y R z, so x − y = 2k and y − z = 2ℓ for some k, ℓ ∈ ℤ.\nAdding: x − z = 2(k + ℓ) and k + ℓ ∈ ℤ, so x R z.'],
    [null, 'Therefore R is an equivalence relation.'],
    ['لا تكتب مثال بأرقام مكان البرهان: المثال ما يثبت خاصية لكل الأعداد.', null])],
  '3.k1': [ST(
    ['التعريف، وبعدين تحل.', '[−3] = {x ∈ ℤ : x² = (−3)²} = {x ∈ ℤ : x² = 9} = {−3, 3}.'])],
  '3.k4': [ST(
    ['`x ∈ [1]` يعني `x R 1`، فتعوّض `y = 1`.', 'x ∈ [1] ⟺ x R 1 ⟺ x + 3 is a multiple of 4.'],
    ['تجرب كل عدد.', '5 + 3 = 8, −3 + 3 = 0, 9 + 3 = 12, so 5, −3, 9 ∈ [1].'],
    [null, '3 + 3 = 6 is not a multiple of 4, so 3 ∉ [1].'])],
  '3.c4': [ST(
    [null, 'Assume x R y. Then 2x + y = 3k for some k ∈ ℤ.'],
    ['الحيلة: تكتب `2y + x` بدلالة `2x + y` اللي تعرفه، وتطلّع `3`.', 'So 2y + x = 3x + 3y − (2x + y) = 3x + 3y − 3k = 3(x + y − k).'],
    [null, 'Since x + y − k ∈ ℤ, 2y + x is a multiple of 3. Hence y R x.'])],
  '3.k25': [ST(
    ['الصنف `[1]`: كل `x` فيه `(x, 1) ∈ R`.', '[1] = {x ∈ A : (x, 1) ∈ R} = {1, 5}.'],
    ['تاخذ أصغر عنصر ما دخل صنف، وتكرر.', '[2] = {2, 3, 6},   [4] = {4}.'],
    ['تكتب كل صنف مرة وحدة.', 'The distinct equivalence classes are {1, 5}, {2, 3, 6} and {4}.'])],
  '3.k26': [ST(
    ['كل عنصرين في نفس الصنف بينهم زوج، ومعها الحلقات: يعني كل صنف ضرب نفسه.', 'R = ({1, 4, 5} × {1, 4, 5}) ∪ ({2, 6} × {2, 6}) ∪ ({3} × {3})'],
    [null, '= {(1, 1), (1, 4), (1, 5), (4, 1), (4, 4), (4, 5), (5, 1), (5, 4), (5, 5), (2, 2), (2, 6), (6, 2), (6, 6), (3, 3)}.'],
    ['للتأكد من العدد.', '|R| = 3² + 2² + 1² = 14.'])],
  '3.k28': [ST(
    ['`(a)` نفس برهان نهائي `1447`.', '(a) Reflexive: a + a = 2a is even.\nSymmetric: b + a = a + b is even.\nTransitive: if a + b = 2k and b + c = 2ℓ, then a + c = 2(k + ℓ − b) is even.'],
    ['`a + 0` زوجي بالضبط لما `a` زوجي، و `a + 1` زوجي بالضبط لما `a` فردي.', 'The distinct classes are [0] = {2k : k ∈ ℤ} and [1] = {2k + 1 : k ∈ ℤ}.'],
    ['`(b)` مع «فردي»: مجموع العدد مع نفسه زوجي.', '(b) Not reflexive: 1 + 1 = 2 is not odd.'],
    [null, 'Symmetric: if a + b is odd, then b + a = a + b is odd.'],
    [null, 'Not transitive: 1 R 2 and 2 R 1, but 1 + 1 = 2 is not odd.'])],
  '3.k29': [ST(
    [null, 'Assume a R b, c R d and a R d.'],
    ['تمشي من `b` إلى `c`، وأول خطوة من `b` إلى `a`.', 'Since R is symmetric, a R b gives b R a.'],
    [null, 'Since R is transitive, b R a and a R d give b R d.'],
    ['تقلب `c R d`.', 'Since R is symmetric, c R d gives d R c.'],
    [null, 'Since R is transitive, b R d and d R c give b R c.'])],
  '3.k33': [ST(
    [null, '(a) Reflexive: a − a = 0 = 4 · 0 ∈ H, so a R a.'],
    [null, 'Symmetric: if a − b = 4k, then b − a = 4(−k) ∈ H, so b R a.'],
    [null, 'Transitive: if a − b = 4k and b − c = 4ℓ, then a − c = (a − b) + (b − c) = 4(k + ℓ) ∈ H, so a R c.'],
    ['`a − b ∈ H` يعني `a ≡ b (mod 4)`، فالأصناف هي البواقي من `0` إلى `3`.', '(b) The distinct classes are [0], [1], [2], [3], where [r] = {4k + r : k ∈ ℤ}.'])],
  '4.t4': [ST(
    [null, 'No.'],
    ['التجزئة ما تقبل مجموعة فاضية.', '∅ ∈ P, so P is not a partition of A.'])],
  '4.k37': [ST(
    [null, 'Reflexive: a² + a² = 2a² is even, so a R a.'],
    [null, 'Symmetric: if a² + b² is even, then b² + a² = a² + b² is even, so b R a.'],
    ['التعدي: تجمع، وبعدين تطرح `2b²`.', 'Transitive: if a² + b² = 2k and b² + c² = 2ℓ for some k, ℓ ∈ ℤ, then\na² + c² = 2k + 2ℓ − 2b² = 2(k + ℓ − b²) is even, so a R c.'],
    [null, 'Hence R is an equivalence relation.'],
    ['`a²` له نفس زوجية `a`، فـ `a² + b²` زوجي بالضبط لما `a` و `b` نفس الزوجية.', '[1] = {x ∈ ℕ : x is odd} = {1, 3, 5, …},   [2] = {x ∈ ℕ : x is even} = {2, 4, 6, …}.'])],
  '4.k38': [ST(
    ['«`Prove or disprove`»: الجواب لا، وخاصية وحدة تخرب تكفي.', 'Disprove. R is reflexive, since a | 2a, and symmetric, since the condition does not change when a and b are swapped.'],
    ['العدد `1` يقسم كل عدد، فتمشي من `3` إلى `5` عن طريق `1`.', 'But R is not transitive: 3 R 1 since 1 | 6, and 1 R 5 since 1 | 10,\nbut 3 ∤ 10 and 5 ∤ 6, so 3 is not related to 5.'],
    [null, 'Therefore R is not an equivalence relation.'])],
  '4.k39': [ST(
    [null, '(a) Reflexive: x + 2x = 3x, so 3 | (x + 2x) and x R x.'],
    ['الحيلة: تكتب `y + 2x` بدلالة `x + 2y`.', 'Symmetric: if x + 2y = 3k, then y + 2x = 3x + 3y − (x + 2y) = 3(x + y − k), so y R x.'],
    [null, 'Transitive: if x + 2y = 3k and y + 2z = 3ℓ, then adding, x + 2z = 3k + 3ℓ − 3y = 3(k + ℓ − y), so x R z.'],
    ['`x + 2y = (x − y) + 3y`، فالعلاقة هي نفس الباقي على `3`.', '(b) x R y exactly when x ≡ y (mod 3). The distinct classes are\n{−6, 0}, {−2, 1, 4, 7} and {−7, 5}.'])],
  '4.k40': [ST(
    [null, 'Reflexive: 3x − 7x = −4x = 2(−2x), so x R x.'],
    ['تكتب `3y − 7x` بدلالة `3x − 7y`.', 'Symmetric: if 3x − 7y = 2k, then 3y − 7x = (3x − 7y) − 10x + 10y = 2(k − 5x + 5y), so y R x.'],
    [null, 'Transitive: if 3x − 7y = 2k and 3y − 7z = 2ℓ, then 3x − 7z = 2k + 2ℓ + 4y = 2(k + ℓ + 2y), so x R z.'],
    ['`3x − 7y` زوجي بالضبط لما `x` و `y` نفس الزوجية.', '[0] = {2k : k ∈ ℤ} and [1] = {2k + 1 : k ∈ ℤ}.'])],
  '5.r1': [ST(
    ['`[3]` هي الأعداد اللي باقيها `3` على `4`.', '[3] = {4k + 3 : k ∈ ℤ}.'],
    [null, '7 = 4 · 1 + 3, −1 = 4 · (−1) + 3, 11 = 4 · 2 + 3, 3 = 4 · 0 + 3: all in [3].'],
    [null, '2 = 4 · 0 + 2 and −6 = 4 · (−2) + 2 have remainder 2, so they are not in [3].'])],
  '5.r2': [ST(
    ['البواقي الممكنة على `7` من `0` إلى `6`.', 'There are 7 classes: [0], [1], [2], [3], [4], [5], [6].'])],
  '5.r4': [ST(
    ['تطلّع باقي كل عدد على `3`، والباقي دايماً من `0` إلى `2`.', '[0]: −3, 0, 3   [1]: −2, 1, 4   [2]: −4, −1, 2, 5'],
    ['مثال على العدد السالب:', '−4 = 3 · (−2) + 2, so −4 ∈ [2].'])],
  '5.r5': [ST(
    ['تكتب الفرض بالتعريف.', 'Assume a ≡ b (mod n). Then a − b = nk for some k ∈ ℤ.'],
    ['`c` يروح بالطرح.', 'So (a + c) − (b + c) = a − b = nk.'],
    [null, 'Hence a + c ≡ b + c (mod n).'])],
  '5.k46': [ST(
    ['تكفي خاصية وحدة تخرب، مع مثال مضاد.', 'R is not reflexive: 1 + 1 = 2 ≢ 0 (mod 3), so 1 is not related to 1.'],
    [null, 'Hence R is not an equivalence relation.'],
    ['ولو بغيت تكمل: تناظرية، ومو متعدية لأن `1 R 2` و `2 R 1` و `1` مو مرتبط بـ `1`.', null])],
  '5.k47': [ST(
    ['تطلّع `a²` على `4` لكل باقي.', '0² = 0, 1² = 1, 2² = 4 ≡ 0, 3² = 9 ≡ 1 (mod 4).'],
    [null, 'So x² ≡ 0 (mod 4) if x is even, and x² ≡ 1 (mod 4) if x is odd.'],
    [null, 'There are two classes: [0] = {2k : k ∈ ℤ} and [1] = {2k + 1 : k ∈ ℤ}.'])],
  '5.k49': [ST(
    [null, 'Reflexive: 5a − 2a = 3a, so 5a ≡ 2a (mod 3) and a R a.'],
    ['تكتب `5b − 2a` بدلالة `5a − 2b`.', 'Symmetric: if 5a − 2b = 3k, then 5b − 2a = 3a + 3b − (5a − 2b) = 3(a + b − k), so b R a.'],
    [null, 'Transitive: if 5a − 2b = 3k and 5b − 2c = 3ℓ, then adding, 5a − 2c = 3k + 3ℓ − 3b = 3(k + ℓ − b), so a R c.'],
    ['`5a − 2b = 3a + 2(a − b)`، فالعلاقة هي نفس الباقي على `3`.', 'a R b ⟺ 3 | 2(a − b) ⟺ 3 | (a − b). The classes are [0], [1], [2], where [r] = {3k + r : k ∈ ℤ}.'])],
  '5.k52': [ST(
    [null, 'Reflexive: a² − a² = 0 = 5 · 0, so a R a.'],
    [null, 'Symmetric: if a² − b² = 5k, then b² − a² = 5(−k), so b R a.'],
    [null, 'Transitive: if a² − b² = 5k and b² − c² = 5ℓ, then a² − c² = 5(k + ℓ), so a R c.'],
    ['المربعات بمقياس `5`.', 'Squares mod 5: 0 → 0, 1 → 1, 2 → 4, 3 → 4, 4 → 1.'],
    ['الأعداد اللي مربعاتها لها نفس الباقي في صنف واحد.', '[0] = {5k : k ∈ ℤ},  [1] = {5k ± 1 : k ∈ ℤ},  [2] = {5k ± 2 : k ∈ ℤ}.'])],
  '6.z1': [ST(
    ['تحتاج نظير `[4]` في `ℤ₉`.', '[4]⁻¹ = [7], since [4] · [7] = [28] = [1].'],
    ['تضرب الطرفين فيه.', 'x = [7] · [3] = [21] = [3].'],
    [null, 'Check: [4] · [3] = [12] = [3].'])],
  '6.z2': [ST(
    [null, 'No.'],
    ['`2b` زوجي دايماً، والعدد الزوجي باقيه على `10` زوجي، فما يطلع `1`.', 'For every b ∈ ℤ, 2b is even, so [2] · [b] = [2b] ≠ [1] in ℤ₁₀.'])]
});
}
