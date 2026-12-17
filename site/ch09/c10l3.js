'use strict';
{
/* Chapter 10, lesson 3 (section 10.2): one-to-one and onto, from arrows to proofs.
   Templates T2 (one-to-one), T3 (not one-to-one), T4 (onto: scratch, then proof), T5 (not onto),
   how the domain and codomain change the answer, and what the sizes of finite sets allow.
   Arabic strings: every number, Latin letter and math symbol goes inside backticks. English goes in E(). */
const A = a => ({ a }), E = e => ({ e }), PIC = pic => ({ pic });
const UL = (...ul) => ({ ul }), HL = hl => ({ hl });
const T = (head, ...rows) => ({ t: { head, rows } });
const SA = ['a', 'b', 'c', 'd'], SB = ['r', 's', 't', 'u', 'v'];
const N26 = [{ e: 'f(n) = n' }, { e: 'f(n) = n + 1' }, { e: 'f(n) = ⌈n/2⌉' }, { e: 'f(n) = 1' }];
const W26 = ['متباينة وشاملة: كل عدد يروح لنفسه.', 'متباينة، ومو شاملة: `1` ما له أصل لأن `n + 1 ≥ 2`.', 'شاملة، ومو متباينة: `f(1) = f(2) = 1`.', 'لا متباينة ولا شاملة: كل الأعداد تروح لـ `1`.'];

window.CH10.LESSONS[3] = { steps: [
  { k: 'idea', h: 'متباينة: عنصرين مختلفين، صورتين مختلفتين', b: [
    A('في الدرس `1` كان الشرط على `A`: من كل عنصر يطلع سهم واحد. الحين نضيف شرط على `B`. الدالة **متباينة** (`one-to-one` أو `injective`) إذا ما فيه عنصرين مختلفين يروحون لنفس المكان.'),
    E('Definition. A function f : A → B is one-to-one (injective) if every two distinct elements of A have distinct images in B:\nif x ≠ y, then f(x) ≠ f(y).'),
    A('مثال `5` من السلايدات: `A = {a, b, c, d}` و `B = {r, s, t, u, v}`.'),
    PIC({ k: 'fn', cols: [SA, SB], maps: [[['a', 's'], ['b', 'u'], ['c', 'v'], ['d', 'r']]], fl: ['f₁'], cap: '`f₁ = {(a, s), (b, u), (c, v), (d, r)}`: ما فيه عنصر في `B` عليه سهمين. فـ `f₁` **متباينة**.' }),
    PIC({ k: 'fn', cols: [SA, SB], maps: [[['a', 's'], ['b', 't'], ['c', 's'], ['d', 'u']]], fl: ['f₂'], bad: [['a', 'c'], ['s']], cap: '`f₂ = {(a, s), (b, t), (c, s), (d, u)}`: `a ≠ c` لكن `f₂(a) = f₂(c) = s`. فـ `f₂` **مو متباينة**.' }),
    HL('بالأسهم: متباينة يعني ما فيه عنصر في `B` عليه سهمين. وعادي يكون فيه عنصر في `B` بدون سهم، مثل `t` في `f₁`.')
  ] },
  { k: 'check', id: 'c1', q: [E('A = {1, 2, 3},  B = {a, b, c},  f = {(1, b), (2, c), (3, b)}'), A('هل `f` متباينة؟')],
    p: { w: 'choice', opts: [{ a: 'نعم' }, { a: 'لا، لأن `f(1) = f(3) = b`' }, { a: 'لا، لأن `a` ما عليه سهم' }], ok: 1,
      why: ['`1` و `3` مختلفين، ورايحين لنفس العنصر `b`.', '`1 ≠ 3` ولهم نفس الصورة، فهي مو متباينة.', '`a` بدون سهم ما يخرب التباين. هذا يخرب خاصية ثانية بتعرفها بعد شوي: الشمول.'] } },

  { k: 'idea', h: 'الصيغة اللي نبرهن فيها', b: [
    A('التعريف يقول: لو `x ≠ y` فـ `f(x) ≠ f(y)`. في البرهان نستخدم عكس النقيض. معناه نفس الشي بالضبط، لكنه أسهل:'),
    E('f is one-to-one  ⟺  whenever f(a) = f(b), where a, b ∈ A, then a = b.'),
    A('يعني تفترض إن صورتين متساويتين، وتطلع إن العنصرين نفسهم متساويين. وانتبه: هذي الجملة تشبه شرط «دالة» من الدرس `1`، بس السهم معكوس:'),
    E('f is a function (well-defined):   a = b         ⟹  f(a) = f(b)\nf is one-to-one:                  f(a) = f(b)   ⟹  a = b'),
    HL('«دالة» تبدأ من `a = b`، و«متباينة» تبدأ من `f(a) = f(b)`. الاختبار سألها فراغ أكثر من مرة.')
  ] },
  { k: 'check', id: 'c2', q: [A('تبي تبرهن إن `f(x) = 4x − 1` متباينة على `ℝ`. وش أول سطر؟')],
    p: { w: 'choice', opts: [{ e: 'Assume f(a) = f(b), where a, b ∈ ℝ.' }, { e: 'Assume a = b, where a, b ∈ ℝ.' }, { e: 'Let y ∈ ℝ.' }, { e: 'f(1) = 3 and f(2) = 7, so f(1) ≠ f(2).' }], ok: 0,
      why: ['نبدأ من صورتين متساويتين، ونبي نوصل `a = b`.', 'هذي بداية برهان إن `f` دالة.', 'هذي بداية برهان الشمول، بتجيك بعد شوي.', 'رقمين ما يثبتون شي. لازم `a` و `b` عامين.'] } },

  { k: 'method', h: 'برهان إن `f` متباينة (القالب `T2`)',
    do: ['افترض `f(a) = f(b)` لعنصرين `a` و `b` من المجال.', 'عوّض القاعدة في الطرفين.', 'بسّط بالجبر لين توصل `a = b`.', 'اختم بجملة `So f is one-to-one`.'],
    wl: 'مثال `6` من السلايدات:',
    write: 'Result. f : ℝ → ℝ, f(x) = 3x − 5 is one-to-one.\nProof. Assume that f(a) = f(b), where a, b ∈ ℝ. Then\n3a − 5 = 3b − 5.\nAdding 5 to both sides, 3a = 3b. Dividing by 3, a = b.\nSo f is one-to-one.',
    traps: ['لا تبدأ بـ `a = b`: هذي بداية برهان «دالة».', 'لا تجرب أرقام: `f(1) ≠ f(2)` ما تثبت شي. لازم `a` و `b` عامين.', 'انتبه للمربع: من `a² = b²` تطلع `a = ±b`، مو `a = b`. وهذا غالباً علامة إن الدالة مو متباينة.'] },
  { k: 'worked', id: 'w1', h: 'نهائي `1443`: برهن إنها متباينة', q: [E('Let f : ℝ → ℝ be defined by f(x) = 2x + 7. Prove that f is one-to-one.')],
    steps: [
      { th: 'نبدأ بصورتين متساويتين، لعنصرين عامين من المجال `ℝ`.', wr: 'Assume that f(a) = f(b), where a, b ∈ ℝ.' },
      { th: 'نعوّض القاعدة في الطرفين.', wr: 'Then 2a + 7 = 2b + 7.' },
      { th: 'نطرح `7` من الطرفين، بعدين نقسم على `2`.', wr: 'So 2a = 2b, and hence a = b.' },
      { th: 'وصلنا `a = b`، فنختم.', wr: 'Therefore f is one-to-one.' }
    ] },
  { k: 'check', id: 'c3', h: 'رتّب البرهان', q: [E('Prove that f : ℤ → ℤ, f(n) = 3n − 8 is one-to-one.'), A('رتّب الأسطر. فيه سطر زيادة غلط، لا تستخدمه.')],
    p: { w: 'order', steps: ['Assume that f(a) = f(b), where a, b ∈ ℤ.', 'Then 3a − 8 = 3b − 8.', 'So 3a = 3b, and hence a = b.', 'Therefore f is one-to-one.'], bad: ['Assume that a = b, where a, b ∈ ℤ.'] } },

  { k: 'idea', h: 'مو متباينة: مثال واحد بأرقام (القالب `T3`)', b: [
    A('عشان تثبت إن `f` **مو** متباينة، يكفي عنصرين مختلفين لهم نفس الصورة، بأرقام صريحة. ما تحتاج برهان عام. مثال `7` من السلايدات:'),
    E('Let f : ℝ → ℝ, f(x) = x² − 3x − 2. Determine whether f is one-to-one.\nSolution. Since f(0) = −2 and f(3) = −2, but 0 ≠ 3, f is not one-to-one.'),
    A('وكيف تلقى الرقمين؟ اختر رقم سهل مثل `0`، وحل `f(x) = f(0)`:'),
    E('x² − 3x − 2 = −2  ⟹  x² − 3x = 0  ⟹  x(x − 3) = 0  ⟹  x = 0 or x = 3'),
    HL('لو طلع لك حل ثاني غير الرقم اللي اخترته، هذا مثالك المضاد. ومع `x²` جرّب عدد وسالبه: `(−2)² = 2² = 4`.')
  ] },
  { k: 'check', id: 'c4', q: [A('خذ `f : ℝ → ℝ` بالقاعدة `f(x) = x² − 6x + 1`. عندنا `f(0) = 1`. وش العدد الثاني اللي صورته `1`؟')],
    p: { w: 'num', f: [{ l: 'x =', ans: 6 }] },
    sol: [E('x² − 6x + 1 = 1  ⟹  x(x − 6) = 0  ⟹  x = 0 or x = 6.\nf(0) = f(6) = 1 but 0 ≠ 6, so f is not one-to-one.')] },

  { k: 'idea', h: 'شاملة: كل عنصر في `B` عليه سهم', b: [
    A('الشرط الثاني على `B`: الدالة **شاملة** (`onto` أو `surjective`) إذا كل عنصر في `B` صورة لعنصر واحد على الأقل من `A`.'),
    E('Definition. A function f : A → B is onto (surjective) if every element of the codomain B is the image of some element of A:\nfor every y ∈ B, there is x ∈ A with f(x) = y.\nEquivalently, f(A) = B, that is, range(f) = B.'),
    A('مثال `8` من السلايدات: `A = {1, 2, 3}` و `B = {x, y, z, w}`.'),
    PIC({ k: 'fn', cols: [['1', '2', '3'], ['x', 'y', 'z', 'w']], maps: [[['1', 'y'], ['2', 'w'], ['3', 'y']]], fl: ['f₁'], bad: [[], ['x', 'z']], cap: '`x` و `z` ما عليهم ولا سهم، فـ `f₁` **مو شاملة**.' }),
    A('ومثال `9`: دالة من `B` إلى `A`.'),
    PIC({ k: 'fn', cols: [['x', 'y', 'z', 'w'], ['1', '2', '3']], maps: [[['x', '3'], ['y', '1'], ['z', '3'], ['w', '2']]], names: ['B', 'A'], fl: ['g'], hot: [[], ['1', '2', '3']], cap: '`g = {(x, 3), (y, 1), (z, 3), (w, 2)}`: كل عنصر في `A` عليه سهم، فـ `g` **شاملة**. لكنها مو متباينة: `g(x) = g(z) = 3`.' }),
    HL('متباينة: كل عنصر في `B` عليه سهم **على الأكثر**. شاملة: كل عنصر في `B` عليه سهم **على الأقل**.')
  ] },
  { k: 'check', id: 'c5', q: [A('ابنِ دالة **شاملة** من `A = {1, 2, 3, 4}` إلى `B = {x, y, z}`.')],
    p: { w: 'fmap', A: ['1', '2', '3', '4'], B: ['x', 'y', 'z'], want: [null, 1] } },
  { k: 'check', id: 'c6', q: [A('مثل تمرين `10.19` في الكتاب: ابنِ الدالتين.')],
    parts: [
      { w: 'fmap', a: '`f : A → B` متباينة ومو شاملة:', A: ['1', '2'], B: ['a', 'b', 'c'], want: [1, 0] },
      { w: 'fmap', a: '`g : B → A` شاملة ومو متباينة:', A: ['a', 'b', 'c'], B: ['1', '2'], fn: 'g', an: 'B', bn: 'A', want: [0, 1] }
    ] },

  { k: 'idea', h: 'على مجموعات منتهية: عدد العناصر يعطيك فكرة', b: [
    UL('متباينة `⟹` `|A| ≤ |B|`: كل عنصر في `A` يحتاج عنصر خاص فيه في `B`.',
      'شاملة `⟹` `|A| ≥ |B|`: كل عنصر في `B` يحتاج سهم، ومن كل عنصر في `A` يطلع سهم واحد بس.',
      'ولو `f` متباينة، صورة أي مجموعة `C` لها نفس عدد عناصرها: `|f(C)| = |C|`. هذي جات فراغ في نهائيات `1445` و `1446`.'),
    A('لذلك في مثال `5` من السلايدات: ما فيه ولا دالة متباينة من `A = {a, b, c, d}` إلى `C = {x, y, z}`، لأن `4 > 3`.'),
    HL('العدد شرط لازم، بس مو كافي: `|A| ≤ |B|` ما تضمن إن دالتك متباينة. تحقق من الأسهم نفسها.')
  ] },
  { k: 'check', id: 'c7', q: [A('`A = {1, 2, 3, 4, 5}` و `B = {a, b, c}`. وش الصحيح؟')], xq: [A('`A = {1, 2, 3, 4, 5}` و `B = {a, b, c}`. هل فيه دالة متباينة من `A` إلى `B`؟ وهل فيه دالة شاملة؟ وليش؟')],
    p: { w: 'choice', xl: 0, opts: [{ a: 'فيه دالة شاملة، وما فيه ولا دالة متباينة' }, { a: 'فيه دالة متباينة، وما فيه ولا دالة شاملة' }, { a: 'فيه دالة متباينة وشاملة' }], ok: 0,
      why: ['`|A| = 5 > 3 = |B|`: التباين مستحيل، والشمول ممكن.', 'التباين يحتاج `|A| ≤ |B|`، وهنا `5 > 3`.', 'هذي تحتاج `|A| = |B|`.'] } },
  { k: 'gen', h: 'متباينة؟ شاملة؟', b: [A('دالة منتهية جديدة كل مرة. تخيل الأسهم: عنصر في `B` عليه سهمين يعني مو متباينة، وعنصر بلا سهم يعني مو شاملة. حل `5` على الأقل.')], g: 'fprops' },

  { k: 'idea', h: 'برهان الشمول: مسودة، بعدين برهان', b: [
    A('المطلوب إن **كل** `y` في `B` له أصل `x` في `A`. يعني لازم تلقى `x` بدلالة `y`. فتشتغل على خطوتين:'),
    UL('**المسودة**، وما تنكتب في الإجابة: حل `f(x) = y` لـ `x`. نفس اللي تدربت عليه في الدرس `0`.', '**البرهان:** ابدأ بـ `y` عام، واختر `x` اللي طلع لك، وتأكد إنه في `A`، وعوّض لين يطلع `y`.'),
    A('مثال `10` من السلايدات:'),
    E('Result. f : ℝ → ℝ, f(x) = 3x − 5 is onto.\n[Scratch: 3x − 5 = r gives x = (r + 5)/3.]\nProof. Let r ∈ ℝ. Choose x = (r + 5)/3. Then x ∈ ℝ and\nf(x) = 3 · (r + 5)/3 − 5 = (r + 5) − 5 = r.\nSo f is onto.'),
    HL('ثلاث أشياء لازم تبان في برهانك: `Let y ∈ B` بعنصر عام، و `x ∈ A`، و `f(x) = y`.')
  ] },
  { k: 'method', h: 'برهان إن `f` شاملة (القالب `T4`)',
    do: ['**مسودة:** حل `y = f(x)` لـ `x`.', 'اكتب `Let y ∈ B` بعنصر عام من المجال المقابل.', 'اكتب `Choose x = …` باللي طلع في المسودة.', 'بيّن إن `x ∈ A`: هل هو عدد صحيح لو `A = ℤ`؟ وهل يساوي القيمة الممنوعة؟', 'عوّض: `f(x) = … = y`، واختم بـ `So f is onto`.'],
    wl: 'الهيكل:',
    write: 'Let y ∈ B. Choose x = … .\nThen x ∈ A and f(x) = … = y.\nSo f is onto.',
    traps: ['رقم واحد ما يكفي: `f(2) = 1` ما تثبت إن **كل** `y` له أصل.', 'لا تنسى `x ∈ A`. على `ℤ` القسمة ممكن تعطي كسر، وهنا الشمول ينكسر.', 'المسودة تبدأ من `y = f(x)`، والبرهان يبدأ من `Let y`. لا تكتب المسودة كأنها البرهان.'] },
  { k: 'worked', id: 'w2', h: 'برهن إنها شاملة', q: [E('Let f : ℝ → ℝ be defined by f(x) = 5 − 4x. Prove that f is onto.')],
    steps: [
      { th: 'المسودة أول: نحل `y = 5 − 4x` لـ `x`. ننقل `4x` لطرف و `y` للطرف الثاني، بعدين نقسم على `4`.', wr: '[Scratch: y = 5 − 4x ⟹ 4x = 5 − y ⟹ x = (5 − y)/4.]' },
      { th: 'البرهان يبدأ بعنصر عام من المجال المقابل `ℝ`، ونختار `x` اللي طلع في المسودة.', wr: 'Let y ∈ ℝ. Choose x = (5 − y)/4.' },
      { th: 'نتأكد إن `x` في المجال. المجال `ℝ`، والقسمة على `4` تعطي عدد حقيقي.', wr: 'Then x ∈ ℝ.' },
      { th: 'نعوّض `x` في القاعدة، ونبسّط لين يطلع `y`.', wr: 'f(x) = 5 − 4 · (5 − y)/4 = 5 − (5 − y) = y.' },
      { th: 'كل `y` لقينا له أصل، فنختم.', wr: 'So f is onto.' }
    ] },
  { k: 'check', id: 'c8', h: 'كمّل البرهان', q: [E('Prove that f : ℝ → ℝ, f(x) = 2x + 3 is onto.')],
    p: { w: 'fill', lines: ['Let {0}. Choose x = {1}.', 'Then {2}, and', 'f(x) = 2x + 3 = {3} = y.', 'So f is onto.'],
      b: [{ o: ['y ∈ ℝ', 'x ∈ ℝ', 'y = 5'], ok: 0 }, { o: ['(y − 3)/2', '(y + 3)/2', '2y + 3'], ok: 0 }, { o: ['x ∈ ℝ', 'y ∈ ℝ', 'x = y'], ok: 0 }, { o: ['(y − 3) + 3', '2y + 3', '(y + 3) + 3'], ok: 0 }] } },

  { k: 'idea', h: 'مو شاملة: قيمة ما لها أصل (القالب `T5`)', b: [
    A('عشان تثبت إن `f` **مو** شاملة، يكفي عنصر واحد في `B` ما له أصل. وتلقاه بطريقتين:'),
    UL('**الحل يطلع برا `A`.** تمرين `10.20`: `f : ℤ → ℤ` و `f(n) = 2n + 1`. لو `f(n) = 2` فـ `n = 1/2`، وهو مو عدد صحيح.', '**الدالة ما توصل لقيم معينة.** `x²` ما تعطي سالب، فـ `−1` ما له أصل.'),
    E('f : ℤ → ℤ, f(n) = 2n + 1 is not onto.\nTake 2 ∈ ℤ. If f(n) = 2, then 2n + 1 = 2, so n = 1/2 ∉ ℤ.\nSo 2 is not the image of any integer, and f is not onto.'),
    HL('كيف تختار القيمة؟ جرّب قيمة سهلة وحل لها. لو طلع الحل برا المجال فهي مثالك، ولو طلع داخله جرّب غيرها.')
  ] },
  { k: 'check', id: 'c9', q: [A('`f : ℤ → ℤ` بالقاعدة `f(n) = 3n − 1`. أي عدد من هذي **ما له أصل**؟')],
    p: { w: 'choice', opts: [{ e: '2' }, { e: '−4' }, { e: '0' }, { e: '5' }], ok: 2,
      why: ['`f(1) = 2`، فله أصل.', '`f(−1) = −4`، فله أصل.', '`3n − 1 = 0` يعطي `n = 1/3 ∉ ℤ`.', '`f(2) = 5`، فله أصل.'] } },

  { k: 'idea', h: 'نفس القاعدة، وجواب مختلف: اقرأ `A` و `B`', b: [
    A('الخاصيتين تعتمد على المجال والمجال المقابل، مو على القاعدة بس:'),
    T(['f', 'A → B', 'one-to-one', 'onto'],
      ['2x + 1', 'ℝ → ℝ', 'yes', 'yes'],
      ['2n + 1', 'ℤ → ℤ', 'yes', 'no: 2 has no preimage'],
      ['2n + 1', 'ℤ → odd integers', 'yes', 'yes'],
      ['x²', 'ℝ → ℝ', 'no: f(1) = f(−1)', 'no: −1 has no preimage'],
      ['x²', '[0, ∞) → ℝ', 'yes', 'no'],
      ['x²', '[0, ∞) → [0, ∞)', 'yes', 'yes']),
    HL('لما يكبر المجال يزيد احتمال إن عنصرين يروحون لنفس المكان، فممكن يخرب التباين. ولما يكبر المجال المقابل تزيد العناصر اللي تحتاج سهم، فممكن يخرب الشمول.')
  ] },
  { k: 'check', id: 'c10', q: [E('Let f : [0, ∞) → ℝ be defined by f(x) = x².'), A('هل هي متباينة؟ وهل هي شاملة؟')],
    p: { w: 'props', pn: 'fn', ans: [1, 0], why: ['لو `a² = b²` و `a, b ≥ 0` فـ `a = b`، لأن السالب مو في المجال.', '`−1 ∈ ℝ` ما له أصل، لأن `x² ≥ 0`.'] } },
  { k: 'gen', h: 'دوال بقاعدة', b: [A('قاعدة جديدة كل مرة على `ℤ` أو `ℝ`. قرر، وبعدين اقرأ السبب. حل `5` على الأقل.')], g: 'linzz' },

  { k: 'worked', id: 'w3', h: 'سؤال كامل: متباينة؟ شاملة؟', q: [E('Determine whether f : ℝ → ℝ, f(x) = x² − 2x + 3 is (a) one-to-one, (b) onto.')],
    steps: [
      { th: 'فيها مربع، فغالباً مو متباينة. نحل `f(x) = f(0) = 3` عشان نلقى عنصر ثاني.', wr: 'x² − 2x + 3 = 3  ⟹  x(x − 2) = 0  ⟹  x = 0 or x = 2' },
      { th: 'عندنا عنصرين مختلفين بنفس الصورة. هذا المثال المضاد.', wr: '(a) f(0) = f(2) = 3, but 0 ≠ 2. So f is not one-to-one.' },
      { th: 'للشمول: نكمّل المربع عشان نعرف أصغر قيمة توصلها الدالة.', wr: 'f(x) = (x − 1)² + 2 ≥ 2 for every x ∈ ℝ.' },
      { th: 'أي عدد أصغر من `2` ما له أصل. نختار `0`.', wr: '(b) 0 ∈ ℝ, but f(x) ≥ 2 for every x ∈ ℝ. So 0 has no preimage, and f is not onto.' }
    ] },

  { k: 'try', h: 'تمارين على الدرس كله', items: [
    { id: 't1', q: [E('Let f : ℝ → ℝ, f(x) = 4 − 3x.')], p: { w: 'props', pn: 'fn', ans: [1, 1],
      why: ['`4 − 3a = 4 − 3b` يعطي `a = b`.', 'لأي `y` خذ `x = (4 − y)/3 ∈ ℝ`، و `f(x) = y`.'] } },
    { id: 't2', q: [E('Let f : ℤ → ℤ, f(n) = 4n.')], p: { w: 'props', pn: 'fn', ans: [1, 0],
      why: ['`4a = 4b` يعطي `a = b`.', '`4n = 1` يعطي `n = 1/4 ∉ ℤ`، فـ `1` ما له أصل.'] } },
    { id: 't3', q: [E('Let f : ℝ → ℝ, f(x) = |x − 1|.')], p: { w: 'props', pn: 'fn', ans: [0, 0],
      why: ['`f(0) = f(2) = 1` مع إن `0 ≠ 2`.', '`|x − 1| ≥ 0`، فـ `−1` ما له أصل.'] } },
    { id: 't4', q: [E('Let f : ℝ → [0, ∞), f(x) = x².')], p: { w: 'props', pn: 'fn', ans: [0, 1],
      why: ['`f(1) = f(−1) = 1`.', 'لأي `y ≥ 0` خذ `x = √y`، و `f(x) = y`. المجال المقابل هنا ما فيه سالب.'] } },
    { id: 't5', src: 'تمرين `10.18`', q: [E('Let A = {w, x, y, z} and B = {r, s, t}. Give an example of a function f : A → B that is neither one-to-one nor onto.')],
      p: { w: 'fmap', A: ['w', 'x', 'y', 'z'], B: ['r', 's', 't'], want: [0, 0] },
      sol: [E('For example f = {(w, r), (x, r), (y, s), (z, s)}.\nNot one-to-one: f(w) = f(x) = r but w ≠ x. Not onto: t is not the image of any element.')] },
    { id: 't6', q: [E('Prove that f : ℝ − {0} → ℝ − {0}, f(x) = 1/x is onto.'), A('رتّب الأسطر. فيه سطر زيادة غلط.')],
      p: { w: 'order', steps: ['Let y ∈ ℝ − {0}.', 'Choose x = 1/y.', 'Then x ∈ ℝ − {0}, since 1/y ≠ 0.', 'f(x) = 1/(1/y) = y.', 'So f is onto.'], bad: ['Choose y = 1/x.'] } },
    { id: 't7', q: [E('Prove that f : ℤ → ℤ, f(n) = n + 5 is onto.'), A('اكتب البرهان في ورقة، بعدين صحح نفسك.')],
      p: { w: 'self', model: [E('Let m ∈ ℤ. Choose n = m − 5. Then n ∈ ℤ and\nf(n) = (m − 5) + 5 = m.\nSo f is onto.')],
        rub: [{ a: 'بديت بـ `Let m ∈ ℤ` بعنصر عام.' }, { a: 'اخترت `n = m − 5`، وكتبت إنه عدد صحيح.' }, { a: 'عوّضت وطلع `f(n) = m`، وختمت.' }] } }
  ] },

  { k: 'book', h: 'تمارين الخطة: `10.20` إلى `10.29`', b: [A('اللي عليها «مهم للاختبار» نفس أسلوب أسئلة النهائي. بعد ما تجاوب، اكتب البرهان في ورقة وقارنه بالحل.')], items: [
    { id: 'k20', src: 'تمرين `10.20` · مهم للاختبار', q: [E('A function f : ℤ → ℤ is defined by f(n) = 2n + 1. Determine whether f is (a) injective, (b) surjective.')],
      p: { w: 'props', pn: 'fn', ans: [1, 0], why: ['`2a + 1 = 2b + 1` يعطي `a = b`.', '`2n + 1 = 2` يعطي `n = 1/2 ∉ ℤ`، فـ `2` ما له أصل.'] },
      sol: [E('(a) Assume f(a) = f(b), where a, b ∈ ℤ. Then 2a + 1 = 2b + 1, so 2a = 2b and a = b. Hence f is injective.\n(b) f is not surjective: 2 ∈ ℤ, but if 2n + 1 = 2, then n = 1/2 ∉ ℤ. (Every image 2n + 1 is odd.)')] },
    { id: 'k21', src: 'تمرين `10.21`', q: [E('A function f : ℤ → ℤ is defined by f(n) = n − 3. Determine whether f is (a) injective, (b) surjective.')],
      p: { w: 'props', pn: 'fn', ans: [1, 1], why: ['`a − 3 = b − 3` يعطي `a = b`.', 'لأي `m ∈ ℤ` خذ `n = m + 3 ∈ ℤ`، و `f(n) = m`.'] },
      sol: [E('(a) If f(a) = f(b), then a − 3 = b − 3, so a = b. Hence f is injective.\n(b) Let m ∈ ℤ. Choose n = m + 3. Then n ∈ ℤ and f(n) = (m + 3) − 3 = m. Hence f is surjective.')] },
    { id: 'k22', src: 'تمرين `10.22` · مهم للاختبار', q: [E('A function f : ℤ → ℤ is defined by f(n) = 5n + 2. Determine whether f is (a) injective, (b) surjective.')],
      p: { w: 'props', pn: 'fn', ans: [1, 0], why: ['`5a + 2 = 5b + 2` يعطي `5a = 5b`، فـ `a = b`.', '`5n + 2 = 0` يعطي `n = −2/5 ∉ ℤ`، فـ `0` ما له أصل.'] },
      sol: [E('(a) Assume f(a) = f(b), where a, b ∈ ℤ. Then 5a + 2 = 5b + 2, so 5a = 5b and a = b. Hence f is injective.\n(b) 0 ∈ ℤ, but 5n + 2 = 0 gives n = −2/5 ∉ ℤ. So f is not surjective.')] },
    { id: 'k23', src: 'تمرين `10.23`', q: [E('Prove or disprove: For every nonempty set A, there exists an injective function f : A → P(A).')],
      p: { w: 'choice', opts: [{ a: 'صحيحة: خذ `f(a) = {a}`' }, { a: 'صحيحة: خذ `f(a) = A`' }, { a: 'غلط: `P(A)` أكبر من `A`' }], ok: 0,
        why: ['لو `{a} = {b}` فـ `a = b`.', 'هذي دالة ثابتة، فمو متباينة لما يكون في `A` عنصرين أو أكثر.', 'كبر `P(A)` يساعد التباين، ما يمنعه.'] },
      sol: [E('True. Define f : A → P(A) by f(a) = {a}. This is a function into P(A), since {a} ⊆ A.\nIf f(a) = f(b), then {a} = {b}. Since a ∈ {a} = {b}, a = b. Hence f is injective.'), A('نفس الدالة جات في نهائي `1446` الفصل الثاني، داخل برهان `|S| < |P(S)|` من الفصل `11`.')] },
    { id: 'k24', src: 'تمرين `10.24` · مهم للاختبار', q: [E('Determine whether the function f : ℝ → ℝ defined by f(x) = x² + 4x + 9 is (a) one-to-one, (b) onto.')],
      p: { w: 'props', pn: 'fn', ans: [0, 0], why: ['`f(0) = f(−4) = 9` مع إن `0 ≠ −4`.', '`f(x) = (x + 2)² + 5 ≥ 5`، فـ `0` ما له أصل.'] },
      sol: [E('(a) f(0) = 9 and f(−4) = 16 − 16 + 9 = 9, but 0 ≠ −4. So f is not one-to-one.\n(b) f(x) = (x + 2)² + 5 ≥ 5 for all x ∈ ℝ. So 0 ∈ ℝ has no preimage, and f is not onto.')] },
    { id: 'k25', src: 'تمرين `10.25`', q: [E('Is there a function f : ℝ → ℝ that is onto but not one-to-one? Explain your answer.')],
      p: { w: 'choice', opts: [{ e: 'f(x) = x³ − x' }, { e: 'f(x) = x²' }, { e: 'f(x) = 2x + 1' }, { e: 'f(x) = eˣ' }], ok: 0,
        why: ['`f(0) = f(1) = 0`، وتاخذ كل القيم الحقيقية.', 'مو شاملة: ما تعطي سالب.', 'هذي متباينة، والمطلوب مو متباينة.', 'متباينة، ومو شاملة بعد: `eˣ > 0`.'] },
      sol: [E('Yes. f(x) = x³ − x is onto: it is a polynomial of odd degree, so it takes every real value.\nIt is not one-to-one: f(0) = f(1) = 0.'),
        A('ولو تبي مثال ما يحتاج تفاضل: `f(x) = x` لما `x ≤ 0`، و `f(x) = x − 1` لما `x > 0`. هنا `f(0) = f(1) = 0`، وكل `y` له أصل: `x = y` لما `y ≤ 0`، و `x = y + 1` لما `y > 0`.')] },
    { id: 'k26', src: 'تمرين `10.26`', q: [E('Give an example of a function f : ℕ → ℕ that is\n(a) one-to-one and onto        (b) one-to-one but not onto\n(c) onto but not one-to-one    (d) neither one-to-one nor onto.')],
      parts: [
        { w: 'choice', a: '`(a)` متباينة وشاملة:', opts: N26, ok: 0, why: W26 },
        { w: 'choice', a: '`(b)` متباينة ومو شاملة:', opts: N26, ok: 1, why: W26 },
        { w: 'choice', a: '`(c)` شاملة ومو متباينة:', opts: N26, ok: 2, why: W26 },
        { w: 'choice', a: '`(d)` لا متباينة ولا شاملة:', opts: N26, ok: 3, why: W26 }
      ],
      sol: [E('(a) f(n) = n   (b) f(n) = n + 1   (c) f(n) = ⌈n/2⌉, which gives 1, 1, 2, 2, 3, 3, …   (d) f(n) = 1')] },
    { id: 'k28', src: 'تمرين `10.28`', q: [E('Let A = {2, 4, 6} and B = {1, 3, 4, 7, 9}. A relation f is defined from A to B by a f b if 5 | ab + 1. Is f a one-to-one function?')],
      parts: [
        { w: 'multi', a: 'أول شي: `6` مرتبط بمين؟ اختر كل `b` يحقق `5 | 6b + 1`.', opts: [{ e: '1' }, { e: '3' }, { e: '4' }, { e: '7' }, { e: '9' }], ok: [2, 4], okWhy: '`6 · 4 + 1 = 25` و `6 · 9 + 1 = 55`، والاثنين يقبلون القسمة على `5`.' },
        { w: 'choice', a: 'إذن `f`:', opts: [{ a: 'مو دالة أصلاً' }, { a: 'دالة متباينة' }, { a: 'دالة بس مو متباينة' }], ok: 0,
          why: ['`6` له صورتين `4` و `9`، فهي مو دالة، والسؤال عن التباين ما يوصل له.', '`6` له صورتين، فهي مو دالة.', 'قبل التباين: `6` له صورتين، فهي مو دالة.'] }
      ],
      sol: [E('2 f 7 (15),  4 f 1 (5),  6 f 4 (25),  6 f 9 (55).\nSo f = {(2, 7), (4, 1), (6, 4), (6, 9)}. Since 6 has two images, f is not a function. So f is not a one-to-one function.')] },
    { id: 'k29', src: 'تمرين `10.29` · مهم للاختبار', q: [E('Let f be a function with dom(f) = A, and let C and D be subsets of A. Prove that if f is one-to-one, then f(C ∩ D) = f(C) ∩ f(D).'), A('اكتب البرهان في ورقة، بعدين صحح نفسك.')],
      p: { w: 'self', model: [E('f(C ∩ D) ⊆ f(C) ∩ f(D) holds for every function (Exercise 10.12(b)).\nFor ⊇: let y ∈ f(C) ∩ f(D). Then y = f(c) for some c ∈ C, and y = f(d) for some d ∈ D.\nSo f(c) = f(d). Since f is one-to-one, c = d. So c ∈ C ∩ D,\nand y = f(c) ∈ f(C ∩ D). Hence f(C ∩ D) = f(C) ∩ f(D).')],
        rub: [{ a: 'ذكرت إن `⊆` تتحقق لأي دالة، أو برهنتها.' }, { a: 'للاتجاه الثاني كتبت `y = f(c)` و `y = f(d)` بحرفين مختلفين.' }, { a: 'استخدمت التباين: `f(c) = f(d) ⟹ c = d`، فـ `c ∈ C ∩ D`.' }] },
      sol: [A('ليش حرفين مختلفين؟ لأنك ما تعرف من البداية إن العنصر اللي في `C` هو نفسه اللي في `D`. التباين هو اللي يثبت إنهم واحد. وبدون التباين المساواة ممكن تخرب، مثل المثال المضاد في الدرس `2`.')] }
  ] },

  { k: 'exam', items: [
    { id: 'e1', src: 'نهائي `1443` السؤال `4(a)`، والسؤال `4` كله `5` درجات', mk: 2, q: [E('Let f : ℝ → ℝ be defined by f(x) = 2x + 7. Show that f is one-to-one.')],
      p: { w: 'self', model: [E('Assume that f(a) = f(b), where a, b ∈ ℝ. Then 2a + 7 = 2b + 7.\nSo 2a = 2b, and a = b. Hence f is one-to-one.')],
        rub: [{ a: 'بديت بـ `f(a) = f(b)` لعنصرين عامين، مو بـ `a = b`.', m: 1 }, { a: 'وصلت لـ `a = b` بخطوات جبرية واضحة، وختمت.', m: 1 }] } },
    { id: 'e2', src: 'نهائي `1445` الفصل الأول، فراغ', mk: 1, q: [E('f : A → B is one-to-one if   x = y  ___  f(x) = f(y)   for all x, y ∈ A.')],
      p: { w: 'choice', opts: [{ e: '⟸' }, { e: '⟹' }, { e: '⟺' }], ok: 0,
        why: ['متباينة: من `f(x) = f(y)` نطلع `x = y`، يعني السهم من اليمين لليسار.', 'هذا شرط «دالة»، مو «متباينة».', 'اتجاه `⟹` متحقق لأي دالة، فما يميز المتباينة. المطلوب الاتجاه `⟸` بس.'] } },
    { id: 'e3', src: 'نهائيات `1445` و `1446`، فراغات', mk: 1, q: [A('فراغين تكرروا:')],
      parts: [
        { w: 'choice', q: [E('If f is a one-to-one function from A to B, then |A| ___ |f(A)|.')], opts: [{ e: '=' }, { e: '<' }, { e: '>' }], ok: 0,
          why: ['كل عنصر في `A` له صورة خاصة فيه، فعدد الصور يساوي عدد العناصر.', 'الصور ما تزيد على العناصر، لأن من كل عنصر يطلع سهم واحد.', 'التباين يمنع إن الصور تقل.'] },
        { w: 'num', q: [E('f is a one-to-one function from A to B with |A| = 2. Then |f(A)| = ?')], f: [{ l: '|f(A)| =', ans: 2 }] }
      ] },
    { id: 'e4', src: 'نهائي `1446` الفصل الثاني، جزء من سؤال الفصل `11`', mk: 2, q: [E('Let S be a nonempty set. Show that g : S → P(S), g(s) = {s} is one-to-one.')],
      p: { w: 'self', model: [E('Assume that g(a) = g(b), where a, b ∈ S. Then {a} = {b}.\nSince a ∈ {a} = {b}, a = b. Hence g is one-to-one.')],
        rub: [{ a: 'بديت بـ `g(a) = g(b)` وكتبتها `{a} = {b}`.', m: 1 }, { a: 'طلّعت `a = b` من `a ∈ {a} = {b}`.', m: 1 }] } }
  ] },
  { k: 'sum', b: [UL(
    'متباينة: كل عنصر في `B` عليه سهم **على الأكثر**. برهانها: `Assume f(a) = f(b)`، ثم الجبر لين `a = b`.',
    'مو متباينة: عنصرين مختلفين بنفس الصورة، بأرقام صريحة. حل `f(x) = f(0)` يطلع لك الثاني.',
    'شاملة: كل عنصر في `B` عليه سهم **على الأقل**. المسودة: حل `y = f(x)`. البرهان: `Let y ∈ B`، ثم `Choose x = …`، ثم `x ∈ A`، ثم `f(x) = y`.',
    'مو شاملة: قيمة في `B` حلها يطلع برا `A`، أو الدالة ما توصل لها.',
    'الجواب يتغير مع `A` و `B`، فاقرأهم قبل ما تجاوب.',
    'في المجموعات المنتهية: التباين يحتاج `|A| ≤ |B|`، والشمول يحتاج `|A| ≥ |B|`.')] }
] };
}
