(function(root){
  'use strict';
  function cell(value){var text=value==null?'':typeof value==='object'?JSON.stringify(value):String(value);return /[",\n]/.test(text)?'"'+text.replace(/"/g,'""')+'"':text;}
  function csv(rows){if(!rows.length)return '';var keys=Array.from(rows.reduce(function(set,row){Object.keys(row).forEach(function(key){set.add(key);});return set;},new Set()));return [keys.map(cell).join(',')].concat(rows.map(function(row){return keys.map(function(key){return cell(row[key]);}).join(',');})).join('\n')+'\n';}
  function bundle(decisionRun,runDiff,revision,transitions,evidence){
    return {
      'execution_summary.csv':csv(decisionRun.alternatives.map(function(execution){return {execution_id:execution.executionId,configuration_hash:execution.configurationHash,alternative_id:execution.meta.alternativeId,scenario_id:execution.meta.scenarioId,priority_profile_id:execution.meta.priorityProfileId,mean:execution.outputs.mean,risk:execution.outputs.risk,formal_rank_risk:execution.outputs.formalRankRisk,feasibility:execution.outputs.feasibility};})),
      'alternative_results.csv':csv(decisionRun.ranks),
      'contribution_decomposition.csv':csv(decisionRun.alternatives.flatMap(function(execution){return execution.nodes.filter(function(node){return node.type==='kpiContribution';}).map(function(node){return {execution_id:execution.executionId,alternative_id:execution.meta.alternativeId,node_id:node.id,kpi:node.meta.kpi,value:node.value};});})),
      'execution_diff.csv':csv(runDiff.changedRanks),
      'intervention_revision.csv':csv(revision?revision.items:[]),
      'decision_transitions.csv':csv((transitions||[]).flatMap(function(result){return result.transitions.map(function(item){return {parameter_id:item.parameterId,baseline_value:item.baselineValue,transition_value:item.transitionValue,delta:item.delta,normalized_distance:item.normalizedDistance,search_range:result.searchRange,range_authority:result.rangeAuthority,admissible_range_declared:result.admissibleRangeDeclared,from_preferred_set:item.fromPreferredSet,to_preferred_set:item.toPreferredSet,tolerance:item.tolerance};});})),
      'evidence_criticality.csv':csv(evidence||[])
    };
  }
  root.MachiavelliResearchExports={csv:csv,bundle:bundle};
})(typeof window!=='undefined'?window:globalThis);
