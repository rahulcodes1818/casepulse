# CasePulse — Years 2023 and 2024 (Data Slice A) — Notes

Output: `years2023_2024.csv` — 576 data rows = 2 years × 8 crime heads × 36 States/UTs.
Crime heads: All IPC, Murder, Rape, Theft, Robbery, Dacoity, Kidnapping, Cyber Crime.
State/UT labels match the existing `casepulse_tableau.csv` exactly (e.g. `Delhi`, `A&N Islands`, `D&N Haveli and Daman & Diu`, `Jammu & Kashmir`, `Ladakh`). Row order: Year, then CrimeHead in the order above, then NCRB SL order (28 States, then 8 UTs).

Rules applied: official sources only; blank = not published state-wise (never filled with 0 or an estimate); `0` appears only where the printed table itself shows 0; every row carries a `SourceURL` (two URLs separated by `;` where Registered and disposal come from different volumes/annexures).

## Sources (all official)

| Year | Volume | Official URL (as listed on ncrb.gov.in year-wise page) | Used for |
|---|---|---|---|
| 2023 | Crime in India 2023, Volume I (542 pp.) | https://www.ncrb.gov.in/uploads/files/1CrimeinIndia2023PartI1.pdf | Registered: All IPC, Murder, Rape, Theft, Robbery, Dacoity, Kidnapping |
| 2023 | Crime in India 2023, Volume II (518 pp.) | https://www.ncrb.gov.in/uploads/files/2CrimeinIndia2023PartII2.pdf | Cyber Crime registered + all disposal/persons |
| 2023 | Crime in India 2023, Volume III (526 pp.) | https://www.ncrb.gov.in/uploads/files/3CrimeinIndia2023PartIII2.pdf | All IPC police/court disposal + persons |
| 2024 | Crime in India 2024, Volume I (604 pp.) | https://www.ncrb.gov.in/uploads/files/11CrimeinIndia2024-VolumeI.pdf | Registered (+ IPC/BNS splits): All IPC, Murder, Rape, Theft, Robbery, Dacoity, Kidnapping |
| 2024 | Crime in India 2024, Volume II (574 pp.) | https://www.ncrb.gov.in/uploads/files/2CrimeinIndia2024-VolumeII.pdf | Cyber Crime registered + all disposal/persons |
| 2024 | Crime in India 2024, Volume III (566 pp.) | https://www.ncrb.gov.in/uploads/files/3CrimeinIndia2024-VolumeIII1.pdf | All IPC/BNS police/court disposal + persons |
| 2023 | Lok Sabha Unstarred Question No. 5178, answered 24.03.2026, Annexure-I (MHA, citing NCRB Crime in India 2023) | https://sansad.in/getFile/loksabhaquestions/annex/187/AU5178_hLoMuj.pdf?source=pqals | Kidnapping 2023 Cases Chargesheeted, State/UT-wise (only disposal field for Kidnapping) |

PDFs were downloaded from the official NCRB/MHA mirror (`ncrb.mha.gov.in/uploads/files/…`, same filenames) because `ncrb.gov.in` did not respond to direct download; the canonical `ncrb.gov.in` URLs above are the ones recorded in `SourceURL`. The data.gov.in Crime in India 2023 catalog was checked but its resources were not needed — the NCRB volumes are the original source.

## Table / column mapping

Column numbers are the printed `[n]` column numbers in each NCRB table.

### Registered — 2023

| CrimeHead | Table | Column |
|---|---|---|
| All IPC | Vol I, Table 1A.1 | col. 5 (Total Cognizable IPC Crimes) |
| Murder | Vol I, Table 2A.1 | col. 5 (cross-checked vs Table 1A.4 col. 3 — identical) |
| Kidnapping | Vol I, Table 2C.1 | col. 5 (cross-checked vs Table 1A.4 col. 129 — identical) |
| Rape | Vol I, Table 1A.4 | col. 174 |
| Theft | Vol I, Table 1A.4 | col. 263 |
| Robbery | Vol I, Table 1A.4 | col. 284 |
| Dacoity | Vol I, Table 1A.4 | col. 290 |
| Cyber Crime | Vol II, Table 9A.1 | col. 5 (Total Cyber Crimes) |

### Registered — 2024 (IPC + BNS; see Definitions)

| CrimeHead | Table | IPC col. | BNS col. | Total col. (= Registered) |
|---|---|---|---|---|
| All IPC | Vol I, Table 1A.1 | 5 | 6 | 7 |
| Murder | Vol I, Table 2A.1 col. 5 for Registered; split from Table 1A.4 | 148 | 149 | 150 (matches 2A.1 for every State/UT) |
| Kidnapping | Vol I, Table 2C.1 col. 5 for Registered; split from Table 1A.4 | 316 | 317 | 318 (matches 2C.1 for every State/UT) |
| Rape | Vol I, Table 1A.4 | 3 | 4 | 5 |
| Theft | Vol I, Table 1A.4 | 515 | 516 | 517 |
| Robbery | Vol I, Table 1A.4 | 565 | 566 | 567 |
| Dacoity | Vol I, Table 1A.4 | 570 | 571 | 572 |
| Cyber Crime | Vol II, Table 9A.1 | — | — | col. 5 (Total Cyber Crimes; no IPC/BNS split, total spans IT Act + IPC/BNS/SLL) |

