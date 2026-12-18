# Checks — Business Travel CO2 Calculator

Written against product-spec.md v1.2 · 2026-12-18 · by Project Governor

> What "done" means for this tool. Claude Code runs the rows it can perform at the
> end of every phase and writes the result and date in the last column; the verifier
> agent re-runs them in a fresh context; the builder performs the rows marked
> "builder" on the Deploy Preview before merging. A row that fails is fixed in the
> tool, never in this file. This file changes only when the spec changes (through the
> Project Governor); Claude Code never edits a row.

## Data checks
Known input in, known result out. Tier 1 has no fixture files: the inputs are typed
into the page (or passed to the calculation), so the expected values are known in
advance.

| # | Given (input or action) | Expected result | Performed by | Last result |
|---|---------------------------|-----------------|--------------|-------------|
| D1 | Trip: Car, petrol, 100 km | 16.15 kg CO2e | Claude Code, verifier | PASS 2026-12-16 (Claude Code) · PASS 2026-12-16 (verifier) · PASS 2026-12-16 (Claude Code, v1.1) · PASS 2026-12-16 (verifier, v1.1) · PASS 2026-12-18 (Claude Code, v1.2) · PASS 2026-12-18 (verifier, v1.2) |
| D2 | Trip: Car, electric, 80 km | 2.15 kg CO2e | Claude Code, verifier | PASS 2026-12-16 (Claude Code) · PASS 2026-12-16 (verifier) · PASS 2026-12-16 (Claude Code, v1.1) · PASS 2026-12-16 (verifier, v1.1) · PASS 2026-12-18 (Claude Code, v1.2) · PASS 2026-12-18 (verifier, v1.2) |
| D3 | Trip: Train, 250 km | 7.73 kg CO2e | Claude Code, verifier | PASS 2026-12-16 (Claude Code) · PASS 2026-12-16 (verifier) · PASS 2026-12-16 (Claude Code, v1.1) · PASS 2026-12-16 (verifier, v1.1) · PASS 2026-12-18 (Claude Code, v1.2) · PASS 2026-12-18 (verifier, v1.2) |
| D4 | Trip: Domestic flight, 500 km | 114.64 kg CO2e | Claude Code, verifier | PASS 2026-12-16 (Claude Code) · PASS 2026-12-16 (verifier) · PASS 2026-12-16 (Claude Code, v1.1) · PASS 2026-12-16 (verifier, v1.1) · PASS 2026-12-18 (Claude Code, v1.2) · PASS 2026-12-18 (verifier, v1.2) |
| D5 | Trip: Short-haul flight, 1,200 km | 153.43 kg CO2e | Claude Code, verifier | PASS 2026-12-16 (Claude Code) · PASS 2026-12-16 (verifier) · PASS 2026-12-16 (Claude Code, v1.1) · PASS 2026-12-16 (verifier, v1.1) · PASS 2026-12-18 (Claude Code, v1.2) · PASS 2026-12-18 (verifier, v1.2) |
| D6 | All five trips D1 to D5 in the list | Total shows 294.10 kg CO2e | Claude Code, verifier | PASS 2026-12-16 (Claude Code) · PASS 2026-12-16 (verifier) · PASS 2026-12-16 (Claude Code, v1.1) · PASS 2026-12-16 (verifier, v1.1) · PASS 2026-12-18 (Claude Code, v1.2) · PASS 2026-12-18 (verifier, v1.2) |
| D7 | Edit the D3 trip to 500 km and save | That row shows 15.46; the total shows 301.83 | Claude Code, verifier | PASS 2026-12-16 (Claude Code) · PASS 2026-12-16 (verifier) · PASS 2026-12-16 (Claude Code, v1.1) · PASS 2026-12-16 (verifier, v1.1) · PASS 2026-12-18 (Claude Code, v1.2) · PASS 2026-12-18 (verifier, v1.2) |
| D8 | From the D7 list, remove the D4 trip | The total shows 187.19; four rows remain | Claude Code, verifier | PASS 2026-12-16 (Claude Code) · PASS 2026-12-16 (verifier) · PASS 2026-12-16 (Claude Code, v1.1) · PASS 2026-12-16 (verifier, v1.1) · PASS 2026-12-18 (Claude Code, v1.2) · PASS 2026-12-18 (verifier, v1.2) |
| D9 | Try to add a trip with distance 0, with distance -5, and with the "To" field empty | Each is refused with a message on the field; the list and the total do not change | Claude Code, verifier | PASS 2026-12-16 (Claude Code) · PASS 2026-12-16 (verifier) · PASS 2026-12-16 (Claude Code, v1.1) · PASS 2026-12-16 (verifier, v1.1) · PASS 2026-12-18 (Claude Code, v1.2) · PASS 2026-12-18 (verifier, v1.2) |
| D10 | Download CSV with the five trips D1 to D5 | The file is named `business-travel-co2-[today].csv`; it has a header row, five trip rows with the factor used and kg CO2e, a Total row of 294.10 and the source line; a place name containing a comma stays in one column | Claude Code, verifier | PASS 2026-12-16 (Claude Code) · PASS 2026-12-16 (verifier) · PASS 2026-12-16 (Claude Code, v1.1) · PASS 2026-12-16 (verifier, v1.1) · PASS 2026-12-18 (Claude Code, v1.2) · PASS 2026-12-18 (verifier, v1.2) |
| D11 | Search the code for each of the six factor values and for "2026" | Each factor value and the source year appear only in the factors file | Claude Code, verifier | PASS 2026-12-16 (Claude Code) · PASS 2026-12-16 (verifier) · PASS 2026-12-16 (Claude Code, v1.1) · PASS 2026-12-16 (verifier, v1.1) · PASS 2026-12-18 (Claude Code, v1.2) · PASS 2026-12-18 (verifier, v1.2) |
| D12 | Compare the six factors in the factors file with the published UK Government GHG Conversion Factors 2026 tables | All six match the published values for the named categories | builder | PASS 2026-12-16 (builder, Deploy Preview) · PASS 2026-12-18 (builder, Deploy Preview, v1.2) |
| D13 | netlify.toml | Matches the stack: HTML/CSS/JS, no build command, publishes the folder holding the page (site/) | Claude Code | PASS 2026-12-16 (Claude Code) · PASS 2026-12-16 (verifier) · PASS 2026-12-16 (Claude Code, v1.1) · PASS 2026-12-16 (verifier, v1.1) · PASS 2026-12-18 (Claude Code, v1.2) · PASS 2026-12-18 (verifier, v1.2) |
| D14 | Trip: Car, petrol, 100 km, Return ticked | 32.30 kg CO2e; the row is marked Return and shows 100 km | Claude Code, verifier | PASS 2026-12-16 (Claude Code, v1.1) · PASS 2026-12-16 (verifier, v1.1) · PASS 2026-12-18 (Claude Code, v1.2) · PASS 2026-12-18 (verifier, v1.2) |
| D15 | Trips D1 to D5 with D1 ticked as Return | Total shows 310.25 kg CO2e | Claude Code, verifier | PASS 2026-12-16 (Claude Code, v1.1) · PASS 2026-12-16 (verifier, v1.1) · PASS 2026-12-18 (Claude Code, v1.2) · PASS 2026-12-18 (verifier, v1.2) |
| D16 | Trip: Domestic flight, 500 km | The row shows "By train: 15.46 kg CO2e, saves 99.18 kg" | Claude Code, verifier | PASS 2026-12-16 (Claude Code, v1.1) · PASS 2026-12-16 (verifier, v1.1) · PASS 2026-12-18 (Claude Code, v1.2) · PASS 2026-12-18 (verifier, v1.2) |
| D17 | Trip: Short-haul flight, 1,200 km, Return ticked | 306.86 kg CO2e; "By train: 74.21 kg CO2e, saves 232.66 kg" | Claude Code, verifier | PASS 2026-12-16 (Claude Code, v1.1) · PASS 2026-12-16 (verifier, v1.1) · PASS 2026-12-18 (Claude Code, v1.2) · PASS 2026-12-18 (verifier, v1.2) |
| D18 | Trips Car petrol, Car electric and Train in the list | No train comparison line on any of them | Claude Code, verifier | PASS 2026-12-16 (Claude Code, v1.1) · PASS 2026-12-16 (verifier, v1.1) · PASS 2026-12-18 (Claude Code, v1.2) · PASS 2026-12-18 (verifier, v1.2) |
| D19 | Edit the D16 trip: tick Return and save | The row shows 229.28 and "By train: 30.92 kg CO2e, saves 198.36 kg"; the total updates by the same amount | Claude Code, verifier | PASS 2026-12-16 (Claude Code, v1.1) · PASS 2026-12-16 (verifier, v1.1) · PASS 2026-12-18 (Claude Code, v1.2) · PASS 2026-12-18 (verifier, v1.2) |
| D20 | Download CSV with trips D1 to D5, D1 ticked as Return | Header has `return` after `distance_km`; the D1 row has distance_km 100 (one way, as typed), return yes, kg_co2e 32.30; other rows return no; Total row 310.25; no train columns | Claude Code, verifier | PASS 2026-12-16 (Claude Code, v1.1) · PASS 2026-12-16 (verifier, v1.1) · PASS 2026-12-18 (Claude Code, v1.2) · PASS 2026-12-18 (verifier, v1.2) |
| D21 | Trip: Train (international rail), 1,000 km | 11.35 kg CO2e; no train comparison line on the row | Claude Code, verifier | PASS 2026-12-18 (Claude Code, v1.2) · PASS 2026-12-18 (verifier, v1.2) |
| D22 | Trip: Train (international rail), 1,000 km, Return ticked, added to trips D1 to D5 | The row shows 22.70 kg CO2e and is marked Return; the total shows 316.80 kg CO2e | Claude Code, verifier | PASS 2026-12-18 (Claude Code, v1.2) · PASS 2026-12-18 (verifier, v1.2) |
| D23 | Download CSV with trips D1 to D5 and the D21 trip | The D21 row has mode "Train (international rail)", factor_kg_co2e_per_km 0.01135, kg_co2e 11.35; Total row 305.45 | Claude Code, verifier | PASS 2026-12-18 (Claude Code, v1.2) · PASS 2026-12-18 (verifier, v1.2) |

