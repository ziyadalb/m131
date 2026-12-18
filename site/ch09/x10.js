'use strict';
{
/* Chapter 10 exam track: EXAMS (past exam questions grouped by type, most frequent first, the page #c10-exams)
   and SOLS (solutions written as in the exam, with the reason for each line), keyed by item uid (lesson.id).
   Each value replaces the item's sol; for an item that is a lone self part it replaces the part's model instead.
   ST(['Arabic reason', 'English line you write'], ...). Arabic strings: numbers, letters and symbols in backticks. */
const A = a => ({ a }), E = e => ({ e }), ST = (...st) => ({ st });
const C = window.CH10;

C.SOLS = {
  /* ---------- lesson 1 ---------- */
  '1.e1': [ST(
    ['«دالة» معناها: نفس المدخل يعطي نفس المخرج. فتبدأ بعنصرين متساويين.', 'If x, y ∈ ℝ such that x = y, then 2x = 2y'],
    ['وتوصل لتساوي الصورتين.', 'and hence f(x) = f(y).'],
    ['الجملة الأخيرة لها درجة.', 'So, f is a function.'],
    ['هذا نموذج إجابة نهائي `1447` بالضبط. انتبه: هنا تبدأ من `x = y`، وفي المتباينة تبدأ من `f(x) = f(y)`.', null])],
  '1.e2': [ST(
    ['الفراغ رمز: نفس المدخل يعطي نفس المخرج، فالسهم من اليسار لليمين.', 'x = y ⟹ f(x) = f(y)'],
    ['احفظ الفرق: «دالة» `⟹`، و «متباينة» `⟸`.', null])],
  '1.e3': [ST(
    ['تكرر أربع مرات. تكتب الشروط كلها: نفس المجال، ونفس المجال المقابل، ونفس الصورة لكل عنصر.', 'Two functions f : A → B and g : A → B are equal, written f = g,\nif f(a) = g(a) for all a ∈ A.'],
    ['لو بغيت تشرح: القاعدتين ممكن يختلفون في الشكل ويكونون نفس الدالة.', '(Same domain, same codomain, and the same image for every element.)'])],
  '1.e4': [ST(
    ['كل العناصر تروح لعنصر واحد `b₀`.', 'f : A → B is constant if there is b₀ ∈ B such that f(a) = b₀ for all a ∈ A,\nthat is, f(A) = {b₀}.'])],
  '1.e5': [ST(
    ['أسهل مثال: قاعدة ما فيها `x`.', 'f : ℝ → ℝ defined by f(x) = 5 for all x ∈ ℝ.'],
    ['وتكتب ليش هي ثابتة.', 'Every x ∈ ℝ has the same image 5, so f(ℝ) = {5} and f is constant.'])],

  /* ---------- lesson 2 ---------- */
  '2.e1': [ST(
    ['احتواء: تاخذ عنصر عام من اليسار، وتفك معناه.', 'Let y ∈ f(C) − f(D). Then y ∈ f(C) and y ∉ f(D).'],
    ['معنى `y ∈ f(C)`: له أصل في `C`. سمّه `x`.', 'Since y ∈ f(C), y = f(x) for some x ∈ C.'],
    ['تثبت إن `x ∉ D` بالتناقض.', 'If x ∈ D, then y = f(x) ∈ f(D), a contradiction. So x ∉ D.'],
    ['صار `x` في `C − D`، فصورته في `f(C − D)`.', 'Hence x ∈ C − D, and y = f(x) ∈ f(C − D).'],
    [null, 'Therefore f(C) − f(D) ⊆ f(C − D).'])],
  '2.e2': [ST(
    ['الصورة: تعوّض كل عنصر.', 'f(1) = 2, f(2) = 4 and hence f({1, 2}) = {2, 4}.'],
    ['الصورة العكسية: تحل `f(x) = 0`. ونموذج النهائي كتبها كذا:', 'y = f(x) = 2x implies f⁻¹(y) = x = y/2. So, f⁻¹(0) = 0.'],
    ['وبالمجموعات: `f⁻¹({0}) = {x ∈ ℝ : 2x = 0} = {0}`.', null])],
  '2.e3': [ST(
    ['الدالة متناقصة (`−2x`)، فالأطراف تنقلب: `f(1) = −1` و `f(4) = −7`.', 'f(1) = 1 − 2 = −1 and f(4) = 1 − 8 = −7.'],
    ['القوس يمشي مع طرفه: `1` مفتوح فـ `−1` مفتوح، و `4` مقفل فـ `−7` مقفل. وتكتب الفترة من الصغير للكبير.', 'For 1 < x ≤ 4: −8 ≤ −2x < −2, so −7 ≤ 1 − 2x < −1.\nf((1, 4]) = [−7, −1).'],
    ['الصورة العكسية: تحل المتباينة، وتقلب الاتجاه لما تقسم على `−2`.', 'f⁻¹([2, 5]) = {x : 2 ≤ 1 − 2x ≤ 5} = {x : 1 ≤ −2x ≤ 4} = {x : −2 ≤ x ≤ −1/2} = [−2, −1/2].'])],
  '2.e4': [ST(
    ['تفرض الاحتواء، وتاخذ عنصر عام من `f(A)`.', 'Assume A ⊆ B, and let y ∈ f(A).'],
    ['معنى `y ∈ f(A)`: له أصل في `A`.', 'Then y = f(x) for some x ∈ A.'],
    ['هنا تستخدم الفرض.', 'Since A ⊆ B, x ∈ B.'],
    [null, 'So y = f(x) ∈ f(B). Hence f(A) ⊆ f(B).'])],
  '2.e5': [ST(
    ['تحتاج دالة **مو متباينة**: عنصرين لهم نفس الصورة، وكل واحد في مجموعة.', 'Let f : {1, 2} → {b} with f(1) = f(2) = b, A = {1} and B = {2}.'],
    ['تحسب الطرفين.', 'Then A ∩ B = ∅, so f(A ∩ B) = ∅.\nBut f(A) ∩ f(B) = {b} ∩ {b} = {b}.'],
    [null, 'So f(A ∩ B) ≠ f(A) ∩ f(B).'])],
  '2.e6': [ST(
    ['الصورة تحافظ على الاتحاد.', 'f(A ∪ B) = f(A) ∪ f(B)'],
    ['الاحتواء ينتقل للصور. والعكس غلط: الدالة الثابتة مثال.', 'C ⊆ D ⟹ f(C) ⊆ f(D)'],
    ['الصورة العكسية للمجال المقابل كله هي المجال كله.', 'f⁻¹(A) = B, so |f⁻¹(A)| = |B| = 3.'])],

  /* ---------- lesson 3 ---------- */
  '3.e1': [ST(
    ['«متباينة»: تبدأ من تساوي الصورتين.', 'Assume that f(a) = f(b), where a, b ∈ ℝ.'],
    ['تعوّض القاعدة.', 'Then 2a + 7 = 2b + 7.'],
    ['تحل لين توصل `a = b`.', 'So 2a = 2b, and a = b.'],
    [null, 'Hence f is one-to-one.'])],
  '3.e2': [ST(
    ['متباينة: من تساوي الصور تطلع تساوي العناصر، فالسهم من اليمين لليسار.', 'x = y ⟸ f(x) = f(y)'])],
  '3.e3': [ST(
    ['كل عنصر له صورة خاصة فيه، فعدد الصور يساوي عدد العناصر.', '|A| = |f(A)|'],
    [null, '|f(A)| = |A| = 2.'])],
  '3.e4': [ST(
    ['متباينة: تبدأ من تساوي الصورتين.', 'Assume that g(a) = g(b), where a, b ∈ S. Then {a} = {b}.'],
    ['مجموعتين متساويتين لهم نفس العناصر.', 'Since a ∈ {a} = {b}, a = b.'],
    [null, 'Hence g is one-to-one.'])],

  /* ---------- lesson 4 ---------- */
  '4.e1': [ST(
    ['**التباين:** من تساوي الصورتين.', 'One-to-one: Assume f(a) = f(b), where a, b ∈ ℝ. Then a + 1 = b + 1, so a = b.'],
    ['**الشمول:** عنصر عام `y`، وتحل `x + 1 = y` عشان تلقى `x`.', 'Onto: Let y ∈ ℝ. Choose x = y − 1. Then x ∈ ℝ'],
    ['لازم تتحقق إن صورته `y`.', 'and f(x) = (y − 1) + 1 = y.'],
    [null, 'Therefore f is a bijection.'])],
  '4.e2': [ST(
    ['تبني تقابل بين المجموعتين.', 'Define f : ℤ → E by f(n) = 2n. (f(n) ∈ E, since 2n is even.)'],
    ['**التباين:**', 'One-to-one: If f(a) = f(b), then 2a = 2b, so a = b.'],
    ['**الشمول:** عنصر عام من `E` بصورة `2k`.', 'Onto: Let m ∈ E. Then m = 2k for some k ∈ ℤ. Choose n = k ∈ ℤ. Then f(n) = 2k = m.'],
    ['التقابل يعني نفس العدد.', 'So f is bijective, and |E| = |ℤ|.'])],
  '4.e3': [ST(
    ['تبني الدالة، وتتأكد إن الصورة داخل `ℕ`.', 'Define f : ℤ⁻ → ℕ by f(z) = −z. If z ∈ ℤ⁻, then z < 0, so −z ∈ ℕ.'],
    ['نموذج `1446` طلب «دالة» بعد.', 'Mapping: if z = w, then −z = −w, so f(z) = f(w).'],
    [null, 'One-to-one: if f(z) = f(w), then −z = −w, so z = w.'],
    [null, 'Onto: let n ∈ ℕ. Choose z = −n. Then z ∈ ℤ⁻ and f(z) = n.'],
    [null, 'So f is a bijection, and |ℤ⁻| = |ℕ|.'])],
  '4.e4': [ST(
    ['«`well-defined`»: العنصر الواحد له صورة وحدة، حتى لو انكتب بشكلين.', 'Well-defined: if 1/n = 1/m, then n = m, so f(1/n) = f(1/m).'],
    [null, 'One-to-one: if f(1/n) = f(1/m), then n = m, so 1/n = 1/m.'],
    [null, 'Onto: let n ∈ ℕ. Choose x = 1/n. Then x ∈ A and f(x) = n.'],
    ['«`countable`» يعني له نفس عدد `ℕ`.', 'So f is a bijection, |A| = |ℕ|, and A is countable.'])],
  '4.e5': [ST(
    ['أي مثال صحيح ياخذ الدرجة. أصغر مثال: عنصر واحد يروح لعنصر واحد.', 'D = {2}, B = {1}, f(2) = 1, that is, f = {(2, 1)}.'],
    ['الشروط الثلاثة، كل وحدة بسببها.', 'Mapping: the only element 2 of D has exactly one image, 1.'],
    [null, 'One-to-one: D has one element, so no two distinct elements share an image.'],
    [null, 'Onto: the only element 1 of B is f(2). So f is a bijection.'])],
  '4.e6': [ST(
    ['التعريف: فيه تقابل بينهم.', 'A and B are equivalent, |A| = |B|, if there is a bijection f : A → B.'])],
  '4.e7': [ST(
    ['من `A` لنفسها، وكل عنصر يروح لنفسه.', 'The identity mapping on A is i_A : A → A defined by i_A(x) = x for all x ∈ A.'])],
  '4.e8': [ST(
    [null, 'i_A = {(1, 1), (2, 2), (3, 3)} on A = {1, 2, 3}.'],
    ['أو بقاعدة:', 'Or: i : ℝ → ℝ, i(x) = x for all x ∈ ℝ.'])],

  /* ---------- lesson 5 ---------- */
  '5.e1': [ST(
    ['تسمّي الدوال، وتبدأ من تساوي صورتين تحت `g ∘ f`.', 'Let f : A → B and g : B → C be one-to-one.\nAssume (g ∘ f)(a₁) = (g ∘ f)(a₂), where a₁, a₂ ∈ A.'],
    ['تفك التركيب، وتشيل `g` لأنها متباينة.', 'Then g(f(a₁)) = g(f(a₂)). Since g is one-to-one, f(a₁) = f(a₂).'],
    ['وبعدين تشيل `f`.', 'Since f is one-to-one, a₁ = a₂.'],
    [null, 'Hence g ∘ f is one-to-one.'])],
  '5.e2': [ST(
    ['الشمول: عنصر عام من آخر مجموعة `C`.', 'Let f : A → B and g : B → C be onto, and let c ∈ C.'],
    ['ترجع خطوة خطوة: أصل `c` في `B`، وبعدين أصله في `A`.', 'Since g is onto, there exists b ∈ B such that g(b) = c.\nSince f is onto, there exists a ∈ A such that f(a) = b.'],
    ['تتحقق.', 'Then (g ∘ f)(a) = g(f(a)) = g(b) = c.'],
    [null, 'Hence g ∘ f is onto.'])],
  '5.e3': [ST(
    ['الفكرة: `C` أكبر من `B`، فيبقى في `C` عنصر ما يوصله شي.', 'A = {1}, B = {1}, C = {1, 2}, f(1) = 1 and g(1) = 1.'],
    [null, 'f is onto, since 1 = f(1); g is one-to-one, since B has only one element.'],
    [null, 'g ∘ f = {(1, 1)}, and 2 ∈ C is not an image, so g ∘ f is not onto.'])],

  /* ---------- lesson 6 ---------- */
  '6.e1': [ST(
    ['تبدأ بالقاعدة: `f⁻¹` دالة بالضبط لما `f` تقابل.', 'f⁻¹ is a function iff f is bijective.'],
    ['**التباين:**', 'One-to-one: if f(x) = f(y), then 2x = 2y, so x = y.'],
    ['**الشمول:** تحل `2x = y`.', 'Onto: let y ∈ ℝ. Then x = (1/2)y ∈ ℝ and f(x) = 2 · (1/2)y = y.'],
    [null, 'So f is bijective, and hence f⁻¹ is a function.'])],
  '6.e2': [ST(
    ['متباينة وشاملة مع بعض.', 'bijective'],
    ['لو متباينة بس، فيه عنصر في `B` ما له أصل. ولو شاملة بس، فيه عنصر له أصلين.', null])],
  '6.e3': [ST(
    ['`f` تقابل، فلها عكسية وهي تقابل بعد.', 'Since f is bijective, f⁻¹ : C → B is a bijection.'],
    ['تكتب `g` كتركيب: التركيب يتجمع، و `f⁻¹ ∘ f = i_B`.', 'Then f⁻¹ ∘ (f ∘ g) = (f⁻¹ ∘ f) ∘ g = i_B ∘ g = g.'],
    ['تركيب تقابلين تقابل.', 'So g is a composition of two bijections, f⁻¹ and f ∘ g, and hence g is a bijection.'])],
  '6.e4': [ST(
    ['`f ∘ g` يعني `g` أول، وبعدين `f`.', '(f ∘ g)(1) = f(3) = 1, (f ∘ g)(2) = f(2) = 3, (f ∘ g)(3) = f(1) = 2.'],
    [null, '(g ∘ f)(1) = g(2) = 2, (g ∘ f)(2) = g(3) = 1, (g ∘ f)(3) = g(1) = 3.'],
    ['يكفي عنصر واحد صورته مختلفة.', '(f ∘ g)(1) = 1 ≠ 2 = (g ∘ f)(1), so f ∘ g ≠ g ∘ f.'])],
  '6.e5': [ST(
    ['**الانعكاس:** الدالة المحايدة تقابل.', 'Reflexive: i_A : A → A is a bijection, so A ≈ A.'],
    ['**التناظر:** عكسية التقابل تقابل.', 'Symmetric: if f : A → B is a bijection, then f⁻¹ : B → A is a bijection, so B ≈ A.'],
    ['**التعدي:** تركيب تقابلين تقابل.', 'Transitive: if f : A → B and g : B → C are bijections, then g ∘ f : A → C is a bijection, so A ≈ C.'],
    [null, 'Therefore ≈ is an equivalence relation.'])]
};

C.EXAMS = [
  { t: 'برهن إن `f` متباينة أو تقابل، أو إن `f⁻¹` دالة', L: 4, hot: 'متوقع في النهائي',
    fr: 'جا في نهائي `1447` السؤال `3(ii)`، ونهائي `1446` و `1443`، وميد `2`.',
    tpl: [ST(
      ['التباين: من تساوي الصور.', 'One-to-one: Assume f(a) = f(b), where a, b ∈ ℝ. Then … so a = b.'],
      ['الشمول: عنصر عام، تحل لـ `x`، وتتحقق.', 'Onto: Let y ∈ ℝ. Choose x = … Then x ∈ ℝ and f(x) = … = y.'],
      [null, 'Therefore f is a bijection.'],
      ['ولو السؤال «`f⁻¹` دالة»: نفس البرهان، وتبدأه بالقاعدة.', 'f⁻¹ is a function iff f is bijective.'])],
    ids: ['6.e1', '3.e1', '4.e1', '3.e4'] },
  { t: '`f` دالة، ومتى تتساوى دالتين', L: 1, hot: 'متوقع في النهائي',
    fr: 'برهان «`f` دالة» جا في نهائي `1447` السؤال `3(i)`، وتعريف تساوي دالتين تكرر `4` مرات في ميد `2`.',
    tpl: [ST(['«دالة» تبدأ من `x = y`، و «متباينة» تبدأ من `f(x) = f(y)`.', 'If x, y ∈ ℝ such that x = y, then … and hence f(x) = f(y). So, f is a function.'])],
    ids: ['1.e1', '1.e3', '1.e2'] },
  { t: 'احسب صورة وصورة عكسية', L: 2, hot: 'متوقع في النهائي',
    fr: 'جا في نهائي `1447` السؤال `3(iii)` ونهائي `1443`.',
    tpl: [ST(
      ['الصورة: تعوّض كل عنصر.', 'f({1, 2}) = {f(1), f(2)}'],
      ['الصورة العكسية: تحل `f(x) ∈ D`.', 'f⁻¹(D) = {x ∈ A : f(x) ∈ D}'])],
    ids: ['2.e2', '2.e3'] },
  { t: 'برهن إن `|A| = |B|`: ابنِ تقابل', L: 4, hot: 'متوقع في النهائي',
    fr: 'جا في نهائي `1447` السؤال `5(iv)`، ونهائي `1446`، وميد `2` مرتين.',
    tpl: [ST(
      ['تعرّف الدالة، وبعدين التباين والشمول.', 'Define f : A → B by f(x) = …\nOne-to-one: …\nOnto: …\nSo f is bijective, and |A| = |B|.'])],
    ids: ['4.e2', '4.e3', '4.e4', '4.e5'] },
  { t: 'براهين الصور', L: 2,
    fr: 'جا في نهائي `1446`، وميد `2` مرتين.',
    tpl: [ST(['احتواء: عنصر عام `y` من اليسار، ومعناه `y = f(x)` لعنصر `x`.', 'Let y ∈ f(…). Then y = f(x) for some x ∈ … So y ∈ f(…).'])],
    ids: ['2.e1', '2.e4', '2.e5'] },
  { t: 'التركيب: براهين وأمثلة', L: 5,
    fr: 'جا في ميد `2` أربع مرات.',
    ids: ['5.e1', '5.e2', '5.e3', '6.e3'] },
  { t: 'تعاريف: الثابتة والمحايدة والمجموعات المتكافئة', L: 4,
    fr: 'أسئلة سطر واحد في ميد `2` ونهائي `1445`.',
    ids: ['1.e4', '1.e5', '4.e6', '4.e7', '4.e8'] },
  { t: 'فراغات النهائي', L: 3,
    fr: 'جات في نهائيات `1445` و `1446`، وميد `2`.',
    ids: ['3.e2', '3.e3', '2.e6', '6.e2'] },
  { t: 'التباديل في `Sₙ`', L: 6,
    fr: 'جا في نهائي `1446` جزء من سؤال.',
    ids: ['6.e4'] },
  { t: '`≈` علاقة تكافؤ', L: 6,
    fr: 'جا في ميد `2` `1445`.',
    ids: ['6.e5'] }
];
/* practice items left in the lessons (exercises and plan exercises), written the same way */
Object.assign(C.SOLS, {
  '0.t2': [ST(
    ['تحت الجذر لازم يكون `≥ 0`، و `√0 = 0` مسموح.', 'We need x − 2 ≥ 0, that is, x ≥ 2.'],
    [null, 'The largest domain is [2, ∞).'])],
  '0.t3': [ST(
    ['تعوّض مكان كل `x`.', 'f(0) = 0² − 3 · 0 − 2 = −2'],
    [null, 'f(3) = 9 − 9 − 2 = −2'],
    ['عنصرين مختلفين لهم نفس الصورة: هذا يعني إن `f` **مو متباينة** (الدرس `3`).', null])],
  '0.t4': [ST(
    ['تضرب في المقام.', 'y(x − 3) = x'],
    ['تجمع حدود `x` في جهة.', 'xy − 3y = x,  so xy − x = 3y'],
    ['تطلّع `x` عامل مشترك.', 'x(y − 1) = 3y'],
    ['تقسم، والمقام ما يصير صفر.', 'x = 3y/(y − 1),   y ≠ 1'])],
  '0.t5': [ST(
    ['`<` يعني الطرف برا (قوس دائري)، و `≤` يعني داخل (قوس مربع).', '{x ∈ ℝ : −2 < x ≤ 5} = (−2, 5]'])],
  '1.c6': [ST(
    ['«دالة»: تبدأ من عنصرين متساويين.', 'Let a, b ∈ ℤ such that a = b.'],
    [null, 'Then 3a + 1 = 3b + 1, so f(a) = f(b).'],
    ['وتتأكد إن الصورة داخل المجال المقابل `ℤ`.', 'Also 3a + 1 ∈ ℤ, so f(a) ∈ ℤ.'],
    [null, 'Hence f is a function.'])],
  '1.k2': [ST(
    ['تخلي عنصر من `A` له صورتين، فيبقى عنصر ثاني بلا صورة.', 'R = {(1, a), (1, b), (2, c)}.'],
    ['تشرح ليش مو دالة.', 'R is not a function from A to B: 1 has two images, a and b, and 3 has no image.'])],
  '1.k7': [ST(
    ['لكل `a` تجرب الأربعة أعداد، وتلقى واحد بس يعطي عدد أولي.', '3: 3 + 4 = 7 is prime (9, 25, 63 are not).\n17: 17 + 6 = 23 is prime (21, 39, 77 are not).'],
    [null, '29: 29 + 60 = 89 is prime (33, 35, 51 are not).\n45: 45 + 22 = 67 is prime (49, 51, 105 are not).'],
    ['كل عنصر له صورة وحدة بالضبط.', 'So R = {(3, 4), (17, 6), (29, 60), (45, 22)} is a function from A to B.'])],
  '1.k9': [ST(
    ['تدوّر `x` له صورتين، أو `x` ما له صورة.', '(a) Not a function: x = 0 gives y = ±1, and x = 2 has no y.'],
    [null, '(b) Not a function: x = 0 gives y = ±1/√3, and x = 2 has no y.'],
    ['تحل لـ `b`، والحل وحيد.', '(c) A function: b = (1 − 3a)/5 is a unique rational number.'],
    ['قاعدة صريحة لكل `x`.', '(d) A function: y = 4 − |x − 2| gives exactly one y.'],
    [null, '(e) Not a function: x = 0 gives y = 1 and y = −1.'])],
  '2.c8': [ST(
    ['تعريف الصورة العكسية.', 'x ∈ f⁻¹(E ∪ F) ⟺ f(x) ∈ E ∪ F'],
    ['تعريف الاتحاد.', '⟺ f(x) ∈ E or f(x) ∈ F'],
    ['تعريف الصورة العكسية مرة ثانية.', '⟺ x ∈ f⁻¹(E) or x ∈ f⁻¹(F)'],
    [null, '⟺ x ∈ f⁻¹(E) ∪ f⁻¹(F).'],
    ['سلسلة `⟺` تثبت الاتجاهين مرة وحدة.', 'Hence f⁻¹(E ∪ F) = f⁻¹(E) ∪ f⁻¹(F).'])],
  '2.k10': [ST(
    ['صور الأعداد الصحيحة.', '(a) g(ℤ) = {4n + 1 : n ∈ ℤ}.'],
    ['عناصر `E` بصورة `2k`.', 'g(E) = {g(2k) : k ∈ ℤ} = {8k + 1 : k ∈ ℤ}.'],
    ['الصورة العكسية: تحل `4r + 1 = n` مع `n ∈ ℕ`، فـ `n − 1 ≥ 0`.', '(b) 4r + 1 = n ∈ ℕ ⟺ r = (n − 1)/4, so g⁻¹(ℕ) = {k/4 : k ∈ ℤ, k ≥ 0}.'],
    [null, '4r + 1 = 2m + 1 ⟺ r = m/2, so g⁻¹(D) = {m/2 : m ∈ ℤ}.'])],
  '2.k12': [ST(
    ['`(b)` احتواء: عنصر عام من اليسار.', '(b) Let y ∈ f(C ∩ D). Then y = f(x) for some x ∈ C ∩ D.'],
    ['`x` في `C` وفي `D`، فصورته في الاثنين.', 'Since x ∈ C, y ∈ f(C); since x ∈ D, y ∈ f(D). So y ∈ f(C) ∩ f(D).'],
    [null, 'Hence f(C ∩ D) ⊆ f(C) ∩ f(D).'],
    ['`(f)` سلسلة `⟺` بالتعاريف.', '(f) x ∈ f⁻¹(E − F) ⟺ f(x) ∈ E − F ⟺ f(x) ∈ E and f(x) ∉ F\n⟺ x ∈ f⁻¹(E) and x ∉ f⁻¹(F) ⟺ x ∈ f⁻¹(E) − f⁻¹(F).'],
    [null, 'Hence f⁻¹(E − F) = f⁻¹(E) − f⁻¹(F).'])],
  '3.c3': [ST(
    ['متباينة: تبدأ من تساوي الصورتين.', 'Assume that f(a) = f(b), where a, b ∈ ℤ.'],
    [null, 'Then 3a − 8 = 3b − 8.'],
    [null, 'So 3a = 3b, and hence a = b.'],
    [null, 'Therefore f is one-to-one.'])],
  '3.c8': [ST(
    ['شاملة: عنصر عام من المجال المقابل، والمسودة `2x + 3 = y` تعطيك `x`.', 'Let y ∈ ℝ. Choose x = (y − 3)/2.'],
    ['تتأكد إن `x` داخل المجال.', 'Then x ∈ ℝ, and'],
    ['وتتحقق.', 'f(x) = 2x + 3 = (y − 3) + 3 = y.'],
    [null, 'So f is onto.'])],
  '3.t5': [ST(
    ['عنصرين لهم نفس الصورة، وعنصر في `B` ما يوصله شي.', 'f = {(w, r), (x, r), (y, s), (z, s)}.'],
    [null, 'Not one-to-one: f(w) = f(x) = r but w ≠ x.'],
    [null, 'Not onto: t is not the image of any element.'])],
  '3.t6': [ST(
    ['عنصر عام من المجال المقابل.', 'Let y ∈ ℝ − {0}.'],
    ['المسودة: `1/x = y` يعطي `x = 1/y`.', 'Choose x = 1/y.'],
    ['تتأكد إن `x` في المجال.', 'Then x ∈ ℝ − {0}, since 1/y ≠ 0.'],
    [null, 'f(x) = 1/(1/y) = y. So f is onto.'])],
  '3.k20': [ST(
    ['`(a)` من تساوي الصورتين.', '(a) Assume f(a) = f(b), where a, b ∈ ℤ. Then 2a + 1 = 2b + 1, so 2a = 2b and a = b. Hence f is injective.'],
    ['`(b)` تدوّر عدد ما له أصل: صور `2n + 1` كلها فردية.', '(b) f is not surjective: 2 ∈ ℤ, but 2n + 1 = 2 gives n = 1/2 ∉ ℤ.'])],
  '3.k24': [ST(
    ['`(a)` عنصرين مختلفين لهم نفس الصورة.', '(a) f(0) = 9 and f(−4) = 16 − 16 + 9 = 9, but 0 ≠ −4. So f is not one-to-one.'],
    ['`(b)` تكمّل المربع: أصغر قيمة `5`.', '(b) f(x) = (x + 2)² + 5 ≥ 5 for all x ∈ ℝ. So 0 ∈ ℝ has no preimage, and f is not onto.'])],
  '3.k26': [ST(
    [null, '(a) f(n) = n: one-to-one and onto.'],
    ['`1` ما له أصل لأن `n + 1 ≥ 2`.', '(b) f(n) = n + 1: one-to-one, not onto.'],
    ['تعطي `1, 1, 2, 2, 3, 3, …`', '(c) f(n) = ⌈n/2⌉: onto, not one-to-one, since f(1) = f(2) = 1.'],
    [null, '(d) f(n) = 1: neither one-to-one nor onto.'])],
  '3.k29': [ST(
    ['الاحتواء الأول صحيح لأي دالة.', 'f(C ∩ D) ⊆ f(C) ∩ f(D) holds for every function (Exercise 10.12(b)).'],
    ['الاحتواء الثاني: عنصر من التقاطع، وأصلين بحرفين مختلفين.', 'For ⊇: let y ∈ f(C) ∩ f(D). Then y = f(c) for some c ∈ C, and y = f(d) for some d ∈ D.'],
    ['هنا تستخدم التباين: الأصلين واحد.', 'So f(c) = f(d). Since f is one-to-one, c = d. So c ∈ C ∩ D,'],
    [null, 'and y = f(c) ∈ f(C ∩ D). Hence f(C ∩ D) = f(C) ∩ f(D).'])],
  '4.c4': [ST(
    ['التباين.', 'Assume that f(a) = f(b), where a, b ∈ ℤ. Then 7 − a = 7 − b, so a = b. Thus f is one-to-one.'],
    ['الشمول: المسودة `7 − n = m` تعطي `n = 7 − m`.', 'Let m ∈ ℤ. Choose n = 7 − m.'],
    [null, 'Then n ∈ ℤ and f(n) = 7 − (7 − m) = m. Thus f is onto.'],
    [null, 'Therefore f is bijective.'])],
  '4.c5': [ST(
    ['المسودة: `y(x − 3) = x + 2` تعطي `x(y − 1) = 3y + 2`.', 'Let y ∈ ℝ with y ≠ 1. Choose x = (3y + 2)/(y − 1).'],
    ['لازم تثبت إن `x ≠ 3`، لأن `3` برا المجال.', 'If x = 3, then 3y + 2 = 3y − 3, so 2 = −3, which is impossible. So x ≠ 3.'],
    ['تعوّض وتبسّط.', 'f(x) = ((3y + 2)/(y − 1) + 2) / ((3y + 2)/(y − 1) − 3) = 5y/5 = y.'],
    [null, 'So f is onto.'])],
  '4.t1': [ST(
    [null, 'One-to-one: if 1/a = 1/b, then a = b.'],
    ['`1/x` ما يساوي صفر أبداً.', 'Not onto: 0 ∈ ℝ, but 1/x = 0 has no solution.'])],
  '4.t4': [ST(
    ['التقابل يرتّب `5` عناصر: `5` اختيارات للأول، `4` للثاني، وهكذا.', 'The number of bijections from A to A is 5! = 120.'],
    ['لو `f(1) = 1` ثابت، تبقى `4` عناصر.', 'With f(1) = 1, the other 4 elements are matched in 4! = 24 ways.'])],
  '4.t6': [ST(
    [null, 'No.'],
    ['تجيب صنف ينكتب بشكلين في `ℤ₄`، وصورته تختلف.', 'In ℤ₄, [1] = [5], but g([1]) = [1] and g([5]) = [5], and [1] ≠ [5] in ℤ₆.'],
    [null, 'So g is not well-defined.'])],
  '4.k30': [ST(
    ['المسودة: `7x − 2 = y` تعطي `x = (y + 2)/7`.', 'Scratch: 7x − 2 = y gives x = (y + 2)/7.'],
    ['التباين.', 'One-to-one: assume f(a) = f(b), where a, b ∈ ℝ. Then 7a − 2 = 7b − 2, so 7a = 7b and a = b.'],
    ['الشمول، وتتحقق.', 'Onto: let y ∈ ℝ. Choose x = (y + 2)/7. Then x ∈ ℝ and f(x) = 7 · (y + 2)/7 − 2 = y.'],
    [null, 'Therefore f is bijective.'])],
  '4.k31': [ST(
    ['`(a)` «`well-defined`»: صنف واحد بممثلين لازم ياخذ صورة وحدة.', '(a) Let [a] = [b]. Then 5 | (a − b), so 5 | 2(a − b) = (2a + 3) − (2b + 3).\nHence [2a + 3] = [2b + 3], that is, f([a]) = f([b]).'],
    ['`(b)` تحسب كل الصور.', '(b) f([0]) = [3], f([1]) = [5] = [0], f([2]) = [7] = [2], f([3]) = [9] = [4], f([4]) = [11] = [1].'],
    ['الصور مختلفة وتغطي `ℤ₅` كلها.', 'The images are distinct and cover ℤ₅, so f is bijective.'])],
  '4.k32': [ST(
    ['المسودة.', 'Scratch: y(x − 2) = 5x + 1 gives x(y − 5) = 2y + 1, so x = (2y + 1)/(y − 5).'],
    ['التباين: تضرب في المقامين.', 'One-to-one: if (5a + 1)/(a − 2) = (5b + 1)/(b − 2), then (5a + 1)(b − 2) = (5b + 1)(a − 2),\nso 5ab − 10a + b − 2 = 5ab − 10b + a − 2, −11a = −11b, and a = b.'],
    ['الشمول: تثبت إن `x ≠ 2`.', 'Onto: let y ∈ ℝ − {5}. Choose x = (2y + 1)/(y − 5).\nIf x = 2, then 2y + 1 = 2y − 10, so 1 = −10, impossible. So x ∈ ℝ − {2}.'],
    [null, 'f(x) = (5(2y + 1) + (y − 5)) / ((2y + 1) − 2(y − 5)) = 11y/11 = y.'],
    [null, 'Therefore f is bijective.'])],
  '5.t3': [ST(
    ['`f ∘ g` يعني `g` أول: تعوّض `x²` مكان `x` في `f`.', '(f ∘ g)(x) = f(g(x)) = f(x²) = 2x² − 1.'])],
  '5.t5': [ST(
    ['الشمول لـ `g`: عنصر عام من `C`.', 'Assume that g ∘ f is onto, and let c ∈ C.'],
    [null, 'Since g ∘ f is onto, there exists a ∈ A such that (g ∘ f)(a) = c.'],
    ['تحتاج أصل في `B`: هو `f(a)`.', 'Let b = f(a). Then b ∈ B,'],
    [null, 'and g(b) = g(f(a)) = (g ∘ f)(a) = c. So g is onto.'])],
  '5.t6': [ST(
    ['الشمول لـ `f`: عنصر عام من `B`، وتنقله لـ `C` بـ `g`.', 'Let b ∈ B. Then g(b) ∈ C.'],
    ['`g ∘ f` شاملة، فـ `g(b)` له أصل.', 'Since g ∘ f is onto, there exists a ∈ A such that g(f(a)) = g(b).'],
    ['تشيل `g` لأنها متباينة.', 'Since g is one-to-one, f(a) = b. So f is onto.'])],
  '5.k37': [ST(
    ['`(g ∘ f)(x) = g(f(x))`: `f` أول.', '(g ∘ f)(1) = g(b) = y, (g ∘ f)(2) = g(c) = x, (g ∘ f)(3) = g(c) = x, (g ∘ f)(4) = g(a) = x.'],
    [null, 'g ∘ f = {(1, y), (2, x), (3, x), (4, x)}.'])],
  '5.k38': [ST(
    ['تحسب الداخلية أول.', '(g ∘ f)(1) = g(f(1)) = g(4) = 17.'],
    [null, '(f ∘ g)(1) = f(g(1)) = f(2) = 13.'])],
  '5.k39': [ST(
    ['تركّب على صنف عام.', '(a) (g ∘ f)([a]) = g([3a]) = [21a] = [a] and (f ∘ g)([a]) = f([7a]) = [21a] = [a], since 21 ≡ 1 (mod 10).'],
    ['التركيبين يعطون المحايدة.', '(b) g ∘ f = f ∘ g = i, the identity on ℤ₁₀. Hence f and g are bijective, and g = f⁻¹.'])],
  '5.k41': [ST(
    ['التباين: تطبق `f` على الطرفين.', 'One-to-one: assume f(a) = f(b). Then f(f(a)) = f(f(b)), so i_A(a) = i_A(b), that is, a = b.'],
    ['الشمول: أصل `b` هو `f(b)`.', 'Onto: let b ∈ A. Choose x = f(b) ∈ A. Then f(x) = f(f(b)) = i_A(b) = b.'],
    [null, 'Therefore f is bijective.'])],
  '5.k42': [ST(
    [null, '(a) True: the composition of two bijections is a bijection.'],
    ['مثال مضاد: `C` فيها عنصر ما يوصله شي.', '(b) False: A = {1}, B = C = {1, 2}, f(1) = 1, g = i_B. Then g is onto, but 2 is not an image of g ∘ f.'],
    [null, '(c) False: A = {1, 2}, B = C = {1}, f(1) = f(2) = 1, g = i_B. Then g is one-to-one, but (g ∘ f)(1) = (g ∘ f)(2).'],
    [null, '(d) True: A = {1}, B = {1, 2}, C = {1}, f(1) = 1, g(1) = g(2) = 1. Then f is not onto, but g ∘ f is onto.'],
    ['من تمرين `10.43(a)`.', '(e) False: if g ∘ f is one-to-one, then f is one-to-one.'])],
  '5.k43': [ST(
    ['`(a)` مباشر: من تساوي صور `f`.', '(a) Direct: let f(a₁) = f(a₂). Then (g ∘ f)(a₁) = (g ∘ f)(a₂), so a₁ = a₂.'],
    ['بعكس النقيض: تفرض `f` مو متباينة.', 'Contrapositive: if f(a₁) = f(a₂) for some a₁ ≠ a₂, then (g ∘ f)(a₁) = (g ∘ f)(a₂), so g ∘ f is not one-to-one.'],
    ['`(b)` مثال مضاد: `g` تودي عنصرين لنفس الصورة، و `f` ما توصل إلا واحد منهم.', '(b) A = {1}, B = {1, 2}, C = {1}, f(1) = 1, g(1) = g(2) = 1.\ng ∘ f is one-to-one (A has one element), but g is not.'])],
  '5.k45': [ST(
    ['تركّب على عنصر عام أول.', '(g ∘ f)(a, b) = g(a + b, a) = (2a + b, a + b). (a) (g ∘ f)(18, 11) = (47, 29).'],
    ['تطرح الخانتين.', '(b) If (2a + b, a + b) = (2a′ + b′, a′ + b′), subtracting gives a = a′, and then b = b′. So g ∘ f is one-to-one.'],
    ['تحل لـ `a` و `b`، وتتأكد من الزوجية.', '(c) For (p, q) ∈ B × B, take a = p − q (even) and b = 2q − p (odd). Then (g ∘ f)(a, b) = (p, q). So g ∘ f is onto.'])],
  '6.t4': [ST(
    ['تقلب الجدول: تدوّر مين يروح لـ `1`، ومين يروح لـ `2`، وهكذا.', 'α(2) = 1, α(4) = 2, α(3) = 3, α(1) = 4.'],
    [null, 'So α⁻¹(1) = 2, α⁻¹(2) = 4, α⁻¹(3) = 3, α⁻¹(4) = 1.'])],
  '6.t5': [ST(
    ['عنصر عام، وتسمّي صورته.', 'Let a ∈ A and b = f(a). Then (a, b) ∈ f, so (b, a) ∈ f⁻¹, that is, f⁻¹(b) = a.'],
    [null, 'So (f⁻¹ ∘ f)(a) = f⁻¹(f(a)) = f⁻¹(b) = a = i_A(a).'],
    [null, 'Hence f⁻¹ ∘ f = i_A.'])],
  '6.t6': [ST(
    ['تقلب الأسهم مرتين، فترجع `f`.', '(f⁻¹)⁻¹ = f.'])],
  '6.k49': [ST(
    ['عنصرين يروحون لنفس الصورة.', 'f = {(a, a), (b, a), (c, b)}.'],
    ['تقلب الأزواج.', 'Then f⁻¹ = {(a, a), (a, b), (b, c)} is not a function: a has two images, and c has none.'])],
  '6.k50': [ST(
    [null, 'One-to-one: 4a − 3 = 4b − 3 gives a = b.'],
    [null, 'Onto: let y ∈ ℝ, and x = (y + 3)/4 ∈ ℝ. Then f(x) = (y + 3) − 3 = y.'],
    ['`f⁻¹` هي نفس `x` اللي طلعتها في الشمول.', 'So f is bijective, and f⁻¹(x) = (x + 3)/4.'])],
  '6.k51': [ST(
    [null, 'One-to-one: 5a/(a − 3) = 5b/(b − 3) gives 5ab − 15a = 5ab − 15b, so a = b.'],
    ['تثبت إن `x ≠ 3`.', 'Onto: let y ∈ ℝ − {5}, and x = 3y/(y − 5). If x = 3, then 3y = 3y − 15, impossible. So x ∈ ℝ − {3}.'],
    [null, 'f(x) = 15y/(3y − 3(y − 5)) = 15y/15 = y.'],
    [null, 'So f is bijective, and f⁻¹(x) = 3x/(x − 5).'])],
  '6.k54': [ST(
    [null, '(a) 2a + 3 = 2b + 3 ⟹ a = b; for y ∈ ℝ, x = (y − 3)/2 gives f(x) = y.\n(b) −3a + 5 = −3b + 5 ⟹ a = b; for y ∈ ℝ, x = (5 − y)/3 gives g(x) = y.'],
    ['`f` أول، وبعدين `g`.', '(c) (g ∘ f)(x) = g(2x + 3) = −3(2x + 3) + 5 = −6x − 4.'],
    [null, '(d) f⁻¹(x) = (x − 3)/2,  g⁻¹(x) = (5 − x)/3.'],
    ['تلاحظ إن `(g ∘ f)⁻¹ = f⁻¹ ∘ g⁻¹`.', '(e) (g ∘ f)⁻¹(x) = (−x − 4)/6, and (f⁻¹ ∘ g⁻¹)(x) = ((5 − x)/3 − 3)/2 = (−x − 4)/6.'])],
  '6.k59': [ST(
    ['تساوي دالتين: عنصر عام من المجال `B`، وتستخدم شمول `f`.', 'Let b ∈ B. Since f is onto, b = f(a) for some a ∈ A.'],
    [null, 'Then g(b) = g(f(a)) = (g ∘ f)(a) = (h ∘ f)(a) = h(f(a)) = h(b).'],
    [null, 'So g(b) = h(b) for every b ∈ B, and g = h.'])],
  '6.k60': [ST(
    ['`α ∘ β`: `β` أول.', '(α ∘ β)(1) = α(3) = 4, (α ∘ β)(2) = α(5) = 1, (α ∘ β)(3) = α(2) = 3, (α ∘ β)(4) = α(4) = 5, (α ∘ β)(5) = α(1) = 2.'],
    ['`β⁻¹`: تقلب الجدول.', 'β(5) = 1, β(3) = 2, β(1) = 3, β(4) = 4, β(2) = 5, so β⁻¹(1) = 5, β⁻¹(2) = 3, β⁻¹(3) = 1, β⁻¹(4) = 4, β⁻¹(5) = 2.'])]
});
}