### Disposal / persons (both years, same table numbers; 2024 titles read IPC/BNS)

| CrimeHead | Field | Table | Column |
|---|---|---|---|
| All IPC | Chargesheeted | Vol III, Table 17A.2 (Police Disposal, State/UT-wise) | col. 18 — Cases Charge sheeted (Col.16+Col.17) |
| All IPC | ConvictedCases | Vol III, Table 18A.2 (Court Disposal, State/UT-wise) | col. 15 — Cases Convicted (Col.13+Col.14) |
| All IPC | TrialCompleted | Vol III, Table 18A.2 | col. 18 — Cases in which Trials were Completed (Col.15+Col.16+Col.17) |
| All IPC | PendingTrial | Vol III, Table 18A.2 | col. 20 — Cases Pending Trial at End of the Year |
| All IPC | PersonsArrested / PersonsChargesheeted / PersonsConvicted | Vol III, Table 19A.6 | cols. 6 / 10 / 14 (totals) |
| Cyber Crime | Chargesheeted | Vol II, Table 9A.5 | col. 18 |
| Cyber Crime | ConvictedCases / TrialCompleted / PendingTrial | Vol II, Table 9A.7 | cols. 15 / 18 / 20 |
| Cyber Crime | PersonsArrested / PersonsChargesheeted / PersonsConvicted | Vol II, Table 9A.9 | cols. 6 / 10 / 14 (totals) |
| Kidnapping (2023 only) | Chargesheeted | Sansad AU5178 Annexure-I | CCS column |

## Validation — State/UT sums vs printed All-India totals

Every extracted field was summed over the 36 States/UTs and compared with the printed `TOTAL ALL INDIA` (or `TOTAL (ALL INDIA)`) figure in the same table. **All 61 checks match exactly — zero mismatches.** IPC + BNS = Registered also holds for every State/UT for every 2024 split head.

