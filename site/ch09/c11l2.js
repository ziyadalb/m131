'use strict';
{
/* Chapter 11, lesson 2 (section 11.2): denumerable and countable sets. A denumerable set is one you can list as
   a₁, a₂, a₃, … ; countable = finite or denumerable. ℤ by the zigzag list (exercise 11.8 as a worked example),
   the template C2, {n²} as a second worked example, and the exam's bijection questions (|E| = |ℤ|, ℤ⁻ ≈ ℕ, {1/n}).
   Arabic strings: every number, Latin letter and math symbol goes inside backticks. English goes in E(). */
const A = a => ({ a }), E = e => ({ e });
const UL = (...ul) => ({ ul }), HL = hl => ({ hl }), NOTE = note => ({ note });
const T = (head, ...rows) => ({ t: { head, rows } });
const TF = [{ a: 'صح' }, { a: 'خطأ' }];

window.CH11.LESSONS[2] = { steps: [
  { k: 'idea', h: '`denumerable`: تقدر ترقّمها', b: [
    A('خذ مجموعة لا نهائية. لو تقدر تكتب عناصرها في **قائمة مرقّمة** `a₁, a₂, a₃, …`، وكل عنصر يظهر فيها مرة وحدة بالضبط، فهي بنفس حجم `ℕ`: الرقم `n` شريك العنصر `aₙ`.'),
    E('Definition. A set A is denumerable if |A| = |ℕ|.\nEquivalently, the elements of A can be listed as a₁, a₂, a₃, … with aᵢ ≠ aⱼ for i ≠ j.\nA set is countable if it is either finite or denumerable.\nA set that is not countable is uncountable.'),
    T(['set', 'finite', 'denumerable', 'countable'], ['{1, 2, 3}', 'yes', 'no', 'yes'], ['ℕ, E, ℤ', 'no', 'yes', 'yes'], ['ℝ, (0, 1)', 'no', 'no', 'no: uncountable']),
    HL('`countable` يعني منتهية **أو** `denumerable`. فـ «كل معدودة لا نهائية» خطأ، وجات كذا صح وخطأ في نهائي `1443`.'),
    NOTE('الكتاب يسمي `denumerable` كمان `countably infinite`، ونهائي `1447` استخدم هذا الاسم. وبرهان إن `ℝ` و `(0, 1)` غير معدودة في الدرس `4`.')
  ] },
  { k: 'check', id: 'c1', q: [A('`A = {1, 2, 3}`. وش تسميها؟')],
    p: { w: 'choice', opts: [{ a: 'معدودة (`countable`)، ومو `denumerable`' }, { a: '`denumerable`' }, { a: 'غير معدودة' }], ok: 0,
      why: ['منتهية، والمنتهية معدودة. بس `denumerable` يعني نفس حجم `ℕ`، وهي ثلاث عناصر بس.', '`denumerable` لازم تكون لا نهائية بحجم `ℕ`.', 'المنتهية دايماً معدودة.'] } },

  { k: 'idea', h: '`ℤ` معدودة: الترقيم المتعرج', b: [
    A('`ℤ` ما لها أول عنصر. ولو بديت `0, 1, 2, 3, …` ما بتوصل للسالبة أبد. الحل: تتعرج حول `0`:'),
    T(['n', '1', '2', '3', '4', '5', '6', '7', '…'], ['f(n)', '0', '1', '−1', '2', '−2', '3', '−3', '…']),
    A('كل عدد صحيح يجي مرة وحدة: الموجب `z` في المكان `2z`، والصفر أو السالب `z` في المكان `1 − 2z`. فـ `ℤ` `denumerable`.'),
    E('f(n) = n/2 if n is even,   f(n) = (1 − n)/2 if n is odd.\nThe book writes it in one line: f(n) = (1 + (−1)ⁿ(2n − 1))/4.'),
    HL('هذا مثال `2` في السلايدات. والفكرة: الترقيم لازم يوصل لكل عنصر بعد عدد منتهي من الخطوات.')
  ] },
  { k: 'check', id: 'c2', q: [A('في الترقيم المتعرج: وش `f(8)`؟ ووش `n` اللي يعطي `f(n) = −4`؟')],
    p: { w: 'num', neg: true, f: [{ l: 'f(8) =', ans: 4 }, { l: 'n =', ans: 9 }] },
    sol: [E('8 is even: f(8) = 8/2 = 4.\n−4 ≤ 0: n = 1 − 2(−4) = 9, and f(9) = (1 − 9)/2 = −4.')] },
  { k: 'worked', id: 'w1', h: 'تمرين `11.8`: الترقيم المتعرج بقاعدة', q: [E('Prove that the function f : ℕ → ℤ defined by f(n) = (1 + (−1)ⁿ(2n − 1))/4 is bijective.')],
    steps: [
      { th: 'نفك القاعدة لحالتين. لو `n` زوجي فـ `(−1)ⁿ = 1`:', wr: 'If n is even, f(n) = (1 + 2n − 1)/4 = n/2, a positive integer.' },
      { th: 'ولو `n` فردي فـ `(−1)ⁿ = −1`:', wr: 'If n is odd, f(n) = (1 − 2n + 1)/4 = (1 − n)/2, an integer ≤ 0.' },
      { th: 'متباينة: لو صورتين متساويتين، إشارة الصورة تقول لنا الحالة، فالعددين من نفس الحالة.', wr: 'One-to-one: let f(n₁) = f(n₂). If this value is positive, n₁ and n₂ are even and n₁/2 = n₂/2.\nIf it is ≤ 0, n₁ and n₂ are odd and (1 − n₁)/2 = (1 − n₂)/2. In both cases n₁ = n₂.' },
      { th: 'شاملة: نبدأ بعدد صحيح `z`، وله حالتين.', wr: 'Onto: let z ∈ ℤ. If z > 0, choose n = 2z ∈ ℕ, which is even; then f(n) = z.\nIf z ≤ 0, choose n = 1 − 2z ∈ ℕ, which is odd; then f(n) = (1 − (1 − 2z))/2 = z.' },
      { th: 'نختم.', wr: 'So f is bijective, and ℤ is denumerable.' }
    ] },
  { k: 'gen', h: 'الترقيم المتعرج', b: [A('مرة تعطيك `n` وتطلع `f(n)`، ومرة تعطيك عدد صحيح وتطلع مكانه في القائمة.')], g: 'zig' },

  { k: 'method', h: 'قالب «برهن إن `A` `denumerable` أو `countable`»',
    do: ['اختر تقابل بين `ℕ` و `A`: من `ℕ` إلى `A` أو من `A` إلى `ℕ`، والثنتين تصلح.', 'برهنه بقالب الدرس `1`: الصورة داخل المجال المقابل، والتباين، والشمول.', 'اختم: `|A| = |ℕ|`، فـ `A` `denumerable`.', 'ولو السؤال «`countable`»، زد: وكل `denumerable` معدودة.'],
    wl: 'اللي ينكتب:',
    write: 'Define f : ℕ → A by f(n) = … .\nIf n ∈ ℕ, then f(n) ∈ A.\nOne-to-one: … .  Onto: … .\nSo f is bijective, |A| = |ℕ|, and A is denumerable (hence countable).',
    traps: ['`ℕ` يبدأ من `1`: لـ `{6, 7, 8, …}` الدالة `f(n) = n + 5`، مو `n + 6`.', 'سؤال «`countable`» يكفيه إنها `denumerable`. والعكس لا: المنتهية معدودة ومو `denumerable`.', 'لو السؤال يقول «برهن»، لا تكتب القائمة وتسكت: اكتب الدالة وبرهن التقابل.'] },
  { k: 'worked', id: 'w2', h: 'المربعات `denumerable`', q: [E('Show that S = {n² : n ∈ ℕ} = {1, 4, 9, 16, …} is denumerable.')],
    steps: [
      { th: 'الدالة الطبيعية: كل `n` يروح لمربعه.', wr: 'Define f : ℕ → S by f(n) = n². If n ∈ ℕ, then n² ∈ S.' },
      { th: 'متباينة: من المربعين نطلع العددين. هنا نحتاج إنهم موجبين، لأن `(−2)² = 2²`.', wr: 'One-to-one: let f(n₁) = f(n₂). Then n₁² = n₂². Since n₁, n₂ > 0, n₁ = n₂.' },
      { th: 'شاملة: عنصر `S` بتعريفه مربع عدد طبيعي.', wr: 'Onto: let s ∈ S. Then s = k² for some k ∈ ℕ. Choose n = k. Then f(n) = k² = s.' },
      { th: 'نختم.', wr: 'So f is bijective, |S| = |ℕ|, and S is denumerable.' }
    ] },

  { k: 'try', h: 'تمارين على القالب', items: [
    { id: 't1', t: 'رتّب البرهان', q: [E('Show that the set O⁺ = {1, 3, 5, …} of odd positive integers is denumerable.')],
      p: { w: 'order', steps: ['Define f : ℕ → O⁺ by f(n) = 2n − 1. If n ∈ ℕ, then 2n − 1 is odd and positive.', 'One-to-one: if 2n₁ − 1 = 2n₂ − 1, then n₁ = n₂.', 'Onto: let m ∈ O⁺. Then m = 2k − 1 for some k ∈ ℕ. Choose n = k.', 'Then f(n) = 2k − 1 = m. So f is bijective, and O⁺ is denumerable.'], bad: ['Define f : ℕ → O⁺ by f(n) = 2n + 1.'] } },
    { id: 't2', t: 'كمّل البرهان', q: [E('Show that A = {6, 7, 8, …} is denumerable.')],
      p: { w: 'fill', lines: ['Define f : ℕ → A by f(n) = {0}. If n ∈ ℕ, then n ≥ 1, so f(n) ≥ 6.', 'One-to-one: if f(n₁) = f(n₂), then n₁ = n₂.', 'Onto: let m ∈ A. Choose n = {1}. Since m ≥ 6, n ≥ {2}, so n ∈ ℕ, and f(n) = m.', 'So f is bijective, and A is denumerable.'],
        b: [{ o: ['n + 5', 'n + 6', 'n − 5'], ok: 0 }, { o: ['m − 5', 'm + 5', 'm − 6'], ok: 0 }, { o: ['1', '0', '6'], ok: 0 }] } }
  ] },
  { k: 'book', h: 'تمارين الخطة: `11.5` و `11.6`', b: [A('الاثنين «ابنِ تقابل»، نفس نوع سؤال النهائي. اكتبهم كاملين في ورقة.')], items: [
    { id: 'k5', src: 'تمرين `11.5` · مهم للاختبار', q: [E('Prove that |ℤ| = |ℤ − {2}|.')],
      parts: [
        { w: 'choice', a: 'الدالة `f : ℤ → ℤ − {2}`:', opts: [{ e: 'f(n) = n if n ≤ 1, and f(n) = n + 1 if n ≥ 2' }, { e: 'f(n) = n + 1' }, { e: 'f(n) = n − 2' }, { e: 'f(n) = 2n' }], ok: 0,
          why: ['الصغيرة تبقى مكانها، والكبيرة تتزحزح خطوة وتقفز فوق `2`.', '`f(1) = 2`، و `2 ∉ ℤ − {2}`.', '`f(4) = 2`، و `2 ∉ ℤ − {2}`.', '`f(1) = 2`، وما توصل للفردية أبد.'] },
        { w: 'self', a: 'اكتب البرهان كامل، بعدين صحح نفسك:', model: [E('Define f(n) = n if n ≤ 1, and f(n) = n + 1 if n ≥ 2. Then f(n) ≤ 1 or f(n) ≥ 3, so f(n) ∈ ℤ − {2}.\nOne-to-one: images of n ≤ 1 are ≤ 1 and images of n ≥ 2 are ≥ 3, so f(n₁) = f(n₂) puts n₁, n₂ in the same case, and then n₁ = n₂.\nOnto: let m ∈ ℤ − {2}. If m ≤ 1, choose n = m. If m ≥ 3, choose n = m − 1 ≥ 2. Then f(n) = m.\nSo f is bijective, and |ℤ| = |ℤ − {2}|.')],
          rub: [{ a: 'بيّنت إن الصور ما فيها `2`.' }, { a: 'التباين: الحالتين صورهم ما تتلاقى، وكل حالة متباينة.' }, { a: 'الشمول: `m ≤ 1` من `n = m`، و `m ≥ 3` من `n = m − 1`.' }] }
      ] },
    { id: 'k6', src: 'تمرين `11.6` · مهم للاختبار', q: [E('(a) Prove that the function f : ℝ − {1} → ℝ − {2} defined by f(x) = 2x/(x − 1) is bijective.\n(b) Explain why |ℝ − {1}| = |ℝ − {2}|.')],
      parts: [
        { w: 'choice', a: 'كيف تبيّن إن `f(x) ≠ 2`؟', opts: [{ a: 'لو `2x/(x − 1) = 2` فـ `2x = 2x − 2`، يعني `0 = −2`' }, { a: 'لأن `x ≠ 1`' }, { a: 'ما يحتاج' }], ok: 0,
          why: ['تناقض، فالصورة ما تساوي `2` أبد، وهي داخل `ℝ − {2}`.', '`x ≠ 1` تخلي المقام مو صفر بس.', 'يحتاج: المجال المقابل `ℝ − {2}`، فلازم تبيّن إن `2` ما تطلع صورة.'] },
        { w: 'choice', a: 'في الشمول تختار `x =`', opts: [{ e: 'y/(y − 2)' }, { e: '2y/(y − 1)' }, { e: 'y/(2 − y)' }], ok: 0,
          why: ['`y(x − 1) = 2x` يعطي `x(y − 2) = y`.', 'هذي `f` نفسها بحرف `y`.', 'راجع الإشارة: `xy − 2x = y`.'] },
        { w: 'self', a: 'اكتب البرهان كامل، بعدين صحح نفسك:', model: [E('f(x) ≠ 2: if 2x/(x − 1) = 2, then 2x = 2x − 2, so 0 = −2, impossible.\nOne-to-one: if 2a/(a − 1) = 2b/(b − 1), then 2ab − 2a = 2ab − 2b, so a = b.\nOnto: let y ∈ ℝ − {2}. Choose x = y/(y − 2), defined since y ≠ 2. If x = 1, then y = y − 2, impossible; so x ∈ ℝ − {1}.\nf(x) = (2y/(y − 2)) / (y/(y − 2) − 1) = 2y/(y − (y − 2)) = 2y/2 = y.\n(b) f is a bijection from ℝ − {1} to ℝ − {2}, so |ℝ − {1}| = |ℝ − {2}|.')],
          rub: [{ a: 'بيّنت إن `f(x) ≠ 2`.' }, { a: 'برهنت التباين.' }, { a: 'الشمول: `x = y/(y − 2)`، وبيّنت `x ≠ 1`، وعوّضت.' }, { a: '`(b)`: التقابل يعطي نفس الحجم.' }] }
      ] }
  ] },
  { k: 'book', opt: 1, h: 'تمارين مكررة أو ما جت في الاختبارات', b: [A('مهاراتها تدربت عليها فوق مرتين، أو ما جت في أي اختبار سابق. ما تحتاجها إلا لو عندك وقت زيادة، وما تنحسب في تقدمك.')], items: [
    { id: 'k7', src: 'تمرين `11.7`', q: [E('Let S = {x ∈ ℝ : x = (n² + √2)/n, n ∈ ℕ}, and define f : ℕ → S by f(n) = (n² + √2)/n.\n(a) List three elements of S.  (b) Show that f is one-to-one.  (c) Show that f is onto.  (d) Is S denumerable? Explain.')],
      parts: [
        { w: 'choice', a: '`(a)`', opts: [{ e: '1 + √2,  2 + √2/2,  3 + √2/3' }, { e: '1 + √2,  4 + √2,  9 + √2' }, { e: '√2,  2√2,  3√2' }], ok: 0,
          why: ['`(n² + √2)/n = n + √2/n`.', 'نسيت تقسم على `n`.', 'هذا `n√2`.'] },
        { w: 'self', a: '`(b)` إلى `(d)`: اكتبها في ورقة، بعدين صحح نفسك:', model: [E('(b) If f(n) = f(m), then n + √2/n = m + √2/m, so (n − m)(1 − √2/(nm)) = 0.\nSince nm is an integer, nm ≠ √2, so n = m.\n(c) Every element of S is (n² + √2)/n = f(n) for some n ∈ ℕ.\n(d) Yes: f : ℕ → S is bijective, so |S| = |ℕ|.')],
          rub: [{ a: '`(b)`: حللت لـ `(n − m)(1 − √2/(nm)) = 0`.' }, { a: '`(c)` و `(d)`: كل عنصر صورة بالتعريف، فـ `S` `denumerable`.' }] }
      ] },
    { id: 'k11', src: 'تمرين `11.11`', q: [E('Let B be a denumerable set and let A be a nonempty set. If f : A → B is a one-to-one function, what can be said about the cardinality of A? Explain.')],
      p: { w: 'choice', opts: [{ a: '`A` معدودة: منتهية أو `denumerable`' }, { a: '`A` لازم `denumerable`' }, { a: '`A` غير معدودة' }], ok: 0,
        why: ['`f : A → f(A)` تقابل، و `f(A) ⊆ B`. ومجموعة جزئية من `denumerable` تكون منتهية أو `denumerable`.', 'ممكن تكون منتهية: `A = {1}`.', 'التباين إلى `B` يعطي `|A| ≤ |ℕ|`.'] },
      sol: [E('f : A → f(A) is a bijection and f(A) ⊆ B. If f(A) is finite, A is finite.\nIf f(A) is infinite, it is an infinite subset of a denumerable set, so it is denumerable, and so is A.\nHence A is countable.')] }
  ] },
  { k: 'exam', items: [
    { id: 'e1', src: 'نهائي `1447` السؤال `5(iv)`', mk: 2, q: [E('Prove that the set E of even integers and ℤ have the same cardinality.')],
      p: { w: 'self', model: [E('Define f : ℤ → E by f(n) = 2n.\nOne-to-one: if f(a) = f(b), then 2a = 2b, so a = b.\nOnto: let m ∈ E. Then m = 2k for some k ∈ ℤ. Choose n = k ∈ ℤ. Then f(n) = 2k = m.\nSo f is bijective, and |E| = |ℤ|.')],
        rub: [{ a: 'عرّفت `f(n) = 2n` من `ℤ` إلى `E`، وبرهنت التباين.', m: 1 }, { a: 'برهنت الشمول بـ `m = 2k` و `n = k`، وختمت بـ `|E| = |ℤ|`.', m: 1 }] } },
    { id: 'e2', src: 'نهائي `1446` الفصل الأول، السؤال `5(c)`', mk: 4, q: [E('Prove that ℤ⁻ (the negative integers) and ℕ have the same cardinal number.')],
      p: { w: 'self', model: [E('Define f : ℤ⁻ → ℕ by f(z) = −z. If z ∈ ℤ⁻, then z < 0, so −z ∈ ℕ.\nMapping: if z = w, then −z = −w, so f(z) = f(w).\nOne-to-one: if f(z) = f(w), then −z = −w, so z = w.\nOnto: let n ∈ ℕ. Choose z = −n. Then z ∈ ℤ⁻ and f(z) = n.\nSo f is a bijection, and |ℤ⁻| = |ℕ|.')],
        rub: [{ a: 'عرّفت `f(z) = −z`، وبيّنت إن صورتها في `ℕ`.', m: 1 }, { a: 'بيّنت إنها دالة: `z = w ⟹ f(z) = f(w)`.', m: 1 }, { a: 'برهنت التباين.', m: 1 }, { a: 'برهنت الشمول بـ `z = −n ∈ ℤ⁻`، وختمت.', m: 1 }] } },
    { id: 'e3', src: 'ميد `2` · `1446` الفصل الثاني، السؤال `3` (هـ)', mk: 4, q: [E('Prove that the set A = {1/n : n ∈ ℕ} is countable.')],
      p: { w: 'self', model: [E('Define f : A → ℕ by f(1/n) = n.\nWell-defined: if 1/n = 1/m, then n = m, so f(1/n) = f(1/m).\nOne-to-one: if f(1/n) = f(1/m), then n = m, so 1/n = 1/m.\nOnto: let n ∈ ℕ. Choose x = 1/n ∈ A. Then f(x) = n.\nSo f is a bijection, |A| = |ℕ|, and A is countable.')],
        rub: [{ a: 'عرّفت `f(1/n) = n`، وبيّنت إنها معرفة جيداً.', m: 1 }, { a: 'برهنت التباين.', m: 1 }, { a: 'برهنت الشمول بـ `x = 1/n ∈ A`.', m: 1 }, { a: 'ختمت: `|A| = |ℕ|`، فهي معدودة.', m: 1 }] } },
    { id: 'e4', src: 'نهائي `1446` الفصل الأول، السؤال `3.1`', mk: 1, q: [E('When is a set called countable?')],
      p: { w: 'choice', opts: [{ e: 'When it is finite or denumerable (equivalent to ℕ).' }, { e: 'When it is equivalent to ℕ.' }, { e: 'When it is infinite.' }, { e: 'When it is a subset of ℝ.' }], ok: 0,
        why: ['منتهية **أو** تكافئ `ℕ`.', 'هذا تعريف `denumerable`، ونسيت المنتهية.', '`ℝ` لا نهائية وغير معدودة.', '`ℝ` نفسها مجموعة جزئية من `ℝ`، وهي غير معدودة.'] } },
    { id: 'e5', src: 'نهائي `1443` السؤال `5(a)`', mk: 1, q: [E('True or false: If A is countable, then A is infinite.')],
      p: { w: 'choice', opts: TF, ok: 1, why: ['`{1}` معدودة ومنتهية. المعدودة منتهية أو `denumerable`.', 'مثال مضاد: `{1}` منتهية، والمنتهية معدودة.'] } },
    { id: 'e6', src: 'نهائي `1443` السؤال `5(a)`', mk: 1, q: [E('True or false: If A ≈ ℕ, then A is countable.')],
      p: { w: 'choice', opts: TF, ok: 0, why: ['`A ≈ ℕ` يعني `A` `denumerable`، وكل `denumerable` معدودة.', '`A ≈ ℕ` هي تعريف `denumerable` نفسه، و `denumerable` نوع من المعدودة.'] } }
  ] },
  { k: 'sum', b: [UL(
    '`denumerable`: `|A| = |ℕ|`، يعني تقدر ترقّمها بدون تكرار.',
    '`countable`: منتهية أو `denumerable`. و `uncountable`: مو معدودة.',
    '`ℤ` بالترقيم المتعرج `0, 1, −1, 2, −2, …`.',
    'برهان `denumerable`: تقابل مع `ℕ` بالقالب، و `ℕ` يبدأ من `1`.',
    'أسئلة الاختبار: `2n` لـ `E`، و `−z` لـ `ℤ⁻`، و `1/n ↦ n`.')] }
] };
}
