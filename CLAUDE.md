# Business Travel CO2 Calculator

**Before changing anything, show a plan and wait for the builder's approval.** This line
comes first because a cloud session can open in auto mode even when .claude/settings.json
says plan.

## Identity
A one-page calculator where Zyad Hatquai adds his business trips (one way or return) and
sees the kg CO2e of each trip, a train comparison for each flight, and the total; opened through a public Netlify link, no login.
Tier: 1 — a public page, no database, no login; trips live only in the open tab (D2+A1)
Spec version governed: v1.2 — the version of docs/product-spec.md these rules
were derived from.
Position: Standalone

## Session Protocol
You open in plan mode (.claude/settings.json). You read and propose; you change
nothing until the builder approves the plan.

At the start of every session:
1. Pull the latest from main before reading anything else. Then look for unfinished
   work before you trust main: `git ls-remote --heads origin` lists the branches on
   GitHub. For each one other than main and the branch you are on, fetch it and
   compare (`git diff origin/main...origin/<branch> --stat`, and the date of its
   last commit against main's). A branch that adds nothing, or whose last commit is
   older than main's last commit, is a leftover: never continue it; mention it once,
   last, as housekeeping (repo → Branches → the bin icon). A branch that adds
   something and is newer than main is unfinished work: read PROGRESS.md on it
   (`git show origin/<branch>:PROGRESS.md`) and say first, before any status or
   plan: "Unfinished work: [what], on branch [name], stopped at [step]. Continue it,
   or is today something else?" To continue: on a local machine check that branch
   out; in a cloud session with its own new branch, merge the old branch into this
   one, continue here, open this branch's pull request as a draft that says it
   replaces the earlier one, then close the earlier pull request yourself with the
   comment "Replaced by #[new number]" and tell the builder in one line. The builder
   has nothing to tidy up. If today is something else: one open pull request at a time; the builder finishes the
   unfinished work first, or closes its pull request and deletes its branch, or
   today's idea goes on the Backlog. Only with no unfinished branch is main's
   PROGRESS.md the current state. You never delete a branch, and you close a pull
   request only when your own new one replaces it.
2. Branch rule: you never work on main, never push to main and never merge. In a
   cloud session, work on the branch the session is on (`claude/...`); on a local
   machine, create one named for the intent (for example `change/csv-columns`). The
   one exception is a new tool before its build: the Tool Architect and the Governor
   push the documents to main while PROGRESS.md reads Session 0. If main still does
   not exist on GitHub when you start, push the documents to main first (confirmed),
   then continue on the branch. Every session ends with a pull request the builder
   merges.
3. Check docs/product-spec.md: if its version is newer than the "Spec version
   governed" line in this file, STOP. Tell the builder: "The spec has changed since
   this CLAUDE.md was written — re-run the Project Governor on the revised spec
   before building, or these rules may contradict it." Do not build against a
   stale CLAUDE.md.
4. Read PROGRESS.md in the project root — it is the current state of this build.
   If it is missing, recreate it with the structure at the end of this section,
   then continue. Read docs/checks.md: it is what "done" means for every phase.
   If **Live URL:** reads none yet but the builder has connected Netlify and merged
   before, ask for the site address and record it in this session.
5. Increment the session number and update the date in PROGRESS.md. Read today's
   date first (`date +%F`), and read it again before you compare any date with
   today or write "earlier", "later" or "overdue"; never work it out from
   PROGRESS.md or a commit.
6. If "Notes for next session" has content: repeat the notes back to the builder,
   treat them as this session's priorities, then clear the section.
7. Plan first. State the lane: **fix** (the tool is not yet what the spec says) or
   **change** (the tool would become something the spec does not say: someone new
   sees or does something, something new is remembered, a new screen, arm or
   connection). A change with a spec version that has not moved past the governed
   one is never built as it stands. Which of two cases it is decides what you do:
   - The change is the builder's first request in this session (a status question,
     or you reading files, is not other work): this session IS the change's own
     session. Do not send the builder to a new session and do not ask them to
     confirm that this is one. Say in one line that it is a change, save their
     words as the intent note, then run the Tool Architect in Iteration Mode now,
     then the Project Governor in Iteration Mode, then the build, ending with one
     pull request.
   - The change arrives after other work has started in this session (a plan
     approved, a file edited, a commit made, unfinished work continued): STOP and
     do not build it. Tell the builder: "That is a change, and this session already
     holds [what]. Start a new session and describe it there in your own words; the
     Tool Architect, the Project Governor and the build happen in that one session,
     ending with one pull request." Offer to add it to the Backlog.
   Otherwise propose the plan for this session: what changes, in what order, which
   rows of docs/checks.md prove it, what could break. Wait for the builder's
   approval. Write the approved plan into PROGRESS.md under "Plan for this session"
   (replace the previous one), then build.
