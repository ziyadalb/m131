'use strict';
{
/* Chapter 11, lesson 5 (sections 11.4 and 11.5): comparing cardinalities. |A| ≤ |B| by a one-to-one function,
   |A| < |B|, ℵ₀ < c; Cantor's theorem |A| < |P(A)| (a small worked example, then the template C6, exam 1446);
   the Schröder–Bernstein theorem as a tool; prove-or-disprove exercises 11.26 to 11.28.
   Arabic strings: every number, Latin letter and math symbol goes inside backticks. English goes in E(). */
const A = a => ({ a }), E = e => ({ e });
const UL = (...ul) => ({ ul }), HL = hl => ({ hl });
const TF = [{ a: 'صح' }, { a: 'خطأ' }];

window.CH11.LESSONS[5] = { steps: [
  { k: 'idea', h: '`|A| ≤ |B|`: دالة متباينة', b: [
    A('في المنتهي: لو تقدر ترسل عناصر `A` لعناصر **مختلفة** في `B`، فـ `B` فيها عناصر على الأقل قد `A`. ونفس التعريف للا نهائي:'),
    E('|A| ≤ |B| if there is a one-to-one function from A to B.\n|A| < |B| if there is a one-to-one function from A to B, but no bijective function from A to B.'),
    E('Example. i : ℕ → ℝ, i(n) = n is one-to-one, and there is no bijection from ℕ to ℝ. So |ℕ| < |ℝ|.\nℵ₀ = |ℕ| (aleph-null),   c = |ℝ| (the continuum),   ℵ₀ < c.'),
    HL('`|A| ≤ |B|` تحتاج دالة **متباينة** من `A` إلى `B`. والاحتواء ما يعطي `<`: `E ⊊ ℤ` و `|E| = |ℤ|`.')
  ] },
  { k: 'check', id: 'c1', q: [A('`|A| < |B|` معناها:')],
    p: { w: 'choice', opts: [{ a: 'فيه دالة متباينة من `A` إلى `B`، وما فيه تقابل' }, { a: '`A ⊊ B`' }, { a: 'فيه دالة متباينة من `A` إلى `B`' }], ok: 0,
      why: ['المتباينة تعطي `≤`، وعدم وجود تقابل يمنع `=`.', '`E ⊊ ℤ` ومع ذلك `|E| = |ℤ|`.', 'هذي `|A| ≤ |B|` بس: ممكن يكون فيه تقابل بعد.'] } },

  { k: 'idea', h: 'كانتور: ما فيه مجموعة أكبر شي', b: [
    A('`A = {1, 2, 3}`: `P(A)` فيها `2³ = 8` مجموعات، فـ `|A| < |P(A)|`. كانتور برهن إن هذا صحيح لكل مجموعة، حتى اللا نهائية:'),
    E('Theorem 11.17 (Cantor). If A is a set, then |A| < |P(A)|.'),
    A('يعني `|ℕ| < |P(ℕ)| < |P(P(ℕ))| < …`: ما فيه مجموعة أكبر شي.'),
    A('الفكرة: أي دالة `g : A → P(A)` تفوّت مجموعة. ونبني المجموعة الفايتة بنفس فكرة القطري، `B` فيها كل `x` اللي **مو** داخل صورته:'),
    E('B = {x ∈ A : x ∉ g(x)}'),
    HL('`B` تختلف عن `g(x)` عند العنصر `x` نفسه: لو `x ∈ g(x)` فـ `x ∉ B`، ولو `x ∉ g(x)` فـ `x ∈ B`. فـ `B` مو صورة لأي عنصر.')
  ] },
  { k: 'worked', id: 'w1', h: 'مثال صغير: وين `B`؟', q: [E('Let A = {1, 2, 3} and g : A → P(A) with g(1) = {2, 3}, g(2) = {2}, g(3) = ∅. Find B = {x ∈ A : x ∉ g(x)}, and show that B is not an image of g.')],
    steps: [
      { th: 'نشيك كل عنصر في صورته. `1` مو داخل `{2, 3}`، فيدخل `B`.', wr: '1 ∉ g(1) = {2, 3}, so 1 ∈ B.' },
      { th: '`2` داخل `{2}`، فيطلع من `B`.', wr: '2 ∈ g(2) = {2}, so 2 ∉ B.' },
      { th: '`3` مو داخل `∅`، فيدخل `B`.', wr: '3 ∉ g(3) = ∅, so 3 ∈ B.  Hence B = {1, 3}.' },
      { th: '`B` تختلف عن كل صورة عند عنصرها، فهي مو صورة، و `g` مو شاملة.', wr: 'B ≠ g(1) (they differ at 1), B ≠ g(2) (at 2), B ≠ g(3) (at 3).\nSo B is not an image of g, and g is not onto.' }
    ] },
  { k: 'gen', h: 'المجموعة `B` في برهان كانتور', b: [A('دالة جديدة كل مرة من `A` إلى `P(A)`. طلّع `B = {x ∈ A : x ∉ g(x)}`.')], g: 'cant' },
  { k: 'method', h: 'برهان كانتور `|A| < |P(A)|` (`3` درجات)',
    do: ['لو `A = ∅`: `|A| = 0 < 1 = |P(A)|`.', '`f(x) = {x}` متباينة، فـ `|A| ≤ |P(A)|`.', 'افترض فيه تقابل `g : A → P(A)`، وعرّف `B = {x ∈ A : x ∉ g(x)}`.', '`g` شاملة، فـ `B = g(y)` لعنصر `y`. جرّب الحالتين `y ∈ B` و `y ∉ B`: الثنتين تناقض.', 'اختم: ما فيه تقابل، فـ `|A| < |P(A)|`.'],
    wl: 'اللي ينكتب:',
    write: 'If A = ∅, then |A| = 0 < 1 = |P(A)|. Let A ≠ ∅.\nf : A → P(A), f(x) = {x} is one-to-one: {x₁} = {x₂} ⟹ x₁ = x₂. So |A| ≤ |P(A)|.\nAssume, to the contrary, that g : A → P(A) is bijective. Let B = {x ∈ A : x ∉ g(x)} ⊆ A.\nSince g is onto, B = g(y) for some y ∈ A.\nIf y ∈ B, then y ∉ g(y) = B. If y ∉ B, then y ∈ g(y) = B. Both are impossible.\nSo there is no bijection from A to P(A), and |A| < |P(A)|.',
    traps: ['لا تنسى الجزء الأول: `x ↦ {x}` متباينة. بدونه ما عندك `≤`.', '`B` تنكتب `x ∉ g(x)` بالضبط.', 'الحالتين `y ∈ B` و `y ∉ B` لازم يجون الاثنين.'] },
  { k: 'check', id: 'c2', h: 'كمّل التناقض', q: [E('Cantor: g : A → P(A) is a bijection, B = {x ∈ A : x ∉ g(x)}, and B = g(y).')],
    p: { w: 'fill', lines: ['If y ∈ B, then y {0} g(y) = B, a contradiction.', 'If y ∉ B, then y {1} g(y) = B, a contradiction.'],
      b: [{ o: ['∉', '∈', '⊆'], ok: 0 }, { o: ['∈', '∉', '⊆'], ok: 0 }] } },

  { k: 'idea', h: 'نظرية `Schröder–Bernstein`', b: [
    E('Schröder–Bernstein Theorem. If |A| ≤ |B| and |B| ≤ |A|, then |A| = |B|.\nThat is, a one-to-one function from A to B and a one-to-one function from B to A give a bijection.'),
    A('فايدتها: بدل ما تدور تقابل صعب، تكفيك دالتين متباينتين، وحدة في كل اتجاه. مثال: `(0, 1)` و `[0, 1]`:'),
    E('(0, 1) → [0, 1]: f(x) = x is one-to-one.\n[0, 1] → (0, 1): g(x) = (x + 1)/3 is one-to-one, with values in [1/3, 2/3] ⊆ (0, 1).\nSo |(0, 1)| = |[0, 1]|.'),
    A('ومن نتائجها إن `P(ℕ)` و `ℝ` متكافئتين. والسؤال: هل فيه مجموعة حجمها بين `ℵ₀` و `c`؟ كانتور توقع لا، وهذي **فرضية المتصل**.'),
    HL('في الخطة تحتاج نص النظرية بس، وكيف تستخدمها.')
  ] },
  { k: 'check', id: 'c3', q: [A('أي دالة تبيّن إن `|[0, 1]| ≤ |(0, 1)|`؟')], xq: [A('اكتب دالة متباينة من `[0, 1]` إلى `(0, 1)`، تبيّن إن `|[0, 1]| ≤ |(0, 1)|`.')],
    p: { w: 'choice', xl: 0, xany: 'دالتك ممكن تختلف. تصلح إذا كانت متباينة، وقيمها كلها داخل `(0, 1)`.', opts: [{ e: 'g(x) = (x + 1)/3' }, { e: 'g(x) = x' }, { e: 'g(x) = 2x' }], ok: 0,
      why: ['قيمها في `[1/3, 2/3]`، داخل `(0, 1)`، ومتباينة.', '`g(0) = 0`، و `0 ∉ (0, 1)`.', '`g(1) = 2`، و `2 ∉ (0, 1)`.'] } },

  { k: 'book', h: 'تمارين الخطة: `11.26` و `11.27` و `11.28`', b: [A('«أثبت أو انفِ»: الصحيحة تبرهنها، والخاطئة تكفيها مثال مضاد واحد.')], items: [
    { id: 'k26', src: 'تمرين `11.26` · مهم للاختبار', q: [E('Prove or disprove the following:\n(a) If A is an uncountable set, then |A| = |ℝ|.\n(b) There exists a bijective function f : ℚ → ℝ.\n(c) If A, B and C are sets such that A ⊆ B ⊆ C and A and C are denumerable, then B is denumerable.\n(d) The set S = {√2/n : n ∈ ℕ} is denumerable.\n(e) There exists a denumerable subset of the set of irrational numbers.\n(f) Every infinite set is a subset of some denumerable set.\n(g) If A and B are sets with the property that there exists an injective function f : A → B, then |A| = |B|.')],
      parts: [
        { w: 'choice', a: '`(a)`', opts: TF, ok: 1, why: ['`P(ℝ)` غير معدودة، وكانتور يعطي `|ℝ| < |P(ℝ)|`.', 'مثال مضاد: `A = P(ℝ)`.'] },
        { w: 'choice', a: '`(b)`', opts: TF, ok: 1, why: ['`ℚ` `denumerable` و `ℝ` غير معدودة، فما يتكافأن.', 'ما فيه تقابل: `ℚ` معدودة و `ℝ` لا.'] },
        { w: 'choice', a: '`(c)`', opts: TF, ok: 0, why: ['`B ⊆ C` و `C` `denumerable`، و `B ⊇ A` لا نهائية. فـ `B` مجموعة جزئية لا نهائية من `denumerable`.', 'البرهان: `B` جزئية لا نهائية من `C`، فهي `denumerable`.'] },
        { w: 'choice', a: '`(d)`', opts: TF, ok: 0, why: ['`n ↦ √2/n` تقابل من `ℕ` إلى `S`.', 'البرهان: `n ↦ √2/n` متباينة وشاملة.'] },
        { w: 'choice', a: '`(e)`', opts: TF, ok: 0, why: ['`{n√2 : n ∈ ℕ}` كلها غير نسبية، و `n ↦ n√2` تقابل من `ℕ`.', 'المثال: `{n√2 : n ∈ ℕ}`.'] },
        { w: 'choice', a: '`(f)`', opts: TF, ok: 1, why: ['`ℝ` لا نهائية، ولو كانت جزئية من مجموعة `denumerable` كانت معدودة.', 'مثال مضاد: `ℝ`.'] },
        { w: 'choice', a: '`(g)`', opts: TF, ok: 1, why: ['`i : ℕ → ℝ` متباينة، و `|ℕ| ≠ |ℝ|`.', 'مثال مضاد: `i(n) = n` من `ℕ` إلى `ℝ`.'] }
      ] },
    { id: 'k27', src: 'تمرين `11.27`', q: [E('Let A and B be nonempty sets. Prove that |A| ≤ |A × B|.')],
      p: { w: 'order', steps: ['Since B is nonempty, choose an element b₀ ∈ B.', 'Define f : A → A × B by f(a) = (a, b₀).', 'If f(a₁) = f(a₂), then (a₁, b₀) = (a₂, b₀), so a₁ = a₂.', 'So f is one-to-one, and |A| ≤ |A × B|.'], bad: ['Define f : A × B → A by f(a, b) = a.'] } },
    { id: 'k28', src: 'تمرين `11.28` · مهم للاختبار', q: [E('Prove or disprove: If A and B are two sets such that A is countable and |A| < |B|, then B is uncountable.')],
      p: { w: 'choice', xany: 'مثالك المضاد ممكن يختلف. يصلح إذا كانت `A` معدودة، و `|A| < |B|`، و `B` معدودة بعد.', opts: [{ a: 'خطأ: `A = {1}` و `B = {1, 2}`' }, { a: 'صحيحة: `B` أكبر من مجموعة معدودة' }, { a: 'خطأ: `A = ℕ` و `B = ℝ`' }], ok: 0,
        why: ['`A` معدودة و `|A| = 1 < 2 = |B|`، و `B` منتهية فمعدودة.', 'أكبر من مجموعة منتهية ممكن تكون منتهية بعد.', 'هنا `B = ℝ` غير معدودة، فهذا مثال يوافق العبارة، ما ينفيها.'] } }
  ] },
  { k: 'book', opt: 1, h: 'تمارين مكررة أو ما جت في الاختبارات', b: [A('مهاراتها تدربت عليها فوق مرتين، أو ما جت في أي اختبار سابق. ما تحتاجها إلا لو عندك وقت زيادة، وما تنحسب في تقدمك.')], items: [
    { id: 'k31', src: 'تمرين `11.31`', q: [E('Prove or disprove: There is no set A such that 2ᴬ is denumerable.')],
      p: { w: 'self', model: [E('True. Assume 2ᴬ is denumerable. If A is finite, then 2ᴬ is finite, so A is infinite.\nP(A) ≈ 2ᴬ, so P(A) is denumerable. The function x ↦ {x} shows that A is equivalent to an infinite subset of P(A), so A is denumerable.\nThen |A| = |P(A)|, which contradicts Cantor\'s theorem |A| < |P(A)|.')],
        rub: [{ a: 'بيّنت إن `A` لا نهائية.' }, { a: 'وصلت لـ `|A| = |P(A)|`، وتناقض مع كانتور.' }] } }
  ] },
  { k: 'exam', items: [
    { id: 'e1', src: 'نهائي `1446` الفصل الثاني، السؤال `4` (ج)', mk: 3, q: [E('If S is a set (finite or infinite), prove that |S| < |P(S)|.')],
      p: { w: 'self', model: [E('If S = ∅, then |S| = 0 < 1 = |P(S)|. Let S ≠ ∅.\nf : S → P(S), f(x) = {x} is one-to-one, so |S| ≤ |P(S)|.\nAssume g : S → P(S) is bijective. Let A = {x ∈ S : x ∉ g(x)}. Then A = g(y) for some y ∈ S.\nIf y ∈ A, then y ∉ g(y) = A. If y ∉ A, then y ∈ g(y) = A. A contradiction.\nSo there is no bijection, and |S| < |P(S)|.')],
        rub: [{ a: 'حالة `S = ∅`، و `x ↦ {x}` متباينة.', m: 1 }, { a: 'افترضت تقابل `g`، وعرّفت `A = {x ∈ S : x ∉ g(x)}`.', m: 1 }, { a: 'الحالتين `y ∈ A` و `y ∉ A` تعطي تناقض، وختمت.', m: 1 }] } }
  ] },
  { k: 'sum', b: [UL(
    '`|A| ≤ |B|`: دالة متباينة من `A` إلى `B`. و `|A| < |B|`: متباينة وما فيه تقابل.',
    '`ℵ₀ = |ℕ| < c = |ℝ|`.',
    'كانتور: `|A| < |P(A)|`. البرهان: `x ↦ {x}`، بعدين `B = {x : x ∉ g(x)}` وحالتين.',
    '`Schröder–Bernstein`: متباينة في كل اتجاه تعطي `|A| = |B|`.',
    '«أثبت أو انفِ»: الخاطئة تنفيها بمثال مضاد واحد، مثل `ℕ` و `ℝ` أو مجموعة منتهية.')] }
] };
}
