# PROGRESS — Business Travel CO2 Calculator

> Claude Code: read this file at the start of every session, before touching
> anything. Update it at every save point. Replace content — do not append.
> History lives in git.

**Session:** 2
**Last updated:** 2026-12-16 — by Claude Code, session 2
**Live URL:** https://travel-co2-calculator.netlify.app/ [Rule: fill in after the first successful deploy]
**First deploy:** 2026-12-16 [Rule: the date the first pull request was merged with all
builder checks passing; a record only]
**Stage:** business logic (Tier 1: no database in this version) [Rule: advance it when
that stage's items are absorbed into Current state. The stage is decided by what
exists, never by a week or a version number.]

## Plan for this session
Session 2, lane: change (spec v1.1). Approved by the builder 2026-12-16.
1. factors.js: mark the two flight modes, name the comparison mode, hold the estimate note.
2. Return trip tick box (add form and edit), "Return" marker, kg doubled: D14, D15.
3. Train line on each flight row and the estimate note: D16–D19.
4. CSV `return` column after distance_km: D10, D20.
5. Re-run D1–D13 and S1; verifier; draft pull request; builder rows S1–S5.
[Rule: Claude Code opens in plan mode, states the lane (fix / change),
proposes the plan, and writes the approved plan here (3–8 lines: what changes, in
what order, which rows of docs/checks.md prove it). Replaced each session. A change
whose spec version has not moved is not planned here; it goes to the Tool Architect.]

## Current state
Calculator page built in site/ (factors.js, index.html, styles.css, app.js): add,
edit, remove, total, CSV download, source line and notes, SustainOS light look;
works on a phone. v1.1 on this branch: Return trip tick box (add and edit, doubles kg,
"Return" tag), per-flight train comparison with the estimate note, `return` CSV column.
v1.0 is live. Documents in docs/ (intent.md, product-spec.md, checks.md);
netlify.toml publishes site/. Root: CLAUDE.md, PROGRESS.md, README.md,
OWNER-CARD.md, .claude/settings.json.
[Rule: this section describes what exists and works right now — never what is
planned. Completed checklist items get absorbed here in compressed form.]

## Last session
Session 2: spec v1.1 (Tool Architect, Iteration Mode) and Project Governor files;
built the return trip tick box, the per-flight train comparison and the CSV `return`
column; ran D1–D11, D13–D20, S1, S5 in headless Chromium (all pass).
[Rule: 3–5 lines maximum. Replace each session — what was built, changed, or fixed.]

## Remaining work
- [ ] Draft pull request; builder's rows (S1–S5) on the Deploy Preview; Claude Code
      marks it ready when they pass; the builder merges. Claude Code never merges
      (v1.1 revision)
[Rule: completed items leave this list and are absorbed into Current state. This
list only shrinks.]

## Check results
2026-12-16 Claude Code (headless Chromium): D1–D11, D13, S1 PASS; phone width
390 px has no sideways scroll; no storage used; no script errors.
2026-12-16 verifier (fresh context, headless Chromium): D1–D11, D13, S1 PASS; no key
values in the repo; no browser storage, no fetch/XHR; the only outside requests are
GETs for the Poppins font from Google. Verdict: ready for the builder's checks.
2026-12-16 builder (Deploy Preview): D12, S1, S2, S3, S4 PASS ("all pass").
2026-12-16 Claude Code, v1.1 (headless Chromium): D1–D11, D13–D20, S1, S5 PASS; phone
390 px no sideways scroll; no storage; no script errors; only requests are Poppins.
2026-12-16 verifier, v1.1 (fresh context, headless Chromium): D1–D11, D13–D20, S1 PASS;
S5 seen as expected (builder's row); no key values; no storage; no fetch/XHR; only
Poppins GETs. Verdict: ready for the builder's checks (S1–S5).
[Rule: the verifier's report per phase and per branch, with the date: one
line per row, PASS or FAIL, and the builder's rows as performed. Kept, never cleared;
the handover package copies it. A FAIL is fixed in the tool and re-run, never edited
away.]

## Build decisions
- Draft pull request opened: https://github.com/ZHatquai/travel-co2-calculator/pull/1
- v1.1 draft pull request opened: https://github.com/ZHatquai/travel-co2-calculator/pull/5
- Netlify site travel-co2-calculator connected by the builder, 2026-12-16.
- GitHub settings: on (builder, 2026-12-16) — Automatically delete head branches.
- Edit happens in place in the row (Save / Cancel), not in the add form.
- Scripts are classic (window.EMISSION_FACTORS), not ES modules, so the page also
  works when opened straight from disk. Poppins loads from Google Fonts; the CSV
  starts with a UTF-8 byte-order mark so Excel reads it correctly.
- factors.js marks flights with `flight: true` and names the comparison mode
  (`comparisonModeId: "train"`) and its note; app.js reads them, nothing hard-coded.
- The train line sits under the mode label in the flight's row; the Return tag under
  the km.
- Spec v1.1 (2026-12-16): the return-trip toggle was promoted from the Backlog into
  Remaining Work (issue #2), together with the per-flight train comparison (issue #4).
- The page lives in site/ and netlify.toml publishes only that folder, so the
  documents at the repo root are not served (Project Governor, pre-build).
[Rule: one line per decision made during the build that is not in the spec — prompt
structures, field formats, naming choices, library picks. Future sessions depend on
these to stay consistent.]

## Known issues
- The Poppins font loads from Google Fonts, so each visitor's browser contacts Google
  (no trip data is sent). Self-hosting the font would remove that if it matters.
- Owner and backup owner are the same person (Zyad Hatquai), as the builder chose.
- Spec revised to v1.1 on 2026-12-16 — CLAUDE.md and docs/checks.md regenerated by
  Project Governor
[Rule: bugs, edge cases, and deferred fixes. One line each. Remove when resolved.]

## Backlog
- Database holding the factors and the trips, each trip keeping its factor — v2.0
- Trips kept after the tab closes; a year-long record — v2.0, with the database
- Login for the builder only — v2.0, required by the database
- Factor table editable without a code change — v2.0
- Automatic distance lookup, including through Google (issue #3) — needs a key, a
  server function and sending places to Google; a change of its own
- A summary line "if all flights were by train"; train figures in the CSV — builder
  chose not to, v1.1
- More travel modes (long-haul, bus, taxi, hotel nights) — only five modes in v1
- Handover: the Netlify site is on the builder's own account; how to retire it
  (delete the site in Netlify, archive the repo)
[Rule: deferred and approved items live here, nowhere else. When a new stage starts
or the spec is revised, review this list: an item now in scope is promoted into
Remaining work and removed from here, with a Build decisions line saying so.
Nothing here is built without being promoted.]

## Notes for next session
None.
[Rule: Claude Code writes here at a pause (where it stopped, the next steps in order,
whose each is); the builder may write here between sessions. Claude Code reads these
aloud at session start, acts on them, then clears this section. Never write here, or
anywhere in this file, that the branch is merged or not merged.]
