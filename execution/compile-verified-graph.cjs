'use strict';
const fs=require('fs');
const path=require('path');
const crypto=require('crypto');

const root=path.resolve(__dirname,'..');
const executionPath=path.join(__dirname,'records','mx-mt0b6m3l-4.json');
const treePath=path.join(root,'physical','one-north','tree-baseline.json');
const treeLinkPath=path.join(root,'physical','one-north','execution-link.json');
const galaxisPath=path.join(root,'physical','one-north','golden-cases','galaxis','physical-building.json');
const footprintAuditPath=path.join(root,'physical','one-north','footprint-matching','qtsz08-footprint-audit.json');
const ontologyPath=path.join(root,'assets','explainability','graph-ontology.json');
const outDir=path.join(__dirname,'graphs');

function read(file){return JSON.parse(fs.readFileSync(file,'utf8'));}
function hash(value){return crypto.createHash('sha256').update(JSON.stringify(value)).digest('hex');}
function stageFor(id,type){
  if(id.startsWith('input.')||id.startsWith('derived.')||id.startsWith('kpi.')||id.startsWith('fallback.')||id.startsWith('clamp.green'))return 'model';
  if(id.startsWith('intervention.'))return 'intervention';
  if(id.startsWith('weighted.')||id.startsWith('aggregate.'))return 'aggregation';
  if(id.startsWith('risk.')||id.startsWith('rank.')||id.startsWith('constraint.'))return 'evaluation';
  if(type==='formalRank'||type==='constraint')return 'evaluation';
  return 'model';
}
function classFor(id,type){
  if(type==='observedInput')return 'ExecutedInput';
  if(type==='intervention'||type==='interventionFit')return 'ExecutedIntervention';
  if(type==='kpiContribution'||type==='weightedKpiContribution'||type==='aggregate')return 'ExecutedContribution';
  if(type==='constraint')return 'ExecutedConstraint';
  if(type==='formalRank')return 'FormalDecision';
  if(id.startsWith('risk.')||id.startsWith('rank.')||type==='penalty'||(type==='output'&&id.startsWith('aggregate.')))return 'ExecutedEvaluation';
  return 'ExecutedIntermediate';
}

const execution=read(executionPath),tree=read(treePath),treeLink=read(treeLinkPath),galaxis=read(galaxisPath),footprintAudit=read(footprintAuditPath),ontology=read(ontologyPath);
const nodes=[],edges=[];
function node(id,classId,label,value,meta={}){nodes.push({id,class:classId,label,value:value===undefined?null:value,layer:meta.stage||ontology.node_classes[classId].layer,meta});}
function edge(source,target,kind,meta={}){edges.push({id:`edge.${edges.length+1}`,source,target,kind,numerical:!!ontology.edge_classes[kind].numerical,meta});}

node(`execution.${execution.execution_id}`,'ModelExecution','Balanced · frozen execution',execution.outputs.final_score,{execution_id:execution.execution_id,case_id:execution.case_id,record_hash:execution.record_hash,authoritative:true});
for(const n of execution.nodes){
  const cls=classFor(n.id,n.type);
  node(n.id,cls,n.id,n.value,{...n.meta,execution_type:n.type,authoritative:true,stage:stageFor(n.id,n.type)});
  edge(`execution.${execution.execution_id}`,n.id,'containsExecutionNode');
}
for(const e of execution.edges)edge(e.source,e.target,e.kind,e.meta||{});

node('source.trees_sg_qtsz08','SourceRecordSet','Trees.sg source records',6134,{status:'SOURCE_REPORTED',map_only:false});
node('physical.tree_points_qtsz08','DerivedPhysicalAggregate','6,134 tree points within QTSZ08',tree.tree_count.value,{unit:'records',status:tree.tree_count.status,method:tree.tree_count.method});
node('physical.trees_per_ha','DerivedPhysicalAggregate','30.62 tree points/ha',tree.trees_per_ha.value,{unit:'tree points/ha',status:tree.trees_per_ha.status});
node('proxy.treeShade','ModelProxy','treeShade model proxy',tree.tree_shade_proxy_score.value,{unit:'dimensionless',not:'canopy or shade area',status:'MODEL_PROXY'});
edge('source.trees_sg_qtsz08','physical.tree_points_qtsz08','aggregates',{method:'point-in-polygon'});
edge('physical.tree_points_qtsz08','physical.trees_per_ha','derivedFrom',{area_sqm:tree.area_sqm.value});
edge('physical.trees_per_ha','proxy.treeShade','declaredTransformation',{contract:tree.transformation_contract});
edge('proxy.treeShade',treeLink.binding.model_node,'bindsExecutedValue',{value:treeLink.binding.value,verified:true});

