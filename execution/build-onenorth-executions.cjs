'use strict';
const fs=require('fs'),path=require('path'),crypto=require('crypto');
const {loadEngine}=require('../evaluation/lib/engine-loader');
const {ExecutionStore,sha256}=require('./execution-store');
const root=path.resolve(__dirname,'..'),engine=loadEngine(root),caseId='QTSZ08__Balanced__baseline';
engine.MachiavelliTrace.clear();const data=engine.buildTraceScenarioData('QTSZ08','Balanced','baseline',null,null);engine.recordFinalDecisionState(data);
const traces=engine.MachiavelliTrace.all(),expected=JSON.parse(fs.readFileSync(path.join(root,'verification','frozen_cases',caseId,'main_output.json')));
const engineHash=crypto.createHash('sha256').update(fs.readFileSync(path.join(root,'assets','app.js'))).digest('hex');
const store=new ExecutionStore(path.join(__dirname,'records')),index=[];
for(const execution of traces){
  const alt=execution.meta.alternativeId,row=data.table.find(x=>x.portfolio===alt),oracle=expected.alternatives.find(x=>x.alternative_id===alt),validation=engine.MachiavelliTrace.validate(execution);
  const outputs={alternative_id:alt,core_score:row._core_full,aux_score:row._aux_full,aux_shift:row._aux_shift_full,mean_score:row._mean_full,downside_proxy:row._p05_full,lower_tail_proxy:row._lower_tail_full,lock_in:row.lock_pen,final_score:row._risk_full,feasible:!row.inadmissible,rank:row.formal_rank_risk===null?null:row.rank_risk};
  const oraclePass=oracle&&['core_score','aux_score','aux_shift','mean_score','downside_proxy','lower_tail_proxy','lock_in','final_score'].every(k=>Math.abs(outputs[k]-oracle[k])<1e-9)&&outputs.rank===oracle.rank&&outputs.feasible===oracle.feasible;
  const input_snapshot=execution.meta.inputSnapshot||{},parameter_snapshot=execution.meta.parameterSnapshot||{};
  const record=store.put({execution_id:execution.executionId,case_id:caseId,engine_hash:engineHash,configuration_hash:sha256({input_snapshot,parameter_snapshot}),input_snapshot,parameter_snapshot,nodes:execution.nodes,edges:execution.edges,outputs,verification_status:{trace:validation.valid?'PASS':'FAIL',oracle:oraclePass?'PASS':'FAIL',trace_details:validation}});
  index.push({alternative_id:alt,execution_id:record.execution_id,record_hash:record.record_hash,rank:outputs.rank,selected:alt===data.winner_risk});
}
fs.writeFileSync(path.join(__dirname,'records','index.json'),JSON.stringify({case_id:caseId,engine_hash:engineHash,winner:data.winner_risk,executions:index},null,2)+'\n');
console.log(JSON.stringify({caseId,winner:data.winner_risk,records:index.length,allVerified:index.every(x=>store.get(x.execution_id).verification_status.oracle==='PASS')},null,2));
