# JEE Main practice test platform — build notes

Live: https://vishnumoyal14.github.io/jee-main-practice-tests/
Repo: https://github.com/vishnumoyal14/jee-main-practice-tests (public, GitHub Pages, main / root)

## Files (flat, repo root)
- `shell.html` — page shell with the placeholders /*CSS*/ /*QUESTIONS*/ /*CORE*/ /*UI1*/ /*UI2*/ /*UI3*/
- `style.css` — all styles, including the NTA-style CBT screen
- `core.js` — chapters, storage, question selection, scoring (no DOM)
- `ui1.js` — setup screen and test creation
- `ui2.js` — result, solutions, history, manual NTA entries, event wiring, boot
- `ui3.js` — NTA-style CBT screen, instructions page, question paper, submit summary
- `questions.js` — the whole question bank (312 questions), appended per block
- `build.py` — inlines everything into `index.html` (single file, no external requests)
- `verify.js` — schema check plus independent recomputation of every numerical answer
- `index.html` — the built page; this is what GitHub Pages serves

## Rebuild and check
    python3 build.py && node verify.js

No dependencies beyond python3 and node. A fresh clone rebuilds byte-identically.

## Deploy
Edit the source files, run `python3 build.py`, then upload the regenerated `index.html` to the repo's
upload page and commit. GitHub Pages rebuilds in about a minute.

## Question schema
    {id, ch, type:'mcq'|'num', lvl, q, o:[4 options], a:index, sol}          // mcq
    {id, ch, type:'num', lvl, q, ans:number, tol:0.01, sol}                  // numerical
`ch` must be one of the ids in `core.js` CHAPTERS. HTML entities and <sup>/<sub> are allowed in text.

## Adding chapters / questions later
Add the chapter to CHAPTERS in `core.js`, add questions with its id, rebuild. Portal/PW questions can be
dropped into the same files; the app labels every question "written & checked", so change that badge text
in ui1/ui2 if institute-verified questions are added.

## State
All progress is in localStorage key `jeeTestPlatform.v1` = {attempts, seen, inProgress}. No server.

## Bank size (2026-12-24)
312 questions, 12 per chapter across all 26 chapters. 146 of them are numerical and are all
recomputed by verify.js. Question files: questions_p1/p2 (physics), questions_c (chemistry),
questions_m1/m2/m3 (maths) are the original 6 per chapter; questions_extra1..5 hold the second 6.

## Manual (NTA app) entries — 2026-12-24
Attempts taken in NTA's ExamPrepKaro are logged by hand: `{manual:true, chapterIds:[ch], count, result:{..., rows:[], byChapter:{ch:{...}}}}`.
No rows, so no per-question time or solutions; marks = correct*4 - wrong*1, max = attempted*4.
`Core.aggregate` reads `result.byChapter` (not rows) so manual entries count in chapter accuracy.
History marks them with an amber NTA badge; the result header shows "NTA app, haath se daala" vs "is app me diya".
Setup screen links to https://examprepkaro.nta.gov.in/ (plain link, no per-chapter deep links).

## NTA-style CBT screen — 2026-12-24
ui3.js holds the test view: candidate strip (name + our own test id, not a roll number), subject tabs
(Physics/Chemistry/Mathematics, built from the chapters in the paper), timer h:mm:ss, Question Paper and
Instructions buttons, palette with the five real states and per-section counts, footer bar
(Save & Next, Clear Response, Mark for Review & Next, Previous), Submit under the palette.
Real NTA semantics: choosing an option does NOT save it; Save & Next saves; palette jump does not save;
Save & Next on the last question of a section opens the next section. Provisional choice is kept in
item.sel so the option stays highlighted, but grading uses item.answer.
Colours: answered #2FAF00, not answered #E24401, not visited #E3E3E3, marked #6B41AE circle,
answered+marked purple with green tick. Instructions page gates the paper behind an agree checkbox.
Source for behaviour: NTA's own CBT document (nta.ac.in/Download/AboutCBT.pdf), not copied visuals.
