// Seed MongoDB Atlas from the verified dataset CSV.
// Usage: MONGO_URI="mongodb+srv://..." npm run seed
// The URI comes only from the environment (Render Environment tab) — never commit it.
const fs = require('fs');
const path = require('path');
const { MongoClient } = require('mongodb');
const { parseCsv, normalise } = require('./csvutil');

async function main() {
  const uri = process.env.MONGO_URI;
  if (!uri) { console.error('MONGO_URI env var is required'); process.exit(1); }
  const csv = fs.readFileSync(path.join(__dirname, '..', 'casepulse_tableau.csv'), 'utf8');
  const rows = parseCsv(csv).map(normalise);
  const client = new MongoClient(uri);
  await client.connect();
  const db = client.db(process.env.MONGO_DB || 'casepulse');
  await db.collection('cases').deleteMany({});
  await db.collection('cases').insertMany(rows);
  await db.collection('cases').createIndex({ Year: 1, State: 1, CrimeHead: 1 }, { unique: true });
  const njdgPath = path.join(__dirname, '..', 'data_parts', 'njdg_snapshot.csv');
  if (fs.existsSync(njdgPath)) {
    const njdg = parseCsv(fs.readFileSync(njdgPath, 'utf8'));
    await db.collection('njdg').deleteMany({});
    if (njdg.length) await db.collection('njdg').insertMany(njdg);
    console.log('Seeded njdg rows:', njdg.length);
  }
  console.log('Seeded case rows:', rows.length);
  await client.close();
}
main().catch(e => { console.error(e); process.exit(1); });
