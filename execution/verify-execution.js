'use strict';
const {sha256}=require('./execution-store');
function verifyExecution(store,id,expected={}){
  const failures=[];let record;
  try{record=store.get(id);}catch(error){return {valid:false,failures:[error.message]};}
  if(expected.case_id&&record.case_id!==expected.case_id)failures.push('case_id mismatch');
  if(expected.engine_hash&&record.engine_hash!==expected.engine_hash)failures.push('engine_hash mismatch');
  if(record.configuration_hash!==sha256({input_snapshot:record.input_snapshot,parameter_snapshot:record.parameter_snapshot}))failures.push('configuration_hash mismatch');
  if(record.verification_status.trace!=='PASS')failures.push('trace verification is not PASS');
  if(record.verification_status.oracle!=='PASS')failures.push('oracle verification is not PASS');
  return {valid:failures.length===0,execution_id:id,case_id:record.case_id,record_hash:record.record_hash,failures};
}
module.exports={verifyExecution};
