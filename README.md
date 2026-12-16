# Business Travel CO2 Calculator

A one-page calculator for business trips. You add a trip (date, from, to, travel mode,
distance in km, one way or return) and the page shows its kg CO2e, for a flight what
the same trip would emit by train, and the total of all trips, using the
UK Government GHG Conversion Factors 2026. Built for one person, Zyad Hatquai, to get a
source-backed figure in seconds instead of spreadsheet maths.

## About

Repository: `travel-co2-calculator`.

**Where it stands** (same values as the top of PROGRESS.md)
- Version: spec v1.1 (v1.0 live; v1.1 being built) · Stage: business logic · Live at: https://travel-co2-calculator.netlify.app/
- Owner and backup owner, and every service the tool uses: `OWNER-CARD.md`
- Built with the SustainOS AI Lab system: an AI coding assistant (Claude Code) builds
  from a written spec and a fixed set of rules; a person approves every plan and every
  merge.

## Start here

1. This README, for the map.
2. `docs/product-spec.md` — what the tool is meant to do (the source of truth).
3. `PROGRESS.md` — what exists right now and what is left.
4. `docs/checks.md` — how we prove it works.

## Where things are

| File | What it is | Written by | Changes when |
|------|-----------|------------|--------------|
| `README.md` | This map, for the people who work on the tool (a developer, IT) | Project Governor, kept current by Claude Code | A file, screen or stage changes |
| `OWNER-CARD.md` | One page for the owner and management: who owns the tool, every service it uses with its name and link | Project Governor, kept current by Claude Code | An owner, a service, a plan or the way it is used changes |
| `docs/intent.md`, `docs/intent-2026-12-16.md` | Why the tool exists, and each change (return trip, train comparison), in the words of the person who asked for it | The builder, with the Tool Architect | A new note per change; old ones are kept |
| `docs/product-spec.md` | What to build: the screen, the fields, the calculation, the CSV, what is out of scope | Tool Architect (an interview skill) | The tool's scope changes (version goes up) |
| `CLAUDE.md` | The rules the AI assistant follows in every session. Read it to see what it may and may not do | Project Governor | The stack or a rule changes |
| `PROGRESS.md` | The live state: what is built, what is left, decisions, known issues, the plan for the current session | Claude Code, at every save point | Every session |
| `docs/checks.md` | The acceptance checks: each row is a test with an expected result and who performs it | Project Governor, from the spec | Only when the spec changes; results column at every run |
| `.claude/settings.json` | Makes the assistant start every session in plan mode (it proposes, a person approves, then it builds) | Project Governor | Rarely |
| `netlify.toml` | How the hosting service publishes the site: only the `site/` folder | Claude Code | The stack changes |
| `site/` | The page itself: `index.html`, styles, script, and `factors.js`, the one file that holds the five emission factors, their source and year | Claude Code | Every build; a factor change touches `factors.js` only |

Nothing secret is in this repo. The tool uses no keys and no database.

## How a change travels

1. Someone writes down the idea in their own words (an intent note in `docs/`).
2. **Tool Architect** turns it into a new version of `docs/product-spec.md`.
3. **Project Governor** rewrites the rules (`CLAUDE.md`), adds the work to
   `PROGRESS.md`, and regenerates `docs/checks.md` and this README.
4. Claude Code proposes a plan; a person approves it; it builds on a separate branch,
   never on `main`.
5. Claude Code runs its checks; the **verifier** (a second assistant with fresh eyes)
   re-runs them.
6. A person performs their own checks on the preview site and merges the pull request
   on GitHub. `main` is what is live.

A **fix** (the tool does not yet do what the spec says) skips steps 1 to 3. A
**change** (the tool should do something the spec does not say) starts at step 1.
The planned v2 (a database for factors and trips, plus a login) is a change.

## Words used in this repo

- **Tier 1 / 2 / 3** — how much the tool needs. Tier 1: no database. Tier 2: a database,
  no login. Tier 3: a database and a login. This tool is Tier 1.
- **D1 / D2 / D3** (data model, in the spec) — D1: the content is written into the
  code. D2: data lives only while the browser tab is open. D3: data is saved in a
  database. This tool is D2.
- **A1 / A2 / A3** (access model) — A1: public, no login. A2: login, everyone sees the
  same. A3: login with roles. This tool is A1.
- **Arms** — optional capabilities added to the tool: AI, email, export (CSV or PDF),
  scheduled jobs. This tool's arms: CSV export.
- **D1, S1 … in docs/checks.md** — check row numbers, not the data model: D = data
  check, S = screen check.
- **kg CO2e** — kilograms of carbon dioxide equivalent, the unit every factor gives.
- **Radiative forcing** — the extra warming effect of flying at altitude; the flight
  factors include it.
- **Save point** — the moment Claude Code updates PROGRESS.md and pushes the branch;
  after every piece of work.
- **Plan mode** — the assistant reads and proposes before it changes anything.
- **Deploy Preview** — the temporary copy of the site Netlify builds for a branch,
  where a person checks a change before it goes live.

## Run it locally

Open `site/index.html` in a browser, or serve the folder:
```
npx serve site
```

## Who to ask

Zyad Hatquai, owner, backup owner and builder (see `OWNER-CARD.md`).
