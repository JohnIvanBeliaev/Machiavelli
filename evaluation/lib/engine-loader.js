'use strict';
const fs=require('fs');
const path=require('path');
const vm=require('vm');

function loadEngine(moduleRoot){
  const context={console,Math,Number,Object,Array,String,Date,JSON,Set,Map};
  context.window=context; vm.createContext(context);
  const dataDir=path.join(moduleRoot,'assets','data');
  vm.runInContext(fs.readFileSync(path.join(dataDir,'map-data.js'),'utf8'),context);
  vm.runInContext(fs.readFileSync(path.join(dataDir,'subzone-summary-data.js'),'utf8'),context);
  const traceCollector=path.join(moduleRoot,'assets','explainability','trace-collector.js');
  if(fs.existsSync(traceCollector))vm.runInContext(fs.readFileSync(traceCollector,'utf8'),context);
  const executionCompare=path.join(moduleRoot,'assets','explainability','execution-compare.js');
  if(fs.existsSync(executionCompare))vm.runInContext(fs.readFileSync(executionCompare,'utf8'),context);
  const revisionAnalysis=path.join(moduleRoot,'assets','explainability','revision-analysis.js');
  if(fs.existsSync(revisionAnalysis))vm.runInContext(fs.readFileSync(revisionAnalysis,'utf8'),context);
  const counterfactualAnalysis=path.join(moduleRoot,'assets','explainability','counterfactual-analysis.js');
  if(fs.existsSync(counterfactualAnalysis))vm.runInContext(fs.readFileSync(counterfactualAnalysis,'utf8'),context);
  const transitionAnalysis=path.join(moduleRoot,'assets','explainability','transition-analysis.js');
  const admissibleRanges=path.join(moduleRoot,'assets','explainability','admissible-ranges.js');
  if(fs.existsSync(admissibleRanges))vm.runInContext(fs.readFileSync(admissibleRanges,'utf8'),context);
  if(fs.existsSync(transitionAnalysis))vm.runInContext(fs.readFileSync(transitionAnalysis,'utf8'),context);
  ['pairwise-decomposition.js','evidence-criticality.js','decision-impact.js','decision-compiler.js','ai-mode-compiler.js','execution-projections.js','research-exports.js'].forEach(file=>{const source=path.join(moduleRoot,'assets','explainability',file);if(fs.existsSync(source))vm.runInContext(fs.readFileSync(source,'utf8'),context);});
  ['alternative-manifest.js','revision-engine.js'].forEach(file=>{const source=path.join(moduleRoot,'revision',file);if(fs.existsSync(source))vm.runInContext(fs.readFileSync(source,'utf8'),context);});
  let app=fs.readFileSync(path.join(moduleRoot,'assets','app.js'),'utf8');
  app=app.split('// Ã¢â€â‚¬Ã¢â€â‚¬ INIT Ã¢â€â‚¬Ã¢â€â‚¬')[0];
  app=app.split("document.getElementById('chat-inp').addEventListener")[0];
  app=app.split('normalizeMapTypologies();')[0];
  const mapStart=app.indexOf('var map=L.map');
  const calcStart=app.indexOf('function getRawScenarioData');
  if(mapStart>-1&&calcStart>mapStart)app=app.slice(0,mapStart)+app.slice(calcStart);
  vm.runInContext(app,context);
  vm.runInContext('globalThis.E=E;globalThis.SCENS=SCENS;',context);
  return context;
}
module.exports={loadEngine};
