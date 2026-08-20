'use strict';
const fs=require('fs');
const path=require('path');
const {loadEngine}=require('./lib/engine-loader');

const root=path.resolve(__dirname,'..');
const output=path.join(__dirname,'data','model-execution-tree-shade-sample.json');
const engine=loadEngine(root);

engine.MachiavelliTrace.clear();
engine.buildDynamicScenarioData('QTSZ12','Balanced','baseline',true);
const execution=engine.MachiavelliTrace.all().find(item=>item.meta.alternativeId==='Balanced');
if(!execution)throw new Error('Balanced execution was not recorded');
const validation=engine.MachiavelliTrace.validate(execution);
if(!validation.valid)throw new Error(validation.errors.join('; '));
fs.writeFileSync(output,JSON.stringify(execution,null,2)+'\n','utf8');
console.log(JSON.stringify({output,executionId:execution.executionId,nodes:execution.nodes.length,edges:execution.edges.length,configurationHash:execution.configurationHash}));
