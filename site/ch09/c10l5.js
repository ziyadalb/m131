'use strict';
{
/* Chapter 10, lesson 5 (section 10.4): composition g ∘ f. Computing it on finite sets, by rules, on pairs and on ℤₙ,
   g ∘ f ≠ f ∘ g, the two composition theorems with their proofs (Midterm 2 1445: 3 and 2 marks),
   what g ∘ f tells about f and g (10.42, 10.43), and the smallest counterexamples.
   Arabic strings: every number, Latin letter and math symbol goes inside backticks. English goes in E(). */
const A = a => ({ a }), E = e => ({ e }), PIC = pic => ({ pic });
const UL = (...ul) => ({ ul }), HL = hl => ({ hl });
const T = (head, ...rows) => ({ t: { head, rows } });
const TF = [{ a: 'صحيحة' }, { a: 'غلط' }];

window.CH10.LESSONS[5] = { steps: [
  { k: 'idea', h: 'التركيب: `f` أول، بعدين `g`', b: [
    A('عندك دالتين: `f` من `A` إلى `B`، و `g` من `B` إلى `C`. التركيب `g ∘ f` يمشي بالعنصر على الاثنين: `f` أول، بعدين `g`. والنتيجة دالة من `A` إلى `C`.'),
    E('Definition. For functions f : A → B and g : B → C, the composition g ∘ f : A → C is defined by\n(g ∘ f)(a) = g(f(a))   for all a ∈ A.'),
    A('مثال `13` من السلايدات:'),
    E('A = {1, 2, 3, 4},  B = {a, b, c, d},  C = {r, s, t, u, v}\nf = {(1, b), (2, d), (3, a), (4, a)},  g = {(a, u), (b, r), (c, r), (d, s)}'),
    PIC({ k: 'fn', cols: [['1', '2', '3', '4'], ['a', 'b', 'c', 'd'], ['r', 's', 't', 'u', 'v']], maps: [[['1', 'b'], ['2', 'd'], ['3', 'a'], ['4', 'a']], [['a', 'u'], ['b', 'r'], ['c', 'r'], ['d', 's']]], hot: [['1'], ['b'], ['r']],
      cap: 'امشِ على الأسهم: `(g ∘ f)(1) = g(f(1)) = g(b) = r`. وبنفس الطريقة `(g ∘ f)(2) = g(d) = s`، و `(g ∘ f)(3) = (g ∘ f)(4) = g(a) = u`.' }),
    E('g ∘ f = {(1, r), (2, s), (3, u), (4, u)}'),
    HL('تقرأ `g ∘ f` من اليمين لليسار: `f` تشتغل أول، مع إن `g` مكتوبة أول. وعشان يكون التركيب معرّف، لازم صور `f` تكون داخل مجال `g`.')
  ] },
  { k: 'check', id: 'c1', q: [E('A = {1, 2, 3},  B = {x, y},  C = {p, q, r}\nf = {(1, y), (2, x), (3, y)},  g = {(x, r), (y, p)}'), A('ابنِ `g ∘ f` من `A` إلى `C`.')],
    p: { w: 'fmap', A: ['1', '2', '3'], B: ['p', 'q', 'r'], fn: 'g ∘ f', bn: 'C', exact: [['1', 'p'], ['2', 'r'], ['3', 'p']] } },

  { k: 'idea', h: 'بالقواعد: حط `f(x)` مكان `x` في `g`', b: [
    A('لما الدوال بقواعد: `(g ∘ f)(x) = g(f(x))`. يعني خذ قاعدة `g`، وحط `f(x)` بدال كل `x`. مثال `14` من السلايدات:'),
    E('f(x) = x²,  g(x) = sin x\n(g ∘ f)(x) = g(f(x)) = g(x²) = sin x²\n(f ∘ g)(x) = f(g(x)) = f(sin x) = (sin x)² = sin² x'),
    HL('`g ∘ f` و `f ∘ g` غالباً مختلفين. الترتيب مهم.')
  ] },
  { k: 'check', id: 'c2', q: [A('خذ `f(x) = 2x + 1` و `g(x) = x²`. احسب:')],
    p: { w: 'num', f: [{ l: '(g ∘ f)(2) =', ans: 25 }, { l: '(f ∘ g)(2) =', ans: 9 }] },
    sol: [E('(g ∘ f)(2) = g(f(2)) = g(5) = 25\n(f ∘ g)(2) = f(g(2)) = f(4) = 9')] },

  { k: 'method', h: 'حساب التركيب',
    do: ['حدد مين يشتغل أول: في `g ∘ f` الأول `f`.', 'لرقم: احسب `f(a)`، بعدين طبّق `g` على الناتج.', 'لقاعدة: اكتب `g(f(x))`، وحط قاعدة `f` بين قوسين بدال كل `x` في قاعدة `g`، وبسّط.', 'للأزواج و `ℤₙ`: نفس الطريقة بالضبط.'],
    wl: 'مثال:',
    write: 'f(x) = x − 1,  g(x) = x² + 2\n(g ∘ f)(x) = g(x − 1) = (x − 1)² + 2 = x² − 2x + 3\n(f ∘ g)(x) = f(x² + 2) = (x² + 2) − 1 = x² + 1',
    traps: ['لا تعكس الترتيب: `(g ∘ f)(x)` تبدأ بـ `f`.', 'حط `f(x)` كاملة بين قوسين: `(x − 1)²`، مو `x − 1²`.', '`g ∘ f` مو ضرب: `(g ∘ f)(x) ≠ g(x) · f(x)`.'] },
  { k: 'check', id: 'c3', q: [A('خذ `f(x) = 3x` و `g(x) = x + 4` على `ℝ`. وش `(g ∘ f)(x)`؟')],
    p: { w: 'choice', opts: [{ e: '3x + 4' }, { e: '3x + 12' }, { e: '3x² + 12x' }, { e: '4x' }], ok: 0,
      why: ['`g(3x) = 3x + 4`.', 'هذي `f ∘ g`: `f(x + 4) = 3(x + 4)`.', 'هذا ضرب `f(x) · g(x)`، مو تركيب.', 'جمعت القاعدتين. التركيب يعوّض وحدة في الثانية.'] } },
  { k: 'gen', h: 'احسب التركيب', b: [A('دالتين جديدتين كل مرة. حل `5` على الأقل، وانتبه مين يشتغل أول.')], g: 'fcomp' },

  { k: 'idea', h: 'على أزواج وعلى `ℤₙ`', b: [
    A('نفس الفكرة. على أزواج، مثل تمرين `10.45` بأرقام ثانية:'),
    E('f(a, b) = (a − b, b),   g(c, d) = (2c, c + d)\n(g ∘ f)(a, b) = g(a − b, b) = (2(a − b), (a − b) + b) = (2a − 2b, a)\nFor example, (g ∘ f)(5, 1) = (8, 5).'),
    A('وعلى `ℤₙ`، مثل تمرين `10.39`:'),
    E('On ℤ₆:  f([a]) = [a + 1],  g([a]) = [2a]\n(g ∘ f)([a]) = g([a + 1]) = [2(a + 1)] = [2a + 2]\n(f ∘ g)([a]) = f([2a]) = [2a + 1]'),
    HL('في الأزواج: حط الزوج كله في `g`. يعني هنا `c = a − b` و `d = b`.')
  ] },
  { k: 'check', id: 'c4', q: [E('f(a, b) = (a + 2b, b),   g(c, d) = (c − d, 3d)'), A('احسب `(g ∘ f)(1, 2)`.')],
    p: { w: 'num', f: [{ l: 'first coordinate =', ans: 3 }, { l: 'second coordinate =', ans: 6 }] },
    sol: [E('f(1, 2) = (1 + 4, 2) = (5, 2)\n(g ∘ f)(1, 2) = g(5, 2) = (5 − 2, 3 · 2) = (3, 6)')] },

  { k: 'idea', h: 'نظريتين التركيب', b: [
    E('Theorem. Let f : A → B and g : B → C be functions.\n(a) If f and g are one-to-one, then g ∘ f is one-to-one.\n(b) If f and g are onto, then g ∘ f is onto.\nCorollary. If f and g are bijective, then g ∘ f is bijective.\nTheorem. For f : A → B, g : B → C and h : C → D,  (h ∘ g) ∘ f = h ∘ (g ∘ f).'),
    A('البرهانين جاو في ميد `2` `1445`: التباين بـ `3` درجات، والشمول بدرجتين. والفكرة فيهم الاثنين إنك تمشي على الأسهم:'),
    UL('**التباين:** من `g(f(a₁)) = g(f(a₂))` تشيل `g` لأنها متباينة، بعدين تشيل `f` لأنها متباينة.', '**الشمول:** تبدأ من `c` في `C`، وترجع للخلف: `c` له أصل `b` في `B` لأن `g` شاملة، و `b` له أصل `a` في `A` لأن `f` شاملة.')
  ] },
  { k: 'method', h: 'براهين التركيب (القالب `T9`)',
    do: ['**تباين `g ∘ f`:** افترض `(g ∘ f)(a₁) = (g ∘ f)(a₂)`، واكتبها `g(f(a₁)) = g(f(a₂))`.', 'استخدم تباين `g`: `f(a₁) = f(a₂)`. بعدين تباين `f`: `a₁ = a₂`.', '**شمول `g ∘ f`:** خذ `c ∈ C`. من شمول `g` فيه `b ∈ B` مع `g(b) = c`. ومن شمول `f` فيه `a ∈ A` مع `f(a) = b`.', 'اختم: `(g ∘ f)(a) = g(f(a)) = g(b) = c`.'],
    wl: 'برهان الشمول كامل:',
    write: 'Let c ∈ C. Since g is onto, there exists b ∈ B such that g(b) = c.\nSince f is onto, there exists a ∈ A such that f(a) = b.\nThen (g ∘ f)(a) = g(f(a)) = g(b) = c. So g ∘ f is onto.',
    traps: ['في التباين، شيل الدالة اللي برا أول: `g`، بعدين `f`.', 'في الشمول ابدأ من `C`، مو من `A`.', 'كل عنصر تجيبه، قل من وين جا: «`since g is onto, there exists …`».'] },
  { k: 'worked', id: 'w1', h: 'ميد `2` · `1445` بـ `3` درجات: تركيب متباينتين', q: [E('Prove that the composition of two one-to-one functions is one-to-one.')],
    steps: [
      { th: 'نكتب المعطى والمطلوب بالرموز.', wr: 'Let f : A → B and g : B → C be one-to-one. We show that g ∘ f is one-to-one.' },
      { th: 'نبدأ بقالب التباين على `g ∘ f`.', wr: 'Assume (g ∘ f)(a₁) = (g ∘ f)(a₂), where a₁, a₂ ∈ A.' },
      { th: 'نفك التركيب بالتعريف.', wr: 'Then g(f(a₁)) = g(f(a₂)).' },
      { th: '`g` متباينة، فنشيلها. العنصرين `f(a₁)` و `f(a₂)` في `B`.', wr: 'Since g is one-to-one, f(a₁) = f(a₂).' },
      { th: '`f` متباينة، فنشيلها، ونختم.', wr: 'Since f is one-to-one, a₁ = a₂. Hence g ∘ f is one-to-one.' }
    ] },
  { k: 'check', id: 'c5', h: 'رتّب البرهان', q: [E('Prove: if f : A → B and g : B → C are onto, then g ∘ f is onto.'), A('رتّب الأسطر. فيه سطر زيادة غلط.')],
    p: { w: 'order', steps: ['Let c ∈ C.', 'Since g is onto, there exists b ∈ B such that g(b) = c.', 'Since f is onto, there exists a ∈ A such that f(a) = b.', 'Then (g ∘ f)(a) = g(f(a)) = g(b) = c. So g ∘ f is onto.'], bad: ['Let a ∈ A.'] } },

  { k: 'idea', h: 'بالعكس: وش تقول لك `g ∘ f` عن `f` و `g`؟', b: [
    A('تمرين `10.42` و `10.43` يسألون بالعكس: لو عرفنا شي عن `g ∘ f`، وش نعرف عن `f` و `g`؟'),
    T(['if g ∘ f is', 'then', 'but not necessarily'], ['one-to-one', 'f is one-to-one', 'g'], ['onto', 'g is onto', 'f']),
    A('ولنفي الباقي، يكفي أصغر مثال مضاد:'),
    PIC({ k: 'fn', cols: [['1'], ['1', '2'], ['1']], maps: [[['1', '1']], [['1', '1'], ['2', '1']]], bad: [[], ['2'], []],
      cap: '`f(1) = 1`، و `g` ثابتة. `g ∘ f = {(1, 1)}` متباينة وشاملة. لكن `g` مو متباينة، لأن `g(1) = g(2)`. و `f` مو شاملة، لأن `2` في `B` بلا سهم.' }),
    HL('السر: `g ∘ f` ما «تشوف» من `B` إلا صور `f`. فاللي يصير للعناصر الثانية في `B` ما يأثر على `g ∘ f`.')
  ] },
  { k: 'worked', id: 'w2', h: 'تمرين `10.43(a)`: لو `g ∘ f` متباينة، فـ `f` متباينة', q: [E('Let f : A → B and g : B → C be functions. Prove: if g ∘ f is one-to-one, then f is one-to-one.')],
    steps: [
      { th: 'المطلوب تباين `f`، فنبدأ بقالب التباين على `f` نفسها.', wr: 'Assume that g ∘ f is one-to-one, and let f(a₁) = f(a₂), where a₁, a₂ ∈ A.' },
      { th: 'نطبّق `g` على الطرفين. هذا مسموح دايماً، لأن `g` دالة: نفس المدخل يعطي نفس المخرج.', wr: 'Then g(f(a₁)) = g(f(a₂)), that is, (g ∘ f)(a₁) = (g ∘ f)(a₂).' },
      { th: '`g ∘ f` متباينة، فنطلع `a₁ = a₂`.', wr: 'Since g ∘ f is one-to-one, a₁ = a₂. Hence f is one-to-one.' }
    ] },
  { k: 'check', id: 'c6', q: [A('سؤال ميد `2` `1446`: تبي مثال فيه `f : A → B` شاملة و `g : B → C` متباينة، لكن `g ∘ f` **مو** شاملة. أي مثال يمشي؟')],
    xq: [A('سؤال ميد `2` `1446`: اكتب مثال فيه `f : A → B` شاملة و `g : B → C` متباينة، لكن `g ∘ f` **مو** شاملة.')],
    p: { w: 'choice', xl: 0, xany: 'مثالك ممكن يختلف: لأن `f` شاملة، `g ∘ f` شاملة بالضبط لما `g` شاملة. فالمهم يكون في `C` عنصر ما يطلع من `g`.', opts: [{ e: 'A = B = {1}, C = {1, 2}, f(1) = 1, g(1) = 1' }, { e: 'A = {1, 2}, B = C = {1}, f(1) = f(2) = 1, g(1) = 1' }, { e: 'A = B = C = {1, 2}, f = g = the identity' }], ok: 0,
      why: ['`g ∘ f = {(1, 1)}`، و `2 ∈ C` ما له أصل.', 'هنا `g ∘ f` شاملة: `C = {1}` و `(g ∘ f)(1) = 1`.', 'المحايدة تقابل، فـ `g ∘ f` شاملة.'] } },

  { k: 'try', h: 'تمارين على الدرس كله', items: [
    { id: 't1', q: [E('A = {1, 2, 3, 4},  B = {a, b, c},  C = {x, y, z}\nf = {(1, c), (2, a), (3, a), (4, b)},  g = {(a, z), (b, x), (c, x)}'), A('ابنِ `g ∘ f`.')],
      p: { w: 'fmap', A: ['1', '2', '3', '4'], B: ['x', 'y', 'z'], fn: 'g ∘ f', bn: 'C', exact: [['1', 'x'], ['2', 'z'], ['3', 'z'], ['4', 'x']] } },
    { id: 't2', q: [A('خذ `f(x) = x² − 1` و `g(x) = 3x + 2`. احسب:')],
      p: { w: 'num', f: [{ l: '(g ∘ f)(−2) =', ans: 11 }, { l: '(f ∘ g)(−2) =', ans: 15 }] },
      sol: [E('(g ∘ f)(−2) = g(f(−2)) = g(3) = 11\n(f ∘ g)(−2) = f(g(−2)) = f(−4) = 15')] },
    { id: 't3', q: [A('خذ `f(x) = 2x − 1` و `g(x) = x²`. وش `(f ∘ g)(x)`؟')],
      p: { w: 'choice', opts: [{ e: '2x² − 1' }, { e: '(2x − 1)²' }, { e: '2x³ − x²' }, { e: '4x² − 1' }], ok: 0,
        why: ['`f(x²) = 2x² − 1`.', 'هذي `g ∘ f`.', 'هذا ضرب `f(x) · g(x)`.', 'ربّعت `2x` بالغلط.'] } },
    { id: 't4', q: [E('On ℤ₅:  f([a]) = [2a + 1],  g([a]) = [3a].'), A('احسب، واكتب كل صنف بأصغر ممثل له:')],
      p: { w: 'num', f: [{ l: '(g ∘ f)([3]) = [', r: ']', ans: 1, mod: 5 }, { l: '(f ∘ g)([3]) = [', r: ']', ans: 4, mod: 5 }] },
      sol: [E('(g ∘ f)([3]) = g([7]) = [21] = [1]\n(f ∘ g)([3]) = f([9]) = [19] = [4]')] },
    { id: 't5', q: [E('Prove: if g ∘ f is onto, then g is onto.'), A('رتّب الأسطر. فيه سطر زيادة غلط.')],
      p: { w: 'order', steps: ['Assume that g ∘ f is onto, and let c ∈ C.', 'Since g ∘ f is onto, there exists a ∈ A such that (g ∘ f)(a) = c.', 'Let b = f(a). Then b ∈ B.', 'And g(b) = g(f(a)) = (g ∘ f)(a) = c. So g is onto.'], bad: ['Since g is onto, there exists b ∈ B such that g(b) = c.'] } },
    { id: 't6', q: [E('Let f : A → B and g : B → C. Prove: if g ∘ f is onto and g is one-to-one, then f is onto.'), A('أصعب شوي. اكتبه في ورقة، بعدين صحح نفسك.')],
      p: { w: 'self', model: [E('Let b ∈ B. Then g(b) ∈ C. Since g ∘ f is onto, there exists a ∈ A such that g(f(a)) = g(b).\nSince g is one-to-one, f(a) = b. So f is onto.')],
        rub: [{ a: 'بديت بـ `b ∈ B` عام، ونقلته لـ `C` بـ `g(b)`.' }, { a: 'استخدمت شمول `g ∘ f`: فيه `a` مع `g(f(a)) = g(b)`.' }, { a: 'استخدمت تباين `g` وطلع `f(a) = b`.' }] } }
  ] },

  { k: 'book', h: 'تمارين الخطة: `10.37` إلى `10.48`', b: [A('ما عدا `10.44`، لأنه مو في الخطة.')], items: [
    { id: 'k37', src: 'تمرين `10.37`', q: [E('Let A = {1, 2, 3, 4}, B = {a, b, c} and C = {w, x, y, z}. Consider the functions f : A → B and g : B → C, where f = {(1, b), (2, c), (3, c), (4, a)} and g = {(a, x), (b, y), (c, x)}. Determine g ∘ f.')],
      p: { w: 'fmap', A: ['1', '2', '3', '4'], B: ['w', 'x', 'y', 'z'], fn: 'g ∘ f', bn: 'C', exact: [['1', 'y'], ['2', 'x'], ['3', 'x'], ['4', 'x']] },
      sol: [E('g ∘ f = {(1, y), (2, x), (3, x), (4, x)}')] },
    { id: 'k38', src: 'تمرين `10.38`', q: [E('Two functions f : ℝ → ℝ and g : ℝ → ℝ are defined by f(x) = 3x² + 1 and g(x) = 5x − 3 for all x ∈ ℝ. Determine (g ∘ f)(1) and (f ∘ g)(1).')],
      p: { w: 'num', f: [{ l: '(g ∘ f)(1) =', ans: 17 }, { l: '(f ∘ g)(1) =', ans: 13 }] },
      sol: [E('(g ∘ f)(1) = g(f(1)) = g(4) = 17\n(f ∘ g)(1) = f(g(1)) = f(2) = 13')] },
    { id: 'k39', src: 'تمرين `10.39`', q: [E('Two functions f : ℤ₁₀ → ℤ₁₀ and g : ℤ₁₀ → ℤ₁₀ are defined by f([a]) = [3a] and g([a]) = [7a].\n(a) Determine g ∘ f and f ∘ g.   (b) What can be concluded as a result of (a)?')],
      parts: [
        { w: 'num', a: '`(a)` جرّب أول، واكتب أصغر ممثل:', f: [{ l: '(g ∘ f)([3]) = [', r: ']', ans: 3, mod: 10 }, { l: '(f ∘ g)([7]) = [', r: ']', ans: 7, mod: 10 }] },
        { w: 'choice', a: '`(b)` وش تستنتج؟', opts: [{ a: '`g ∘ f = f ∘ g = i`، فـ `g = f⁻¹`' }, { a: '`f = g`' }, { a: '`g ∘ f ≠ f ∘ g`' }], ok: 0,
          why: ['`[21a] = [a]` لأن `21 ≡ 1 (mod 10)`. والنظرية في الدرس `6` تقول: `g ∘ f = i` و `f ∘ g = i` يعني `g = f⁻¹`.', '`f([1]) = [3]` و `g([1]) = [7]`.', 'الاثنين يطلعون `[21a] = [a]`.'] }
      ],
      sol: [E('(g ∘ f)([a]) = g([3a]) = [21a] = [a],   (f ∘ g)([a]) = f([7a]) = [21a] = [a].\nSo g ∘ f = f ∘ g = i (the identity on ℤ₁₀). Hence f and g are bijective, and g = f⁻¹.')] },
    { id: 'k40', src: 'تمرين `10.40`', q: [E('Let A and B be nonempty sets. Prove that if f : A → B, then f ∘ i_A = f and i_B ∘ f = f.')],
      p: { w: 'self', model: [E('Both sides are functions from A to B. For every a ∈ A:\n(f ∘ i_A)(a) = f(i_A(a)) = f(a),  and  (i_B ∘ f)(a) = i_B(f(a)) = f(a).\nSo f ∘ i_A = f and i_B ∘ f = f.')],
        rub: [{ a: 'أخذت `a ∈ A` عام.' }, { a: 'فكّيت التركيب بالتعريف في المساواتين، ووصلت `f(a)`.' }] } },
    { id: 'k41', src: 'تمرين `10.41` · مهم للاختبار', q: [E('Let A be a nonempty set and let f : A → A be a function. Prove that if f ∘ f = i_A, then f is bijective.')],
      p: { w: 'self', model: [E('One-to-one: assume f(a) = f(b). Applying f: f(f(a)) = f(f(b)), so i_A(a) = i_A(b), that is, a = b.\nOnto: let b ∈ A. Choose x = f(b) ∈ A. Then f(x) = f(f(b)) = i_A(b) = b.\nTherefore f is bijective.')],
        rub: [{ a: 'التباين: طبّقت `f` على `f(a) = f(b)`، ووصلت `a = b`.' }, { a: 'الشمول: اخترت `x = f(b)`.' }, { a: 'عوّضت: `f(f(b)) = b`، وختمت بالتقابل.' }] } },
    { id: 'k42', src: 'تمرين `10.42`', q: [E('Prove or disprove (f : A → B, g : B → C):\n(a) If f and g are bijective, then g ∘ f is bijective.\n(b) If g is onto, then g ∘ f is onto.\n(c) If g is one-to-one, then g ∘ f is one-to-one.\n(d) There exist f and g such that f is not onto and g ∘ f is onto.\n(e) There exist f and g such that f is not one-to-one and g ∘ f is one-to-one.')],
      parts: [
        { w: 'choice', a: '`(a)`', opts: TF, ok: 0, why: ['هذي النتيجة من النظريتين.', 'التركيب يحافظ على التباين والشمول، فيحافظ على التقابل.'] },
        { w: 'choice', a: '`(b)`', opts: TF, ok: 1, why: ['جرّب `A = {1}` و `B = C = {1, 2}` و `f(1) = 1` و `g` المحايدة.', 'مثال مضاد: `A = {1}`، `B = C = {1, 2}`، `f(1) = 1`، و `g` المحايدة. `g` شاملة، و `2` ما له أصل في `g ∘ f`.'] },
        { w: 'choice', a: '`(c)`', opts: TF, ok: 1, why: ['جرّب `f(1) = f(2)` و `g` المحايدة.', 'مثال مضاد: `f(1) = f(2) = 1` و `g` المحايدة على `B`. `g` متباينة، و `g ∘ f` مو متباينة.'] },
        { w: 'choice', a: '`(d)`', opts: TF, ok: 0, why: ['مثال: `A = {1}`، `B = {1, 2}`، `C = {1}`، `f(1) = 1`، و `g` ثابتة. `f` مو شاملة، و `g ∘ f` شاملة.', 'فيه مثال: `A = {1}`، `B = {1, 2}`، `C = {1}`، `f(1) = 1`، و `g` ثابتة.'] },
        { w: 'choice', a: '`(e)`', opts: TF, ok: 1, why: ['لو `g ∘ f` متباينة فـ `f` متباينة، وهذا تمرين `10.43(a)`.', 'مستحيل: لو `g ∘ f` متباينة فـ `f` لازم تكون متباينة، وهذا تمرين `10.43(a)`.'] }
      ],
      sol: [E('(a) True (both composition theorems).\n(b) False: A = {1}, B = C = {1, 2}, f(1) = 1, g = i_B. Then g is onto, but 2 is not in the range of g ∘ f.\n(c) False: A = {1, 2}, B = C = {1}, f(1) = f(2) = 1, g = i_B. Then g is one-to-one, but (g ∘ f)(1) = (g ∘ f)(2).\n(d) True: A = {1}, B = {1, 2}, C = {1}, f(1) = 1, g(1) = g(2) = 1.\n(e) False: by 10.43(a), if g ∘ f is one-to-one, then f is one-to-one.')] },
    { id: 'k43', src: 'تمرين `10.43` · مهم للاختبار', q: [E('For nonempty sets A, B and C, let f : A → B and g : B → C be functions.\n(a) Prove: If g ∘ f is one-to-one, then f is one-to-one. Use a direct proof, a proof by contrapositive, and a proof by contradiction.\n(b) Disprove: If g ∘ f is one-to-one, then g is one-to-one.')],
      parts: [
        { w: 'self', a: '`(a)` اكتب البرهان بعكس النقيض، بعدين صحح نفسك. المباشر حليته فوق.', model: [E('Contrapositive: assume f is not one-to-one. Then f(a₁) = f(a₂) for some a₁ ≠ a₂ in A.\nSo g(f(a₁)) = g(f(a₂)), that is, (g ∘ f)(a₁) = (g ∘ f)(a₂) with a₁ ≠ a₂.\nSo g ∘ f is not one-to-one.')],
          rub: [{ a: 'افترضت إن `f` مو متباينة، وكتبت `a₁ ≠ a₂` مع `f(a₁) = f(a₂)`.' }, { a: 'طبّقت `g` وطلّعت إن `g ∘ f` مو متباينة.' }] },
        { w: 'choice', a: '`(b)` أي مثال مضاد يمشي؟', xa: '`(b)` اكتب مثال مضاد.', xl: 0, xany: 'مثالك ممكن يختلف: المهم `g ∘ f` متباينة، و `g` تودي عنصرين من `B` لنفس الصورة.', opts: [{ e: 'A = {1}, B = {1, 2}, C = {1}, f(1) = 1, g(1) = g(2) = 1' }, { e: 'A = B = C = {1, 2}, f = g = the identity' }, { e: 'A = {1, 2}, B = {1}, C = {1}, f(1) = f(2) = 1, g(1) = 1' }], ok: 0,
          why: ['`g ∘ f` على عنصر واحد، فهي متباينة. و `g(1) = g(2)`، فـ `g` مو متباينة.', 'هنا `g` متباينة، فما ينفي شي.', 'هنا `g ∘ f` مو متباينة أصلاً.'] }
      ],
      sol: [E('Direct: let f(a₁) = f(a₂). Then (g ∘ f)(a₁) = (g ∘ f)(a₂), so a₁ = a₂.\nContradiction: suppose g ∘ f is one-to-one but f is not. Then f(a₁) = f(a₂) for some a₁ ≠ a₂,\nso (g ∘ f)(a₁) = (g ∘ f)(a₂) with a₁ ≠ a₂, contradicting that g ∘ f is one-to-one.')] },
    { id: 'k45', src: 'تمرين `10.45`', q: [E('Let A be the set of even integers and B the set of odd integers. f : A × B → B × A is defined by f(a, b) = (a + b, a), and g : B × A → B × B by g(c, d) = (c + d, c).\n(a) Determine (g ∘ f)(18, 11).  (b) Is g ∘ f : A × B → B × B one-to-one?  (c) Is g ∘ f onto?')],
      parts: [
        { w: 'num', a: '`(a)`', f: [{ l: 'first coordinate =', ans: 47 }, { l: 'second coordinate =', ans: 29 }] },
        { w: 'props', a: '`(b)` و `(c)`:', pn: 'fn', ans: [1, 1], why: ['`(g ∘ f)(a, b) = (2a + b, a + b)`. لو تساوت قيمتين، طرح الخانتين يعطي `a = a′`، بعدها `b = b′`.', 'لأي `(p, q) ∈ B × B` خذ `a = p − q` (زوجي) و `b = 2q − p` (فردي).'] }
      ],
      sol: [E('(g ∘ f)(a, b) = g(a + b, a) = (2a + b, a + b).  (a) (g ∘ f)(18, 11) = (47, 29).\n(b) If (2a + b, a + b) = (2a′ + b′, a′ + b′), subtracting gives a = a′, and then b = b′. One-to-one.\n(c) For (p, q) ∈ B × B, take a = p − q (even) and b = 2q − p (odd). Then (g ∘ f)(a, b) = (p, q). Onto.')] },
    { id: 'k46', src: 'تمرين `10.46`', q: [E('Let A be the set of odd integers and B the set of even integers. f : A × B → A × A is defined by f(a, b) = (3a − b, a + b), and g : A × A → B × A by g(c, d) = (c − d, 2c + d).\n(a) Determine (g ∘ f)(3, 8).  (b) Is g ∘ f : A × B → B × A one-to-one?  (c) Is g ∘ f onto?')],
      parts: [
        { w: 'num', a: '`(a)`', neg: true, f: [{ l: 'first coordinate =', ans: -10 }, { l: 'second coordinate =', ans: 13 }] },
        { w: 'props', a: '`(b)` و `(c)`:', pn: 'fn', ans: [1, 0], why: ['`(g ∘ f)(a, b) = (2a − 2b, 7a − b)`. من الخانتين: `a − b = a′ − b′` و `7a − b = 7a′ − b′`، فـ `a = a′` و `b = b′`.', '`(0, 1)` ما له أصل: `2a − 2b = 0` يعطي `a = b`، و `a` فردي و `b` زوجي.'] }
      ],
      sol: [E('(g ∘ f)(a, b) = g(3a − b, a + b) = (2a − 2b, 7a − b).  (a) (g ∘ f)(3, 8) = (−10, 13).\n(b) One-to-one: equal images give a − b = a′ − b′ and 7a − b = 7a′ − b′, so 6a = 6a′, a = a′ and b = b′.\n(c) Not onto: (0, 1) ∈ B × A, but 2a − 2b = 0 forces a = b, impossible for a odd and b even.')] },
    { id: 'k47', src: 'تمرين `10.47`', q: [E('For functions f, g and h with domain and codomain ℝ, prove or disprove:\n(a) (g + h) ∘ f = (g ∘ f) + (h ∘ f)   (b) f ∘ (g + h) = (f ∘ g) + (f ∘ h)')],
      parts: [
        { w: 'choice', a: '`(a)`', opts: TF, ok: 0, why: ['`((g + h) ∘ f)(x) = g(f(x)) + h(f(x))` من تعريف الجمع.', 'هي صحيحة: `((g + h) ∘ f)(x) = (g + h)(f(x)) = g(f(x)) + h(f(x))`.'] },
        { w: 'choice', a: '`(b)`', opts: TF, ok: 1, why: ['جرّب `f(x) = 1` ثابتة.', 'مثال مضاد: `f(x) = 1`. الطرف الأيسر `1`، والأيمن `1 + 1 = 2`.'] }
      ],
      sol: [E('(a) True: ((g + h) ∘ f)(x) = (g + h)(f(x)) = g(f(x)) + h(f(x)) = ((g ∘ f) + (h ∘ f))(x).\n(b) False: f(x) = 1 and g = h = any function. Then (f ∘ (g + h))(x) = 1, but ((f ∘ g) + (f ∘ h))(x) = 2.')] },
    { id: 'k48', src: 'تمرين `10.48`', q: [E('The composition g ∘ f : (0, 1) → ℝ is given by (g ∘ f)(x) = (4x − 1)/(2√(x − x²)), where f : (0, 1) → (−1, 1) is f(x) = 2x − 1. Determine g.')],
      p: { w: 'choice', opts: [{ e: 'g(x) = (2x + 1)/√(1 − x²)' }, { e: 'g(x) = (4x − 1)/(2√(x − x²))' }, { e: 'g(x) = (2x − 1)/√(1 − x²)' }], ok: 0,
        why: ['حط `y = 2x − 1`، يعني `x = (y + 1)/2`: البسط `2y + 1`، والمقام `√(1 − y²)`.', 'هذي `g ∘ f` نفسها، مو `g`.', 'راجع البسط: `4x − 1 = 2(y + 1) − 1 = 2y + 1`.'] },
      sol: [E('Let y = f(x) = 2x − 1, so x = (y + 1)/2.\n4x − 1 = 2y + 1,   x − x² = x(1 − x) = ((1 + y)/2)((1 − y)/2) = (1 − y²)/4.\nSo 2√(x − x²) = √(1 − y²), and g(y) = (2y + 1)/√(1 − y²) for y ∈ (−1, 1).')] }
  ] },

  { k: 'exam', items: [
    { id: 'e1', src: 'ميد `2` · `1445` الفصل الأول', mk: 3, q: [E('Prove that the composition of two one-to-one mappings is one-to-one.')],
      p: { w: 'self', model: [E('Let f : A → B and g : B → C be one-to-one. Assume (g ∘ f)(a₁) = (g ∘ f)(a₂), where a₁, a₂ ∈ A.\nThen g(f(a₁)) = g(f(a₂)). Since g is one-to-one, f(a₁) = f(a₂).\nSince f is one-to-one, a₁ = a₂. Hence g ∘ f is one-to-one.')],
        rub: [{ a: 'بديت بـ `(g ∘ f)(a₁) = (g ∘ f)(a₂)` وفكّيتها `g(f(a₁)) = g(f(a₂))`.', m: 1 }, { a: 'استخدمت تباين `g`: `f(a₁) = f(a₂)`.', m: 1 }, { a: 'استخدمت تباين `f`: `a₁ = a₂`، وختمت.', m: 1 }] } },
    { id: 'e2', src: 'ميد `2` · `1445` الفصل الثاني', mk: 2, q: [E('Prove that the composition of two onto mappings is onto.')],
      p: { w: 'self', model: [E('Let f : A → B and g : B → C be onto, and let c ∈ C.\nSince g is onto, there exists b ∈ B such that g(b) = c. Since f is onto, there exists a ∈ A such that f(a) = b.\nThen (g ∘ f)(a) = g(f(a)) = g(b) = c. Hence g ∘ f is onto.')],
        rub: [{ a: 'بديت من `c ∈ C`، وجبت `b` من شمول `g`، و `a` من شمول `f`.', m: 1 }, { a: 'ختمت بـ `(g ∘ f)(a) = g(f(a)) = g(b) = c`.', m: 1 }] } },
    { id: 'e3', src: 'ميد `2` · `1446` الفصل الأول', mk: 2, q: [E('Give an example of functions f : A → B and g : B → C such that f is onto and g is one-to-one, but g ∘ f is not onto.')],
      p: { w: 'self', model: [E('A = {1}, B = {1}, C = {1, 2}, f(1) = 1, g(1) = 1.\nf is onto (1 = f(1)), and g is one-to-one (B has one element).\ng ∘ f = {(1, 1)}, and 2 ∈ C is not an image, so g ∘ f is not onto.')],
        rub: [{ a: 'كتبت مجموعات ودوال صريحة، وبيّنت إن `f` شاملة و `g` متباينة.', m: 1 }, { a: 'بيّنت إن `g ∘ f` مو شاملة بعنصر من `C` ما له أصل.', m: 1 }] } }
  ] },
  { k: 'sum', b: [UL(
    '`(g ∘ f)(a) = g(f(a))`: الأول `f`، بعدين `g`. وغالباً `g ∘ f ≠ f ∘ g`.',
    'بالقواعد: حط `f(x)` بين قوسين مكان كل `x` في `g`. ونفس الشي للأزواج و `ℤₙ`.',
    'تركيب متباينتين متباينة: شيل `g` بعدين `f`. وتركيب شاملتين شاملة: من `c` ارجع لـ `b` بعدين `a`.',
    'لو `g ∘ f` متباينة فـ `f` متباينة، ولو `g ∘ f` شاملة فـ `g` شاملة. والباقي ما يلزم.',
    'المثال المضاد: مجموعات بعنصر أو عنصرين، ودالة ثابتة أو محايدة.')] }
] };
}
