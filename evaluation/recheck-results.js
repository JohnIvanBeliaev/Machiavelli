'use strict';
const fs=require('fs');
const path=require('path');
const checker=require('../assets/explainability/claim-checker.js');
const target=process.argv[2];
if(!target)throw new Error('Usage: node evaluation/recheck-results.js evaluation/results/<run>/runs.ndjson');
const file=path.resolve(target); const manifest=JSON.parse(fs.readFileSync(path.join(__dirname,'data','case-manifest.json'),'utf8'));
const cases=Object.fromEntries(manifest.cases.map(x=>[x.case_id,x]));
const records=fs.readFileSync(file,'utf8').trim().split(/\r?\n/).filter(Boolean).map(JSON.parse);
for(const record of records){const item=cases[record.case_id];if(!item)throw new Error('Case missing: '+record.case_id);record.check=checker.checkObjection(item.evidence,record.objection);record.checker_version='machiavelli.claim-checker.v1.1';}
const backup=file.replace(/\.ndjson$/,'.checker-v1.0.ndjson'); if(!fs.existsSync(backup))fs.copyFileSync(file,backup);
fs.writeFileSync(file,records.map(JSON.stringify).join('\n')+'\n');
console.log(JSON.stringify({records:records.length,supported:records.filter(x=>x.check.status==='supported').length,unsupported:records.filter(x=>x.check.status!=='supported').length,backup},null,2));
