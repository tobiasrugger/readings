# Scanned paper tests — how Claude grades a batch (T-605, Dec 2026)

Toby scans students' paper tests (any order, double-sided; phone photos also fine — turn them into
one PDF first) and uploads them. No roster file needed: write `name_read` (+ period if written) and the
Import step matches names against the Supabase roster itself; unclear ones land on Confirm names.
(Optional: the **Roster for Claude** file from https://tobiasrugger.github.io/readings/scans/dashboard.html
(Import tab, password galileo2026, lets Claude fill `username` itself.) Claude returns two files; Toby imports both on that tab.

Tests, in Toby's order: ELD 101 `reel1`…`reel5` (one Story Reel episode each, printed from
finals/reel/?print=1, key at finals/reel/?key=1, data finals/reel/data.js `FINALS.ep0N`),
ELD 103 `landlady` (finals/landlady/data.js `FINAL103`) and `tym` (finals/landlady/part2/data.js).
Points follow the digital finals: Part "mem" 1 each, "find" 2 each, "order" 5, "cmp" 1 per cell
the student fills, "write" EP.wpts (4 for reels). Score shown on the gradebook's 0–4.5 bands.

## Steps
1. Render every page: `pdftoppm -r 110 -jpeg scan.pdf /tmp/pg` and look at each one.
2. For each page decide: test (by layout/title), which page of that test, student name
   (front OR back — scans are double-sided; a page with no name goes with the nearest named
   page of the same test), period (written, else roster, else the neighbours in the scan →
   `period_guessed: true`), rotation.
3. Match the name to roster.json. Unsure → best guess, `name_conf: "guess"`, and a
   `name_box` around the written name so Toby can confirm it on the Confirm names tab.
4. Grade each question into `items` (one per question):
   `{id:"mem.0", label:"Part 1 · Q1", max:1, pts:1, mark:"ok"|"half"|"no"|"flag",
     page:0, y:0.31, x:0.01, said:"what the student wrote",
     checks:[{s:"past", ok:false, ev:"he look", fix:"he looked"}], flag:"can't read"}`
   `page` = index inside this student's pages, `y`/`x` = where the ✓/✗ goes (fractions).
   Unreadable or nonsense → `mark:"flag"`, best-guess pts, and `flag` text.
5. Record a `check` for EVERY chance a student had to show a skill — right ones too
   (`ok:true`) — so the skills summary can say "27 of 29". Skill keys (scans/pt.js PT.SKILLS):
   cap, period, complete, past, hashave, agree, detail, len7, spell, ff, andbut, although,
   because, answer, text. Written answers: one cap/period/complete check per sentence,
   len7 per sentence, detail when an adjective/detail was possible.
6. `notes`: one short note per wrong or partial answer saying what to do differently,
   placed beside it: `{page:0, x:0.62, y:0.30, text:"Past tense: find → found.", by:"claude"}`.
   Plain words for ELD 101. Never say "Language Launch".
7. Write grading.json and run `python3 build.py grading.json out/ [roster.json]`.
   Send Toby `<batch>-sorted.pdf` and `<batch>-results.json`, plus a short list of flags.

Questions later ("errors for Bao", "errors period 1", "errors ELD 103"): ask Toby for the
**All results for Claude** file from the Import tab (it carries his edits) and answer from it.

## Notes from the first batch (Dec 16, phone photos, Genius Scan)
- Blank backs are left out (not in any student's `src`). Landscape photos need `rotate` 90 or 270 —
  check every page upright before building.
- A page with no name and no period (e.g. TYM page 5) goes with the same student's pages before/after it
  in the scan when the handwriting matches; add a `flags` line saying so.
- Paper TYM test = pages 4–6 (pages 1–3 are the reference sheet, not handed in). Points: mem 7×1,
  find 4×2 (1 for the ¶, 1 for the answer), order 5, cmp 10 (2 boxes pre-filled), write 6 → 36.
  ¶ keys (reference sheet numbering): Q1 wash your face ¶6 (¶3, ¶4 also say it) · Q2 blue suede shoes ¶7 ·
  Q3 ¶8 (¶9 also) · Q4 ¶12. Order key: strap 1, drags home 2, washes face 3, dinner 4, ten dollars 5.
- Paper Reel test = pages 1 (story) – 3. Points: mem 3, find 3×2, order 5, cmp (cells minus pre-filled), write 4.
  Accept a different ¶ when it really supports the answer (Reel 5 Q2 ¶1 "hallway is very loud" is fine).
- Order: grade slot by slot like the digital final; say in the note that 1 = what happens first.

## Importing without Toby (since Dec 16): Claude's workspace can reach Supabase
`python3 scans/tools/import.py <batch>-results.json <batch>-sorted.pdf` renders, uploads and upserts,
matching names to `students` (one row per canonical username via student_aliases). Rows go in with
`shared=false`; Toby shares them after review. Unmatched/guessed names show on the Confirm names tab.
Students with two accounts (e.g. Eliezer Mendez) need Toby's pick.
