# CasePulse — Theft / Robbery / Dacoity / Cyber Crime data notes

CSV: `theft_robbery_dacoity_cyber.csv` — 986 rows, exact header
`Year,State,CrimeHead,Registered,Chargesheeted,TrialCompleted,ConvictedCases,PendingTrial,PersonsArrested,PersonsChargesheeted,PersonsConvicted,SourceURL`

All values are copied from official NCRB tables or Sansad (Lok Sabha/Rajya Sabha)
annexures citing NCRB *Crime in India*. Nothing was estimated or interpolated.
Missing fields are blank; `0` appears only where the source prints 0.

## Coverage

| CrimeHead | Years | Geography | Fields filled |
|---|---|---|---|
| Cyber Crime | 2014–2021 | all 36 States/UTs (35 in 2019, Ladakh not separate) | Registered, Chargesheeted (CCS), ConvictedCases (CON), PersonsArrested (PAR), PersonsChargesheeted (PCS), PersonsConvicted (PCV) |
| Cyber Crime | 2022 | all 36 States/UTs | Registered only |
| Theft / Robbery / Dacoity | 2017, 2018, 2022 | all 36 States/UTs | Registered only (incidence `I` in Table 1A.4) |
| Theft / Robbery / Dacoity | 2019–2021 | 35 in 2019 (Ladakh `-`), 36 in 2020–2021 | Registered only |
| Theft / Robbery / Dacoity | 2014–2016 | Maharashtra + `All India` rows only | Registered only |

`TrialCompleted` and `PendingTrial` are blank throughout: none of the
state × crime-head sources used publish them for these heads (NCRB disposal
tables are crime-head-wise All-India or state-wise total IPC, not
state × Theft/Robbery/Dacoity/Cyber). Chargesheeted/convicted/persons fields
are likewise blank for Theft/Robbery/Dacoity state rows for the same reason;
only the Cyber Crime annexures publish CCS/CON/PAR/PCS/PCV state-wise.

## Sources (SourceURL in every row)

- Cyber 2014–2016: Lok Sabha Unstarred Q.6084 (04.04.2018), Annexure-1,
  https://sansad.in/getFile/loksabhaquestions/annex/14/AU6084.pdf?source=pqals
  (same table as Rajya Sabha Q.570, whose PDF text layer truncates 2016 columns).
- Cyber 2017–2018: Lok Sabha Unstarred Q.1606 (10.02.2021), Annexure-I,
  https://sansad.in/getFile/lsapps/loksabhaquestions/annex/175/AU1606.pdf?source=lsapps
  Its 2019 columns were NOT used (West Bengal 2019 repeats 2018: 335); 2019
  comes from Q.3307 below (West Bengal 524).
- Cyber 2019–2021: Lok Sabha Unstarred Q.3307 (21.03.2023), Annexure-I,
  https://sansad.in/getFile/loksabhaquestions/annex/1711/AU3307.pdf?source=pqals
- Cyber 2022 registered: Rajya Sabha Unstarred Q.234 (27.11.2024), Annexure-I,
  https://sansad.in/getFile/annex/266/AU234_ugkvWR.pdf?source=pqars
  Annexure-II of that answer is the fraud sub-category only and was not used.
  Note: its 2018 Delhi figure (1890) is inconsistent with its own totals;
  2018 Delhi Cyber (189) is taken from Q.1606, which sums correctly.
- Theft/Robbery/Dacoity 2019–2021: Lok Sabha Unstarred Q.973 (13.12.2022),
  https://sansad.in/getFile/lsapps/loksabhaquestions/annex/1710/AU973.pdf?source=lsapps
- Theft/Robbery/Dacoity 2017: NCRB Table 1A.4, *Crime in India 2017*,
  https://www.ncrb.gov.in/uploads/2022/July/11/custom/crime-in-india/table 1.1_7-2017.pdf
  (transcribed incidence columns; state sums match printed totals exactly:
  Theft 589058, Robbery 30742, Dacoity 3575).
- Theft/Robbery/Dacoity 2018: NCRB *Crime in India 2018*, Volume I, Table 1A.4,
  https://www.ncrb.mha.gov.in/uploads/nationalcrimerecordsbureau/custom/1653734481_Crime%20in%20India%202018%20-%20Volume%201_3_0_0.pdf
- Theft/Robbery/Dacoity 2022: NCRB *Crime in India 2022*, Volume I, Table 1A.4,
  read from the Internet Archive (PARI) mirror of the official volume because
  the ncrb.gov.in PDF could not be fetched in this session:
  https://archive.org/download/PARI.crime-in-india-2022-volume-i/crime-in-india-2022-volume-i.pdf
