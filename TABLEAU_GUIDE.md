# CasePulse — Tableau Public Guide

Follow these exact steps. Data file: `casepulse_tableau.csv` (tidy, one row per
Year × State × CrimeHead). Tools claimed for this project: **Excel + SQL + Tableau**.

## 1. Connect the data
1. Open Tableau Public → **Connect → Text file** → select `casepulse_tableau.csv`.
2. Check data types: `Year` = Number (whole), `State`/`CrimeHead` = String,
   all case/person counts = Number (whole). `SourceURL` = String.
3. Rename the data source to **CasePulse NCRB Data**.
4. Important: blank cells stay blank (NULL). Never replace blank with 0 —
   blank means NCRB did not publish that field in the verified table.

## 2. Calculated fields (Analysis → Create Calculated Field)
Paste each formula exactly:

**Chargesheet Rate %**
```
IF [Registered] > 0 AND NOT ISNULL([Chargesheeted])
THEN [Chargesheeted] / [Registered] END
```
Format as Percentage, 1 decimal.

**Conviction Rate %** (convicted out of trials completed — correct denominator)
```
IF [TrialCompleted] > 0 AND NOT ISNULL([ConvictedCases])
THEN [ConvictedCases] / [TrialCompleted] END
```
Format as Percentage, 1 decimal.

**Pending Ratio** (backlog size compared with one year of new cases)
```
IF [Registered] > 0 AND NOT ISNULL([PendingTrial])
THEN [PendingTrial] / [Registered] END
```
Format as Number, 2 decimals.

**Case Journey Stage** (for funnel-style bar)
```
[CrimeHead] + " · " + STR([Year])
```

## 3. Sheet 1 — India map (state choropleth)
1. New worksheet, name it **Map — Registered Cases**.
2. Drag `State` to the view; Tableau assigns a geographic role
   (if not: right-click State → Geographic Role → State/Province).
   Note: `All India` rows will show as unknown — filter them out
   (drag `State` to Filters → uncheck **All India**).
3. Drag `Registered` to **Color**. Use a teal-to-coral colour range.
4. Drag `Year` and `CrimeHead` to **Filters**, right-click each →
   **Show Filter**, set both to Single Value (dropdown).
5. Tooltip: add `Chargesheet Rate %`, `Conviction Rate %`, `PendingTrial`.

## 4. Sheet 2 — State ranking bar chart
1. New worksheet **Ranking**.
2. `State` on Rows, `SUM(Registered)` on Columns, sort descending.
3. Same Year + CrimeHead filters, apply to all worksheets
   (right-click filter → Apply to Worksheets → All Using This Data Source).
4. Colour bars teal; add data labels.

## 5. Sheet 3 — Year trend line
1. New worksheet **Trend**.
2. `Year` (continuous) on Columns, `SUM(Registered)` on Rows.
3. `State` and `CrimeHead` filters shown; pick one state to tell one story.
4. Gaps in the line are real: that year was not published/verified for that
   selection. Do not connect across gaps with invented values.

## 6. Sheet 4 — Case journey bars
1. New worksheet **Journey**.
2. Drag Measure Names to Rows, keep only Registered, Chargesheeted,
   TrialCompleted, ConvictedCases; Measure Values on Columns.
3. Filter to one Year + State + CrimeHead (example: 2016, Bihar, All IPC).

## 7. Dashboard + Story
1. New Dashboard **CasePulse Dashboard**: Map (left, big), Ranking (right),
   Trend (bottom), filters at top. Title: "CasePulse — Where do court cases get stuck?"
2. New Story **CasePulse Story** with 4 points:
   1. The backlog (Map, All IPC, latest year)
   2. One state deep-dive (Journey, 2016 Bihar)
   3. Crime comparison (Ranking, switch CrimeHead filter)
   4. What should change first (Pending Ratio highest states)
3. Publish to Tableau Public, copy the public link into README.md.

## Interview lines Rahul can say
- "I cleaned NCRB tables in Excel, wrote SQL for rates, ranking and trend,
  and built the map and story in Tableau."
- "Blank means not published. I never replaced blank with zero."
- "Chargesheet rate can cross 100% because older cases also move in a year."
- "Conviction rate uses trials completed as denominator, not registered cases."

## Update (2026-12-27 dataset expansion)
Dataset is now 5,436 rows, 2014-2024, 17 crime heads. For a Top-10 sheet:
filter Year = 2024, CrimeHead = Murder (or Dacoity / Rape / Attempt to
Murder / Theft), sort State by SUM(Registered) descending, add a Top-10
filter on State, and label share of India with
`SUM([Registered]) / TOTAL(SUM([Registered]))`.
