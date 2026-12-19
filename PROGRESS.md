# PROGRESS — Business Travel CO2 Calculator

> Claude Code: read this file at the start of every session, before touching
> anything. Update it at every save point. Replace content — do not append.
> History lives in git.

**Session:** 4
**Last updated:** 2026-12-19 — by Claude Code, session 4
**Live URL:** https://travel-co2-calculator.netlify.app/ [Rule: fill in after the first successful deploy]
**First deploy:** 2026-12-16 [Rule: the date the first pull request was merged with all
builder checks passing; a record only]
**Stage:** business logic (Tier 1: no database in this version) [Rule: advance it when
that stage's items are absorbed into Current state. The stage is decided by what
exists, never by a week or a version number.]

## Plan for this session
Session 3, lane: change (spec v1.2). Approved by the builder 2026-12-18.
1. factors.js: add "Train (international rail)", 0.01135 per passenger km, not a
   flight; the flight comparison stays on national rail: D11, D21–D23.
2. README: six factors.
3. Re-run D1–D23 and S1; verifier; draft pull request; builder rows D12, S1–S6.
[Rule: Claude Code opens in plan mode, states the lane (fix / change),
proposes the plan, and writes the approved plan here (3–8 lines: what changes, in
what order, which rows of docs/checks.md prove it). Replaced each session. A change
whose spec version has not moved is not planned here; it goes to the Tool Architect.]

## Current state
Calculator page built in site/ (factors.js, index.html, styles.css, app.js): add,
edit, remove, total, CSV download, source line and notes, SustainOS light look;
works on a phone. Return trip tick box (add and edit, doubles kg, "Return" tag),
per-flight train comparison (national rail) with the estimate note, `return` CSV
column. Six modes, international rail the sixth (spec v1.2). Documents in docs/ (intent.md, product-spec.md, checks.md);
netlify.toml publishes site/. Root: CLAUDE.md, PROGRESS.md, README.md,
OWNER-CARD.md, .claude/settings.json.
[Rule: this section describes what exists and works right now — never what is
planned. Completed checklist items get absorbed here in compressed form.]

## Last session
Session 3: spec v1.2 (Tool Architect, change mode) and Project Governor files for
international rail as a sixth mode (UK GHG 2026 full set, 0.01135); added it to
factors.js; ran D1–D23 and S1 in headless Chromium.
[Rule: 3–5 lines maximum. Replace each session — what was built, changed, or fixed.]

## Remaining work
- [ ] None for v1.2; next change from the Backlog in a new session.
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
2026-12-16 builder, v1.1 (Deploy Preview): S1, S2, S3, S4, S5 PASS ("all pass").
2026-12-18 Claude Code, v1.2 (headless Chromium): D1–D11, D13–D23, S1 PASS; dropdown lists six
modes; phone 390 px no sideways scroll; no storage; no script errors.
2026-12-18 verifier, v1.2 (fresh context, headless Chromium): D1–D11, D13–D23, S1 PASS;
no key values; no storage, fetch, XHR or beacon; only Poppins GETs. Noted: the 2.0
file check does not pass (1.x format, on the Backlog). Verdict: ready for the
builder's checks (D12, S1–S6).
2026-12-18 builder, v1.2 (Deploy Preview): D12, S1, S2, S3, S4, S5, S6 PASS ("pass").
[Rule: the verifier's report per phase and per branch, with the date: one
line per row, PASS or FAIL, and the builder's rows as performed. Kept, never cleared;
the handover package copies it. A FAIL is fixed in the tool and re-run, never edited
away.]

## Build decisions
- Plugin 2.0 move: not today (2026-12-19); asked again at the next session start.
- Draft pull request opened: https://github.com/ZHatquai/travel-co2-calculator/pull/1
- v1.1 draft pull request opened: https://github.com/ZHatquai/travel-co2-calculator/pull/5
- v1.2 draft pull request opened: https://github.com/ZHatquai/travel-co2-calculator/pull/6
- Spec v1.2 (2026-12-18): international rail added as the sixth mode, read from the
  published 2026 full set; the flight comparison stays on national rail (builder's choice).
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
- Spec revised to v1.2 on 2026-12-18 — CLAUDE.md and docs/checks.md updated by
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
- More travel modes (long-haul, bus, coach, taxi, light rail, hotel nights) — six modes
  as of v1.2
- Move the repo to the AILab 2.0 file format (rules in .claude/rules/, 2.0 spec and
  check ids) — its own lap; the 2.0 design check flags the 1.x format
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
