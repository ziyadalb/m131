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
- `IMG_3809/3810/3811/3813.jpeg`: textbook exercise pages for sections 9.1, 9.2, 9.3, 9.5. The 9.4 and 9.6 pages are missing.
- `IMG_3296.jpeg`: this semester's Midterm 2 (Nov 2026; proofs and induction, no Chapter 9).
- Past exams. Term codes in the file names: 452 = 1445 sem 2, 461 = 1446 sem 1, 462 = 1446 sem 2, 471 = 1447 sem 1. The Arabic-named files are 1445 sem 1. `Final 443` is from 1443.
  - Duplicates: `*_461_5567.pdf` are identical to `*_461_3834.pdf`.
  - Exams up to 1446 are in Arabic and follow an older syllabus (orders, antisymmetry, rings/fields, ℤₙ with ⊕/⊙). From 1447 they are in English and follow Chartrand, the current plan.

## Tooling notes
- `pdftotext -layout` extracts every exam except `131-m1alternative-s1-1447.pdf`, which is a scan: render it with `pdftoppm` and read the image.
- Arabic file names don't glob reliably in bash; use Python `os.listdir`.

## Analyses
- Chapter 9 (Equivalence Relations): `analysis/ch09/ch09_analysis.md` (three rounds: inventory, detailed study with all plan exercises solved, verification/frequency/predictions), `analysis/ch09/ch09_exam_questions.csv` (50 exam items), `analysis/ch09/ch09_checks.py` (106 brute-force checks; run `python3 ch09_checks.py`).
  - Teaching plan: `analysis/ch09/ch09_teaching_plan.md` (three design rounds: diagnosis, lesson design with chosen worked examples and practice, beginner walk-through review). It plans 6 lessons, 20 worked examples, 21 practice items and a mock test, and maps all 56 plan exercises. The lessons themselves are not written yet; the user picks the format (interactive page, PDF, lesson by lesson in chat, or a revised plan).
  - Still missing: statements of exercises 9.37–9.39, 9.41, 9.42 (section 9.4) and 9.54–9.61 (section 9.6). Add them when the user uploads the pages.
