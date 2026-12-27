-- CasePulse SQL queries (MySQL / standard SQL)
-- Table: casepulse_cases
-- Columns: Year, State, CrimeHead, Registered, Chargesheeted, TrialCompleted,
--          ConvictedCases, PendingTrial, PersonsArrested, PersonsChargesheeted,
--          PersonsConvicted, SourceURL
-- Blank in Excel/CSV becomes NULL in SQL. NULL means "not published", not zero.

-- 1. One selection, like the dashboard filter: 2016 + Bihar + Murder
SELECT * FROM casepulse_cases
WHERE Year = 2016 AND State = 'Bihar' AND CrimeHead = 'Murder';

-- 2. All crime heads for one state and year
SELECT CrimeHead, Registered, Chargesheeted, ConvictedCases
FROM casepulse_cases
WHERE Year = 2016 AND State = 'Bihar'
ORDER BY Registered DESC;

-- 3. Chargesheet rate: how many registered cases reached chargesheet stage
SELECT Year, State, CrimeHead, Registered, Chargesheeted,
       ROUND(Chargesheeted * 100.0 / Registered, 1) AS chargesheet_rate_pct
FROM casepulse_cases
WHERE Registered > 0 AND Chargesheeted IS NOT NULL
ORDER BY chargesheet_rate_pct DESC;

-- 4. Conviction rate: convicted out of trials completed (correct denominator)
SELECT Year, State, CrimeHead, TrialCompleted, ConvictedCases,
       ROUND(ConvictedCases * 100.0 / TrialCompleted, 1) AS conviction_rate_pct
FROM casepulse_cases
WHERE TrialCompleted > 0 AND ConvictedCases IS NOT NULL
ORDER BY conviction_rate_pct DESC;

-- 5. State ranking for one year and crime head using RANK()
SELECT State, Registered,
       RANK() OVER (ORDER BY Registered DESC) AS state_rank
FROM casepulse_cases
WHERE Year = 2016 AND CrimeHead = 'All IPC' AND State <> 'All India'
ORDER BY state_rank;

-- 6. Dense rank example: top theft states in 2022 (ties share the next rank)
SELECT State, Registered,
       DENSE_RANK() OVER (ORDER BY Registered DESC) AS dense_rank
FROM casepulse_cases
WHERE Year = 2022 AND CrimeHead = 'Theft' AND State <> 'All India'
ORDER BY dense_rank;

-- 7. Year trend for one state and crime head
SELECT Year, Registered, Chargesheeted, ConvictedCases, PendingTrial
FROM casepulse_cases
WHERE State = 'Bihar' AND CrimeHead = 'All IPC'
ORDER BY Year;

-- 8. Growth percent year over year using LAG()
SELECT Year, Registered,
       LAG(Registered) OVER (ORDER BY Year) AS previous_year,
       ROUND((Registered - LAG(Registered) OVER (ORDER BY Year)) * 100.0
             / LAG(Registered) OVER (ORDER BY Year), 1) AS growth_pct
FROM casepulse_cases
WHERE State = 'Bihar' AND CrimeHead = 'Cyber Crime'
ORDER BY Year;

-- 9. Biggest pending backlog: pending trial compared with new registered cases
SELECT Year, State, CrimeHead, Registered, PendingTrial,
       ROUND(PendingTrial * 1.0 / Registered, 2) AS pending_ratio
FROM casepulse_cases
WHERE PendingTrial IS NOT NULL AND Registered > 0
ORDER BY pending_ratio DESC
LIMIT 10;

-- 10. Compare two states in the same year and crime head
SELECT State, Registered, Chargesheeted, TrialCompleted, ConvictedCases, PendingTrial
FROM casepulse_cases
WHERE Year = 2016 AND CrimeHead = 'All IPC'
  AND State IN ('Bihar', 'Uttar Pradesh')
ORDER BY Registered DESC;

-- 11. Crime head comparison inside one state and year
SELECT CrimeHead, Registered,
       ROUND(Chargesheeted * 100.0 / Registered, 1) AS chargesheet_rate_pct
FROM casepulse_cases
WHERE Year = 2016 AND State = 'Bihar' AND Chargesheeted IS NOT NULL
ORDER BY Registered DESC;

-- 12. Persons funnel: arrested -> chargesheeted -> convicted (persons, not cases)
SELECT Year, State, CrimeHead, PersonsArrested, PersonsChargesheeted, PersonsConvicted,
       ROUND(PersonsConvicted * 100.0 / PersonsArrested, 1) AS convicted_of_arrested_pct
