'use strict';
{
/* Chapter 11, lesson 3 (section 11.2): building countable sets without a new bijection each time. Four tools: an
   infinite subset of a denumerable set, the union of two (exercise 11.3, worked), the product A × B by diagonals and by
   2ᵐ⁻¹(2n − 1) (exercise 11.18), and ℚ. The rarely examined plan exercises sit in the optional step.
   Arabic strings: every number, Latin letter and math symbol goes inside backticks. English goes in E(). */
const A = a => ({ a }), E = e => ({ e });
const UL = (...ul) => ({ ul }), HL = hl => ({ hl });
const TF = [{ a: 'صح' }, { a: 'خطأ' }];

window.CH11.LESSONS[3] = { steps: [
  { k: 'idea', h: 'أداة `1`: المجموعة الجزئية', b: [
    A('بدل ما تبني تقابل كل مرة، فيه نظريات تعطيك الجواب مباشرة. أولها:'),
    E('Theorem. Every infinite subset of a denumerable set is denumerable.\nCorollary. Every subset of a countable set is countable.'),
    A('ليش؟ لو `D = {d₁, d₂, d₃, …}` و `A` مجموعة جزئية لا نهائية منها، امشِ على قائمة `D` بالترتيب وخذ عناصر `A` بس. تطلع قائمة لـ `A` بدون تكرار.'),
    E('Example (slides). 2ℤ is infinite, 2ℤ ⊆ ℤ, and ℤ is denumerable. So 2ℤ is denumerable.'),
    HL('الشرط «لا نهائية» مهم: المجموعة الجزئية ممكن تكون منتهية، فتكون معدودة بس مو `denumerable`.')
  ] },
  { k: 'check', id: 'c1', q: [A('`P = {2, 3, 5, 7, 11, …}` مجموعة الأعداد الأولية، وهي لا نهائية. وش تسميها؟')],
    p: { w: 'choice', opts: [{ a: '`denumerable`: مجموعة جزئية لا نهائية من `ℕ`' }, { a: 'منتهية' }, { a: 'غير معدودة' }], ok: 0,
      why: ['النظرية تعطيك الجواب بسطر: `P ⊆ ℕ` و `P` لا نهائية.', 'الأعداد الأولية لا نهائية.', 'مجموعة جزئية من `ℕ` ما تكون غير معدودة أبد.'] } },

  { k: 'idea', h: 'أداة `2`: الاتحاد', b: [
    A('`A = {a₁, a₂, …}` و `B = {b₁, b₂, …}` منفصلتين. رتّبهم بالتناوب `a₁, b₁, a₂, b₂, a₃, b₃, …`: كل عنصر يجي مرة وحدة، فـ `A ∪ B` `denumerable`.'),
    E('Exercise 11.3. If A and B are disjoint denumerable sets, then A ∪ B is denumerable.\nMore generally, the union of two countable sets is countable.'),
    A('مثال: `ℤ = {1, 2, 3, …} ∪ {0, −1, −2, …}`، والثنتين `denumerable` ومنفصلتين. والتناوب هنا هو نفسه الترقيم المتعرج.'),
    HL('لا ترتّب `A` كلها وبعدها `B`: ما بتخلص `A` أبد، فـ `B` ما تاخذ ولا رقم.')
  ] },
  { k: 'worked', id: 'w1', h: 'تمرين `11.3`: اتحاد مجموعتين `denumerable`', q: [E('Prove that if A and B are disjoint denumerable sets, then A ∪ B is denumerable.')],
    steps: [
      { th: 'نكتب القائمتين.', wr: 'Since A and B are denumerable, write A = {a₁, a₂, a₃, …} and B = {b₁, b₂, b₃, …}.' },
      { th: 'نعرّف دالة: الأماكن الفردية لـ `A`، والزوجية لـ `B`.', wr: 'Define f : ℕ → A ∪ B by f(2k − 1) = aₖ and f(2k) = bₖ for k ∈ ℕ.' },
      { th: 'متباينة: كل قائمة بدون تكرار، والمجموعتين منفصلتين.', wr: 'One-to-one: the aₖ are distinct, the bₖ are distinct, and A ∩ B = ∅, so different n give different f(n).' },
      { th: 'شاملة: كل عنصر من الاتحاد له مكان.', wr: 'Onto: every element of A ∪ B is some aₖ = f(2k − 1) or some bₖ = f(2k).' },
      { th: 'نختم.', wr: 'So f is bijective, and A ∪ B is denumerable.' }
    ] },

  { k: 'idea', h: 'أداة `3`: الضرب `A × B`', b: [
    A('`ℕ × ℕ` جدول لا نهائي: الصف `i` والعمود `j` فيه `(i, j)`. لو مشيت صف صف ما بتخلص الصف الأول أبد. الحل: امشِ على **الأقطار**:'),
    E('(1, 1);   (1, 2), (2, 1);   (1, 3), (2, 2), (3, 1);   (1, 4), …'),
    A('كل قطر منتهي، وكل زوج على قطر واحد، فكل زوج ياخذ رقم واحد. فـ `ℕ × ℕ` `denumerable`، وبنفس الطريقة `A × B` لأي `A` و `B` `denumerable`.'),
    A('وفيه قاعدة تعطيك التقابل مباشرة (تمرين `11.18`): كل عدد طبيعي ينكتب بطريقة وحدة بس كقوة لـ `2` ضرب عدد فردي:'),
    E('f : ℕ × ℕ → ℕ,   f(m, n) = 2ᵐ⁻¹(2n − 1).\nExample: 12 = 2² · 3 = 2³⁻¹(2 · 2 − 1), so 12 = f(3, 2).'),
    HL('العكس: اقسم على `2` لين يطلع عدد فردي. عدد القسمات `m − 1`، والفردي اللي بقى `2n − 1`.')
  ] },
  { k: 'gen', h: 'القاعدة `2ᵐ⁻¹(2n − 1)`', b: [A('مرة تحسب `f(m, n)`، ومرة تعطيك عدد وتطلع `(m, n)` اللي يعطيه.')], g: 'pmn' },

  { k: 'idea', h: 'أداة `4`: `ℚ` معدودة', b: [
    A('`ℚ` كثيفة: بين أي عددين نسبيين فيه عدد نسبي ثالث. ومع ذلك **معدودة**:'),
    E('ℚ⁺: write each positive rational in lowest terms a/b. Then a/b ↦ (a, b) is a one-to-one function from ℚ⁺ into ℕ × ℕ, so ℚ⁺ is equivalent to an infinite subset of ℕ × ℕ. Hence ℚ⁺ is denumerable.\nℚ = {0} ∪ ℚ⁺ ∪ ℚ⁻: list it as 0, q₁, −q₁, q₂, −q₂, … . So ℚ is denumerable.'),
    HL('فخ: «`ℚ` غير معدودة لأنها كثيفة» غلط. `ℚ` `denumerable`، وأول مجموعة غير معدودة بتشوفها `(0, 1)` في الدرس الجاي.')
  ] },
  { k: 'check', id: 'c2', q: [A('صح ولا خطأ: `ℚ` غير معدودة، لأن بين أي عددين نسبيين فيه عدد نسبي ثالث.')],
    p: { w: 'choice', xl: 0, opts: TF, ok: 1, why: ['الكثافة ما لها دخل بالحجم: `ℚ` `denumerable` بالترقيم `0, q₁, −q₁, q₂, −q₂, …`.', '`ℚ` كثيفة، بس `denumerable`.'] } },

  { k: 'book', h: 'تمارين الخطة: `11.10` و `11.14` و `11.18`', b: [A('كل واحد يستخدم أداة: `11.10` الاتحاد، و `11.14` المجموعة الجزئية، و `11.18` القاعدة.')], items: [
    { id: 'k10', src: 'تمرين `11.10`', q: [E('Let A be a denumerable set and let B = {x, y}. Prove that A × B is denumerable.')],
      parts: [
        { w: 'choice', a: 'أي ترتيب لـ `A × B` يصلح؟', xa: 'اكتب ترتيب لعناصر `A × B` يمر على كل عنصر.', xl: 0, opts: [{ e: '(a₁, x), (a₁, y), (a₂, x), (a₂, y), …' }, { e: '(a₁, x), (a₂, x), (a₃, x), …, then (a₁, y), (a₂, y), …' }, { e: '(a₁, x), (a₂, y), (a₃, x), (a₄, y), …' }], ok: 0,
          why: ['كل عنصر ياخذ رقم: `(aₖ, x)` المكان `2k − 1`، و `(aₖ, y)` المكان `2k`.', 'ما بتخلص الأزواج اللي فيها `x` أبد، فاللي فيها `y` ما توصلها.', 'هذا يفوّت `(a₁, y)` و `(a₂, x)`.'] },
        { w: 'self', a: 'اكتب البرهان، بعدين صحح نفسك:', model: [E('A × B = (A × {x}) ∪ (A × {y}), and these two sets are disjoint.\nThe function a ↦ (a, x) is a bijection from A to A × {x}, so A × {x} is denumerable; similarly A × {y}.\nBy Exercise 11.3, A × B is denumerable.')],
          rub: [{ a: 'كتبت `A × B` اتحاد مجموعتين منفصلتين.' }, { a: 'بيّنت إن كل وحدة `denumerable`، واستخدمت `11.3`.' }] }
      ] },
    { id: 'k14', src: 'تمرين `11.14`', q: [E('Prove that S = {(a, b) : a, b ∈ ℕ and b ≥ 2a} is denumerable.')],
      p: { w: 'order', steps: ['S ⊆ ℕ × ℕ, and ℕ × ℕ is denumerable.', 'S is infinite, since (1, b) ∈ S for every b ≥ 2.', 'Every infinite subset of a denumerable set is denumerable.', 'Hence S is denumerable.'], bad: ['S is denumerable, since ℕ × ℕ is denumerable.'] } },
    { id: 'k18', src: 'تمرين `11.18`', q: [E('A function f : ℕ × ℕ → ℕ is defined by f(m, n) = 2ᵐ⁻¹(2n − 1).\n(a) Prove that f is one-to-one and onto.  (b) Show that ℕ × ℕ is denumerable.')],
      parts: [
        { w: 'num', a: 'جرّب أول: احسب `f(3, 2)`، وطلّع `(m, n)` اللي يعطي `40`.', f: [{ l: 'f(3, 2) =', ans: 12 }, { l: '40:  m =', ans: 4 }, { l: '40:  n =', ans: 3 }] },
        { w: 'self', a: 'اكتب البرهان، بعدين صحح نفسك:', model: [E('(a) Onto: let k ∈ ℕ. Divide k by 2 as long as the quotient is even: k = 2ʳ · q with r ≥ 0 and q odd.\nThen q = 2n − 1 for some n ∈ ℕ, and k = f(r + 1, n).\nOne-to-one: if 2ᵐ⁻¹(2n − 1) = 2ᵖ⁻¹(2q − 1) with m > p, then 2ᵐ⁻ᵖ(2n − 1) = 2q − 1, an even number equal to an odd one, impossible.\nSo m = p, then 2n − 1 = 2q − 1, and n = q.\n(b) f is a bijection, so |ℕ × ℕ| = |ℕ|, and ℕ × ℕ is denumerable.')],
          rub: [{ a: 'الشمول: كل عدد طبيعي قوة لـ `2` ضرب فردي.' }, { a: 'التباين: لو اختلفت القوتين يطلع زوجي يساوي فردي.' }, { a: '`(b)`: التقابل يعطي `|ℕ × ℕ| = |ℕ|`.' }] }
      ] }
  ] },
  { k: 'book', opt: 1, h: 'تمارين مكررة أو ما جت في الاختبارات', b: [A('مهاراتها تدربت عليها فوق مرتين، أو ما جت في أي اختبار سابق. ما تحتاجها إلا لو عندك وقت زيادة، وما تنحسب في تقدمك.')], items: [
    { id: 'k4', src: 'تمرين `11.4`', q: [E('Let ℝ⁺ be the set of positive real numbers and let A and B be denumerable subsets of ℝ⁺. Define C = {x ∈ ℝ : −x ∈ B}. Show that A ∪ C is denumerable.')],
      p: { w: 'self', model: [E('g : B → C, g(b) = −b is a bijection, so C is denumerable.\nA ⊆ ℝ⁺ and C ⊆ ℝ⁻, so A ∩ C = ∅. By Exercise 11.3, A ∪ C is denumerable.')],
        rub: [{ a: 'بيّنت إن `C` `denumerable` بـ `b ↦ −b`.' }, { a: 'بيّنت إنهم منفصلتين، واستخدمت `11.3`.' }] } },
    { id: 'k9', src: 'تمرين `11.9`', q: [E('Show that every denumerable set A can be partitioned into two denumerable subsets of A.')],
      p: { w: 'self', model: [E('Write A = {a₁, a₂, a₃, …}. Let A₁ = {a₁, a₃, a₅, …} and A₂ = {a₂, a₄, a₆, …}.\nThey are disjoint and A₁ ∪ A₂ = A. The functions n ↦ a₂ₙ₋₁ and n ↦ a₂ₙ are bijections from ℕ, so both are denumerable.')],
        rub: [{ a: 'قسمتها: الأماكن الفردية والزوجية.' }, { a: 'بيّنت إن كل قسم `denumerable`.' }] } },
    { id: 'k12', src: 'تمرين `11.12`', q: [E('Prove that the set S of all 2-element subsets of ℕ is denumerable.')],
      p: { w: 'self', model: [E('S is infinite, since {1, n} ∈ S for every n ≥ 2.\nThe function {a, b} ↦ (a, b), where a < b, is one-to-one from S into ℕ × ℕ, so S is equivalent to an infinite subset of ℕ × ℕ.\nHence S is denumerable.\n(A list: {1, 2}; {1, 3}, {2, 3}; {1, 4}, {2, 4}, {3, 4}; … , by the larger element.)')],
        rub: [{ a: 'بيّنت إنها لا نهائية.' }, { a: 'ربطتها بمجموعة جزئية من `ℕ × ℕ`، أو رتّبتها حسب العنصر الأكبر.' }] } },
    { id: 'k15', src: 'تمرين `11.15`', q: [E('Let S ⊆ ℕ × ℕ be defined by S = {(i, j) : i ≤ j}. Show that S is denumerable.')],
      p: { w: 'self', model: [E('S ⊆ ℕ × ℕ, which is denumerable, and S is infinite, since (1, j) ∈ S for every j ∈ ℕ.\nAn infinite subset of a denumerable set is denumerable, so S is denumerable.')],
        rub: [{ a: 'ذكرت إن `S ⊆ ℕ × ℕ`، و `ℕ × ℕ` `denumerable`.' }, { a: 'بيّنت إنها لا نهائية، وختمت بالنظرية.' }] } },
    { id: 'k16', src: 'تمرين `11.16`', q: [E('Let A₁, A₂, A₃, … be pairwise disjoint denumerable sets. Prove that A₁ ∪ A₂ ∪ A₃ ∪ ⋯ is denumerable.')],
      p: { w: 'self', model: [E('Write Aᵢ = {aᵢ₁, aᵢ₂, aᵢ₃, …}. Define g : ℕ × ℕ → ⋃Aᵢ by g(i, j) = aᵢⱼ.\ng is onto, and g is one-to-one because each list has no repetition and the sets are pairwise disjoint.\nℕ × ℕ is denumerable, so ⋃Aᵢ is denumerable.')],
        rub: [{ a: 'رتّبت العناصر في جدول `aᵢⱼ`.' }, { a: 'استخدمت إن `ℕ × ℕ` `denumerable`.' }] } },
    { id: 'k17', src: 'تمرين `11.17`', q: [E('Let A = {a₁, a₂, a₃, …}. Define B = A − {aₖ : k = n² for some n ∈ ℕ}. Prove that |A| = |B|.')],
      p: { w: 'self', model: [E('B ⊆ A, and B is infinite: it contains aₖ for every k that is not a perfect square (a₂, a₃, a₅, …).\nAn infinite subset of a denumerable set is denumerable, so B is denumerable.\nEvery two denumerable sets are numerically equivalent, so |A| = |B|.')],
        rub: [{ a: 'بيّنت إن `B` مجموعة جزئية لا نهائية.' }, { a: 'ختمت: الثنتين `denumerable`، فلهم نفس الحجم.' }] } },
    { id: 'k19', src: 'تمرين `11.19`', q: [E('Prove that every denumerable set A can be partitioned into a denumerable number of denumerable subsets of A.')],
      p: { w: 'self', model: [E('Write A = {a₁, a₂, a₃, …}. For m ∈ ℕ, let Aₘ = {aₖ : k = 2ᵐ⁻¹(2n − 1) for some n ∈ ℕ}.\nBy Exercise 11.18, each k ∈ ℕ is 2ᵐ⁻¹(2n − 1) for exactly one pair (m, n).\nSo the sets Aₘ are pairwise disjoint, their union is A, and each Aₘ is denumerable.')],
        rub: [{ a: 'عرّفت `Aₘ` بقاعدة `11.18`.' }, { a: 'بيّنت إنها منفصلة، واتحادها `A`، وكل وحدة `denumerable`.' }] } }
  ] },
  { k: 'exam', items: [
    { id: 'e1', src: 'نهائي `1443` السؤال `5(a)`', mk: 1, q: [E('True or false: Every subset of a countable set is countable.')],
      p: { w: 'choice', opts: TF, ok: 0, why: ['المجموعة الجزئية يا منتهية يا لا نهائية. المنتهية معدودة، واللا نهائية من مجموعة `denumerable` تكون `denumerable`.', 'هذي نتيجة النظرية: كل مجموعة جزئية من مجموعة معدودة معدودة.'] } }
  ] },
  { k: 'sum', b: [UL(
    'أي مجموعة جزئية **لا نهائية** من `denumerable` تكون `denumerable`، وأي جزئية من معدودة معدودة.',
    'اتحاد مجموعتين `denumerable` منفصلتين `denumerable`: رتّبهم بالتناوب.',
    '`ℕ × ℕ` و `A × B` معدودة: الأقطار، أو القاعدة `2ᵐ⁻¹(2n − 1)`.',
    '`ℚ` `denumerable` مع إنها كثيفة.')] }
] };
}
