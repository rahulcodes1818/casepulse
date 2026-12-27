# CasePulse — New Crime Heads + NJDG Snapshot (Data Slice C) — Notes

Outputs:
- `new_heads.csv` — 2,622 data rows, 9 new crime heads, State/UT-wise.
- `njdg_snapshot.csv` — 36 rows, NJDG district-court pendency snapshot as on **2026-12-27** (access date; see NJDG section).

Rules applied: official sources only; blank = not published State × head (never 0, never estimated); `0` only where the printed table shows 0; every row carries `SourceURL` (two or three URLs separated by `;` where Registered and disposal come from different official tables). State/UT labels match `casepulse_tableau.csv` exactly (`Delhi`, `A&N Islands`, `D&N Haveli and Daman & Diu`, `Jammu & Kashmir`, `Ladakh`, plus pre-merger `D&N Haveli` / `Daman & Diu` for 2014–2019 rows where the source prints them separately). No `All India` rows — All-India totals below are validation anchors only.

## Coverage — rows per head × year

| CrimeHead | Years | Rows | Disposal/persons filled |
|---|---|---:|---|
| Attempt to Murder | 2017–2024 | 288 (36/yr) | Registered only |
| Burglary | 2017–2024 | 288 (36/yr) | Registered only |
| Cheating | 2017–2024 | 288 (36/yr) | Registered only |
| Hurt | 2017–2024 | 288 (36/yr) | Registered only |
| Cruelty by Husband or His Relatives | 2014–2024 | 396 (36/yr) | 2014–2016: Chargesheeted, ConvictedCases, PendingTrial, Persons* (108 rows); 2017–2024 Registered only |
| Dowry Death | 2014–2024 | 396 (36/yr) | 2014–2016 + 2021–2023: Chargesheeted, ConvictedCases, Persons*; 2019–2023: TrialCompleted, ConvictedCases; PendingTrial never published State-wise in sources used |
| POCSO | 2018–2022 | 178 (35, 35, 36, 36, 36) | All rows: Chargesheeted, ConvictedCases, Persons*; 2019–2022 also TrialCompleted + PendingTrial (143 rows) |
| Crime against Scheduled Castes (SC/ST PoA Act) | 2015–2016, 2018–2022 | 250 | All rows: Chargesheeted, ConvictedCases; 2018–2022 also PendingTrial (178 rows); no Persons/TrialCompleted |
| Crime against Scheduled Tribes (SC/ST PoA Act) | 2015–2016, 2018–2022 | 250 | Same as SC |

Fill rates over 2,622 rows: Registered 100%, Chargesheeted 38.2%, TrialCompleted 12.2%, ConvictedCases 40.9%, PendingTrial 23.2%, PersonsArrested/PersonsChargesheeted/PersonsConvicted 19.2% each, SourceURL 100%.

2018/2019 POCSO and SC/ST have 35 rows: Ladakh is printed `-` (erstwhile Jammu & Kashmir including Ladakh; D&N Haveli and Daman & Diu combined), so no Ladakh row was created. 2019 IPC heads (Table 1A.4) have 36 rows with `D&N Haveli` and `Daman & Diu` separate and Jammu & Kashmir including Ladakh, exactly as printed.

## Sources (all official)

### Registered — six IPC heads, Table 1A.4 (Crime Head-wise & State/UT-wise), I column (2024: IPC+BNS Total)

| Year | Volume I source recorded in SourceURL |
|---|---|
| 2017 | https://www.ncrb.mha.gov.in/uploads/nationalcrimerecordsbureau/custom/1653885627_Crime%20in%20India%202017%20-%20Volume%201_0_0.pdf |
| 2018 | https://www.ncrb.mha.gov.in/uploads/nationalcrimerecordsbureau/custom/1653734481_Crime%20in%20India%202018%20-%20Volume%201_3_0_0.pdf |
| 2019–2022 | Internet Archive (PARI) mirror of the official Crime in India Volume I, e.g. https://archive.org/download/PARI.crime-in-india-2019-volume-i/crime-in-india-2019-volume-i.pdf (same pattern per year). Used because the NCRB site's year-wise listing for 2019–2022 did not expose the English volume link in this session; content is the official volume and every State sum matches its printed TOTAL ALL INDIA (see Validation). Disclosed here as in the Theft slice. |
| 2023 | https://www.ncrb.gov.in/uploads/files/1CrimeinIndia2023PartI1.pdf (downloaded via the ncrb.mha.gov.in mirror, same filename) |
| 2024 | https://www.ncrb.gov.in/uploads/files/11CrimeinIndia2024-VolumeI.pdf (downloaded via the ncrb.mha.gov.in mirror, same filename) |