FROM casepulse_cases
WHERE PersonsArrested > 0 AND PersonsConvicted IS NOT NULL
ORDER BY convicted_of_arrested_pct DESC;

-- 13. States where chargesheeted is more than registered (older cases moving)
SELECT Year, State, CrimeHead, Registered, Chargesheeted
FROM casepulse_cases
WHERE Chargesheeted > Registered
ORDER BY Year, State;

-- 14. Total registered per crime head across all years in the dataset
--     Note: exclude 'All India' rows so states are not double counted.
SELECT CrimeHead, COUNT(*) AS data_rows, SUM(Registered) AS total_registered
FROM casepulse_cases
WHERE State <> 'All India'
GROUP BY CrimeHead
ORDER BY total_registered DESC;

-- 15. Average conviction rate by crime head (only where trial data is published)
SELECT CrimeHead,
       ROUND(AVG(ConvictedCases * 100.0 / TrialCompleted), 1) AS avg_conviction_rate_pct,
       COUNT(*) AS rows_used
FROM casepulse_cases
WHERE TrialCompleted > 0 AND ConvictedCases IS NOT NULL
GROUP BY CrimeHead
ORDER BY avg_conviction_rate_pct DESC;

-- 16. Data quality check: which fields are missing, by crime head
SELECT CrimeHead, COUNT(*) AS rows_total,
       SUM(CASE WHEN Chargesheeted IS NULL THEN 1 ELSE 0 END) AS chargesheeted_missing,
       SUM(CASE WHEN PendingTrial IS NULL THEN 1 ELSE 0 END) AS pending_missing
FROM casepulse_cases
GROUP BY CrimeHead
ORDER BY CrimeHead;

-- 17. Top 5 states for rape registered cases in 2016
SELECT State, Registered, Chargesheeted, ConvictedCases
FROM casepulse_cases
WHERE Year = 2016 AND CrimeHead = 'Rape' AND State <> 'All India'
ORDER BY Registered DESC
LIMIT 5;

-- 18. Cyber crime growth: first year vs last year available per state
SELECT State, MIN(Year) AS first_year, MAX(Year) AS last_year,
       SUM(CASE WHEN Year = 2014 THEN Registered END) AS registered_2014,
       SUM(CASE WHEN Year = 2022 THEN Registered END) AS registered_2022
FROM casepulse_cases
WHERE CrimeHead = 'Cyber Crime' AND State <> 'All India'
GROUP BY State
HAVING registered_2014 IS NOT NULL AND registered_2022 IS NOT NULL
ORDER BY registered_2022 DESC;

-- 19. TOP 10 STATES BY CRIME (Rahul's Top-10 section): one crime, one year
-- Example: Murder 2024. Change CrimeHead to 'Dacoity', 'Rape',
-- 'Attempt to Murder', 'Theft' etc. and Year as needed.
SELECT State, Registered,
       ROUND(Registered * 100.0 / SUM(Registered) OVER (), 1) AS share_of_india_pct,
       RANK() OVER (ORDER BY Registered DESC) AS india_rank
FROM casepulse_cases
WHERE Year = 2024 AND CrimeHead = 'Murder' AND State <> 'All India'
ORDER BY Registered DESC
LIMIT 10;

-- 20. Top 10 for EVERY crime head in one query (window PARTITION BY crime)
SELECT CrimeHead, State, Registered, share_of_india_pct, india_rank
FROM (
  SELECT CrimeHead, State, Registered,
         ROUND(Registered * 100.0 / SUM(Registered) OVER (PARTITION BY CrimeHead), 1) AS share_of_india_pct,
         RANK() OVER (PARTITION BY CrimeHead ORDER BY Registered DESC) AS india_rank
  FROM casepulse_cases
  WHERE Year = 2024 AND State <> 'All India'
) ranked
WHERE india_rank <= 10
ORDER BY CrimeHead, india_rank;

-- 21. Top 10 by a disposal metric where NCRB publishes it (e.g. Pending, All IPC)
SELECT State, PendingTrial,
       RANK() OVER (ORDER BY PendingTrial DESC) AS backlog_rank
FROM casepulse_cases
WHERE Year = 2024 AND CrimeHead = 'All IPC' AND PendingTrial IS NOT NULL
ORDER BY PendingTrial DESC
LIMIT 10;

-- 22. Latest year (2024, IPC+BNS) Bihar full journey, all crime heads
SELECT CrimeHead, Registered, Chargesheeted, TrialCompleted, ConvictedCases, PendingTrial
FROM casepulse_cases
WHERE Year = 2024 AND State = 'Bihar'
ORDER BY Registered DESC;
