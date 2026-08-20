(function(root){
  'use strict';
  function compare(executionA,executionB){
    var a=new Map(executionA.nodes.map(function(node){return [node.id,node];})),b=new Map(executionB.nodes.map(function(node){return [node.id,node];}));
    var ids=new Set(Array.from(a.keys()).concat(Array.from(b.keys()))),deltas=[];
    ids.forEach(function(id){var left=a.get(id),right=b.get(id),av=left&&typeof left.value==='number'?left.value:null,bv=right&&typeof right.value==='number'?right.value:null;if(av==null||bv==null||av===bv)return;deltas.push({nodeId:id,type:(left||right).type,alternativeA:executionA.meta.alternativeId,valueA:av,alternativeB:executionB.meta.alternativeId,valueB:bv,deltaAminusB:av-bv});});
    var output=function(execution,key){return execution.outputs&&execution.outputs[key]!=null?execution.outputs[key]:null;};
    return {schemaVersion:'pairwise-decomposition-v0.1',executionId:executionA.executionId,alternativeA:executionA.meta.alternativeId,alternativeB:executionB.meta.alternativeId,numericalNodeDeltas:deltas,contributionDeltas:deltas.filter(function(item){return item.type==='kpiContribution';}),penaltyDeltas:deltas.filter(function(item){return item.type==='penalty'||item.type==='constraint';}),outputs:{meanDifference:output(executionA,'mean')-output(executionB,'mean'),riskDifference:output(executionA,'risk')-output(executionB,'risk'),rankA:output(executionA,'formalRankRisk'),rankB:output(executionB,'formalRankRisk')},reconciliation:{mode:'operation-aware',note:'Additive contribution deltas are reported at their executed nodes; non-linear aggregate, clamp, proxy, penalty and feasibility deltas remain explicit and are not silently redistributed.'}};
  }
  root.MachiavelliPairwiseDecomposition={compare:compare};
})(typeof window!=='undefined'?window:globalThis);