## Screen checks
What must be visible and what must happen.

| # | Screen | What must be true | Performed by | Last result |
|---|--------|-------------------|--------------|-------------|
| S1 | Calculator, empty | Heading, the form with five fields, the empty-state line, Total 0.00, Download CSV disabled, the source line naming the UK Government GHG Conversion Factors 2026, the car and flight note, the "nothing is saved" reminder | builder, verifier | PASS 2026-12-16 (Claude Code) · PASS 2026-12-16 (verifier) · PASS 2026-12-16 (builder, Deploy Preview) · PASS 2026-12-16 (Claude Code, v1.1) · PASS 2026-12-16 (verifier, v1.1) · PASS 2026-12-16 (builder, Deploy Preview, v1.1) · PASS 2026-12-18 (Claude Code, v1.2) · PASS 2026-12-18 (verifier, v1.2) · PASS 2026-12-18 (builder, Deploy Preview, v1.2) |
| S2 | Calculator, with trips | Each row shows date, from → to, mode, km, kg CO2e, Edit and Remove; the total is the most prominent number | builder | PASS 2026-12-16 (builder, Deploy Preview) · PASS 2026-12-16 (builder, Deploy Preview, v1.1) · PASS 2026-12-18 (builder, Deploy Preview, v1.2) |
| S3 | Calculator, on a phone | The form, the list and the total are usable without sideways scrolling | builder | PASS 2026-12-16 (builder, Deploy Preview) · PASS 2026-12-16 (builder, Deploy Preview, v1.1) · PASS 2026-12-18 (builder, Deploy Preview, v1.2) |
| S4 | Look | SustainOS colours, fonts and tone from the brand skill | builder | PASS 2026-12-16 (builder, Deploy Preview) · PASS 2026-12-16 (builder, Deploy Preview, v1.1) · PASS 2026-12-18 (builder, Deploy Preview, v1.2) |
| S5 | Calculator, return and flights | The form shows the Return trip tick box; a return trip is visibly marked; each flight row shows its train comparison line; the "same distance, an estimate" note is on the page; still usable on a phone | builder | PASS 2026-12-16 (Claude Code, v1.1) · PASS 2026-12-16 (builder, Deploy Preview, v1.1) · PASS 2026-12-18 (builder, Deploy Preview, v1.2) |
| S6 | Calculator, international rail | The Mode dropdown lists six modes, "Train (international rail)" among them; an international rail trip shows its kg CO2e and no "By train" line | builder | PASS 2026-12-18 (builder, Deploy Preview, v1.2) |

## Refusal checks
Not applicable: no database, no login.

## How a result is written
`PASS 2026-11-16 (Claude Code)` · `PASS 2026-11-16 (verifier)` · `PASS 2026-11-17
(builder, Deploy Preview)` · `FAIL 2026-11-16 (verifier): [one line why]`. A FAIL
stays until the row passes again; the earlier FAIL is kept in PROGRESS.md Check
results, not here.
