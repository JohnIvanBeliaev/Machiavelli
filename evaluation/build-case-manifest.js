'use strict';
const fs=require('fs');
const path=require('path');
const crypto=require('crypto');
const {loadEngine}=require('./lib/engine-loader.js');
const evidence=require('../assets/explainability/evidence-view.js');

const moduleRoot=path.resolve(__dirname,'..');
const outDir=path.join(__dirname,'data');
const engine=loadEngine(moduleRoot);
const codes=['QTSZ12','QTSZ08','QTSZ10','QTSZ13','DTSZ05'];
const rows=[];
for(const code of codes){
  const area=engine.getSubzoneSummaryByCode(code)||{};
  for(const preset of Object.keys(engine.E.weight_presets))for(const scenario of Object.keys(engine.SCENS)){
    const table=engine.getScenarioData(code,preset,scenario);
    rows.push({code,label:area.subzone||code,preset,scenario,table});
  }
}
function clone(value){return JSON.parse(JSON.stringify(value));}
function inadmissible(row){return !!(row.inadmissible||row.formal_rank_risk===null);}
function caseFrom(x,rejected,mechanism){
  const selected=x.table.winner_risk;
  const executionId=['exec',x.code,x.preset,x.scenario].join(':');
  const bundle=evidence.buildEvidenceView({execution_id:executionId,model_version:'app.js-shadow-v1',subzone_code:x.code,subzone_label:x.label,preset_id:x.preset,scenario_id:x.scenario,selected_portfolio:selected,rejected_portfolio:rejected,winner_mean:x.table.winner_mean,winner_risk:selected,table:clone(x.table.table)});
  return {case_id:['case',mechanism,x.code,x.preset,x.scenario,rejected].map(evidence.slug).join('-'),mechanism,evidence:bundle};
}
const reversals=rows.filter(x=>x.table.winner_mean!==x.table.winner_risk).map(x=>caseFrom(x,x.table.winner_mean,'evaluation_rule_reversal'));
const exclusions=rows.filter(x=>x.scenario==='constrained').map(x=>{
  const blocked=clone(x.table.table).filter(inadmissible).sort((a,b)=>(b._mean_full||b.mean)-(a._mean_full||a.mean))[0];
  return blocked?caseFrom(x,blocked.portfolio,'feasibility_exclusion'):null;
}).filter(Boolean);
function spread(items,n){
  const selected=[]; const used=new Set();
  for(const item of items){const key=item.evidence.subzone.id+'|'+item.evidence.preset.id;if(used.has(key))continue;selected.push(item);used.add(key);if(selected.length===n)break;}
  for(const item of items){if(selected.length===n)break;if(!selected.includes(item))selected.push(item);}
  return selected;
}
const cases=spread(reversals,6).concat(spread(exclusions,6));
const source=fs.readFileSync(path.join(moduleRoot,'assets','app.js'));
const manifest={schema_version:'machiavelli.objection-eval.v1',generated_at:new Date().toISOString(),source:{app_js_sha256:crypto.createHash('sha256').update(source).digest('hex'),formal_calculation_modified:false},design:{conditions:['generic_devils_advocate','alternative_situated'],repetitions:2,planned_calls:cases.length*2*2},cases};
fs.mkdirSync(outDir,{recursive:true});
fs.writeFileSync(path.join(outDir,'case-manifest.json'),JSON.stringify(manifest,null,2)+'\n');
console.log(JSON.stringify({cases:cases.length,reversals:cases.filter(x=>x.mechanism==='evaluation_rule_reversal').length,exclusions:cases.filter(x=>x.mechanism==='feasibility_exclusion').length,planned_calls:manifest.design.planned_calls,output:path.join(outDir,'case-manifest.json')},null,2));
