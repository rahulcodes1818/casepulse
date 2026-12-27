# Murder / Rape / Kidnapping — NCRB state-wise data (CasePulse slice)

File: `murder_rape_kidnap.csv` — 930 rows, one per Year × State/UT × CrimeHead.
Header: `Year,State,CrimeHead,Registered,Chargesheeted,TrialCompleted,ConvictedCases,PendingTrial,PersonsArrested,PersonsChargesheeted,PersonsConvicted,SourceURL`

All values are transcribed from official NCRB "Crime in India" tables / Lok Sabha
annexures reproducing NCRB data. Nothing is estimated. Missing = blank (never 0
unless the source prints 0, e.g. Lakshadweep murder/kidnapping zeros are as printed).

## Definitions
- **Murder** = Murder (Sec. 302 IPC) as in NCRB tables.
- **Rape** = Rape (Sec. 376 IPC).
- **Kidnapping** = general **Kidnapping & Abduction** (all victims — male, female,
  children). Children-only and women-only kidnapping annexures were deliberately
  NOT used, as they are subsets and would mislabel the series.

## Coverage and field completeness
| CrimeHead | Years | Rows | Fields filled |
|---|---|---|---|
| Murder | 2014–2022 (all 9) | 324 (36/yr) | 2014–2016: Registered, Chargesheeted, ConvictedCases, PersonsArrested/Chargesheeted/Convicted (TrialCompleted, PendingTrial blank). 2017–2019: Registered, TrialCompleted, PendingTrial only. 2020–2022: Registered only. |
| Rape | 2014–2022 (all 9) | 318 (35/yr 2014–19, 36/yr 2020–22) | All fields except PendingTrial; PendingTrial added for 2017–2019 only. |
| Kidnapping | 2014, 2016–2022 (**2015 missing**) | 288 (36/yr × 8) | 2014: Registered, Chargesheeted, ConvictedCases, Persons*. 2016–2022: Registered only. |

No official state-wise general Kidnapping & Abduction table for 2015 was found
(only children/women subsets and all-India totals: 82,999 registered in 2015), so
2015 kidnapping rows are omitted rather than filled from a subset.

## Sources (SourceURL column; `;` = two sources merged for that row)
1. Murder 2014 — Lok Sabha USQ 328 annexure (Murder 2012–2014), sansad.in …/annex/6/AU328.pdf
2. Murder 2015–2016 — Lok Sabha USQ 4040 annexure (20.03.2018), sansad.in …/annex/14/AU4040.pdf
3. Murder 2017–2019 (CR/CTC/CPT) + Rape PendingTrial 2017–2019 — Lok Sabha USQ 1358
   Annexure-I & III (09.02.2021), sansad.in …/annex/175/AU1358.pdf
4. Murder 2020–2022 (Registered) — Lok Sabha USQ 1954 Annexure-I (11.03.2025),
   sansad.in …/annex/184/AU1954_6KKC9J.pdf
5. Rape 2014–2022 (CR/CCS/CON/CTC/PAR/PCS/PCV) — Lok Sabha USQ 1280 Annexure-II
   (09.02.2024, Rape 2010–2022), sansad.in …/annex/1715/AU1280.pdf
6. Kidnapping 2014 — Lok Sabha USQ 2710 Annexure-II (02.08.2016), sansad.in …/annex/9/AU2710.pdf
7. Kidnapping 2016 (Registered) — NCRB Crime in India 2018 Vol.1, Table 2C.1 (2016–2018), ncrb.mha.gov.in
8. Kidnapping 2017–2019 (Registered) — NCRB Crime in India 2019, Table 2C.1, ncrb.gov.in
9. Kidnapping 2020–2022 (Registered) — NCRB Crime in India 2022 Vol.1, Table 2C.1, ncrb.mha.gov.in

Rape rows 2017–2019 carry both URLs (5;3): all fields from source 5, PendingTrial
from source 3. In source 3, D&N Haveli and Daman & Diu are listed separately while
source 5 merges them; their two PendingTrial values were summed for the merged row.

## Caveats
- **West Bengal 2019**: NCRB did not receive WB 2019 data in time and reused 2018
  figures (noted in sources 3 and 8). This affects Murder/Kidnapping 2019 WB rows
  and Rape PendingTrial 2019 WB. Rape source 5 instead prints WB 2019 CR=1068,
  CTC=707 (source 3 prints 1069/497, the reused-2018 values); the CSV keeps
  source 5 values for CR/CTC and source 3 only for PendingTrial.
- **Entity changes**: Jammu & Kashmir is a state row up to 2019 (Ladakh included;
  rape annexure lists Ladakh blank before 2020, hence 35 rape rows/yr 2014–19);
  from 2020 J&K and Ladakh are separate UTs. D&N Haveli and Daman & Diu are
  separate rows in sources up to 2019 and one merged UT from 2020 (rape source 5
  merges them retroactively for all years, as its own footnote states).
  Telangana exists from 2014. State names are as printed ("Delhi", "A&N Islands"
  normalised from "Delhi UT"/"A & N Islands").
- Chargesheeted/convicted/persons counts in a year include disposal of cases
  from previous years (NCRB note), so they can exceed Registered (e.g. Bihar
  rape 2016 chargesheeted 1157 > registered 1008) — this is as published.
- Kidnapping 2019 all-India total is 105,037 in Table 2C.1 (some later NCRB text
  says 105,036); state rows sum to 105,037 and are kept as printed.
- Uttar Pradesh kidnapping 2022 = 16,263 in Table 2C.1 (some news reports say
  16,262); table value kept.

## Validation performed
- Row count per head-year checked (36 states/UTs; 35 for rape 2014–19, see above).
- Sum of Registered over states equals the printed TOTAL (ALL INDIA) for every
  head-year (e.g. Murder 2014 33,981; 2016 30,450; 2022 28,522. Rape 2014 36,735;
  2016 38,947; 2019 32,032; 2022 31,516. Kidnapping 2014 77,237; 2016 88,008;
  2019 105,037; 2022 107,588).
- Other field sums spot-checked against printed totals (Murder 2016, Rape 2016 &
  2022, Kidnapping 2014, Murder/Rape 2019) — all match.
- Seed rows verified exactly: Bihar 2016 Rape 1008/1157/146/997/1216/174
  (TrialCompleted 390 also filled from source 5) and Bihar 2016 Murder
  2581/3188/544/3520/4107/947.
- Rape CR/CTC 2017–2019 cross-checked between sources 5 and 3: identical for all
  states except West Bengal 2019 (see caveat).
- No duplicate Year×State×CrimeHead keys; every row has a SourceURL; totals rows
  (TOTAL STATE(S)/UT(S)/ALL INDIA) excluded from the CSV.
