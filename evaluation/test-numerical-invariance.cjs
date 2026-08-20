'use strict';
const assert=require('assert');
const path=require('path');
const {loadEngine}=require('./lib/engine-loader');
const candidateRoot=path.resolve(__dirname,'..');
const baselineRoot=path.resolve(process.argv[2]||'C:/Users/aiina/Documents/Codex/Main_Project/urban_project_working_copy/machiavelli_v26_modular');
const baseline=loadEngine(baselineRoot),candidate=loadEngine(candidateRoot);
// Collector structure is tested separately; this matrix isolates authoritative numerical output.
baseline.MachiavelliTrace=undefined;candidate.MachiavelliTrace=undefined;
const subzones=(candidate.SUBZONE_SUMMARY_DATA.summaries||[]).map(item=>item.code);
const presets=Object.keys(candidate.E.weight_presets),scenarios=Object.keys(candidate.SCENS);
let configurations=0,alternativeEvaluations=0,mismatches=0,firstMismatch=null;
function numericRows(engine,code,preset,scenario){
  const data=engine.buildDynamicScenarioData(code,preset,scenario,true);
  if(!data)return null;
  return data.table.map(row=>({portfolio:row.portfolio,core:row._core_full,aux:row._aux_full,auxShift:row._aux_shift_full,mean:row._mean_full,p05:row._p05_full,lowerTail:row._lower_tail_full,risk:row._risk_full,rankMean:row.rank_mean,rankRisk:row.rank_risk,regret:row._regret_full,lockPenalty:row.lock_pen})).sort((a,b)=>a.portfolio.localeCompare(b.portfolio));
}
subzones.forEach(code=>presets.forEach(preset=>scenarios.forEach(scenario=>{
  const before=numericRows(baseline,code,preset,scenario),after=numericRows(candidate,code,preset,scenario);configurations++;
  if(after)alternativeEvaluations+=after.length;
  const left=JSON.stringify(before),right=JSON.stringify(after);
  if(left!==right){mismatches++;if(!firstMismatch)firstMismatch={code,preset,scenario,before,after};}
})));
assert.strictEqual(mismatches,0,JSON.stringify(firstMismatch));
console.log(JSON.stringify({status:'ok',configurations,alternativeEvaluations,mismatches}));
