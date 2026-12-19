'use strict';
{
/* Chapter 11 (cardinalities of sets): lesson list, today's plan, mock test, summary sheet, home-page texts.
   Each lesson lives in its own file (c11l0.js ... c11l5.js) and sets CH11.LESSONS[n].
   Arabic strings: wrap every number, English word and math symbol in backticks: `11.20`, `|A| = |B|`.
   English strings (E blocks, options with e, proof lines, steps): no Arabic. */
const A = a => ({ a }), E = e => ({ e });
const UL = (...ul) => ({ ul });

/* ================= lessons ================= */
const META = [
  { n: 0, t: 'أدوات من الفصل `10`', sec: '', mins: 10,
    sub: 'قالب التقابل اللي يقوم عليه الفصل كله، والمجموعات اللي بتشوفها (و `ℕ` يبدأ من `1`)، والخط المستقيم من فترة لفترة.',
    goal: ['تكتب قالب التقابل: الدالة، وإن صورها داخل المجال المقابل، والتباين، والشمول.', 'تعرف إن `ℕ = {1, 2, 3, …}`، وتقرا `ℤ⁻` و `E` و `(0, 1)`.', 'تطلع الخط `f(x) = mx + k` من فترة لفترة.'] },
  { n: 1, t: 'نفس الحجم', sec: '11.1', mins: 20,
    sub: '`|A| = |B|` معناها فيه تقابل. نشوف ليش الجزء ممكن يساوي الكل في اللانهائي، ونبرهن إن «نفس الحجم» علاقة تكافؤ، ونحل فراغات نهائي `1445`.',
    goal: ['تكتب تعريف المجموعتين المتكافئتين بالإنجليزي.', 'تبرهن `|ℕ| = |{2, 4, 6, …}|` بالقالب.', 'تبرهن إن `≈` علاقة تكافؤ، وتحل فراغات المجموعات المنتهية.'] },
  { n: 2, t: 'المجموعات المعدودة', sec: '11.2', mins: 30,
    sub: '`denumerable` يعني تقدر ترقّمها `1, 2, 3, …`، و `countable` يعني منتهية أو `denumerable`. نرقّم `ℤ`، ونحل أسئلة «ابنِ تقابل» اللي جات بـ `2` و `4` و `4` درجات.',
    goal: ['تفرق بين `denumerable` و `countable` و `uncountable`.', 'تبرهن إن مجموعة `denumerable` بتقابل مع `ℕ`.', 'تحل `|E| = |ℤ|` و `|ℤ⁻| = |ℕ|` و `{1/n}` مثل نموذج الإجابة.'] },
  { n: 3, t: 'نبني مجموعات معدودة', sec: '11.2', mins: 20,
    sub: 'أربع أدوات تعطيك مجموعات معدودة بدون ما تبني تقابل بيدك: المجموعة الجزئية، والاتحاد، والضرب `A × B`، و `ℚ`.',
    goal: ['تستخدم: أي مجموعة جزئية لا نهائية من مجموعة `denumerable` تكون `denumerable`.', 'تبرهن إن اتحاد مجموعتين `denumerable` منفصلتين `denumerable`.', 'تعرف ليش `ℕ × ℕ` و `ℚ` معدودة.'] },
  { n: 4, t: 'غير المعدودة', sec: '11.3', mins: 35,
    sub: 'البرهان القطري إن `(0, 1)` غير معدودة، اللي جا بـ `3` درجات في نهائيين، وبعده `ℝ` والأعداد غير النسبية، وإن كل الفترات لها حجم `ℝ`.',
    goal: ['تكتب البرهان القطري كامل بالقالب.', 'تبرهن إن مجموعة غير معدودة بالاحتواء أو بالاتحاد.', 'تعطي أمثلة: معدودة لا نهائية، وغير معدودة، ولا نهائيتين مو متكافئتين.'] },
  { n: 5, t: 'المقارنة وكانتور', sec: '11.4–11.5', mins: 25,
    sub: '`|A| ≤ |B|` معناها فيه دالة متباينة. نبرهن نظرية كانتور `|A| < |P(A)|` اللي جات بـ `3` درجات، ونعرف نظرية `Schröder–Bernstein`.',
    goal: ['تعرف `|A| ≤ |B|` و `|A| < |B|` و `ℵ₀` و `c`.', 'تكتب برهان كانتور، وتطلع `B = {x : x ∉ g(x)}` على مثال.', 'تستخدم `Schröder–Bernstein`، وتنفي عبارة بمثال مضاد.'] }
];

/* today: lessons in order with breaks; times are computed from the moment the student presses start */
const PLAN = [
  { L: 0 }, { L: 1, star: 'تعريف المجموعتين المتكافئتين جا بدرجتين في نهائيي `1445`.' },
  { brk: 1, mins: 5, a: 'قوم من مكانك واشرب موية.' },
  { L: 2, star: 'أهم درس: «ابنِ تقابل» جا بـ `2` و `4` و `4` درجات.' },
  { L: 3 },
  { brk: 1, mins: 10, a: 'استراحة أطول. لو هذا وقت الغدا أو الصلاة، خذ راحتك، والأوقات تنحسب من جديد بزر تحت.' },
  { L: 4, star: 'البرهان القطري جا بـ `3` درجات في نهائيي `1445`، والأمثلة تكررت ثلاث مرات.' },
  { brk: 1, mins: 5, a: 'قوم من مكانك واشرب موية.' },
  { L: 5 },
  { rev: 1, mins: 15, t: 'مراجعة سريعة', a: 'افتح «أسئلة الاختبارات» واكتب كل سؤال مرة ثانية في ورقة، بعدين اقرأ الملخص مرة وحدة.' }
];

/* ================= mock test (16 marks, 40 minutes): Final 1447 style, all questions new ================= */
const TEST = [
  { id: 't1', l: 4, q: [E('Give an example of a denumerable set and an uncountable set, other than ℕ and ℝ.')],
    parts: [{ w: 'self', mk: 1, model: [E('ℤ is denumerable, and the open interval (0, 1) is uncountable.'), A('أي مثال صحيح ياخذ الدرجة: `ℤ` أو `ℚ` أو `E` للأولى، و `(0, 1)` أو الأعداد غير النسبية للثانية.')],
      rub: [{ a: 'مجموعة `denumerable` صحيحة غير `ℕ`.', m: 0.5 }, { a: 'مجموعة غير معدودة صحيحة غير `ℝ`.', m: 0.5 }] }] },
  { id: 't2', l: 2, q: [E('When is a set A called denumerable?')],
    parts: [{ w: 'choice', mk: 1, opts: [{ e: 'When |A| = |ℕ|, that is, there is a bijective function from ℕ to A.' }, { e: 'When A is finite or |A| = |ℕ|.' }, { e: 'When A is infinite.' }, { e: 'When there is a one-to-one function from A to ℕ.' }], ok: 0,
      why: ['`denumerable` يعني نفس حجم `ℕ` بالضبط.', 'هذا تعريف `countable`: يدخل فيه المنتهي.', '`ℝ` لا نهائية وما هي `denumerable`.', 'هذي تعطي `|A| ≤ |ℕ|` بس: `A` ممكن تكون منتهية.'] }] },
  { id: 't3', l: 2, q: [E('Let O be the set of odd integers. Prove that |O| = |ℤ|.')],
    parts: [{ w: 'self', mk: 2, model: [E('Define f : ℤ → O by f(n) = 2n + 1. If n ∈ ℤ, then 2n + 1 is odd, so f(n) ∈ O.\nOne-to-one: if f(n₁) = f(n₂), then 2n₁ + 1 = 2n₂ + 1, so n₁ = n₂.\nOnto: let m ∈ O. Then m = 2k + 1 for some k ∈ ℤ. Choose n = k ∈ ℤ. Then f(n) = 2k + 1 = m.\nSo f is bijective, and |O| = |ℤ|.')],
      rub: [{ a: 'عرّفت `f(n) = 2n + 1` من `ℤ` إلى `O`، وبرهنت التباين.', m: 1 }, { a: 'برهنت الشمول بـ `m = 2k + 1` و `n = k`، وختمت بـ `|O| = |ℤ|`.', m: 1 }] }] },
  { id: 't4', l: 4, q: [E('Prove that the open intervals (0, 1) and (2, 5) are numerically equivalent.')],
    parts: [
      { w: 'choice', mk: 1, a: 'الدالة: `f(x) =`', opts: [{ e: '3x + 2' }, { e: '5x + 2' }, { e: '2x + 3' }, { e: '3x + 5' }], ok: 0,
        why: ['`f(0) = 2` و `f(1) = 5`، والميل `(5 − 2)/(1 − 0) = 3`.', '`f(1) = 7`، برا `(2, 5)`.', '`f(0) = 3`: الطرف `0` لازم يروح لـ `2`.', '`f(0) = 5`: الطرف اليسار لازم يروح لليسار.'] },
      { w: 'self', mk: 2, a: 'اكتب البرهان في ورقة، بعدين صحح نفسك.', model: [E('Define f : (0, 1) → (2, 5) by f(x) = 3x + 2. If 0 < x < 1, then 0 < 3x < 3, so 2 < 3x + 2 < 5.\nOne-to-one: if f(x₁) = f(x₂), then 3x₁ + 2 = 3x₂ + 2, so x₁ = x₂.\nOnto: let y ∈ (2, 5). Choose x = (y − 2)/3. Since 2 < y < 5, 0 < y − 2 < 3, so 0 < x < 1, and f(x) = (y − 2) + 2 = y.\nSo f is bijective, and (0, 1) and (2, 5) are numerically equivalent.')],
        rub: [{ a: 'بيّنت إن `f(x) ∈ (2, 5)` لكل `x ∈ (0, 1)`.', m: 0.5 }, { a: 'برهنت التباين.', m: 0.5 }, { a: 'اخترت `x = (y − 2)/3`، وبيّنت إنه في `(0, 1)`.', m: 0.5 }, { a: 'عوّضت وطلع `f(x) = y`، وختمت.', m: 0.5 }] }
    ] },
  { id: 't5', l: 4, q: [E('(a) In the proof that (0, 1) is uncountable, suppose\nf(1) = 0.2513…,  f(2) = 0.7550…,  f(3) = 0.3651…,  f(4) = 0.9128… .\nWrite the first four digits of b (bᵢ = 4 if aᵢᵢ = 5, and bᵢ = 5 if aᵢᵢ ≠ 5).\n(b) Prove that ℝ − ℤ is uncountable.')],
    parts: [
      { w: 'num', mk: 1, a: '`(a)`', f: [{ l: 'b₁ =', ans: 5 }, { l: 'b₂ =', ans: 4 }, { l: 'b₃ =', ans: 4 }, { l: 'b₄ =', ans: 5 }] },
      { w: 'self', mk: 2, a: '`(b)` اكتب البرهان في ورقة، بعدين صحح نفسك.', model: [E('Assume, to the contrary, that ℝ − ℤ is countable. Since ℝ − ℤ is infinite, it is denumerable.\nAlso ℤ is denumerable, and (ℝ − ℤ) ∩ ℤ = ∅.\nThe union of two disjoint denumerable sets is denumerable, so ℝ = (ℝ − ℤ) ∪ ℤ is denumerable.\nThis contradicts the fact that ℝ is uncountable. Hence ℝ − ℤ is uncountable.')],
        rub: [{ a: 'بديت بالتناقض: `ℝ − ℤ` معدودة، فهي `denumerable`.', m: 0.5 }, { a: 'ذكرت إن `ℤ` `denumerable`، والثنتين منفصلتين.', m: 0.5 }, { a: 'طلعت إن `ℝ` اتحادهم، فـ `ℝ` معدودة.', m: 0.5 }, { a: 'ختمت بالتناقض مع إن `ℝ` غير معدودة.', m: 0.5 }] }
    ],
    sol: [E('(a) a₁₁ = 2, a₂₂ = 5, a₃₃ = 5, a₄₄ = 8, so b = 0.5445… . It differs from f(n) in the n-th digit.')] },
  { id: 't6', l: 5, q: [E('Let A = {1, 2, 3} and let g : A → P(A) be given by\ng(1) = {1, 2},  g(2) = ∅,  g(3) = {1, 3}.\n(a) Find B = {x ∈ A : x ∉ g(x)}.\n(b) Explain why B is not an image of g.\n(c) Show that f : A → P(A), f(x) = {x} is one-to-one.')],
    parts: [
      { w: 'choice', mk: 1, a: '`(a)` `B =`', opts: [{ e: '{2}' }, { e: '{1, 3}' }, { e: '∅' }, { e: '{1, 2, 3}' }], ok: 0,
        why: ['`1 ∈ g(1)` و `3 ∈ g(3)`، فيطلعون. و `2 ∉ g(2) = ∅`، فيدخل.', 'هذي العناصر اللي **داخل** صورها. `B` للي برا صورها.', '`2 ∉ g(2)`، فـ `2 ∈ B`.', '`1 ∈ g(1)`، فـ `1 ∉ B`.'] },
      { w: 'self', mk: 1, a: '`(b)` اكتب السبب في ورقة، بعدين صحح نفسك.', model: [E('B = {2} differs from every g(x) at the element x itself:\n1 ∈ g(1) but 1 ∉ B;  2 ∉ g(2) but 2 ∈ B;  3 ∈ g(3) but 3 ∉ B.\nSo B ≠ g(x) for every x ∈ A, and g is not onto.')],
        rub: [{ a: 'قارنت `B` بكل صورة عند العنصر نفسه.', m: 0.5 }, { a: 'ختمت إن `B` مو صورة، فـ `g` مو شاملة.', m: 0.5 }] },
      { w: 'order', mk: 1, a: '`(c)` رتّب البرهان:', steps: ['Let f(x₁) = f(x₂), where x₁, x₂ ∈ A.', 'Then {x₁} = {x₂}.', 'So x₁ = x₂, and f is one-to-one.'], bad: ['Assume that x₁ = x₂.'] }
    ] },
  { id: 't7', l: 3, q: [E('Prove or disprove:\n(a) If A ⊆ B and B is denumerable, then A is denumerable.\n(b) If A ⊆ ℚ and A is infinite, then A is denumerable.')],
    parts: [
      { w: 'choice', mk: 1, a: '`(a)`', opts: [{ a: 'خطأ: `A = {1}` و `B = ℕ`. `A` منتهية، فمو `denumerable`.' }, { a: 'صحيحة: أي مجموعة جزئية من `denumerable` تكون `denumerable`.' }, { a: 'خطأ: `A = ℕ` و `B = ℝ`.' }], ok: 0,
        why: ['مثال مضاد واحد بأرقام يكفي.', 'النظرية تقول: الجزئية **اللا نهائية**. والمنتهية معدودة بس مو `denumerable`.', '`B = ℝ` مو `denumerable`، فهذا ما يحقق الشرط.'] },
      { w: 'choice', mk: 1, a: '`(b)`', opts: [{ a: 'صحيحة: `ℚ` `denumerable`، و `A` مجموعة جزئية لا نهائية منها.' }, { a: 'خطأ: `ℚ` غير معدودة.' }, { a: 'خطأ: `A = (0, 1)`.' }], ok: 0,
        why: ['هذي النظرية بالضبط.', '`ℚ` `denumerable`، مع إنها كثيفة.', '`(0, 1)` مو مجموعة جزئية من `ℚ`: فيها أعداد غير نسبية.'] }
    ] },
  { id: 't8', l: 1, q: [E('Let A = {x ∈ ℤ : x² < 5}. If C ≈ A, find |C|.')],
    parts: [{ w: 'num', mk: 1, f: [{ l: '|C| =', ans: 5 }] }],
    sol: [E('A = {−2, −1, 0, 1, 2}, so |A| = 5. Since C ≈ A, |C| = |A| = 5.')] }
];

/* ================= one-page summary ================= */
const SHEET = [
  { h: 'التعاريف', b: [E('Same cardinality: |A| = |B| if there is a bijective function from A to B (A and B are numerically equivalent, A ≈ B).\nFinite: ∅, or |A| = n for some n ∈ ℕ. Infinite: not finite.\nDenumerable: |A| = |ℕ|, that is, A = {a₁, a₂, a₃, …} with no repetition.\nCountable: finite or denumerable.\nUncountable: not countable (infinite and not equivalent to ℕ).\n|A| ≤ |B|: there is a one-to-one function from A to B.\n|A| < |B|: there is a one-to-one function from A to B, but no bijective function.\nℵ₀ = |ℕ|,  c = |ℝ|,  ℵ₀ < c.'), A('تذكر: `ℕ = {1, 2, 3, …}` في كتابنا.')] },
  { h: 'قالب «`|A| = |B|`»', b: [E('Define f : A → B by f(x) = … .\nIf x ∈ A, then f(x) ∈ B, because … .\nOne-to-one: let f(x₁) = f(x₂). Then … , so x₁ = x₂.\nOnto: let y ∈ B. Choose x = … . Then x ∈ A and f(x) = y.\nSo f is bijective, and |A| = |B|.'), A('الدوال اللي تتكرر: `2n` للزوجية، و `2n + 1` للفردية، و `−z` للسالبة، و `1/n ↦ n`، والخط `mx + k` بين فترتين.')] },
  { h: 'البرهان القطري', b: [E('Assume (0, 1) is countable. It is infinite, so there is a bijection f : ℕ → (0, 1).\nWrite f(n) = 0.aₙ₁aₙ₂aₙ₃… (no expansion ending in repeated 9s).\nDefine b = 0.b₁b₂b₃…, where bᵢ = 4 if aᵢᵢ = 5, and bᵢ = 5 if aᵢᵢ ≠ 5.\nThen b ∈ (0, 1), and b ≠ f(n) for every n, since they differ in the n-th digit.\nSo f is not onto, a contradiction. Hence (0, 1) is uncountable.')] },
  { h: 'كانتور', b: [E('If A = ∅: |A| = 0 < 1 = |P(A)|.\nf : A → P(A), f(x) = {x} is one-to-one, so |A| ≤ |P(A)|.\nAssume g : A → P(A) is bijective. Let B = {x ∈ A : x ∉ g(x)}. Then B = g(y) for some y ∈ A.\nIf y ∈ B, then y ∉ g(y) = B. If y ∉ B, then y ∈ g(y) = B. A contradiction.\nSo |A| < |P(A)|.')] },
  { h: 'الحقائق', b: [E('Denumerable: ℕ, ℤ, 2ℤ, ℚ, ℕ × ℕ.\nUncountable: (0, 1), ℝ, the irrational numbers, P(ℕ). Every interval (a, b) has |(a, b)| = |ℝ|.\nEvery infinite subset of a denumerable set is denumerable; every subset of a countable set is countable.\nA, B disjoint and denumerable ⟹ A ∪ B denumerable.  A, B denumerable ⟹ A × B denumerable.\nA ⊆ B and A uncountable ⟹ B uncountable.\nEvery two denumerable sets are equivalent; a denumerable set and an uncountable set are not.\nSchröder–Bernstein: |A| ≤ |B| and |B| ≤ |A| ⟹ |A| = |B|.')] },
  { h: 'الفخاخ', b: [UL(
    '`countable` يشمل المنتهي: «كل معدودة لا نهائية» خطأ.',
    '«لا نهائية» ما تعني `denumerable`: `ℝ` لا نهائية وغير معدودة.',
    'الجزء ممكن يساوي الكل: `E ⊊ ℤ` و `|E| = |ℤ|`.',
    '`ℚ` معدودة مع إنها كثيفة.',
    'في الشمول قل ليش `x ∈ A`، وفي البداية قل ليش `f(x) ∈ B`.',
    'في القطري استخدم `4` و `5`، مو `0` و `9`.',
    '`|A| ≤ |B|` تحتاج دالة **متباينة** من `A` إلى `B`.',
    'في الأمثلة لا تكتب مجموعة منتهية مكان اللا نهائية، ولا `ℚ` مكان غير المعدودة.')] },
  { h: 'وزن الفصل في النهائيات', b: [UL('كل نهائي فيه من الفصل بين `3` و `6` درجات من `40`.', 'نهائي `1447`: مثال بدرجة، و `|E| = |ℤ|` بدرجتين.', 'المتوقع: «ابنِ تقابل» بـ `2` إلى `4` درجات، ومثال أو تعريف بدرجة، وأحياناً القطري أو كانتور بـ `3`.')] }
];

/* texts of the chapter's home page, test and sheet */
const INFO = {
  title: 'أحجام المجموعات من الصفر',
  eyebrow: 'رياضيات `131` · الفصل `11`: أحجام المجموعات',
  h1: 'تخلص الفصل `11` اليوم',
  lead: 'ست دروس تبدأ من الصفر، بنفس طريقة الفصلين `9` و `10`: فكرة، بعدها سؤال صغير، بعدها طريقة الحل ومثال محلول، وتمارين الكتاب، وآخر شي أسئلة الاختبارات السابقة على نفس الدرس. والفكرة اللي تمشي معك من أول درس: نفس الحجم يعني تقدر تزاوج العناصر واحد لواحد.',
  mine: 'خطتك اليوم',
  crumb: 'خطة اليوم',
  testCard: '`8` أسئلة، `16` درجة، `40` دقيقة، بأسلوب نهائي `1447`. خلّه بعد ما تخلص الدروس كلها.',
  sheetCard: 'الفصل كله في صفحة: التعاريف، والقالبين، والحقائق، والفخاخ.',
  testLead: '`8` أسئلة، `16` درجة، `40` دقيقة. بأسلوب نهائي `1447`، وكل أسئلته جديدة.',
  mins: 40
};

window.CH11 = { LESSONS: [], META, PLAN, TEST, SHEET, INFO };
}
