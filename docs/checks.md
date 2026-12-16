# Checks — Business Travel CO2 Calculator

Written against product-spec.md v1.0 · 2026-12-16 · by Project Governor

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
| D1 | Trip: Car, petrol, 100 km | 16.15 kg CO2e | Claude Code, verifier | PASS 2026-12-16 (Claude Code) · PASS 2026-12-16 (verifier) |
| D2 | Trip: Car, electric, 80 km | 2.15 kg CO2e | Claude Code, verifier | PASS 2026-12-16 (Claude Code) · PASS 2026-12-16 (verifier) |
| D3 | Trip: Train, 250 km | 7.73 kg CO2e | Claude Code, verifier | PASS 2026-12-16 (Claude Code) · PASS 2026-12-16 (verifier) |
| D4 | Trip: Domestic flight, 500 km | 114.64 kg CO2e | Claude Code, verifier | PASS 2026-12-16 (Claude Code) · PASS 2026-12-16 (verifier) |
| D5 | Trip: Short-haul flight, 1,200 km | 153.43 kg CO2e | Claude Code, verifier | PASS 2026-12-16 (Claude Code) · PASS 2026-12-16 (verifier) |
| D6 | All five trips D1 to D5 in the list | Total shows 294.10 kg CO2e | Claude Code, verifier | PASS 2026-12-16 (Claude Code) · PASS 2026-12-16 (verifier) |
| D7 | Edit the D3 trip to 500 km and save | That row shows 15.46; the total shows 301.83 | Claude Code, verifier | PASS 2026-12-16 (Claude Code) · PASS 2026-12-16 (verifier) |
| D8 | From the D7 list, remove the D4 trip | The total shows 187.19; four rows remain | Claude Code, verifier | PASS 2026-12-16 (Claude Code) · PASS 2026-12-16 (verifier) |
| D9 | Try to add a trip with distance 0, with distance -5, and with the "To" field empty | Each is refused with a message on the field; the list and the total do not change | Claude Code, verifier | PASS 2026-12-16 (Claude Code) · PASS 2026-12-16 (verifier) |
| D10 | Download CSV with the five trips D1 to D5 | The file is named `business-travel-co2-[today].csv`; it has a header row, five trip rows with the factor used and kg CO2e, a Total row of 294.10 and the source line; a place name containing a comma stays in one column | Claude Code, verifier | PASS 2026-12-16 (Claude Code) · PASS 2026-12-16 (verifier) |
| D11 | Search the code for each of the five factor values and for "2026" | Each factor value and the source year appear only in the factors file | Claude Code, verifier | PASS 2026-12-16 (Claude Code) · PASS 2026-12-16 (verifier) |
| D12 | Compare the five factors in the factors file with the published UK Government GHG Conversion Factors 2026 tables | All five match the published values for the named categories | builder | PASS 2026-12-16 (builder, Deploy Preview) |
| D13 | netlify.toml | Matches the stack: HTML/CSS/JS, no build command, publishes the folder holding the page (site/) | Claude Code | PASS 2026-12-16 (Claude Code) · PASS 2026-12-16 (verifier) |

## Screen checks
What must be visible and what must happen.

| # | Screen | What must be true | Performed by | Last result |
|---|--------|-------------------|--------------|-------------|
| S1 | Calculator, empty | Heading, the form with five fields, the empty-state line, Total 0.00, Download CSV disabled, the source line naming the UK Government GHG Conversion Factors 2026, the car and flight note, the "nothing is saved" reminder | builder, verifier | PASS 2026-12-16 (Claude Code) · PASS 2026-12-16 (verifier) · PASS 2026-12-16 (builder, Deploy Preview) |
| S2 | Calculator, with trips | Each row shows date, from → to, mode, km, kg CO2e, Edit and Remove; the total is the most prominent number | builder | PASS 2026-12-16 (builder, Deploy Preview) |
| S3 | Calculator, on a phone | The form, the list and the total are usable without sideways scrolling | builder | PASS 2026-12-16 (builder, Deploy Preview) |
| S4 | Look | SustainOS colours, fonts and tone from the brand skill | builder | PASS 2026-12-16 (builder, Deploy Preview) |

## Refusal checks
Not applicable: no database, no login.

## How a result is written
`PASS 2026-11-16 (Claude Code)` · `PASS 2026-11-16 (verifier)` · `PASS 2026-11-17
(builder, Deploy Preview)` · `FAIL 2026-11-16 (verifier): [one line why]`. A FAIL
stays until the row passes again; the earlier FAIL is kept in PROGRESS.md Check
results, not here.
