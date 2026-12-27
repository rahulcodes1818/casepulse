# CasePulse — disposal fill (slice B)

File: `disposal_fill.csv` — 537 data rows + header, same header as
`casepulse_tableau.csv`:
`Year,State,CrimeHead,Registered,Chargesheeted,TrialCompleted,ConvictedCases,PendingTrial,PersonsArrested,PersonsChargesheeted,PersonsConvicted,SourceURL`

Merge rule: join on `Year + State + CrimeHead` and copy each non-blank disposal
field into the existing row. `Registered` is repeated from the existing CSV only
for key matching (it is not a newly filled field). A blank in this file means
"not newly verified here" — either already filled in the existing CSV or not
published state-wise (see gaps below). `0` appears only where the source prints
0. Nothing is estimated or interpolated. No fill field overwrites an already
filled existing field (checked: 0 conflicts, 0 duplicate keys, every row has a
SourceURL).

## What was filled

Only two heads have official state-wise disposal tables for these years:
**All IPC** (total cognizable IPC, Volume III Tables 17A.2 / 18A.2 / 19A.6) and
**Cyber Crime** (total cyber crimes, Volume II Tables 9A.5 / 9A.7 / 9A.9).
537 rows = All IPC 2017–2022 (36 + 35 + 35 + 36 + 36 + 36 = 214) + Cyber Crime
2014–2022 (36 × 9 = 323).

Newly filled field counts (of 537 rows): Chargesheeted 214, TrialCompleted 431,
ConvictedCases 250, PendingTrial 537, PersonsArrested 144,
PersonsChargesheeted 250, PersonsConvicted 144.

Per year/head, the fields added are exactly the ones blank in the existing CSV:

| Head | Years | Fields added |
|---|---|---|
| All IPC | 2017 | TrialCompleted, ConvictedCases, PendingTrial, PersonsArrested, PersonsChargesheeted, PersonsConvicted |
| All IPC | 2018–2020 | Chargesheeted, ConvictedCases, PendingTrial, PersonsChargesheeted |
| All IPC | 2021–2022 | Chargesheeted, TrialCompleted, ConvictedCases, PendingTrial, PersonsArrested, PersonsChargesheeted, PersonsConvicted |
| Cyber Crime | 2014–2021 | TrialCompleted, PendingTrial |
| Cyber Crime | 2022 | Chargesheeted, TrialCompleted, ConvictedCases, PendingTrial, PersonsArrested, PersonsChargesheeted, PersonsConvicted |

After merging, All IPC and Cyber Crime have every disposal field filled for
every year 2014–2022 present in the existing CSV (All IPC 2014–2016 and Cyber
chargesheeted/convicted/persons 2014–2021 were already filled). Overall dataset
fill would rise to: Chargesheeted 49.5%, TrialCompleted 47.9%, ConvictedCases
49.5%, PendingTrial 38.3%, PersonsArrested/Chargesheeted/Convicted 49.5%
(from 39.9 / 28.6 / 38.3 / 14.3 / 43.0 / 38.3 / 43.0%).

## Sources (SourceURL column; `;` = two table PDFs for that row)

Field definitions from the NCRB tables: Chargesheeted = police disposal
"Cases Chargesheeted during the Year" total (Table 17A.2/9A.5 col. 18, previous
+ current year cases — same definition as the existing 2017 All IPC
Chargesheeted); ConvictedCases = court disposal col. 15; TrialCompleted = court
disposal col. 18 (convicted + discharged + acquitted); PendingTrial = court
disposal col. 20 (pending trial at end of year); Persons* = persons disposal
totals (male + female, plus transgender column where printed from 2021).

1. **All IPC + Cyber 2017** — NCRB *Crime in India 2017* individual table PDFs
   on the official NCRB/MHA host (same upload paths as ncrb.gov.in):
   - https://www.ncrb.mha.gov.in/uploads/2022/July/11/custom/crime-in-india/Table-18A.2_4.pdf
   - https://www.ncrb.mha.gov.in/uploads/2022/July/11/custom/crime-in-india/table-19A.6_2-2017.pdf
   - https://www.ncrb.mha.gov.in/uploads/2022/July/11/custom/crime-in-india/table-9A.7_2-2017.pdf
   (Tables 17A.2 / 9A.5 / 9A.9 were also read for validation and cross-checks;
   their fields were already filled in the existing CSV, so they are not cited
   as fill sources.)
