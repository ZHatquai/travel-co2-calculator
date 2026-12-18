# Product Spec — Business Travel CO2 Calculator

**Version:** 1.2
**Date:** 18 December 2026
**Author:** Zyad Hatquai
**Status:** Confirmed
> The Tool Architect sets this to **Confirmed** when the builder confirms the Phase 10 summary. The Project Governor will not accept a spec in any other status.

---

## Section 1 — Tool Summary

**Tool name:** Business Travel CO2 Calculator

**What it does:** A one-page calculator. The user adds business trips (date, from, to, travel mode, distance in km, and whether it is a return trip), sees the kg CO2e of each trip and the running total of all trips, sees for each flight what the same trip would emit by train, can edit or remove any trip, and can download the list as a CSV. Nothing is saved.

**Who uses it:** Zyad Hatquai, alone, for his own business travel. Opened through the public Netlify link; no login.

**Why it exists:** To get a correct, source-backed CO2e figure for business trips in seconds, using one fixed set of official emission factors (UK Government GHG Conversion Factors 2026) instead of ad hoc spreadsheet maths.

**Build status:** Iteration — previous version was v1.1 (live since 16 December 2026); this build adds international rail as a sixth travel mode. Tier, access model, repo and Netlify site are unchanged.

---

## Section 2 — Classification

This section defines the architecture of the tool. Every downstream decision follows from this.

### Data Model

**Decision:** D2

| Label | What it means | This tool? |
|-------|--------------|-----------|
| D1 — Hardcoded | All data is written into the code by the developer. Users cannot input anything that persists. The tool displays what the developer put in. | No (the factors are hardcoded, but the user enters trips) |
| D2 — Session | Data enters the tool during use and disappears when the tab closes. No database. Covers both uploaded files and form inputs. | Yes |
| D3 — Persisted | Data is written to a database and survives after the session ends. Supabase is required. | No (planned for v2, see Section 12) |

**Reason:** The user types trips into the page; they live only in the open tab and are gone when it is closed or reloaded. The factors are fixed in one file in the code.

**D3 is triggered if any of the following are true — check all that apply:**
- [ ] Data must be retrievable after the session ends
- [ ] Multiple sessions contribute to the same dataset
- [ ] An audit trail or history is needed
- [ ] Data submitted by one person must be visible to another
- [ ] Results must be accessible via a URL after the session ends
- [ ] Files uploaded by users must be stored and retrievable later

None apply in v1. The builder wants saved trips, a year-long record and factors in a database table; these were consciously moved to v2 (Section 12), because a database holding his travel history needs a login.

---

### Access Model

**Decision:** A1

| Label | What it means | This tool? |
|-------|--------------|-----------|
| A1 — Public | Anyone with the URL can use it. No login, no account required. | Yes |
| A2 — Authentication | Users must log in. All logged-in users see the same thing and have the same permissions. | No (planned for v2) |
| A3 — Authorization | Users must log in and have different roles. | No |

**Reason:** Nothing is stored, so there is nothing to protect: anyone opening the link sees an empty calculator, and their entries stay in their own browser tab.

> **Promotion rule:** Auth requires a database. If the access model is A2 or A3, the data model is D3. Not relevant to v1.

---

### If Access Model is A2 — complete both questions

Not applicable (A1).

---

### If Access Model is A3 — define all roles

Not applicable (A1).

---

### Tier

**Tier:** 1

| Tier | D+A combination | Stack | Deployment |
|------|----------------|-------|------------|
| 1 | D1+A1 or D2+A1 | Netlify only | Netlify |
| 2 | D3+A1 | Netlify + Supabase (no auth) | Netlify |
| 3 | D3+A2 or D3+A3 | Netlify + Supabase (auth + RLS) | Netlify |

This tool is D2+A1, so Tier 1: Netlify only, no database, no login.

---

### Standalone or Stack

**This tool is:** Standalone. It does not share a database with any other tool (it has none).

---

## Section 3 — Arms

Arms are capabilities added to the tool. They do not change the tier.

---

### AI API Arm

**Active:** No

