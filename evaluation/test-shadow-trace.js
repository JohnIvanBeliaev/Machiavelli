'use strict';
const assert=require('assert');
const path=require('path');
const {loadEngine}=require('./lib/engine-loader');

const root=path.resolve(__dirname,'..');
const engine=loadEngine(root);

engine.MachiavelliTrace.clear();
const result=engine.buildDynamicScenarioData('QTSZ12','Balanced','baseline',true);
assert(result&&result.table.length===6,'expected six portfolio evaluations');

const traces=engine.MachiavelliTrace.all();
assert.strictEqual(traces.length,6,'one trace per alternative');
traces.forEach(trace=>{
  const validation=engine.MachiavelliTrace.validate(trace);
  assert(validation.valid,'invalid execution: '+validation.errors.join('; '));
  assert(trace.meta.alternativeId,'alternative binding is required');
  assert(trace.nodes.some(node=>node.id==='input.treeShade'),'treeShade input missing');
  assert(trace.nodes.some(node=>node.id==='kpi.green'),'Green node missing');
  assert(trace.nodes.some(node=>node.id==='kpi.heat'),'Heat node missing');
  assert(trace.nodes.some(node=>node.id==='risk.score'),'risk node missing');
  assert(trace.nodes.some(node=>node.id==='rank.rank_risk'),'formal risk rank missing');
  assert(trace.edges.some(edge=>edge.source==='input.treeShade'&&edge.target==='derived.treeGreen'),'treeShade -> Green path missing');
  assert(trace.edges.some(edge=>edge.source==='input.treeShade'&&edge.target==='derived.greenMitigation'),'treeShade -> heat mitigation path missing');
  const adjacency=new Map();
  trace.edges.forEach(edge=>{if(!adjacency.has(edge.source))adjacency.set(edge.source,[]);adjacency.get(edge.source).push(edge.target);});
  const pending=['input.treeShade'],visited=new Set();
  while(pending.length){const current=pending.pop();if(visited.has(current))continue;visited.add(current);(adjacency.get(current)||[]).forEach(next=>pending.push(next));}
  assert(visited.has('risk.score'),'treeShade must reach risk through an executed path');
  assert(visited.has('rank.rank_risk'),'treeShade must reach formal risk rank');
});

const exported=JSON.parse(engine.MachiavelliTrace.exportJson(traces[0].executionId));
assert.strictEqual(exported.schemaVersion,'model-execution-shadow-v0.1');
assert(exported.configurationHash,'configuration hash missing');
assert(exported.meta.inputSnapshot&&exported.meta.parameterSnapshot,'canonical snapshots missing');
assert(exported.nodes.some(node=>node.type==='clamp'),'clamp event missing');
assert(exported.nodes.some(node=>node.type==='fallback'),'fallback event missing');

engine.MachiavelliTrace.clear();
engine.MachiavelliTrace.begin({alternativeId:'test'});
engine.MachiavelliTrace.node('map.layer','mapEntity',1,{mapOnly:true});
assert.throws(()=>engine.MachiavelliTrace.edge('map.layer','risk.score','numericalContribution',{}),/map-only/);
engine.MachiavelliTrace.end();

console.log(JSON.stringify({status:'ok',alternatives:result.table.length,traces:traces.length,winner:result.winner_risk}));