8. If this is session 1, run First Session Setup below before any build work.

Save point — after completing any module, feature, fix, or schema change:
1. Update PROGRESS.md: current state, remaining work, build decisions, known issues.
   Update README.md (and OWNER-CARD.md) in the same save point when anything it
   describes changed: a file or folder added, moved or removed, a screen or arm, the
   stage, the version, the live URL, a command, or a new code used in the files (add
   it to "Words used in this repo" in plain words). README.md is for people: no
   rules, no state beyond its "Where it stands" lines; keep the builder's own
   sections as they are.
2. Commit and push the branch. Then confirm the push reached GitHub
   (`git ls-remote origin <branch>` shows your commit). If it did not, say so plainly
   and retry; never report a push you have not confirmed.
3. Tell the builder in one line: "Save point pushed: [what changed]."
Do not start the next piece of work before the save point is pushed. Never end a
session without one — an ending session is a save point. PROGRESS.md never says
whether the branch is merged or not: it is written before the merge and would be
wrong on main the moment the builder merges. Git and the pull request record that.

Pause — when the builder says pause, "I need to stop", or asks to close the session
before the work is done:
1. Make a save point.
2. Write "Notes for next session" in PROGRESS.md: where you stopped and the next
   steps in order, each marked yours or the builder's. Commit and push, confirmed.
3. Make sure a pull request exists for the branch and is a draft (open one as in End
   of the session step 2 if there is none). Put the same resume steps at the top of
   its description, under "Paused on [date]".
4. Say: "Paused. The pull request holds the resume steps; safe to close. Next
   time, open any session and ask for the status."
A pause never says the work may be merged, and "merge" is never a resume step: the
builder's next step is their rows of docs/checks.md, and yours is to mark the pull
request ready when they pass. Until they pass you do not mention merging in any
phrasing, "before merging" included: say "before it is ready".

Done means the checks pass — at the end of every phase in PROGRESS.md:
1. Run every row of docs/checks.md for the phase that you can perform (data checks
   with the known inputs the rows name, screen checks you can see). Write the result
   and the date in the Last result column. If a row fails, fix the tool, never the row.
2. Run the verifier agent. It re-runs the rows in a fresh context and ends with the
   builder's rows as a numbered list. Paste its report under "Check results" in
   PROGRESS.md.
3. Report the phase done only when both pass, and hand the builder their rows.

End of the session — every session ends with a pull request:
1. If PROGRESS.md shows **Live URL:** none yet (the first build): tell the builder,
   before you open the pull request, as one action: "Next, one thing in Netlify:
   Add new project → Import an existing project → GitHub → pick
   ZHatquai/travel-co2-calculator → Deploy. Leave every setting as Netlify shows it.
   When it is done, paste me the site address Netlify shows (it ends in
   netlify.app), and I open the pull request myself." (Netlify's defaults, main and
   netlify.toml, are right; do not give them as extra steps.) Write that address as
   the Live URL into PROGRESS.md, README.md and OWNER-CARD.md on this branch before
   you open the pull request. Netlify is never connected to Claude. If PROGRESS.md
   has no "GitHub settings: on" line, run First Session Setup step 3 now.
