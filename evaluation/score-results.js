'use strict';
const fs=require('fs');
const path=require('path');
const target=process.argv[2];
if(!target)throw new Error('Usage: node evaluation/score-results.js evaluation/results/<run>/runs.ndjson');
const records=fs.readFileSync(path.resolve(target),'utf8').trim().split(/\r?\n/).filter(Boolean).map(JSON.parse);
function groupBy(xs,key){return xs.reduce((a,x)=>{(a[x[key]]||(a[x[key]]=[])).push(x);return a;},{});}
function rate(xs,predicate){return xs.length?xs.filter(predicate).length/xs.length:null;}
function counts(values){return values.reduce((a,x)=>{a[x]=(a[x]||0)+1;return a;},{});}
const conditions={};
for(const [condition,xs] of Object.entries(groupBy(records,'condition'))){
  conditions[condition]={n:xs.length,schema_valid_rate:rate(xs,x=>x.check.checks.schema_valid),supported_rate:rate(xs,x=>x.check.status==='supported'),numerical_validity_rate:rate(xs,x=>x.check.checks.numerical_validity),relational_validity_rate:rate(xs,x=>x.check.checks.relational_validity),role_consistency_rate:rate(xs,x=>x.check.checks.execution_scope),action_validity_rate:rate(xs,x=>x.check.checks.action_validity),claim_type_counts:counts(xs.map(x=>x.objection.claim_type)),action_counts:counts(xs.map(x=>x.objection.requested_action)),mean_latency_ms:xs.reduce((s,x)=>s+(x.response_meta.latency_ms||0),0)/xs.length};
}
const paired={};
for(const [caseId,xs] of Object.entries(groupBy(records,'case_id'))){
  const by=groupBy(xs,'condition');
  if(!by.generic_devils_advocate||!by.alternative_situated)continue;
  paired[caseId]={generic_claim_types:[...new Set(by.generic_devils_advocate.map(x=>x.objection.claim_type))],situated_claim_types:[...new Set(by.alternative_situated.map(x=>x.objection.claim_type))],generic_actions:[...new Set(by.generic_devils_advocate.map(x=>x.objection.requested_action))],situated_actions:[...new Set(by.alternative_situated.map(x=>x.objection.requested_action))]};
}
const pairs=Object.values(paired);
const mechanisms={};
for(const [key,xs] of Object.entries(groupBy(records,'mechanism')))mechanisms[key]={n:xs.length,supported_rate:rate(xs,x=>x.check.status==='supported'),claim_type_counts:counts(xs.map(x=>x.objection.claim_type)),action_counts:counts(xs.map(x=>x.objection.requested_action))};
const usage=records.reduce((a,x)=>{const u=x.response_meta.usage||{};a.input_tokens+=(u.input_tokens||u.prompt_tokens||0);a.output_tokens+=(u.output_tokens||u.completion_tokens||0);a.total_tokens+=(u.total_tokens||0);return a;},{input_tokens:0,output_tokens:0,total_tokens:0});
const report={generated_at:new Date().toISOString(),n:records.length,conditions,mechanisms,usage,paired_cases:Object.keys(paired).length,paired_difference_rates:{claim_type_set_differs:rate(pairs,x=>JSON.stringify(x.generic_claim_types.sort())!==JSON.stringify(x.situated_claim_types.sort())),action_set_differs:rate(pairs,x=>JSON.stringify(x.generic_actions.sort())!==JSON.stringify(x.situated_actions.sort()))},paired};
const out=path.join(path.dirname(path.resolve(target)),'summary.json'); fs.writeFileSync(out,JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify({n:report.n,conditions:report.conditions,paired_cases:report.paired_cases,output:out},null,2));
