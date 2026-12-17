# Math 131 study repo

Study material for KSU Math 131 "Foundations of Mathematics", semester 1 of 1448 (Aug–Dec 2026).
Textbook: Chartrand, Polimeni, Zhang, *Mathematical Proofs*, 4th ed.
Final exam: Sunday 11/7/1448 = 20 Dec 2026.

## Working with the user
- The user writes in Saudi Arabic. Reply in Arabic; keep math notation and proof text in English, since the exams have been in English since 1447.
- Store any analysis in `analysis/<chapter>/` and keep this file's index current.

## Repo contents
- `Math 131 syllabus.pdf`, `Foundations of Mathematics(List of Exersices).pdf`: syllabus and the recommended exercise list.
- `ch05_slides_0.pdf`, `ch06_slides_0.pdf`, `ch09_slides_0.pdf`: lecture slides.
- `IMG_3809.jpeg` … `IMG_3813.jpeg`: textbook exercise pages for sections 9.1–9.5, in order (`IMG_3812` is 9.4). The 9.6 page is missing.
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
- Chapter 9 (Equivalence Relations): `analysis/ch09/ch09_analysis.md` (three rounds: inventory, detailed study with all plan exercises solved, verification/frequency/predictions), `analysis/ch09/ch09_exam_questions.csv` (50 exam items), `analysis/ch09/ch09_checks.py` (140 brute-force checks; run `python3 ch09_checks.py`).
  - Teaching plan: `analysis/ch09/ch09_teaching_plan.md` (three design rounds: diagnosis, lesson design with chosen worked examples and practice, beginner walk-through review). It plans 6 lessons, 20 worked examples, 21 practice items and a mock test, and maps all 56 plan exercises.
  - Teaching method v2: `analysis/ch09/ch09_teaching_v2.md`, written after the user found v1's explanations too thin, its design odd and its practice too short. Three rounds: diagnosis, the new method (start from zero, one idea per step), and a plan to finish the chapter in one evening plus the design system. Its last section records the later addition of the textbook plan exercises to the lessons.
  - Interactive site, version 2 (the user chose this format): `site/ch09/`.
    - `index.html` and `style.css` hold the shell.
    - `app.js` is the engine: plan view with clock times, lessons revealed one step at a time, widgets, random generators, answer checking, and progress in localStorage under key `m131-ch09-v2`.
    - `content.js` holds the lesson list (`META`), tonight's plan (`PLAN`), the mock test (16 marks) and the summary sheet.
    - `lesson0.js` … `lesson6.js` hold one lesson each. Step kinds: idea, check, method, worked, try, book, exam, gen, sum. Lesson 0 covers prerequisites; lessons 1–6 cover sections 9.1–9.6. Each lesson ends with its past exam questions.
    - `book` steps («تمارين الكتاب», shown just before the past exam questions) hold every textbook plan exercise of that section, one item per exercise. Each item has `src: 'تمرين `9.xx`'`, with « · مهم للاختبار» added on exam-type ones. Lesson 1 already had 9.1, 9.5, 9.7, 9.8 in earlier steps. Lesson 6 has none yet.
    - v1's design notes are in `analysis/ch09/ch09_site_design.md`.
    - Published as the artifact «علاقات التكافؤ من الصفر»: https://claude.ai/artifact/UMavBQVvFm4qrx6kscmx9n (slug `dd868570-3682-4e2b-a53b-d1a248d7a049`). To republish: get the live version with `get_artifact`, call `list_files`, then `publish_files` with the changed files. `index.html` must load every lesson file, between `content.js` and `app.js`.
    - Bidi rule for content: Arabic strings wrap every number, Latin letter and math symbol in backticks (rendered as LTR `<bdi>`); English and proofs go in `E()` blocks. Short feedback must not start with «صح», since the engine already adds it.
    - Tests: `node site/ch09/test_site.js [screenshot-dir]`. It uses Playwright and runs about 39,200 checks; run it after every content change. It checks:
      - static bidi rules on all content and on 200 seeds of each random generator, and unique ids;
      - every lesson stepped through with «كمّل», every worked example opened, every exercise answered wrong then right, and random practice solved for 3 rounds;
      - 100% progress per lesson, and the plan view;
      - the mock test: 0 when empty, 16/16 when full;
      - a DOM bidi scan, no sideways scroll at 360/390 px, and the top bar fitting at 360/1280 px.
  - Still missing: statements of exercises 9.54–9.61 (section 9.6). When the user uploads that page, add them to the analysis, to `ch09_checks.py`, and as a `book` step in `lesson6.js`.
