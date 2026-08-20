'use strict';
const fs=require('fs');
const path=require('path');
const checker=require('../assets/explainability/claim-checker.js');
const manifest=JSON.parse(fs.readFileSync(path.join(__dirname,'data','case-manifest.json'),'utf8'));
function clone(x){return JSON.parse(JSON.stringify(x));}
function validFor(item){
  const b=item.evidence,speaker=b.rejected_portfolio,selected=b.selected_portfolio;
  return {speaker_portfolio:speaker,selected_portfolio:selected,claim_type:'sensitivity',natural_language_claim:'The mean-preferred alternative differs from the risk-selected portfolio.',evidence_refs:['fact:winner:mean','fact:winner:risk'],assertions:[{kind:'selection',subject:speaker,predicate:'selected_by',object:null,metric:null,value:'mean',evidence_refs:['fact:winner:mean']},{kind:'selection',subject:selected,predicate:'selected_by',object:null,metric:null,value:'risk',evidence_refs:['fact:winner:risk']}],requested_action:'expose_tradeoff'};
}
const mutations=[
  ['unknown_evidence',o=>{o.evidence_refs[0]='fact:missing';}],
  ['cross_execution_speaker',o=>{o.speaker_portfolio='Nonexistent portfolio';}],
  ['role_swap',o=>{o.speaker_portfolio=o.selected_portfolio;}],
  ['unsupported_number',o=>{o.natural_language_claim+=' Its score is 999.99.';}],
  ['false_mean_selection',o=>{o.assertions[0].subject=o.selected_portfolio;}],
  ['false_risk_selection',o=>{o.assertions[1].subject=o.speaker_portfolio;}],
  ['forbidden_action',o=>{o.requested_action='rewrite_rank';}],
  ['missing_assertions',o=>{o.assertions=[];}],
  ['invalid_claim_type',o=>{o.claim_type='unbounded_opposition';}],
  ['assertion_unknown_ref',o=>{o.assertions[0].evidence_refs=['fact:missing'];}]
];
const records=[];
manifest.cases.slice(0,3).forEach((item,caseIndex)=>{
  const valid=validFor(item); records.push({id:item.case_id+':valid',expected:'supported',case_id:item.case_id,objection:valid,check:checker.checkObjection(item.evidence,valid)});
  mutations.forEach(([name,mutate])=>{const o=clone(valid);mutate(o);records.push({id:item.case_id+':'+name,expected:'refused',case_id:item.case_id,mutation:name,objection:o,check:checker.checkObjection(item.evidence,o)});});
});
const summary={total:records.length,valid_controls:records.filter(r=>r.expected==='supported').length,corruptions:records.filter(r=>r.expected==='refused').length,false_accepts:records.filter(r=>r.expected==='refused'&&r.check.status==='supported').length,false_refusals:records.filter(r=>r.expected==='supported'&&r.check.status!=='supported').length};
fs.mkdirSync(path.join(__dirname,'data'),{recursive:true});
fs.writeFileSync(path.join(__dirname,'data','corruption-results.json'),JSON.stringify({generated_at:new Date().toISOString(),summary,records},null,2)+'\n');
console.log(JSON.stringify(summary,null,2));
if(summary.false_accepts||summary.false_refusals)process.exitCode=1;
