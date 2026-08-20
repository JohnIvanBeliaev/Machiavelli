'use strict';
const fs=require('fs');
const path=require('path');
const crypto=require('crypto');

function canonical(value){
  if(Array.isArray(value))return '['+value.map(canonical).join(',')+']';
  if(value&&typeof value==='object')return '{'+Object.keys(value).sort().map(k=>JSON.stringify(k)+':'+canonical(value[k])).join(',')+'}';
  return JSON.stringify(value);
}
function sha256(value){return crypto.createHash('sha256').update(typeof value==='string'?value:canonical(value)).digest('hex');}
function freeze(value){if(value&&typeof value==='object'&&!Object.isFrozen(value)){Object.freeze(value);Object.values(value).forEach(freeze);}return value;}
function withoutHash(record){const copy=JSON.parse(JSON.stringify(record));delete copy.record_hash;return copy;}
function safeId(id){if(!/^[A-Za-z0-9_.:-]+$/.test(id))throw new Error('unsafe execution_id');return id.replace(/:/g,'_');}
class ExecutionStore{
  constructor(directory){this.directory=path.resolve(directory);fs.mkdirSync(this.directory,{recursive:true});}
  file(id){return path.join(this.directory,safeId(id)+'.json');}
  put(record){
    const required=['execution_id','case_id','engine_hash','configuration_hash','input_snapshot','parameter_snapshot','nodes','edges','outputs','verification_status'];
    required.forEach(k=>{if(record[k]===undefined)throw new Error('missing '+k);});
    const complete=JSON.parse(JSON.stringify(record));complete.record_hash=sha256(withoutHash(complete));
    fs.writeFileSync(this.file(complete.execution_id),JSON.stringify(complete,null,2)+'\n',{flag:'wx'});
    return freeze(complete);
  }
  get(id){const record=JSON.parse(fs.readFileSync(this.file(id),'utf8'));this.assertIntegrity(record);return freeze(record);}
  assertIntegrity(record){const actual=sha256(withoutHash(record));if(actual!==record.record_hash)throw new Error('execution record integrity failure');return true;}
}
module.exports={ExecutionStore,canonical,sha256,freeze};