| Year–Head | Field | Sum of 36 States/UTs | Printed All-India | Match |
|---|---|---:|---:|---|
| 2023 All IPC | Registered | 3,763,102 | 3,763,102 | ✓ |
| 2023 All IPC | Chargesheeted | 2,753,235 | 2,753,235 | ✓ |
| 2023 All IPC | ConvictedCases | 907,028 | 907,028 | ✓ |
| 2023 All IPC | TrialCompleted | 1,678,367 | 1,678,367 | ✓ |
| 2023 All IPC | PendingTrial | 15,880,050 | 15,880,050 | ✓ |
| 2023 All IPC | PersonsArrested | 3,003,024 | 3,003,024 | ✓ |
| 2023 All IPC | PersonsChargesheeted | 4,766,289 | 4,766,289 | ✓ |
| 2023 All IPC | PersonsConvicted | 1,137,639 | 1,137,639 | ✓ |
| 2023 Murder | Registered | 27,721 | 27,721 | ✓ |
| 2023 Kidnapping | Registered | 113,564 | 113,564 | ✓ |
| 2023 Rape | Registered | 29,670 | 29,670 | ✓ |
| 2023 Theft | Registered | 689,580 | 689,580 | ✓ |
| 2023 Robbery | Registered | 26,599 | 26,599 | ✓ |
| 2023 Dacoity | Registered | 3,792 | 3,792 | ✓ |
| 2023 Cyber Crime | Registered | 86,420 | 86,420 | ✓ |
| 2023 Cyber Crime | Chargesheeted | 20,526 | 20,526 | ✓ |
| 2023 Cyber Crime | ConvictedCases | 886 | 886 | ✓ |
| 2023 Cyber Crime | TrialCompleted | 3,210 | 3,210 | ✓ |
| 2023 Cyber Crime | PendingTrial | 74,638 | 74,638 | ✓ |
| 2023 Cyber Crime | PersonsArrested | 26,309 | 26,309 | ✓ |
| 2023 Cyber Crime | PersonsChargesheeted | 31,584 | 31,584 | ✓ |
| 2023 Cyber Crime | PersonsConvicted | 1,104 | 1,104 | ✓ |
| 2024 All IPC | Registered | 3,544,608 | 3,544,608 | ✓ |
| 2024 All IPC | IPC | 1,903,047 | 1,903,047 | ✓ |
| 2024 All IPC | BNS | 1,641,561 | 1,641,561 | ✓ |
| 2024 All IPC | Chargesheeted | 2,540,668 | 2,540,668 | ✓ |
| 2024 All IPC | ConvictedCases | 845,098 | 845,098 | ✓ |
| 2024 All IPC | TrialCompleted | 1,584,487 | 1,584,487 | ✓ |
| 2024 All IPC | PendingTrial | 16,644,622 | 16,644,622 | ✓ |
| 2024 All IPC | PersonsArrested | 2,672,112 | 2,672,112 | ✓ |
| 2024 All IPC | PersonsChargesheeted | 4,311,655 | 4,311,655 | ✓ |
| 2024 All IPC | PersonsConvicted | 1,071,441 | 1,071,441 | ✓ |
| 2024 Murder | Registered | 27,049 | 27,049 | ✓ |
| 2024 Murder | IPC | 14,440 | 14,440 | ✓ |
| 2024 Murder | BNS | 12,609 | 12,609 | ✓ |
| 2024 Murder | Total14 | 27,049 | 27,049 | ✓ |
| 2024 Kidnapping | Registered | 96,079 | 96,079 | ✓ |
| 2024 Kidnapping | IPC | 46,637 | 46,637 | ✓ |
| 2024 Kidnapping | BNS | 49,442 | 49,442 | ✓ |
| 2024 Kidnapping | Total14 | 96,079 | 96,079 | ✓ |
| 2024 Rape | Registered | 29,536 | 29,536 | ✓ |
| 2024 Rape | IPC | 19,683 | 19,683 | ✓ |
| 2024 Rape | BNS | 9,853 | 9,853 | ✓ |
| 2024 Theft | Registered | 621,945 | 621,945 | ✓ |
| 2024 Theft | IPC | 321,139 | 321,139 | ✓ |
| 2024 Theft | BNS | 300,806 | 300,806 | ✓ |
| 2024 Robbery | Registered | 23,145 | 23,145 | ✓ |
| 2024 Robbery | IPC | 13,085 | 13,085 | ✓ |
| 2024 Robbery | BNS | 10,060 | 10,060 | ✓ |
| 2024 Dacoity | Registered | 2,393 | 2,393 | ✓ |
| 2024 Dacoity | IPC | 1,282 | 1,282 | ✓ |
| 2024 Dacoity | BNS | 1,111 | 1,111 | ✓ |
| 2024 Cyber Crime | Registered | 101,928 | 101,928 | ✓ |
| 2024 Cyber Crime | Chargesheeted | 24,847 | 24,847 | ✓ |
| 2024 Cyber Crime | ConvictedCases | 2,596 | 2,596 | ✓ |
| 2024 Cyber Crime | TrialCompleted | 4,567 | 4,567 | ✓ |
| 2024 Cyber Crime | PendingTrial | 90,630 | 90,630 | ✓ |
| 2024 Cyber Crime | PersonsArrested | 28,144 | 28,144 | ✓ |
| 2024 Cyber Crime | PersonsChargesheeted | 35,876 | 35,876 | ✓ |
| 2024 Cyber Crime | PersonsConvicted | 3,298 | 3,298 | ✓ |
| 2023 Kidnapping | Chargesheeted (Sansad AU5178) | 42,635 | 42,635 | ✓ |

Additional cross-checks: 2023 Murder Table 2A.1 vs Table 1A.4 and Kidnapping Table 2C.1 vs Table 1A.4 agree State-wise; 2024 Murder/Kidnapping Table 1A.4 totals agree State-wise with Tables 2A.1/2C.1; Sansad AU5178 Kidnapping 2023 Cases Registered agree State-wise with Table 2C.1, and its CCS sum (42,635) equals its printed All-India CCS.

### Registered All-India totals (for quick reference)

| CrimeHead | 2023 | 2024 |
|---|---:|---:|
| All IPC | 3,763,102 | 3,544,608 |
| Murder | 27,721 | 27,049 |
| Rape | 29,670 | 29,536 |
| Theft | 689,580 | 621,945 |
| Robbery | 26,599 | 23,145 |
| Dacoity | 3,792 | 2,393 |
| Kidnapping | 113,564 | 96,079 |
| Cyber Crime | 86,420 | 101,928 |

## Definitions and comparability — read before charting 2023→2024

