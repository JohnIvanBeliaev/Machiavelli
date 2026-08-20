'use strict';
const assert=require('assert');
const fs=require('fs');
const path=require('path');
const schema=require('../assets/explainability/objection-schema.js');
const checker=require('../assets/explainability/claim-checker.js');
const manifest=JSON.parse(fs.readFileSync(path.join(__dirname,'data','case-manifest.json'),'utf8'));
assert.strictEqual(manifest.cases.length,12);
assert.strictEqual(manifest.design.planned_calls,48);
assert.strictEqual(manifest.cases.filter(x=>x.mechanism==='evaluation_rule_reversal').length,6);
assert.strictEqual(manifest.cases.filter(x=>x.mechanism==='feasibility_exclusion').length,6);
for(const item of manifest.cases){
  assert(item.evidence.facts['fact:execution:scope']);
  assert(item.evidence.facts['fact:winner:risk']);
  assert.strictEqual(item.evidence.boundary.map_only_entities_have_numerical_contribution_edges,false);
}
const first=manifest.cases[0],b=first.evidence;
const objection={speaker_portfolio:b.rejected_portfolio,selected_portfolio:b.selected_portfolio,claim_type:'sensitivity',natural_language_claim:'The mean and risk rules select different portfolios.',evidence_refs:['fact:winner:mean','fact:winner:risk'],assertions:[{kind:'selection',subject:b.rejected_portfolio,predicate:'selected_by',object:null,metric:null,value:'mean',evidence_refs:['fact:winner:mean']},{kind:'selection',subject:b.selected_portfolio,predicate:'selected_by',object:null,metric:null,value:'risk',evidence_refs:['fact:winner:risk']}],requested_action:'expose_tradeoff'};
assert(schema.validateShape(objection).ok);
assert.strictEqual(checker.checkObjection(b,objection).status,'supported');
const corrupt=JSON.parse(JSON.stringify(objection)); corrupt.natural_language_claim+=' Score 999.99.';
assert.strictEqual(checker.checkObjection(b,corrupt).checks.numerical_validity,false);
console.log(JSON.stringify({ok:true,cases:manifest.cases.length,planned_calls:manifest.design.planned_calls},null,2));
