'use strict';
{
/* Chapter 11, lesson 4 (section 11.3): uncountable sets. The diagonal argument for (0, 1) (the slides' example
   b = 0.545… as a worked example, then the template C4), the consequences (ℝ, a denumerable set is never equivalent
   to an uncountable one), every interval has the size of ℝ, a line between intervals (worked), and the union argument
   for the irrational numbers. Exam items: the diagonal proof, the definition, and the examples.
   Arabic strings: every number, Latin letter and math symbol goes inside backticks. English goes in E(). */
const A = a => ({ a }), E = e => ({ e });
const UL = (...ul) => ({ ul }), HL = hl => ({ hl }), NOTE = note => ({ note });
const TF = [{ a: 'صح' }, { a: 'خطأ' }];

window.CH11.LESSONS[4] = { steps: [
  { k: 'idea', h: 'فيه لا نهائية أكبر', b: [
    A('كل المجموعات اللا نهائية اللي شفناها لين الحين معدودة: `ℕ` و `ℤ` و `ℚ` و `ℕ × ℕ`. فهل كل مجموعة لا نهائية معدودة؟ **لا**. كانتور برهن إن `(0, 1)` ما تنرقّم.'),
    A('الخطة: نفترض إن فيه ترقيم لـ `(0, 1)`، يعني قائمة فيها كل أعدادها، ونبني عدد من `(0, 1)` **مو موجود** في القائمة. فالقائمة ناقصة، وهذا تناقض.'),
    A('نكتب كل عدد بخاناته العشرية، ونمشي على **القطر**: الخانة الأولى من العدد الأول، والثانية من الثاني، وهكذا. ونبني `b` يختلف عن كل عدد في خانته اللي على القطر:'),
    E('f(1) = 0.a₁₁ a₁₂ a₁₃ …\nf(2) = 0.a₂₁ a₂₂ a₂₃ …\nf(3) = 0.a₃₁ a₃₂ a₃₃ …\n\nbᵢ = 4 if aᵢᵢ = 5,   bᵢ = 5 if aᵢᵢ ≠ 5.'),
    HL('ليش `4` و `5`؟ لأن فيه أعداد لها كتابتين، مثل `0.4000… = 0.3999…`. والرقمين `4` و `5` يضمنون إن `b` له كتابة وحدة، فما يقدر يكون عدد من القائمة بكتابة ثانية.')
  ] },
  { k: 'worked', id: 'w1', h: 'مثال السلايدات: ابنِ `b`', q: [E('Suppose f(1) = 0.31717…, f(2) = 0.151515…, f(3) = 0.04000… . Find the first three digits of b.')],
    steps: [
      { th: 'الخانة الأولى من العدد الأول: `3`، مو `5`، فـ `b₁ = 5`.', wr: 'a₁₁ = 3 ≠ 5, so b₁ = 5.' },
      { th: 'الخانة الثانية من العدد الثاني: `5`، فـ `b₂ = 4`.', wr: 'a₂₂ = 5, so b₂ = 4.' },
      { th: 'الخانة الثالثة من العدد الثالث: `0`، مو `5`، فـ `b₃ = 5`.', wr: 'a₃₃ = 0 ≠ 5, so b₃ = 5.' },
      { th: '`b` يختلف عن `f(n)` في الخانة رقم `n`، لكل `n`. فـ `b` مو في القائمة.', wr: 'b = 0.545… differs from f(1) in digit 1, from f(2) in digit 2, from f(3) in digit 3, and so on.\nSo b ≠ f(n) for every n ∈ ℕ.' }
    ] },
  { k: 'gen', h: 'خانات `b`', b: [A('قائمة جديدة كل مرة. امشِ على القطر، واكتب خانات `b`: `4` لو الخانة `5`، وإلا `5`.')], g: 'diag' },
  { k: 'method', h: 'البرهان القطري: `(0, 1)` غير معدودة',
    do: ['افترض العكس: `(0, 1)` معدودة. ولأنها لا نهائية، فهي `denumerable`، فيه تقابل `f : ℕ → (0, 1)`.', 'اكتب `f(n) = 0.aₙ₁aₙ₂aₙ₃…`، بالكتابة اللي ما تنتهي بـ `9` متكررة.', 'عرّف `b`: الخانة `bᵢ = 4` لو `aᵢᵢ = 5`، وإلا `bᵢ = 5`.', '`b ∈ (0, 1)`، و `b ≠ f(n)` لكل `n`، لأنهم يختلفون في الخانة رقم `n`.', 'فـ `f` مو شاملة، وهذا تناقض. إذن `(0, 1)` غير معدودة.'],
    wl: 'اللي ينكتب:',
    write: 'Assume, to the contrary, that (0, 1) is countable. Since (0, 1) is infinite, it is denumerable,\nso there is a bijective function f : ℕ → (0, 1).\nWrite f(n) = 0.aₙ₁aₙ₂aₙ₃… (the expansion that does not end in repeated 9s).\nDefine b = 0.b₁b₂b₃…, where bᵢ = 4 if aᵢᵢ = 5, and bᵢ = 5 if aᵢᵢ ≠ 5.\nThen b ∈ (0, 1), and b ≠ f(n) for every n ∈ ℕ, since b and f(n) differ in the n-th digit\n(b has only the digits 4 and 5, so it has only one expansion).\nSo f is not onto, a contradiction. Hence (0, 1) is uncountable.',
    traps: ['ابدأ بالتناقض: `Assume, to the contrary`.', 'لا تنسى «لا نهائية، فهي `denumerable`»: المعدودة ممكن تكون منتهية.', 'استخدم `4` و `5`، مو `0` و `9`.', 'قل ليش `b` مو في القائمة: يختلف عن `f(n)` في الخانة رقم `n`.'] },
  { k: 'check', id: 'c1', h: 'رتّب البرهان', q: [E('Prove that the open interval (0, 1) is uncountable.')],
    p: { w: 'order', steps: ['Assume, to the contrary, that (0, 1) is countable. Since it is infinite, there is a bijection f : ℕ → (0, 1).', 'Write f(n) = 0.aₙ₁aₙ₂aₙ₃… (no expansion ending in repeated 9s).', 'Define b = 0.b₁b₂b₃…, where bᵢ = 4 if aᵢᵢ = 5, and bᵢ = 5 if aᵢᵢ ≠ 5.', 'Then b ∈ (0, 1) and b differs from every f(n) in the n-th digit, so f is not onto.', 'This is a contradiction. Hence (0, 1) is uncountable.'],
      bad: ['Since (0, 1) is infinite, it is uncountable.'] } },

  { k: 'idea', h: 'النتائج: `ℝ`، والأمثلة، والتعريف', b: [
    E('Theorem. If A ⊆ B and A is uncountable, then B is uncountable.\nCorollary. ℝ is uncountable, since (0, 1) ⊆ ℝ.\nTheorem. Every two denumerable sets are numerically equivalent.\nTheorem. A denumerable set and an uncountable set are not numerically equivalent.'),
    A('يعني `ℕ` و `ℝ` لا نهائيتين ومو متكافئتين. وهذا جواب سؤال «أعط مجموعتين لا نهائيتين غير متكافئتين» اللي تكرر في ميد `2` مرتين.'),
    E('Definition. A set is uncountable if it is not countable, that is, it is infinite and not equivalent to ℕ.'),
    HL('أمثلة جاهزة: `denumerable`: `ℕ` و `ℤ` و `ℚ` و `E`. غير معدودة: `ℝ` و `(0, 1)` والأعداد غير النسبية.')
  ] },
  { k: 'gen', h: 'وش نوع المجموعة؟', b: [A('مجموعة جديدة كل مرة: منتهية، ولا `denumerable`، ولا غير معدودة؟ وتذكر إن المنتهية والـ `denumerable` كلها معدودة.')], g: 'card' },

  { k: 'idea', h: 'كل الفترات بحجم `ℝ`', b: [
    A('من `(0, 1)` إلى أي فترة `(a, b)`: الخط المستقيم من الدرس `0`. وإلى `ℝ` كلها؟ فيه دالة تمد الفترة لين اللا نهاية:'),
    E('Theorem. f : (−1, 1) → ℝ, f(x) = x/(1 − |x|) is bijective. So (−1, 1), (0, 1) and ℝ are numerically equivalent.'),
    A('لما `x` يقرب من `1`، المقام يقرب من صفر، فـ `f(x)` يكبر بلا حد. ومع ذلك كل `r` له أصل واحد: `x = r/(1 + |r|)`.'),
    HL('فكل فترة مفتوحة، مهما كانت قصيرة، لها نفس حجم `ℝ`: `|(0, 1)| = |ℝ| = c`.')
  ] },
  { k: 'worked', id: 'w2', h: 'فترتين متكافئتين', q: [E('Prove that the open intervals (0, 1) and (3, 7) are numerically equivalent.')],
    steps: [
      { th: 'الخط: `0` يروح لـ `3`، و `1` لـ `7`. الميل `(7 − 3)/(1 − 0) = 4`.', wr: 'Define f : (0, 1) → (3, 7) by f(x) = 4x + 3.' },
      { th: 'الصورة داخل `(3, 7)`: نضرب المتباينة ونجمع.', wr: 'If 0 < x < 1, then 0 < 4x < 4, so 3 < 4x + 3 < 7. Thus f(x) ∈ (3, 7).' },
      { th: 'متباينة.', wr: 'One-to-one: if f(x₁) = f(x₂), then 4x₁ + 3 = 4x₂ + 3, so x₁ = x₂.' },
      { th: 'شاملة: نحل `y = 4x + 3`، ونبيّن إن `x` داخل `(0, 1)`.', wr: 'Onto: let y ∈ (3, 7). Choose x = (y − 3)/4. Since 3 < y < 7, 0 < y − 3 < 4, so 0 < x < 1.\nThen f(x) = (y − 3) + 3 = y.' },
      { th: 'نختم.', wr: 'So f is bijective, and (0, 1) and (3, 7) are numerically equivalent.' }
    ] },

  { k: 'idea', h: 'غير معدودة بالاتحاد: الأعداد غير النسبية', b: [
    A('تمرين `11.20`: الأعداد غير النسبية `I` غير معدودة. البرهان بالتناقض: لو كانت معدودة، صارت `ℝ = ℚ ∪ I` اتحاد مجموعتين معدودتين، فمعدودة. وهذا غلط.'),
    E('If I were countable, then ℝ = ℚ ∪ I would be the union of two countable sets, so ℝ would be countable, a contradiction.'),
    HL('نفس الفكرة لأي مجموعة مثل `ℝ − ℤ` أو `ℝ − ℕ`: لو شلت من `ℝ` مجموعة معدودة، اللي يبقى غير معدود.')
  ] },

  { k: 'book', h: 'تمارين الخطة: `11.20` و `11.23` و `11.25` و `11.29`', b: [A('`11.23` و `11.29` نفس سؤال «فترتين متكافئتين» المتوقع. اكتبهم كاملين في ورقة.')], items: [
    { id: 'k20', src: 'تمرين `11.20` · مهم للاختبار', q: [E('Prove that the set of irrational numbers is uncountable.')],
      p: { w: 'order', steps: ['Assume, to the contrary, that the set I of irrational numbers is countable.', 'ℚ is denumerable, so ℝ = ℚ ∪ I is a union of two countable sets.', 'So ℝ is countable.', 'This contradicts the fact that ℝ is uncountable. Hence I is uncountable.'], bad: ['Since I is infinite, I is uncountable.'] } },
    { id: 'k23', src: 'تمرين `11.23` · مهم للاختبار', q: [E('(a) Prove that the function f : (0, 1) → (0, 2) defined by f(x) = 2x is bijective.\n(b) Explain why (0, 1) and (0, 2) have the same cardinality.\n(c) Let a, b ∈ ℝ, where a < b. Prove that (0, 1) and (a, b) have the same cardinality.')],
      parts: [
        { w: 'self', a: '`(a)` و `(b)`: اكتبهم في ورقة، بعدين صحح نفسك:', model: [E('(a) If 0 < x < 1, then 0 < 2x < 2, so f(x) ∈ (0, 2).\nOne-to-one: if 2x₁ = 2x₂, then x₁ = x₂.\nOnto: let y ∈ (0, 2). Choose x = y/2. Then 0 < x < 1 and f(x) = y.\n(b) f is a bijection from (0, 1) to (0, 2), so |(0, 1)| = |(0, 2)|.')],
          rub: [{ a: 'بيّنت إن `2x ∈ (0, 2)`، وبرهنت التباين.' }, { a: 'الشمول بـ `x = y/2 ∈ (0, 1)`، و `(b)` من التقابل.' }] },
        { w: 'choice', a: '`(c)` الدالة من `(0, 1)` إلى `(a, b)`:', xany: 'دالتك ممكن تختلف، مثل `g(x) = b − (b − a)x`. تصلح إذا كانت تقابل من `(0, 1)` إلى `(a, b)`.', opts: [{ e: 'g(x) = a + (b − a)x' }, { e: 'g(x) = (b − a)x' }, { e: 'g(x) = a + bx' }], ok: 0,
          why: ['`g(0) = a` و `g(1) = b`، والميل طول `(a, b)`.', '`g(0) = 0`، والمطلوب `a`.', '`g(1) = a + b`، والمطلوب `b`.'] }
      ] },
    { id: 'k25', src: 'تمرين `11.25`', q: [E('Consider the function g : (−1, 1) → ℝ defined by g(x) = x/(1 − x²).\n(a) Prove that g is onto.  (b) Prove that g is one-to-one.  (c) What conclusion can be made?')],
      parts: [
        { w: 'choice', a: '`(b)` من `g(a) = g(b)` تطلع:', opts: [{ e: '(a − b)(1 + ab) = 0' }, { e: '(a − b)(1 − ab) = 0' }, { e: 'a² = b²' }], ok: 0,
          why: ['`a(1 − b²) = b(1 − a²)` يعطي `a − b + ab(a − b) = 0`. و `1 + ab > 0` لأن `|ab| < 1`، فـ `a = b`.', 'افتح الأقواس من جديد: `a − ab² = b − a²b`.', 'ما تطلع `a² = b²`. اضرب في المقامين.'] },
        { w: 'self', a: '`(a)` و `(c)`: اكتبهم في ورقة، بعدين صحح نفسك:', model: [E('(a) Let r ∈ ℝ. If r = 0, take x = 0. If r ≠ 0, take x = (−1 + √(1 + 4r²))/(2r), a root of rx² + x − r = 0.\nSince √(1 + 4r²) < 1 + 2|r|, we get |x| < 1, so x ∈ (−1, 1), and rx² + x − r = 0 gives g(x) = x/(1 − x²) = r.\n(c) g is bijective, so |(−1, 1)| = |ℝ|.')],
          rub: [{ a: 'حليت `g(x) = r` لـ `x`، وبيّنت إن `|x| < 1`.' }, { a: '`(c)`: تقابل، فـ `|(−1, 1)| = |ℝ|`.' }] }
      ] },
    { id: 'k29', src: 'تمرين `11.29` · مهم للاختبار', q: [E('How do the cardinalities of the sets [0, 1] and [1, 3] compare? Justify your answer.')],
      parts: [
        { w: 'choice', a: 'الدالة من `[0, 1]` إلى `[1, 3]`:', xany: 'دالتك ممكن تختلف، مثل `f(x) = 3 − 2x`. تصلح إذا كانت تقابل من `[0, 1]` إلى `[1, 3]`.', opts: [{ e: 'f(x) = 2x + 1' }, { e: 'f(x) = x + 1' }, { e: 'f(x) = 3x' }], ok: 0,
          why: ['`f(0) = 1` و `f(1) = 3`.', '`f(1) = 2`: ما توصل لـ `3`، فمو شاملة.', '`f(0) = 0`، برا `[1, 3]`.'] },
        { w: 'self', a: 'اكتب البرهان، بعدين صحح نفسك:', model: [E('They have the same cardinality. Define f : [0, 1] → [1, 3] by f(x) = 2x + 1.\nIf 0 ≤ x ≤ 1, then 1 ≤ 2x + 1 ≤ 3.\nOne-to-one: if 2x₁ + 1 = 2x₂ + 1, then x₁ = x₂.\nOnto: let y ∈ [1, 3]. Choose x = (y − 1)/2. Then 0 ≤ x ≤ 1 and f(x) = y.\nSo f is bijective, and |[0, 1]| = |[1, 3]|.')],
          rub: [{ a: 'قلت إن لهم نفس الحجم، وعرّفت `2x + 1` وبيّنت إن صورتها في `[1, 3]`.' }, { a: 'برهنت التباين.' }, { a: 'الشمول بـ `x = (y − 1)/2 ∈ [0, 1]`.' }] }
      ] }
  ] },
  { k: 'book', opt: 1, h: 'تمارين مكررة أو ما جت في الاختبارات', b: [A('مهاراتها تدربت عليها فوق مرتين، أو ما جت في أي اختبار سابق. ما تحتاجها إلا لو عندك وقت زيادة، وما تنحسب في تقدمك.')], items: [
    { id: 'k22', src: 'تمرين `11.22`', q: [E('Prove that the open interval (−2, 2) and ℝ are numerically equivalent by finding a bijective function h : (−2, 2) → ℝ.')],
      p: { w: 'self', model: [E('h(x) = x/(2 − |x|).\nOne-to-one: h(a) = h(b) has the same sign on both sides, so a and b have the same sign.\nIf a, b ≥ 0: a(2 − b) = b(2 − a), so a = b. If a, b < 0: a(2 + b) = b(2 + a), so a = b.\nOnto: let r ∈ ℝ. Take x = 2r/(1 + |r|). Then |x| < 2 and 2 − |x| = 2/(1 + |r|), so h(x) = r.')],
        rub: [{ a: 'اخترت `x/(2 − |x|)`، وبرهنت التباين بالإشارة.' }, { a: 'الشمول بـ `x = 2r/(1 + |r|)`.' }] } },
    { id: 'k24', src: 'تمرين `11.24`', q: [E('Prove that ℝ and ℝ⁺ are numerically equivalent.')],
      p: { w: 'self', model: [E('Define f : ℝ → ℝ⁺ by f(x) = eˣ. Then eˣ > 0, so f(x) ∈ ℝ⁺.\nOne-to-one: if eᵃ = eᵇ, then a = ln eᵃ = ln eᵇ = b.\nOnto: let y ∈ ℝ⁺. Choose x = ln y ∈ ℝ. Then f(x) = y.\nSo f is bijective, and |ℝ| = |ℝ⁺|.')],
        rub: [{ a: 'اخترت `eˣ`، وبرهنت التباين بـ `ln`.' }, { a: 'الشمول بـ `x = ln y`.' }] } }
  ] },
  { k: 'exam', items: [
    { id: 'e1', src: 'نهائي `1445` الفصلين الأول والثاني، السؤال `5` (ج)', mk: 3, q: [E('Prove that the open interval (0, 1) is uncountable.')],
      p: { w: 'self', model: [E('Assume, to the contrary, that (0, 1) is countable. Since (0, 1) is infinite, there is a bijection f : ℕ → (0, 1).\nWrite f(n) = 0.aₙ₁aₙ₂aₙ₃… (no expansion ending in repeated 9s).\nDefine b = 0.b₁b₂b₃…, where bᵢ = 4 if aᵢᵢ = 5, and bᵢ = 5 if aᵢᵢ ≠ 5.\nThen b ∈ (0, 1) and b ≠ f(n) for every n, since they differ in the n-th digit.\nSo f is not onto, a contradiction. Hence (0, 1) is uncountable.')],
        rub: [{ a: 'افترضت إنها معدودة، فيه تقابل `f : ℕ → (0, 1)`، وكتبت القائمة.', m: 1 }, { a: 'عرّفت `b` بخانات القطر، بـ `4` و `5`.', m: 1 }, { a: 'بيّنت إن `b` يختلف عن كل `f(n)`، فـ `f` مو شاملة، تناقض.', m: 1 }] } },
    { id: 'e2', src: 'ميد `2` · `1445` الفصل الثاني، السؤال `1.2`', mk: 2, q: [E('When is a set called uncountable?')],
      p: { w: 'choice', opts: [{ e: 'When it is not countable, that is, it is infinite and not equivalent to ℕ.' }, { e: 'When it is infinite.' }, { e: 'When it is not equivalent to ℕ.' }, { e: 'When it is equivalent to ℕ.' }], ok: 0,
        why: ['لا نهائية، ومو مكافئة لـ `ℕ`.', '`ℕ` لا نهائية ومعدودة.', 'المنتهية مو مكافئة لـ `ℕ`، ومع ذلك معدودة.', 'هذي `denumerable`، يعني معدودة.'] } },
    { id: 'e3', src: 'نهائي `1447` السؤال `1(v)`', mk: 1, q: [E('Give an example of two sets, the first countably infinite and the second uncountable.')],
      p: { w: 'self', model: [E('ℕ is countably infinite (denumerable), and ℝ is uncountable.')],
        rub: [{ a: 'الأولى معدودة لا نهائية، مثل `ℕ` أو `ℤ` أو `ℚ`.', m: 0.5 }, { a: 'الثانية غير معدودة، مثل `ℝ` أو `(0, 1)`.', m: 0.5 }] } },
    { id: 'e4', src: 'ميد `2` · `1446` الفصل الثاني و `1445` الفصل الثاني، السؤال `2.5`', mk: 1, q: [E('Give an example of two infinite sets that are not equivalent.')],
      p: { w: 'self', model: [E('ℕ and ℝ. Both are infinite, but ℕ is denumerable and ℝ is uncountable, so there is no bijection from ℕ to ℝ.')],
        rub: [{ a: 'مجموعتين لا نهائيتين: وحدة معدودة ووحدة غير معدودة.', m: 0.5 }, { a: 'قلت ليش ما فيه تقابل.', m: 0.5 }] } },
    { id: 'e5', src: 'نهائي `1443` السؤال `5(a)`', mk: 1, q: [E('True or false: If A and B are infinite sets, then A ≈ B.')],
      p: { w: 'choice', opts: TF, ok: 1, why: ['`ℕ` و `ℝ` لا نهائيتين، و `ℕ` `denumerable` و `ℝ` غير معدودة، فمو متكافئتين.', 'مثال مضاد: `ℕ` و `ℝ`.'] } }
  ] },
  { k: 'sum', b: [UL(
    '`(0, 1)` غير معدودة بالقطري: `bᵢ = 4` لو `aᵢᵢ = 5`، وإلا `5`، فـ `b` مو في القائمة.',
    'لو `A ⊆ B` و `A` غير معدودة، فـ `B` غير معدودة. فـ `ℝ` غير معدودة.',
    '`denumerable` وغير معدودة ما يتكافأن: `ℕ` و `ℝ` مثال للا نهائيتين غير المتكافئتين.',
    'كل فترة مفتوحة بحجم `ℝ`: الخط بين فترتين، و `x/(1 − |x|)` إلى `ℝ`.',
    'غير معدودة بالاتحاد: لو `I` معدودة صارت `ℝ = ℚ ∪ I` معدودة.')] }
] };
}