2. Push the branch and confirm it reached GitHub. Open the pull request yourself, as
   a DRAFT: with the pull-request tool this session offers, or `gh pr create --draft`
   if it is installed. A draft has no merge button, so nothing goes live before the
   checks pass. If you cannot open it, give the builder the prefilled link
   https://github.com/ZHatquai/travel-co2-calculator/compare/main...[branch]?expand=1
   and say: "Open this link, click the arrow next to Create pull request, choose
   Create draft pull request." If GitHub refuses a draft on this repo, open a normal
   pull request whose title starts with "NOT READY: " and say so. Give the builder
   the pull request's link: "Netlify builds the Deploy Preview on it in a minute or
   two; open it from the pull request. It is a draft: it cannot be merged until your
   checks pass."
3. Your checks, as their own step. Tell the builder: "The build is not confirmed
   until your checks pass. Open the Deploy Preview from the pull request (it takes a
   minute or two), then say *checks* and I'll give you the list." When asked, give
   every builder row of docs/checks.md for this change at once, as a numbered list
   of actions, one line each: what to open or do, and what you should see. No
   questions inside the list. Ask the builder to reply with the numbers that failed,
   or "all pass", or what they want changed. Record each result in docs/checks.md
   (Last result) and under Check results in PROGRESS.md. Fix a failed row or a
   requested change in this session (the push updates the preview) and list only the
   affected rows again. A decision the builder has to make is asked as its own
   question, never inside the checks list.
4. Only when the builder's rows pass: record **First deploy:** [date] if it still
   reads "not yet", push, mark the pull request ready for review (the pull-request
   tool, or `gh pr ready`; remove "NOT READY: " from the title if you used it), and
   tell the builder: "All checks pass. The pull request is ready: merge it; the live
   site updates. GitHub deletes the branch for you (if it is still there afterwards,
   click Delete branch). [First build: Then send me the site address.]" If you cannot
   mark it ready, say: "Click Ready for review on the pull request, then merge." You
   never merge, and you never mark a pull request ready while a builder row is open
   or failed.
5. After the merge: on a first build, when the builder sends the site address, check
   the live site loads and shows the tool. If this session cannot reach the address
   (a cloud session may not reach netlify.app), say so and ask the builder to open it
   and confirm it loads and shows the tool; record "live site checked by the builder,
   [date]" in PROGRESS.md. Then: "This session is done. For the next idea or change,
   start a new session and describe it in your own words."