2. **All IPC + Cyber 2018** — NCRB *Crime in India 2018* Volumes III (All IPC)
   and II (Cyber), read from The Hindu Centre mirror of the official volumes:
   - https://www.thehinducentre.com/resources/article30555370.ece/binary/Crime%20in%20India%202018%20-%20Volume%203.pdf
   - https://www.thehinducentre.com/resources/article30555365.ece/binary/Crime%20in%20India%202018%20-%20Volume%202.pdf
3. **All IPC + Cyber 2019–2022** — NCRB *Crime in India* Volumes III (All IPC)
   and II (Cyber) for each year, read from the Internet Archive (PARI) mirror
   of the official volumes (same mirror already cited in the existing dataset
   for 2022 Volume I), e.g.
   https://archive.org/download/PARI.crime-in-india-2022-volume-iii/crime-in-india-2022-volume-iii.pdf
   and …-volume-ii… for Cyber; year in the URL varies 2019–2022.
4. **Cyber 2014–2016 TrialCompleted/PendingTrial** — Lok Sabha Unstarred
   Question No. 1271, answered 09.02.2021, Annexure (State/UT-wise CR, CCS,
   CON, CDS, CAQ, CPTEY, PAR, PCS, PCV under Total Cyber Crimes 2014–2019;
   "Source: Crime in India"), official Sansad library PDF:
   https://eparlib.sansad.in/bitstream/123456789/990889/1/AU1271.pdf
   PendingTrial is the printed CPTEY. TrialCompleted is the sum of the three
   printed components CON + CDS + CAQ — the same definition as court-disposal
   col. 18 used for 2017–2022 (CDS is printed 0 for every State/UT in
   2014–2016). This is addition of printed fields, not an estimate; it is the
   only derived field in this file.

Entity handling matches the existing CSV: where the existing row is the
combined "D&N Haveli and Daman & Diu" but the year's table lists the two
erstwhile UTs separately (All IPC 2018–2019, Cyber 2019), the two printed
values were summed for the combined row (same precedent as Rape PendingTrial
2017–2019 in the existing data). Jammu & Kashmir includes Ladakh in the
2018–2019 tables, matching the existing rows (no Ladakh row those years);
Ladakh is separate from 2020. State names are exactly as in the existing CSV
("Delhi", "A&N Islands").

## Validation

Every extracted table was summed over States/UTs and matched the printed
TOTAL (ALL INDIA) **exactly** — 111 field checks, 0 failures. Sums (=
printed totals):