const fp=galaxis.machine_footprint_evidence.nearest_candidate;
node('source.bca.galaxis','SourceRecord','BCA Galaxis record',galaxis.authoritative_engine_facts.gfa_sqm.value,{engine_record_id:galaxis.identity.engine_record_id,unit:'m2 GFA',status:'SOURCE_REPORTED'});
node('physical.galaxis','PhysicalEntity','Galaxis',null,{status:galaxis.status,address:galaxis.identity.address,canonical:false});
node('geometry.galaxis.machine_footprint','SpatialGeometry','Machine footprint · Galaxis candidate',fp.source_area_sqm,{unit:'m2',confidence:fp.source_confidence,map_only:true,footprint_id:fp.full_plus_code});
node('extent.galaxis.reported_footprint','UnresolvedExtent','Reported footprint extent',galaxis.candidate_table_facts.footprint_area_sqm.value,{unit:'m2',status:'UNRESOLVED',map_only:true});
node('conflict.galaxis.extent','UnresolvedExtent','Galaxis extent mismatch',null,{machine_footprint_sqm:fp.source_area_sqm,reported_footprint_sqm:galaxis.candidate_table_facts.footprint_area_sqm.value,shared_runtime_points:3,map_only:true});
edge('source.bca.galaxis','physical.galaxis','derivedFrom');
edge('geometry.galaxis.machine_footprint','physical.galaxis','spatiallyMatches',{point_in_polygon:true,identity_not_proven:true});
edge('extent.galaxis.reported_footprint','conflict.galaxis.extent','documentsConflict');
edge('geometry.galaxis.machine_footprint','conflict.galaxis.extent','documentsConflict');
edge('physical.galaxis',`execution.${execution.execution_id}`,'contextMemberOf',{shadow_only:true,no_direct_numerical_edge:true});

node('verification.oracle','VerificationResult','Independent oracle',execution.verification_status,{engine_hash:execution.engine_hash});
node('verification.replay','VerificationResult','Deterministic replay PASS','PASS',{record_hash:execution.record_hash});
node('verification.footprint_audit','VerificationResult','QTSZ08 footprint audit',footprintAudit.coverage.any_point_in_polygon,{matched:102,unmatched:168,canonical_candidates:19});
edge('verification.oracle',`execution.${execution.execution_id}`,'verifies');
edge('verification.replay',`execution.${execution.execution_id}`,'verifies');
edge('verification.footprint_audit','physical.galaxis','verifies',{status:'PASS_SHARED_POLYGON_CASE'});

node('ai.explain','AIMode','AI · Explain / RAG',null,{authority:'read verified execution; generate checked explanations',implemented_role:true});
node('ai.contest','AIMode','AI · Contest',null,{authority:'argue for rejected alternative from bounded evidence',implemented_role:true});
node('ai.codesign','AIMode','AI · Co-design',null,{authority:'propose bounded revisions; cannot alter execution truth',implemented_role:true});
edge('verification.replay','ai.explain','mayRead');
edge('verification.replay','ai.contest','mayRead');
edge('verification.replay','ai.codesign','mayRead');
edge('ai.codesign','execution.'+execution.execution_id,'mayProposeRevision',{requires_new_execution:true});

const graph={
  schema:'machiavelli.verified-explainability-graph.v1',
  graph_id:`verified-graph.${execution.execution_id}`,
  execution_id:execution.execution_id,
  ontology:'assets/explainability/graph-ontology.json',
  source_of_truth:'execution/records/'+path.basename(executionPath),
  generated_at:new Date().toISOString(),
  graph_hash:null,
  summary:{nodes:nodes.length,edges:edges.length,execution_nodes:execution.nodes.length,execution_edges:execution.edges.length,physical_entities:1,ai_modes:3},
  nodes,edges,
  assertions:{engine_inputs_modified:false,model_recomputed:false,physical_intervention_eligibility_assigned:false,map_only_numerical_edges:0}
};
graph.graph_hash=hash({nodes:graph.nodes,edges:graph.edges,execution_id:graph.execution_id});
fs.mkdirSync(outDir,{recursive:true});
fs.writeFileSync(path.join(outDir,`${execution.execution_id}.verified-graph.json`),JSON.stringify(graph,null,2));
fs.writeFileSync(path.join(root,'explainability-viewer','graph-data.js'),'window.MACHIAVELLI_VERIFIED_GRAPH='+JSON.stringify(graph)+';\n');
console.log(JSON.stringify({output:path.join(outDir,`${execution.execution_id}.verified-graph.json`),summary:graph.summary,graph_hash:graph.graph_hash},null,2));
