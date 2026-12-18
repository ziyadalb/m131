# Math 131 study repo

Study material for KSU Math 131 "Foundations of Mathematics", semester 1 of 1448 (Aug–Dec 2026).
Textbook: Chartrand, Polimeni, Zhang, *Mathematical Proofs*, 4th ed.
Final exam: Sunday 11/7/1448 = 20 Dec 2026.

## Working with the user
- The user writes in Saudi Arabic. Reply in Arabic; keep math notation and proof text in English, since the exams have been in English since 1447.
- Store any analysis in `analysis/<chapter>/` and keep this file's index current.

## Repo contents
- `Math 131 syllabus.pdf`, `Foundations of Mathematics(List of Exersices).pdf`: syllabus and the recommended exercise list.
- `ch05_slides_0.pdf`, `ch06_slides_0.pdf`, `ch09_slides_0.pdf`, `ch10_slides_0.pdf`: lecture slides.
- `IMG_3809.jpeg` … `IMG_3813.jpeg`: textbook exercise pages for sections 9.1–9.5, in order (`IMG_3812` is 9.4). The 9.6 page is missing.
- `IMG_3832.jpeg` … `IMG_3838.jpeg`: textbook exercise pages for Chapter 10: `IMG_3832` 10.1–10.17, `IMG_3833` 10.18–10.29, `IMG_3834.png` page 262 (Result 10.10) and 10.30–10.36, `IMG_3835` 10.30–10.36, `IMG_3837` 10.37–10.48, `IMG_3838` 10.49–10.62.
- `IMG_3296.jpeg`: this semester's Midterm 2 (Nov 2026; proofs and induction, no Chapter 9).
- Past exams. Term codes in the file names: 452 = 1445 sem 2, 461 = 1446 sem 1, 462 = 1446 sem 2, 471 = 1447 sem 1. The Arabic-named files are 1445 sem 1. `Final 443` is from 1443.
  - Duplicates: `*_461_5567.pdf` are identical to `*_461_3834.pdf`.
  - Exams up to 1446 are in Arabic and follow an older syllabus (orders, antisymmetry, rings/fields, ℤₙ with ⊕/⊙). From 1447 they are in English and follow Chartrand, the current plan.

## Tooling notes
- `pdftotext -layout` extracts every exam except `131-m1alternative-s1-1447.pdf`, which is a scan: render it with `pdftoppm` and read the image.
- Arabic file names don't glob reliably in bash; use Python `os.listdir`.

## Analyses
- Final exam plan: `analysis/final/final_plan.md`, written Thu 17 Dec 2026 after the user finished Chapter 9.
  - Maps the 40 marks of the 1447 final by chapter. Ch10, Ch11, Ch15 and limits carry 22 of them; Ch6 carries 0.
  - Records that questions recur: this semester's Midterm 2 repeated two Midterm 2 1447 questions word for word.
  - Scans the older finals.
  - Sets a three-day plan: Thursday Ch10 + Ch11, Friday Ch15 + limits, Saturday review and a timed run of the 1447 final.
  - Rates the remaining topics (added after Ch10 was built): Ch11 3/5, about 3 hours; Ch15 2/5, 2–2.5 hours; 14.3 limits 4/5 (3/5 with templates), about 2.5 hours; Ch1–6 review 2/5, 3 hours.
- Ch9 + Ch10 in less time: `analysis/final/ch09_ch10_fast.md`, written Fri 18 Dec 2026 after the user asked to cut study time, write every answer as in the exam with its reasoning, drop repeated drills but keep every exam question, and focus on exam questions. It records the study techniques, the time before and after (lessons 215 → about 155 min for Ch9, 245 → about 185 for Ch10; the exam questions alone about 70 and 60), every item removed or made optional, the exam-question types, and the answer standard.
- Chapter 9 (Equivalence Relations): `analysis/ch09/ch09_analysis.md` (three rounds: inventory, detailed study with all plan exercises solved, verification/frequency/predictions), `analysis/ch09/ch09_exam_questions.csv` (50 exam items), `analysis/ch09/ch09_checks.py` (140 brute-force checks; run `python3 ch09_checks.py`).
  - Teaching plan: `analysis/ch09/ch09_teaching_plan.md` (three design rounds: diagnosis, lesson design with chosen worked examples and practice, beginner walk-through review). It plans 6 lessons, 20 worked examples, 21 practice items and a mock test, and maps all 56 plan exercises.
  - Teaching method v2: `analysis/ch09/ch09_teaching_v2.md`, written after the user found v1's explanations too thin, its design odd and its practice too short. Three rounds: diagnosis, the new method (start from zero, one idea per step), and a plan to finish the chapter in one evening plus the design system. Its last section records the later addition of the textbook plan exercises to the lessons.
  - Exam mode: `analysis/ch09/ch09_exam_mode.md`, two rounds written after the user asked to practise Ch9 without choices (write on paper, then reveal the answer). Round 1 diagnoses the 187 Ch9 parts: 130 of them showed the answer as options. Round 2 designs the write mode the site now has, and how to use it on Saturday.
