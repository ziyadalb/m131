'use strict';
{
/* Chapter 11 exam track: EXAMS (past exam questions grouped by type, the page #c11-exams) and SOLS (solutions
   written as in the exam, with the reason for each line), keyed by item uid (lesson.id).
   Each value replaces the item's sol; for an item that is a lone self part it replaces the part's model instead.
   ST(['Arabic reason', 'English line you write'], ...). Arabic strings: numbers, letters and symbols in backticks. */
const ST = (...st) => ({ st });
const C = window.CH11;

C.SOLS = {
  /* ---------- lesson 1 ---------- */
  '1.e1': [ST(
    ['التعريف بالإنجليزي، والكلمة اللي عليها الدرجة: `bijective`.', 'Two sets A and B are called equivalent (numerically equivalent), written A ≈ B or |A| = |B|,\nif either A and B are both empty or there is a bijective function from A to B.'],
    ['`bijective` يعني متباينة وشاملة.', '(bijective = one-to-one and onto)'])],
  '1.e2': [ST(
    ['أسهل مثال: مجموعتين منتهيتين بنفس عدد العناصر.', 'A = {1, 2} and B = {a, b}.'],
    ['والسبب: تكتب التقابل صريح.', 'f : A → B, f(1) = a, f(2) = b is a bijection, so A and B are equivalent.'],
    ['أو مثال لا نهائي: `ℕ` والزوجية الموجبة، بـ `f(n) = 2n`.', null])],
  '1.e3': [ST(
    ['أي مثال صحيح ياخذ الدرجة. أصغر مثال: عنصر واحد يروح لعنصر واحد.', 'D = {2}, B = {1}, f(2) = 1, that is, f = {(2, 1)}.'],
    ['ليش دالة: كل عنصر في `D` له صورة وحدة.', 'Mapping: the only element 2 of D has exactly one image, 1.'],
    ['ليش تقابل: متباينة وشاملة.', 'One-to-one: D has one element, so no two distinct elements share an image.\nOnto: the only element 1 of B is f(2). So f is a bijection.'])],
  '1.e4': [ST(
    ['**الانعكاس:** الدالة المحايدة تقابل.', 'Reflexive: for X ∈ P(A), i_X : X → X is a bijection, so X ≈ X.'],
    ['**التناظر:** معكوس التقابل تقابل.', 'Symmetric: if X ≈ Y, there is a bijection f : X → Y. Then f⁻¹ : Y → X is a bijection, so Y ≈ X.'],
    ['**التعدي:** تركيب تقابلين تقابل.', 'Transitive: if X ≈ Y and Y ≈ Z, there are bijections f : X → Y and g : Y → Z.\nThen g ∘ f : X → Z is a bijection, so X ≈ Z.'],
    [null, 'Therefore ≈ is an equivalence relation on P(A).'])],
  '1.e5': [ST(
    ['`C ≈ A` يعني نفس عدد العناصر.', '(1) |C| = |A| = 2.'],
    ['`D ≈ B` تعطيك `|D| = 3`، وبعدها قاعدة الاتحاد.', '(2) |D| = |B| = 3, and |D ∪ B| = |D| + |B| − |D ∩ B|:\n5 = 3 + 3 − |D ∩ B|, so |D ∩ B| = 1.'])],
  '1.e6': [ST(
    ['الجواب: صح. والسبب: `A` جزء من `A ∪ {x}`.', 'True. A ⊆ A ∪ {x}, and A is infinite.'],
    ['لو كانت `A ∪ {x}` منتهية، كانت كل مجموعة جزئية منها منتهية.', 'If A ∪ {x} were finite, its subset A would be finite, a contradiction.\nSo A ∪ {x} is infinite.'])],

  /* ---------- lesson 2 ---------- */
  '2.e1': [ST(
    ['تبني تقابل بين المجموعتين: كل عدد صحيح يروح لضعفه.', 'Define f : ℤ → E by f(n) = 2n. If n ∈ ℤ, then 2n is even, so f(n) ∈ E.'],
    ['**التباين:** من تساوي الصورتين.', 'One-to-one: if f(a) = f(b), then 2a = 2b, so a = b.'],
    ['**الشمول:** تكتب عنصر `E` بتعريفه `2k`.', 'Onto: let m ∈ E. Then m = 2k for some k ∈ ℤ. Choose n = k ∈ ℤ. Then f(n) = 2k = m.'],
    ['التقابل يعني نفس الحجم.', 'So f is bijective, and |E| = |ℤ|.'])],
  '2.e2': [ST(
    ['تبني الدالة، وتتأكد إن الصورة داخل `ℕ`.', 'Define f : ℤ⁻ → ℕ by f(z) = −z. If z ∈ ℤ⁻, then z < 0, so −z ∈ ℕ.'],
    ['نموذج `1446` طلب «دالة» بعد، فتكتبها.', 'Mapping: if z = w, then −z = −w, so f(z) = f(w).'],
    ['**التباين:**', 'One-to-one: if f(z) = f(w), then −z = −w, so z = w.'],
    ['**الشمول:** تختار `z = −n`، وتقول ليش هو في `ℤ⁻`.', 'Onto: let n ∈ ℕ. Choose z = −n. Since n > 0, z < 0, so z ∈ ℤ⁻, and f(z) = n.'],
    ['تختم بالحجم.', 'So f is a bijection, and |ℤ⁻| = |ℕ|.'])],
  '2.e3': [ST(
    ['الدالة من `A` إلى `ℕ`: كل `1/n` يروح لـ `n`. ونموذج `1446` كتبها كذا.', 'Define f : A → ℕ by f(1/n) = n.'],
    ['«`well-defined`»: العنصر الواحد له صورة وحدة، حتى لو انكتب بشكلين.', 'Well-defined: if 1/n = 1/m, then n = m, so f(1/n) = f(1/m).'],
    ['**التباين:**', 'One-to-one: if f(1/n) = f(1/m), then n = m, so 1/n = 1/m.'],
    ['**الشمول:**', 'Onto: let n ∈ ℕ. Choose x = 1/n. Then x ∈ A and f(x) = n.'],
    ['نفس حجم `ℕ` يعني `denumerable`، وكل `denumerable` معدودة.', 'So f is a bijection, |A| = |ℕ|, and A is countable.'])],
  '2.e4': [ST(
    ['منتهية **أو** نفس حجم `ℕ`. لا تنسى المنتهية.', 'A set A is countable if A is finite or denumerable (|A| = |ℕ|).'])],
  '2.e5': [ST(
    ['الجواب: خطأ. والمثال المضاد مجموعة منتهية.', 'False. A = {1} is finite, so it is countable, but it is not infinite.'],
    ['المعدودة منتهية **أو** `denumerable`.', null])],
  '2.e6': [ST(
    ['الجواب: صح. `A ≈ ℕ` هي تعريف `denumerable`.', 'True. If A ≈ ℕ, then A is denumerable, and every denumerable set is countable.'])],

  /* ---------- lesson 3 ---------- */
  '3.e1': [ST(
    ['الجواب: صح. تقسمها حالتين: الجزئية منتهية أو لا نهائية.', 'True. Let A be countable and B ⊆ A. If B is finite, B is countable.'],
    ['ولو لا نهائية، تستخدم النظرية.', 'If B is infinite, then A is infinite, so A is denumerable, and B is an infinite subset of A.\nHence B is denumerable, and so countable.'])],

  /* ---------- lesson 4 ---------- */
  '4.e1': [ST(
    ['تبدأ بالتناقض، وتقول ليش فيه تقابل: لا نهائية ومعدودة، فهي `denumerable`.', 'Assume, to the contrary, that (0, 1) is countable. Since (0, 1) is infinite, it is denumerable,\nso there is a bijective function f : ℕ → (0, 1).'],
    ['تكتب القائمة بالخانات. الكتابة اللي تنتهي بـ `9` متكررة ممنوعة، عشان كل عدد له كتابة وحدة.', 'For each n ∈ ℕ, write f(n) = 0.aₙ₁aₙ₂aₙ₃… (the expansion that does not end in repeated 9s).'],
    ['تبني `b` من خانات القطر، بالرقمين `4` و `5`.', 'Define b = 0.b₁b₂b₃…, where bᵢ = 4 if aᵢᵢ = 5, and bᵢ = 5 if aᵢᵢ ≠ 5.'],
    ['`b` داخل `(0, 1)`، ويختلف عن كل عدد في القائمة.', 'Then b ∈ (0, 1), and b ≠ f(n) for every n ∈ ℕ, since b and f(n) differ in the n-th digit.'],
    ['تختم بالتناقض.', 'So f is not onto, a contradiction. Hence (0, 1) is uncountable.'])],
  '4.e2': [ST(
    ['مو معدودة. ولو بغيت تفصّل: لا نهائية ومو مكافئة لـ `ℕ`.', 'A set is uncountable if it is not countable,\nthat is, it is infinite and not equivalent to ℕ (not denumerable).'])],
  '4.e3': [ST(
    ['المعدودة اللا نهائية يعني `denumerable`: `ℕ` أو `ℤ` أو `ℚ`.', 'ℕ is countably infinite (denumerable),'],
    ['وغير المعدودة: `ℝ` أو `(0, 1)`.', 'and ℝ is uncountable.'])],
  '4.e4': [ST(
    ['تحتاج وحدة معدودة ووحدة غير معدودة، والثنتين لا نهائيتين.', 'ℕ and ℝ are both infinite.'],
    ['وتقول ليش ما فيه تقابل.', 'ℕ is denumerable and ℝ is uncountable, so there is no bijection from ℕ to ℝ,\nand ℕ and ℝ are not equivalent.'])],
  '4.e5': [ST(
    ['الجواب: خطأ. المثال المضاد: لا نهائيتين بحجمين مختلفين.', 'False. ℕ and ℝ are infinite, but ℕ is denumerable and ℝ is uncountable,\nso ℕ and ℝ are not equivalent.'])],

  /* ---------- lesson 5 ---------- */
  '5.e1': [ST(
    ['حالة المجموعة الخالية لحالها.', 'If S = ∅, then |S| = 0 < 1 = |P(S)|. Let S ≠ ∅.'],
    ['**الجزء الأول:** `≤` بدالة متباينة.', 'f : S → P(S), f(x) = {x} is one-to-one: if {x₁} = {x₂}, then x₁ = x₂. So |S| ≤ |P(S)|.'],
    ['**الجزء الثاني:** تفترض تقابل، وتبني المجموعة اللي تفوته.', 'Assume, to the contrary, that g : S → P(S) is bijective. Let A = {x ∈ S : x ∉ g(x)}. Then A ⊆ S.'],
    ['`g` شاملة، فـ `A` صورة لعنصر `y`.', 'Since g is onto, A = g(y) for some y ∈ S.'],
    ['الحالتين تعطي تناقض.', 'If y ∈ A, then y ∉ g(y) = A. If y ∉ A, then y ∈ g(y) = A. Both are impossible.'],
    ['تختم: `≤` وما فيه تقابل، يعني `<`.', 'So there is no bijection from S to P(S), and |S| < |P(S)|.'])]
};

C.EXAMS = [
  { t: 'برهن إن `|A| = |B|`: ابنِ تقابل', L: 2, hot: 'متوقع في النهائي',
    fr: 'جا `3` مرات: نهائي `1447` السؤال `5(iv)` بدرجتين، ونهائي `1446` بـ `4`، وميد `2` `1446` بـ `4`. ونفس الأسئلة في درس التقابل في الفصل `10`.',
    tpl: [ST(
      ['تعرّف الدالة، وتبيّن إن صورتها داخل المجال المقابل.', 'Define f : A → B by f(x) = … . If x ∈ A, then f(x) ∈ B, because … .'],
      ['التباين من تساوي الصور، والشمول بعنصر عام تكتبه بتعريفه.', 'One-to-one: let f(x₁) = f(x₂). Then … , so x₁ = x₂.\nOnto: let y ∈ B. Choose x = … . Then x ∈ A and f(x) = y.'],
      ['تختم بالحجم. ولو السؤال «`countable`»، زد إن `denumerable` معدودة.', 'So f is bijective, and |A| = |B|.'])],
    ids: ['2.e1', '2.e2', '2.e3'] },
  { t: 'أمثلة: معدودة لا نهائية، وغير معدودة', L: 4, hot: 'متوقع في النهائي',
    fr: 'جا `3` مرات بدرجة: نهائي `1447` السؤال `1(v)`، وميد `2` `1446` و `1445`.',
    tpl: [ST(['أمثلة جاهزة تكفي كل سؤال من هالنوع.', 'Countably infinite (denumerable): ℕ, ℤ, ℚ, E.\nUncountable: ℝ, (0, 1), the irrational numbers.\nTwo infinite sets that are not equivalent: ℕ and ℝ.'])],
    ids: ['4.e3', '4.e4'] },
  { t: 'تعاريف: متكافئتين، ومعدودة، وغير معدودة', L: 2,
    fr: 'جات `4` مرات: «متكافئتين» في نهائيي `1445` بدرجتين، و «معدودة» في نهائي `1446`، و «غير معدودة» في ميد `2` `1445`.',
    tpl: [ST([null, 'Equivalent: there is a bijective function from A to B.\nDenumerable: |A| = |ℕ|.\nCountable: finite or denumerable.\nUncountable: not countable.'])],
    ids: ['1.e1', '2.e4', '4.e2'] },
  { t: 'البرهان القطري: `(0, 1)` غير معدودة', L: 4,
    fr: 'جا في نهائيي `1445` الفصلين، بـ `3` درجات كل مرة.',
    tpl: [ST(['خمس خطوات: تناقض، وقائمة، و `b` من القطر، و `b` مو في القائمة، وتناقض.', 'Assume (0, 1) is countable: there is a bijection f : ℕ → (0, 1), f(n) = 0.aₙ₁aₙ₂… .\nb = 0.b₁b₂…, bᵢ = 4 if aᵢᵢ = 5, else bᵢ = 5. Then b ≠ f(n) for every n, so f is not onto.'])],
    ids: ['4.e1'] },
  { t: 'فراغات المجموعات المنتهية', L: 1,
    fr: 'جات في نهائيي `1445` الفصلين، نص درجة لكل فراغ.',
    tpl: [ST(['المتكافئتين المنتهيتين لهم نفس العدد، وبعدها قاعدة الاتحاد.', 'C ≈ A ⟹ |C| = |A|.\n|D ∪ B| = |D| + |B| − |D ∩ B|.'])],
    ids: ['1.e5'] },
  { t: 'مثال مجموعتين متكافئتين، مع السبب', L: 1,
    fr: 'جا في ميد `2` `1445` الفصلين، بدرجة وبدرجتين. وموجود في درس التقابل في الفصل `10`.',
    tpl: [ST(['أصغر مثال: عنصر لعنصر، وتقول ليش دالة وليش تقابل.', 'D = {2}, B = {1}, f(2) = 1: every element of D has one image (mapping),\nand every element of B is the image of exactly one element (bijection).'])],
    ids: ['1.e2', '1.e3'] },
  { t: 'نظرية كانتور: `|S| < |P(S)|`', L: 5,
    fr: 'جا في نهائي `1446` الفصل الثاني بـ `3` درجات.',
    tpl: [ST(['جزئين: `x ↦ {x}` متباينة، بعدين ما فيه تقابل.', 'f(x) = {x} is one-to-one, so |S| ≤ |P(S)|.\nIf g : S → P(S) is bijective, A = {x ∈ S : x ∉ g(x)} = g(y) gives a contradiction for y ∈ A and for y ∉ A.'])],
    ids: ['5.e1'] },
  { t: 'صح أو خطأ', L: 2,
    fr: 'خمس عبارات في نهائي `1443`، جزء من سؤال بـ `8` درجات.',
    tpl: [ST(['الصحيحة تبرهنها بسطر، والخاطئة تنفيها بمثال مضاد: مجموعة منتهية، أو `ℕ` و `ℝ`.', null])],
    ids: ['2.e5', '2.e6', '1.e6', '3.e1', '4.e5'] },
  { t: '`≈` علاقة تكافؤ', L: 1,
    fr: 'جا في ميد `2` `1445` بدرجتين. وموجود في آخر درس في الفصل `10`.',
    tpl: [ST(['ثلاث أسطر: المحايدة، والمعكوس، والتركيب.', 'Reflexive: i_A.  Symmetric: f⁻¹.  Transitive: g ∘ f.'])],
    ids: ['1.e4'] }
];

/* practice items left in the lessons (exercises and plan exercises), written the same way */
Object.assign(C.SOLS, {
  '0.t1': [ST(
    ['تحل `2n − 1 = 15`.', '2n − 1 = 15  ⟹  2n = 16  ⟹  n = 8.'],
    ['وتعوّض `n = 1`.', 'f(1) = 2 · 1 − 1 = 1.'],
    ['`f(1) = 1` أول فردي موجب. لهذا الدالة `2n − 1` مو `2n + 1`: `ℕ` يبدأ من `1`.', null])],
  '0.t2': [ST(
    ['الطرف اليسار `0` يروح لـ `3`، فـ `k = 3`.', 'f(0) = 3, so k = 3.'],
    ['الميل: طول الثانية على طول الأولى.', 'm = (9 − 3)/(2 − 0) = 3.'],
    ['تتأكد من الطرف الثاني.', 'f(x) = 3x + 3, and f(2) = 9.'])],
  '1.k1': [ST(
    ['تحسب كل مجموعة بالتعويض في `A = {−5, …, 5}`.', 'A₁ = {−3, −2, 2, 3},  A₂ = {−5, −4, −3, 5},  A₃ = {−2, −1, 0, 1, 2, 3},\nA₄ = {−1, 0, 1},  A₅ = {−4, 0, 4}.'],
    ['المنتهيتين متكافئتين لما يكون عدد عناصرهم واحد.', '|A₁| = |A₂| = 4,  |A₃| = 6,  |A₄| = |A₅| = 3.'],
    ['الأصناف: كل صنف فيه المجموعات اللي لها نفس العدد.', '[A₁] = {A₁, A₂},  [A₃] = {A₃},  [A₄] = {A₄, A₅}.'])],
  '2.t1': [ST(
    ['تعرّف الدالة، وتبيّن إن الصورة فردية موجبة. `2n − 1` مو `2n + 1`، لأن `f(1)` لازم يطلع `1`.', 'Define f : ℕ → O⁺ by f(n) = 2n − 1. If n ∈ ℕ, then 2n − 1 is odd and positive.'],
    ['**التباين:**', 'One-to-one: if 2n₁ − 1 = 2n₂ − 1, then n₁ = n₂.'],
    ['**الشمول:** عنصر `O⁺` بتعريفه `2k − 1`.', 'Onto: let m ∈ O⁺. Then m = 2k − 1 for some k ∈ ℕ. Choose n = k.'],
    [null, 'Then f(n) = 2k − 1 = m. So f is bijective, and O⁺ is denumerable.'])],
  '2.t2': [ST(
    ['`ℕ` يبدأ من `1`، و `1` لازم يروح لـ `6`، فالدالة `n + 5`.', 'Define f : ℕ → A by f(n) = n + 5. If n ∈ ℕ, then n ≥ 1, so f(n) ≥ 6.'],
    [null, 'One-to-one: if f(n₁) = f(n₂), then n₁ + 5 = n₂ + 5, so n₁ = n₂.'],
    ['**الشمول:** تحل `n + 5 = m`، وتقول ليش `n ∈ ℕ`.', 'Onto: let m ∈ A. Choose n = m − 5. Since m ≥ 6, n ≥ 1, so n ∈ ℕ, and f(n) = m.'],
    [null, 'So f is bijective, and A is denumerable.'])],
  '2.k5': [ST(
    ['الفكرة: الصغيرة تبقى مكانها، والكبيرة تتزحزح خطوة وتقفز فوق `2`.', 'Define f : ℤ → ℤ − {2} by f(n) = n if n ≤ 1, and f(n) = n + 1 if n ≥ 2.'],
    ['الصورة ما تطلع `2` أبد.', 'If n ≤ 1, then f(n) ≤ 1; if n ≥ 2, then f(n) ≥ 3. So f(n) ≠ 2, and f(n) ∈ ℤ − {2}.'],
    ['**التباين:** صور الحالتين ما تتلاقى، فالعددين من نفس الحالة.', 'One-to-one: let f(n₁) = f(n₂). If this value is ≤ 1, then n₁ = f(n₁) = f(n₂) = n₂.\nIf it is ≥ 3, then n₁ + 1 = n₂ + 1, so n₁ = n₂.'],
    ['**الشمول:** حالتين.', 'Onto: let m ∈ ℤ − {2}. If m ≤ 1, choose n = m; then f(n) = m.\nIf m ≥ 3, choose n = m − 1 ≥ 2; then f(n) = (m − 1) + 1 = m.'],
    [null, 'So f is bijective, and |ℤ| = |ℤ − {2}|.'])],
  '2.k6': [ST(
    ['أول شي: الصورة ما تساوي `2`، عشان تكون داخل المجال المقابل.', 'If x ∈ ℝ − {1} and 2x/(x − 1) = 2, then 2x = 2x − 2, so 0 = −2, impossible.\nSo f(x) ∈ ℝ − {2}.'],
    ['**التباين:** تضرب في المقامين.', 'One-to-one: if 2a/(a − 1) = 2b/(b − 1), then 2ab − 2a = 2ab − 2b, so a = b.'],
    ['**الشمول:** تحل `y = 2x/(x − 1)` لـ `x`، وتبيّن إن `x ≠ 1`.', 'Onto: let y ∈ ℝ − {2}. Choose x = y/(y − 2), defined since y ≠ 2.\nIf x = 1, then y = y − 2, impossible; so x ∈ ℝ − {1}.'],
    ['تعوّض وتتحقق.', 'f(x) = (2y/(y − 2)) / (y/(y − 2) − 1) = 2y/(y − (y − 2)) = 2y/2 = y.'],
    ['`(b)`: التقابل يعطي نفس الحجم.', '(b) f is a bijection from ℝ − {1} to ℝ − {2}, so |ℝ − {1}| = |ℝ − {2}|.'])],
  '3.k10': [ST(
    ['تقسم `A × B` لجزئين منفصلين.', 'A × B = (A × {x}) ∪ (A × {y}), and these two sets are disjoint, since x ≠ y.'],
    ['كل جزء `denumerable`: تقابل من `A`.', 'g : A → A × {x}, g(a) = (a, x) is a bijection, so A × {x} is denumerable.\nSimilarly, A × {y} is denumerable.'],
    ['اتحاد مجموعتين `denumerable` منفصلتين `denumerable` (تمرين `11.3`).', 'By Exercise 11.3, A × B is denumerable.'],
    ['أو بالقائمة: `(a₁, x), (a₁, y), (a₂, x), (a₂, y), …`.', null])],
  '3.k14': [ST(
    ['تشوف إن `S` جزء من مجموعة `denumerable`.', 'S ⊆ ℕ × ℕ, and ℕ × ℕ is denumerable.'],
    ['وتبيّن إنها لا نهائية. هذا الشرط اللي ينساه الكل.', 'S is infinite, since (1, b) ∈ S for every b ≥ 2.'],
    ['وتطبق النظرية.', 'Every infinite subset of a denumerable set is denumerable. Hence S is denumerable.'])],
  '3.k18': [ST(
    ['تجربة: `f(3, 2) = 2² · 3 = 12`. و `40 = 2³ · 5`، فـ `m − 1 = 3` و `2n − 1 = 5`.', 'f(3, 2) = 12;  40 = 2³ · 5 = f(4, 3).'],
    ['**الشمول:** كل عدد طبيعي قوة لـ `2` ضرب عدد فردي.', 'Onto: let k ∈ ℕ. Write k = 2ʳ · q, where r ≥ 0 and q is odd.\nThen q = 2n − 1 for some n ∈ ℕ, and k = f(r + 1, n).'],
    ['**التباين:** لو اختلفت القوتين يطلع زوجي يساوي فردي.', 'One-to-one: let 2ᵐ⁻¹(2n − 1) = 2ᵖ⁻¹(2q − 1). If m > p, then 2ᵐ⁻ᵖ(2n − 1) = 2q − 1: even = odd, impossible.\nIn the same way m < p is impossible. So m = p, then 2n − 1 = 2q − 1, and n = q.'],
    ['`(b)`: التقابل يعطي نفس الحجم.', '(b) f is a bijection, so |ℕ × ℕ| = |ℕ|, and ℕ × ℕ is denumerable.'])],
  '4.k20': [ST(
    ['تبدأ بالتناقض.', 'Assume, to the contrary, that the set I of irrational numbers is countable.'],
    ['`ℚ` معدودة، و `ℝ` اتحادهم.', 'ℚ is denumerable, so ℝ = ℚ ∪ I is a union of two countable sets.'],
    ['اتحاد معدودتين معدود.', 'So ℝ is countable.'],
    ['تناقض مع إن `ℝ` غير معدودة.', 'This contradicts the fact that ℝ is uncountable. Hence I is uncountable.'])],
  '4.k23': [ST(
    ['`(a)` الصورة داخل `(0, 2)`، والتباين، والشمول.', '(a) If 0 < x < 1, then 0 < 2x < 2, so f(x) ∈ (0, 2).\nOne-to-one: if 2x₁ = 2x₂, then x₁ = x₂.\nOnto: let y ∈ (0, 2). Choose x = y/2. Then 0 < x < 1 and f(x) = y.'],
    ['`(b)` التقابل يعطي نفس الحجم.', '(b) f is a bijection from (0, 1) to (0, 2), so |(0, 1)| = |(0, 2)|.'],
    ['`(c)` الخط اللي يودي `0` لـ `a` و `1` لـ `b`، ونفس البرهان.', '(c) Define g : (0, 1) → (a, b) by g(x) = a + (b − a)x. If 0 < x < 1, then a < g(x) < b.\nOne-to-one: if g(x₁) = g(x₂), then (b − a)x₁ = (b − a)x₂, and b − a ≠ 0, so x₁ = x₂.\nOnto: let y ∈ (a, b). Choose x = (y − a)/(b − a). Then 0 < x < 1 and g(x) = y.\nSo |(0, 1)| = |(a, b)|.'])],
  '4.k25': [ST(
    ['`(b)` التباين: تضرب في المقامين وتحلل.', '(b) If g(a) = g(b), then a(1 − b²) = b(1 − a²), so a − b + ab(a − b) = 0, that is, (a − b)(1 + ab) = 0.\nSince |a| < 1 and |b| < 1, |ab| < 1, so 1 + ab > 0. Hence a = b.'],
    ['`(a)` الشمول: تحل `g(x) = r` كمعادلة من الدرجة الثانية، وتاخذ الجذر اللي داخل `(−1, 1)`.', '(a) Let r ∈ ℝ. If r = 0, take x = 0. If r ≠ 0, take x = (−1 + √(1 + 4r²))/(2r), a root of rx² + x − r = 0.\nSince √(1 + 4r²) < 1 + 2|r|, |x| < 1, and rx² + x − r = 0 gives g(x) = r.'],
    ['`(c)` الخلاصة.', '(c) g is bijective, so |(−1, 1)| = |ℝ|.'])],
  '4.k29': [ST(
    ['الجواب: نفس الحجم. والدالة خط يودي `0` لـ `1` و `1` لـ `3`.', 'They have the same cardinality. Define f : [0, 1] → [1, 3] by f(x) = 2x + 1.'],
    ['الصورة داخل `[1, 3]`.', 'If 0 ≤ x ≤ 1, then 1 ≤ 2x + 1 ≤ 3, so f(x) ∈ [1, 3].'],
    ['**التباين:**', 'One-to-one: if 2x₁ + 1 = 2x₂ + 1, then x₁ = x₂.'],
    ['**الشمول:** تحل `2x + 1 = y`، وتبيّن إن `x ∈ [0, 1]`.', 'Onto: let y ∈ [1, 3]. Choose x = (y − 1)/2. Since 1 ≤ y ≤ 3, 0 ≤ x ≤ 1, and f(x) = y.'],
    [null, 'So f is bijective, and |[0, 1]| = |[1, 3]|.'])],
  '5.k26': [ST(
    ['`(a)` خطأ: كانتور يعطي مجموعة أكبر من `ℝ`.', '(a) False. A = P(ℝ) is uncountable, but |ℝ| < |P(ℝ)| (Cantor), so |A| ≠ |ℝ|.'],
    ['`(b)` خطأ: `ℚ` معدودة و `ℝ` لا.', '(b) False. ℚ is denumerable and ℝ is uncountable, so there is no bijection from ℚ to ℝ.'],
    ['`(c)` صحيحة: النظرية على `B ⊆ C`.', '(c) True. B ⊆ C and C is denumerable. B is infinite, since A ⊆ B and A is infinite.\nSo B is an infinite subset of a denumerable set, and B is denumerable.'],
    ['`(d)` صحيحة: تقابل من `ℕ`.', '(d) True. f : ℕ → S, f(n) = √2/n is onto by the definition of S,\nand one-to-one: if √2/n = √2/m, then n = m.'],
    ['`(e)` صحيحة: مثال.', '(e) True. Each n√2 (n ∈ ℕ) is irrational: if n√2 were rational, then √2 = (n√2)/n would be rational.\nSo {n√2 : n ∈ ℕ} is a denumerable subset of the irrational numbers (n ↦ n√2 is a bijection).'],
    ['`(f)` خطأ: مثال مضاد `ℝ`.', '(f) False. ℝ is infinite. If ℝ ⊆ D with D denumerable, then ℝ would be countable, which it is not.'],
    ['`(g)` خطأ: المتباينة تعطي `≤` بس.', '(g) False. i : ℕ → ℝ, i(n) = n is injective, but |ℕ| ≠ |ℝ|.'])],
  '5.k27': [ST(
    ['`B` مو خالية، فتثبّت عنصر منها.', 'Since B is nonempty, choose an element b₀ ∈ B.'],
    ['دالة **من** `A`، لأن `|A| ≤ |A × B|` تحتاج متباينة من `A` إلى `A × B`.', 'Define f : A → A × B by f(a) = (a, b₀).'],
    ['**التباين:** زوجين متساويين يعني أول عنصرين متساويين.', 'If f(a₁) = f(a₂), then (a₁, b₀) = (a₂, b₀), so a₁ = a₂.'],
    [null, 'So f is one-to-one, and |A| ≤ |A × B|.'])],
  '5.k28': [ST(
    ['الجواب: خطأ. تحتاج مثال مضاد: `A` معدودة و `|A| < |B|`، و `B` معدودة بعد.', 'False. Let A = {1} and B = {1, 2}.'],
    ['تتحقق من الشروط.', 'A is finite, so A is countable, and |A| = 1 < 2 = |B|.'],
    ['والنتيجة ما تصح.', 'But B is finite, so B is countable, not uncountable.'])]
});
}
