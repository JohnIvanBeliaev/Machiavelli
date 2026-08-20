'use strict';
const fs=require('fs'),path=require('path'),crypto=require('crypto');
const {loadEngine}=require('../evaluation/lib/engine-loader');
const root=path.resolve(__dirname,'..'),engine=loadEngine(root);
const outRoot=path.resolve(__dirname,'frozen_cases');fs.mkdirSync(outRoot,{recursive:true});
const source=fs.readFileSync(path.join(root,'assets','app.js'));
const sourceHash=crypto.createHash('sha256').update(source).digest('hex');
const subzones=['QTSZ12','QTSZ08','QTSZ10','QTSZ13','DTSZ05'];
let count=0;
for(const subzoneId of subzones)for(const priorityProfileId of Object.keys(engine.E.weight_presets))for(const scenarioId of Object.keys(engine.SCENS)){
  const caseId=[subzoneId,priorityProfileId,scenarioId].join('__').replace(/[^A-Za-z0-9_-]/g,'_');
  const ctx=engine.getAreaContext(subzoneId);
  const summary=engine.getSubzoneSummaryByCode(subzoneId),buildings=engine.getSubzoneBuildings(subzoneId),external=engine.getExternalSubzoneData(subzoneId)||{};
  const input={case_id:caseId,subzone_id:subzoneId,scenario_id:scenarioId,priority_profile_id:priorityProfileId,alternatives:JSON.parse(JSON.stringify(engine.E.portfolios)),criterion_values:JSON.parse(JSON.stringify(ctx.kpis)),declared_parameters:{priority_weights:JSON.parse(JSON.stringify(engine.E.weight_presets[priorityProfileId])),scenario:JSON.parse(JSON.stringify(engine.SCENS[scenarioId])),interventions:JSON.parse(JSON.stringify(engine.E.interventions)),city_stats:JSON.parse(JSON.stringify(engine.E.city_stats)),density_to_heat_coefficient:engine.E.l2_deps.density_to_heat.coeff},context:{eui_n:ctx.eui_n,summary:JSON.parse(JSON.stringify(ctx.summary)),spatial:JSON.parse(JSON.stringify(ctx.spatial))},raw_observations:{summary:JSON.parse(JSON.stringify(summary)),buildings:JSON.parse(JSON.stringify(buildings.map(b=>({eui:b.eui,access_score:b.access_score,green_score:b.green_score,health_score:b.health_score})))),external:JSON.parse(JSON.stringify(external))},constraints:{budget:scenarioId==='constrained'},metadata:{engine_version:'machiavelli-v26-modular',source_hash:sourceHash,input_boundary:'raw-observation/dynamic-decision'}};
  engine.MachiavelliTrace=undefined;
  let main=engine.buildDynamicScenarioData(subzoneId,priorityProfileId,scenarioId,true);
  if(scenarioId==='constrained')main=engine.applyBudgetFeasibility(main);
  const output={case_id:caseId,alternatives:main.table.map(row=>({alternative_id:row.portfolio,core_score:row._core_full,aux_score:row._aux_full,aux_shift:row._aux_shift_full,mean_score:row._mean_full,downside_proxy:row._p05_full,lower_tail_proxy:row._lower_tail_full,lock_in:row.lock_pen,regret:row._regret_full,final_score:row._risk_full,feasible:!row.inadmissible,rank:row.formal_rank_risk===null?null:row.rank_risk,display:{mean:row.mean,risk:row.risk}})),preferred_set:Array.from(main.preferred_set_risk),metadata:{scenario_id:scenarioId,priority_profile_id:priorityProfileId,engine_version:'machiavelli-v26-modular'}};
  const dir=path.join(outRoot,caseId);fs.mkdirSync(dir,{recursive:true});
  fs.writeFileSync(path.join(dir,'input.json'),JSON.stringify(input,null,2));fs.writeFileSync(path.join(dir,'main_output.json'),JSON.stringify(output,null,2));count++;
}
console.log(JSON.stringify({status:'ok',cases:count,alternativeEvaluations:count*6,sourceHash}));