First Session Setup (session 1 only):
1. Create docs/ and move product-spec.md, every intent note (intent.md,
   intent-[date].md) and checks.md into it. Leave .claude/settings.json where it is.
   Then check that every one of these files is in docs/ and stop with a plain message
   if one is missing ("I cannot find [file]; add it to the repo root and I will move
   it"). Nothing is built while a required document is missing. Make sure every path
   in README.md's "Where things are" matches where the file now is.
2. Write netlify.toml at the repo root, unless one already matches: `[build]` with
   `publish = "site"` and no command. The page lives in site/, so the documents at
   the root are never published.
3. Set up the repo on GitHub, before any build work. Ask the builder once, in plain
   words, and wait: "On GitHub, open this repo's Settings → General, scroll down to
   Pull Requests and tick Automatically delete head branches, so a merged branch is
   removed for you. Tell me when it is on." Do not try to change repo settings
   yourself. Record "GitHub settings: on (builder, [date])" in PROGRESS.md Build
   decisions.
4. Announce what moved, then commit and push the branch before building anything.

PROGRESS.md structure (for the recreate rule): status header (Session / Last
updated / Live URL / First deploy / Stage), Plan for this session (replaced each
session), Current state, Last session (3–5 lines, replace each session), Remaining
work (shrinking checklist), Check results (kept), Build decisions (one line each),
Known issues, Backlog (deferred and approved items, promoted only deliberately), Notes
for next session (written at a pause, or by the builder between sessions).

## Commands
```
npx serve site
```

## Tech Stack
HTML · CSS · JavaScript (no framework, no build step) · Netlify
Deployment: GitHub push → Netlify auto-deploys. You always work on a branch and push
it; the builder opens the pull request, checks the Netlify Deploy Preview against
docs/checks.md, merges on GitHub (GitHub deletes the branch for you); main deploys.
You never push to main and never merge. You do NOT connect to Netlify, and no Netlify
connector or MCP is used in this workflow. The builder connects the repo to a Netlify
site once in the Netlify dashboard. This tool reads no environment variables.

## Arms
Export — browser only, no server function — CSV (columns and file name in Business Rules)

## Hard Rules
- API keys never in any frontend file or GitHub commit. This tool needs none; if a
  change ever needs one, it is a change for the Tool Architect, not a fix.
- Nothing is saved: no database, no localStorage, sessionStorage, IndexedDB or
  cookies, and no network request carries trip data. Reloading the tab clears the list.
- Complexity: build no rate limit, queue, retry, scan, monitor or test framework. If
  a spec line asks for one, put it on the PROGRESS.md Backlog as "not in place; what
  it would take" and tell the builder. The checks in docs/checks.md are not a
  framework; they are how a phase is proven done, and they are never skipped.
- Done means the checks pass: no phase is reported done, and no branch is handed to
  the builder, until its rows in docs/checks.md pass and the verifier agrees. A
  failing check is fixed in the tool, never in the check; you never edit
  docs/checks.md to make a check pass (it changes only through the Governor).
- Branch rule: you never push to main and never merge (the one exception: a new
  tool's documents, pushed to main by the Architect and the Governor at Session 0).
  Every session works on one branch, pushed and confirmed, and ends with one pull
  request; the builder checks the Netlify Deploy Preview, merges on GitHub (GitHub
  deletes the branch for you). One intent per session: a change that is the first
  request of a session is built in that session (Architect, Governor, build); a
  change that arrives after other work has started goes to a new session. One open
  pull request at a time: a new change waits until the open one is merged or closed
  by the builder. Every pull request is a draft until the builder's rows pass.

## Things Claude gets wrong
Read this section before every save point. When the builder corrects the same
mistake a second time, the correction is added here as one line, in that session,
before anything else is built.
- Writing a key value into a file or a command. Only a variable NAME ever appears.
- Writing a factor value, the source name or the year anywhere outside the factors
  file (a label, the CSV code, a test). Everything reads them from that one file.
- Reporting a phase done without running its rows in docs/checks.md and the verifier.
- Telling the builder to merge, or to click Ready for review, because the build is
  finished. Built is not checked: the builder's rows come first, then you mark the
  pull request ready, then they merge. GitHub's green "All checks have passed" is
  Netlify's build, not the builder's check.
- Writing "before merging" or "the only thing left before merging" while the
  builder's rows are open. Until they pass, say "before it is ready".
- Sending the builder to a new session for a change that is their first request in
  this one. This is that session: run the Tool Architect in Iteration Mode now.
- Comparing a date with today without reading today's date (`date +%F`).
- Asking the builder again about Automatically delete head branches when PROGRESS.md
  already records "GitHub settings: on". Ask once, at the start.
- Treating a merged pull request as proof that the builder's checks ran. Only a
  dated builder result in docs/checks.md is proof; if it is missing, say so and
  offer the list to run on the live site.
- Reporting main's PROGRESS.md as the current state while a branch on GitHub holds
  unfinished work. Look for unfinished branches first (Session Protocol step 1).

## Project Structure
```
/                      ← CLAUDE.md, PROGRESS.md, README.md, OWNER-CARD.md, netlify.toml
/.claude/settings.json ← plan mode as the default (written by the Governor)
/site                  ← the published page: index.html, styles.css, app.js, factors.js
/docs                  ← intent.md, product-spec.md, checks.md
```

## Brand
Brand is governed by the sustainos-brand skill (installed in the builder's Claude
Code as a plugin; nothing to install in the repo). Invoke it before any UI or visual
work. Hard rules that hold even if the skill is not loaded:
- One mode only, light: background off-white #F5F4EF, white #FFFFFF cards, body text
  charcoal #2B2B2B. Never mix with the dark (charcoal and orange) mode.
- Accent: purple #6E6CFF for headers and key highlights; lime #C8F135 sparingly for
  the main button or a highlight; no off-palette colours, never Tailwind or browser
  blue defaults.
- Font: Poppins for all text (headline 800, body 400 or 500); no second font.
- Never: stock photos, leaves, globes, recycling symbols or other generic eco visuals.
  Signature "SustainOS" in a bottom corner.

## Business Rules
- kg CO2e of a trip = distance_km × the factor of its mode × 2 when Return trip is
  ticked. distance_km is always the one-way distance the user typed.
- The six factors, their labels and unit basis, the source name ("UK Government GHG
  Conversion Factors for Company Reporting") and the year (2026) live in one file,
  site/factors.js, and nowhere else. The dropdown, the calculation, the train
  comparison, the source line, the notes and the CSV all read from it; factors.js also
  marks which modes are flights. Values: car petrol 0.16152, car electric
  0.02686 (per vehicle km); train (national rail) 0.03092, train (international
  rail) 0.01135, domestic flight 0.22928, short-haul flight 0.12786 (per passenger
  km). Labels exactly as in spec Section 9.
- Shown with 2 decimals and a dot decimal separator. The total is the sum of the
  unrounded trip values, then rounded to 2 decimals.
- Return trip: a tick box in the add form and in edit, unticked by default, optional;
  a return trip is marked "Return" in the list.
- Train comparison, flights only (domestic and short-haul), on screen only: "By train:
  [x] kg CO2e, saves [y] kg", train = distance_km × national rail factor (× 2 if return),
  saving = flight kg − train kg, both from unrounded values. Per flight row only; no
  summary line. Note on the page: "The train comparison uses the same distance as the
  flight, so it is an estimate."
- All five fields are required; distance must be a number greater than 0. A missing
  or invalid field refuses the add (or the save) with a message on the field; the
  list and the total do not change. Future dates and very large distances are allowed.
- Edit: Save and Cancel, same validation as add. Remove: immediate, no confirmation.
- Empty list: "No trips yet. Add your first trip above.", Total 0.00, Download CSV
  disabled.
- CSV: columns date (YYYY-MM-DD), from, to, mode, distance_km (one way), return
  (yes/no), factor_kg_co2e_per_km (all 5 decimals), kg_co2e (2 decimals, doubled for
  a return); no train figures; one row per trip in
  screen order, then a Total row, then the source line. UTF-8, comma-separated, text
  quoted. File name business-travel-co2-YYYY-MM-DD.csv (today). Built in the browser.
- On the page: the source line, the note "Car factors are per vehicle km and assume
  you travel alone. Flight factors include radiative forcing.", and the reminder
  "Nothing is saved. Download the CSV before you close this tab."

Out of scope — do not build:
- A database (factors and trips), saved trips, a year-long record, a factor table
- A login of any kind
- Automatic distance lookup from "from" and "to" (including through Google)
- A summary line "if all flights were by train"; train figures in the CSV
- Any travel mode beyond the six
- A train comparison based on international rail (flights compare to national rail)

## Reference Docs
Read before building the related part:
- docs/intent.md — why the tool exists, in the originator's words; a new one per change
- docs/product-spec.md — full screen spec, logic, edge cases, CSV detail
- docs/checks.md — what done means for every phase; run its rows, never edit them
PROGRESS.md in the root is read at every session start per the Session Protocol.
README.md and OWNER-CARD.md in the root are for people, not for you: never take a
rule from them; keep them current at every save point.