- Theft/Robbery/Dacoity 2014–2016 (All India + Maharashtra): Lok Sabha
  Unstarred Q.2800 (13.03.2018), Annexures I–II,
  https://sansad.in/getFile/loksabhaquestions/annex/14/AU2800.pdf?source=pqals

Validation: for every full-coverage year/head, the sum of state/UT
`Registered` in the CSV equals the printed TOTAL (ALL INDIA) in the source
(e.g. Cyber 2014 9622 … 2022 65893; Theft 2017 589058, 2018 625441,
2019 674414, 2020 493172, 2021 586649, 2022 652731; Robbery 2018 30822,
2022 28356; Dacoity 2018 3492, 2022 2666).

## Definitions

- Theft: older NCRB tables (pre-2017 format, e.g. Table 1.8) label it
  "Theft (Sec.379-382 IPC)". From *Crime in India 2017* Table 1A.4 onward the
  head is "Theft (Section 379 IPC)", split Auto/Motor Vehicle Theft + Other
  Thefts; Sec.380-type house theft sits under Burglary (Sec.454–460 r/w
  Sec.380 IPC). The 2014–2016 All-India/Maharashtra figures come from the
  older crime-head list. Treat 2014–2016 vs 2017+ Theft as a possible
  definition break; do not splice without noting it.
- Robbery: Sec.392/394/397 IPC (Table 1A.4). Dacoity (Total): Sec.395/397
  plus Dacoity with Murder Sec.396; "Attempt to Commit Dacoity/Robbery"
  (Sec.393 & 398) and "Making Preparation and Assembly for Committing
  Dacoity" (Sec.399 & 402) are separate heads and were NOT included.
- Cyber Crime: "Total Cyber Crimes" — crimes involving computer/communication
  devices as medium or target (IT Act + IPC), as titled in each annexure.
  Fraud-only sub-tables were excluded.

## State/UT naming

Names follow the source of each year, so a few entities change label over time:
Jammu & Kashmir is a State up to 2018 and a UT from 2019 (2019 figure includes
Ladakh, per source footnote; Ladakh is `-`/absent in 2019 and separate from
2020); D&N Haveli and Daman & Diu are separate UTs up to 2018 and combined
"D&N Haveli and Daman & Diu" from 2019 (2019 combined figure includes both
erstwhile UTs, per footnote); "Delhi UT" normalised to "Delhi";
"A & N Islands" normalised to "A&N Islands". 39 distinct State labels appear
including `All India`. Footnotes in sources: clarifications pending from
West Bengal, Assam, Arunachal Pradesh, Meghalaya & Sikkim (2018 volume);
clarifications pending from Nagaland (2022 volume).

Excluded on purpose: highway-only theft/robbery/dacoity annexure
(LS Q.1158), crimes against SC/ST/foreigners/senior citizens/juveniles,
railway (GRP/RPF) tables, bank/ATM robbery, and cyber-fraud sub-categories —
none of these are the total crime head.

## Theft, Bihar, 2016 — verdict: NOT verified, left out

No Theft/Bihar/2016 row is in the CSV. Serious search was done and no
accessible official state-wise table for 2016 could be obtained:

- Searched for *Crime in India 2016* Volume I / Table 1A.4 PDFs on
  ncrb.gov.in and ncrb.mha.gov.in (multiple query forms, exact table titles,
  "Theft (Total)" + Bihar); only the PIB release summary and All-India
  highlights are indexed — the 2016 volume/table PDFs are not.
- Internet Archive: PARI holds *Crime in India* 2019–2022 volumes only;
  no 2016 volume (checked identifier search and advancedsearch).
- Wayback CDX for ncrb.gov.in / ncrb.nic.in 2016 crime pages returned nothing.
- Sansad annexures found for 2014–2016 give only total cognizable IPC
  state-wise (Bihar 2016 total IPC = 164163) or crime-head-wise All-India
  plus Maharashtra (Q.2800). No annexure with Bihar theft 2016 was found.
- data.gov.in artefact confirms only All-India Theft 2016 = 494404
  (2014: 440915, 2015: 467833), matching Q.2800 — included as
  `State="All India"`.
- Older Table 1.8 values for Bihar theft (21423; 17667) are from pre-2014
  editions and were NOT used for 2016.

Verified Bihar Theft series in the CSV starts 2017: 27207 (2017), 30916
(2018), 34971 (2019), 31982 (2020), 38277 (2021), 42775 (2022). If the
printed *Crime in India 2016* Table 1A.4 (Offences against Property pages)
can be obtained, Bihar Theft 2016 should be read from its incidence column
and added with that PDF as SourceURL; until then it must stay blank/absent,
not estimated from neighbouring years.