- **2023 is the last full IPC year.** The Bharatiya Nyaya Sanhita (BNS) replaced the IPC from **1 July 2024**, so 2024 figures combine offences registered under IPC (Jan–Jun, and continuing cases) and BNS (Jul–Dec).
- **2024 `All IPC` = Total Cognizable IPC+BNS crimes** (Table 1A.1 col. 7). It is **not** IPC alone and **not** IPC+SLL combined. The label `All IPC` is kept only to match the existing series; in the UI it should be shown as “All IPC/BNS” for 2024. The same applies to its 2024 disposal/persons tables (17A.2/18A.2/19A.6, titled IPC/BNS).
- The exact CSV header has no IPC/BNS split columns, so the published 2024 splits are recorded in full in the next section. `Registered` is always the printed Total (IPC+BNS).
- **Murder 2024**: Table 1A.4 total “Murder (Section 103(1) BNS / Section 302 IPC) (Total a+b+c)” — (a) ordinary murder, (b) murder by a group of 5 or more persons (Sec. 103(2) BNS), (c) murder by life convict (Sec. 104 BNS). 2023: Sec. 302 IPC (as in prior years).
- **Rape 2024**: Sec. 64–71 BNS / Sec. 376 IPC. 2023: Sec. 376 IPC.
- **Kidnapping**: general Kidnapping & Abduction, all victims (not women/children subsets). 2024: Sec. 137–142 BNS / Sec. 363–369 IPC, total a–f.
- **Theft — definition break in 2024.** 2023 Theft is Sec. 379 IPC total (auto/motor-vehicle + other thefts), consistent with the existing series. 2024 Theft is “Theft (Section 303, 305–307 BNS / Section 379–382 IPC) (Total a to g)” — household theft, vehicle theft, theft from vehicles, idol/icon theft, government-property theft, servant/employee theft, other thefts, and snatching (Sec. 304 BNS) inside the a–g structure. It is **broader** than 2023; do not present 2023→2024 Theft as a like-for-like trend without flagging this.
- **Robbery 2024**: Sec. 309(4), 309(6), 311 BNS / Sec. 392/394/397 IPC (same scope as prior years).
- **Dacoity 2024**: total a+b — Sec. 310(2 & 3)/311 BNS / Sec. 395/397 IPC, plus dacoity with murder Sec. 310(3)/311 BNS / Sec. 396 IPC. Attempt/preparation remain separate and are excluded, as before.
- **Cyber Crime**: Total Cyber Crimes across the IT Act and IPC/BNS/SLL offences where a computer/communication device is the target or medium (Table 9A.1), as in the existing series. No IPC/BNS split is published for the total.
- **Disposal fields are flows during the year, not outcomes of that year's registrations.** Chargesheeted / convicted / persons in a year include disposal of cases registered in earlier years, so they can exceed `Registered` (e.g. persons chargesheeted). This is as published.
- **`TrialCompleted`** follows the NCRB court table definition: convicted + discharged + acquitted (Table 18A.2/9A.7 col. 18 = col.15+col.16+col.17), not convicted+acquitted only.
- **`PendingTrial`** is cases pending trial **at the end of the year** (a stock), not cases sent for trial during the year.

## 2024 IPC / BNS splits (published; `Registered` = IPC + BNS)

All-India splits:

| CrimeHead | IPC | BNS | Total (= Registered) |
|---|---:|---:|---:|
| All IPC | 1,903,047 | 1,641,561 | 3,544,608 |
| Murder | 14,440 | 12,609 | 27,049 |
| Rape | 19,683 | 9,853 | 29,536 |
| Theft | 321,139 | 300,806 | 621,945 |
| Robbery | 13,085 | 10,060 | 23,145 |
| Dacoity | 1,282 | 1,111 | 2,393 |
| Kidnapping | 46,637 | 49,442 | 96,079 |
| Cyber Crime | — | — | 101,928 |

Full State/UT-wise splits (2024):

### All IPC 2024 — IPC / BNS / Total

| State/UT | IPC | BNS | Total |
|---|---:|---:|---:|
| Andhra Pradesh | 59,112 | 56,964 | 116,076 |
| Arunachal Pradesh | 1,316 | 1,163 | 2,479 |
| Assam | 21,379 | 18,437 | 39,816 |
| Bihar | 127,983 | 110,770 | 238,753 |
| Chhattisgarh | 38,019 | 34,391 | 72,410 |
| Goa | 1,154 | 967 | 2,121 |
| Gujarat | 83,049 | 82,370 | 165,419 |
| Haryana | 61,421 | 51,680 | 113,101 |
| Himachal Pradesh | 6,479 | 5,592 | 12,071 |
| Jharkhand | 26,725 | 20,525 | 47,250 |
| Karnataka | 77,713 | 61,071 | 138,784 |
| Kerala | 99,978 | 84,550 | 184,528 |
| Madhya Pradesh | 151,757 | 131,117 | 282,874 |
| Maharashtra | 218,418 | 164,626 | 383,044 |
| Manipur | 3,081 | 1,491 | 4,572 |
| Meghalaya | 1,582 | 1,651 | 3,233 |
| Mizoram | 1,347 | 1,354 | 2,701 |
| Nagaland | 429 | 373 | 802 |
| Odisha | 88,671 | 82,522 | 171,193 |
| Punjab | 23,697 | 23,980 | 47,677 |
| Rajasthan | 131,979 | 81,373 | 213,352 |
| Sikkim | 308 | 199 | 507 |
| Tamil Nadu | 103,608 | 93,541 | 197,149 |
| Telangana | 105,022 | 85,682 | 190,704 |
| Tripura | 1,801 | 1,193 | 2,994 |
| Uttar Pradesh | 221,615 | 208,937 | 430,552 |
| Uttarakhand | 9,422 | 6,431 | 15,853 |
| West Bengal | 81,509 | 76,400 | 157,909 |
| A&N Islands | 304 | 218 | 522 |
| Chandigarh | 2,391 | 1,230 | 3,621 |
| D&N Haveli and Daman & Diu | 321 | 219 | 540 |
| Delhi | 136,669 | 138,733 | 275,402 |
| Jammu & Kashmir | 12,728 | 9,849 | 22,577 |
| Ladakh | 191 | 269 | 460 |
| Lakshadweep | 38 | 9 | 47 |
| Puducherry | 1,831 | 1,684 | 3,515 |