- Cyber 2014: Registered 9622; ConvictedCases 76; CasesAcquitted 242; PendingTrial 3957; TrialCompleted (CON+CDS+CAQ) 318
- Cyber 2015: Registered 11592; ConvictedCases 234; CasesAcquitted 406; PendingTrial 6435; TrialCompleted 640
- Cyber 2016: Registered 12317; ConvictedCases 201; CasesAcquitted 542; PendingTrial 9381; TrialCompleted 743
- All IPC 2017: Registered 3062579; Chargesheeted 2147511; ConvictedCases 649852; TrialCompleted 1331222; PendingTrial 9968435; PersonsArrested 3727909; PersonsChargesheeted 3572935; PersonsConvicted 873983
- Cyber 2017: Registered 21796; Chargesheeted 5180; ConvictedCases 152; TrialCompleted 674; PendingTrial 13182; PersonsArrested 11601; PersonsChargesheeted 8306; PersonsConvicted 162
- All IPC 2018: Registered 3132954; Chargesheeted 2138710; ConvictedCases 638955; TrialCompleted 1277011; PendingTrial 10659729; PersonsArrested 3315033; PersonsChargesheeted 3575644; PersonsConvicted 864686
- Cyber 2018: Registered 27248; Chargesheeted 7234; ConvictedCases 495; TrialCompleted 1044; PendingTrial 18966; PersonsArrested 13569; PersonsChargesheeted 10306; PersonsConvicted 601
- All IPC 2019: Registered 3225701; Chargesheeted 2123924; ConvictedCases 620809; TrialCompleted 1232507; PendingTrial 11256816; PersonsArrested 3112639; PersonsChargesheeted 3556801; PersonsConvicted 837075
- Cyber 2019: Registered 44546; Chargesheeted 9269; ConvictedCases 366; TrialCompleted 1032; PendingTrial 26406; PersonsArrested 15212; PersonsChargesheeted 14516; PersonsConvicted 485
- All IPC 2020: Registered 4254356; Chargesheeted 2611925; ConvictedCases 453890; TrialCompleted 766962; PendingTrial 13109693; PersonsArrested 4424852; PersonsChargesheeted 4417740; PersonsConvicted 634229
- Cyber 2020: Registered 50035; Chargesheeted 14176; ConvictedCases 1110; TrialCompleted 1626; PendingTrial 36236; PersonsArrested 18420; PersonsChargesheeted 18189; PersonsConvicted 1369
- All IPC 2021: Registered 3663360; Chargesheeted 2720265; ConvictedCases 676668; TrialCompleted 1186377; PendingTrial 14444079; PersonsArrested 3492436; PersonsChargesheeted 4418024; PersonsConvicted 885842
- Cyber 2021: Registered 52974; Chargesheeted 18744; ConvictedCases 491; TrialCompleted 1155; PendingTrial 47840; PersonsArrested 27374; PersonsChargesheeted 25512; PersonsConvicted 736
- All IPC 2022: Registered 3561379; Chargesheeted 2611526; ConvictedCases 814669; TrialCompleted 1503410; PendingTrial 15237691; PersonsArrested 3228322; PersonsChargesheeted 4367588; PersonsConvicted 1055181
- Cyber 2022: Registered 65893; Chargesheeted 18925; ConvictedCases 1118; TrialCompleted 2402; PendingTrial 60080; PersonsArrested 25799; PersonsChargesheeted 26261; PersonsConvicted 1407

Cross-checks against fields already in the existing CSV agree everywhere
except the known source-vintage differences below (15 cells): the existing
values come from later Sansad annexures that revised the original volume.

- **West Bengal 2019** (All IPC and Cyber): the 2019 volume reuses 2018 data
  for West Bengal (non-receipt, as noted in the existing notes). The fill
  fields for West Bengal 2019 are therefore the as-published 2019-volume
  (2018) values, while the existing Registered/TrialCompleted/persons values
  are later corrected figures (e.g. All IPC Registered 157610 in the volume vs
  157506 existing; Cyber Registered 335 vs 524). Same treatment as the
  existing Murder/Rape West Bengal 2019 rows — keep, but do not compute
  2019 West Bengal rates mixing the two vintages without noting it.
- **Assam / Karnataka 2018**: small revisions between the 2018 volume and the
  later annexure used for existing fields (Assam All IPC Registered 112232 vs
  112233, TrialCompleted 31916 vs 31912, PersonsArrested 130638 vs 130612;
  Karnataka PersonsArrested 152707 vs 152690; Assam Cyber PersonsChargesheeted
  242 vs 224). Fill fields are the 2018-volume values.
- All IPC 2019 Registered total in the volume is 3225701 vs 3225597 in the
  existing data (West Bengal difference above); Registered was not overwritten.

## Bihar Murder 2022 — verdict: disposal NOT published state-wise

Exact existing row (unchanged by this slice; no Bihar Murder row is in
`disposal_fill.csv` because no disposal field could be verified):

```
2022,Bihar,Murder,2930,,,,,,,,https://sansad.in/getFile/loksabhaquestions/annex/184/AU1954_6KKC9J.pdf?source=pqals
```

Registered = **2930** (Lok Sabha USQ 1954, 11.03.2025, Annexure-I; Bihar
2020 = 3150, 2021 = 2799, 2022 = 2930). Chargesheeted, TrialCompleted,
ConvictedCases, PendingTrial and all Persons fields for Bihar Murder 2022 are
**not published** in any official table found:

- *Crime in India 2022* Chapter 2A (Murder) has only Tables 2A.1 (cases
  registered, State/UT-wise), 2A.2 (motives) and 2A.3 (victims) — no disposal.
