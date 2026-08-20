'use strict';
const assert=require('assert');
const fs=require('fs');
const path=require('path');
const root=path.resolve(__dirname,'..');
const graph=JSON.parse(fs.readFileSync(path.join(root,'execution','graphs','mx-mt0b6m3l-4.verified-graph.json'),'utf8'));
const execution=JSON.parse(fs.readFileSync(path.join(root,'execution','records','mx-mt0b6m3l-4.json'),'utf8'));
const ontology=JSON.parse(fs.readFileSync(path.join(root,'assets','explainability','graph-ontology.json'),'utf8'));

const byId=new Map(graph.nodes.map(n=>[n.id,n]));
assert.equal(byId.size,graph.nodes.length,'duplicate graph node ids');
for(const e of graph.edges){
  assert(byId.has(e.source),`missing source ${e.source}`);
  assert(byId.has(e.target),`missing target ${e.target}`);
  assert(ontology.edge_classes[e.kind],`unknown edge kind ${e.kind}`);
  assert.equal(e.numerical,!!ontology.edge_classes[e.kind].numerical,`numerical flag drift ${e.id}`);
  if(e.numerical){
    const source=byId.get(e.source),target=byId.get(e.target);
    assert(!source.meta.map_only,`map-only source gained numerical edge: ${source.id}`);
    assert(!target.meta.map_only,`map-only target gained numerical edge: ${target.id}`);
    assert.notEqual(source.class,'SpatialGeometry',`geometry gained numerical edge: ${source.id}`);
    assert.notEqual(source.class,'UnresolvedExtent',`unresolved extent gained numerical edge: ${source.id}`);
    assert.notEqual(source.class,'AIMode',`AI gained executed numerical authority: ${source.id}`);
  }
}

for(const n of execution.nodes){
  const compiled=byId.get(n.id);
  assert(compiled,`execution node missing ${n.id}`);
  assert.deepStrictEqual(compiled.value,n.value,`execution value changed ${n.id}`);
  assert.equal(compiled.meta.authoritative,true,`execution node not authoritative ${n.id}`);
}
for(const e of execution.edges){
  assert(graph.edges.some(x=>x.source===e.source&&x.target===e.target&&x.kind===e.kind&&JSON.stringify(x.meta)===JSON.stringify(e.meta||{})),`execution edge changed ${e.source} -> ${e.target}`);
}

function reachable(start,numericalOnly){
  const seen=new Set([start]),queue=[start];
  while(queue.length){
    const current=queue.shift();
    for(const e of graph.edges){
      if(e.source!==current||(numericalOnly&&!e.numerical)||seen.has(e.target))continue;
      seen.add(e.target);queue.push(e.target);
    }
  }
  return seen;
}
const treeReach=reachable('proxy.treeShade',true);
assert(treeReach.has('input.treeShade'),'tree proxy is not bound to executed input');
assert(treeReach.has('risk.score'),'tree numerical path does not reach risk');
assert(treeReach.has('rank.formalRisk'),'tree numerical path does not reach formal rank');
assert(reachable('geometry.galaxis.machine_footprint',true).size===1,'Galaxis geometry gained a numerical path');
assert(reachable('physical.galaxis',true).size===1,'Galaxis physical entity gained a numerical path');
assert(reachable('conflict.galaxis.extent',true).size===1,'unresolved extent gained a numerical path');
for(const id of ['ai.explain','ai.contest','ai.codesign'])assert(reachable(id,true).size===1,`${id} gained numerical execution authority`);
for(const source of ['aggregate.mean','risk.p05','risk.lockPenalty'])assert(reachable(source,true).has('risk.score'),`${source} missing risk path`);
assert(reachable('risk.score',true).has('rank.formalRisk'),'risk does not reach formal rank');
assert.equal(graph.assertions.engine_inputs_modified,false);
assert.equal(graph.assertions.model_recomputed,false);
assert.equal(graph.assertions.physical_intervention_eligibility_assigned,false);

console.log(JSON.stringify({status:'PASS',nodes:graph.nodes.length,edges:graph.edges.length,treeNumericalReach:treeReach.size,galaxisNumericalReach:1,executionValuesPreserved:execution.nodes.length,executionEdgesPreserved:execution.edges.length},null,2));