### Murder 2024 — IPC / BNS / Total

| State/UT | IPC | BNS | Total |
|---|---:|---:|---:|
| Andhra Pradesh | 487 | 411 | 898 |
| Arunachal Pradesh | 25 | 25 | 50 |
| Assam | 478 | 455 | 933 |
| Bihar | 1,418 | 1,369 | 2,787 |
| Chhattisgarh | 539 | 485 | 1,024 |
| Goa | 17 | 13 | 30 |
| Gujarat | 497 | 467 | 964 |
| Haryana | 499 | 457 | 956 |
| Himachal Pradesh | 51 | 33 | 84 |
| Jharkhand | 794 | 678 | 1,472 |
| Karnataka | 671 | 557 | 1,228 |
| Kerala | 206 | 132 | 338 |
| Madhya Pradesh | 964 | 849 | 1,813 |
| Maharashtra | 1,150 | 1,018 | 2,168 |
| Manipur | 57 | 26 | 83 |
| Meghalaya | 57 | 27 | 84 |
| Mizoram | 17 | 20 | 37 |
| Nagaland | 9 | 8 | 17 |
| Odisha | 627 | 631 | 1,258 |
| Punjab | 368 | 394 | 762 |
| Rajasthan | 912 | 695 | 1,607 |
| Sikkim | 4 | 10 | 14 |
| Tamil Nadu | 853 | 712 | 1,565 |
| Telangana | 583 | 457 | 1,040 |
| Tripura | 48 | 68 | 116 |
| Uttar Pradesh | 1,744 | 1,474 | 3,218 |
| Uttarakhand | 121 | 92 | 213 |
| West Bengal | 891 | 733 | 1,624 |
| A&N Islands | 5 | 6 | 11 |
| Chandigarh | 14 | 8 | 22 |
| D&N Haveli and Daman & Diu | 8 | 3 | 11 |
| Delhi | 258 | 246 | 504 |
| Jammu & Kashmir | 48 | 42 | 90 |
| Ladakh | 0 | 1 | 1 |
| Lakshadweep | 0 | 0 | 0 |
| Puducherry | 20 | 7 | 27 |

### Rape 2024 — IPC / BNS / Total

| State/UT | IPC | BNS | Total |
|---|---:|---:|---:|
| Andhra Pradesh | 316 | 125 | 441 |
| Arunachal Pradesh | 40 | 36 | 76 |
| Assam | 583 | 344 | 927 |
| Bihar | 659 | 506 | 1,165 |
| Chhattisgarh | 822 | 349 | 1,171 |
| Goa | 71 | 34 | 105 |
| Gujarat | 460 | 201 | 661 |
| Haryana | 1,046 | 345 | 1,391 |
| Himachal Pradesh | 216 | 108 | 324 |
| Jharkhand | 626 | 447 | 1,073 |
| Karnataka | 507 | 164 | 671 |
| Kerala | 719 | 221 | 940 |
| Madhya Pradesh | 2,039 | 1,022 | 3,061 |
| Maharashtra | 2,161 | 930 | 3,091 |
| Manipur | 15 | 4 | 19 |
| Meghalaya | 25 | 32 | 57 |
| Mizoram | 12 | 8 | 20 |
| Nagaland | 9 | 5 | 14 |
| Odisha | 624 | 644 | 1,268 |
| Punjab | 278 | 197 | 475 |
| Rajasthan | 3,527 | 1,344 | 4,871 |
| Sikkim | 5 | 2 | 7 |
| Tamil Nadu | 286 | 133 | 419 |
| Telangana | 719 | 429 | 1,148 |
| Tripura | 46 | 18 | 64 |
| Uttar Pradesh | 1,955 | 1,254 | 3,209 |
| Uttarakhand | 240 | 65 | 305 |
| West Bengal | 554 | 564 | 1,118 |
| A&N Islands | 6 | 1 | 7 |
| Chandigarh | 73 | 23 | 96 |
| D&N Haveli and Daman & Diu | 7 | 4 | 11 |
| Delhi | 860 | 198 | 1,058 |
| Jammu & Kashmir | 166 | 95 | 261 |
| Ladakh | 0 | 1 | 1 |
| Lakshadweep | 2 | 0 | 2 |
| Puducherry | 9 | 0 | 9 |

