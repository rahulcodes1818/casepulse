# CasePulse — All IPC, state-wise (verified NCRB original data)

File: `all_ipc.csv` — 322 data rows + header.
Header: `Year,State,CrimeHead,Registered,Chargesheeted,TrialCompleted,ConvictedCases,PendingTrial,PersonsArrested,PersonsChargesheeted,PersonsConvicted,SourceURL`
CrimeHead is `All IPC` (Total Cognizable IPC Crimes) on every row. No IPC+SLL combined figures were used. Missing field = blank (never 0, except where the source itself prints 0 — Lakshadweep TrialCompleted/PersonsConvicted 2018–2020). Nothing estimated or invented.

## Sources (all official; NCRB "Crime in India" via Sansad annexure, or NCRB table PDF)

1. **2014, 2015, 2016 — all 8 numeric fields, 36 States/UTs each year (108 rows)**
   Lok Sabha Unstarred Question No. 2570, answered 09.07.2019, Annexure-I-A/I-B/I-C
   (State/UT-wise cases registered, charge-sheeted, trials completed, convicted, pending trial at end of year, persons arrested, persons charge-sheeted, persons convicted under IPC Crimes; "Source: Crime in India").
   https://sansad.in/getFile/loksabhaquestions/annex/171/AU2570.pdf?source=pqals
   Includes the seed row, completed from the same annexure: Bihar 2016 = 164163, 130005, 41763, 5799, 886037, 233536, 198437, 10561.

2. **2017 — Registered + Chargesheeted only, 36 States/UTs (36 rows)**
   NCRB, Crime in India 2017, Table 17A.2 "Police Disposal of IPC Crime Cases (State/UT-wise) – 2017"
   (Registered = "Cases Reported during the year", col. 4; Chargesheeted = "Cases Chargesheeted during the Year", total col. 18).
   https://www.ncrb.gov.in/uploads/2022/July/11/custom/crime-in-india/Table-17A.2_1.pdf
   TrialCompleted, ConvictedCases, PendingTrial, PersonsArrested, PersonsChargesheeted, PersonsConvicted are blank for 2017 (not extracted from Tables 18A.2/19A.6 in this pass — do not fill from IPC+SLL annexures).

3. **2018, 2019, 2020 — Registered, TrialCompleted, PersonsArrested, PersonsConvicted (35 + 35 + 36 = 106 rows)**
   Lok Sabha Unstarred Question No. 5492, answered 05.04.2022, Annexure-II, first table
   ("State/UT-wise Cases Registered (CR), Cases in which Trials Completed (CTC), Persons Arrested (PAR) and Persons Convicted (PCV) under Total Cognizable IPC Crimes during 2018, 2019 & 2020"). The separate SLL table in the same annexure was NOT used.
   https://sansad.in/getFile/loksabhaquestions/annex/178/AU5492.pdf?source=pqals
   Chargesheeted, ConvictedCases, PendingTrial, PersonsChargesheeted are blank for 2018–2020.
   Ladakh has no row for 2018/2019 (source prints "–"; Jammu & Kashmir figure includes Ladakh in 2018 per source note) and a row for 2020. D&N Haveli and Daman & Diu is a combined UT row from 2018 onward (combined data for 2018 per source note).

4. **2021, 2022 — Registered only, 36 States/UTs each year (72 rows)**
   Rajya Sabha Unstarred Question No. 2145, answered 19.03.2025, Annexure
   ("State/UT-wise Cases Registered (CR), Crime Rate under Total Cognizable IPC & SLL Crimes during 2020–2022"; only the "Total Cognizable IPC Crimes" CR columns for 2021 and 2022 were taken — SLL and IPC+SLL columns were NOT used. Its 2020 IPC CR column matches source 3 state-by-state.)
   https://sansad.in/getFile/annex/267/AU2145_prP1C2.pdf?source=pqars
   All other numeric fields are blank for 2021–2022.

## Coverage summary

- Years: 2014–2022, every year present. Rows per year: 2014–2017: 36 each; 2018: 35; 2019: 35; 2020–2022: 36 each. Total 322.
- States/UTs: 38 distinct labels over the period because of reorganisations (29 States + 7 UTs in 2014–2017 incl. Jammu & Kashmir as a State and separate D&N Haveli / Daman & Diu; 28 States + 8 UTs from 2020 incl. Ladakh and combined D&N Haveli and Daman & Diu). "Delhi UT" in the 2014–2016 source is normalised to "Delhi"; "A & N Islands" to "A&N Islands". No other renaming.
- Field fill counts (of 322): Registered 322; Chargesheeted 144 (2014–2017); TrialCompleted 214 (2014–2016, 2018–2020); ConvictedCases 108 (2014–2016); PendingTrial 108 (2014–2016); PersonsArrested 214 (2014–2016, 2018–2020); PersonsChargesheeted 108 (2014–2016); PersonsConvicted 214 (2014–2016, 2018–2020).

## Validation

For every year and every filled field, the state rows were summed and matched the source's printed TOTAL (ALL INDIA) exactly:
2014: 2851563 / 1997540 / 1341386 / 605144 / 8457818 / 3790495 / 3344414 / 857717;
2015: 2949400 / 2056716 / 1325989 / 621320 / 9013983 / 3636596 / 3299161 / 869022;
2016: 2975711 / 2094996 / 1274348 / 596078 / 9703482 / 3737870 / 3271262 / 794616;
2017 Registered 3062579, Chargesheeted 2147511;
2018: 3132955 / 1277007 / 3314990 / 864686; 2019: 3225597 / 1235676 / 3118779 / 836032; 2020: 4254356 / 766962 / 4424852 / 634229 (Registered / TrialCompleted / PersonsArrested / PersonsConvicted);
2021 Registered 3663360; 2022 Registered 3561379.

## Cautions for use

- Do not compare PendingTrial / TrialCompleted etc. across the blank years as if zero.
- 2020–2021 Registered figures include large COVID-era IPC registrations (e.g. Tamil Nadu 891700 in 2020, Gujarat 381849 in 2020) as published by NCRB — real published values, not errors.
- A frequently-found Sansad annexure (Lok Sabha USQ 347, 15.09.2020) gives CR/CCS/CON/PAR/PCS/PCV for 2016–2018 but for IPC+SLL combined; it was deliberately NOT used for this All-IPC slice.
- To complete the blank fields later, use NCRB Crime in India Volume III Tables 17A.2 (police disposal), 18A.2 (court disposal) and 19A.6 (persons disposal) for each year 2017–2022.