---

### Export Arm

**Active:** Yes

| Detail | Answer |
|--------|--------|
| Format | CSV |
| What is exported | One row per trip, in the order shown on screen, with the columns: `date` (YYYY-MM-DD), `from`, `to`, `mode` (the label from the factors file), `distance_km` (the one-way distance as typed), `return` (`yes` or `no`), `factor_kg_co2e_per_km` (the exact factor used, all 5 decimals), `kg_co2e` (rounded to 2 decimals; doubled for a return trip). The train comparison is NOT exported: the CSV is the reported footprint only. After the trip rows: one `Total` row with the total kg CO2e (2 decimals) in the `kg_co2e` column, then one line naming the source: "Emission factors: UK Government GHG Conversion Factors for Company Reporting, 2026". File name: `business-travel-co2-YYYY-MM-DD.csv` (today's date). Comma-separated, UTF-8, text fields quoted so that commas in place names do not break columns. Generated in the browser; nothing is sent anywhere. The button is disabled while the list is empty. |
| PDF design intent | Not applicable (CSV only). |

---

### Email Arm

**Active:** No

---

### Scheduled Automation Arm

**Active:** No

---

### Public-tool protections (A1 with a form, an AI arm or an email arm)

| Detail | Answer |
|--------|--------|
| Protections | Not applicable. The form never sends anything to a server: there is no submit function, no database and no write. Everything stays in the visitor's own browser tab. |
| Bot check | Not applicable. There is nothing a bot could write to. |

---

## Section 4 — Stack and Deployment

### All Tiers

| Detail | Answer |
|--------|--------|
| Frontend framework | HTML/CSS/JS: one page, plain HTML, CSS and JavaScript, no build step and no framework. The factors live in one separate JavaScript file (for example `factors.js`) that the page imports. |
| Deployment target | Netlify |
| Deployment | GitHub push → Netlify auto-deploy. **Always a branch, one per session (one intent):** Claude Code works on the session's branch and pushes it; it never pushes to main or merges (the one exception: a new tool's documents, pushed to main by the Architect and the Governor before the build). The session ends with a pull request; Netlify builds a Deploy Preview of it (`deploy-preview-[n]--[site].netlify.app`, linked from the pull request); the builder does their checks there, merges on GitHub (GitHub deletes the branch for you); main deploys. On the first build the builder connects the repo to a Netlify site once, when the first pull request is open (Branch to deploy: main; no build command; publish directory: the folder holding `index.html`). Netlify is NOT connected to Claude: no Netlify connector or MCP is used or needed. |
| Supabase ↔ Netlify connection (Tier 2/3) | Not applicable (Tier 1). |
| Platform owner | Zyad Hatquai, on his own Netlify account. |

**GitHub — pre-build requirement for all Tier 1, 2, and 3 tools:**
The repo exists: `ZHatquai/travel-co2-calculator`. The Tool Architect and the Project Governor run in Claude Code inside it and write their files at the repo root (intent.md, product-spec.md, CLAUDE.md, PROGRESS.md, checks.md, .claude/settings.json). In its first build session Claude Code moves every document into docs/ and checks that each one is there before building. Claude Code commits regularly, always on the session's branch; every session ends with one pull request. It does not create or configure the repo.

---

### CONDITIONAL: Supabase project — only complete if Tier 2 or Tier 3

Not applicable (Tier 1). v2 will add a Supabase project; it is specced then.

---

### CONDITIONAL: Only complete if this tool is part of a stack

Not applicable (standalone).

---

## Section 5 — Data Architecture

### CONDITIONAL: Only complete if Data Model is D3

Not applicable (D2). For the record, the data the page holds while open:

| Field name | Plain language label | Data type | Who provides it | Required? |
|-----------|---------------------|-----------|----------------|-----------|
| date | Trip date | Date | User | Yes |
| from | From (place) | Free text | User | Yes |
| to | To (place) | Free text | User | Yes |
| mode | Travel mode, one of the six in Section 9 | Choice | User | Yes |
| distance_km | Distance in km, one way | Number, greater than 0, decimals allowed | User | Yes |
| return | Return trip (there and back) | Tick box, unticked by default | User | No (unticked = one way) |
| kg_co2e | kg CO2e of the trip | Number | Calculated | Automatic |
| train_kg_co2e, saving_kg_co2e | The same trip by train, and the saving (flights only, shown on screen, not exported) | Number | Calculated | Automatic |

