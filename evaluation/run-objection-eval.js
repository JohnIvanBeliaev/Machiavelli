'use strict';
const fs=require('fs');
const path=require('path');
const crypto=require('crypto');
const prompts=require('./prompts.js');
const checker=require('../assets/explainability/claim-checker.js');

const args=new Set(process.argv.slice(2));
const execute=args.has('--execute');
const manifestPath=path.join(__dirname,'data','case-manifest.json');
if(!fs.existsSync(manifestPath))throw new Error('Run node evaluation/build-case-manifest.js first');
const manifest=JSON.parse(fs.readFileSync(manifestPath,'utf8'));
const model=process.env.OPENAI_MODEL||'gpt-5.6-sol';
const effort=process.env.OPENAI_REASONING_EFFORT||'low';
function parseEnv(text){
  const out={}; String(text||'').split(/\r?\n/).forEach(line=>{const t=line.trim();if(!t||t.startsWith('#'))return;const i=t.indexOf('=');if(i>0){out[t.slice(0,i).trim()]=t.slice(i+1).trim().replace(/^['"]|['"]$/g,'');return;}const sk=t.indexOf('sk-');if(sk>=0)out.OPENAI_API_KEY=t.slice(sk).trim();}); return out;
}
function resolveApiKey(){
  if(process.env.OPENAI_API_KEY)return process.env.OPENAI_API_KEY;
  const repoRoot=path.resolve(__dirname,'..','..');
  const candidates=[process.env.OPENAI_ENV_FILE,path.join(repoRoot,'OpenaiAPI.env'),path.join(repoRoot,'OpenaiAPI.env.txt'),path.join(repoRoot,'OopenaiAPI.env'),path.join(__dirname,'..','OpenaiAPI.env'),path.join(__dirname,'..','.env')].filter(Boolean);
  for(const file of candidates){try{const key=parseEnv(fs.readFileSync(file,'utf8')).OPENAI_API_KEY;if(key)return key;}catch{}}
  return '';
}
const apiKey=resolveApiKey();
const runs=[];
for(const item of manifest.cases)for(const condition of manifest.design.conditions)for(let repetition=1;repetition<=manifest.design.repetitions;repetition++)runs.push({item,condition,repetition});
if(!execute){
  console.log(JSON.stringify({mode:'dry-run',model,reasoning_effort:effort,calls:runs.length,conditions:manifest.design.conditions,cases:manifest.cases.length,note:'Pass --execute with OPENAI_API_KEY to make network calls.'},null,2));
  process.exit(0);
}
if(!apiKey)throw new Error('OPENAI_API_KEY is required with --execute');

function outputText(data){
  if(typeof data.output_text==='string')return data.output_text;
  for(const item of data.output||[])for(const c of item.content||[])if(c.type==='output_text'&&typeof c.text==='string')return c.text;
  throw new Error('Responses API returned no output_text');
}
async function call(run){
  const system=prompts.systemPrompt(run.condition); const user=prompts.userPrompt(run.item.evidence);
  const request={model,input:[{role:'system',content:system},{role:'user',content:user}],reasoning:{effort},max_output_tokens:1200,text:{format:{type:'json_schema',name:'bounded_objection',strict:true,schema:prompts.jsonSchema}}};
  const started=Date.now();
  const response=await fetch('https://api.openai.com/v1/responses',{method:'POST',headers:{'content-type':'application/json',authorization:'Bearer '+apiKey},body:JSON.stringify(request)});
  const data=await response.json(); if(!response.ok)throw new Error((data.error&&data.error.message)||('HTTP '+response.status));
  const raw=outputText(data); const objection=JSON.parse(raw); const check=checker.checkObjection(run.item.evidence,objection);
  return {run_id:[run.item.case_id,run.condition,'r'+run.repetition].join(':'),case_id:run.item.case_id,mechanism:run.item.mechanism,condition:run.condition,repetition:run.repetition,input_sha256:crypto.createHash('sha256').update(system+'\n'+user).digest('hex'),request_config:{requested_model:model,reasoning_effort:effort,max_output_tokens:1200,structured_output:true},response_meta:{response_id:data.id||null,resolved_model:data.model||model,created_at:data.created_at||null,usage:data.usage||null,latency_ms:Date.now()-started},objection,check};
}
(async()=>{
  const resultDir=path.join(__dirname,'results',new Date().toISOString().replace(/[:.]/g,'-')); fs.mkdirSync(resultDir,{recursive:true});
  const output=path.join(resultDir,'runs.ndjson');
  for(let i=0;i<runs.length;i++){
    const record=await call(runs[i]); fs.appendFileSync(output,JSON.stringify(record)+'\n');
    console.log('['+(i+1)+'/'+runs.length+']',record.run_id,record.check.status);
  }
  fs.writeFileSync(path.join(resultDir,'run-metadata.json'),JSON.stringify({completed_at:new Date().toISOString(),model,reasoning_effort:effort,manifest_sha256:crypto.createHash('sha256').update(fs.readFileSync(manifestPath)).digest('hex'),calls:runs.length},null,2)+'\n');
  console.log('Saved '+output);
})().catch(err=>{console.error(err.stack||err);process.exitCode=1;});
