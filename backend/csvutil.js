function splitCsvLine(line){const out=[];let cur='',q=false;for(let i=0;i<line.length;i++){const c=line[i];if(q){if(c==='"'){if(line[i+1]==='"'){cur+='"';i++;}else q=false;}else cur+=c;}else if(c==='"')q=true;else if(c===','){out.push(cur);cur='';}else cur+=c;}out.push(cur);return out;}
function parseCsv(text){const lines=text.trim().split(/\r?\n/);const head=splitCsvLine(lines[0]);return lines.slice(1).filter(Boolean).map(line=>{const vals=splitCsvLine(line);const o={};head.forEach((h,i)=>{o[h]=vals[i]===undefined?'':vals[i];});return o;});}
const NUM=['Year','Registered','Chargesheeted','TrialCompleted','ConvictedCases','PendingTrial','PersonsArrested','PersonsChargesheeted','PersonsConvicted'];
function normalise(r){const o={...r};for(const f of NUM)o[f]=(o[f]===''||o[f]===undefined||o[f]===null)?null:Number(o[f]);return o;}
module.exports={parseCsv,normalise};
