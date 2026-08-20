'use strict';
const fs=require('fs'),path=require('path'),crypto=require('crypto');
const root=path.resolve(__dirname,'..');
function read(p){return JSON.parse(fs.readFileSync(p,'utf8'))}function sha(v){return crypto.createHash('sha256').update(JSON.stringify(v)).digest('hex')}
const graph=read(path.join(root,'execution','graphs','mx-mt0b6m3l-4.verified-graph.json'));
const contracts=read(path.join(root,'agent','llm-mode-contracts.json'));
const policy=read(path.join(root,'agent','authority-policy.json'));
const pilot=read(path.join(root,'evaluation','results','2026-08-11T07-40-44-277Z','summary.json'));
const packageData={
  schema:'machiavelli.verified-agent-package.v1',package_id:'agent-package.'+graph.execution_id,execution_id:graph.execution_id,
  authority:'LLM may interpret, contest, and propose; it cannot modify authoritative execution truth.',
  graph:{schema:graph.schema,graph_id:graph.graph_id,graph_hash:graph.graph_hash,nodes:graph.nodes,edges:graph.edges},
  modes:Object.fromEntries(Object.entries(contracts.modes).map(([id,contract])=>[id,{contract,evidence:{graph_hash:graph.graph_hash,verification_nodes:graph.nodes.filter(n=>n.class==='VerificationResult').map(n=>n.id)}}])),
  globally_forbidden:contracts.globally_forbidden,authority_policy_version:policy.policy_version,
  empirical_pilot:{model:'gpt-5.6-sol',outputs:pilot.n,paired_cases:pilot.paired_cases,total_tokens:pilot.usage.total_tokens,conditions:pilot.conditions,paired_difference_rates:pilot.paired_difference_rates,claim:'48-output bounded-objection pilot; not an autonomous-agent evaluation'},
  assertions:{engine_inputs_modified:false,model_execution_mutable_by_llm:false,autonomous_loop_enabled:false}
};
packageData.package_hash=sha(packageData);fs.mkdirSync(__dirname,{recursive:true});fs.mkdirSync(path.join(root,'llm-workbench'),{recursive:true});
fs.writeFileSync(path.join(__dirname,'verified-agent-package.json'),JSON.stringify(packageData,null,2));
fs.writeFileSync(path.join(root,'llm-workbench','agent-data.js'),'window.MACHIAVELLI_AGENT_PACKAGE='+JSON.stringify(packageData)+';\n');
console.log(JSON.stringify({output:path.join(__dirname,'verified-agent-package.json'),package_hash:packageData.package_hash,nodes:graph.nodes.length,edges:graph.edges.length,pilot_outputs:pilot.n},null,2));