- Volume III disposal is either crime-head-wise All-India (17A.1 police,
  18A.1 court, 19A.5 persons — Murder disposal exists only as an All-India
  row) or State/UT-wise for total IPC only (17A.2 / 18A.2 / 19A.6, used above
  for All IPC). There is no State × Murder disposal table in the volume.
- Sansad annexures citing NCRB were searched for a State × Murder
  chargesheeted/convicted/pending/persons table for 2017–2022 (including
  exact-phrase searches on the annexure titles "Cases Registered (CR), Cases
  Chargesheeted (CCS), Cases Convicted (CON) … under Murder", "under Murder
  during 2020-2022", and Bihar + 2930 + chargesheeted/convicted). The only
  State-wise Murder annexures found are Registered-only (USQ 1954 above) and
  the 2017–2019 Registered/TrialCompleted/PendingTrial annexure already in the
  dataset (USQ 1358, 09.02.2021). Subset tables (murder of SC/ST persons,
  senior citizens, children, foreign tourists) exist but are not total Murder
  and were not used.

So the honest UI state for Bihar → Murder → 2022 remains Registered 2930 with
disposal "not published state-wise by NCRB" — not zero, not estimated from the
All-India chargesheeting rate. For contrast, Bihar 2022 rows that this slice
does complete: All IPC — Registered 211079, Chargesheeted 177255,
TrialCompleted 22799, ConvictedCases 13481, PendingTrial 1582705,
PersonsArrested 196073, PersonsChargesheeted 235304, PersonsConvicted 17583;
Cyber Crime — Registered 1621, Chargesheeted 901, TrialCompleted 5,
ConvictedCases 2, PendingTrial 2817, PersonsArrested 1435,
PersonsChargesheeted 1009, PersonsConvicted 2.

## Gaps that remain genuinely unpublished state-wise

The *Crime in India* structure (checked in the 2018–2022 volumes) publishes
State/UT-wise disposal only for chapter totals: total IPC (17A.2/18A.2/19A.6),
total crimes against women (3A), children (4A), senior citizens (6A), SC (7A),
ST (7C), economic offences (8A), cyber crimes (9A.5/9A.7/9A.9 — used above),
offences against the State (10A) and environment (11). Individual IPC heads
(Murder, Rape, Kidnapping, Theft, Robbery, Dacoity) get State-wise disposal
only when a Sansad annexure compiles it from NCRB data. Searches of Sansad
annexures (exact annexure-title phrases for each head, with
chargesheeted/convicted/persons/pending terms, 2014–2022) found no further
such table beyond those already in the dataset plus USQ 1271 above. Remaining
blanks after this fill, and why:

- **Murder**: Chargesheeted/ConvictedCases/Persons* 2017–2022 and
  TrialCompleted/PendingTrial 2014–2016 + 2020–2022 — no State-wise table
  published (2014–2016 CCS/CON/persons and 2017–2019 CTC/CPT annexures are
  already in the dataset; nothing equivalent for later years).
- **Kidnapping** (general Kidnapping & Abduction): all disposal 2016–2022 and
  the missing 2015 Registered series — only children-only / women-only subset
  annexures exist; subsets were not used, as they would mislabel the series.
  (A 2023 Kidnapping chargesheeted annexure exists, outside this dataset's
  range, showing NCRB can compile it — but no 2016–2022 equivalent was found.)
- **Theft / Robbery / Dacoity**: all State-wise disposal, all years — no
  official State × head disposal table; annexures found are Registered-only
  (e.g. LS USQ 973, 13.12.2022, Theft/Robbery/Dacoity/Rape/child-kidnapping
  Registered 2019–2021) or subsets (highway, bank/ATM, SC/ST, foreigners,
  senior citizens, railways), none of which is the total head.
- **Rape PendingTrial** 2014–2016 and 2020–2022 — Chapter 3A court disposal is
  total-crimes-against-women State-wise / head-wise All-India; the only
  State-wise Rape pending annexure found is 2017–2019 (USQ 1358, already in
  the dataset).

These blanks should stay blank in the UI ("Official table import pending" /
"not published state-wise"), never zero and never derived from All-India rates.