### Theft 2024 — IPC / BNS / Total

| State/UT | IPC | BNS | Total |
|---|---:|---:|---:|
| Andhra Pradesh | 6,000 | 6,022 | 12,022 |
| Arunachal Pradesh | 285 | 414 | 699 |
| Assam | 4,061 | 3,815 | 7,876 |
| Bihar | 22,446 | 25,089 | 47,535 |
| Chhattisgarh | 4,086 | 3,193 | 7,279 |
| Goa | 159 | 158 | 317 |
| Gujarat | 8,814 | 7,316 | 16,130 |
| Haryana | 13,281 | 13,228 | 26,509 |
| Himachal Pradesh | 271 | 285 | 556 |
| Jharkhand | 6,108 | 5,058 | 11,166 |
| Karnataka | 12,489 | 9,907 | 22,396 |
| Kerala | 2,435 | 2,402 | 4,837 |
| Madhya Pradesh | 18,635 | 15,857 | 34,492 |
| Maharashtra | 44,319 | 36,301 | 80,620 |
| Manipur | 1,128 | 559 | 1,687 |
| Meghalaya | 552 | 656 | 1,208 |
| Mizoram | 469 | 490 | 959 |
| Nagaland | 175 | 158 | 333 |
| Odisha | 8,877 | 8,504 | 17,381 |
| Punjab | 3,384 | 2,239 | 5,623 |
| Rajasthan | 25,717 | 18,152 | 43,869 |
| Sikkim | 14 | 16 | 30 |
| Tamil Nadu | 8,465 | 7,567 | 16,032 |
| Telangana | 11,419 | 9,850 | 21,269 |
| Tripura | 122 | 104 | 226 |
| Uttar Pradesh | 20,620 | 22,978 | 43,598 |
| Uttarakhand | 1,540 | 1,373 | 2,913 |
| West Bengal | 4,376 | 4,914 | 9,290 |
| A&N Islands | 17 | 26 | 43 |
| Chandigarh | 935 | 665 | 1,600 |
| D&N Haveli and Daman & Diu | 29 | 24 | 53 |
| Delhi | 88,625 | 92,348 | 180,973 |
| Jammu & Kashmir | 1,104 | 939 | 2,043 |
| Ladakh | 6 | 12 | 18 |
| Lakshadweep | 7 | 2 | 9 |
| Puducherry | 169 | 185 | 354 |

### Robbery 2024 — IPC / BNS / Total

| State/UT | IPC | BNS | Total |
|---|---:|---:|---:|
| Andhra Pradesh | 95 | 149 | 244 |
| Arunachal Pradesh | 13 | 16 | 29 |
| Assam | 297 | 146 | 443 |
| Bihar | 1,048 | 929 | 1,977 |
| Chhattisgarh | 205 | 208 | 413 |
| Goa | 6 | 7 | 13 |
| Gujarat | 253 | 246 | 499 |
| Haryana | 331 | 339 | 670 |
| Himachal Pradesh | 8 | 2 | 10 |
| Jharkhand | 245 | 193 | 438 |
| Karnataka | 1,007 | 560 | 1,567 |
| Kerala | 432 | 273 | 705 |
| Madhya Pradesh | 564 | 379 | 943 |
| Maharashtra | 2,738 | 1,993 | 4,731 |
| Manipur | 57 | 16 | 73 |
| Meghalaya | 12 | 18 | 30 |
| Mizoram | 6 | 4 | 10 |
| Nagaland | 8 | 6 | 14 |
| Odisha | 1,284 | 1,298 | 2,582 |
| Punjab | 65 | 159 | 224 |
| Rajasthan | 1,135 | 665 | 1,800 |
| Sikkim | 0 | 0 | 0 |
| Tamil Nadu | 1,141 | 696 | 1,837 |
| Telangana | 429 | 329 | 758 |
| Tripura | 3 | 8 | 11 |
| Uttar Pradesh | 603 | 560 | 1,163 |
| Uttarakhand | 90 | 51 | 141 |
| West Bengal | 119 | 94 | 213 |
| A&N Islands | 0 | 1 | 1 |
| Chandigarh | 25 | 20 | 45 |
| D&N Haveli and Daman & Diu | 3 | 2 | 5 |
| Delhi | 833 | 677 | 1,510 |
| Jammu & Kashmir | 25 | 9 | 34 |
| Ladakh | 0 | 2 | 2 |
| Lakshadweep | 0 | 0 | 0 |
| Puducherry | 5 | 5 | 10 |

