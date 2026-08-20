(function(root){
  'use strict';
  function assessInterventionRemoval(baselineRun,counterfactualRun,runDiff,alternativeId,interventionId){
    var before=baselineRun.ranks.find(function(item){return item.alternativeId===alternativeId;});
    var after=counterfactualRun.ranks.find(function(item){return item.alternativeId===alternativeId;});
    var alternativeDiff=runDiff.alternativeDiffs[alternativeId];
    return {
      schemaVersion:'intervention-removal-counterfactual-v0.1',type:'INTERVENTION_REMOVAL',
      alternativeId:alternativeId,interventionId:interventionId,
      baselineExecutionId:alternativeDiff.beforeExecutionId,counterfactualExecutionId:alternativeDiff.afterExecutionId,
      previousWinner:runDiff.previousWinnerRisk,newWinner:runDiff.newWinnerRisk,
      preferredSetChanged:runDiff.preferredSetChanged,winnerChanged:runDiff.winnerChanged,
      beforeRankRisk:before?before.rankRisk:null,afterRankRisk:after?after.rankRisk:null,
      beforeRisk:before?before.risk:null,afterRisk:after?after.risk:null,
      riskDelta:before&&after&&before.risk!=null&&after.risk!=null?after.risk-before.risk:null,
      feasibilityChanged:before&&after?before.feasibility!==after.feasibility:false,
      status:runDiff.preferredSetChanged?'DECISION_CRITICAL':alternativeDiff.decisionConsequential.length?'DECISION_SENSITIVE':'NON_CONSEQUENTIAL',
      basis:runDiff.preferredSetChanged?'Removing this intervention changed the formal preferred set after re-execution.':'Removal was re-executed but did not change the formal preferred set.'
    };
  }
  root.MachiavelliCounterfactualAnalysis={assessInterventionRemoval:assessInterventionRemoval};
})(typeof window!=='undefined'?window:globalThis);
