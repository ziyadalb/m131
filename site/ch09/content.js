'use strict';
{
/* Content of the chapter 9 site.
   Arabic strings: wrap every number, English word and math symbol in backticks: `9.18`, `x R y`.
   English strings (E blocks, options with e, proof lines, steps): no Arabic. Answers are checked in analysis/ch09/ch09_checks.py. */
const A = a => ({ a }), E = e => ({ e }), PIC = pic => ({ pic });
const T = (head, ...rows) => ({ t: { head, rows } });
const UL = (...ul) => ({ ul });
const PART3 = [{ a: 'نعم، تجزئة' }, { a: 'لا، فيه عنصر ناقص' }, { a: 'لا، فيه عنصر مشترك بين مجموعتين' }];

const LESSONS = [
/* ================= 1 ================= */
{
  n: 1, t: 'العلاقة', nav: 'العلاقة', sec: '9.1', mins: 20,
  ask: 'وش يعني «مرتبط» رياضياً؟ مجموعة أزواج.',
  remind: [
    A('أربع حقائق من الفصول اللي قبل نحتاجها هنا:'),
    E('A × B = {(a, b) : a ∈ A and b ∈ B}\neven = 2k,   odd = 2k + 1   (k ∈ ℤ)\na ∣ b  ⟺  b = ak for some k ∈ ℤ\na ≡ b (mod n)  ⟺  n ∣ (a − b)')
  ],
  idea: [A('العلاقة طريقة نقول فيها مين **مرتبط** بمين. ورياضياً هي مجرد **مجموعة أزواج**: إذا `a` مرتبط بـ `b` نحط الزوج `(a, b)` في المجموعة.')],
  pic: { k: 'bip', A: ['a', 'b', 'c'], B: ['r', 's', 't', 'u'], R: [['a', 's'], ['a', 't'], ['b', 't']],
    cap: 'كل سهم زوج في `R`. السهم من `a` إلى `s` يعني `(a, s) ∈ R`، ونكتب `a R s`.' },
  defs: [
    E('A relation R from A to B is a subset of A × B.\nIf (a, b) ∈ R, we write a R b.\nA relation on A is a relation from A to A, that is, R ⊆ A × A.\n\ndom(R) = {a ∈ A : (a, b) ∈ R for some b ∈ B}\nrange(R) = {b ∈ B : (a, b) ∈ R for some a ∈ A}\nR⁻¹ = {(b, a) : (a, b) ∈ R}'),
    A('بالعربي: العلاقة أي مجموعة جزئية من `A × B`. **المجال** هو الإحداثيات الأولى، و**المدى** هو الإحداثيات الثانية، و**العكسية** `R⁻¹` نقلب فيها كل زوج.')
  ],
  method: [
    '**المجال:** اكتب الإحداثي الأول من كل زوج، بدون تكرار.',
    '**المدى:** اكتب الإحداثي الثاني من كل زوج.',
    '**العكسية:** اقلب كل زوج، فـ `(a, b)` يصير `(b, a)`.',
    '**علاقة بشرط:** بسّط الشرط أول، وبعدين بدّل دور `x` و `y` عشان توصف `R⁻¹`.'
  ],
  worked: [
    { id: 'l1w1', t: 'المجال والمدى والعكسية', src: '`9.1`',
      q: [E('For the sets A = {a, b, c} and B = {r, s, t, u}, let R = {(a, s), (a, t), (b, t)} be a relation from A to B. Determine dom(R) and range(R).\nAlso find R⁻¹.')],
      steps: [
        [A('**المجال:** الإحداثيات الأولى هي `a` و `a` و `b`. وبدون تكرار:'), E('dom(R) = {a, b}'), A('العنصر `c` مو في المجال، لأنه ما يطلع منه أي سهم.')],
        [A('**المدى:** الإحداثيات الثانية هي `s` و `t` و `t`:'), E('range(R) = {s, t}'), A('و `r` و `u` مو في المدى، لأنه ما يوصلهم أي سهم.')],
        [A('**العكسية:** نقلب كل زوج:'), E('R⁻¹ = {(s, a), (t, a), (t, b)}'), A('لاحظ: مجال `R⁻¹` هو `{s, t}`، يعني نفس مدى `R`.')]
      ] },
    { id: 'l1w2', t: 'علاقة معرّفة بشرط', src: '`9.7`',
      q: [E('Determine the inverse relation R⁻¹ for the relation R = {(x, y) : x + 4y is odd} defined on ℕ.')],
      steps: [
        [A('**بسّط الشرط:** `4y` زوجي دائماً، فـ `x + 4y` فردي بالضبط لما `x` فردي.'), E('x R y  ⟺  x + 4y is odd  ⟺  x is odd')],
        [A('يعني `R` فيها كل زوج **أوله** فردي، وثانيه أي عدد طبيعي. مثلاً `(3, 2) ∈ R` و `(2, 3) ∉ R`.')],
        [A('**اقلب:** في `R⁻¹` صار العدد الفردي هو **الثاني**:'), E('R⁻¹ = {(x, y) : y is odd}'), A('مثلاً `(2, 3) ∈ R⁻¹` لأن `(3, 2) ∈ R`.')]
      ] }
  ],
  practice: [
    { id: 'l1x1', star: true, t: 'اكتب العكسية', src: '`9.5`',
      q: [E('For the relation R = {(1, 1), (1, 2), (1, 3), (2, 2), (2, 3), (3, 3)} defined on the set {1, 2, 3}, what is R⁻¹?')],
      parts: [{ w: 'builder', a: 'اضغط أزواج `R⁻¹` في الجدول.', set: [1, 2, 3], exact: [[1, 1], [2, 1], [3, 1], [2, 2], [3, 2], [3, 3]] }],
      hint: [A('كل زوج `(x, y)` في `R` يصير `(y, x)`. والأزواج اللي شكلها `(x, x)` ما تتغير.')],
      sol: [E('R⁻¹ = {(1, 1), (2, 1), (3, 1), (2, 2), (3, 2), (3, 3)}'), A('لاحظ إن `R` هي «أصغر من أو يساوي»، و `R⁻¹` هي «أكبر من أو يساوي».')] },
    { id: 'l1x2', t: 'وصف العكسية بالكلام', src: '`9.6`',
      q: [E('A relation R is defined on ℕ by a R b if a/b ∈ ℕ. For c, d ∈ ℕ, under what conditions is c R⁻¹ d?')],
      parts: [{ w: 'choice', a: 'متى يكون `c R⁻¹ d`؟', opts: [{ e: 'd ∣ c' }, { e: 'c ∣ d' }, { e: 'c = d' }, { e: 'c ≤ d' }], ok: 1,
        why: ['هذا شرط `c R d`، يعني ما قلبت. من التعريف: `c R⁻¹ d` يعني `d R c`.',
          '`c R⁻¹ d ⟺ d R c ⟺ d/c ∈ ℕ ⟺ c ∣ d`.',
          'المساواة حالة وحدة بس. مثلاً `2 R⁻¹ 4` لأن `4/2 = 2 ∈ ℕ`.',
          'ما يكفي: `2 ≤ 3` لكن `3/2 ∉ ℕ`.'] }],
      hint: [A('من تعريف العكسية: `c R⁻¹ d ⟺ d R c`. بعدين طبّق شرط `R` على `d` و `c`.')],
      sol: [E('c R⁻¹ d ⟺ (c, d) ∈ R⁻¹ ⟺ (d, c) ∈ R ⟺ d/c ∈ ℕ ⟺ c ∣ d.')] }
  ],
  trap: 'العكسية تقلب **كل** زوج، و `dom(R⁻¹) = range(R)`. ولا تخلط: `R⁻¹` مو «الأزواج اللي مو في `R`».',
  extra: 'إضافي من الخطة: `9.3` و `9.8`. تحدي: `9.9` و `9.10`. اختياري: `9.2` و `9.4`.'
},
/* ================= 2 ================= */
{
  n: 2, t: 'الخواص الثلاث', nav: 'الخواص', sec: '9.2', mins: 45,
  ask: 'متى تتصرف العلاقة مثل «نفس»؟ لما تكون انعكاسية وتناظرية ومتعدية.',
  idea: [A('لما تكون العلاقة على مجموعة وحدة `A`، نسأل عنها ثلاث أسئلة، وكل سؤال له صورة بالأسهم:')],
  pic: { k: 'props3' },
  defs: [
    E('Let R be a relation on a set A.\nReflexive:   x R x for every x ∈ A.\nSymmetric:   whenever x R y, then y R x.\nTransitive:  whenever x R y and y R z, then x R z.'),
    A('عشان تثبت خاصية تكتب برهان بحروف عامة. وعشان تنفيها يكفي **مثال مضاد بأرقام صريحة**:'),
    T(['R is not …', 'one counterexample'], ['reflexive', 'x ∈ A with (x, x) ∉ R'], ['symmetric', '(x, y) ∈ R but (y, x) ∉ R'], ['transitive', '(x, y), (y, z) ∈ R but (x, z) ∉ R'])
  ],
  method: [
    '**انعكاسية:** مر على **كل** عناصر `A`، وتأكد إن كل `(x, x)` موجود.',
    '**تناظرية:** لكل زوج `(x, y)` دوّر على مقلوبه `(y, x)`.',
    '**متعدية:** لكل زوجين متتابعين `(x, y)` و `(y, z)` دوّر على `(x, z)`، **حتى لو** `x = z`.',
    'إذا ما فيه ولا زوجين متتابعين فالعلاقة متعدية تلقائياً: ما فيه سلسلة يعني ما فيه مخالفة.'
  ],
  worked: [
    { id: 'l2w1', t: 'ثلاث علاقات على `{a, b, c}`', src: 'السلايدات',
      q: [E('Let S = {a, b, c}. Which of the properties reflexive, symmetric and transitive does each relation possess?\nR₃ = {(a, a), (a, c), (b, b), (c, a), (c, c)}\nR₈ = {(a, a), (a, c), (c, a)}\nR₆ = {(a, b), (a, c)}')],
      steps: [
        [A('**`R₃`:** فيها `(a, a)` و `(b, b)` و `(c, c)`، فهي انعكاسية. والسهم `a → c` له راجع `c → a`، فهي تناظرية. وكل سلسلة لها مختصر، مثل `a → c → a` ومعها `(a, a)`، فهي متعدية.'),
          PIC({ k: 'rel', set: ['a', 'b', 'c'], R: [['a', 'a'], ['a', 'c'], ['b', 'b'], ['c', 'a'], ['c', 'c']] }),
          A('الثلاث متحققة، فهي **علاقة تكافؤ**. نرجع لها في الدرس الجاي.')],
        [A('**`R₈`:** مو انعكاسية لأن `(b, b) ∉ R₈`. وتناظرية لأن `(a, c)` و `(c, a)` موجودين.'),
          A('**الفخ:** فيها السلسلة `c → a → c`، فلازم `(c, c)`، وهو مو موجود. إذن **مو متعدية**. التعدي يشمل الحالة `x = z`.'),
          E('(c, a) ∈ R₈ and (a, c) ∈ R₈, but (c, c) ∉ R₈.')],
        [A('**`R₆`:** مو انعكاسية لأن `(a, a) ∉ R₆`. ومو تناظرية لأن `(a, b) ∈ R₆` و `(b, a) ∉ R₆`.'),
          A('متعدية؟ كل الأسهم تطلع من `a`، وما فيه سهم يطلع من `b` أو `c`، فما فيه ولا سلسلة. **ما فيه سلسلة يعني ما فيه مخالفة**، فهي متعدية.')]
      ] },
    { id: 'l2w2', t: 'علاقة على `ℝ`: برهان ومثال مضاد', src: 'السلايدات',
      q: [E('A relation R is defined on ℝ by a R b if |a − b| ≤ 1. Which of the properties reflexive, symmetric and transitive does R possess?')],
      steps: [
        [A('**انعكاسية:** نبرهن لأي عدد، مو لأرقام معينة:'), E('Let a ∈ ℝ. Then |a − a| = 0 ≤ 1, so a R a. Hence R is reflexive.')],
        [A('**تناظرية:**'), E('Assume a R b, so |a − b| ≤ 1. Then |b − a| = |a − b| ≤ 1, so b R a. Hence R is symmetric.')],
        [A('**متعدية؟** جرّب أعداد كل واحد منها يبعد عن اللي بعده `1` بالضبط:'), E('3 R 2 and 2 R 1, but |3 − 1| = 2 > 1, so (3, 1) ∉ R.\nHence R is not transitive.'), A('لاحظ الفرق: الإثبات بحروف عامة، والنفي بأرقام صريحة.')]
      ] },
    { id: 'l2w3', t: 'ابنِ علاقة بخواص محددة', src: '`9.18(a)`',
      q: [E('Let A = {1, 2, 3, 4}. Give an example of a relation on A that is reflexive and symmetric but not transitive.')],
      steps: [
        [A('**ابدأ بالانعكاسية:** حط كل الحلقات.'), E('I = {(1, 1), (2, 2), (3, 3), (4, 4)}')],
        [A('**اكسر التعدي:** نبي سلسلة بدون مختصر، مثل `1 → 2 → 3` بدون `(1, 3)`. ولكل سهم نحط سهم راجع عشان تبقى تناظرية:'), E('R = I ∪ {(1, 2), (2, 1), (2, 3), (3, 2)}')],
        [A('**تحقق:** انعكاسية وتناظرية، ومو متعدية لأن:'), E('(1, 2) ∈ R and (2, 3) ∈ R, but (1, 3) ∉ R.'),
          PIC({ k: 'rel', set: [1, 2, 3, 4], R: [[1, 1], [2, 2], [3, 3], [4, 4], [1, 2], [2, 1], [2, 3], [3, 2]] })]
      ] },
    { id: 'l2w4', t: 'برهان قصير بصيغة الاختبار', src: 'ميد ثاني `1445`',
      q: [E('Let R be a relation on a set A. Prove that if R = R⁻¹, then R is symmetric.')],
      steps: [
        [A('خذ زوج **عام** من `R`، وحاول توصل إن مقلوبه في `R`:'), E('Assume R = R⁻¹ and let (x, y) ∈ R.')],
        [E('By the definition of R⁻¹, (y, x) ∈ R⁻¹.\nSince R⁻¹ = R, (y, x) ∈ R.\nHence R is symmetric.'), A('هذا السؤال جا بدرجتين.')]
      ] }
  ],
  practice: [
    { id: 'l2x1', t: 'افحص الخواص', src: '`9.12`',
      q: [E('Let S = {a, b, c}. Then R = {(a, a), (a, b), (a, c)} is a relation on S. Which of the properties reflexive, symmetric and transitive does the relation R possess? Justify your answers.')],
      parts: [{ w: 'props', ans: [0, 0, 1], why: ['`(b, b) ∉ R`.', '`(a, b) ∈ R` لكن `(b, a) ∉ R`.', 'كل سلسلة تبدأ بـ `(a, a)`، ومختصرها موجود. مثلاً `(a, a)` ثم `(a, b)` تحتاج `(a, b)`، وهو موجود.'] }],
      hint: [A('للتعدي: ما فيه سهم يطلع من `b` أو `c`، فكل سلسلة لازم تمر بـ `a` بس.')],
      sol: [E('Not reflexive: (b, b) ∉ R.\nNot symmetric: (a, b) ∈ R but (b, a) ∉ R.\nTransitive: if (x, y), (y, z) ∈ R, then x = y = a, so (x, z) = (a, z) ∈ R.')] },
    { id: 'l2x2', star: true, t: 'المثال المضاد يجي من الصفر', src: '`9.19`',
      q: [E('A relation R is defined on ℤ by x R y if x · y ≥ 0. Prove or disprove the following: (a) R is reflexive, (b) R is symmetric, (c) R is transitive.')],
      parts: [{ w: 'props', ans: [1, 1, 0], why: ['`x · x = x² ≥ 0` لأي عدد صحيح.', '`x · y = y · x`.', '`1 R 0` و `0 R (−1)` لكن `1 · (−1) = −1 < 0`.'] }],
      hint: [A('الصفر مرتبط بكل الأعداد، لأن `0 · y = 0 ≥ 0`. استخدمه جسر بين عدد موجب وعدد سالب.')],
      sol: [E('(a) True: for every x ∈ ℤ, x · x = x² ≥ 0, so x R x.\n(b) True: if x · y ≥ 0, then y · x = x · y ≥ 0, so y R x.\n(c) False: 1 R 0 and 0 R (−1), since 1 · 0 = 0 ≥ 0 and 0 · (−1) = 0 ≥ 0.\n    But 1 · (−1) = −1 < 0, so (1, −1) ∉ R.')] },
    { id: 'l2x3', star: true, t: 'ابنِ واكسر', src: '`9.18(b–f)`',
      q: [E('Let A = {1, 2, 3, 4}. Give an example of a relation on A that is:\n(b) reflexive and transitive but not symmetric.\n(c) symmetric and transitive but not reflexive.\n(d) reflexive but neither symmetric nor transitive.\n(e) symmetric but neither reflexive nor transitive.\n(f) transitive but neither reflexive nor symmetric.')],
      parts: [{ w: 'builder', a: 'اختر الفرع، وابنِ علاقته، واضغط «تحقق». كل فرع له علاقته.', set: [1, 2, 3, 4],
        targets: [{ l: '(b)', want: [1, 0, 1] }, { l: '(c)', want: [0, 1, 1] }, { l: '(d)', want: [1, 0, 0] }, { l: '(e)', want: [0, 1, 0] }, { l: '(f)', want: [0, 0, 1] }] }],
      hint: [A('ابدأ من `∅` أو من الحلقات `I`، وأضف أقل عدد من الأسهم. سهم واحد مثل `(1, 2)` يكسر التناظر، وسلسلة `1 → 2 → 3` بدون `(1, 3)` تكسر التعدي.')],
      sol: [E('With I = {(1, 1), (2, 2), (3, 3), (4, 4)}:\n(b) I ∪ {(1, 2)}\n(c) {(1, 1)}   (∅ also works)\n(d) I ∪ {(1, 2), (2, 3)}\n(e) {(1, 2), (2, 1)}\n(f) {(1, 2)}'),
        A('الفرع `(c)` نفس فكرة سؤال نهائي `1447`: «تناظرية ومتعدية وليست انعكاسية» على `{1, 2, 3}`، وجوابه `{(1, 1)}`.')] },
    { id: 'l2x4', t: 'شرط فيه «أو»', src: '`9.23`',
      q: [E('A relation R is defined on ℕ by a R b if either a ∣ b or b ∣ a. Determine which of the properties reflexive, symmetric and transitive are possessed by R.')],
      parts: [{ w: 'props', ans: [1, 1, 0], why: ['`a ∣ a` لأي `a`.', 'الشرط «`a ∣ b` أو `b ∣ a`» ما يتغير لو بدلنا `a` و `b`.', '`2 R 1` و `1 R 3` لكن `2 ∤ 3` و `3 ∤ 2`.'] }],
      hint: [A('العدد `1` يقسم كل الأعداد، فهو مرتبط بالكل. استخدمه جسر بين عددين ما يقسمون بعض.')],
      sol: [E('Reflexive: a ∣ a for every a ∈ ℕ.\nSymmetric: "a ∣ b or b ∣ a" is the same statement as "b ∣ a or a ∣ b".\nNot transitive: 2 R 1 and 1 R 3, but 2 ∤ 3 and 3 ∤ 2, so (2, 3) ∉ R.')] }
  ],
  trap: 'التعدي يشمل الحالة `x = z`: إذا `(1, 2)` و `(2, 1)` موجودين لازم `(1, 1)`. والانعكاسية لازم لـ **كل** عناصر `A`: `{(1, 1)}` على `{1, 2, 3}` مو انعكاسية.',
  extra: 'إضافي من الخطة: `9.11`، و `9.13` إلى `9.17`.'
},
/* ================= 3 ================= */
{
  n: 3, t: 'علاقة التكافؤ والأصناف', nav: 'الأصناف', sec: '9.3', mins: 50,
  ask: 'إذا تحققت الخواص الثلاث، العناصر تنقسم مجموعات اسمها أصناف.',
  idea: [A('علاقة التكافؤ تتصرف مثل «**نفس الـ…**»: نفس الباقي، نفس الإشارة، نفس المربع. وأي علاقة من هذا النوع تقسم العناصر **مجموعات**، كل مجموعة فيها العناصر اللي «نفس بعض». المجموعة هذي اسمها **صنف تكافؤ**.')],
  pic: { k: 'rooms', groups: [['1', '5'], ['2', '3', '6'], ['4']], labels: ['[1]', '[2]', '[4]'],
    cap: 'أصناف التمرين `9.25`: ثلاث غرف، وكل عنصر في غرفة وحدة.' },
  defs: [
    E('A relation R on a set A is an equivalence relation if R is reflexive, symmetric and transitive.\nFor a ∈ A, the equivalence class of a is\n[a] = {x ∈ A : x R a}.'),
    A('دائماً `a ∈ [a]` لأن `R` انعكاسية. وفي الاختبارات القديمة يكتبون الصنف `ā` بدل `[a]`.'),
    A('**اختصار «نفس القيمة»:** أي علاقة شكلها `f(a) = f(b)` تكون تكافؤ تلقائياً، لأن المساواة نفسها انعكاسية وتناظرية ومتعدية. والصنف هو العناصر اللي لها نفس القيمة.')
  ],
  method: [
    '**انعكاسية:** خذ `x` عام، وعوّض `y = x` في الشرط.',
    '**تناظرية:** افترض `x R y` واكتبه بـ `k`. **حيلة الجمع:** اجمع شرط `x R y` مع شرط `y R x`، وشوف وش يطلع، وبعدين اطرح.',
    '**متعدية:** افترض `x R y` و `y R z`، **اجمع** المعادلتين، وانقل الحد اللي فيه `y`.',
    '**الأصناف:** ابدأ بـ `[0]` وبسّط الشرط، بعدين خذ عنصر ما ظهر واحسب صنفه، وكرر لين تغطي المجموعة كلها.'
  ],
  worked: [
    { id: 'l3w1', t: 'اقرأ الأصناف من قائمة أزواج', src: '`9.25`',
      q: [E('Let A = {1, 2, 3, 4, 5, 6}. The relation\nR = {(1, 1), (1, 5), (2, 2), (2, 3), (2, 6), (3, 2), (3, 3), (3, 6), (4, 4), (5, 1), (5, 5), (6, 2), (6, 3), (6, 6)}\nis an equivalence relation on A. Determine the distinct equivalence classes.')],
      steps: [
        [A('**`[1]`:** كل `x` فيه `(x, 1) ∈ R`. الأزواج اللي ثانيها `1` هي `(1, 1)` و `(5, 1)`:'), E('[1] = {1, 5}')],
        [A('**خذ عنصر ما ظهر:** `2`. الأزواج اللي ثانيها `2` هي `(2, 2)` و `(3, 2)` و `(6, 2)`:'), E('[2] = {2, 3, 6}')],
        [A('**باقي `4`:** ما يرتبط إلا بنفسه:'), E('[4] = {4}'), A('الأصناف غطت `A` كلها، فخلصنا: ثلاث أصناف. ولاحظ إن `[5] = [1]` و `[3] = [6] = [2]`.')]
      ] },
    { id: 'l3w2', t: 'قالب البرهان كامل', src: 'السلايدات',
      q: [E('A relation R is defined on ℤ by x R y if x + 3y is even. Prove that R is an equivalence relation and determine the distinct equivalence classes.')],
      steps: [
        [A('**انعكاسية:** عوّض `y = x`.'), E('Let x ∈ ℤ. Then x + 3x = 4x = 2(2x).\nSince 2x ∈ ℤ, x + 3x is even, so x R x.')],
        [A('**تناظرية بحيلة الجمع:** `(x + 3y) + (y + 3x) = 4x + 4y`، إذن `y + 3x = 4x + 4y − (x + 3y)`.'),
          E('Assume x R y. Then x + 3y = 2k for some k ∈ ℤ.\nSo y + 3x = 4x + 4y − (x + 3y) = 4x + 4y − 2k = 2(2x + 2y − k).\nSince 2x + 2y − k ∈ ℤ, y + 3x is even, so y R x.')],
        [A('**متعدية:** اجمع المعادلتين، وانقل `4y`.'),
          E('Assume x R y and y R z. Then x + 3y = 2k and y + 3z = 2ℓ for some k, ℓ ∈ ℤ.\nAdding: x + 4y + 3z = 2k + 2ℓ, so x + 3z = 2k + 2ℓ − 4y = 2(k + ℓ − 2y).\nSince k + ℓ − 2y ∈ ℤ, x + 3z is even, so x R z.\nTherefore R is an equivalence relation.')],
        [A('**الأصناف:** ابدأ بـ `[0]`، بعدين خذ عدد ما ظهر مثل `1`.'),
          E('[0] = {x ∈ ℤ : x + 3 · 0 is even} = {x ∈ ℤ : x is even}\n[1] = {x ∈ ℤ : x + 3 is even} = {x ∈ ℤ : x is odd}'),
          A('الزوجية والفردية تغطي `ℤ` كلها، فعندنا صنفين بس.')]
      ] },
    { id: 'l3w3', t: 'اختصار «نفس القيمة»', src: 'نهائي `1443`',
      q: [E('A relation R is defined on ℤ by x R y if x² = y². Prove that R is an equivalence relation and find [0] and [4].')],
      steps: [
        [A('**الاختصار:** الشرط شكله `f(x) = f(y)` حيث `f(x) = x²`، والمساواة انعكاسية وتناظرية ومتعدية:'),
          E('Reflexive: x² = x².\nSymmetric: if x² = y², then y² = x².\nTransitive: if x² = y² and y² = z², then x² = z².')],
        [A('**الأصناف:** الصنف هو كل العناصر اللي لها **نفس القيمة**:'), E('[0] = {x ∈ ℤ : x² = 0} = {0}\n[4] = {x ∈ ℤ : x² = 16} = {−4, 4}'), A('لاحظ: صنف فيه عنصر واحد، وصنف فيه عنصرين.')]
      ] }
  ],
  practice: [
    { id: 'l3x1', star: true, t: 'كمّل البرهان', src: '`9.40`',
      q: [E('A relation R is defined on ℤ by x R y if 3x − 7y is even. Prove that R is an equivalence relation. Describe the distinct equivalence classes of R.')],
      parts: [{ w: 'fill', a: 'اختر الصح لكل فراغ:', lines: [
        'Reflexive: Let x ∈ ℤ. Then 3x − 7x = {0} = 2(−2x). Since −2x ∈ ℤ, x R x.',
        'Symmetric: Assume x R y. Then 3x − 7y = 2k for some k ∈ ℤ.',
        '  Adding: (3x − 7y) + (3y − 7x) = {1},',
        '  so 3y − 7x = −4x − 4y − 2k = 2({2}). Hence y R x.',
        'Transitive: Assume 3x − 7y = 2k and 3y − 7z = 2ℓ for some k, ℓ ∈ ℤ.',
        '  Adding: 3x − 4y − 7z = 2k + 2ℓ, so 3x − 7z = {3}. Hence x R z.',
        'Classes: [0] = {x : 3x is even} = the {4} integers, [1] = the {5} integers.'],
        b: [{ o: ['4x', '−4x', '−10x'], ok: 1 },
          { o: ['−4x − 4y', '4x + 4y', '−4x + 4y'], ok: 0 },
          { o: ['2x + 2y + k', '−2x − 2y + k', '−2x − 2y − k'], ok: 2 },
          { o: ['2(k + ℓ − 2y)', '2(k + ℓ + 2y)', '2(k − ℓ + 2y)'], ok: 1 },
          { o: ['odd', 'even'], ok: 1 },
          { o: ['odd', 'even'], ok: 0 }] }],
      hint: [A('في التناظر اجمع: `(3x − 7y) + (3y − 7x)`. وفي التعدي، بعد الجمع انقل `−4y` للطرف الثاني فتصير `+4y`.')],
      sol: [E('Reflexive: 3x − 7x = −4x = 2(−2x).\nSymmetric: (3x − 7y) + (3y − 7x) = −4x − 4y, so 3y − 7x = −4x − 4y − 2k = 2(−2x − 2y − k).\nTransitive: 3x − 7z = 2k + 2ℓ + 4y = 2(k + ℓ + 2y).\nClasses: [0] = even integers, [1] = odd integers.')] },
    { id: 'l3x2', star: true, t: 'سؤال نهائي `1447` نفسه', src: '`9.28`',
      q: [E('(a) Let R be the relation defined on ℤ by a R b if a + b is even. Show that R is an equivalence relation and determine the distinct equivalence classes.\n(b) Suppose that "even" is replaced by "odd" in (a). Which of the properties reflexive, symmetric and transitive does R possess?')],
      parts: [
        { w: 'self', a: '`(a)` اكتب البرهان على ورقة، بعدين افتح النموذج وصحح نفسك.',
          model: [E('Reflexive: Let a ∈ ℤ. Then a + a = 2a, which is even, so a R a.\nSymmetric: Assume a R b, so a + b = 2k for some k ∈ ℤ.\n  Then b + a = a + b = 2k is even, so b R a.\nTransitive: Assume a R b and b R c. Then a + b = 2k and b + c = 2ℓ for some k, ℓ ∈ ℤ.\n  Adding: a + 2b + c = 2k + 2ℓ, so a + c = 2(k + ℓ − b).\n  Since k + ℓ − b ∈ ℤ, a + c is even, so a R c.\nTherefore R is an equivalence relation.')],
          rub: [{ a: 'الانعكاسية: `a + a = 2a`.', m: 1 }, { a: 'التناظر: `b + a = a + b`.', m: 1 }, { a: 'التعدي: جمعت المعادلتين وكتبت `a + c = 2(k + ℓ − b)`.', m: 1 }, { a: 'كتبت `for some k ∈ ℤ` و `since … ∈ ℤ`.', m: 1 }] },
        { w: 'choice', a: '`(a)` وش هي الأصناف؟', opts: [{ e: '[0] = {0} and [1] = {1}' }, { e: '[0] = the even integers, [1] = the odd integers' }, { e: '[0] = the odd integers, [1] = the even integers' }, { e: 'only one class: ℤ' }], ok: 1,
          why: ['`0 + 2 = 2` زوجي، فـ `2 ∈ [0]`. الصنف أكبر من عنصر واحد.', '`x ∈ [0]` لما `x + 0` زوجي، و `x ∈ [1]` لما `x + 1` زوجي، يعني `x` فردي.', 'بالعكس: `[0]` فيه `0` نفسه، و `0` زوجي.', '`0 + 1 = 1` فردي، فـ `0` و `1` مو مرتبطين.'] },
        { w: 'props', a: '`(b)` لو صار الشرط «`a + b` فردي»:', ans: [0, 1, 0], why: ['`a + a = 2a` زوجي دائماً، فمثلاً `(1, 1) ∉ R`.', '`b + a = a + b`.', '`1 R 2` و `2 R 1` لكن `1 + 1 = 2` زوجي، فـ `(1, 1) ∉ R`.'] }
      ],
      hint: [A('في التعدي: اجمع `a + b = 2k` و `b + c = 2ℓ`، يطلع `a + 2b + c`. انقل `2b`.')],
      sol: [A('**`(a)`:** البرهان في النموذج. والأصناف صنفين:'), E('[0] = {x ∈ ℤ : x + 0 is even} = even integers\n[1] = {x ∈ ℤ : x + 1 is even} = odd integers'),
        A('**`(b)`:** تناظرية بس.'), E('Not reflexive: 1 + 1 = 2 is even, so (1, 1) ∉ R.\nSymmetric: if a + b is odd, then b + a = a + b is odd.\nNot transitive: 1 R 2 and 2 R 1, but (1, 1) ∉ R.')] },
    { id: 'l3x3', t: 'نفس القيمة مرة ثانية', src: '`9.27`',
      q: [E('Let R be a relation defined on ℤ by a R b if a³ = b³. Show that R is an equivalence relation on ℤ and determine the distinct equivalence classes.')],
      parts: [{ w: 'choice', a: 'وش هي الأصناف؟', opts: [{ e: '[a] = {a} for every a ∈ ℤ' }, { e: '[a] = {a, −a} for every a ∈ ℤ' }, { e: 'two classes: even and odd integers' }, { e: 'one class: ℤ' }], ok: 0,
        why: ['`a³ = b³` على `ℤ` يعطي `a = b`، فكل صنف فيه عنصر واحد.', 'هذا يصير مع `a² = b²`. لكن `(−2)³ = −8 ≠ 8 = 2³`.', '`1³ = 1` و `3³ = 27`، فـ `1` و `3` مو مرتبطين.', '`0` ما يرتبط إلا بـ `0`.'] }],
      hint: [A('الشرط شكله `f(a) = f(b)` حيث `f(a) = a³`، فهو تكافؤ تلقائياً. والسؤال: كم عدد صحيح له نفس المكعب؟')],
      sol: [E('R has the form f(a) = f(b) with f(a) = a³, so R is reflexive, symmetric and transitive.\nSince a³ = b³ implies a = b for integers, [a] = {a} for every a ∈ ℤ.')] },
    { id: 'l3x4', t: 'ابنِ الأصناف من معلومات ناقصة', src: '`9.24`',
      q: [E('Let R be an equivalence relation on A = {a, b, c, d, e, f, g} such that a R c, c R d, d R g and b R f. If there are three distinct equivalence classes resulting from R, then determine these equivalence classes and determine all elements of R.')],
      parts: [
        { w: 'groups', a: 'وزّع العناصر على ثلاث أصناف.', els: ['a', 'b', 'c', 'd', 'e', 'f', 'g'], k: 3, ans: [['a', 'c', 'd', 'g'], ['b', 'f'], ['e']] },
        { w: 'num', a: 'كم زوج في `R`؟', f: [{ l: '|R| =', ans: 21 }] }
      ],
      hint: [A('السلسلة `a, c, d, g` كلها في صنف واحد بسبب التعدي. والعنصر `e` ما انذكر، وعندنا ثلاث أصناف بالضبط.'), A('عدد الأزواج: كل صنف فيه `m` عنصر يعطي `m²` زوج.')],
      sol: [E('Classes: {a, c, d, g}, {b, f}, {e}.\nR = ({a, c, d, g} × {a, c, d, g}) ∪ ({b, f} × {b, f}) ∪ {(e, e)}\n|R| = 16 + 4 + 1 = 21.')] }
  ],
  trap: 'اكتب `for some k ∈ ℤ` لما تستخدم `k`، و `since … ∈ ℤ` قبل ما تقول زوجي. ولا تنسى إن `a ∈ [a]` دائماً.',
  extra: 'تحدي: `9.30`. إضافي: `9.32` إلى `9.35`. والتمرينين `9.26` و `9.29` في الدرس الجاي.'
},
/* ================= 4 ================= */
{
  n: 4, t: 'خواص الأصناف والتجزئة', nav: 'التجزئة', sec: '9.4', mins: 45,
  ask: 'ليش الأصناف ما تتداخل؟ لأن `[a] = [b]` بالضبط لما `a R b`.',
  idea: [A('أصناف أي علاقة تكافؤ مثل **غرف**: كل عنصر في غرفة، وأي غرفتين يا هم نفس الغرفة يا ما بينهم ولا عنصر مشترك. التقسيم هذا اسمه **تجزئة**.')],
  pic: { k: 'part', cap: 'تجزئة `A = {1, 2, 3, 4, 5, 6}` إلى ثلاث غرف: ما فيه غرفة فاضية، ولا عنصر في غرفتين، وكل عنصر له غرفة.' },
  defs: [
    E('Theorem. Let R be an equivalence relation on A and a, b ∈ A. Then\n[a] = [b]  ⟺  a R b.\n\nA partition P of a set A is a collection of subsets of A such that:\n(1) every set in P is nonempty,\n(2) any two different sets in P are disjoint,\n(3) the union of all sets in P is A.'),
    A('**العدة:** كل براهين هذا الدرس تمشي بأداتين: `x ∈ [a] ⟺ x R a`، و `[a] = [b] ⟺ a R b`. ومعها `a ∈ [a]`.'),
    A('**والعكس:** أي تجزئة تعطي علاقة تكافؤ: `x R y` إذا `x` و `y` في نفس المجموعة، وأصنافها هي مجموعات التجزئة نفسها.')
  ],
  method: [
    '**برهان عن الأصناف:** ترجم كل `x ∈ [a]` إلى `x R a`.',
    'استخدم التناظر والتعدي عشان توصل للعلاقة اللي تبيها.',
    'ترجم النتيجة بالنظرية: `a R b` تعطيك `[a] = [b]`.',
    '**«هل `P` تجزئة؟»:** اكتب الشروط الثلاثة، وافحص أطراف الفترات بالذات.'
  ],
  worked: [
    { id: 'l4w1', t: 'النظرية الأساسية وبرهانها', src: 'ميد ثاني `1445`',
      q: [E('Let R be an equivalence relation on a nonempty set A and a, b ∈ A. Prove that [a] = [b] if and only if a R b.')],
      steps: [
        [A('**الاتجاه الأول:** نفترض `a R b`، ونثبت إن كل صنف محتوى في الثاني.'), E('(⇐) Assume a R b. Let x ∈ [a]. Then x R a.\nSince x R a and a R b, x R b by transitivity, so x ∈ [b]. Thus [a] ⊆ [b].')],
        [E('Let y ∈ [b]. Then y R b. Since a R b, b R a by symmetry.\nSince y R b and b R a, y R a by transitivity, so y ∈ [a]. Thus [b] ⊆ [a].\nHence [a] = [b].')],
        [A('**الاتجاه الثاني:** أقصر، ويعتمد على الانعكاسية.'), E('(⇒) Assume [a] = [b]. Since R is reflexive, a R a, so a ∈ [a] = [b].\nThus a ∈ [b], which means a R b.'), A('هذا البرهان جا كامل بثلاث درجات.')]
      ] },
    { id: 'l4w2', t: 'استخدام العدة بسطرين', src: 'نهائي `1446`',
      q: [E('Let R be an equivalence relation on A and a, b ∈ A. Prove that if [a] ⊆ [b], then [a] = [b].')],
      steps: [
        [A('**الأداة الأولى:** `a ∈ [a]` دائماً.'), E('Assume [a] ⊆ [b]. Since a ∈ [a] and [a] ⊆ [b], a ∈ [b], so a R b.')],
        [A('**الأداة الثانية:** النظرية.'), E('By the theorem, a R b implies [a] = [b].')]
      ] },
    { id: 'l4w3', t: 'فخ النقطة المشتركة والنقطة الناقصة', src: 'نهائيات `1445` و `1446`',
      q: [E('Which of the following are partitions of ℝ?\nP₁ = {(−∞, 1], [1, ∞)}\nP₂ = {ℝ⁺, ℝ⁻}\nP₃ = {(−∞, 0), [0, ∞)}')],
      steps: [
        [A('**`P₁`:** العدد `1` موجود في المجموعتين، فالشرط الثاني ما تحقق.'), E('1 ∈ (−∞, 1] ∩ [1, ∞), so the sets are not disjoint. P₁ is not a partition of ℝ.')],
        [A('**`P₂`:** العدد `0` مو موجب ولا سالب، فالشرط الثالث ما تحقق.'), E('0 ∉ ℝ⁺ ∪ ℝ⁻, so the union is not ℝ. P₂ is not a partition of ℝ.')],
        [A('**`P₃`:** الشروط الثلاثة متحققة، والجواب يكتب كذا:'), E('Yes, P₃ is a partition of ℝ:\n(1) (−∞, 0) and [0, ∞) are nonempty,\n(2) (−∞, 0) ∩ [0, ∞) = ∅,\n(3) (−∞, 0) ∪ [0, ∞) = ℝ.')]
      ] },
    { id: 'l4w4', t: 'من تجزئة إلى علاقة', src: 'نهائي `1445`',
      q: [E('P = {ℝ⁺, ℝ⁻} is a partition of ℝ* = ℝ − {0}. Find the equivalence relation R on ℝ* produced by P, and find [1].')],
      steps: [
        [A('**العلاقة:** عنصرين مرتبطين إذا كانوا في نفس المجموعة، يعني لهم نفس الإشارة:'), E('R = (ℝ⁺ × ℝ⁺) ∪ (ℝ⁻ × ℝ⁻), that is, x R y ⟺ xy > 0.')],
        [A('**الصنف:**'), E('[1] = {x ∈ ℝ* : x · 1 > 0} = ℝ⁺')]
      ] }
  ],
  practice: [
    { id: 'l4x1', star: true, t: 'رتّب برهان بالتناقض', src: 'ميد ثاني `1445`',
      q: [E('Let R be an equivalence relation on A and a, b ∈ A. Prove that if [a] ≠ [b], then [a] ∩ [b] = ∅.')],
      parts: [{ w: 'order', a: 'اضغط الخطوات بالترتيب الصحيح. فيه خطوة دخيلة لا تستخدمها.', steps: [
        'Assume [a] ≠ [b] and suppose, to the contrary, that [a] ∩ [b] ≠ ∅.',
        'Then there exists x ∈ [a] ∩ [b], so x R a and x R b.',
        'By symmetry a R x, and since x R b, transitivity gives a R b.',
        'By the theorem, [a] = [b].',
        'This contradicts [a] ≠ [b]. Hence [a] ∩ [b] = ∅.'], bad: ['Then a = b.'] }],
      hint: [A('برهان بالتناقض: افترض إن فيه عنصر مشترك `x`، وترجم `x ∈ [a]` إلى `x R a`.')],
      sol: [E('Assume [a] ≠ [b] and suppose that [a] ∩ [b] ≠ ∅. Then there exists x ∈ [a] ∩ [b],\nso x R a and x R b. By symmetry a R x, and by transitivity a R b.\nBy the theorem, [a] = [b], a contradiction. Hence [a] ∩ [b] = ∅.'),
        A('الخطوة الدخيلة `Then a = b` غلط: تساوي الصنفين ما يعني إن العنصرين متساويين.')] },
    { id: 'l4x2', t: 'التناظر والتعدي في البراهين', src: 'ميد ثاني `1446` و `9.29`',
      q: [E('Let R be an equivalence relation on a set A.\n(i) Prove that if a R b and b R c, then [a] = [c].\n(ii) (9.29) Let a, b, c, d ∈ A. Prove that if a R b, c R d and a R d, then b R c.')],
      parts: [
        { w: 'self', a: '`(i)` اكتب البرهان على ورقة، بعدين قارن.', model: [E('Since a R b and b R c, a R c by transitivity.\nBy the theorem, [a] = [c].')],
          rub: [{ a: 'استخدمت التعدي: `a R c`.', m: 1 }, { a: 'استخدمت النظرية: `[a] = [c]`.', m: 1 }] },
        { w: 'order', a: '`(ii)` رتّب خطوات برهان `9.29`. فيه خطوة دخيلة.', steps: [
          'Since a R b, b R a by symmetry.',
          'Since b R a and a R d, b R d by transitivity.',
          'Since c R d, d R c by symmetry.',
          'Since b R d and d R c, b R c by transitivity.'],
          bad: ['Since a R d, d R b by symmetry.'],
          acc: [[0, 1, 2, 3], [0, 2, 1, 3], [2, 0, 1, 3]] }
      ],
      hint: [A('هدفك `b R c`. ابدأ من `b`: اقلب `a R b`، وبعدين امشِ `b → a → d → c`.')],
      sol: [E('(i) a R b and b R c ⟹ a R c (transitive) ⟹ [a] = [c] (theorem).\n(ii) a R b ⟹ b R a (symmetric). b R a and a R d ⟹ b R d (transitive).\n     c R d ⟹ d R c (symmetric). b R d and d R c ⟹ b R c (transitive).')] },
    { id: 'l4x3', star: true, t: 'هل `P` تجزئة؟', src: 'نهائي `1447` واختبارات قبله',
      q: [E('For each collection P, decide whether P is a partition of the given set.')],
      parts: [
        { w: 'choice', q: [E('P = {(−∞, −1), [−1, 1], (1, ∞)}, a partition of ℝ?')], opts: PART3, ok: 0,
          why: ['وهذا سؤال نهائي `1447`. العدد `−1` في `[−1, 1]` بس، و `1` كذلك، لأن الفترتين الثانيتين مفتوحة عندهم.', 'كل عدد حقيقي إما `x < −1` أو `−1 ≤ x ≤ 1` أو `x > 1`، فما فيه عدد ناقص.', 'الأطراف `−1` و `1` في `[−1, 1]` بس، فما فيه عنصر مشترك.'] },
        { w: 'choice', q: [E('P = {ℤ⁺, ℤ⁻}, a partition of ℤ?')], opts: PART3, ok: 1,
          why: ['الصفر مو موجب ولا سالب، فهو ناقص.', '`0 ∉ ℤ⁺ ∪ ℤ⁻`، فالاتحاد مو `ℤ`.', 'ما فيه عدد موجب وسالب مع بعض. المشكلة في الصفر.'] },
        { w: 'choice', q: [E('P = {ℤ⁺, ℤ⁻, {0}}, a partition of ℤ?')], opts: PART3, ok: 0,
          why: ['ثلاث مجموعات غير فاضية، ما بينها تقاطع، واتحادها `ℤ`.', 'الصفر صار له مجموعته `{0}`.', 'ما فيه عنصر في مجموعتين.'] }
      ],
      hint: [A('افحص الأطراف: هل كل طرف موجود في مجموعة **وحدة بالضبط**؟ وهل الصفر له مكان؟')],
      sol: [A('جواب الاختبار يكون بثلاث أسطر، مثل:'), E('Yes, P is a partition of ℝ:\n(1) each set in P is nonempty,\n(2) the sets in P are pairwise disjoint,\n(3) (−∞, −1) ∪ [−1, 1] ∪ (1, ∞) = ℝ.'), E('{ℤ⁺, ℤ⁻} is not a partition of ℤ, since 0 ∉ ℤ⁺ ∪ ℤ⁻.')] },
    { id: 'l4x4', t: 'من الأصناف إلى `R`', src: '`9.26` و `9.36`',
      q: [E('9.26. Let A = {1, 2, 3, 4, 5, 6}. The distinct equivalence classes resulting from an equivalence relation R on A are {1, 4, 5}, {2, 6} and {3}. What is R?\n9.36. Give an example of an equivalence relation R on A = {v, w, x, y, z} that has exactly three distinct equivalence classes.')],
      parts: [
        { w: 'builder', a: '`9.26`: اضغط كل أزواج `R`.', set: [1, 2, 3, 4, 5, 6],
          exact: [[1, 1], [1, 4], [1, 5], [4, 1], [4, 4], [4, 5], [5, 1], [5, 4], [5, 5], [2, 2], [2, 6], [6, 2], [6, 6], [3, 3]] },
        { w: 'groups', a: '`9.36`: وزّع العناصر على ثلاث أصناف بأي طريقة.', els: ['v', 'w', 'x', 'y', 'z'], k: 3, any: true },
        { w: 'choice', a: 'إذا كانت الأصناف `{v, w, x}` و `{y}` و `{z}`، كم زوج في `R`؟', opts: [{ e: '5' }, { e: '9' }, { e: '11' }, { e: '25' }], ok: 2,
          why: ['هذي الحلقات بس. كل صنف فيه `m` عنصر يعطي `m²` زوج.', 'هذا لو الأحجام `2` و `2` و `1`.', '`3² + 1² + 1² = 11`.', 'هذا `A × A` كلها.'] }
      ],
      hint: [A('كل صنف `X` يعطي كل الأزواج `X × X`. مثلاً الصنف `{1, 4, 5}` لحاله يعطي `9` أزواج.')],
      sol: [E('9.26: R = ({1, 4, 5} × {1, 4, 5}) ∪ ({2, 6} × {2, 6}) ∪ {(3, 3)}\n  = {(1, 1), (1, 4), (1, 5), (4, 1), (4, 4), (4, 5), (5, 1), (5, 4), (5, 5), (2, 2), (2, 6), (6, 2), (6, 6), (3, 3)},\n  so |R| = 9 + 4 + 1 = 14.\n9.36: for example, the classes {v, w, x}, {y}, {z} give\n  R = {(v, v), (w, w), (x, x), (y, y), (z, z), (v, w), (w, v), (v, x), (x, v), (w, x), (x, w)}, so |R| = 11.')] }
  ],
  trap: 'في التجزئة اكتب الشروط الثلاثة، وانتبه لأطراف الفترات: `[1, ∞)` فيها `1`، و `(1, ∞)` ما فيها `1`.',
  extra: 'ناقص: `9.37` إلى `9.39`، و `9.41` و `9.42`، لأن صفحتها مو عندي.'
},
/* ================= 5 ================= */
{
  n: 5, t: 'التطابق بمقياس `n`', nav: 'التطابق', sec: '9.5', mins: 45,
  ask: 'أشهر علاقة تكافؤ: نفس الباقي.',
  idea: [A('`a ≡ b (mod n)` تعني إن `a` و `b` لهم **نفس الباقي** لما نقسم على `n`. مثل الساعة: بعد `12` نرجع للصفر، فـ `14` و `2` نفس المكان.')],
  pic: { k: 'clock', cap: 'الساعة `mod 12`: الدورة الثانية فوق الأولى بالضبط، فـ `14 ≡ 2` و `23 ≡ 11`.' },
  defs: [
    E('Let n ≥ 2. For a, b ∈ ℤ:\na ≡ b (mod n)  ⟺  n ∣ (a − b)  ⟺  a − b = nk for some k ∈ ℤ.\n\nTheorem. Congruence modulo n is an equivalence relation on ℤ with exactly n classes\n[0], [1], …, [n − 1], where [r] = {nq + r : q ∈ ℤ}.'),
    A('**القاعدة الذهبية** لأسئلة `px + qy ≡ 0 (mod n)`: العلاقة تكافؤ بالضبط لما `n ∣ (p + q)`، لأن هذا شرط الانعكاسية `px + qx = (p + q)x`. وإذا تحقق، عدد الأصناف `n / gcd(p, n)`.')
  ],
  method: [
    '**صح أو خطأ:** احسب الفرق `a − b` مع الإشارة، وشوف هل يقبل القسمة على `n`.',
    '**برهان `px + qy ≡ 0`:** افحص `p + q` أول. إذا `n ∤ (p + q)` فهي مو انعكاسية، ووقف.',
    '**التناظر بحيلة الجمع:** `(px + qy) + (py + qx) = (p + q)(x + y)`.',
    '**الأصناف بجدول البواقي:** جرّب `r = 0, 1, …, n − 1`، واجمع اللي يعطون نفس النتيجة.'
  ],
  worked: [
    { id: 'l5w1', t: 'صح أو خطأ', src: '`9.44(a, b)`',
      q: [E('Classify each of the following statements as true or false.\n(a) 25 ≡ 9 (mod 8)\n(b) −17 ≡ 9 (mod 8)')],
      steps: [
        [E('(a) 25 − 9 = 16 = 8 · 2, so 8 ∣ (25 − 9). True.')],
        [E('(b) −17 − 9 = −26, and 8 ∤ −26, since −26 = 8 · (−4) + 6. False.'), A('انتبه للسالب: احسب الفرق كامل مع الإشارة.')]
      ] },
    { id: 'l5w2', t: 'نفس القالب مع `mod`', src: '`9.45`',
      q: [E('A relation R is defined on ℤ by a R b if 3a + 5b ≡ 0 (mod 8). Prove that R is an equivalence relation.')],
      steps: [
        [A('**افحص أول:** `3 + 5 = 8`، و `8 ∣ 8`، فهي تكافؤ. الحين نكتب البرهان:'), E('Reflexive: Let a ∈ ℤ. Then 3a + 5a = 8a, so 8 ∣ (3a + 5a) and a R a.')],
        [A('**تناظرية:** `(3a + 5b) + (3b + 5a) = 8(a + b)`.'), E('Assume a R b. Then 3a + 5b = 8k for some k ∈ ℤ.\nSo 3b + 5a = 8(a + b) − (3a + 5b) = 8(a + b) − 8k = 8(a + b − k).\nSince a + b − k ∈ ℤ, 3b + 5a ≡ 0 (mod 8), so b R a.')],
        [A('**متعدية:** اجمع، وانقل `8b`.'), E('Assume a R b and b R c. Then 3a + 5b = 8k and 3b + 5c = 8ℓ for some k, ℓ ∈ ℤ.\nAdding: 3a + 8b + 5c = 8k + 8ℓ, so 3a + 5c = 8(k + ℓ − b).\nSince k + ℓ − b ∈ ℤ, a R c. Therefore R is an equivalence relation.')]
      ] },
    { id: 'l5w3', t: 'افحص الانعكاسية أول', src: '`9.46`',
      q: [E('Let R be the relation defined on ℤ by a R b if a + b ≡ 0 (mod 3). Show that R is not an equivalence relation.')],
      steps: [
        [A('`p + q = 1 + 1 = 2`، و `3 ∤ 2`، فنتوقع إن الانعكاسية تفشل. والمثال المضاد:'), E('1 + 1 = 2 and 3 ∤ 2, so (1, 1) ∉ R.\nHence R is not reflexive, so R is not an equivalence relation.')],
        [A('وكمان مو متعدية:'), E('1 R 2 and 2 R 1, since 1 + 2 = 3, but (1, 1) ∉ R.')]
      ] },
    { id: 'l5w4', t: 'جدول البواقي', src: '`9.52`',
      q: [E('Let R be the relation defined on ℤ by a R b if a² ≡ b² (mod 5). Prove that R is an equivalence relation and determine the distinct equivalence classes.')],
      steps: [
        [A('**البرهان:** نفس قالب التطابق:'), E('Reflexive: a² − a² = 0 = 5 · 0.\nSymmetric: a² − b² = 5k ⟹ b² − a² = 5(−k).\nTransitive: a² − b² = 5k and b² − c² = 5ℓ ⟹ a² − c² = 5(k + ℓ).')],
        [A('**جدول البواقي:** كل عدد باقيه `r` من `0` إلى `4`، ومربعه له نفس باقي `r²`:'), T(['r', '0', '1', '2', '3', '4'], ['r²', '0', '1', '4', '9', '16'], ['r² mod 5', '0', '1', '4', '4', '1'])],
        [A('**اجمع اللي لهم نفس القيمة:** `1` و `4` يعطون `1`، و `2` و `3` يعطون `4`:'), E('[0] = {5k : k ∈ ℤ}\n[1] = {5k + 1, 5k + 4 : k ∈ ℤ}\n[2] = {5k + 2, 5k + 3 : k ∈ ℤ}'), A('ثلاث أصناف، مو خمسة.')]
      ] }
  ],
  practice: [
    { id: 'l5x1', t: 'صح أو خطأ', src: '`9.44(c, d)`',
      q: [E('Classify each statement as true or false.')],
      parts: [
        { w: 'choice', q: [E('(c) −14 ≡ −14 (mod 4)')], opts: [{ e: 'True' }, { e: 'False' }], ok: 0, why: ['الفرق `0 = 4 · 0`.', 'الفرق `0`، والصفر يقبل القسمة على أي `n`.'] },
        { w: 'choice', q: [E('(d) 25 ≡ −3 (mod 11)')], opts: [{ e: 'True' }, { e: 'False' }], ok: 1, why: ['الفرق `25 − (−3) = 28`، و `11 ∤ 28`.', 'الفرق `28 = 11 · 2 + 6`.'] }
      ],
      hint: [A('احسب `a − b` مع الإشارة، وشوف هل هو مضاعف لـ `n`.')],
      sol: [E('(c) −14 − (−14) = 0 = 4 · 0. True.\n(d) 25 − (−3) = 28, and 11 ∤ 28. False.')] },
    { id: 'l5x2', star: true, t: 'برهان وأصناف', src: '`9.51`',
      q: [E('Let R be the relation defined on ℤ by a R b if 2a + 3b ≡ 0 (mod 5). Prove that R is an equivalence relation and determine the distinct equivalence classes.')],
      parts: [
        { w: 'self', a: 'اكتب البرهان على ورقة، بعدين افتح النموذج وصحح نفسك.',
          model: [E('Reflexive: Let a ∈ ℤ. Then 2a + 3a = 5a, so a R a.\nSymmetric: Assume 2a + 3b = 5k for some k ∈ ℤ.\n  Then 2b + 3a = 5(a + b) − (2a + 3b) = 5(a + b − k), so b R a.\nTransitive: Assume 2a + 3b = 5k and 2b + 3c = 5ℓ for some k, ℓ ∈ ℤ.\n  Adding: 2a + 5b + 3c = 5k + 5ℓ, so 2a + 3c = 5(k + ℓ − b), and a R c.')],
          rub: [{ a: 'الانعكاسية: `2a + 3a = 5a`.', m: 1 }, { a: 'التناظر: `2b + 3a = 5(a + b − k)`.', m: 1 }, { a: 'التعدي: `2a + 3c = 5(k + ℓ − b)`.', m: 1 }] },
        { w: 'choice', a: 'كم صنف؟', opts: [{ e: '2 classes: even and odd integers' }, { e: '5 classes: [0], [1], [2], [3], [4]' }, { e: '1 class: ℤ' }, { e: 'infinitely many classes' }], ok: 1,
          why: ['`0` و `2` نفس الزوجية، لكن `2 · 0 + 3 · 2 = 6` و `5 ∤ 6`.', '`2a + 3b ≡ 2a − 2b = 2(a − b) (mod 5)`، فالعلاقة نفس `a ≡ b (mod 5)`. ونفس القاعدة: `5 / gcd(2, 5) = 5`.', '`0` و `1` مو مرتبطين: `2 · 0 + 3 · 1 = 3`.', 'البواقي على `5` خمسة بس.'] }
      ],
      hint: [A('`2 + 3 = 5`، فالقاعدة الذهبية تقول إنها تكافؤ. وللتناظر: `(2a + 3b) + (2b + 3a) = 5(a + b)`.')],
      sol: [A('البرهان في النموذج. والأصناف:'), E('2a + 3b ≡ 2a − 2b = 2(a − b) (mod 5), so a R b ⟺ a ≡ b (mod 5).\nThe classes are [0], [1], [2], [3], [4], where [r] = {5k + r : k ∈ ℤ}.')] },
    { id: 'l5x3', t: 'كم صنف فعلاً؟', src: '`9.50`',
      q: [E('A relation R is defined on ℤ by a R b if 2a + 2b ≡ 0 (mod 4). Prove that R is an equivalence relation and determine the distinct equivalence classes.')],
      parts: [{ w: 'groups', a: 'وزّع الأعداد من `−3` إلى `8` على أصنافها. استخدم مجموعات بقدر الحاجة بس.',
        els: ['−3', '−2', '−1', '0', '1', '2', '3', '4', '5', '6', '7', '8'], k: 4,
        ans: [['−2', '0', '2', '4', '6', '8'], ['−3', '−1', '1', '3', '5', '7']] }],
      hint: [A('`2a + 2b = 2(a + b)`. ومتى `4 ∣ 2(a + b)`؟ لما `a + b` زوجي.')],
      sol: [E('2 + 2 = 4, so R is an equivalence relation (same proof as 9.45 with 8 replaced by 4).\n2a + 2b ≡ 0 (mod 4) ⟺ 4 ∣ 2(a + b) ⟺ a + b is even.\n[0] = even integers, [1] = odd integers: two classes, since 4 / gcd(2, 4) = 2.')] },
    { id: 'l5x4', star: true, t: 'جدول البواقي بنفسك', src: '`9.47`',
      q: [E('The relation R on ℤ defined by a R b if a² ≡ b² (mod 4) is known to be an equivalence relation. Determine the distinct equivalence classes.')],
      parts: [
        { w: 'num', a: 'كمّل جدول البواقي:', f: [{ l: '0² mod 4 =', ans: 0 }, { l: '1² mod 4 =', ans: 1 }, { l: '2² mod 4 =', ans: 0 }, { l: '3² mod 4 =', ans: 1 }] },
        { w: 'choice', a: 'إذن الأصناف:', opts: [{ e: '[0], [1], [2], [3]' }, { e: '[0] = even integers, [1] = odd integers' }, { e: '[0] = {4k}, [1] = {4k + 1}, [2] = {4k + 2, 4k + 3}' }, { e: 'one class: ℤ' }], ok: 1,
          why: ['`0² ≡ 2² ≡ 0`، فـ `0` و `2` في نفس الصنف.', 'الزوجي مربعه باقيه `0`، والفردي مربعه باقيه `1`.', '`2² ≡ 0` و `3² ≡ 1`، فـ `2` و `3` مو مرتبطين.', '`0² = 0` و `1² = 1`، فـ `0` و `1` مو مرتبطين.'] }
      ],
      hint: [A('`2² = 4 ≡ 0` و `3² = 9 ≡ 1`. اجمع البواقي اللي مربعها نفس الشي.')],
      sol: [T(['r', '0', '1', '2', '3'], ['r² mod 4', '0', '1', '0', '1']), E('[0] = {x ∈ ℤ : x is even}, [1] = {x ∈ ℤ : x is odd}.')] }
  ],
  trap: 'إذا `n ∤ (p + q)` فالعلاقة مو انعكاسية، ووقف هنا. وعدد الأصناف مو دايماً `n`: في `9.50` صنفين بس.',
  extra: 'إضافي: `9.48` و `9.49` و `9.53`.'
},
/* ================= 6 ================= */
{
  n: 6, t: 'الأعداد الصحيحة بمقياس `n`', nav: '`ℤₙ`', sec: '9.6', mins: 30,
  ask: 'نعامل كل صنف كأنه عدد: نجمع ونضرب في `ℤₙ`.',
  idea: [A('`ℤₙ` هي مجموعة أصناف `mod n`. نعامل كل صنف كأنه عدد: نجمع ونضرب، وبعدين ناخذ الباقي على `n`. جرّب الجدول تحت.')],
  pic: { k: 'zn' },
  defs: [
    E('ℤₙ = {[0], [1], …, [n − 1]}\n[a] + [b] = [a + b],   [a] · [b] = [ab]\n−[a] = [n − a]   (additive inverse: [a] + (−[a]) = [0])\n[a]⁻¹ = [b] where [a] · [b] = [1]   (multiplicative inverse)'),
    A('`[a]⁻¹` موجود بالضبط لما `gcd(a, n) = 1`. وإذا `n` مو أولي فيه **قواسم صفر**، مثل `[2] · [3] = [0]` في `ℤ₆`.')
  ],
  method: [
    'احسب العملية عادي، وبعدين خذ الباقي على `n`.',
    '`−[a]`: اطرح من `n`، فـ `−[4] = [n − 4]`.',
    '`[a]⁻¹`: دوّر على `b` حيث `ab` باقيه `1`.',
    '**معادلة** مثل `[2]x = [8]`: اضرب الطرفين في `[2]⁻¹`.'
  ],
  worked: [
    { id: 'l6w1', t: 'جدولا `ℤ₆`', src: 'السلايدات',
      q: [E('Complete the row of [2] in the addition table of ℤ₆, and the row of [3] in its multiplication table.')],
      steps: [
        [A('**الجمع:** مثلاً `[2] + [5] = [7] = [1]` لأن `7 = 6 + 1`:'), T(['+', '0', '1', '2', '3', '4', '5'], ['2', '2', '3', '4', '5', '0', '1'])],
        [A('**الضرب:** مثلاً `[3] · [4] = [12] = [0]`:'), T(['·', '0', '1', '2', '3', '4', '5'], ['3', '0', '3', '0', '3', '0', '3']),
          A('لاحظ إن `[3] · [2] = [0]` مع إن ولا واحد منهم `[0]`. هذي **قواسم صفر**، وتصير لأن `6` مو أولي. جرّبها في الجدول فوق مع `n = 6`.')]
      ] },
    { id: 'l6w2', t: 'الفرق بين `−[a]` و `[a]⁻¹`', src: 'نهائي `1446`',
      q: [E('In ℤ₉, compute [3] + [7], −[4], [3] · [7], [3]² and [4]⁻¹.')],
      steps: [
        [E('[3] + [7] = [10] = [1]\n−[4] = [9 − 4] = [5]      check: [4] + [5] = [9] = [0]')],
        [E('[3] · [7] = [21] = [3]      since 21 = 2 · 9 + 3\n[3]² = [9] = [0]')],
        [A('**النظير الضربي:** دوّر على `b` حيث `4b` باقيه `1` على `9`. و `4 · 7 = 28 = 3 · 9 + 1`:'), E('[4]⁻¹ = [7]      check: [4] · [7] = [28] = [1]')]
      ] },
    { id: 'l6w3', t: 'حل معادلة', src: 'نهائي `1446`',
      q: [E('Solve [2]x − [4] = [4] in ℤ₉.')],
      steps: [
        [E('[2]x = [4] + [4] = [8]')],
        [A('`[2]⁻¹ = [5]` لأن `2 · 5 = 10 ≡ 1`. اضرب الطرفين في `[5]`:'), E('x = [5] · [8] = [40] = [4]      since 40 = 4 · 9 + 4')],
        [A('**تحقق:**'), E('[2] · [4] − [4] = [8] − [4] = [4]  ✓')]
      ] }
  ],
  practice: [
    { id: 'l6x1', star: true, t: 'حسابات `ℤ₇`', src: 'نهائي `1446`',
      q: [E('In ℤ₇, compute:')],
      parts: [{ w: 'num', f: [{ l: '[3] + [6] = [', r: ']', ans: 2, mod: 7 }, { l: '−[4] = [', r: ']', ans: 3, mod: 7 }, { l: '[3] · [6] = [', r: ']', ans: 4, mod: 7 }, { l: '[4]⁻¹ = [', r: ']', ans: 2, mod: 7 }] }],
      hint: [A('`−[4] = [7 − 4]`. وللنظير الضربي جرّب `4 · 1` و `4 · 2` وهكذا، لين يطلع الباقي `1`.')],
      sol: [E('[3] + [6] = [9] = [2]\n−[4] = [7 − 4] = [3]\n[3] · [6] = [18] = [4]\n[4]⁻¹ = [2], since [4] · [2] = [8] = [1].')] },
    { id: 'l6x2', t: 'حسابات `ℤ₈` ومعادلة', src: 'تدريب',
      q: [E('In ℤ₈, compute and solve:')],
      parts: [{ w: 'num', f: [{ l: '[5] + [6] = [', r: ']', ans: 3, mod: 8 }, { l: '[5] · [6] = [', r: ']', ans: 6, mod: 8 }, { l: '−[3] = [', r: ']', ans: 5, mod: 8 }, { l: '[3]⁻¹ = [', r: ']', ans: 3, mod: 8 }, { l: '[3]x = [7]  ⟹  x = [', r: ']', ans: 5, mod: 8 }] }],
      hint: [A('`[3]⁻¹` طلع `[3]` نفسه. استخدمه في المعادلة: `x = [3] · [7]`.')],
      sol: [E('[5] + [6] = [11] = [3]\n[5] · [6] = [30] = [6]\n−[3] = [8 − 3] = [5]\n[3]⁻¹ = [3], since [3] · [3] = [9] = [1]\n[3]x = [7] ⟹ x = [3] · [7] = [21] = [5].   Check: [3] · [5] = [15] = [7].')] },
    { id: 'l6x3', t: 'مين له نظير في `ℤ₄`؟', src: 'تدريب',
      q: [A('جدول الضرب في `ℤ₄`:'), T(['·', '0', '1', '2', '3'], ['0', '0', '0', '0', '0'], ['1', '0', '1', '2', '3'], ['2', '0', '2', '0', '2'], ['3', '0', '3', '2', '1'])],
      parts: [
        { w: 'multi', a: 'اختر كل العناصر اللي لها نظير ضربي.', opts: [{ e: '[0]' }, { e: '[1]' }, { e: '[2]' }, { e: '[3]' }], ok: [1, 3], okWhy: '`[1] · [1] = [1]` و `[3] · [3] = [9] = [1]`.' },
        { w: 'choice', a: 'وين قاسم الصفر في `ℤ₄`؟', opts: [{ e: '[2] · [2] = [0]' }, { e: '[1] · [3] = [0]' }, { e: '[3] · [3] = [0]' }], ok: 0,
          why: ['`[2] · [2] = [4] = [0]` و `[2] ≠ [0]`.', '`[1] · [3] = [3]`.', '`[3] · [3] = [9] = [1]`.'] }
      ],
      hint: [A('دوّر على `1` في صف كل عنصر. ونظير `[a]` موجود بالضبط لما `gcd(a, 4) = 1`.')],
      sol: [E('[1]⁻¹ = [1] and [3]⁻¹ = [3], since [3] · [3] = [9] = [1].\n[0] and [2] have no inverse: gcd(2, 4) = 2.\n[2] · [2] = [0] with [2] ≠ [0], so [2] is a zero divisor.')] }
  ],
  trap: '`−[4]` نظير **جمعي** ومجموعهم `[0]`، و `[4]⁻¹` نظير **ضربي** وضربهم `[1]`، والثاني ممكن ما يكون موجود. ولا تنسى تختصر بالباقي على `n`.',
  extra: 'ناقص: `9.54` إلى `9.61`، لأن صفحتها مو عندي.'
}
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

const HOME = {
  exam: [
    A('في نهائي `1447`، وهو على نفس كتابك وخطتك، أخذ الفصل `7` درجات من `40`:'),
    UL('مثال علاقة بخواص محددة: `1` درجة.', 'برهان علاقة تكافؤ وإيجاد صنف: `4` درجات.', 'هل `P` تجزئة؟ وليش: `2` درجة.'),
    A('وفي الاختبارات القديمة جات كمان براهين خواص الأصناف، وحسابات `ℤₙ`.')
  ],
  how: [UL(
    'اقرأ الفكرة والتعريف، وبعدين افتح المثال المحلول خطوة خطوة، وفكّر قبل كل ضغطة.',
    'حل التمارين بنفسك. التلميح موجود لو علقت، والحل الكامل تحته.',
    'لو وقتك ضيق شغّل المسار السريع ★.',
    'آخر شي سوّ الاختبار التجريبي بالوقت، وراجع الملخص ليلة الاختبار.')]
};

window.CH9 = { LESSONS, TEST, SHEET, HOME };
}
