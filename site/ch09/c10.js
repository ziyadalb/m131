'use strict';
{
/* Chapter 10 (functions): lesson list, today's plan, mock test, summary sheet, home-page texts.
   Each lesson lives in its own file (c10l0.js ... c10l6.js) and sets CH10.LESSONS[n].
   Arabic strings: wrap every number, English word and math symbol in backticks: `10.18`, `f(x) = 2x`.
   English strings (E blocks, options with e, proof lines, steps): no Arabic. */
const A = a => ({ a }), E = e => ({ e });
const UL = (...ul) => ({ ul });

/* ================= lessons ================= */
const META = [
  { n: 0, t: 'الأدوات اللي تحتاجها', sec: '', mins: 20,
    sub: 'تذكير بالعلاقة من `A` إلى `B`، والفترات، وكيف تحل معادلة لـ `x`، والقيم الممنوعة. هذي الأدوات يقوم عليها الفصل كله.',
    goal: ['تقرا `f : A → B` والفترات مثل `[1, 4)` و `(−∞, 2]` بدون ما توقف.', 'تحل `y = 3x − 5` و `y = 3x/(x − 2)` لـ `x`.', 'تعرف القيم الممنوعة: القسمة على صفر، والجذر لعدد سالب.'] },
  { n: 1, t: 'وش يعني دالة؟', sec: '10.1', mins: 35,
    sub: 'كل عنصر له صورة وحدة بالضبط. نحكم هل العلاقة دالة، ونطلع المجال والمدى، ونكتب برهان «`f` دالة» اللي جا بدرجتين في نهائي `1447`.',
    goal: ['تحكم هل العلاقة دالة، من الأزواج أو من القاعدة.', 'تطلع `dom(f)` والمجال المقابل و `range(f)`، وتعرف الفرق بينهم.', 'تكتب برهان «`f` دالة» بالقالب.'] },
  { n: 2, t: 'الصورة والصورة العكسية', sec: '10.1', mins: 30,
    sub: '`f(C)` و `f⁻¹(D)` على مجموعات صغيرة وعلى فترات، وبراهين الصور اللي جات بـ `4` درجات في نهائي `1446`.',
    goal: ['تحسب `f(C)` و `f⁻¹(D)` لأي دالة.', 'تحسبها على فترات مثل نهائي `1443`.', 'تبرهن احتواء مثل `A ⊆ B ⟹ f(A) ⊆ f(B)`، وتنفي بمثال مضاد.'] },
  { n: 3, t: 'متباينة وشاملة', sec: '10.2', mins: 45,
    sub: 'التعريفين بالأسهم، وقالب برهان لكل واحد، وكيف تنفيها بمثال بأرقام، وليش المجال المقابل يغير الجواب.',
    goal: ['تبرهن إن الدالة متباينة أو شاملة بالقالب.', 'تنفي الخاصية بمثال مضاد بأرقام.', 'تعرف ليش `2n + 1` مو شاملة على `ℤ` وشاملة على `ℝ`.'] },
  { n: 4, t: 'التقابل', sec: '10.3', mins: 35,
    sub: 'متباينة وشاملة مع بعض: برهان التقابل الكامل، والدوال الكسرية، وعدد التقابلات `n!`، والدالة المحايدة، والدوال على `ℤₙ`.',
    goal: ['تكتب برهان تقابل كامل بالقالب.', 'تبرهن تقابل دالة كسرية مثل `3x/(x − 2)`.', 'تستخدم `n!` وقاعدة المجموعات المنتهية.'] },
  { n: 5, t: 'تركيب الدوال', sec: '10.4', mins: 40,
    sub: '`g ∘ f` يعني `f` أول. نحسبه، ونبرهن إن تركيب المتباينات متباينة وتركيب الشاملة شاملة، ونعرف متى تنعكس العبارة.',
    goal: ['تحسب `(g ∘ f)(x)` و `g ∘ f` كأزواج.', 'تبرهن نظريتي التركيب، وهي أسئلة ميد `2`.', 'تحكم على عبارات التركيب، وتعطي مثال مضاد.'] },
  { n: 6, t: 'الدالة العكسية', sec: '10.5', mins: 40,
    sub: 'متى تكون `f⁻¹` دالة، وكيف تطلع قاعدتها، وسؤال `1447` كامل بـ `6` درجات، و `(g ∘ f)⁻¹`، والتباديل.',
    goal: ['تكتب سؤال «`f⁻¹` دالة» كامل مثل نهائي `1447`.', 'تطلع قاعدة `f⁻¹` لدالة خطية أو كسرية.', 'تركّب التباديل وتطلع معكوسها.'] }
];

/* today: lessons in order with breaks; times are computed from the moment the student presses start */
const PLAN = [
  { L: 0 }, { L: 1, star: 'برهان «`f` دالة» جا بدرجتين في نهائي `1447`.' },
  { brk: 1, mins: 5, a: 'قوم من مكانك واشرب موية.' },
  { L: 2 },
  { L: 3, star: 'أهم درس: قالب المتباينة والشاملة يجيب لك درجات الفصل `10` والفصل `11`.' },
  { brk: 1, mins: 10, a: 'استراحة أطول. لو هذا وقت الغدا أو الصلاة، خذ راحتك، والأوقات تنحسب من جديد بزر تحت.' },
  { L: 4 }, { L: 5 },
  { brk: 1, mins: 5, a: 'قوم من مكانك واشرب موية.' },
  { L: 6, star: 'فيه سؤال نهائي `1447` كامل بـ `6` درجات.' },
  { rev: 1, mins: 15, t: 'مراجعة سريعة', a: 'اقرأ الملخص مرة وحدة، وخلّ الاختبار التجريبي ليوم السبت مع اختبار `1447`.' }
];

/* ================= mock test (16 marks, 40 minutes): Final 1447 style, all questions new ================= */
const TEST = [
  { id: 't1', l: 1, q: [E('Let f : ℝ → ℝ such that f(x) = 5x − 3. Show that f is a function.')],
    parts: [{ w: 'self', mk: 2, model: [E('If x, y ∈ ℝ such that x = y, then 5x = 5y, so 5x − 3 = 5y − 3, and hence f(x) = f(y). So, f is a function.')],
      rub: [{ a: 'بديت بـ `x = y` لعناصر من `ℝ`.', m: 1 }, { a: 'وصلت `f(x) = f(y)`، وختمت بإن `f` دالة.', m: 1 }] }] },
  { id: 't2', l: 6, q: [E('Let f : ℝ → ℝ such that f(x) = 5x − 3. Show that f⁻¹ is a function.')],
    parts: [
      { w: 'order', mk: 1, a: 'رتّب برهان التباين:', steps: ['Assume f(a) = f(b) for some a, b ∈ ℝ.', 'Then 5a − 3 = 5b − 3.', 'So 5a = 5b, and a = b.', 'Hence f is one-to-one.'], bad: ['Assume a = b.'] },
      { w: 'self', mk: 2, a: 'اكتب الباقي في ورقة: النظرية، والشمول، والخاتمة. بعدين صحح نفسك.', model: [E('f⁻¹ is a function if and only if f is bijective.\nOne-to-one: shown above.\nOnto: let y ∈ ℝ. Then x = (y + 3)/5 ∈ ℝ and f(x) = 5 · (y + 3)/5 − 3 = y.\nSo f is bijective, and hence f⁻¹ is a function.')],
        rub: [{ a: 'ذكرت النظرية: `f⁻¹` دالة إذا وفقط إذا `f` تقابل.', m: 0.5 }, { a: 'اخترت `x = (y + 3)/5`، وقلت إنه في `ℝ`.', m: 0.5 }, { a: 'عوّضت ووصلت `f(x) = y`.', m: 0.5 }, { a: 'ختمت: `f` تقابل، إذن `f⁻¹` دالة.', m: 0.5 }] }
    ] },
  { id: 't3', l: 2, q: [E('For the same function f(x) = 5x − 3, find f({0, 1}) and f⁻¹(7).')],
    parts: [
      { w: 'choice', mk: 0.5, a: '`f({0, 1}) =`', opts: [{ e: '{−3, 2}' }, { e: '{0, 1}' }, { e: '{3/5, 4/5}' }, { e: '{−3, 5}' }], ok: 0,
        why: ['`f(0) = −3` و `f(1) = 2`.', 'هذي `{0, 1}` نفسها. عوّض في `f`.', 'هذي `f⁻¹({0, 1})`، مو `f({0, 1})`.', '`f(1) = 5 − 3 = 2`.'] },
      { w: 'num', mk: 0.5, f: [{ l: 'f⁻¹(7) =', ans: 2 }] }
    ],
    sol: [E('f(0) = −3 and f(1) = 2, so f({0, 1}) = {−3, 2}.\nf⁻¹(x) = (x + 3)/5, so f⁻¹(7) = 10/5 = 2. Check: f(2) = 7.')] },
  { id: 't4', l: 6, q: [E('The function f : ℝ − {1} → ℝ − {2} defined by f(x) = 2x/(x − 1) is bijective.')],
    parts: [
      { w: 'choice', mk: 1, a: '`f⁻¹(x) =`', opts: [{ e: 'x/(x − 2)' }, { e: '2x/(x − 1)' }, { e: '(x − 1)/(2x)' }, { e: 'x/(x + 2)' }], ok: 0,
        why: ['`y(x − 1) = 2x` يعطي `x(y − 2) = y`.', 'هذي `f` نفسها.', 'هذا مقلوب `f`، مو معكوسها.', 'راجع الإشارة: `x(y − 2) = y`.'] },
      { w: 'num', mk: 1, a: 'احسب:', f: [{ l: 'f⁻¹(4) =', ans: 2 }, { l: 'f⁻¹(3) =', ans: 3 }] }
    ],
    sol: [E('y(x − 1) = 2x  ⟹  xy − y = 2x  ⟹  x(y − 2) = y  ⟹  x = y/(y − 2).\nSo f⁻¹(x) = x/(x − 2), f⁻¹(4) = 4/2 = 2 and f⁻¹(3) = 3/1 = 3.\nCheck: f(2) = 4/1 = 4 and f(3) = 6/2 = 3.')] },
  { id: 't5', l: 3, q: [E('Let g : ℤ → ℤ be defined by g(n) = 3n + 1. Is g one-to-one? Is g onto? Justify.')],
    parts: [
      { w: 'props', mk: 1, pn: 'fn', ans: [1, 0], why: ['`3a + 1 = 3b + 1` يعطي `a = b`.', '`0 ∈ ℤ` ما له أصل: `3n + 1 = 0` يعطي `n = −1/3 ∉ ℤ`.'] },
      { w: 'self', mk: 1, a: 'اكتب التبرير في ورقة، بعدين صحح نفسك.', model: [E('One-to-one: if g(a) = g(b), then 3a + 1 = 3b + 1, so 3a = 3b and a = b.\nNot onto: 0 ∈ ℤ, but 3n + 1 = 0 gives n = −1/3 ∉ ℤ. So no n ∈ ℤ has g(n) = 0.')],
        rub: [{ a: 'برهنت التباين.', m: 0.5 }, { a: 'أعطيت عدد صحيح ما له أصل، مثل `0`، وبينت السبب.', m: 0.5 }] }
    ] },
  { id: 't6', l: 5, q: [E('A = {1, 2, 3},  B = {a, b, c},  C = {x, y}\nf = {(1, b), (2, a), (3, b)},  g = {(a, y), (b, x), (c, x)}'), A('ابنِ `g ∘ f`، بعدين حدد خواصها.')],
    parts: [
      { w: 'fmap', mk: 1, A: ['1', '2', '3'], B: ['x', 'y'], fn: 'g ∘ f', bn: 'C', exact: [['1', 'x'], ['2', 'y'], ['3', 'x']] },
      { w: 'choice', mk: 1, a: '`g ∘ f`:', opts: [{ e: 'onto, not one-to-one' }, { e: 'one-to-one, not onto' }, { e: 'bijective' }, { e: 'neither one-to-one nor onto' }], ok: 0,
        why: ['`1` و `3` يروحون لـ `x`، و `x` و `y` الاثنين عليهم أسهم.', '`(g ∘ f)(1) = (g ∘ f)(3) = x`، فمو متباينة.', 'مو متباينة: `1` و `3` يروحون لنفس العنصر.', 'شاملة: `x` و `y` الاثنين عليهم أسهم.'] }
    ],
    sol: [E('(g ∘ f)(1) = g(b) = x,  (g ∘ f)(2) = g(a) = y,  (g ∘ f)(3) = g(b) = x.\nSo g ∘ f = {(1, x), (2, y), (3, x)}: onto, but not one-to-one.')] },
  { id: 't7', l: 5, q: [E('Let f : A → B and g : B → C be functions. Prove: if g ∘ f is one-to-one and f is onto, then g is one-to-one.')],
    parts: [{ w: 'order', mk: 2, steps: ['Let b₁, b₂ ∈ B such that g(b₁) = g(b₂).', 'Since f is onto, b₁ = f(a₁) and b₂ = f(a₂) for some a₁, a₂ ∈ A.', 'Then (g ∘ f)(a₁) = g(b₁) = g(b₂) = (g ∘ f)(a₂).', 'Since g ∘ f is one-to-one, a₁ = a₂.', 'So b₁ = f(a₁) = f(a₂) = b₂. Hence g is one-to-one.'], bad: ['Since g is one-to-one, b₁ = b₂.'] }],
    sol: [A('الشمول هو اللي خلانا نكتب `b₁` و `b₂` كصور. وبدونه العبارة غلط: خذ `f : {1} → {1, 2}` و `g` ثابتة.')] },
  { id: 't8', l: 2, q: [E('Let f : A → B be a function and E, F ⊆ B. Prove that f⁻¹(E ∩ F) = f⁻¹(E) ∩ f⁻¹(F).')],
    parts: [{ w: 'fill', mk: 2, lines: ['x ∈ f⁻¹(E ∩ F)  ⟺  f(x) ∈ {0}', '                ⟺  f(x) ∈ E and f(x) ∈ F', '                ⟺  {1}', '                ⟺  x ∈ {2}.', 'Hence f⁻¹(E ∩ F) {3} f⁻¹(E) ∩ f⁻¹(F).'],
      b: [{ o: ['E ∩ F', 'E ∪ F', 'f(E ∩ F)'], ok: 0 }, { o: ['x ∈ f⁻¹(E) and x ∈ f⁻¹(F)', 'x ∈ E and x ∈ F', 'x ∈ f⁻¹(E) or x ∈ f⁻¹(F)'], ok: 0 }, { o: ['f⁻¹(E) ∩ f⁻¹(F)', 'f⁻¹(E) ∪ f⁻¹(F)', 'f(E) ∩ f(F)'], ok: 0 }, { o: ['=', '⊆', '⊇'], ok: 0 }] }],
    sol: [A('كل `⟺` تمشي في الاتجاهين، فتعطي `⊆` و `⊇` مرة وحدة، يعني مساواة.')] }
];

/* ================= one-page summary ================= */
const SHEET = [
  { h: 'التعاريف', b: [E('Function f : A → B: every a ∈ A has exactly one image f(a) ∈ B.\nImage: f(C) = {f(x) : x ∈ C}.\nInverse image: f⁻¹(D) = {x ∈ A : f(x) ∈ D}.\nOne-to-one: f(a) = f(b) ⟹ a = b.\nOnto: for every y ∈ B there is x ∈ A with f(x) = y.\nBijective: one-to-one and onto.\nComposition: (g ∘ f)(x) = g(f(x)), f first.\nIdentity: i_A(x) = x for every x ∈ A.\nInverse: f⁻¹(y) = x ⟺ f(x) = y.\nPermutation of A: a bijection from A to A.')] },
  { h: 'قوالب البرهان', b: [E('Function: if x, y ∈ A such that x = y, then … , and hence f(x) = f(y).\nOne-to-one: assume f(a) = f(b). Then … , so a = b.\nNot one-to-one: f(1) = f(−1) but 1 ≠ −1.\nOnto: first solve y = f(x) for x on scratch paper. Then write: let y ∈ B. Choose x = … . Then x ∈ A and f(x) = … = y.\nNot onto: … ∈ B, but f(x) = … has no solution x ∈ A.\nBijective: one-to-one and onto.\nf⁻¹ is a function: f⁻¹ is a function iff f is bijective. Then prove that f is bijective.'), A('في الدوال الكسرية زد سطر: لو `x` يساوي القيمة الممنوعة يطلع تناقض، فـ `x ∈ A`.')] },
  { h: 'النظريات', b: [E('If f and g are one-to-one, then g ∘ f is one-to-one.\nIf f and g are onto, then g ∘ f is onto.\nIf g ∘ f is one-to-one, then f is one-to-one.\nIf g ∘ f is onto, then g is onto.\nf⁻¹ is a function iff f is bijective; then f⁻¹ is bijective too.\n(g ∘ f)⁻¹ = f⁻¹ ∘ g⁻¹.\nIf g ∘ f = i_A and f ∘ g = i_B, then g = f⁻¹.\n|A| = n, |B| = m: there are mⁿ functions from A to B; if m = n, n! of them are bijections.')] },
  { h: 'الصور', b: [E('C ⊆ D ⟹ f(C) ⊆ f(D)\nf(C ∪ D) = f(C) ∪ f(D)\nf(C ∩ D) ⊆ f(C) ∩ f(D), and equality can fail\nf⁻¹(E ∪ F) = f⁻¹(E) ∪ f⁻¹(F)\nf⁻¹(E ∩ F) = f⁻¹(E) ∩ f⁻¹(F)'), A('برهان الصورة: `Let y ∈ f(C)`، بعدين `y = f(x)` لـ `x ∈ C`. وبرهان الصورة العكسية سلسلة `⟺`.')] },
  { h: 'الفخاخ', b: [UL(
    'الدالة: كل عنصر في `A` له صورة وحدة بالضبط، لا صفر ولا اثنين.',
    'في الشمول ابدأ بـ `Let y ∈ B`، وتأكد إن `x` اللي اخترته في `A`.',
    'المجال المقابل يغير الجواب: `2n + 1` مو شاملة على `ℤ`، وشاملة على `ℝ`.',
    '`g ∘ f` معناها `f` أول.',
    '`f⁻¹(x)` مو `1/f(x)`.',
    '`f⁻¹(D)` موجودة لأي دالة. أما `f⁻¹` كدالة فما توجد إلا للتقابل.',
    'النفي بمثال مضاد بأرقام صريحة، والإثبات بحروف عامة.')] },
  { h: 'وزن الفصل في نهائي `1447`', b: [UL('السؤال `3`: `f` دالة `(2)`، و `f⁻¹` دالة `(3)`، وصورة وقيمة `(1)`. المجموع `6` درجات.', 'السؤال `5(iv)`: تقابل من الفصل `11` بدرجتين، بنفس قالب التباين والشمول.', 'وفي الميدات تتكرر براهين التركيب والصور بدرجتين إلى `4`.')] }
];

/* texts of the chapter's home page, test and sheet */
const INFO = {
  title: 'الدوال من الصفر',
  eyebrow: 'رياضيات `131` · الفصل `10`: الدوال',
  h1: 'تخلص الفصل `10` اليوم',
  lead: 'سبع دروس تبدأ من الصفر، بنفس طريقة الفصل `9`: فكرة، بعدها سؤال صغير، بعدها طريقة الحل ومثال محلول، وتمارين تتصحح فوراً، وتمارين الكتاب، وآخر شي أسئلة الاختبارات السابقة على نفس الدرس. والدالة `f(x) = 2x` من نهائي `1447` ترافقك من أول درس لآخر درس.',
  mine: 'خطتك اليوم',
  crumb: 'خطة اليوم',
  testCard: '`8` أسئلة، `16` درجة، `40` دقيقة، بأسلوب نهائي `1447`. خلّه بعد ما تخلص الدروس كلها.',
  sheetCard: 'الفصل كله في صفحة: التعاريف، قوالب البرهان، والفخاخ.',
  testLead: '`8` أسئلة، `16` درجة، `40` دقيقة. بأسلوب نهائي `1447`، وكل أسئلته جديدة.',
  mins: 40
};

window.CH10 = { LESSONS: [], META, PLAN, TEST, SHEET, INFO };
}