### Dacoity 2024 — IPC / BNS / Total

| State/UT | IPC | BNS | Total |
|---|---:|---:|---:|
| Andhra Pradesh | 17 | 16 | 33 |
| Arunachal Pradesh | 2 | 1 | 3 |
| Assam | 39 | 33 | 72 |
| Bihar | 119 | 119 | 238 |
| Chhattisgarh | 32 | 23 | 55 |
| Goa | 0 | 2 | 2 |
| Gujarat | 57 | 39 | 96 |
| Haryana | 44 | 36 | 80 |
| Himachal Pradesh | 2 | 2 | 4 |
| Jharkhand | 36 | 53 | 89 |
| Karnataka | 85 | 73 | 158 |
| Kerala | 32 | 31 | 63 |
| Madhya Pradesh | 33 | 36 | 69 |
| Maharashtra | 264 | 194 | 458 |
| Manipur | 64 | 34 | 98 |
| Meghalaya | 5 | 4 | 9 |
| Mizoram | 1 | 1 | 2 |
| Nagaland | 1 | 1 | 2 |
| Odisha | 170 | 188 | 358 |
| Punjab | 16 | 24 | 40 |
| Rajasthan | 71 | 53 | 124 |
| Sikkim | 0 | 0 | 0 |
| Tamil Nadu | 70 | 41 | 111 |
| Telangana | 36 | 32 | 68 |
| Tripura | 3 | 1 | 4 |
| Uttar Pradesh | 32 | 25 | 57 |
| Uttarakhand | 7 | 7 | 14 |
| West Bengal | 26 | 24 | 50 |
| A&N Islands | 0 | 0 | 0 |
| Chandigarh | 1 | 2 | 3 |
| D&N Haveli and Daman & Diu | 0 | 0 | 0 |
| Delhi | 16 | 13 | 29 |
| Jammu & Kashmir | 0 | 2 | 2 |
| Ladakh | 0 | 0 | 0 |
| Lakshadweep | 0 | 0 | 0 |
| Puducherry | 1 | 1 | 2 |

### Kidnapping 2024 — IPC / BNS / Total

| State/UT | IPC | BNS | Total |
|---|---:|---:|---:|
| Andhra Pradesh | 241 | 227 | 468 |
| Arunachal Pradesh | 39 | 21 | 60 |
| Assam | 956 | 831 | 1,787 |
| Bihar | 3,394 | 3,911 | 7,305 |
| Chhattisgarh | 1,703 | 1,679 | 3,382 |
| Goa | 38 | 56 | 94 |
| Gujarat | 610 | 637 | 1,247 |
| Haryana | 1,436 | 1,764 | 3,200 |
| Himachal Pradesh | 158 | 235 | 393 |
| Jharkhand | 406 | 476 | 882 |
| Karnataka | 2,070 | 1,926 | 3,996 |
| Kerala | 123 | 97 | 220 |
| Madhya Pradesh | 6,103 | 5,744 | 11,847 |
| Maharashtra | 6,919 | 6,814 | 13,733 |
| Manipur | 74 | 48 | 122 |
| Meghalaya | 48 | 46 | 94 |
| Mizoram | 0 | 1 | 1 |
| Nagaland | 13 | 18 | 31 |
| Odisha | 3,397 | 3,417 | 6,814 |
| Punjab | 110 | 120 | 230 |
| Rajasthan | 5,139 | 3,944 | 9,083 |
| Sikkim | 19 | 14 | 33 |
| Tamil Nadu | 137 | 118 | 255 |
| Telangana | 1,853 | 1,519 | 3,372 |
| Tripura | 24 | 26 | 50 |
| Uttar Pradesh | 4,422 | 7,741 | 12,163 |
| Uttarakhand | 581 | 542 | 1,123 |
| West Bengal | 3,381 | 4,336 | 7,717 |
| A&N Islands | 7 | 10 | 17 |
| Chandigarh | 86 | 95 | 181 |
| D&N Haveli and Daman & Diu | 25 | 21 | 46 |
| Delhi | 2,832 | 2,748 | 5,580 |
| Jammu & Kashmir | 284 | 246 | 530 |
| Ladakh | 0 | 3 | 3 |
| Lakshadweep | 0 | 0 | 0 |
| Puducherry | 9 | 11 | 20 |

## Fill rates

Total rows: 576 (36 per year × head; no duplicates).

