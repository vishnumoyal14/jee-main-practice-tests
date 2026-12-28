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

## v2 — dashboard, analysis, drill (2026-12-28)

New screens: **home** (dashboard), **chapter** (one chapter), **analyse** (wajah tagging).
Existing setup / instructions / CBT / result / review / history screens are unchanged in behaviour.

Files added or changed:
- `ui4.js` (new) — dashboard, chapter view, mistake tagging, next-step panel, drill start, nav paint. Loads last and calls `render()`.
- `core.js` — added `analyse`, `chapterStats`, `overallCauses`, `nextSteps`, `suggestCause`, `lostOf`, `streak`, `CAUSES`, storage v2 + v1 migration.
- `ui1.js` — default view `home`; `U.startTest(opts)` takes `{mode:'drill'}` (drill skips the instructions gate); `U.plain()` decodes question HTML to text.
- `ui2.js` — result screen inserts the analysis card and the next-step card, chapter table gains a "Gaye" column, review shows each wrong answer's wajah, `U.chart` exposed, trailing `render()` moved to ui4.
- `ui3.js` — question-paper modal now uses `U.plain` so `&times;`/`<sup>` don't leak as raw entities.
- `style.css` — dashboard/analysis/tag styles; CBT palette now collapses to one column at 900px instead of 740px (the 8-column palette used to overflow on tablets 741–820px wide).

### Analysis model (the numbers that must add up)
For every question, potential marks = 4.
- correct: earned 4, lost 0
- wrong: earned −1, lost 5 (4 not earned + 1 penalty)
- skipped: earned 0, lost 4

So **marks + total lost = max marks**, always. `Core.analyse(result).balanced` asserts this; `analyse()` also returns `byCause` and `byChapter` buckets, and the cause buckets sum to `totalLost`.

Causes: `silly` (galti se), `concept`, `formula`, `time`, `risk` (skipped on purpose). On submit every wrong/skipped row gets a first-pass cause from `Core.suggestCause` (fast wrong → silly, very slow → time, unvisited → concept). He can re-tag on the analyse screen or from Review; re-tagging only moves marks between causes, never changes the total.

Manual NTA entries have no rows; their loss is derived from `result.byChapter` (`total*4 − marks`), which matches the same identity (5 per wrong + 4 per skipped), and lands in the `untagged` bucket.

### Storage
`localStorage['jeeTestPlatform.v2']`. On first load, if v2 is missing, v1 (`jeeTestPlatform.v1`) is read once and written into v2, so existing history survives. Export/import still dumps/loads the whole db object.

### Next step
`Core.nextSteps(db, 3)` ranks chapters by marks lost (plus a bump for accuracy < 50% and for skips), takes the dominant cause per chapter, and writes the reason in plain Hinglish. Chapters never tested fill the remaining slots. No percentile, rank or score prediction anywhere — the result and dashboard say so in a footnote.

### Drill
One chapter, 10 questions (or 12 for the whole chapter), 1.2 min per question, straight into the CBT screen, `attempt.mode = 'drill'`, result tagged "Chapter drill" and analysed like any other attempt.