### Disposal / persons — Sansad annexures (NCRB data supplied to Parliament)

| Annexure | Used for |
|---|---|
| Lok Sabha USQ 1234, 25.07.2018, Annexure-IV/V — https://sansad.in/getFile/loksabhaquestions/annex/15/AU1234.pdf?source=pqals | Cruelty + Dowry Death 2014–2016 (CR, CCS, CON, CPTEY [Cruelty only], PAR, PCS, PCV) |
| Lok Sabha USQ 5086, 24.03.2026 — https://sansad.in/getFile/loksabhaquestions/annex/187/AU5086_hkQt7y.pdf?source=pqals | Dowry Death 2019–2023 Trials Completed (CTC) + Convicted (CON) |
| Lok Sabha USQ 2513, 13.02.2026, Annexure-II — https://sansad.in/getFile/loksabhaquestions/annex/187/AU2513_rgMKXp.pdf?source=pqals | Dowry Death 2021–2023 CCS, CON, PAR, PCS, PCV (Annexure-I is Dowry Prohibition Act — not used) |
| Rajya Sabha USQ 1912, 07.08.2024 — https://sansad.in/getFile/annex/265/AU1912_JjUYbH.pdf?source=pqars | POCSO Act total 2018–2022 CR, CCS, CON, PAR, PCS, PCV |
| Lok Sabha USQ 2887, 17.03.2023, Annexure-I — https://sansad.in/getFile/loksabhaquestions/annex/1711/AU2887.pdf?source=pqals | POCSO 2019–2021 Trials Completed (CTC) + Pending Trial (CPTEY) |
| Lok Sabha USQ 1104, 08.12.2023, Annexure-I — https://sansad.in/getFile/loksabhaquestions/annex/1714/AU1104.pdf?source=pqals | POCSO 2022 Cases Disposed by Court (CDBC, recorded as TrialCompleted) + Pending Trial (CPTEY) |
| Rajya Sabha USQ 301, 24.07.2024, Annexure-I/II — https://sansad.in/getFile/annex/265/AU301_y9oA8L.pdf?source=pqars | SC/ST PoA Act 2018–2022 CR, CCS, CON, CPTEY (CVR column not recorded) |
| Lok Sabha USQ 2662, 01.08.2017, Annexure-I/II — https://sansad.in/getFile/loksabhaquestions/annex/12/AU2662.pdf?source=pqals | SC/ST PoA Act 2015–2016 CR, CS, CV (2016 marked provisional in source) |

## Definitions (label exactly as source, with section)