| Field | Filled | Fill % |
|---|---:|---:|
| Registered | 576 / 576 | 100.00% |
| Chargesheeted | 180 / 576 | 31.25% |
| TrialCompleted | 144 / 576 | 25.00% |
| ConvictedCases | 144 / 576 | 25.00% |
| PendingTrial | 144 / 576 | 25.00% |
| PersonsArrested | 144 / 576 | 25.00% |
| PersonsChargesheeted | 144 / 576 | 25.00% |
| PersonsConvicted | 144 / 576 | 25.00% |
| SourceURL | 576 / 576 | 100.00% |

By head: All IPC and Cyber Crime have all 7 disposal/persons fields filled for all 36 States/UTs in both years. Kidnapping has `Chargesheeted` for 2023 only (36 rows). Murder, Rape, Theft, Robbery, Dacoity have `Registered` only — see Gaps.

## Gaps — what is blank and why (not published State × head)

- **Murder, Rape, Theft, Robbery, Dacoity disposal/persons: blank in both years.** NCRB does not publish State/UT × crime-head disposal for these heads in Crime in India 2023/2024. The disposal chapters are organised the other way round: Tables 17A/18A/19A give crime-head-wise disposal for All-India and State/UT-wise disposal for total IPC(/BNS) only. Filling these cells would require estimation, which was not done.
- **Rape / Chapter 3A specifically:** Tables 3A.5 (police disposal), 3A.7 (court disposal) and 3A.9 (persons) are crime-head-wise for **All-India** (rape row exists, but no State split); Tables 3A.6, 3A.8 and 3A.10 are State/UT-wise for **total Crime Against Women**, not rape. There is no State × Rape disposal table, so Crime Against Women totals were **not** relabelled as Rape.
- **Murder Chapter 2A** publishes registered cases, motives and victims only — no State-wise disposal. **Kidnapping Chapter 2C** publishes registered cases, victims, purpose and recovery — no general State-wise disposal in the volume.
- **Kidnapping disposal:** only 2023 `Chargesheeted` could be filled, from the official Sansad AU5178 annexure (MHA citing NCRB). No equivalent official State-wise annexure was found for Kidnapping 2024, nor for Murder/Rape/Theft/Robbery/Dacoity disposal for 2023 or 2024, in targeted Sansad searches. Kidnapping trial/convicted/pending/persons remain blank both years.
- **Cyber Crime and All IPC have no gaps** — all disposal/persons fields are published State/UT-wise (Tables 9A.5/9A.7/9A.9 and 17A.2/18A.2/19A.6).
- If State × head disposal for Murder/Rape/etc. is needed in the dashboard, the honest options are: (1) show All-India head-wise disposal from Tables 17A/18A/19A / 3A.5/3A.7 as a separate national series, clearly labelled; or (2) leave State-level disposal blank for those heads. Do not back-fill from rates.

## Bihar spotlight (exact values in CSV)

| Year | Head | Registered | Chargesheeted | TrialCompleted | ConvictedCases | PendingTrial | PersonsArrested | PersonsChargesheeted | PersonsConvicted |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 2023 | All IPC | 231627 | 198069 | 17137 | 7368 | 1762042 | 177387 | 291774 | 12856 |
| 2023 | Murder | 2862 |  |  |  |  |  |  |  |
| 2023 | Rape | 902 |  |  |  |  |  |  |  |
| 2023 | Theft | 47737 |  |  |  |  |  |  |  |
| 2023 | Robbery | 2257 |  |  |  |  |  |  |  |
| 2023 | Dacoity | 223 |  |  |  |  |  |  |  |
| 2023 | Kidnapping | 14371 | 9110 |  |  |  |  |  |  |
| 2023 | Cyber Crime | 4450 | 2052 | 4 | 2 | 4865 | 2634 | 2570 | 9 |
| 2024 | All IPC | 238753 | 162494 | 22281 | 8684 | 1903357 | 148860 | 270426 | 13505 |
| 2024 | Murder | 2787 |  |  |  |  |  |  |  |
| 2024 | Rape | 1165 |  |  |  |  |  |  |  |
| 2024 | Theft | 47535 |  |  |  |  |  |  |  |
| 2024 | Robbery | 1977 |  |  |  |  |  |  |  |
| 2024 | Dacoity | 238 |  |  |  |  |  |  |  |
| 2024 | Kidnapping | 7305 |  |  |  |  |  |  |  |
| 2024 | Cyber Crime | 6380 | 917 | 12 | 8 | 5770 | 1333 | 1462 | 8 |

Bihar 2024 splits: All IPC/BNS 238,753 = IPC 127,983 + BNS 110,770; Murder 2,787 = IPC 1,418 + BNS 1,369; Rape 1,165 = IPC 659 + BNS 506; Theft 47,535 = IPC 22,446 + BNS 25,089; Robbery 1,977 = IPC 1,048 + BNS 929; Dacoity 238 = IPC 119 + BNS 119; Kidnapping 7,305 = IPC 3,394 + BNS 3,911.

