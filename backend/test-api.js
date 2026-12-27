// Local API tests: starts server on a test port (bundled CSV if no MONGO_URI)
const { spawn } = require('child_process');
const PORT = 5199, BASE = `http://127.0.0.1:${PORT}`;
let pass = 0, fail = 0;
const check = (name, cond, extra='') => { console.log((cond?'PASS':'FAIL')+' '+name+' '+extra); cond?pass++:fail++; };
async function main(){
  const srv = spawn('node',['server.js'],{cwd:__dirname,env:{...process.env,PORT:String(PORT)},stdio:'pipe'});
  try{
    let health=null;
    for(let i=0;i<40;i++){ try{ const r=await fetch(BASE+'/api/health'); if(r.ok){health=await r.json();break;} }catch(e){} await new Promise(r=>setTimeout(r,500)); }
    check('health ok', !!health && health.status==='ok', JSON.stringify(health));
    check('health rows > 2238', health && health.rows>2238, 'rows='+(health&&health.rows));
    const f = await (await fetch(BASE+'/api/filters')).json();
    check('filters years to 2024', f.years.includes(2024), f.years.join(','));
    const c = await (await fetch(BASE+'/api/cases?year=2022&state=Bihar&crime=Murder')).json();
    check('Bihar Murder 2022 found', c.found && c.row.Registered===2930, JSON.stringify(c.row));
    check('Bihar Murder 2022 disposal honestly null (not published state-wise)', c.row && c.row.Chargesheeted===null);
    const ca = await (await fetch(BASE+'/api/cases?year=2022&state=Bihar&crime=All%20IPC')).json();
    check('Bihar All IPC 2022 disposal filled', ca.row && ca.row.Chargesheeted===177255 && ca.row.ConvictedCases===13481 && ca.row.PendingTrial===1582705, JSON.stringify(ca.row));
    const latest = Math.max(...f.years);
    const cl = await (await fetch(`${BASE}/api/cases?year=${latest}&state=Bihar&crime=Murder`)).json();
    check('Bihar Murder latest year', cl.found && cl.row.Registered>0, JSON.stringify(cl.row));
    const rk = await (await fetch(`${BASE}/api/ranking?year=${latest}&crime=All%20IPC`)).json();
    check('ranking works', rk.ranking && rk.ranking.length>=30 && rk.ranking[0].rank===1);
    const tr = await (await fetch(BASE+'/api/trend?state=Bihar&crime=Murder')).json();
    check('trend works', tr.trend && tr.trend.length>=9, 'points='+(tr.trend&&tr.trend.length));
    const cp = await (await fetch(`${BASE}/api/compare?year=${latest}&crime=Murder&stateA=Bihar&stateB=Uttar%20Pradesh`)).json();
    check('compare works', !!cp['Bihar'] && !!cp['Uttar Pradesh']);
  } finally { srv.kill(); }
  console.log(`\nAPI tests: ${pass} pass, ${fail} fail`);
  process.exit(fail?1:0);
}
main();