- **Attempt to Murder** — Table 1A.4 "Attempt to Commit Murder (Sec. 307 IPC)"; 2024: Sec. 109 BNS / Sec. 307 IPC, Registered = IPC+BNS Total.
- **Hurt** — "Hurt (Simple + Grievous)" total. 2024 figure is the printed IPC+BNS combined column. Note the sharp 2024 drop (636,767 in 2023 → 441,996 in 2024) is as printed in Crime in India 2024 Table 1A.4 — simple-hurt sub-heads were restructured under BNS; do not chart 2023→2024 Hurt as like-for-like without flagging.
- **Burglary** — "Burglary (Total) (Sec. 454–460 r/w Sec. 380 IPC)"; 2024: Sec. 329(4), 332–334 r/w 303/331 BNS / Sec. 454–460 r/w 380 IPC, Total a+b (day + night).
- **Cheating** — "Cheating (Sec. 420 IPC)" only; excludes Fraud (Sec. 420 r/w 465/468–471) and Cheating by Impersonation (Sec. 419), which are separate heads. 2024: Sec. 318(4) BNS / Sec. 420 IPC.
- **Cruelty by Husband or His Relatives** — Sec. 498-A IPC; 2024: Sec. 85 BNS / Sec. 498-A IPC. Registered is cases (I), not victims (V) — e.g. 2022: 140,019 cases vs 144,593 victims.
- **Dowry Death** — "Dowry Deaths (Sec. 304-B IPC)"; 2024: Sec. 80 BNS / Sec. 304B IPC.
- **POCSO** — Total cases under the Protection of Children from Sexual Offences Act (all sections), as in the annexures. Not "Crime Against Children" total, and not the Sec. 4 & 6 subset.
- **Crime against Scheduled Castes / Scheduled Tribes (SC/ST PoA Act)** — "Total of SC/ST (Prevention of Atrocities) Act under Crime against Scheduled Castes/Tribes" (RS301 wording), i.e. PoA Act cases only. This is **not** total crime against SC/ST (IPC+SLL), which is a larger, different series and was deliberately not mixed in. SC and ST are kept as two heads; sum them in the UI if a combined "SC/ST Atrocities" view is wanted — do not treat either row alone as the combined total.
- Disposal fields are flows during the year (including disposal of earlier years' cases), so Chargesheeted/persons can exceed Registered. `PendingTrial` is the stock pending trial at year-end (CPTEY). `TrialCompleted` is CTC (AU5086/AU2887) or CDBC (AU1104, POCSO 2022).

## Validation — State/UT sums vs printed All-India totals

Every extracted table was summed over its States/UTs and compared with the printed `TOTAL (ALL INDIA)` / `TOTAL ALL INDIA` in the same table, for every numeric column used. **All checks match exactly** (conviction-rate decimal columns and `-` cells excluded):

- Table 1A.4 Registered: 6 heads × 8 years (2017–2024) = 48 checks, all exact. All-India Registered: Attempt to Murder 51,621 / 51,489 / 51,254 / 57,831 / 55,672 / 57,256 / 56,549 / 58,844; Burglary 110,711 / 99,940 / 100,897 / 86,223 / 97,792 / 107,222 / 107,573 / 107,532; Cheating 89,234 / 96,652 / 104,332 / 90,241 / 104,614 / 121,417 / 112,113 / 116,219; Hurt 494,617 / 530,076 / 545,061 / 578,641 / 585,774 / 627,676 / 636,767 / 441,996; Cruelty (2017–2024) 104,551 / 103,272 / 125,298 / 111,549 / 136,234 / 140,019 / 133,676 / 120,227; Dowry Death (2017–2024) 7,466 / 7,166 / 7,115 / 6,966 / 6,753 / 6,450 / 6,156 / 5,737.
- AU1234 Cruelty 2014–2016 (21 columns) and Dowry 2014–2016 (18 columns): exact (e.g. Cruelty CR 122,877 / 113,403 / 110,378; Dowry CR 8,455 / 7,634 / 7,621).
- AU5086 Dowry 2019–2023 CR/CTC/CON: exact (CTC 3,554 / 2,083 / 2,252 / 3,689 / 4,284; CON 1,280 / 956 / 964 / 1,231 / 1,501). AU2513 Dowry 2021–2023 (7 columns × 3 years): exact; its CON agrees State-wise with AU5086, and its CR totals (6,753 / 6,450 / 6,156) agree with the volumes.
- RS1912 POCSO 2018–2022 (6 columns × 5 years): exact (CR 39,827 / 47,324 / 47,221 / 53,874 / 63,414). AU2887 POCSO 2019–2021 CTC/CPTEY and AU1104 POCSO 2022 CDBC/CPTEY: exact (CPTEY 135,184 / 170,271 / 205,034 / 239,188).
- RS301 SC and ST 2018–2022 CR/CCS/CON/CPTEY: exact. AU2662 SC/ST 2015–2016: exact (SC CR 38,564 / 41,014; ST CR 6,275 / 6,570).

Known source discrepancies (kept as printed, not harmonised): annexure Registered totals occasionally differ by a few cases from the volume for the same year (e.g. Dowry Death 2019: volume 7,115 vs AU5086 annexure 7,141). Where both exist, Registered is taken from the Crime in India volume and only disposal fields from the annexure. Dowry Death 2019 TrialCompleted/Convicted for the combined `D&N Haveli and Daman & Diu` in AU5086 (0/0) could not be split into the volume's separate 2019 UT rows, so those two cells are blank for `D&N Haveli` and `Daman & Diu` in 2019.

## Gaps — what is blank and why

- **Attempt to Murder, Burglary, Cheating, Hurt disposal/persons: blank all years.** NCRB publishes State × head incidence (Table 1A.4) but disposal chapters are head-wise All-India or State-wise total-IPC only; no official State × head disposal annexure for these heads was found in targeted Sansad searches. Same situation as Theft/Robbery/Dacoity in the earlier slice.
- **Cruelty disposal only 2014–2016; Dowry PendingTrial never; Dowry TrialCompleted only 2019–2023.** No equivalent later State-wise annexure was found for Cruelty. Chapter 3A tables are head-wise All-India / State-wise total Crime Against Women, so they were not relabelled.
- **POCSO 2023–2024 and SC/ST PoA 2023–2024: not included.** Crime in India 2023/2024 volumes were obtained, but POCSO total and PoA-Act total sit inside the multi-page head × State tables (4A.2(ii), 7A.2, 7C.2) with no State × head disposal; no verified Sansad annexure covering 2023–2024 for these exact heads was obtained in this session. SC/ST also has a **2017 gap** (AU2662 ends 2016, RS301 starts 2018) and no Persons/TrialCompleted in any year.
- **2014–2016 for Attempt/Burglary/Cheating/Hurt: not included** (Table 1A.4 extraction starts 2017; earlier annexures for these heads were not obtained). Cruelty/Dowry do cover 2014–2016 via AU1234.
- 2024 is IPC+BNS combined (BNS from 1 July 2024); Registered is always the printed Total. IPC/BNS splits exist in Table 1A.4 but the CSV header has no split columns.

## NJDG snapshot (`njdg_snapshot.csv`)

- Source: official NJDG district-courts dashboard, one page per State/UT: `https://njdg.ecourts.gov.in/njdg_v3/?p=home/index&state_code=<code>&dist_code=` (exact URL per row in SourceURL), accessed **2026-12-27**; `AsOnDate = 2026-12-27` for all 36 rows. The site footer shows a static content "Last Updated" date; the figures are the live dashboard values on the access date, so the access date is the honest as-on date. All 36 States/UTs fetched the same day; pages that intermittently returned the All-India dashboard were re-fetched until the State page was returned.
- Columns: CivilPending / CriminalPending / TotalPending from the dashboard case-type counts; Age0_1 … Age10plus are the **Total** (civil+criminal) column of the age-wise pending table (Less than one year / 1 to 3 / 3 to 5 / 5 to 10 / Above 10 Years). State names mapped to existing CSV labels (`Andaman and Nicobar` → `A&N Islands`, `Jammu and Kashmir` → `Jammu & Kashmir`, `The Dadra And Nagar Haveli And Daman And Diu` → `D&N Haveli and Daman & Diu`).
- Validation: the 36 State/UT values sum **exactly** to the NJDG All-India homepage figures for every column — Civil 11,287,355; Criminal 42,242,305; Total 53,529,660; Age0_1 23,763,246; Age1_3 10,821,177; Age3_5 6,388,222; Age5_10 7,941,043; Age10plus 4,619,237. Civil+Criminal = Total for every State. One source inconsistency, kept as printed: age bands sum to slightly more than TotalPending in some States (All-India age sum exceeds total by 3,265, e.g. Bihar +54, Uttar Pradesh +2,181) — NJDG's age table and headline total are not perfectly reconciled on the site.
- Cross-check: Rajya Sabha USQ 582 (answered 04.12.2025, https://sansad.in/getFile/annex/269/AU582_bWwM4g.pdf?source=pqars) gives NJDG State-wise civil/criminal pending as on 01.12.2025 (Civil 11,084,689; Criminal 36,958,747, no age bands). The live 2026-12-27 criminal total (42.2M) is materially higher — a year of growth plus NJDG coverage changes; the two were not mixed. Use the CSV as a single-date live snapshot, not as a continuation of the Dec-2025 annexure series without flagging the jump.
- Bihar: Civil 558,242; Criminal 3,271,364; Total 3,829,606; age bands 934,575 / 590,232 / 439,241 / 1,107,705 / 757,907.
