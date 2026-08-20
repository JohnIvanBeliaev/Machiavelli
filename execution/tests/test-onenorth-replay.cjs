'use strict';
const assert=require('assert'),path=require('path'),fs=require('fs'),crypto=require('crypto');
const {loadEngine}=require('../../evaluation/lib/engine-loader');
const {ExecutionStore}=require('../execution-store');
const {verifyExecution}=require('../verify-execution');
const root=path.resolve(__dirname,'../..'),index=require('../records/index.json'),store=new ExecutionStore(path.join(root,'execution','records'));
const engineHash=crypto.createHash('sha256').update(fs.readFileSync(path.join(root,'assets','app.js'))).digest('hex');
for(const item of index.executions)assert(verifyExecution(store,item.execution_id,{case_id:index.case_id,engine_hash:engineHash}).valid);
const engine=loadEngine(root);engine.MachiavelliTrace.clear();const data=engine.buildTraceScenarioData('QTSZ08','Balanced','baseline',null,null);engine.recordFinalDecisionState(data);
for(const item of index.executions){const stored=store.get(item.execution_id),row=data.table.find(x=>x.portfolio===item.alternative_id);assert(Math.abs(stored.outputs.final_score-row._risk_full)<1e-12);assert.strictEqual(stored.outputs.rank,row.rank_risk);}
const link=require('../../physical/one-north/execution-link.json'),selected=store.get(link.execution_id),ids=new Set(selected.nodes.map(n=>n.id));assert.strictEqual(selected.input_snapshot.treeShade,link.binding.value);link.downstream_required_nodes.forEach(id=>assert(ids.has(id),'missing linked node '+id));
console.log('One North replay and physical linkage: PASS');
