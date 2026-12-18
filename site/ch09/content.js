'use strict';
{
/* Shared content of the chapter 9 site, version 2: lesson list, tonight's plan, mock test, summary sheet.
   Each lesson lives in its own file (lesson0.js ... lesson6.js) and sets CH9.LESSONS[n].
   Arabic strings: wrap every number, English word and math symbol in backticks: `9.18`, `x R y`.
   English strings (E blocks, options with e, proof lines, steps): no Arabic. */
const A = a => ({ a }), E = e => ({ e });
const T = (head, ...rows) => ({ t: { head, rows } });
const UL = (...ul) => ({ ul });
const PART3 = [{ a: 'نعم، تجزئة' }, { a: 'لا، فيه عنصر ناقص' }, { a: 'لا، فيه عنصر مشترك بين مجموعتين' }];

/* ================= lessons ================= */
const META = [
  { n: 0, t: 'الأساسيات من الصفر', sec: '', mins: 25,
    sub: 'المجموعات والرموز، الأزواج المرتبة، الزوجي والفردي، القسمة، وكيف تكتب برهان قصير.',
    goal: ['تقرا الرموز `∈` و `ℤ` و `A × A` و `{x ∈ A : …}` بدون ما توقف.', 'تكتب أي عدد زوجي أو فردي على صورة `2k` أو `2k + 1`.', 'تكتب برهان من ثلاث أسطر، وتعرف متى يكفي مثال مضاد.'] },
  { n: 1, t: 'وش يعني علاقة؟', sec: '9.1', mins: 10,
    sub: 'العلاقة مجرد مجموعة أزواج. نحولها من قاعدة إلى قائمة وإلى رسم أسهم.',
    goal: ['تكتب أزواج أي علاقة من قاعدتها.', 'ترسمها بالأسهم، وتطلع منها `dom(R)` و `range(R)` و `R⁻¹`.', 'تجاوب سؤال الاختبار: متى تكون `R` علاقة من `A` إلى `B`؟'] },
  { n: 2, t: 'الخواص الثلاث', sec: '9.2', mins: 25,
    sub: 'انعكاسية، تناظرية، متعدية: كيف تفحصها، وكيف تبني مثال بخواص محددة، وكيف تبرهنها.',
    goal: ['تفحص الخواص الثلاث لأي علاقة صغيرة.', 'تبني مثال بخواص مطلوبة مثل سؤال نهائي `1447`.', 'تبرهن الخاصية أو تنفيها بمثال مضاد.'] },
  { n: 3, t: 'علاقة التكافؤ وأصنافها', sec: '9.3', mins: 35,
    sub: 'البرهان الكامل اللي جا بـ `4` درجات في نهائي `1447`، وكيف تطلع الصنف `[a]`.',
    goal: ['تكتب برهان التكافؤ كامل بالقالب.', 'تطلع أي صنف `[a]` وتوصفه بالكلام.', 'تحل أسئلة التكافؤ من الاختبارات السابقة.'] },
  { n: 4, t: 'الأصناف والتجزئة', sec: '9.4', mins: 30,
    sub: 'خواص الأصناف وبراهينها القصيرة، وسؤال «هل هذي تجزئة؟» وهو أكثر سؤال تكرر.',
    goal: ['تحكم على أي تجزئة وتكتب السبب بالشروط الثلاثة.', 'تبرهن خواص الأصناف في سطرين.', 'تحول بين التجزئة وعلاقة التكافؤ.'] },
  { n: 5, t: 'التطابق بمقياس `n`', sec: '9.5', mins: 15,
    sub: '`a ≡ b (mod n)`، وبرهان إنها علاقة تكافؤ، وأصنافها هي البواقي.',
    goal: ['تحكم على أي تطابق بسرعة.', 'تبرهن إن التطابق علاقة تكافؤ.', 'تطلع أصناف `mod n`.'] },
  { n: 6, t: 'الحساب في `ℤₙ`', sec: '9.6', mins: 15,
    sub: 'الجمع والضرب، النظير الجمعي والضربي، وحل معادلة، مثل أسئلة النهائيات.',
    goal: ['تحسب الجمع والضرب في `ℤₙ`.', 'تطلع `−[a]` و `[a]⁻¹`.', 'تحل معادلة مثل `[2]x − [4] = [4]`.'] }
];

/* tonight: lessons in order with breaks; times are computed from the moment the student presses start */
const PLAN = [
  { L: 0 }, { L: 1 },
  { brk: 1, mins: 5, a: 'قوم من مكانك واشرب موية.' },
  { L: 2 },
  { L: 3, star: 'أهم درس: جا بـ `4` درجات في نهائي `1447`.' },
  { brk: 1, mins: 10, a: 'استراحة أطول. بعدها نرجع للتجزئة.' },
  { L: 4, star: 'أكثر شي تكرر في الاختبارات السابقة.' },
  { L: 5 }, { L: 6 },
  { rev: 1, mins: 15, t: 'مراجعة سريعة', a: 'اقرأ الملخص مرة وحدة، وخلّ الاختبار التجريبي لبكرة الصبح.' }
];

/* ================= mock test (16 marks) ================= */
const TEST = [
  { id: 't1', l: 3, q: [E('Define: (i) an equivalence relation on a set A; (ii) the equivalence class [a] of a ∈ A.')],
    parts: [{ w: 'self', mk: 1, model: [E('(i) A relation R on A is an equivalence relation if R is reflexive, symmetric and transitive.\n(ii) [a] = {x ∈ A : x R a}.')],
      rub: [{ a: 'ذكرت الخواص الثلاث.', m: 0.5 }, { a: 'كتبت `[a] = {x ∈ A : x R a}`.', m: 0.5 }] }] },
  { id: 't2', l: 2, q: [E('Give an example of a relation R on A = {1, 2, 3} that is reflexive and transitive but not symmetric.')],
    parts: [{ w: 'builder', mk: 1, set: [1, 2, 3], targets: [{ l: 'R', want: [1, 0, 1] }] }],
    sol: [E('For example, R = {(1, 1), (2, 2), (3, 3), (1, 2)}.\nReflexive and transitive, but (1, 2) ∈ R and (2, 1) ∉ R, so R is not symmetric.')] },
  { id: 't3', l: 4, q: [E('Is P = {(−∞, 0), [0, 2), [2, 5], (5, ∞)} a partition of ℝ? Explain.')],
    parts: [
      { w: 'choice', mk: 1, opts: PART3, ok: 0, why: ['الفترات ما تتقاطع، وكل عدد حقيقي في وحدة منها، فاتحادها `ℝ`.', 'كل عدد في فترة: `0 ∈ [0, 2)` و `2 ∈ [2, 5]` و `5 ∈ [2, 5]`.', 'كل طرف في فترة وحدة بالضبط.'] },
      { w: 'self', mk: 1, model: [E('Yes. (1) Each set in P is nonempty.\n(2) The sets are pairwise disjoint: 0 ∈ [0, 2) only, 2 ∈ [2, 5] only, 5 ∈ [2, 5] only.\n(3) Their union is ℝ.')],
        rub: [{ a: 'كتبت الشروط الثلاثة.', m: 0.5 }, { a: 'فحصت الأطراف `0` و `2` و `5`، وكل واحد منها في مجموعة وحدة.', m: 0.5 }] }
    ] },
  { id: 't4', l: 3, q: [E('A relation R is defined on ℤ by x R y if x + 5y is even. Prove that R is an equivalence relation, and find [0] and [1].')],
    parts: [
      { w: 'self', mk: 3, model: [E('Reflexive: x + 5x = 6x = 2(3x), so x R x.\nSymmetric: Assume x + 5y = 2k for some k ∈ ℤ.\n  Then y + 5x = 6x + 6y − (x + 5y) = 2(3x + 3y − k), so y R x.\nTransitive: Assume x + 5y = 2k and y + 5z = 2ℓ for some k, ℓ ∈ ℤ.\n  Adding: x + 6y + 5z = 2k + 2ℓ, so x + 5z = 2(k + ℓ − 3y), and x R z.')],
        rub: [{ a: 'الانعكاسية.', m: 1 }, { a: 'التناظر.', m: 1 }, { a: 'التعدي.', m: 1 }] },
      { w: 'choice', mk: 1, a: 'وش هم `[0]` و `[1]`؟', opts: [{ e: '[0] = {0}, [1] = {1}' }, { e: '[0] = even integers, [1] = odd integers' }, { e: '[0] = multiples of 5, [1] = {5k + 1 : k ∈ ℤ}' }, { e: '[0] = [1] = ℤ' }], ok: 1,
        why: ['`2 + 5 · 0 = 2` زوجي، فـ `2 ∈ [0]`.', '`x + 5 · 0` زوجي لما `x` زوجي، و `x + 5` زوجي لما `x` فردي.', '`2 ∈ [0]` و `2` مو مضاعف لـ `5`.', '`1 + 5 · 0 = 1` فردي، فـ `1 ∉ [0]`.'] }
    ],
    sol: [E('[0] = {x ∈ ℤ : x + 0 is even} = even integers\n[1] = {x ∈ ℤ : x + 5 is even} = odd integers')] },
  { id: 't5', l: 4, q: [E('Let R be an equivalence relation on a set A and a ∈ A. Prove that if x ∈ [a], then [x] = [a].')],
    parts: [{ w: 'order', mk: 2, steps: ['Assume x ∈ [a].', 'By the definition of [a], x R a.', 'By the theorem ([a] = [b] ⟺ a R b), x R a gives [x] = [a].'], bad: ['Then x = a.'] }],
    sol: [E('Assume x ∈ [a]. Then x R a by the definition of [a].\nBy the theorem, x R a implies [x] = [a].')] },
  { id: 't6', l: 5, q: [E('The relation a R b ⟺ a² ≡ b² (mod 3) is an equivalence relation on ℤ. Group the integers −4, −3, …, 8 into its distinct equivalence classes.')],
    parts: [{ w: 'groups', mk: 2, els: ['−4', '−3', '−2', '−1', '0', '1', '2', '3', '4', '5', '6', '7', '8'], k: 3,
      ans: [['−3', '0', '3', '6'], ['−4', '−2', '−1', '1', '2', '4', '5', '7', '8']] }],
    sol: [T(['r', '0', '1', '2'], ['r² mod 3', '0', '1', '1']), E('[0] = {3k : k ∈ ℤ},   [1] = {3k + 1, 3k + 2 : k ∈ ℤ}. Two classes.')] },
  { id: 't7', l: 6, q: [E('In ℤ₁₀, compute and solve:')],
    parts: [{ w: 'num', mk: 3, f: [{ l: '[7] + [8] = [', r: ']', ans: 5, mod: 10 }, { l: '[7] · [8] = [', r: ']', ans: 6, mod: 10 }, { l: '−[3] = [', r: ']', ans: 7, mod: 10 }, { l: '[3]⁻¹ = [', r: ']', ans: 7, mod: 10 }, { l: '[3]x + [4] = [1]  ⟹  x = [', r: ']', ans: 9, mod: 10 }] }],
    sol: [E('[7] + [8] = [15] = [5]\n[7] · [8] = [56] = [6]\n−[3] = [10 − 3] = [7]\n[3]⁻¹ = [7], since [3] · [7] = [21] = [1]\n[3]x = [1] − [4] = [−3] = [7] ⟹ x = [7] · [7] = [49] = [9].   Check: [3] · [9] + [4] = [31] = [1].')] },
  { id: 't8', l: 2, q: [E('A student wrote this "proof" that the relation x R y ⟺ x − y is even (on ℤ) is symmetric:\n"4 R 2, since 4 − 2 = 2 is even, and 2 R 4, since 2 − 4 = −2 is even. So R is symmetric."')],
    parts: [{ w: 'choice', mk: 1, a: 'وين الغلط؟', opts: [
      { a: 'الحساب غلط: `2 − 4` مو زوجي.' },
      { a: 'تحقق من أرقام معينة بس، والبرهان لازم يكون لأي `x` و `y`.' },
      { a: 'العلاقة أصلاً مو تناظرية.' },
      { a: 'لازم يثبت الانعكاسية قبل التناظر.' }], ok: 1,
      why: ['`2 − 4 = −2 = 2 · (−1)`، وهو زوجي. الحساب سليم.', 'مثال واحد ما يثبت خاصية. لازم تفترض `x R y` عام وتوصل لـ `y R x`.', 'هي تناظرية: `x − y = 2k` يعطي `y − x = 2(−k)`.', 'كل خاصية لها برهان مستقل، والترتيب ما يفرق.'] }],
    sol: [E('Correct proof: Assume x R y, so x − y = 2k for some k ∈ ℤ.\nThen y − x = 2(−k) and −k ∈ ℤ, so y − x is even and y R x.')] }
];

/* ================= one-page summary ================= */
const SHEET = [
  { h: 'التعاريف', b: [E('Relation from A to B: a subset R ⊆ A × B.\nReflexive: x R x for every x ∈ A.\nSymmetric: x R y ⟹ y R x.\nTransitive: x R y and y R z ⟹ x R z.\nEquivalence relation: reflexive, symmetric and transitive.\nEquivalence class: [a] = {x ∈ A : x R a}.\nPartition of A: nonempty, pairwise disjoint subsets of A whose union is A.\na ≡ b (mod n) ⟺ n ∣ (a − b).\nℤₙ = {[0], [1], …, [n − 1]},  [a] + [b] = [a + b],  [a] · [b] = [ab].')] },
  { h: 'قالب برهان التكافؤ', b: [E('Reflexive:  Let x ∈ ℤ. Then … = 2(…). Since … ∈ ℤ, x R x.\nSymmetric:  Assume x R y, so … = 2k for some k ∈ ℤ.\n            Then … = 2(…). Since … ∈ ℤ, y R x.\nTransitive: Assume x R y and y R z, so … = 2k and … = 2ℓ for some k, ℓ ∈ ℤ.\n            Adding: … . So … = 2(…). Since … ∈ ℤ, x R z.\nTherefore R is an equivalence relation.'), A('ولإيجاد الأصناف: ابدأ بـ `[0]`، بسّط الشرط، وخذ عنصر ما ظهر وكرر.')] },
  { h: 'الحيل', b: [UL(
    '**اجمع الشرطين:** `(px + qy) + (py + qx) = (p + q)(x + y)`، وفي التعدي اطرح `(p + q)y`.',
    '**القاعدة الذهبية:** `px + qy ≡ 0 (mod n)` تكافؤ بالضبط لما `n ∣ (p + q)`، وعدد الأصناف `n / gcd(p, n)`.',
    '**نفس القيمة:** أي علاقة شكلها `f(a) = f(b)` تكافؤ تلقائياً، والصنف هو العناصر اللي لها نفس القيمة.',
    '**جدول البواقي:** جرّب `r = 0, 1, …, n − 1`، واجمع اللي يعطون نفس النتيجة.',
    '**عدد الأزواج:** `|R|` يساوي مجموع مربعات أحجام الأصناف.')] },
  { h: 'عدة براهين الأصناف', b: [E('a ∈ [a]\nx ∈ [a] ⟺ x R a\n[a] = [b] ⟺ a R b\n[a] ≠ [b] ⟹ [a] ∩ [b] = ∅')] },
  { h: '`ℤₙ` بثلاث أسطر', b: [E('−[a] = [n − a]                      (additive inverse)\n[a]⁻¹ exists ⟺ gcd(a, n) = 1       (multiplicative inverse)\n[a]x = [b] ⟹ x = [a]⁻¹ · [b]')] },
  { h: 'الفخاخ', b: [UL(
    'التعدي يشمل `x = z`: العلاقة `{(1, 2), (2, 1)}` تحتاج `(1, 1)`.',
    'الانعكاسية لكل عناصر `A`، مو لبعضها.',
    'النفي بمثال مضاد بأرقام صريحة، والإثبات بحروف عامة.',
    'في التجزئة اكتب الشروط الثلاثة، وافحص أطراف الفترات.',
    'إذا `n ∤ (p + q)` فالعلاقة مو تكافؤ.',
    '`−[a]` غير `[a]⁻¹`.')] },
  { h: 'وزن الفصل في نهائي `1447`', b: [UL('مثال علاقة بخواص محددة: `1` درجة.', 'برهان علاقة تكافؤ وإيجاد صنف: `4` درجات.', 'هل `P` تجزئة؟ وليش: `2` درجة.')] }
];

/* texts of the chapter's home page, test and sheet (Arabic strings: backticks rule) */
const INFO = {
  title: 'علاقات التكافؤ من الصفر',
  eyebrow: 'رياضيات `131` · الفصل `9`: علاقات التكافؤ',
  h1: 'تخلص الفصل `9` الليلة',
  lead: 'سبع دروس تبدأ من الصفر. كل درس يمشي معك خطوة خطوة: فكرة، بعدها سؤال صغير، بعدها طريقة الحل ومثال محلول، وتمارين تتصحح فوراً، وآخر شي أسئلة الاختبارات السابقة على نفس الدرس.',
  mine: 'خطتك الليلة',
  crumb: 'خطة الليلة',
  testCard: '`8` أسئلة، `16` درجة، `40` دقيقة، بأسلوب نهائي `1447`. خلّه لبكرة الصبح بعد ما تخلص الدروس.',
  sheetCard: 'الفصل كله في صفحة: التعاريف، قوالب البرهان، والفخاخ.',
  testLead: '`8` أسئلة، `16` درجة، `40` دقيقة. بأسلوب نهائي `1447`، وكل أسئلته جديدة.',
  mins: 40
};
window.CH9 = { LESSONS: [], META, PLAN, TEST, SHEET, INFO };
}
