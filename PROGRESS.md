# PROGRESS — Business Travel CO2 Calculator

> Claude Code: read this file at the start of every session, before touching
> anything. Update it at every save point. Replace content — do not append.
> History lives in git.

**Session:** 1
**Last updated:** 2026-12-16 — by Claude Code, session 1
**Live URL:** none yet [Rule: fill in after the first successful deploy]
**First deploy:** not yet [Rule: the date the first pull request was merged with all
builder checks passing; a record only]
**Stage:** business logic (Tier 1: no database in this version) [Rule: advance it when
that stage's items are absorbed into Current state. The stage is decided by what
exists, never by a week or a version number.]

## Plan for this session
Session 1, lane: fix (build v1.0 as specced). Approved by the builder 2026-12-16.
1. First Session Setup: docs/ moves, netlify.toml (publish site/), GitHub setting.
2. site/factors.js: the five modes, factors, unit basis, source name and year.
3. Calculator page (index.html, styles.css, app.js): form with validation, list
   with edit and remove, total, source line, notes, SustainOS light look.
4. CSV export in the browser. 5. Run D1–D11, D13 and S1 where visible; verifier.
6. Netlify connect, draft pull request, builder rows D12, S1–S4, ready, merge.
[Rule: Claude Code opens in plan mode, states the lane (fix / change),
proposes the plan, and writes the approved plan here (3–8 lines: what changes, in
what order, which rows of docs/checks.md prove it). Replaced each session. A change
whose spec version has not moved is not planned here; it goes to the Tool Architect.]

## Current state
Nothing built yet. Documents in docs/ (intent.md, product-spec.md, checks.md);
netlify.toml publishes site/. Root: CLAUDE.md, PROGRESS.md, README.md,
OWNER-CARD.md, .claude/settings.json.
[Rule: this section describes what exists and works right now — never what is
planned. Completed checklist items get absorbed here in compressed form.]

## Last session
None — the first build session has not happened yet.
[Rule: 3–5 lines maximum. Replace each session — what was built, changed, or fixed.]

## Remaining work
- [ ] Session 1, before any build work: the builder ticks Automatically delete head
      branches in the repo's Settings → General and says done
- [ ] Build Calculator (the only page) — the factors file, the add-trip form, the
      trip list with edit and remove, the total, the source line and notes — then
      run its rows in docs/checks.md and the verifier
- [ ] Wire CSV export: Download CSV builds the file in the browser with every trip,
      the factor used, the total and the source line — then run its rows
- [ ] Checks pass for this stage — every row in docs/checks.md for the stage shows a
      pass dated today; the verifier's report pasted under Check results
- [ ] First build only, before the pull request: the builder connects the repo to a
      Netlify site (Add new project → Import an existing project → GitHub → this
      repo; Branch to deploy: main) and sends the site address
- [ ] Push the branch and confirm it reached GitHub; open the pull request as a
      draft (or give the builder the prefilled compare link) and give the builder
      its link
- [ ] Builder checks: on request, the builder rows of docs/checks.md as a numbered
      list of actions; record the results; fix failures in this session
- [ ] When the builder's rows pass: Claude Code marks the pull request ready for
      review. Never before.
- [ ] Builder: merge the pull request (GitHub deletes the branch for you) → main
      deploys. Claude Code never merges. Claude Code checks the live site (or the
      builder confirms it loads). This session is then done.
[Rule: completed items leave this list and are absorbed into Current state. This
list only shrinks.]

## Check results
None yet. [Rule: the verifier's report per phase and per branch, with the date: one
line per row, PASS or FAIL, and the builder's rows as performed. Kept, never cleared;
the handover package copies it. A FAIL is fixed in the tool and re-run, never edited
away.]

## Build decisions
- The page lives in site/ and netlify.toml publishes only that folder, so the
  documents at the repo root are not served (Project Governor, pre-build).
[Rule: one line per decision made during the build that is not in the spec — prompt
structures, field formats, naming choices, library picks. Future sessions depend on
these to stay consistent.]

## Known issues
- The five factor values are as supplied by the builder; check D12 (builder) compares
  them with the published 2026 tables.
- Owner and backup owner are the same person (Zyad Hatquai), as the builder chose.
[Rule: bugs, edge cases, and deferred fixes. One line each. Remove when resolved.]

## Backlog
- Database holding the factors and the trips, each trip keeping its factor — v2.0
- Trips kept after the tab closes; a year-long record — v2.0, with the database
- Login for the builder only — v2.0, required by the database
- Factor table editable without a code change — v2.0
- Return-trip toggle — not needed; the way back is its own trip
- Automatic distance lookup — not needed to validate the tool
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