---

## Section 6 — Access and Permissions

### CONDITIONAL: Only complete if Access Model is A2 or A3

Not applicable (A1). v2 adds a login for Zyad only; it is specced then.

---

## Section 7 — GDPR

Not applicable: this is not a D3 tool. The page stores nothing and sends nothing; trips exist only in the visitor's own browser tab. v2 (a database holding Zyad's own travel history) gets its GDPR outcome in the v2 interview.

---

## Section 8 — Screen and UI Structure

One view.

### Calculator (the only page)

- **Purpose:** Add business trips and see their CO2e and the total.
- **What is visible:**
  - Heading: "Business Travel CO2 Calculator" and one line saying what it does.
  - Add-trip form: Date (date picker), From (text), To (text), Mode (dropdown with the six modes, labels from the factors file), Distance in km (number, one way), a "Return trip" tick box (unticked by default), and an "Add trip" button.
  - Trip list (a table): date, from → to, mode, distance in km (one way), a "Return" marker on return trips, kg CO2e (2 decimals), and per row an Edit and a Remove button. On every domestic or short-haul flight row, one extra line: "By train: [x] kg CO2e, saves [y] kg". No comparison on car or train rows (national or international rail), and no summary line for all flights. Empty state: "No trips yet. Add your first trip above."
  - Total: "Total: [x] kg CO2e" across all trips, visibly larger than the rows; shows 0.00 when the list is empty.
  - "Download CSV" button, disabled while the list is empty.
  - Source line under the results: "Emission factors: UK Government GHG Conversion Factors for Company Reporting, 2026", read from the factors file.
  - A short note: "Car factors are per vehicle km and assume you travel alone. Flight factors include radiative forcing." Also read from or kept next to the factors file.
  - A reminder: "Nothing is saved. Download the CSV before you close this tab."
  - A note on the train comparison: "The train comparison uses the same distance as the flight, so it is an estimate." Shown with the other notes.
- **User actions:**
  - Add a trip: all five fields are required and the distance must be greater than 0; the Return trip tick box is optional. If a field is missing or invalid, the trip is not added and the field shows a short message. After adding, the form clears (the date may stay for the next trip).
  - Edit a trip: the row's fields become editable in place (or the trip loads back into the form; Claude Code proposes one in its plan), with Save and Cancel; the Return trip tick box is editable too. The same validation as adding applies. Save recalculates the row, its train comparison and the total.
  - Remove a trip: removes the row immediately, no confirmation step; the total updates.
  - Download CSV: downloads the file described in Section 3.
- **What happens next:** Everything stays on the page. Reloading or closing the tab clears the list.

The page works on a phone as well as a desktop.

---

## Section 9 — Logic and Calculations

**What is calculated or scored:** The kg CO2e of each trip and the total of all trips.

**Inputs:** Mode and distance in km of each trip.

**Formula or rules:**

kg CO2e of a trip = distance_km × factor for its mode × 2 if it is a return trip (× 1 if not).

Total = sum of the unrounded kg CO2e of every trip, then rounded to 2 decimals for display.

Train comparison (domestic and short-haul flights only, on screen only): train kg CO2e = distance_km × the national rail factor × 2 if return; saving = the flight's kg CO2e − train kg CO2e. Both from unrounded values, then rounded to 2 decimals. The train factor is read from the factors file like every other factor; which modes are flights is marked in the factors file too.

Factors from the UK Government GHG Conversion Factors 2026 (the first five as supplied by the builder; International rail read on 18 December 2026 from the published full set, sheet "Business travel- land", Rail, International rail, kg CO2e per passenger.km):

