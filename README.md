# CasePulse — India Court Case Delay Analytics

**Live link:** https://rahulkumar-devhub.github.io/casepulse/

![CasePulse dashboard](screenshot-desktop.png)
![CasePulse phone view](screenshot-phone.png)

## Problem
Lakhs of cases are registered in India every year, but how many reach
chargesheet, how many trials complete, how many end in conviction, and how
big is the pending backlog? CasePulse lets a user select
**Year → State → Case Type** (for example 2016 → Bihar → Murder) and see the
full case journey, state ranking, year trend, and a two-state comparison —
with a simple insight panel and the official source for every selection.

## Tools (project stack)
- **Excel** — cleaned NCRB tables, filters, pivot-style summary, rate calculator
  (`casepulse_data.xlsx`)
- **SQL** — filters, chargesheet/conviction rates, `RANK`/`DENSE_RANK`,
  `LAG` growth, backlog ratio, persons funnel (`casepulse_queries.sql`, 18 queries)
- **Tableau** — India map, ranking, trend, story dashboard
  (data: `casepulse_tableau.csv`, steps: `TABLEAU_GUIDE.md`)

## Features
- Filters: Year (2014–2022), State/UT, Case Type (All IPC, Murder, Rape,
  Theft, Robbery, Dacoity, Kidnapping, Cyber Crime), Compare-with state
- KPI cards: Registered, Chargesheeted (+ rate), Convicted (+ rate of trials
  completed), Pending Trial
- Case journey bars + persons funnel (arrested → chargesheeted → convicted)
- Top-10 state ranking, year trend chart, two-state comparison table
- Insight panel in simple English; source URL shown for every selection
- Honest missing-data state: unverified combinations show
  "Official table import pending" instead of an invented number
- Phone responsive, animation without hover

## Dataset
- **2,238 verified rows**, 2014–2022, 38 states/UTs (plus clearly labelled
  All India rows for Theft/Robbery/Dacoity 2014–2016), 8 crime heads
- Fields: Year, State, CrimeHead, Registered, Chargesheeted, TrialCompleted,
  ConvictedCases, PendingTrial, PersonsArrested, PersonsChargesheeted,
  PersonsConvicted, SourceURL
- Registered is present for 100% of rows; Chargesheeted 39.9%,
  TrialCompleted 28.6%, ConvictedCases 38.3%, PendingTrial 14.3%,
  PersonsArrested/Convicted 43.0% — the rest is blank because the verified
  source table did not publish it. **Blank is never zero and never estimated.**
- State rows were validated against printed All-India totals in the sources.

## Data sources
NCRB *Crime in India* tables through official Parliament (Sansad) annexures
and NCRB table PDFs. Every dataset row carries its own SourceURL; the Excel
README sheet lists all 22 source documents. Key examples:
- All IPC 2014–2016 state-wise: https://sansad.in/getFile/loksabhaquestions/annex/171/AU2570.pdf?source=pqals
- Murder 2015–2016: https://sansad.in/getFile/loksabhaquestions/annex/14/AU4040.pdf?source=pqals
- NJDG pendency reference: https://njdg.ecourts.gov.in

## How to run
Open `index.html` in any browser (data loads from `data.js`, no server
needed), or use the live link above. Excel file opens in MS Excel.
Tableau: follow `TABLEAU_GUIDE.md` step by step in Tableau Public.

## Honest limits
- Theft/Robbery/Dacoity: state-wise disposal (chargesheet/conviction/pending)
  is not published in accessible official tables, so those heads carry
  Registered only (state-wise 2017–2022; 2014–2016 All India + Maharashtra).
  Theft Bihar 2016 specifically could not be verified and is left blank.
- Kidnapping 2015: no official state-wise general table found; omitted.
- PendingTrial is published only for some heads/years (mainly All IPC
  2014–2016 and Murder/Rape 2017–2019).
- West Bengal 2019 reuses 2018 figures in NCRB tables, as published.
- Chargesheeted can exceed Registered in a year because older cases also
  move that year. Conviction rate uses trials completed as denominator.

## Interview explanation points
- "I cleaned NCRB government tables in Excel, wrote 18 SQL queries for
  rates, ranking and trend, and designed the Tableau map/story."
- "Every number traces to a source URL. Blank means not published — I never
  replaced blank with zero or guessed a value."
- "Example finding: Bihar 2016 All IPC — 1,64,163 registered, 79.2%
  chargesheet rate, 13.9% conviction rate of trials completed, and pending
  trial backlog of 8,86,037, which is 5.4× one year of new cases."
