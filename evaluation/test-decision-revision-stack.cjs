'use strict';
const assert=require('assert');
const path=require('path');
const {loadEngine}=require('./lib/engine-loader');
const engine=loadEngine(path.resolve(__dirname,'..'));

function evaluateWeight(parameterId,value){
  const weights=Object.assign({},engine.E.weight_presets.Balanced);weights[parameterId]=value;
  engine.MachiavelliTrace.clear();
  const data=engine.buildDynamicScenarioData('QTSZ12','Balanced','baseline',true,null,weights);
  const executions=engine.MachiavelliTrace.all();
  return {preferredSet:Array.from(data.preferred_set_risk),winner:data.winner_risk,run:engine.MachiavelliExecutionCompare.createDecisionRun({subzoneId:'QTSZ12',scenarioId:'baseline',priorityProfileId:'Balanced',weightOverride:weights},data,executions)};
}

const transitionResults=Object.keys(engine.E.weight_presets.Balanced).map(parameterId=>engine.MachiavelliTransitionAnalysis.scan({
  parameterId,
  baselineValue:engine.E.weight_presets.Balanced[parameterId],
  min:0,max:40,step:4,tolerance:0.02,
  evaluate:value=>evaluateWeight(parameterId,value)
}));
const frontier=engine.MachiavelliTransitionAnalysis.frontier(transitionResults);
assert.strictEqual(frontier.items.length,8);
const evidence=transitionResults.map(result=>Object.assign({parameterId:result.parameterId},engine.MachiavelliEvidenceCriticality.classify(result)));
assert(evidence.every(item=>['DECISION_CRITICAL','DECISION_INVARIANT','NOT_TESTABLE'].includes(item.status)));

const baseline=evaluateWeight('green',engine.E.weight_presets.Balanced.green).run;
const climateExecutions=(()=>{engine.MachiavelliTrace.clear();const data=engine.buildDynamicScenarioData('QTSZ12','Climate-first','hot_year',true);return engine.MachiavelliExecutionCompare.createDecisionRun({subzoneId:'QTSZ12',scenarioId:'hot_year',priorityProfileId:'Climate-first'},data,engine.MachiavelliTrace.all());})();
const diff=engine.MachiavelliExecutionCompare.compareDecisionRuns(baseline,climateExecutions);
const selected=climateExecutions.alternatives[0],other=climateExecutions.alternatives[1];
const pairwise=engine.MachiavelliPairwiseDecomposition.compare(selected,other);
assert.strictEqual(pairwise.reconciliation.mode,'operation-aware');
assert(pairwise.numericalNodeDeltas.length>0);

const revision=engine.MachiavelliRevisionAnalysis.analyseInterventions(baseline,climateExecutions,diff,engine.E.portfolios);
const impact=engine.MachiavelliDecisionImpact.compile(diff,revision,frontier,evidence);
const decisionPackage=engine.MachiavelliDecisionCompiler.compile('WHAT_WOULD_FLIP_DECISION',impact);
assert(decisionPackage.forbiddenActions.includes('CHANGE_RANK'));
assert.strictEqual(decisionPackage.authority.includes('no numerical authority'),true);

const typed=engine.MachiavelliExecutionProjections.toTypedRecords(selected);
const rdf=engine.MachiavelliExecutionProjections.toRdfTurtle(selected);
assert.strictEqual(typed.nodes.length,selected.nodes.length);
assert(rdf.includes('a mx:ModelExecution'));
selected.nodes.filter(node=>typeof node.value==='number'&&Number.isFinite(node.value)).forEach(node=>assert(rdf.includes('mx:value "'+node.value+'"^^xsd:double')));

const researchFiles=engine.MachiavelliResearchExports.bundle(climateExecutions,diff,revision,transitionResults,evidence);
assert.deepStrictEqual(Object.keys(researchFiles).sort(),['alternative_results.csv','contribution_decomposition.csv','decision_transitions.csv','evidence_criticality.csv','execution_diff.csv','execution_summary.csv','intervention_revision.csv']);
Object.values(researchFiles).forEach(content=>assert(content.length>0));

console.log(JSON.stringify({status:'ok',frontierParameters:frontier.items.length,flippable:frontier.numberOfParametersAbleToFlipDecision,pairwiseDeltas:pairwise.numericalNodeDeltas.length,rdfNumerics:selected.nodes.filter(node=>typeof node.value==='number'&&Number.isFinite(node.value)).length,exports:Object.keys(researchFiles).length}));
