'use strict';
const assert=require('assert');
const path=require('path');
const {loadEngine}=require('./lib/engine-loader');
const engine=loadEngine(path.resolve(__dirname,'..'));

function run(overrides){
  engine.MachiavelliTrace.clear();
  const data=engine.buildDynamicScenarioData('QTSZ12','Balanced','baseline',true,overrides);
  return engine.MachiavelliExecutionCompare.createDecisionRun({subzoneId:'QTSZ12',scenarioId:'baseline',priorityProfileId:'Balanced'},data,engine.MachiavelliTrace.all());
}
const original=engine.E.portfolios.Balanced.slice();
const baseline=run();
const counterfactual=run({Balanced:original.filter(name=>name!=='Smart controls')});
const diff=engine.MachiavelliExecutionCompare.compareDecisionRuns(baseline,counterfactual);
const result=engine.MachiavelliCounterfactualAnalysis.assessInterventionRemoval(baseline,counterfactual,diff,'Balanced','Smart controls');
assert.strictEqual(result.status,'DECISION_CRITICAL');
assert.strictEqual(result.previousWinner,'Balanced');
assert.notStrictEqual(result.newWinner,'Balanced');
assert.strictEqual(JSON.stringify(Array.from(engine.E.portfolios.Balanced)),JSON.stringify(original),'authoritative portfolio must not be mutated');
const cfExecution=counterfactual.alternatives.find(item=>item.meta.alternativeId==='Balanced');
assert.strictEqual(cfExecution.meta.counterfactual.type,'INTERVENTION_SET_OVERRIDE');
console.log(JSON.stringify({status:'ok',intervention:result.interventionId,previousWinner:result.previousWinner,newWinner:result.newWinner,riskDelta:result.riskDelta}));