- Chapter 10 (Functions): `analysis/ch10/ch10_rounds.md`, three rounds in Arabic written before the Ch10 lessons: (1) chapter map, the exam items and predictions for the 1448 final; (2) proof templates T1–T10 in English, traps, and verified solutions to every plan exercise; (3) lesson design, new site widgets, the mock test, and how Ch10 joins the site. `analysis/ch10/ch10_exam_questions.csv` (45 exam items), `analysis/ch10/ch10_checks.py` (9,853 checks: the plan exercises, lesson 6's own items and every mock test answer; run `python3 ch10_checks.py`). The last section of `ch10_rounds.md` records what changed from the plan while building.

## Interactive site: `site/ch09/` (Chapters 9 and 10)
The user chose this format (v2). One page holds both chapters; the «الفصل» switch in the top bar picks one.
- `index.html` and `style.css` hold the shell. `index.html` loads `content.js`, `lesson0.js` … `lesson6.js`, `x9.js`, `c10.js`, `c10l0.js` … `c10l6.js`, `x10.js`, and `app.js` last. A chapter's data file must load before its lessons, and its `x` file after them.
- `app.js` is the engine: plan view with clock times, lessons revealed one step at a time, widgets, random generators, answer checking, progress in localStorage.
  - Chapters are registered in `CHS`. Ch9: `window.CH9`, key `m131-ch09-v2`, links `#plan`, `#lesson-N`, `#exams`, `#test`, `#sheet`, `#review`. Ch10: `window.CH10`, key `m131-ch10-v1`, the same links with prefix `c10-`. An empty hash opens the last chapter used (key `m131-last-ch`).
  - Per-chapter texts (title, headings, card texts, test minutes) come from each chapter's `INFO`. An empty `TEST` or `SHEET`, or a lesson not loaded yet, shows a «قيد التجهيز» page.
  - Added for Ch10: the `fmap` widget (build a function by clicking a grid; target `exact`, `want: [one-to-one, onto]` or `any`), the `{k:'fn'}` figure (arrow diagrams, up to three columns, `hot` highlighting, `bad` for red problem nodes and arrows), and `props` with `pn: 'fn'` (one-to-one, onto).
  - Ch10's `CHS` entry has `shuf: 1`: choice, multi and fill options (3 or more) are shown in an order shuffled by the part's key, because most Ch10 answers were written first. `data-i` and option values keep the original index. Ch9 has no `shuf`; its answers were placed by hand.
  - Two modes per chapter, switched from the lesson header or the plan page's mode card: «اكتب بيدك» (write) and «اختر من خيارات» (choice). Ch9 starts in write mode (`xm: 1` in `CHS`), Ch10 in choice mode. The mode is stored under `<key>-mode`; write-mode progress is stored apart under `<key>-x`, seeded from choice progress with the steps reached and the plan clock only, so worked examples start closed.
    - In write mode, `choice`, `multi`, `props`, `fill` and `order` parts become the `xw` widget: the user writes on paper, then presses «كتبت جوابي، قارن» or «ما عرفت، اعرض الجواب». The answer shows with «أخطاء شائعة» (from the wrong options' `why`), and the user grades it صح, ناقص or غلط. `num`, `builder`, `groups` and `fmap` keep «تحقق» and add «ما عرفت، اعرض الجواب», which locks the widget until «جرّب مرة ثانية». An item's solution shows only once every part is open.
    - A `multi` part is always shown as a list to judge one by one. A `choice` part is a list if it has `xl: 1`, or has no `xl` and its wording matches «أي» or "Which of/one/is/are"; otherwise its options are hidden and it is an open question. English options in lists, and long ones in «أخطاء شائعة», get their own LTR line.
    - Items graded ناقص or غلط, or given up, get «راجعها» and are listed on the review page `#review` (`#c10-review`), linked from the plan's mode card as «راجع أخطائك: N». In the mock test, write-mode parts are graded after submitting, and score marks × grade.
    - Write-mode content fields: `xq` (item question), `xa` (part label), `xl` (1 list, 0 open), `xv` (verdict per listed option, when not just the correct one), `xany` (a «مثالك ممكن يختلف» note on example questions). Headings and labels of proof items (`fill`, `order`) turn «كمّل»/«رتّب» into «اكتب» automatically.
  - Exam track (added 18 Dec 2026): `x9.js` and `x10.js` hold each chapter's `SOLS` and `EXAMS`.
    - `SOLS[uid]` (uid `lesson.id`) is an answer written as in the exam. It replaces the item's `sol`; for an item that is one `self` part it replaces that part's `model`. Every exam item and every core `try`/`book` item has one (the test requires it).
    - Answers use the `st` block, `ST([reason, line], ...)`: each English line as written in the exam (`.paper`), with its reason in Arabic under it; either may be `null`. In write mode, comparing a one-part proof item (`fill`, `order`) shows the full explained proof in place of the short answer; other one-part items show the answer, then «كيف تكتبه في الاختبار، وليش».
    - `EXAMS` = `[{ t, L, hot?, fr, tpl?, ids }]`: question types, most frequent first, each with where it came up (`fr`), an optional answer template (`tpl`, shown folded) and its exam item uids. Every exam item is in exactly one type. They show on `#exams` (`#c10-exams`), a top-bar tab «أسئلة الاختبارات», and a «المسار السريع» card at the top of the plan.
  - Optional steps: `{ k: 'book', opt: 1, ... }` show folded («تمارين زيادة، اختيارية») and do not count in progress. They hold drills whose skill was already practised twice and textbook exercises never seen in an exam.
  - A generator says «حليته صح مرتين، وهذا يكفي» after two right answers, and its «سؤال جديد» button turns plain.
  - Generator counters are keyed by name, so a generator may be used in only one lesson of a chapter. Ch10: lesson 0 `pre`, 1 `isfn` `nfun`, 2 `fimg` `fint`, 3 `fprops` `linzz`, 4 `nbij` `ontox`, 5 `fcomp`, 6 `finv` `perm`.
- Chapter 9: `content.js` (`META`, tonight's `PLAN`, the mock test of 16 marks, the summary sheet, `INFO`) and `lesson0.js` … `lesson6.js`. Lesson 0 covers prerequisites; lessons 1–6 cover sections 9.1–9.6.
- Chapter 10: `c10.js` (the same parts) and `c10l0.js` … `c10l6.js`. Lesson 0 covers tools (evaluating, intervals, solving for x); lessons 1–2 cover 10.1 (functions, images and inverse images); lesson 3 covers 10.2, 4 covers 10.3, 5 covers 10.4, 6 covers 10.5 (inverse functions, Final 1447 Q3 in full, permutations). The mock test has 8 questions, 16 marks, in the style of the 1447 final. Lesson plans are in round 3 of `ch10_rounds.md`.
- Step kinds: idea, check, method, worked, try, book, exam, gen, sum. Each lesson ends with its past exam questions.
- `book` steps («تمارين الكتاب», shown just before the past exam questions) hold the textbook plan exercises of that section, one item per exercise; since 18 Dec, those rarely examined or repeating a skill sit in the lesson's optional step instead. Each item has `src: 'تمرين `9.xx`'` (or `10.xx`), with « · مهم للاختبار» added on exam-type ones. Ch9 lesson 1 already had 9.1, 9.5, 9.7, 9.8 in earlier steps; Ch9 lesson 6 has none yet.
- v1's design notes are in `analysis/ch09/ch09_site_design.md`.
- Artifact «علاقات التكافؤ والدوال من الصفر»: https://claude.ai/artifact/UMavBQVvFm4qrx6kscmx9n (slug `dd868570-3682-4e2b-a53b-d1a248d7a049`). To update it: get the live version with `get_artifact`, call `list_files`, then `publish_files` with the changed files.
- Bidi rule for content: Arabic strings wrap every number, Latin letter and math symbol in backticks (rendered as LTR `<bdi>`); English and proofs go in `E()` blocks. Short feedback must not start with «صح», since the engine already adds it. A `fill` line must not contain a literal `{digit}` other than its blanks (the engine splits on `{n}`), so write a set like `ℝ − {1}` as «y ≠ 1». A key holding Latin text must not be one the test checks as Arabic (the function name is `fn`, because `f` is the num widget's fields).
- Tests: `node site/ch09/test_site.js [screenshot-dir]`. It uses Playwright and runs about 90,200 checks (both chapters, both modes); run it after every content change. For each chapter it checks:
  - static bidi rules on all content and on 200 seeds of each random generator, unique ids, and that each generator's choices are valid;
  - every lesson stepped through with «كمّل», every worked example opened, every exercise answered wrong then right, and random practice solved for 3 rounds;
  - 100% progress per lesson, progress kept after a reload, and the plan view;
  - the mock test: 0 when empty, full marks when full;
  - a DOM bidi scan, no sideways scroll at 360/390 px, and the top bar fitting at 360/1280 px;
  - switching chapters, and the last chapter reopening on a reload;
  - write mode: Ch9 starts in it and Ch10 doesn't; no option can be clicked before comparing; every part compared and graded (with give-up and half-grade paths), solutions hidden until then, 100% progress; the review flow (an item given up shows on the review page, then leaves it once solved); the mock test graded by hand; the mode and both progress stores kept across reloads and switches.
  - The static check also requires `xl` on a Ch9 choice part worded as a pick, and `xq` or `xa` on a Ch9 list.
  - The exam track: `SOLS` keys are real items, every exam item and core practice item has an explained answer, each exam item is in exactly one type, and the exams page (all types, progress, the type list jumping to a type) in both modes. Optional steps start folded and are opened to solve their items.
- Status (17 Dec 2026): both chapters are complete on the site: Ch10 has all 7 lessons, the mock test and the summary sheet. The same evening the write mode was added (Ch9 opens in it).
- 18 Dec 2026: the exam track and explained answers were added, 43 drills were removed and 53 made optional (no exam question removed), and the lesson minutes in `META` were lowered to match. Details in `analysis/final/ch09_ch10_fast.md`.
- Still missing: statements of exercises 9.54–9.61 (section 9.6). When the user uploads that page, add them to `analysis/ch09/ch09_analysis.md`, to `ch09_checks.py`, and as a `book` step in `lesson6.js`.
