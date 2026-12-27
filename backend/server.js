// CasePulse API — Node.js + Express + MongoDB Atlas
// Serves verified NCRB Crime in India data. No dummy numbers:
// fields not published in the official table are stored as null.
const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const { MongoClient } = require('mongodb');

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || '';
const DB_NAME = process.env.MONGO_DB || 'casepulse';

app.use(cors({ origin: ['https://rahulkumar-devhub.github.io', /^http:\/\/localhost(:\d+)?$/, /^http:\/\/127\.0\.0\.1(:\d+)?$/] }));
app.use(express.json());

// ---- Data layer: MongoDB Atlas when MONGO_URI is set, otherwise the
// bundled verified CSV (same data, labelled honestly in /api/health).
let rows = null;          // in-memory cache of case rows
let njdgRows = null;
let dataSource = 'bundled-csv';
let mongoReady = false;

function parseCsv(text) {
  const lines = text.trim().split(/\r?\n/);
  const head = splitCsvLine(lines[0]);
  return lines.slice(1).filter(Boolean).map(line => {
    const vals = splitCsvLine(line);
    const o = {};
    head.forEach((h, i) => { o[h] = vals[i] === undefined ? '' : vals[i]; });
    return o;
  });
}
function splitCsvLine(line) {
  const out = []; let cur = '', q = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (q) { if (c === '"') { if (line[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += c; }
    else if (c === '"') q = true;
    else if (c === ',') { out.push(cur); cur = ''; }
    else cur += c;
  }
  out.push(cur); return out;
}
const NUM = ['Year','Registered','Chargesheeted','TrialCompleted','ConvictedCases','PendingTrial','PersonsArrested','PersonsChargesheeted','PersonsConvicted'];
function normalise(r) {
  const o = { ...r };
  for (const f of NUM) o[f] = (o[f] === '' || o[f] === undefined || o[f] === null) ? null : Number(o[f]);
  return o;
}
function loadBundled() {
  const csvPath = path.join(__dirname, '..', 'casepulse_tableau.csv');
  rows = parseCsv(fs.readFileSync(csvPath, 'utf8')).map(normalise);
  const njdgPath = path.join(__dirname, '..', 'data_parts', 'njdg_snapshot.csv');
  njdgRows = fs.existsSync(njdgPath) ? parseCsv(fs.readFileSync(njdgPath, 'utf8')) : [];
}
async function loadMongo() {
  const client = new MongoClient(MONGO_URI, { serverSelectionTimeoutMS: 15000 });
  await client.connect();
  const db = client.db(DB_NAME);
  rows = (await db.collection('cases').find({}, { projection: { _id: 0 } }).toArray()).map(normalise);
  njdgRows = await db.collection('njdg').find({}, { projection: { _id: 0 } }).toArray().catch(() => []);
  if (!rows.length) throw new Error('MongoDB cases collection is empty — run npm run seed');
  dataSource = 'mongodb-atlas';
  mongoReady = true;
  console.log(`Loaded ${rows.length} case rows from MongoDB Atlas (${DB_NAME})`);
}
async function initData() {
  if (MONGO_URI) {
    try { await loadMongo(); return; }
    catch (e) { console.error('MongoDB load failed, falling back to bundled CSV:', e.message); }
  }
  loadBundled();
  console.log(`Loaded ${rows.length} case rows from bundled verified CSV`);
}

// ---- Helpers
const find = (year, state, crime) => rows.find(r => r.Year === year && r.State === state && r.CrimeHead === crime) || null;
const years = () => [...new Set(rows.map(r => r.Year))].sort((a, b) => a - b);
const states = () => [...new Set(rows.map(r => r.State))].filter(s => s !== 'All India').sort();
const crimes = () => [...new Set(rows.map(r => r.CrimeHead))];

app.get('/api/health', (req, res) => res.json({
  status: 'ok', service: 'casepulse-api', dataSource, mongoReady,
  rows: rows ? rows.length : 0,
  years: rows ? [Math.min(...years()), Math.max(...years())] : null,
  time: new Date().toISOString()
}));

app.get('/api/filters', (req, res) => res.json({
  years: years(), states: states(), crimeHeads: crimes(),
  rowCount: rows.length, dataSource
}));

// /api/cases?year=2022&state=Bihar&crime=Murder  (all params optional filters)
app.get('/api/cases', (req, res) => {
  const { year, state, crime } = req.query;
  let out = rows;
  if (year) out = out.filter(r => r.Year === Number(year));
  if (state) out = out.filter(r => r.State === state);
  if (crime) out = out.filter(r => r.CrimeHead === crime);
  if (year && state && crime) return res.json({ found: out.length > 0, row: out[0] || null });
  res.json({ count: out.length, rows: out.slice(0, 2000) });
});

// Full dataset for dashboard bootstrap (same verified rows)
app.get('/api/dataset', (req, res) => res.json({ count: rows.length, dataSource, rows, njdg: njdgRows }));

app.get('/api/ranking', (req, res) => {
  const year = Number(req.query.year), crime = req.query.crime;
  if (!year || !crime) return res.status(400).json({ error: 'year and crime are required' });
  const ranked = rows.filter(r => r.Year === year && r.CrimeHead === crime && r.State !== 'All India' && r.Registered != null)
    .sort((a, b) => b.Registered - a.Registered)
    .map((r, i) => ({ rank: i + 1, state: r.State, registered: r.Registered }));
  res.json({ year, crime, ranking: ranked });
});

app.get('/api/trend', (req, res) => {
  const { state, crime } = req.query;
  if (!state || !crime) return res.status(400).json({ error: 'state and crime are required' });
  const trend = years().map(y => { const r = find(y, state, crime); return r ? { year: y, registered: r.Registered, chargesheeted: r.Chargesheeted, convictedCases: r.ConvictedCases, pendingTrial: r.PendingTrial } : null; }).filter(Boolean);
  res.json({ state, crime, trend });
});

app.get('/api/compare', (req, res) => {
  const year = Number(req.query.year), crime = req.query.crime;
  const a = req.query.stateA, b = req.query.stateB;
  if (!year || !crime || !a || !b) return res.status(400).json({ error: 'year, crime, stateA, stateB are required' });
  res.json({ year, crime, [a]: find(year, a, crime), [b]: find(year, b, crime) });
});

app.get('/api/njdg', (req, res) => res.json({ count: njdgRows.length, rows: njdgRows }));
app.get('/', (req, res) => res.json({ service: 'casepulse-api', endpoints: ['/api/health','/api/filters','/api/cases?year=&state=&crime=','/api/dataset','/api/ranking?year=&crime=','/api/trend?state=&crime=','/api/compare?year=&crime=&stateA=&stateB=','/api/njdg'] }));

initData().then(() => app.listen(PORT, () => console.log(`CasePulse API listening on ${PORT} (${dataSource})`)))
  .catch(e => { console.error(e); process.exit(1); });
