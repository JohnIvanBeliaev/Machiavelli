'use strict';
const fs=require('fs'),path=require('path');const {loadEngine}=require('../../evaluation/lib/engine-loader');
const root=path.resolve(__dirname,'../..'),e=loadEngine(root);e.MachiavelliTrace.clear();e.buildDynamicScenarioData('QTSZ12','Balanced','baseline',true);const x=e.MachiavelliTrace.all()[0];const valid=e.MachiavelliExecutionProjections.toRdfTurtle(x);const dir=path.join(__dirname,'fixtures');fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(path.join(dir,'valid.ttl'),valid);
const lines=valid.split('\n');const firstNode=lines.find(l=>l.includes(' mx:nodeId '));const firstEdge=lines.find(l=>l.startsWith('mx:edge_'));
const cases={
 'C01_missing_configuration_hash.ttl':valid.replace(/ ; mx:configurationHash [^ ]+ \./,' .'),
 'C02_node_missing_execution.ttl':valid.replace(firstNode,firstNode.replace(/ ; mx:execution [^;]+/,' ')),
 'C03_duplicate_node_id.ttl':valid+'\n'+firstNode.replace(/mx:node_[^ ]+/,'mx:node_duplicate')+'\n',
 'C04_invalid_numeric_literal.ttl':valid.replace(/mx:value "[-0-9.]+"\^\^xsd:double/,'mx:value "not-a-number"^^xsd:double'),
 'C05_edge_missing_source.ttl':valid.replace(firstEdge,firstEdge.replace(/ ; mx:source [^;]+/,' ')),
 'C06_cross_execution_endpoint.ttl':valid.replace(firstEdge,firstEdge.replace(/mx:target mx:node_[^ ]+/,'mx:target mx:node_other_execution_foreign'))
};Object.entries(cases).forEach(([n,v])=>fs.writeFileSync(path.join(dir,n),v));console.log(JSON.stringify({valid:1,corruptions:Object.keys(cases).length}));
