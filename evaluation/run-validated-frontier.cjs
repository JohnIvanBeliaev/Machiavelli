'use strict';
const fs=require('fs');
const path=require('path');
const {loadEngine}=require('./lib/engine-loader');
const root=path.resolve(__dirname,'..');
const engine=loadEngine(root);
const fixtureRoot=path.join(root,'verification','frozen_cases');
const cases=fs.readdirSync(fixtureRoot).map(dir=>JSON.parse(fs.readFileSync(path.join(fixtureRoot,dir,'input.json'),'utf8')));
const rows=[];
for(const item of cases){
  const baseline=engine.E.weight_presets[item.priority_profile_id];
  const results=[];
  for(const parameterId of Object.keys(baseline)){
    const range=engine.MachiavelliAdmissibleRanges.weights[parameterId];
    const span=range.max-range.min;
    results.push(engine.MachiavelliTransitionAnalysis.scan({
      parameterId,baselineValue:baseline[parameterId],min:range.min,max:range.max,
      step:Math.max(0.5,span/20),tolerance:0.01,rangeAuthority:range.authority,
      admissibleRangeDeclared:range.admissibleRangeDeclared,
      evaluate(value){
        const weights=Object.assign({},baseline);weights[parameterId]=value;
        engine.MachiavelliTrace.clear();
        const data=engine.buildDynamicScenarioData(item.subzone_id,item.priority_profile_id,item.scenario_id,true,null,weights);
        return {preferredSet:Array.from(data.preferred_set_risk),winner:data.winner_risk,run:null};
      }
    }));
  }
  const frontier=engine.MachiavelliTransitionAnalysis.frontier(results);
  rows.push({case_id:item.case_id,parameters_scanned:8,parameters_with_transition:frontier.numberOfParametersAbleToFlipDecision,nearest_parameter:frontier.nearestTransition&&frontier.nearestTransition.parameterId,nearest_normalized_distance:frontier.nearestTransition&&frontier.nearestTransition.nearestTransition.normalizedDistance});
}
const report={schemaVersion:'validated-revision-frontier-v0.1',generatedAt:new Date().toISOString(),method:'one-way deterministic sensitivity within the envelope spanned by four declared stakeholder profiles',rangeAuthority:'MODEL_DECLARED_STAKEHOLDER_ENVELOPE',externalProfessionalValidation:'NOT_ESTABLISHED; requires domain-stakeholder swing weighting',cases:rows.length,parametersPerCase:8,casesWithAnyTransition:rows.filter(x=>x.parameters_with_transition>0).length,parameterCasePairsWithTransition:rows.reduce((s,x)=>s+x.parameters_with_transition,0),rows};
const out=path.join(__dirname,'results','validated-revision-frontier.json');
fs.writeFileSync(out,JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify({cases:report.cases,parametersScanned:report.cases*8,casesWithAnyTransition:report.casesWithAnyTransition,parameterCasePairsWithTransition:report.parameterCasePairsWithTransition,output:out},null,2));
