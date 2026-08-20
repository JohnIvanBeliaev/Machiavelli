(function(root){
  'use strict';

  function equal(a,b){return JSON.stringify(a)===JSON.stringify(b);}
  function adjacency(execution){
    var map=new Map();
    (execution.edges||[]).forEach(function(edge){if(!map.has(edge.source))map.set(edge.source,[]);map.get(edge.source).push(edge.target);});
    return map;
  }
  function canReach(start,targets,graph){
    var pending=[start],seen=new Set();
    while(pending.length){var current=pending.pop();if(targets.has(current))return true;if(seen.has(current))continue;seen.add(current);(graph.get(current)||[]).forEach(function(next){pending.push(next);});}
    return false;
  }
  function flatten(value,prefix,out){
    out=out||{};prefix=prefix||'';
    if(value&&typeof value==='object'&&!Array.isArray(value)){Object.keys(value).forEach(function(key){flatten(value[key],prefix?prefix+'.'+key:key,out);});}
    else out[prefix]=value;
    return out;
  }
  function changedFields(a,b){
    var left=flatten(a||{}),right=flatten(b||{}),keys=new Set(Object.keys(left).concat(Object.keys(right)));
    return Array.from(keys).filter(function(key){return !equal(left[key],right[key]);}).map(function(key){return {id:key,before:left[key],after:right[key],delta:typeof left[key]==='number'&&typeof right[key]==='number'?right[key]-left[key]:null};});
  }
  function compare(before,after){
    if(!before||!after)throw new Error('two ModelExecution objects are required');
    if(before.meta.alternativeId!==after.meta.alternativeId)throw new Error('alternative binding mismatch');
    var beforeNodes=new Map((before.nodes||[]).map(function(node){return [node.id,node];}));
    var afterNodes=new Map((after.nodes||[]).map(function(node){return [node.id,node];}));
    var ids=new Set(Array.from(beforeNodes.keys()).concat(Array.from(afterNodes.keys())));
    var graph=adjacency(after),decisionTargets=new Set(['aggregate.mean','risk.score','risk.formal','rank.rank_mean','rank.rank_risk','rank.formalRisk']);
    var changedNodes=[];
    ids.forEach(function(id){
      var a=beforeNodes.get(id),b=afterNodes.get(id),av=a?a.value:undefined,bv=b?b.value:undefined;
      if(equal(av,bv))return;
      changedNodes.push({id:id,type:(b||a).type,before:av,after:bv,delta:typeof av==='number'&&typeof bv==='number'?bv-av:null,decisionConsequential:canReach(id,decisionTargets,graph)});
    });
    return {
      schemaVersion:'decision-diff-v0.1',
      beforeExecutionId:before.executionId,
      afterExecutionId:after.executionId,
      alternativeId:after.meta.alternativeId,
      changedInputs:changedFields(before.meta.inputSnapshot,after.meta.inputSnapshot),
      changedParameters:changedFields(before.meta.parameterSnapshot,after.meta.parameterSnapshot),
      changedNodes:changedNodes,
      decisionConsequential:changedNodes.filter(function(item){return item.decisionConsequential;}),
      changedButNonConsequential:changedNodes.filter(function(item){return !item.decisionConsequential;}),
      outputs:{before:before.outputs,after:after.outputs}
    };
  }
  function createDecisionRun(meta,scenarioData,executions){
    return {
      schemaVersion:'decision-run-v0.1',
      meta:JSON.parse(JSON.stringify(meta||{})),
      preferredSetRisk:(scenarioData.preferred_set_risk||[]).slice(),
      preferredSetMean:(scenarioData.preferred_set_mean||[]).slice(),
      winnerRisk:scenarioData.winner_risk,
      winnerMean:scenarioData.winner_mean,
      alternatives:(executions||[]).map(function(execution){return JSON.parse(JSON.stringify(execution));}),
      ranks:(scenarioData.table||[]).map(function(row){return {alternativeId:row.portfolio,rankMean:row.rank_mean,rankRisk:row.formal_rank_risk===null?null:row.rank_risk,mean:row._mean_full,risk:row.inadmissible?null:row._risk_full,feasibility:row.feasibility_label||'Admissible',inadmissible:!!row.inadmissible};})
    };
  }
  function sameSet(a,b){return a.length===b.length&&a.every(function(value){return b.indexOf(value)>-1;});}
  function compareDecisionRuns(before,after){
    var beforeByAlternative=new Map(before.alternatives.map(function(item){return [item.meta.alternativeId,item];}));
    var afterByAlternative=new Map(after.alternatives.map(function(item){return [item.meta.alternativeId,item];}));
    var alternativeDiffs={};
    afterByAlternative.forEach(function(execution,id){if(beforeByAlternative.has(id))alternativeDiffs[id]=compare(beforeByAlternative.get(id),execution);});
    var beforeRanks=new Map(before.ranks.map(function(item){return [item.alternativeId,item];}));
    var changedRanks=after.ranks.map(function(item){var previous=beforeRanks.get(item.alternativeId);return {alternativeId:item.alternativeId,beforeRankRisk:previous?previous.rankRisk:null,afterRankRisk:item.rankRisk,rankShift:previous?previous.rankRisk-item.rankRisk:null,beforeRisk:previous?previous.risk:null,afterRisk:item.risk,riskDelta:previous?item.risk-previous.risk:null,beforeFeasibility:previous?previous.feasibility:null,afterFeasibility:item.feasibility};}).filter(function(item){return item.beforeRankRisk!==item.afterRankRisk||item.beforeRisk!==item.afterRisk||item.beforeFeasibility!==item.afterFeasibility;});
    return {
      schemaVersion:'decision-run-diff-v0.1',
      beforeMeta:before.meta,afterMeta:after.meta,
      previousPreferredSetRisk:before.preferredSetRisk,
      newPreferredSetRisk:after.preferredSetRisk,
      preferredSetChanged:!sameSet(before.preferredSetRisk,after.preferredSetRisk),
      previousWinnerRisk:before.winnerRisk,newWinnerRisk:after.winnerRisk,
      winnerChanged:before.winnerRisk!==after.winnerRisk,
      previousWinnerMean:before.winnerMean,newWinnerMean:after.winnerMean,
      changedRanks:changedRanks,
      alternativeDiffs:alternativeDiffs
    };
  }
  root.MachiavelliExecutionCompare={compare:compare,createDecisionRun:createDecisionRun,compareDecisionRuns:compareDecisionRuns};
})(typeof window!=='undefined'?window:globalThis);