| Mode (label on screen) | Factor (kg CO2e per km) | Unit basis |
|------|------------------------|-----------|
| Car, petrol (average car) | 0.16152 | per vehicle km |
| Car, electric (average battery electric car) | 0.02686 | per vehicle km |
| Train (national rail) | 0.03092 | per passenger km |
| Train (international rail) | 0.01135 | per passenger km |
| Domestic flight (average passenger, with radiative forcing) | 0.22928 | per passenger km |
| Short-haul flight (average passenger, with radiative forcing) | 0.12786 | per passenger km |

**The factors live in one place:** a single factors file holding, for each mode, its id, its label, its factor and its unit basis, plus the source name ("UK Government GHG Conversion Factors for Company Reporting") and the year (2026). The dropdown, the calculation, the train comparison, the source line and the CSV all read from this file. No factor value or source text appears anywhere else in the code. Changing a factor, or moving to next year's set, is a change to this one file only.

**Output:** A number in kg CO2e per trip and for the total, shown with 2 decimals and a dot as the decimal separator.

**Edge cases:**
- A missing field, a distance of 0, a negative distance or a non-number: the trip is not added (or the edit is not saved), with a message on the field.
- Very large distances (for example 20,000 km) are allowed; the page does not cap them.
- A date in the future is allowed (a planned trip).
- Removing the last trip shows the empty state and a total of 0.00.
- Ticking or unticking Return in an edit and saving recalculates the row, its train comparison and the total.
- The train comparison uses the flight distance as typed; real rail routes are usually longer, so the page says it is an estimate.

---

## Section 10 — Brand and Visual Direction

**Brand reference:** The SustainOS brand, from the `sustainos-brand` skill already installed in the builder's Claude Code. Claude Code loads that skill before building the page; no brand file needs to be added to the repo.

**Visual feel:** Clean and minimal, in the SustainOS colours, fonts and tone. The total is the most prominent number on the page.

**Reference or inspiration:** None beyond the brand skill.

---

## Section 11 — API and Credentials

This tool connects to no external service. It has no database, no AI, no email and no server function.

| Service | What it does in this tool | Key required | Where key is stored |
|---------|--------------------------|-------------|-------------------|
| Netlify | Hosts the static page | None | — |

> **Security rule — no exceptions:** No API key, token, password, or credential may appear in any HTML file, any JavaScript file, or any file committed to GitHub.

**Environment variable contract — the exact names Claude Code reads, never a value:**

None. This tool reads no environment variables.

**Credentials readiness:**

