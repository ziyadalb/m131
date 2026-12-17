'use strict';
{
/* Chapter 10, lesson 1 (section 10.1): what a function is, dom / codomain / range, functions given by a rule,
   the proof that f is a function (Final 1447 Q3(i)), equal and constant functions, B^A.
   Arabic strings: every number, Latin letter and math symbol goes inside backticks. English goes in E(). */
const A = a => ({ a }), E = e => ({ e }), PIC = pic => ({ pic });
const UL = (...ul) => ({ ul }), HL = hl => ({ hl }), NOTE = note => ({ note });
const SAY = (...say) => ({ say });
const T = (head, ...rows) => ({ t: { head, rows } });
const YN = [{ a: 'نعم، دالة' }, { a: 'لا، مو دالة' }];

window.CH10.LESSONS[1] = { steps: [
  { k: 'idea', h: 'التعريف: كل عنصر من `A` يطلع منه سهم واحد بالضبط', b: [
    A('الدالة من `A` إلى `B` علاقة من `A` إلى `B` فيها شرط واحد: **كل** عنصر في `A` يطلع منه سهم **واحد بالضبط**.'),
    E('Definition. Let A and B be nonempty sets. A function f from A to B, written f : A → B, is a relation from A to B with the property that every element a in A is the first coordinate of exactly one ordered pair in f.'),
    A('ولما `(a, b) ∈ f` نكتب `f(a) = b`، ونقول `b` **صورة** `a`. هذا مثال `1` من السلايدات:'),
    PIC({ k: 'fn', cols: [['1', '2', '3'], ['w', 'x', 'y', 'z']], maps: [[['1', 'y'], ['2', 'w'], ['3', 'y']]], cap: '`f = {(1, y), (2, w), (3, y)}`: من كل عنصر في `A` يطلع سهم واحد. يعني `f(1) = y` و `f(2) = w` و `f(3) = y`.' }),
    HL('عناصر `B` ما عليها شروط: `y` عليه سهمين، و `x` و `z` ما عليهم شي، وهذا كله عادي. الشرط على `A` بس.')
  ] },
  { k: 'idea', h: 'متى العلاقة **مو** دالة؟ سببين بس', b: [
    A('**السبب الأول:** عنصر في `A` يطلع منه سهمين. الآلة ما تعرف وش ترجع.'),
    PIC({ k: 'fn', cols: [['1', '2', '3'], ['a', 'b', 'c']], maps: [[['1', 'a'], ['1', 'b'], ['2', 'c'], ['3', 'c']]], fl: ['R'], cap: '`1` له صورتين `a` و `b`، فـ `R` مو دالة.' }),
    A('**السبب الثاني:** عنصر في `A` ما يطلع منه ولا سهم. الآلة ما ترجع له شي.'),
    PIC({ k: 'fn', cols: [['1', '2', '3'], ['a', 'b', 'c']], maps: [[['1', 'a'], ['2', 'b']]], fl: ['R'], cap: '`3` ما له صورة، فـ `R` مو دالة من `A` إلى `B`.' }),
    HL('عشان تحكم: امشِ على عناصر `A` واحد واحد، وعدّ الأسهم اللي تطلع منه. لازم كل عنصر يطلع منه سهم **واحد**.')
  ] },
  { k: 'check', id: 'c1', q: [A('خذ `A = {a, b, c}` و `B = {1, 2, 3}`. هل `R` دالة من `A` إلى `B`؟'), E('R = {(a, 1), (b, 1), (c, 3)}')],
    p: { w: 'choice', opts: YN, ok: 0, why: ['كل عنصر من `A` يطلع منه سهم واحد. و `1` عليه سهمين، وهذا عادي.', 'شيك على عناصر `A` واحد واحد: كل واحد له صورة وحدة. وسهمين على `1` ما يضر.'] } },
  { k: 'check', id: 'c2', q: [A('ونفس `A` و `B`. هل `S` دالة؟'), E('S = {(a, 1), (a, 2), (c, 3)}')],
    p: { w: 'choice', opts: [{ a: 'نعم، دالة' }, { a: 'لا، وفيه سبب واحد بس' }, { a: 'لا، وفيها السببين' }], ok: 2,
      why: ['`a` له صورتين، و `b` ما له صورة.', 'فيه سببين: `a` له صورتين `1` و `2`، و `b` ما له صورة.', '`a` له صورتين، و `b` ما يطلع منه سهم.'] } },
  { k: 'check', id: 'c3', h: 'ابنِ دالة بيدك', q: [A('ابنِ الدالة `f₁` من مثال `1`: `f(1) = y` و `f(2) = w` و `f(3) = y`. كل صف عنصر من `A`، واضغط صورته.')],
    p: { w: 'fmap', A: ['1', '2', '3'], B: ['w', 'x', 'y', 'z'], exact: [['1', 'y'], ['2', 'w'], ['3', 'y']] } },
  { k: 'gen', h: 'دالة أو مو دالة؟', b: [A('علاقة جديدة كل مرة. حل `4` على الأقل لين يصير الحكم سريع.')], g: 'isfn' },

  { k: 'idea', h: 'المجال، والمجال المقابل، والمدى', b: [
    A('لكل دالة `f : A → B` ثلاث مجموعات، وأسئلة الاختبار تفرق بينها:'),
    SAY(['dom(f) = A', 'the domain', '**المجال:** المدخلات، يعني `A` كلها.'],
      ['B', 'the codomain', '**المجال المقابل:** المجموعة اللي تكتبها بعد السهم في `f : A → B`.'],
      ['range(f)', 'the range', '**المدى:** الصور اللي طلعت فعلاً: `range(f) = {f(x) : x ∈ A}`.']),
    PIC({ k: 'fn', cols: [['1', '2', '3'], ['w', 'x', 'y', 'z']], maps: [[['1', 'y'], ['2', 'w'], ['3', 'y']]], hot: [[], ['w', 'y']], cap: 'المدى `{w, y}` بالأخضر، والمجال المقابل `B = {w, x, y, z}` كله.' }),
    HL('المدى جزء من المجال المقابل: `range(f) ⊆ B`، ومرات يكون أصغر منه. لا تخلط بينهم.')
  ] },
  { k: 'check', id: 'c4', q: [A('من تمارين الخطة `10.1`:'), E('Let A = {a, b, c, d} and B = {x, y, z}. Then f = {(a, y), (b, z), (c, y), (d, z)} is a function from A to B.\nDetermine dom(f) and range(f).')],
    parts: [
      { w: 'choice', a: '`dom(f) =`', opts: [{ e: '{a, b, c, d}' }, { e: '{y, z}' }, { e: '{x, y, z}' }], ok: 0,
        why: ['المجال هو `A` كلها.', 'هذا المدى، مو المجال.', 'هذي `B`، المجال المقابل.'] },
      { w: 'choice', a: '`range(f) =`', opts: [{ e: '{x, y, z}' }, { e: '{y, z}' }, { e: '{a, b, c, d}' }], ok: 1,
        why: ['`x` ما عليه ولا سهم، فهو مو في المدى. هذي `B` كلها.', 'الصور اللي طلعت: `y` و `z` بس.', 'هذا المجال.'] }
    ] },

  { k: 'idea', h: 'دالة معطاة بقاعدة: هل كل `x` له `y` واحد؟', b: [
    A('في الاختبار غالباً العلاقة تجي بقاعدة، مو بقائمة. نفس السؤال: هل كل `x` في المجال له `y` **واحد بالضبط**؟'),
    UL('`y = x²` على `ℝ`: كل `x` يعطي مربع واحد. **دالة**.',
      '`y² = x` على `ℝ`: لما `x = 4`، `y = 2` و `y = −2`، يعني صورتين. **مو دالة**.',
      '`y² = x` على `ℝ`: لما `x = −1`، ما فيه `y` أصلاً. وهذا سبب ثاني.'),
    HL('عشان تنفي إنها دالة يكفيك **عدد واحد**: `x` له صورتين، أو `x` ما له صورة. وهذا هو المثال المضاد.')
  ] },
  { k: 'check', id: 'c5', q: [A('أي علاقة من هذي دالة من `ℝ` إلى `ℝ`؟ اختر **كل** الصحيح، وبعدين اضغط تحقق.')],
    p: { w: 'multi', opts: [{ e: 'y = 3x − 5' }, { e: 'y² = x' }, { e: 'y = |x|' }, { e: 'x² + y² = 4' }], ok: [0, 2],
      okWhy: '`y² = x` مو دالة: `x = 1` يعطي `y = 1` و `y = −1`. و `x² + y² = 4` مو دالة: `x = 0` يعطي `y = 2` و `y = −2`.' } },

  { k: 'method', h: 'برهان «`f` دالة»: سؤال الدرجتين في `1447`',
    do: ['خذ عنصرين من المجال: `Let x, y ∈ A such that x = y`.', 'طبّق القاعدة على الاثنين، وبما إنهم متساويين، يطلع نفس الناتج.', 'اختم: `f(x) = f(y)`، فـ `f` دالة.', 'لو المجال المقابل مو `ℝ`، أضف سطر: `f(x) ∈ B`.'],
    wl: 'هذا الهيكل، وهو نفس نموذج الإجابة في نهائي `1447`:',
    write: 'Let x, y ∈ A such that x = y.\nThen … (apply the rule to both) …, so f(x) = f(y).\nHence f is a function.',
    traps: ['لا تبدأ بـ `f(x) = f(y)`: هذا بداية برهان **المتباينة** في الدرس `3`، وهو الاتجاه المعاكس.', 'لا تثبت بأرقام: `f(1) = 2` ما يثبت شي.', 'ليش هذا يثبت إنها دالة؟ لأنه يقول: نفس المدخل ما يعطي مخرجين مختلفين.'] },
  { k: 'worked', id: 'w1', h: 'نهائي `1447` السؤال `3(i)` بدرجتين، محلول', q: [E('Let f : ℝ → ℝ such that f(x) = 2x. (i) Show that f is a function.')],
    steps: [
      { th: 'نبي نثبت إن نفس المدخل يعطي نفس المخرج. نبدأ بعنصرين متساويين من المجال `ℝ`.', wr: 'Let x, y ∈ ℝ such that x = y.' },
      { th: 'نضرب طرفي `x = y` في `2`. الضرب في نفس العدد ما يغير المساواة.', wr: 'Then 2x = 2y,' },
      { th: '`2x` هي `f(x)` و `2y` هي `f(y)`.', wr: 'and hence f(x) = f(y).' },
      { th: 'نختم بالجملة المطلوبة. والمجال المقابل `ℝ`، و `2x ∈ ℝ` واضحة، فما نحتاج سطر زيادة.', wr: 'So, f is a function.' }
    ] },
  { k: 'check', id: 'c6', h: 'كمّل البرهان', q: [E('Let f : ℤ → ℤ be defined by f(n) = 3n + 1. Show that f is a function.')],
    p: { w: 'fill', lines: ['Let a, b ∈ ℤ such that {0}.', 'Then 3a + 1 = {1}, so f(a) = f(b).', 'Also 3a + 1 ∈ ℤ, so f(a) ∈ {2}.', 'Hence f is a function.'],
      b: [{ o: ['a = b', 'f(a) = f(b)', 'a ≠ b'], ok: 0 }, { o: ['3b + 1', '3a + 1', 'b'], ok: 0 }, { o: ['ℤ', 'ℝ', 'ℕ'], ok: 0 }] } },

  { k: 'idea', h: '«دالة» و «متباينة»: نفس الجملة بالعكس', b: [
    A('هذي الجملتين يخلطها كثير، والاختبار سألها كفراغ:'),
    E('f is a function (well-defined):  x = y  ⟹  f(x) = f(y)\nf is one-to-one:                 f(x) = f(y)  ⟹  x = y'),
    UL('**دالة:** نفس المدخل يعطي نفس المخرج. ما فيه عنصر يطلع منه سهمين.', '**متباينة** (الدرس `3`): نفس المخرج جاي من نفس المدخل. ما فيه عنصر في `B` يوصله سهمين.'),
    NOTE('لما المدخل له أكثر من كتابة، مثل `1/2 = 2/4` أو `[1] = [5]` في `ℤ₄`، لازم تتأكد إن القاعدة تعطي نفس الجواب للكتابتين. هذا معنى «معرفة جيداً»، ونرجع له في الدرس `4`.')
  ] },
  { k: 'check', id: 'c7', q: [A('فراغ من نهائي `1445`:'), E('For a relation f with domain A to be a function:   x = y  ___  f(x) = f(y)')],
    p: { w: 'choice', opts: [{ e: '⟹' }, { e: '⟸' }, { e: '⟺' }], ok: 0,
      why: ['نفس المدخل لازم يعطي نفس المخرج.', 'هذا شرط **المتباينة**: `f(x) = f(y) ⟹ x = y`.', 'هذا يعني دالة **ومتباينة** مع بعض.'] } },

  { k: 'idea', h: 'تساوي دالتين، والدالة الثابتة', b: [
    A('هذي التعاريف جات في ميد `2` أربع مرات بدرجة لكل وحدة. اكتبها مثل ما هي:'),
    E('Two functions f : A → B and g : A → B are equal, written f = g, if f(a) = g(a) for all a ∈ A.'),
    A('يعني: نفس المجال، ونفس المجال المقابل، ونفس الصورة لكل عنصر. مثلاً `f(x) = |x|` و `g(x) = √(x²)` على `ℝ` متساويتين، لأن `√(x²) = |x|` لكل `x`.'),
    E('A function f : A → B is constant if there is b₀ ∈ B with f(a) = b₀ for all a ∈ A, that is, f(A) = {b₀}.'),
    A('مثال: `f : ℝ → ℝ` بالقاعدة `f(x) = 5`. كل الأسهم تروح لنفس العنصر.')
  ] },
  { k: 'check', id: 'c8', q: [A('`f, g : ℝ → ℝ` بالقاعدتين `f(x) = x + 1` و `g(x) = (x² − 1)/(x − 1)`. هل `f = g`؟')],
    p: { w: 'choice', opts: [{ a: 'نعم، لأن `(x² − 1)/(x − 1) = x + 1`' }, { a: 'لا، لأن `g` مو معرفة عند `x = 1`' }], ok: 1,
      why: ['التبسيط صحيح بس لما `x ≠ 1`. و `g(1)` فيها قسمة على صفر.', '`g(1)` غير معرفة، فـ `g` أصلاً مو دالة على `ℝ` كلها، ومجالها غير مجال `f`.'] } },

  { k: 'idea', h: '`B^A`: كل الدوال من `A` إلى `B`', b: [
    A('`B^A` هي مجموعة **كل** الدوال من `A` إلى `B`. وعددها سهل: كل عنصر من `A` يختار صورته من `|B|` خيار، والاختيارات مستقلة.'),
    E('|B^A| = |B|^|A|'),
    A('مثال من تمرين `10.13`: `A = {1, 2, 3}` و `B = {x, y}`. كل عنصر عنده خيارين، فعدد الدوال `2 · 2 · 2 = 2³ = 8`.'),
    NOTE('انتبه للترتيب: الأس هو `|A|`، يعني عدد المدخلات.')
  ] },
  { k: 'gen', h: 'كم دالة؟', g: 'nfun' },

  { k: 'book', h: 'تمارين الخطة لقسم `10.1`', b: [A('التمرين `10.1` حليته فوق. هذي الباقية بنفس أرقامها في الكتاب. والتمارين `10.10` إلى `10.12` في الدرس الجاي.')], items: [
    { id: 'k2', src: 'تمرين `10.2`', q: [E('Let A = {1, 2, 3} and B = {a, b, c, d}. Give an example of a relation R from A to B containing exactly three elements such that R is not a function from A to B. Explain why R is not a function.'),
      A('أي واحد من هذي مثال صحيح؟')],
      xq: [E('Let A = {1, 2, 3} and B = {a, b, c, d}. Give an example of a relation R from A to B containing exactly three elements such that R is not a function from A to B. Explain why R is not a function.')],
      p: { w: 'choice', xl: 0, xany: 'مثالك ممكن يختلف: أي `R` فيها ثلاث أزواج وعنصر من `A` يطلع فيها مرتين يصلح، لأن وقتها فيه عنصر ثاني ما له صورة.', opts: [{ e: 'R = {(1, a), (2, b), (3, c)}' }, { e: 'R = {(1, a), (1, b), (2, c)}' }, { e: 'R = {(1, a), (2, a), (3, a)}' }], ok: 1,
        why: ['هذي دالة: كل عنصر له صورة وحدة.', '`1` له صورتين، و `3` ما له صورة.', 'هذي دالة ثابتة: كل عنصر له صورة وحدة.'] },
      sol: [E('R = {(1, a), (1, b), (2, c)} is not a function: 1 has two images (a and b), and 3 has no image.')] },
    { id: 'k3', src: 'تمرين `10.3`', q: [E('Let A be a nonempty set. If R is a relation from A to A that is both an equivalence relation and a function, then what familiar function is R? Justify your answer.')],
      p: { w: 'choice', opts: [{ a: 'الدالة المحايدة `i_A`' }, { a: 'دالة ثابتة' }, { a: '`A × A`' }], ok: 0,
        why: ['الانعكاسية تعطي `(a, a) ∈ R`، والدالة ما تسمح بصورة ثانية، فـ `R(a) = a`.', 'الثابتة مو انعكاسية لو في `A` أكثر من عنصر.', '`A × A` مو دالة لو في `A` أكثر من عنصر.'] },
      sol: [E('R is reflexive, so (a, a) ∈ R for every a ∈ A. Since R is a function, a has exactly one image, so R(a) = a.\nHence R = i_A, the identity function on A.')] },
    { id: 'k4', src: 'تمرين `10.4`', q: [E('For the given subset Aᵢ of ℝ and the relation Rᵢ from Aᵢ to ℝ, determine whether Rᵢ is a function from Aᵢ to ℝ.')],
      parts: [
        { w: 'choice', q: [E('(a) A₁ = ℝ, R₁ = {(x, y) : x ∈ A₁, y = 4x − 3}')], opts: YN, ok: 0,
          why: ['كل `x` يعطي `y = 4x − 3` واحد.', 'كل `x` يعطي قيمة وحدة لـ `4x − 3`.'] },
        { w: 'choice', q: [E('(b) A₂ = [0, ∞), R₂ = {(x, y) : x ∈ A₂, (y + 2)² = x}')], opts: YN, ok: 1,
          why: ['`x = 1` يعطي `y + 2 = ±1`، يعني `y = −1` أو `y = −3`.', '`x = 1` له صورتين: `−1` و `−3`.'] },
        { w: 'choice', q: [E('(c) A₃ = ℝ, R₃ = {(x, y) : x ∈ A₃, (x + y)² = 4}')], opts: YN, ok: 1,
          why: ['`x = 0` يعطي `y² = 4`، يعني `y = 2` أو `y = −2`.', '`x = 0` له صورتين: `2` و `−2`.'] }
      ] },
    { id: 'k5', src: 'تمرين `10.5`', q: [E('Let A and B be nonempty sets and let R be a nonempty relation from A to B. Show that there exists a subset A′ of A and a subset f of R such that f is a function from A′ to B.')],
      p: { w: 'self', model: [E('Let A′ = dom(R) = {a ∈ A : (a, b) ∈ R for some b ∈ B}. Since R ≠ ∅, A′ ≠ ∅.\nFor each a ∈ A′ choose one element bₐ ∈ B with (a, bₐ) ∈ R, and let f = {(a, bₐ) : a ∈ A′}.\nThen f ⊆ R, and every a ∈ A′ is the first coordinate of exactly one pair in f. So f is a function from A′ to B.')],
        rub: [{ a: 'اخترت `A′ = dom(R)`.' }, { a: 'لكل `a` أخذت زوج **واحد** من `R`.' }, { a: 'بيّنت إن كل عنصر في `A′` له صورة وحدة.' }] } },
    { id: 'k6', src: 'تمرين `10.6`', q: [E('A function fᵢ : Aᵢ → ℝ is defined, where the domain Aᵢ consists of all possible real numbers x for which fᵢ(x) is defined. Determine the domain Aᵢ and the range of fᵢ.')],
      parts: [
        { w: 'choice', q: [E('(a) f₁(x) = 1 + x²')], opts: [{ e: 'A₁ = ℝ, range = [1, ∞)' }, { e: 'A₁ = ℝ, range = ℝ' }, { e: 'A₁ = [1, ∞), range = ℝ' }], ok: 0,
          why: ['`x² ≥ 0`، فـ `1 + x² ≥ 1`، وكل قيمة `≥ 1` تطلع.', '`1 + x²` ما يكون أصغر من `1`.', 'كل `x` يمشي، فالمجال `ℝ`.'] },
        { w: 'choice', q: [E('(b) f₂(x) = 1 − 1/x')], opts: [{ e: 'A₂ = ℝ − {0}, range = ℝ − {0}' }, { e: 'A₂ = ℝ − {0}, range = ℝ − {1}' }, { e: 'A₂ = ℝ, range = ℝ' }], ok: 1,
          why: ['`0` يطلع: `x = 1` يعطي `0`. اللي ما يطلع هو `1`.', '`1/x` ما يساوي صفر أبداً، فـ `1 − 1/x ≠ 1`.', '`x = 0` قسمة على صفر.'] },
        { w: 'choice', q: [E('(c) f₃(x) = √(3x − 1)')], opts: [{ e: 'A₃ = [1/3, ∞), range = [0, ∞)' }, { e: 'A₃ = (1/3, ∞), range = (0, ∞)' }, { e: 'A₃ = [0, ∞), range = [1/3, ∞)' }], ok: 0,
          why: ['`3x − 1 ≥ 0` يعني `x ≥ 1/3`، والجذر يعطي كل قيمة `≥ 0`.', '`x = 1/3` مسموح ويعطي `0`.', 'المجال من `3x − 1 ≥ 0`، مو من `x ≥ 0`.'] },
        { w: 'choice', q: [E('(d) f₄(x) = x³ − 8')], opts: [{ e: 'A₄ = ℝ, range = [−8, ∞)' }, { e: 'A₄ = ℝ, range = ℝ' }], ok: 1,
          why: ['`x³` يكون سالب كبير لما `x` سالب، فما فيه حد تحت.', '`x³` تاخذ كل قيمة حقيقية، فـ `x³ − 8` كذلك.'] },
        { w: 'choice', q: [E('(e) f₅(x) = x/(x − 3)')], opts: [{ e: 'A₅ = ℝ − {3}, range = ℝ − {1}' }, { e: 'A₅ = ℝ − {3}, range = ℝ − {3}' }, { e: 'A₅ = ℝ − {0}, range = ℝ' }], ok: 0,
          why: ['حل `y = x/(x − 3)` لـ `x`: `x = 3y/(y − 1)`، فـ `y = 1` ما يطلع.', 'حل `y = x/(x − 3)` لـ `x`: الممنوع `y = 1`، مو `3`.', 'الممنوع في المجال `x = 3`، مو `0`.'] }
      ],
      sol: [A('لمدى الكسر: حل `y = f(x)` لـ `x` مثل الدرس `0`، والقيمة اللي تخلي المقام صفر ما تطلع في المدى.')] },
    { id: 'k7', src: 'تمرين `10.7`', q: [E('Let A = {3, 17, 29, 45} and B = {4, 6, 22, 60}. A relation R from A to B is defined by a R b if a + b is a prime. Is R a function from A to B?')],
      p: { w: 'choice', opts: YN, ok: 0, why: ['لكل `a` فيه `b` واحد بس يخلي `a + b` أولي: `3 + 4 = 7` و `17 + 6 = 23` و `29 + 60 = 89` و `45 + 22 = 67`.', 'جرّب كل `a` مع الأربعة: كل `a` له `b` واحد بس يعطي عدد أولي.'] },
      hint: [A('لكل `a` جرّب الأربعة أعداد في `B`، وشوف كم واحد يعطي مجموع أولي.')],
      sol: [E('3: 3 + 4 = 7 prime (9, 25, 63 are not).\n17: 17 + 6 = 23 prime (21, 39, 77 are not).\n29: 29 + 60 = 89 prime (33, 35, 51 are not).\n45: 45 + 22 = 67 prime (49, 51, 105 are not).\nR = {(3, 4), (17, 6), (29, 60), (45, 22)} is a function from A to B.')] },
    { id: 'k8', src: 'تمرين `10.8`', q: [E('Let A = {5, 6}, B = {5, 7, 8} and S = {n : n ≥ 3 is an odd integer}. A relation R from A × B to S is defined as (a, b) R s if s | (a + b). Is R a function from A × B to S?')],
      p: { w: 'choice', opts: YN, ok: 0, why: ['كل مجموع له قاسم فردي واحد بس `≥ 3`.', 'جرّب الستة: كل زوج يعطي مجموع له قاسم فردي واحد بس `≥ 3`.'] },
      sol: [T(['(a, b)', '(5, 5)', '(5, 7)', '(5, 8)', '(6, 5)', '(6, 7)', '(6, 8)'], ['a + b', '10', '12', '13', '11', '13', '14'], ['odd divisors ≥ 3', '5', '3', '13', '11', '13', '7']),
        E('Each element of A × B has exactly one image in S, so R is a function.')] },
    { id: 'k9', src: 'تمرين `10.9`', q: [E('Determine which of the following five relations are functions.\n(a) R₁ on ℝ: x R₁ y if x² + y² = 1.\n(b) R₂ on ℝ: x R₂ y if 4x² + 3y² = 1.\n(c) R₃ from ℕ to ℚ: a R₃ b if 3a + 5b = 1.\n(d) R₄ on ℝ: x R₄ y if y = 4 − |x − 2|.\n(e) R₅ on ℝ: x R₅ y if |x + y| = 1.'), A('اختر **كل** اللي هي دوال.')],
      p: { w: 'multi', opts: [{ e: '(a)' }, { e: '(b)' }, { e: '(c)' }, { e: '(d)' }, { e: '(e)' }], ok: [2, 3],
        okWhy: '`(c)`: `b = (1 − 3a)/5` وحيد. `(d)`: قاعدة صريحة. والباقي: `x = 0` في `(a)` يعطي `y = ±1`، و `x = 2` في `(a)` و `(b)` ما له صورة، و `(e)` يعطي `y = 1 − x` أو `y = −1 − x`.' } },
    { id: 'k14', src: 'تمرين `10.14`', q: [E('For sets A = {1, 2, 3, 4} and B = {x, y, z}, give an example of a function g ∈ B^A and a function h ∈ B^B.')],
      parts: [
        { w: 'fmap', a: 'ابنِ أي دالة `g : A → B`:', A: ['1', '2', '3', '4'], B: ['x', 'y', 'z'], fn: 'g', any: 1 },
        { w: 'fmap', a: 'وابنِ أي دالة `h : B → B`:', A: ['x', 'y', 'z'], B: ['x', 'y', 'z'], fn: 'h', an: 'B', bn: 'B', any: 1 }
      ],
      sol: [E('For example, g = {(1, x), (2, x), (3, y), (4, z)} and h = {(x, y), (y, z), (z, x)}.')] },
    { id: 'k16', src: 'تمرين `10.16`', q: [E('(a) Give an example of sets A and B such that |B^A| = 8.\n(b) Give an example of an element in B^A for the sets A and B given in (a).')],
      parts: [
        { w: 'num', a: 'لو `B = {x, y}`، كم لازم يكون `|A|`؟', f: [{ l: '|A| =', ans: 3 }] },
        { w: 'fmap', a: 'خذ `A = {1, 2, 3}` و `B = {x, y}`، وابنِ أي عنصر من `B^A`:', A: ['1', '2', '3'], B: ['x', 'y'], any: 1 }
      ],
      sol: [E('(a) A = {1, 2, 3}, B = {x, y}: |B^A| = 2³ = 8.\n(b) For example, f = {(1, x), (2, y), (3, x)}.')] }
  ] },

  { k: 'exam', items: [
    { id: 'e1', src: 'نهائي `1447` السؤال `3(i)`', mk: 2, q: [A('اكتب البرهان في ورقة، بعدين افتح النموذج وصحح نفسك.'), E('Let f : ℝ → ℝ such that f(x) = 2x. Show that f is a function.')],
      p: { w: 'self', model: [E('If x, y ∈ ℝ such that x = y, then 2x = 2y and hence f(x) = f(y).\nSo, f is a function.')],
        rub: [{ a: 'بديت بـ `x = y`، مو بـ `f(x) = f(y)`.' }, { a: 'وصلت لـ `f(x) = f(y)`.' }, { a: 'ختمت بـ `So, f is a function`.' }] } },
    { id: 'e2', src: 'نهائي `1445` الفصلين، فراغ', mk: 1, q: [E('For a relation f with domain A to be a mapping:   x = y  ___  f(x) = f(y)')],
      p: { w: 'choice', opts: [{ e: '⟹' }, { e: '⟸' }, { e: '=' }], ok: 0,
        why: ['نفس المدخل يعطي نفس المخرج.', 'هذا شرط المتباينة.', 'الفراغ بين جملتين، فيحتاج رمز استلزام.'] } },
    { id: 'e3', src: 'ميد `2`: `1445` الفصلين و `1446` الفصلين', mk: 1, q: [A('سؤال تكرر أربع مرات:'), E('When are two mappings (functions) equal?')],
      p: { w: 'self', model: [E('Two functions f : A → B and g : A → B are equal, written f = g, if f(a) = g(a) for all a ∈ A.\n(Same domain, same codomain, and the same image for every element.)')],
        rub: [{ a: 'ذكرت نفس المجال ونفس المجال المقابل.' }, { a: 'كتبت `f(a) = g(a)` لكل `a ∈ A`.' }] } },
    { id: 'e4', src: 'ميد `2` · `1446` الفصل الثاني', mk: 1, q: [E('When is a mapping f : A → B called constant?')],
      p: { w: 'choice', opts: [{ e: 'if f(a) = a for all a ∈ A' }, { e: 'if f(A) = {b₀} for some b₀ ∈ B' }, { e: 'if f(A) = B' }], ok: 1,
        why: ['هذي الدالة المحايدة.', 'كل العناصر صورتها نفس العنصر `b₀`.', 'هذي الشاملة.'] } },
    { id: 'e5', src: 'ميد `2` · `1446` الفصل الأول', mk: 1, q: [E('Give an example of a constant mapping.')],
      p: { w: 'self', model: [E('f : ℝ → ℝ defined by f(x) = 5 for all x ∈ ℝ. Then f(ℝ) = {5}.')],
        rub: [{ a: 'كتبت المجال والمجال المقابل.' }, { a: 'كل العناصر لها نفس الصورة.' }] } }
  ] },
  { k: 'sum', b: [UL(
    'الدالة `f : A → B`: كل عنصر في `A` يطلع منه سهم **واحد بالضبط**. وعناصر `B` ما عليها شروط.',
    'مو دالة لو: عنصر له صورتين، أو عنصر ما له صورة. والنفي بعدد واحد.',
    '`dom(f) = A`، والمجال المقابل `B`، و `range(f) = {f(x) : x ∈ A} ⊆ B`.',
    'برهان «دالة»: `x = y ⟹ f(x) = f(y)`. والمتباينة بالعكس: `f(x) = f(y) ⟹ x = y`.',
    '`f = g`: نفس المجال والمجال المقابل، و `f(a) = g(a)` لكل `a`. و `|B^A| = |B|^|A|`.')] }
] };
}
