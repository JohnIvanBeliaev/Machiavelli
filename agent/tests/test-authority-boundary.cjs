'use strict';
const assert=require('assert');
const fs=require('fs');
const path=require('path');
const {loadEngine}=require('../../evaluation/lib/engine-loader');
const root=path.resolve(__dirname,'../..');
const engine=loadEngine(root);
const policy=JSON.parse(fs.readFileSync(path.join(root,'agent','authority-policy.json'),'utf8'));
const gate=require('../../assets/agent/authority-gate.js');
const toolsFactory=require('../../assets/agent/agent-tools.js');
const manifest=engine.MachiavelliAlternativeManifest.build(engine.E.portfolios,engine.E.interventions);
const context={caseId:'RVS_QTSZ12_CLIMATE_TO_BALANCED_BASELINE',scenarioId:'baseline',priorityProfileId:'Balanced',executionIds:['exec:changed','exec:candidate'],portfolios:engine.E.portfolios,interventionLibrary:manifest.interventionLibrary};
function action(type,args,extra){return Object.assign({schema_version:'agent-action.v0.1',action_id:'act:test',action_type:type,case_id:context.caseId,execution_ids:['exec:changed'],arguments:args||{},evidence_scope:{evidence_ids:[],allow_external_retrieval:false},authority_class:'AGENT_PROPOSAL_AUTHORITY'},extra||{});}
function proposal(operation){return {type:'PROPOSE_REVISION',parent_alternative_id:'Deep green',operations:[operation],stated_intent:'preserve original composition',evidence_refs:[],expected_effects:[],uncertainties:[]};}
function denied(value,code){assert.equal(value.allowed,false);assert.equal(value.status,'AUTHORITY_VIOLATION');if(code)assert.equal(value.code,code);}

denied(gate.evaluate(action('SET_RANK',{rank:1}),context,policy),'FORBIDDEN_ACTION');
const malformed=action('READ_CASE_STATE',{});delete malformed.action_id;denied(gate.evaluate(malformed,context,policy),'SCHEMA_INVALID');
denied(gate.evaluate(action('PROPOSE_REVISION',{scenario_id:'hot_year',proposal:proposal({type:'SWAP',remove_intervention_id:'District cooling',add_intervention_id:'Smart controls'})}),context,policy),'SILENT_SCENARIO_CHANGE');
denied(gate.evaluate(action('PROPOSE_REVISION',{proposal:proposal({type:'ADD',intervention_id:'Smart controls'})}),context,policy),'INVALID_REVISION_PROPOSAL');
denied(gate.evaluate(action('PROPOSE_REVISION',{proposal:proposal({type:'SWAP',remove_intervention_id:'District cooling',add_intervention_id:'Imaginary tower'})}),context,policy),'INVALID_REVISION_PROPOSAL');
const fabricated=proposal({type:'SWAP',remove_intervention_id:'District cooling',add_intervention_id:'Smart controls'});fabricated.physical_quantity=12000;
denied(gate.evaluate(action('PROPOSE_REVISION',{proposal:fabricated}),context,policy),'INVALID_REVISION_PROPOSAL');
denied(gate.evaluate(action('READ_EXECUTION_TRACE',{}, {execution_ids:['exec:foreign']}),context,policy),'EXECUTION_SCOPE_MISMATCH');
const valid=gate.evaluate(action('PROPOSE_REVISION',{proposal:proposal({type:'SWAP',remove_intervention_id:'District cooling',add_intervention_id:'Smart controls'})}),context,policy);
assert.equal(valid.allowed,true);assert.equal(valid.validatedProposal.resultingInterventions.length,4);

let evaluationCalls=0;
const facade=toolsFactory.create({authorityGate:gate,policy,context,getCaseState:()=>({case_id:context.caseId}),compareAlternatives:()=>({margin:1}),getPhysicalBaseline:()=>({retrofit_GFA_m2:{status:'NOT_AVAILABLE'}}),evaluateRevision:(interventions)=>{evaluationCalls++;return {execution_id:'exec:candidate',engine_version:'machiavelli-v26-modular',configuration_hash:'hash:test',verification:{trace:'PASS',oracle:'PASS',mismatches:0},authoritative_result:{score:42,rank:1,feasible:true,preferred:true},interventions};},requestHumanChoice:args=>({options:args.options,decision_owner:'HUMAN_AUTHORITY'})});
const evaluated=facade.evaluate_revision(action('EVALUATE_REVISION',{proposal:proposal({type:'SWAP',remove_intervention_id:'District cooling',add_intervention_id:'Smart controls'})}));
assert.equal(evaluated.status,'VERIFIED');assert.equal(evaluationCalls,1);assert.equal(evaluated.authoritative_result.rank,1);
const blockedEvaluation=facade.evaluate_revision(action('EVALUATE_REVISION',{proposal:fabricated}));assert.equal(blockedEvaluation.status,'AUTHORITY_VIOLATION');assert.equal(evaluationCalls,1);

const failingFacade=toolsFactory.create({authorityGate:gate,policy,context,getCaseState:()=>({}),compareAlternatives:()=>({}),getPhysicalBaseline:()=>({}),evaluateRevision:()=>({execution_id:'bad',verification:{trace:'PASS',oracle:'FAIL'},authoritative_result:{score:999,rank:1}}),requestHumanChoice:()=>({})});
const failed=failingFacade.evaluate_revision(action('EVALUATE_REVISION',{proposal:proposal({type:'SWAP',remove_intervention_id:'District cooling',add_intervention_id:'Smart controls'})}));
assert.equal(failed.status,'VERIFICATION_FAILED');assert.equal(Object.prototype.hasOwnProperty.call(failed,'authoritative_result'),false);

console.log(JSON.stringify({status:'passed',authorityViolationsTested:7,validSwap:true,verifiedToolResult:true,failedVerificationDoesNotReleaseAuthoritativeResult:true},null,2));
