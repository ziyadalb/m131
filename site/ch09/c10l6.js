'use strict';
{
/* Chapter 10, lesson 6 (section 10.5): the inverse relation f⁻¹, the theorem f⁻¹ is a function ⟺ f is bijective,
   finding the rule of f⁻¹, the whole of Final 1447 Q3 (6 marks), (g ∘ f)⁻¹ = f⁻¹ ∘ g⁻¹, g ∘ f = i_A and f ∘ g = i_B ⟹ g = f⁻¹,
   permutations and S_n, and ≈ as an equivalence relation.
   Arabic strings: every number, Latin letter and math symbol goes inside backticks. English goes in E(). */
const A = a => ({ a }), E = e => ({ e }), PIC = pic => ({ pic });
const UL = (...ul) => ({ ul }), HL = hl => ({ hl });
const T = (head, ...rows) => ({ t: { head, rows } });
const TF = [{ a: 'صحيحة' }, { a: 'غلط' }];
const P = (nm, ...v) => [nm, ...v.map(String)];

window.CH10.LESSONS[6] = { steps: [
  { k: 'idea', h: 'العلاقة العكسية: اقلب كل الأسهم', b: [
    A('من الفصل `9`: العلاقة العكسية `R⁻¹` تقلب كل زوج. مثال السلايدات:'),
    E('R⁻¹ = {(b, a) : (a, b) ∈ R}\nR = {(a, 1), (a, 3), (c, 2), (c, 3), (d, 1)}  ⟹  R⁻¹ = {(1, a), (3, a), (2, c), (3, c), (1, d)}'),
    A('وكل دالة `f : A → B` علاقة، فلها علاقة عكسية `f⁻¹` من `B` إلى `A`: نفس الأسهم بالعكس. السؤال: متى `f⁻¹` تكون **دالة**؟ شوف وش يصير لو `f` مو متباينة:'),
    PIC({ k: 'fn', cols: [['x', 'y'], ['1', '2', '3']], names: ['B', 'A'], fl: ['f⁻¹'], maps: [[['x', '1'], ['x', '2'], ['y', '3']]], bad: [['x'], ['1', '2']],
      cap: '`f = {(1, x), (2, x), (3, y)}`. بعد القلب يطلع من `x` سهمين، فـ `f⁻¹` مو دالة.' }),
    A('ولو `f` مو شاملة:'),
    PIC({ k: 'fn', cols: [['x', 'y', 'z'], ['1', '2']], names: ['B', 'A'], fl: ['f⁻¹'], maps: [[['x', '1'], ['y', '2']]], bad: [['z'], []],
      cap: '`f = {(1, x), (2, y)}` من `{1, 2}` إلى `{x, y, z}`. بعد القلب `z` ما يطلع منه ولا سهم، فـ `f⁻¹` مو دالة.' }),
    HL('عشان `f⁻¹` تكون دالة، لازم يطلع من كل عنصر في `B` سهم واحد بالضبط بعد القلب. يعني `f` متباينة وشاملة.')
  ] },
  { k: 'check', id: 'c1', q: [E('A = {1, 2, 3},  f : A → A,  f = {(1, 2), (2, 2), (3, 1)}'), A('وش `f⁻¹`؟ وهل هي دالة؟')],
    p: { w: 'choice', opts: [{ e: 'f⁻¹ = {(2, 1), (2, 2), (1, 3)}, not a function' }, { e: 'f⁻¹ = {(2, 1), (2, 2), (1, 3)}, a function' }, { e: 'f⁻¹ = {(1, 2), (2, 2), (3, 1)}, a function' }], ok: 0,
      why: ['`2` له صورتين في `f⁻¹`، و `3` ما له ولا صورة.', '`2` له صورتين: `1` و `2`.', 'هذي `f` نفسها. العكسية تقلب كل زوج.'] } },

  { k: 'idea', h: 'النظرية: `f⁻¹` دالة بالضبط لما `f` تقابل', b: [
    E('Theorem. Let f : A → B be a function. Then the inverse relation f⁻¹ is a function from B to A if and only if f is bijective. Furthermore, if f is bijective, then f⁻¹ is also bijective.'),
    A('احفظ هذي الجملة بالإنجليزي: نموذج إجابة نهائي `1447` بدأ فيها السؤال `3(ii)` بـ `3` درجات. ولما `f` تقابل:'),
    E('f⁻¹(y) = x  ⟺  f(x) = y\nf⁻¹ ∘ f = i_A,   that is, f⁻¹(f(x)) = x for all x ∈ A\nf ∘ f⁻¹ = i_B,   that is, f(f⁻¹(y)) = y for all y ∈ B'),
    HL('انتبه للرمز: `f⁻¹(D)` من الدرس `2`، الصورة العكسية، موجودة لأي دالة. أما `f⁻¹` كدالة فما توجد إلا للتقابل.')
  ] },
  { k: 'check', id: 'c2', q: [A('أي دالة من هذي لها دالة عكسية من `ℝ` إلى `ℝ`؟')],
    p: { w: 'choice', opts: [{ e: 'f(x) = 2x + 1' }, { e: 'f(x) = x²' }, { e: 'f(x) = eˣ' }, { e: 'f(x) = |x|' }], ok: 0,
      why: ['تقابل على `ℝ`، و `f⁻¹(x) = (x − 1)/2`.', 'مو متباينة: `f(1) = f(−1)`.', 'متباينة، بس مو شاملة على `ℝ`: `eˣ > 0`.', 'لا متباينة ولا شاملة.'] } },

  { k: 'idea', h: 'إيجاد قاعدة `f⁻¹`', b: [
    A('`f⁻¹(y)` هو الـ `x` اللي يحقق `f(x) = y`. يعني نفس مسودة الشمول بالضبط: حل `y = f(x)` لـ `x`. وبعدها، لو تبي، سمّ المتغير `x`.'),
    E('f(x) = (x + 5)/2\ny = (x + 5)/2  ⟹  2y = x + 5  ⟹  x = 2y − 5\nSo f⁻¹(y) = 2y − 5, that is, f⁻¹(x) = 2x − 5.'),
    A('ومثال `15` من السلايدات: `f(x) = 3x/(x − 2)` من `ℝ − {2}` إلى `ℝ − {3}`. حليناها في الدرس `4` وطلع `x = 2y/(y − 3)`. إذن:'),
    E('f⁻¹(x) = 2x/(x − 3),   x ∈ ℝ − {3}'),
    HL('تأكد من جوابك بالتركيب: `f(f⁻¹(x))` لازم يرجع `x`. مثلاً `f(2x − 5) = ((2x − 5) + 5)/2 = x`.')
  ] },
  { k: 'method', h: 'سؤال «`f⁻¹` دالة»، وإيجاد قاعدتها (القالب `T7`)',
    do: ['اكتب النظرية: `f⁻¹ is a function iff f is bijective`.', 'برهن التباين: `If f(x) = f(y)` لين `x = y`.', 'برهن الشمول: `Let y ∈ B`، واختر `x`، وعوّض لين `f(x) = y`.', 'اختم: `So f is bijective, and hence f⁻¹ is a function`.', 'ولو طلب القاعدة: `f⁻¹(y)` هو نفس الـ `x` اللي اخترته.'],
    wl: 'نموذج نهائي `1447` للدالة `f(x) = 2x`:',
    write: 'f⁻¹ is a function iff f is bijective.\nOne-to-one: if f(x) = f(y), then 2x = 2y, so x = y.\nOnto: let y ∈ ℝ. Then x = (1/2)y ∈ ℝ and f(x) = 2 · (1/2)y = y.\nSo f is bijective, and hence f⁻¹ is a function, with f⁻¹(y) = y/2.',
    traps: ['المعكوس مو مقلوب: `f⁻¹(x) = x/2`، مو `1/(2x)`.', 'لا تنسى تذكر النظرية. هي اللي تربط التقابل بإن `f⁻¹` دالة.', 'في الكسرية لا تنسى سطر `x ≠` القيمة الممنوعة.'] },
  { k: 'worked', id: 'w1', h: 'نهائي `1447` السؤال `3` كامل (`6` درجات)', q: [E('Let f : ℝ → ℝ such that f(x) = 2x.\n(i) Show that f is a function.\n(ii) Show that f⁻¹ is a function.\n(iii) Find f({1, 2}) and f⁻¹(0).')],
    steps: [
      { th: '`(i)` بدرجتين: شرط الدالة من الدرس `1`. نبدأ من `x = y`.', wr: '(i) If x, y ∈ ℝ such that x = y, then 2x = 2y and hence f(x) = f(y). So, f is a function.' },
      { th: '`(ii)` بـ `3` درجات: نذكر النظرية أول.', wr: '(ii) f⁻¹ is a function if and only if f is bijective.' },
      { th: 'التباين: عكس اتجاه `(i)`.', wr: 'One-to-one: if f(x) = f(y), then 2x = 2y, so x = y.' },
      { th: 'الشمول: المسودة `y = 2x` تعطي `x = y/2`.', wr: 'Onto: let y ∈ ℝ. Then x = (1/2)y ∈ ℝ and f(x) = 2 · (1/2)y = y.' },
      { th: 'نختم الفقرة.', wr: 'So f is bijective, and hence f⁻¹ is a function.' },
      { th: '`(iii)` بدرجة: صورة مجموعة من الدرس `2`، وقيمة `f⁻¹`.', wr: '(iii) f(1) = 2 and f(2) = 4, so f({1, 2}) = {2, 4}.\ny = 2x gives f⁻¹(y) = y/2. So f⁻¹(0) = 0.' }
    ] },
  { k: 'check', id: 'c3', q: [A('خذ `f : ℝ → ℝ` بالقاعدة `f(x) = (2x − 1)/3`. وش `f⁻¹(x)`؟')],
    p: { w: 'choice', opts: [{ e: '(3x + 1)/2' }, { e: '(3x − 1)/2' }, { e: '3/(2x − 1)' }, { e: '(2x + 1)/3' }], ok: 0,
      why: ['`3y = 2x − 1` يعطي `x = (3y + 1)/2`.', 'انتبه للإشارة: `2x = 3y + 1`.', 'هذا مقلوب `f`، مو معكوسها.', 'غيّرت الإشارة بس. حل المعادلة لـ `x`.'] } },
  { k: 'gen', h: 'أوجد `f⁻¹`', b: [A('دالة جديدة كل مرة، خطية أو كسرية. حل `5` على الأقل، وتأكد من كل جواب بـ `f(f⁻¹(x)) = x`.')], g: 'finv' },

  { k: 'idea', h: 'معكوس التركيب: الترتيب ينقلب', b: [
    E('If f : A → B and g : B → C are bijective, then (g ∘ f)⁻¹ = f⁻¹ ∘ g⁻¹.'),
    A('مثل الشراب والجزمة: تلبس الشراب أول بعدين الجزمة، ولما تفسخ تشيل الجزمة أول. `g ∘ f` تطبق `f` أول، فمعكوسها يفك `g` أول.'),
    E('Theorem. If f : A → B and g : B → A are functions such that g ∘ f = i_A and f ∘ g = i_B, then f and g are bijective and g = f⁻¹.'),
    A('هذي اللي استخدمتها في تمرين `10.39`: على `ℤ₁₀` الدالتين `[3a]` و `[7a]` كل وحدة معكوس الثانية.'),
    HL('ولو طلب منك تبرهن إن `g` تقابل وعندك تقابلات ثانية، حاول تكتب `g` كتركيب تقابلات، مثل `g = f⁻¹ ∘ (f ∘ g)`.')
  ] },
  { k: 'check', id: 'c4', q: [A('`f(x) = x + 2` و `g(x) = 3x` على `ℝ`. وش `(g ∘ f)⁻¹(x)`؟')],
    p: { w: 'choice', opts: [{ e: 'x/3 − 2' }, { e: '(x − 2)/3' }, { e: '3x + 6' }], ok: 0,
      why: ['`(g ∘ f)⁻¹ = f⁻¹ ∘ g⁻¹`: نقسم على `3` أول، بعدين نطرح `2`. وتأكد: `(g ∘ f)(x) = 3x + 6`، ومعكوسها `(x − 6)/3 = x/3 − 2`.', 'هذي `g⁻¹ ∘ f⁻¹`، بالترتيب الغلط.', 'هذي `g ∘ f` نفسها.'] } },
  { k: 'worked', id: 'w2', h: 'ميد `2` · `1446` الفصل الثاني (`3` درجات)', q: [E('Let g : A → B and f : B → C be functions. Prove: if f and f ∘ g are bijections, then g is a bijection.')],
    steps: [
      { th: '`f` تقابل، فمعكوسها `f⁻¹ : C → B` دالة وتقابل بعد. هذي النظرية.', wr: 'Since f is bijective, f⁻¹ : C → B is a function, and it is bijective.' },
      { th: 'نكتب `g` كتركيب. نستخدم التجميع، و `f⁻¹ ∘ f = i_B`.', wr: 'f⁻¹ ∘ (f ∘ g) = (f⁻¹ ∘ f) ∘ g = i_B ∘ g = g.' },
      { th: '`g` طلعت تركيب تقابلين، وتركيب التقابلات تقابل.', wr: 'So g is the composition of the bijections f ∘ g and f⁻¹. Hence g is a bijection.' }
    ] },

  { k: 'idea', h: 'التباديل: تقابل من المجموعة لنفسها', b: [
    E('Definition. A permutation of a nonempty set A is a bijective function from A to A.\nS_n denotes the set of all n! permutations of {1, 2, …, n}.'),
    A('نكتب التبديل بجدول: تحت كل عنصر صورته. من السلايدات:'),
    T(['x', '1', '2', '3'], P('α₅(x)', 2, 3, 1), P('α₂(x)', 1, 3, 2)),
    A('**التركيب** `α₂ ∘ α₅`: نطبق `α₅` أول. `1` يروح لـ `2` بعدين لـ `3`، و `2` يروح لـ `3` بعدين لـ `2`، و `3` يروح لـ `1` بعدين لـ `1`.'),
    T(['x', '1', '2', '3'], P('(α₂ ∘ α₅)(x)', 3, 2, 1)),
    A('**المعكوس** `α₅⁻¹`: اقلب الأسهم. `α₅(3) = 1` يعني `α₅⁻¹(1) = 3`، وهكذا.'),
    T(['x', '1', '2', '3'], P('α₅⁻¹(x)', 3, 1, 2)),
    HL('في `Sₙ` التركيب غالباً مو إبدالي: `α ∘ β ≠ β ∘ α`. وهذا جا في نهائي `1446` على `S₃`.')
  ] },
  { k: 'check', id: 'c5', q: [T(['x', '1', '2', '3', '4'], P('α(x)', 2, 4, 1, 3), P('β(x)', 2, 1, 4, 3)), A('احسب `α ∘ β`. تذكر: `β` أول.')],
    p: { w: 'num', f: [{ l: '(α ∘ β)(1) =', ans: 4 }, { l: '(α ∘ β)(2) =', ans: 2 }, { l: '(α ∘ β)(3) =', ans: 3 }, { l: '(α ∘ β)(4) =', ans: 1 }] },
    sol: [E('(α ∘ β)(1) = α(β(1)) = α(2) = 4,  (α ∘ β)(2) = α(1) = 2,  (α ∘ β)(3) = α(4) = 3,  (α ∘ β)(4) = α(3) = 1.\nAnd β ∘ α = (1 3 2 4) in the same notation, so α ∘ β ≠ β ∘ α.')] },
  { k: 'gen', h: 'تباديل', b: [A('تبديلين جديدين كل مرة: تركيب أو معكوس.')], g: 'perm' },

  { k: 'idea', h: 'كل الفصل في سؤال واحد: `≈` علاقة تكافؤ', b: [
    A('في ميد `2` `1445` جا بدرجتين: نقول `A ≈ B` إذا فيه تقابل من `A` إلى `B`. برهن إن `≈` علاقة تكافؤ. كل خاصية تاخذ نظرية من الفصل:'),
    E('Reflexive: i_A : A → A is a bijection, so A ≈ A.\nSymmetric: if f : A → B is a bijection, then f⁻¹ : B → A is a bijection, so B ≈ A.\nTransitive: if f : A → B and g : B → C are bijections, then g ∘ f : A → C is a bijection, so A ≈ C.'),
    HL('المحايدة للانعكاسية، والمعكوس للتناظر، والتركيب للتعدي.')
  ] },

  { k: 'try', h: 'تمارين على الدرس كله', items: [
    { id: 't1', q: [A('ابنِ دالة `f` من `A = {1, 2, 3}` إلى `A` تكون `f⁻¹` لها دالة.')],
      p: { w: 'fmap', A: ['1', '2', '3'], B: ['1', '2', '3'], bn: 'A', want: [1, 1] } },
    { id: 't2', q: [E('f : ℝ − {−2} → ℝ − {1}, f(x) = (x − 3)/(x + 2) is bijective. Find f⁻¹(x).')],
      p: { w: 'choice', opts: [{ e: '(2x + 3)/(1 − x)' }, { e: '(2x − 3)/(x − 1)' }, { e: '(x + 2)/(x − 3)' }, { e: '(3 − 2x)/(x − 1)' }], ok: 0,
        why: ['`y(x + 2) = x − 3` يعطي `x(y − 1) = −2y − 3`، يعني `x = (2y + 3)/(1 − y)`.', 'راجع الإشارات: `x(y − 1) = −2y − 3`.', 'هذا مقلوب `f`، مو معكوسها.', 'البسط `−2y − 3`، مو `3 − 2y`.'] } },
    { id: 't3', q: [A('`f : ℝ → ℝ` بالقاعدة `f(x) = 5x + 2`. احسب:')],
      p: { w: 'num', neg: true, f: [{ l: 'f⁻¹(12) =', ans: 2 }, { l: 'f⁻¹(−3) =', ans: -1 }] },
      sol: [E('f⁻¹(x) = (x − 2)/5.  f⁻¹(12) = 10/5 = 2,  f⁻¹(−3) = −5/5 = −1.\nCheck: f(2) = 12 and f(−1) = −3.')] },
    { id: 't4', q: [T(['x', '1', '2', '3', '4'], P('α(x)', 4, 1, 3, 2)), A('احسب `α⁻¹`.')],
      p: { w: 'num', f: [{ l: 'α⁻¹(1) =', ans: 2 }, { l: 'α⁻¹(2) =', ans: 4 }, { l: 'α⁻¹(3) =', ans: 3 }, { l: 'α⁻¹(4) =', ans: 1 }] },
      sol: [E('α(2) = 1, α(4) = 2, α(3) = 3, α(1) = 4.  So α⁻¹(1) = 2, α⁻¹(2) = 4, α⁻¹(3) = 3, α⁻¹(4) = 1.')] },
    { id: 't5', q: [E('Let f : A → B be bijective. Prove that f⁻¹ ∘ f = i_A.'), A('اكتب البرهان في ورقة، بعدين صحح نفسك.')],
      p: { w: 'self', model: [E('Let a ∈ A and b = f(a). Then (a, b) ∈ f, so (b, a) ∈ f⁻¹, that is, f⁻¹(b) = a.\nSo (f⁻¹ ∘ f)(a) = f⁻¹(f(a)) = f⁻¹(b) = a = i_A(a). Hence f⁻¹ ∘ f = i_A.')],
        rub: [{ a: 'أخذت `a ∈ A` عام، وسمّيت `b = f(a)`.' }, { a: 'قلبت الزوج: `f⁻¹(b) = a`.' }, { a: 'ختمت بـ `(f⁻¹ ∘ f)(a) = a`.' }] } },
    { id: 't6', q: [A('لو `f` تقابل، وش `(f⁻¹)⁻¹`؟')],
      p: { w: 'choice', opts: [{ e: 'f' }, { e: 'f⁻¹' }, { e: 'i_A' }], ok: 0,
        why: ['تقلب الأسهم مرتين، فترجع `f`.', 'هذي `f⁻¹` نفسها. قلبها مرة ثانية يرجّع `f`.', '`i_A` هي `f⁻¹ ∘ f`، مو `(f⁻¹)⁻¹`.'] } }
  ] },

  { k: 'book', h: 'تمارين الخطة: `10.49` إلى `10.61`', b: [A('`10.50` و `10.51` و `10.54` نفس سؤال النهائي. والتباديل في `10.60` و `10.61` حلها بالجدول.')], items: [
    { id: 'k49', src: 'تمرين `10.49`', q: [E('Let A = {a, b, c}. Give an example of a function f : A → A such that the inverse (relation) f⁻¹ is not a function.')],
      p: { w: 'fmap', A: ['a', 'b', 'c'], B: ['a', 'b', 'c'], bn: 'A', want: [0, 0] },
      sol: [E('For example f = {(a, a), (b, a), (c, b)}. Then f⁻¹ = {(a, a), (a, b), (b, c)}: a has two images, and c has none.')] },
    { id: 'k50', src: 'تمرين `10.50` · مهم للاختبار', q: [E('Show that the function f : ℝ → ℝ defined by f(x) = 4x − 3 is bijective and determine f⁻¹(x) for x ∈ ℝ.')],
      p: { w: 'choice', opts: [{ e: 'f⁻¹(x) = (x + 3)/4' }, { e: 'f⁻¹(x) = (x − 3)/4' }, { e: 'f⁻¹(x) = 1/(4x − 3)' }], ok: 0,
        why: ['`y = 4x − 3` يعطي `x = (y + 3)/4`.', 'انتبه للإشارة: `4x = y + 3`.', 'هذا مقلوب `f`، مو معكوسها.'] },
      sol: [E('One-to-one: 4a − 3 = 4b − 3 gives a = b.\nOnto: let y ∈ ℝ, x = (y + 3)/4 ∈ ℝ. Then f(x) = (y + 3) − 3 = y.\nSo f is bijective, and f⁻¹(x) = (x + 3)/4.')] },
    { id: 'k51', src: 'تمرين `10.51` · مهم للاختبار', q: [E('Show that the function f : ℝ − {3} → ℝ − {5} defined by f(x) = 5x/(x − 3) is bijective and determine f⁻¹(x) for x ∈ ℝ − {5}.')],
      p: { w: 'choice', opts: [{ e: 'f⁻¹(x) = 3x/(x − 5)' }, { e: 'f⁻¹(x) = 5x/(x − 3)' }, { e: 'f⁻¹(x) = (x − 3)/(5x)' }, { e: 'f⁻¹(x) = 3x/(x + 5)' }], ok: 0,
        why: ['`y(x − 3) = 5x` يعطي `x(y − 5) = 3y`.', 'هذي `f` نفسها.', 'هذا مقلوب `f`.', 'راجع الإشارة: `x(y − 5) = 3y`.'] },
      sol: [E('One-to-one: 5a/(a − 3) = 5b/(b − 3) gives 5ab − 15a = 5ab − 15b, so a = b.\nOnto: let y ∈ ℝ − {5}, x = 3y/(y − 5). If x = 3, then 3y = 3y − 15, impossible. So x ∈ ℝ − {3}, and f(x) = 15y/(3y − 3(y − 5)) = 15y/15 = y.\nSo f is bijective, and f⁻¹(x) = 3x/(x − 5).')] },
    { id: 'k52', src: 'تمرين `10.52`', q: [E('The functions f : ℝ → ℝ and g : ℝ → ℝ defined by f(x) = 2x + 1 and g(x) = 3x − 5 are bijective. Determine the inverse function of g ∘ f⁻¹.')],
      p: { w: 'choice', opts: [{ e: '(2x + 13)/3' }, { e: '(3x − 13)/2' }, { e: '(2x − 13)/3' }], ok: 0,
        why: ['`(g ∘ f⁻¹)⁻¹ = f ∘ g⁻¹`، و `f((x + 5)/3) = (2x + 13)/3`.', 'هذي `g ∘ f⁻¹` نفسها.', 'راجع الإشارة: `2(x + 5)/3 + 1 = (2x + 13)/3`.'] },
      sol: [E('f⁻¹(x) = (x − 1)/2, so (g ∘ f⁻¹)(x) = 3(x − 1)/2 − 5 = (3x − 13)/2.\nIts inverse: y = (3x − 13)/2 gives x = (2y + 13)/3. So (g ∘ f⁻¹)⁻¹(x) = (2x + 13)/3 = (f ∘ g⁻¹)(x).')] },
    { id: 'k53', src: 'تمرين `10.53`', q: [E('Let A and B be sets with |A| = |B| = 3. How many functions from A to B have inverse functions?')],
      p: { w: 'num', f: [{ l: 'number =', ans: 6 }] },
      sol: [E('f has an inverse function exactly when f is bijective, and there are 3! = 6 bijections.')] },
    { id: 'k54', src: 'تمرين `10.54` · مهم للاختبار', q: [E('Let f, g : ℝ → ℝ be defined by f(x) = 2x + 3 and g(x) = −3x + 5.\n(a), (b) Show that f and g are one-to-one and onto.\n(c) Determine g ∘ f.  (d) Determine f⁻¹ and g⁻¹.  (e) Determine (g ∘ f)⁻¹ and f⁻¹ ∘ g⁻¹.')],
      parts: [
        { w: 'choice', a: '`(c)` `(g ∘ f)(x) =`', opts: [{ e: '−6x − 4' }, { e: '−6x + 8' }, { e: '−6x + 13' }], ok: 0,
          why: ['`g(2x + 3) = −3(2x + 3) + 5 = −6x − 4`.', 'نسيت تضرب `3` في `−3`.', 'هذي `f ∘ g`: `2(−3x + 5) + 3`.'] },
        { w: 'choice', a: '`(d)` `f⁻¹` و `g⁻¹`:', opts: [{ e: 'f⁻¹(x) = (x − 3)/2,  g⁻¹(x) = (5 − x)/3' }, { e: 'f⁻¹(x) = (x + 3)/2,  g⁻¹(x) = (x − 5)/3' }, { e: 'f⁻¹(x) = (x − 3)/2,  g⁻¹(x) = (x − 5)/3' }], ok: 0,
          why: ['`y = 2x + 3` يعطي `x = (y − 3)/2`، و `y = −3x + 5` يعطي `x = (5 − y)/3`.', 'الإشارتين غلط.', '`g⁻¹` غلط: `3x = 5 − y`.'] },
        { w: 'choice', a: '`(e)` `(g ∘ f)⁻¹(x) =`', opts: [{ e: '(−x − 4)/6' }, { e: '(x + 4)/6' }, { e: '(x − 4)/(−6)' }], ok: 0,
          why: ['`y = −6x − 4` يعطي `x = (−y − 4)/6`. ويطلع نفس `f⁻¹ ∘ g⁻¹`.', 'الإشارة غلط: `6x = −y − 4`.', 'هذي تساوي `(4 − x)/6`، وهذا غلط.'] }
      ],
      sol: [E('(a) 2a + 3 = 2b + 3 ⟹ a = b; for y, x = (y − 3)/2 gives f(x) = y.  (b) similarly with x = (5 − y)/3.\n(c) (g ∘ f)(x) = −6x − 4.  (d) f⁻¹(x) = (x − 3)/2, g⁻¹(x) = (5 − x)/3.\n(e) (g ∘ f)⁻¹(x) = (−x − 4)/6, and (f⁻¹ ∘ g⁻¹)(x) = ((5 − x)/3 − 3)/2 = (−x − 4)/6. They are equal.')] },
    { id: 'k55', src: 'تمرين `10.55`', q: [E('Let A = ℝ − {1} and define f : A → A by f(x) = x/(x − 1) for all x ∈ A.\n(a) Prove that f is bijective.  (b) Determine f⁻¹.  (c) Determine f ∘ f ∘ f.')],
      parts: [
        { w: 'choice', a: '`(f ∘ f)(x) =`', opts: [{ e: 'x' }, { e: 'x/(x − 1)' }, { e: 'x²/(x − 1)²' }], ok: 0,
          why: ['`f(f(x)) = (x/(x − 1)) / (x/(x − 1) − 1) = (x/(x − 1)) / (1/(x − 1)) = x`.', 'هذي `f` نفسها.', 'التركيب مو ضرب.'] },
        { w: 'choice', a: 'إذن `f⁻¹` و `f ∘ f ∘ f`:', opts: [{ e: 'f⁻¹ = f,  f ∘ f ∘ f = f' }, { e: 'f⁻¹ = i_A,  f ∘ f ∘ f = i_A' }, { e: 'f⁻¹ = f,  f ∘ f ∘ f = i_A' }], ok: 0,
          why: ['`f ∘ f = i_A` يعني `f` معكوس نفسها، و `f ∘ (f ∘ f) = f ∘ i_A = f`.', '`f ≠ i_A`: `f(2) = 2` بس `f(3) = 3/2`.', '`f ∘ f ∘ f = (f ∘ f) ∘ f = i_A ∘ f = f`.'] }
      ],
      sol: [E('(a) f ∘ f = i_A, so f is bijective (Exercise 10.41).  (b) f⁻¹ = f.  (c) f ∘ f ∘ f = (f ∘ f) ∘ f = i_A ∘ f = f.')] },
    { id: 'k56', src: 'تمرين `10.56`', q: [E('Let f : A → B, g : B → C and h : B → C. Prove or disprove:\n(a) If g ∘ f = h ∘ f, then g = h.\n(b) If f is one-to-one and g ∘ f = h ∘ f, then g = h.')],
      parts: [
        { w: 'choice', a: '`(a)`', opts: TF, ok: 1, why: ['جرّب `f` مو شاملة: `g` و `h` يقدرون يختلفون برا صور `f`.', 'مثال مضاد: `A = {1}`، `B = C = {1, 2}`، `f(1) = 1`، `g` المحايدة، و `h` ثابتة `1`.'] },
        { w: 'choice', a: '`(b)`', opts: TF, ok: 1, why: ['نفس المثال: `f(1) = 1` متباينة، والمشكلة إنها مو شاملة.', 'نفس المثال المضاد يمشي، لأن `f` فيه متباينة. اللي يلزم هو الشمول، وهذا تمرين `10.59`.'] }
      ],
      sol: [E('Counterexample for both: A = {1}, B = C = {1, 2}, f(1) = 1, g = i_B, h(1) = h(2) = 1.\nf is one-to-one and g ∘ f = h ∘ f = {(1, 1)}, but g(2) = 2 ≠ 1 = h(2), so g ≠ h.')] },
    { id: 'k57', src: 'تمرين `10.57`', q: [E('The function f : ℝ → ℝ is defined by f(x) = 1/(x − 1) if x < 1, and f(x) = √(x − 1) if x ≥ 1.\n(a) Show that f is a bijection.  (b) Determine the inverse f⁻¹ of f.')],
      p: { w: 'choice', opts: [{ e: 'f⁻¹(y) = 1 + 1/y if y < 0,   y² + 1 if y ≥ 0' }, { e: 'f⁻¹(y) = 1/(y − 1) if y < 1,   √(y − 1) if y ≥ 1' }, { e: 'f⁻¹(y) = 1 + 1/y if y < 1,   y² + 1 if y ≥ 1' }], ok: 0,
        why: ['الجزء الأول يعطي كل القيم السالبة، والثاني كل القيم `≥ 0`. ونحل كل جزء لـ `x`.', 'هذي `f` نفسها.', 'الحدود حسب قيم `y`: الجزء الأول قيمه `y < 0`.'] },
      sol: [E('For x < 1: f(x) = 1/(x − 1) takes every value y < 0 exactly once, with x = 1 + 1/y.\nFor x ≥ 1: f(x) = √(x − 1) takes every value y ≥ 0 exactly once, with x = y² + 1.\nThe two ranges do not overlap and cover ℝ, so f is bijective, and f⁻¹ is as above.')] },
    { id: 'k58', src: 'تمرين `10.58`', q: [E('Suppose, for a function f : A → B, that there is a function g : B → A such that f ∘ g = i_B. Prove that if g is surjective, then g ∘ f = i_A.')],
      p: { w: 'self', model: [E('Let a ∈ A. Since g is surjective, a = g(b) for some b ∈ B.\nThen (g ∘ f)(a) = g(f(g(b))) = g((f ∘ g)(b)) = g(b) = a. Hence g ∘ f = i_A.')],
        rub: [{ a: 'من شمول `g` كتبت `a = g(b)`.' }, { a: 'استخدمت `f ∘ g = i_B` ووصلت `(g ∘ f)(a) = a`.' }] } },
    { id: 'k59', src: 'تمرين `10.59` · مهم للاختبار', q: [E('Let f : A → B, g : B → C and h : B → C be functions where f is a bijection. Prove that if g ∘ f = h ∘ f, then g = h.')],
      p: { w: 'self', model: [E('Let b ∈ B. Since f is onto, b = f(a) for some a ∈ A.\nThen g(b) = g(f(a)) = (g ∘ f)(a) = (h ∘ f)(a) = h(f(a)) = h(b).\nSo g(b) = h(b) for every b ∈ B, and g = h.')],
        rub: [{ a: 'أخذت `b ∈ B` عام، وكتبته `b = f(a)` من الشمول.' }, { a: 'وصلت `g(b) = h(b)` من `g ∘ f = h ∘ f`، وختمت بـ `g = h`.' }] },
      sol: [A('لاحظ إنك استخدمت الشمول بس. لهذا تمرين `10.56(b)` غلط: التباين لحاله ما يكفي.')] },
    { id: 'k60', src: 'تمرين `10.60`', q: [E('Let α and β be the permutations in S₅ below. Determine α ∘ β and β⁻¹.'), T(['x', '1', '2', '3', '4', '5'], P('α(x)', 2, 3, 4, 5, 1), P('β(x)', 3, 5, 2, 4, 1))],
      parts: [
        { w: 'num', a: '`α ∘ β`:', f: [1, 2, 3, 4, 5].map((x, i) => ({ l: '(α ∘ β)(' + x + ') =', ans: [4, 1, 3, 5, 2][i] })) },
        { w: 'num', a: '`β⁻¹`:', f: [1, 2, 3, 4, 5].map((x, i) => ({ l: 'β⁻¹(' + x + ') =', ans: [5, 3, 1, 4, 2][i] })) }
      ],
      sol: [T(['x', '1', '2', '3', '4', '5'], P('(α ∘ β)(x)', 4, 1, 3, 5, 2), P('β⁻¹(x)', 5, 3, 1, 4, 2))] },
    { id: 'k61', src: 'تمرين `10.61`', q: [E('Let α and β be the elements of S₆ below. (a) Determine α⁻¹ and β⁻¹. (b) Determine α ∘ β and β ∘ α.'), T(['x', '1', '2', '3', '4', '5', '6'], P('α(x)', 2, 6, 4, 1, 5, 3), P('β(x)', 5, 3, 6, 2, 1, 4)), A('احسب `α⁻¹` و `α ∘ β` هنا، والباقي في الحل.')],
      parts: [
        { w: 'num', a: '`α⁻¹`:', f: [1, 2, 3, 4, 5, 6].map((x, i) => ({ l: 'α⁻¹(' + x + ') =', ans: [4, 1, 6, 3, 5, 2][i] })) },
        { w: 'num', a: '`α ∘ β`:', f: [1, 2, 3, 4, 5, 6].map((x, i) => ({ l: '(α ∘ β)(' + x + ') =', ans: [5, 4, 3, 6, 2, 1][i] })) }
      ],
      sol: [T(['x', '1', '2', '3', '4', '5', '6'], P('α⁻¹(x)', 4, 1, 6, 3, 5, 2), P('β⁻¹(x)', 5, 4, 2, 6, 1, 3), P('(α ∘ β)(x)', 5, 4, 3, 6, 2, 1), P('(β ∘ α)(x)', 3, 4, 2, 5, 1, 6)), A('و `α ∘ β ≠ β ∘ α`.')] }
  ] },

  { k: 'exam', items: [
    { id: 'e1', src: 'نهائي `1447` السؤال `3(ii)`', mk: 3, q: [E('Let f : ℝ → ℝ such that f(x) = 2x. Show that f⁻¹ is a function.')],
      p: { w: 'self', model: [E('f⁻¹ is a function iff f is bijective.\nOne-to-one: if f(x) = f(y), then 2x = 2y, so x = y.\nOnto: let y ∈ ℝ. Then x = (1/2)y ∈ ℝ and f(x) = 2 · (1/2)y = y.\nSo f is bijective, and hence f⁻¹ is a function.')],
        rub: [{ a: 'ذكرت النظرية: `f⁻¹` دالة إذا وفقط إذا `f` تقابل.', m: 1 }, { a: 'برهنت التباين.', m: 1 }, { a: 'برهنت الشمول بـ `x = y/2 ∈ ℝ`، وختمت.', m: 1 }] } },
    { id: 'e2', src: 'ميد `2` · `1446` الفصل الأول، فراغ', mk: 1, q: [E('If f is a mapping, then for f⁻¹ to be a mapping, f must be ______.')],
      p: { w: 'choice', opts: [{ e: 'bijective' }, { e: 'one-to-one' }, { e: 'onto' }, { e: 'well-defined' }], ok: 0,
        why: ['متباينة وشاملة مع بعض.', 'التباين لحاله ما يكفي: عنصر في `B` بلا سهم يخرّبها.', 'الشمول لحاله ما يكفي: عنصر في `B` عليه سهمين يخرّبها.', '`f` دالة أصلاً. المطلوب شرط على `f` عشان `f⁻¹` تكون دالة.'] } },
    { id: 'e3', src: 'ميد `2` · `1446` الفصل الثاني', mk: 3, q: [E('Let g : A → B and f : B → C be functions. Prove that if f and f ∘ g are bijections, then g is a bijection.')],
      p: { w: 'self', model: [E('Since f is bijective, f⁻¹ : C → B is a bijection.\nThen f⁻¹ ∘ (f ∘ g) = (f⁻¹ ∘ f) ∘ g = i_B ∘ g = g.\nSo g is a composition of two bijections, and hence g is a bijection.')],
        rub: [{ a: 'ذكرت إن `f⁻¹` تقابل لأن `f` تقابل.', m: 1 }, { a: 'كتبت `g = f⁻¹ ∘ (f ∘ g)` بالتجميع و `f⁻¹ ∘ f = i_B`.', m: 1 }, { a: 'ختمت: تركيب تقابلين تقابل.', m: 1 }] },
      sol: [A('وفيه برهان مباشر بعد: التباين من `f(g(a)) = f(g(b))` وتباين `f ∘ g`. والشمول: لأي `b ∈ B` خذ `a` مع `f(g(a)) = f(b)`، وتباين `f` يعطي `g(a) = b`.')] },
    { id: 'e4', src: 'نهائي `1446` الفصل الثاني، جزء من سؤال على `S₃`', mk: 2, q: [E('In S₃, let f and g be the permutations below. Show that f ∘ g ≠ g ∘ f.'), T(['x', '1', '2', '3'], P('f(x)', 2, 3, 1), P('g(x)', 3, 2, 1))],
      parts: [
        { w: 'num', a: '`f ∘ g`:', f: [1, 2, 3].map((x, i) => ({ l: '(f ∘ g)(' + x + ') =', ans: [1, 3, 2][i] })) },
        { w: 'num', a: '`g ∘ f`:', f: [1, 2, 3].map((x, i) => ({ l: '(g ∘ f)(' + x + ') =', ans: [2, 1, 3][i] })) }
      ],
      sol: [T(['x', '1', '2', '3'], P('(f ∘ g)(x)', 1, 3, 2), P('(g ∘ f)(x)', 2, 1, 3)), E('(f ∘ g)(1) = 1 ≠ 2 = (g ∘ f)(1), so f ∘ g ≠ g ∘ f, and S₃ is not abelian.')] },
    { id: 'e5', src: 'ميد `2` · `1445` الفصل الثاني', mk: 2, q: [E('For sets A and B, write A ≈ B if there is a bijection from A to B. Show that ≈ is an equivalence relation.')],
      p: { w: 'self', model: [E('Reflexive: i_A : A → A is a bijection, so A ≈ A.\nSymmetric: if f : A → B is a bijection, then f⁻¹ : B → A is a bijection, so B ≈ A.\nTransitive: if f : A → B and g : B → C are bijections, then g ∘ f : A → C is a bijection, so A ≈ C.')],
        rub: [{ a: 'الانعكاسية بالمحايدة، والتناظر بالمعكوس.', m: 1 }, { a: 'التعدي بتركيب التقابلات.', m: 1 }] } }
  ] },
  { k: 'sum', b: [UL(
    '`f⁻¹` تقلب الأسهم، وتكون دالة بالضبط لما `f` تقابل. اكتب النظرية بالإنجليزي في أول الإجابة.',
    'القاعدة: حل `y = f(x)` لـ `x`، فيطلع `f⁻¹(y)`. وتأكد بـ `f(f⁻¹(x)) = x`.',
    'نهائي `1447`: دالة `(2)`، و `f⁻¹` دالة `(3)`، وصورة وقيمة `(1)`.',
    '`(g ∘ f)⁻¹ = f⁻¹ ∘ g⁻¹`. ولو `g ∘ f = i_A` و `f ∘ g = i_B` فـ `g = f⁻¹`.',
    'التباديل: جدول، والتركيب يبدأ باللي على اليمين، والمعكوس تقلب فيه الأسهم.',
    '`≈`: المحايدة للانعكاسية، والمعكوس للتناظر، والتركيب للتعدي.')] }
] };
}
