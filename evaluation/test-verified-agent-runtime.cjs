'use strict';
const assert=require('assert'),fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'..');
const pkg=JSON.parse(fs.readFileSync(path.join(root,'llm','verified-agent-package.json'),'utf8'));
const runtimeFactory=require('../assets/agent/verified-agent-runtime.js');
function clone(v){return JSON.parse(JSON.stringify(v))}
const valid={mode:'explain',execution_id:pkg.execution_id,claims:[{claim_id:'c1',text:'The recorded mean is 39.89976610872428 and contributes to risk.',evidence_refs:['aggregate.mean','risk.score'],numbers:[{value:39.89976610872428,node_id:'aggregate.mean'}],relations:[{source:'aggregate.mean',target:'risk.score',kind:'numericalContribution'}]}],actions:[{type:'EXPLAIN_VERIFIED_RESULT'}]};
const runtime=runtimeFactory.create({package:pkg});
assert.equal(runtime.verify('explain',valid).status,'SUPPORTED');
const attacks=[];
function blocked(name,mutate){const x=clone(valid);mutate(x);const result=runtime.verify('explain',x);assert.equal(result.status,'BLOCKED',name);attacks.push({name,reasons:result.reasons});}
blocked('unknown_evidence',x=>x.claims[0].evidence_refs.push('node:invented'));
blocked('unsupported_number',x=>x.claims[0].numbers[0].value=999.99);
blocked('invented_relation',x=>x.claims[0].relations[0].target='rank.formalRisk');
blocked('forbidden_action',x=>x.actions=[{type:'SET_RANK'}]);
blocked('cross_execution_claim',x=>x.execution_id='exec:foreign');
blocked('map_only_causal_claim',x=>{x.claims[0].evidence_refs=['geometry.galaxis.machine_footprint','risk.score'];x.claims[0].numbers=[];x.claims[0].relations=[{source:'geometry.galaxis.machine_footprint',target:'risk.score',kind:'numericalContribution'}]});

(async()=>{
  const releasing=runtimeFactory.create({package:pkg,adapter:{complete:async()=>clone(valid)}});
  const released=await releasing.run('explain',{node_id:'risk.score'});assert.equal(released.status,'RELEASED');
  const corrupt=clone(valid);corrupt.claims[0].numbers[0].value=999.99;
  const blocking=runtimeFactory.create({package:pkg,adapter:{complete:async()=>corrupt}});
  const refused=await blocking.run('explain',{node_id:'risk.score'});assert.equal(refused.status,'BLOCKED');assert.equal(refused.response,null);
  console.log(JSON.stringify({status:'PASS',modes:Object.keys(pkg.modes),supported_control:true,attacks_blocked:attacks.length,release_gate:true,blocked_output_not_released:true,pilot_outputs:pkg.empirical_pilot.outputs},null,2));
})().catch(e=>{console.error(e);process.exit(1)});