| Credential | Status | Where to get it |
|-----------|--------|----------------|
| Netlify account | Available (the builder's own) | netlify.com |

---

## Section 12 — Out of Scope — Phase 2

Claude Code will not build anything listed here.

| Deferred feature | Reason it is deferred |
|-----------------|----------------------|
| A database (Supabase) holding the factors and the trips, each trip keeping the factor it was calculated with | Planned as v2. A database holding the builder's travel history needs a login, which is more than can go live today. |
| Trips that are still there after closing the tab, and a year-long record of all trips | Planned as v2, with the database. |
| A login for the builder only | Planned as v2; required by the database (v2 is Tier 3: a login plus rules on who sees what). |
| Editing the factors without a code change (a factor table) | Planned as v2. In v1 a factor change is a change to the one factors file, through a pull request. |
| Automatic distance lookup from "from" and "to" | Not needed to validate the tool; the builder types the km. |
| More travel modes (long-haul flights, bus, coach, taxi, light rail, hotel nights, other) | Only the six modes in Section 9. |
| A train comparison based on international rail | Builder chose national rail for every flight's comparison (v1.2): the international rail factor is Eurostar-based and cleaner than most cross-border trains, so national rail keeps the saving conservative. |
| Automatic distance lookup through Google (issue #3) | Needs an API key, a server function and sending trip places to Google; a later change of its own. |
| A summary line "if all flights were by train" | Builder chose per-flight comparison only (v1.1). |
| Train comparison in the CSV | Builder chose to keep the CSV as the reported footprint only (v1.1). |

---

## Section 13 — Acceptance Criteria (the checks)

The Project Governor writes this section out as `docs/checks.md`. Claude Code runs its rows and the verifier agent re-runs them in a fresh context before any phase is reported done; the builder runs the rows marked "builder" on the Deploy Preview before merging. A failing check is fixed in the tool, never in the check. Tier 1 has no fixture files; the data checks are known inputs typed into the page (or passed to the calculation function).

**Data checks**

| # | Given (input or action) | Expected result | Performed by |
|---|---------------------------|-----------------|--------------|
| D1 | Trip: Car, petrol, 100 km | 16.15 kg CO2e | Claude Code, verifier |
| D2 | Trip: Car, electric, 80 km | 2.15 kg CO2e | Claude Code, verifier |
| D3 | Trip: Train, 250 km | 7.73 kg CO2e | Claude Code, verifier |
| D4 | Trip: Domestic flight, 500 km | 114.64 kg CO2e | Claude Code, verifier |
| D5 | Trip: Short-haul flight, 1,200 km | 153.43 kg CO2e | Claude Code, verifier |
| D6 | All five trips D1 to D5 in the list | Total shows 294.10 kg CO2e | Claude Code, verifier |
| D7 | Edit the D3 trip to 500 km and save | That row shows 15.46; the total shows 301.83 | Claude Code, verifier |
| D8 | From the D7 list, remove the D4 trip | The total shows 187.19; four rows remain | Claude Code, verifier |
| D9 | Try to add a trip with distance 0, with distance -5, and with the "To" field empty | Each is refused with a message on the field; the list and the total do not change | Claude Code, verifier |
| D10 | Download CSV with the five trips D1 to D5 | The file is named `business-travel-co2-[today].csv`; it has a header row, five trip rows with the factor used and kg CO2e, a Total row of 294.10 and the source line; a place name containing a comma stays in one column | Claude Code, verifier |
| D11 | Search the code for each of the six factor values and for "2026" | Each factor value and the source year appear only in the factors file | Claude Code, verifier |
| D12 | Compare the six factors in the factors file with the published UK Government GHG Conversion Factors 2026 tables | All six match the published values for the named categories | builder |
| D14 | Trip: Car, petrol, 100 km, Return ticked | 32.30 kg CO2e; the row is marked Return and shows 100 km | Claude Code, verifier |
| D15 | Trips D1 to D5 with D1 ticked as Return | Total shows 310.25 kg CO2e | Claude Code, verifier |
| D16 | Trip: Domestic flight, 500 km | The row shows "By train: 15.46 kg CO2e, saves 99.18 kg" | Claude Code, verifier |
| D17 | Trip: Short-haul flight, 1,200 km, Return ticked | 306.86 kg CO2e; "By train: 74.21 kg CO2e, saves 232.66 kg" | Claude Code, verifier |
| D18 | Trips Car petrol, Car electric and Train in the list | No train comparison line on any of them | Claude Code, verifier |
| D19 | Edit the D16 trip: tick Return and save | The row shows 229.28 and "By train: 30.92 kg CO2e, saves 198.36 kg"; the total updates by the same amount | Claude Code, verifier |
| D20 | Download CSV with trips D1 to D5, D1 ticked as Return | Header has `return` after `distance_km`; the D1 row has distance_km 100 (one way, as typed), return yes, kg_co2e 32.30; other rows return no; Total row 310.25; no train columns | Claude Code, verifier |
| D21 | Trip: Train (international rail), 1,000 km | 11.35 kg CO2e; no train comparison line on the row | Claude Code, verifier |
| D22 | Trip: Train (international rail), 1,000 km, Return ticked, added to trips D1 to D5 | The row shows 22.70 kg CO2e and is marked Return; the total shows 316.80 kg CO2e | Claude Code, verifier |
| D23 | Download CSV with trips D1 to D5 and the D21 trip | The D21 row has mode "Train (international rail)", factor_kg_co2e_per_km 0.01135, kg_co2e 11.35; Total row 305.45 | Claude Code, verifier |

**Screen checks**

| # | Screen | What must be true | Performed by |
|---|--------|-------------------|--------------|
| S1 | Calculator, empty | Heading, the form with five fields, the empty-state line, Total 0.00, Download CSV disabled, the source line naming the UK Government GHG Conversion Factors 2026, the car and flight note, the "nothing is saved" reminder | builder, verifier |
| S2 | Calculator, with trips | Each row shows date, from → to, mode, km, kg CO2e, Edit and Remove; the total is the most prominent number | builder |
| S3 | Calculator, on a phone | The form, the list and the total are usable without sideways scrolling | builder |
| S4 | Look | SustainOS colours, fonts and tone from the brand skill | builder |
| S5 | Calculator, return and flights | The form shows the Return trip tick box; a return trip is visibly marked; each flight row shows its train comparison line; the "same distance, an estimate" note is on the page; still usable on a phone | builder |
| S6 | Calculator, international rail | The Mode dropdown lists six modes, "Train (international rail)" among them; an international rail trip shows its kg CO2e and no "By train" line | builder |

**Refusal checks**

Not applicable: no login and no access matrix (A1, no database).

---

## Section 14 — Build Path

**This tool's tier:** Tier 1

---

### Pre-build steps — complete these before opening Claude Code

- [x] GitHub repo created by the builder: `ZHatquai/travel-co2-calculator`, open in Claude Code
- [x] The idea, in the builder's own words, saved as intent.md
- [x] Tool Architect — interview complete, this spec written to the repo root and confirmed by the builder
- [ ] Project Governor — CLAUDE.md, PROGRESS.md, checks.md and the `.claude/settings.json` settings file written to the repo from this spec
- [x] Brand: the `sustainos-brand` skill is installed in Claude Code (no file in the repo needed)
- [x] Claude Code's GitHub access works for this repo
- [ ] Type Start in the same session

---

### Tier 1 — build session

- [ ] In the same session: Claude Code runs First Session Setup (creates docs/, moves reference files) on the session's branch
- [ ] Claude Code reads product-spec.md, CLAUDE.md, PROGRESS.md and docs/checks.md, proposes the plan for the session; the builder approves; the plan goes into PROGRESS.md
- [ ] Claude Code builds the tool, runs the data and screen checks it can, pastes the results into PROGRESS.md, runs the verifier
- [ ] First build only: the builder connects the repo to a Netlify site (Branch to deploy: main), before the pull request
- [ ] Claude Code pushes the branch (confirmed on GitHub) and opens the pull request (or gives the prefilled compare link)
- [ ] The builder says *checks*; Claude Code lists the builder rows as a numbered list of actions; the builder replies with the failed numbers or "all pass"; failures are fixed in the same session
- [ ] The builder merges the pull request (GitHub deletes the branch for you) → main deploys; the builder sends the site address and Claude Code checks the live site; the session is done

---

## Section 15 — Open Questions

| Question | Who answers it | Blocking? |
|----------|---------------|-----------|
| The six factor values: the first five were supplied by the builder and the sixth read from the published full set by Claude Code (18 December 2026). Check D12 confirms all six. | Builder | No — can resolve during build, before relying on the numbers |
| Edit in place in the row, or load the trip back into the form? | Claude Code proposes in its plan; builder approves | No |

---

## Section 16 — Tool Version History

Bump the version whenever the spec changes (the change lane). v1.x for an addition inside the same tier and access model; the next major version when the tier or the access model changes. v2 (database plus login) will be v2.0.

| Version | Date | What changed in the tool |
|---------|------|--------------------------|
| v1.0 | 16 December 2026 | Initial build |
| v1.1 | 16 December 2026 | Return-trip tick box (doubles distance and kg CO2e; `return` column in the CSV) and a per-flight train comparison on screen (issues #2 and #4) |
| v1.2 | 18 December 2026 | International rail as a sixth travel mode (0.01135 kg CO2e per passenger km, UK GHG 2026); the flight comparison stays on national rail |

---

*This spec is written for Claude Code. It assumes zero prior context. Every decision, rule, and requirement must be explicit enough that the builder can hand this document to Claude Code without a single verbal explanation.*
