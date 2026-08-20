(function(root){
  'use strict';
  function typedRecords(execution){return {execution:{executionId:execution.executionId,schemaVersion:execution.schemaVersion,configurationHash:execution.configurationHash,meta:execution.meta,outputs:execution.outputs},nodes:execution.nodes.map(function(node){return {executionId:execution.executionId,nodeId:node.id,nodeType:node.type,value:node.value,meta:node.meta};}),edges:execution.edges.map(function(edge,index){return {executionId:execution.executionId,edgeId:execution.executionId+':edge:'+index,sourceNodeId:edge.source,targetNodeId:edge.target,edgeType:edge.kind,meta:edge.meta};})};}
  function esc(value){return String(value).replace(/\\/g,'\\\\').replace(/"/g,'\\"').replace(/\n/g,'\\n');}
  function iri(value){return encodeURIComponent(String(value)).replace(/%/g,'_');}
  function literal(value){if(typeof value==='number'&&isFinite(value))return '"'+value+'"^^xsd:double';if(typeof value==='boolean')return '"'+value+'"^^xsd:boolean';return '"'+esc(value==null?'null':typeof value==='object'?JSON.stringify(value):value)+'"';}
  function rdf(execution){
    var base='urn:machiavelli:',lines=['@prefix mx: <'+base+'> .','@prefix xsd: <http://www.w3.org/2001/XMLSchema#> .','mx:execution_'+iri(execution.executionId)+' a mx:ModelExecution ; mx:configurationHash '+literal(execution.configurationHash)+' .'];
    execution.nodes.forEach(function(node){var subject='mx:node_'+iri(execution.executionId+'_'+node.id);lines.push(subject+' a mx:'+iri(node.type)+' ; mx:execution mx:execution_'+iri(execution.executionId)+' ; mx:nodeId '+literal(node.id)+' ; mx:value '+literal(node.value)+' .');});
    execution.edges.forEach(function(edge,index){lines.push('mx:edge_'+iri(execution.executionId+'_'+index)+' a mx:'+iri(edge.kind)+' ; mx:execution mx:execution_'+iri(execution.executionId)+' ; mx:source mx:node_'+iri(execution.executionId+'_'+edge.source)+' ; mx:target mx:node_'+iri(execution.executionId+'_'+edge.target)+' .');});
    return lines.join('\n')+'\n';
  }
  root.MachiavelliExecutionProjections={toTypedRecords:typedRecords,toRdfTurtle:rdf};
})(typeof window!=='undefined'?window:globalThis);
