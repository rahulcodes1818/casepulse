# CasePulse — India Court Case Delay Analytics

**Live site:** https://rahulkumar-devhub.github.io/casepulse/
**Backend API:** https://casepulse-api.onrender.com/api/health *(Render free service from `render.yaml`; frontend shows a clearly labelled fallback with the same verified dataset while the backend wakes or if unreachable)*

![CasePulse hero](screenshot-hero.png)
![Top 10 States by Crime](screenshot-top10.png)
![Phone view](screenshot-phone.png)

## Problem
Pick **Year → State → Case Type** (e.g. 2024 → Bihar → All IPC) and see
registered, chargesheeted, convicted and pending cases, insights, year
trend, two-state comparison, NJDG court backlog, and a dedicated
**Top 10 States by Crime** section with its own crime/year/metric filters —
all from original government data, no dummy numbers.

## Stack (honest)
- **Analytics:** Excel (workbook, pivot summary, rate calculator), SQL
  (22 queries incl. Top-10 per crime with `RANK` + `PARTITION BY`),
  Tableau (CSV + `TABLEAU_GUIDE.md`)
- **App:** JavaScript frontend; **Node.js + Express backend** (`backend/`,
  `/api/health`, `/api/filters`, `/api/cases`, `/api/dataset`,
  `/api/ranking`, `/api/trend`, `/api/compare`, `/api/njdg`);
  **MongoDB Atlas** seeded by `backend/seed.js` (`MONGO_URI` only in Render
  Environment, never in repo); Render (`render.yaml`) + GitHub Pages
- Animation actually used: hand-written Canvas pulse dots, CSS
  transitions/keyframes, IntersectionObserver scroll reveal,
  requestAnimationFrame counters. No animation library, no Python.

## Dataset before / after
| | Before | After |
|---|---|---|
| Rows | 2,238 | **5,436** |
| Years | 2014–2022 | **2014–2024** (latest published NCRB) |
| Crime heads | 8 | **17** (+ Attempt to Murder, Burglary, Cheating, Hurt, Cruelty 498A, Dowry Death, POCSO, SC/ST PoA ×2) |
| Chargesheeted fill | 39.9% | 42.1% overall; **All IPC & Cyber 100% every year** |
| PendingTrial fill | 14.3% | 29.6% overall; **All IPC & Cyber 100%** |
| NJDG | — | 36 states/UTs, civil/criminal + age bands, 2026-12-27 |

Overall fill is diluted by heads where NCRB publishes only Registered
state-wise (Theft, Robbery, Dacoity, Attempt to Murder, Burglary, Cheating,
Hurt) — documented in `data_parts/*_notes.md`, never estimated. UI never
shows empty KPI cards: missing disposal is replaced by verified derived
metrics (India rank, share of India, year-on-year, NJDG backlog).

Bihar Murder 2022: Registered **2,930** verified; chargesheeted/convicted/
pending are not published state-wise by NCRB (documented search in
`data_parts/disposal_fill_notes.md`), so dashboard shows Rank #2/36, 10.3%
share, +4.7% YoY. Bihar All IPC 2022 fully filled: 211,079 / 177,255 /
22,799 / 13,481 / 1,582,705.

## Top 10 example — Murder 2024
1. Uttar Pradesh 3,218 (11.9%) · 2. Bihar 2,787 (10.3%) · 3. Maharashtra 2,168.
Clicking a Top-10 state loads it in the main dashboard.

## Sources
NCRB *Crime in India* 2014–2024 official tables, Parliament annexures
reproducing NCRB data, NJDG live snapshot 2026-12-27 (India 53,529,660
pending; Bihar 3,829,606). Every row has `SourceURL`; state sums validated
against printed All-India totals. 2024 = IPC+BNS combined.

## Files
`index.html`+`data.js` dashboard · `backend/` Express API + seed + tests ·
`render.yaml` · `casepulse_data.xlsx` (5 sheets) ·
`casepulse_tableau.csv` + `TABLEAU_GUIDE.md` · `casepulse_queries.sql` ·
`data_parts/` sourced slices + validation notes

## Backend deploy
Render → New → Blueprint → this repo; set `MONGO_URI` in Environment;
seed once with `MONGO_URI="..." npm run seed` in `backend/`. Without
`MONGO_URI`, API serves bundled verified CSV and health labels
`dataSource:"bundled-csv"`; with Atlas it reports `"mongodb-atlas"`.

## Honest limits
State×crime disposal published only for some heads; Tableau dashboard is
built via the guide in Tableau Public; Render free backend sleeps
(30–60s wake) and frontend labels fallback instead of pretending.
