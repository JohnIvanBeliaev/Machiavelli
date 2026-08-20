(function(root){
  'use strict';
  function contributionTotal(execution,interventionId){
    var prefix='intervention.'+interventionId.replace(/\s+/g,'_').toLowerCase()+'.contribution.';
    return (execution.nodes||[]).filter(function(node){return node.id.indexOf(prefix)===0&&typeof node.value==='number';}).reduce(function(sum,node){return sum+node.value;},0);
  }
  function analyseInterventions(beforeRun,afterRun,runDiff,portfolios){
    var results=[];
    Object.keys(portfolios||{}).forEach(function(alternativeId){
      var before=beforeRun.alternatives.find(function(item){return item.meta.alternativeId===alternativeId;});
      var after=afterRun.alternatives.find(function(item){return item.meta.alternativeId===alternativeId;});
      if(!before||!after)return;
      var rankChange=(runDiff.changedRanks||[]).find(function(item){return item.alternativeId===alternativeId;});
      (portfolios[alternativeId]||[]).forEach(function(interventionId){
        var beforeContribution=contributionTotal(before,interventionId),afterContribution=contributionTotal(after,interventionId),delta=afterContribution-beforeContribution;
        var prefix='intervention.'+interventionId.replace(/\s+/g,'_').toLowerCase()+'.contribution.';
        var alternativeDiff=runDiff.alternativeDiffs[alternativeId],changedContribution=(alternativeDiff.changedNodes||[]).filter(function(item){return item.id.indexOf(prefix)===0;});
        var infeasible=rankChange&&rankChange.afterRankRisk===null;
        results.push({
          alternativeId:alternativeId,interventionId:interventionId,
          supportStatus:afterContribution<=0?'NO_RECORDED_SUPPORT':delta<0?'RETAIN_WEAKENED':'RETAIN',
          consequenceStatus:changedContribution.some(function(item){return item.decisionConsequential;})?'DECISION_SENSITIVE':'NON_CONSEQUENTIAL',
          feasibilityStatus:infeasible?'INFEASIBLE':'FEASIBLE',
          evidenceStatus:changedContribution.length||beforeContribution||afterContribution?'SUPPORTED':'INSUFFICIENT_EVIDENCE',
          beforeContribution:beforeContribution,afterContribution:afterContribution,delta:delta,
          note:'DECISION_CRITICAL is intentionally not assigned without an intervention-removal counterfactual.'
        });
      });
    });
    return {schemaVersion:'intervention-revision-v0.1',items:results};
  }
  root.MachiavelliRevisionAnalysis={analyseInterventions:analyseInterventions};
})(typeof window!=='undefined'?window:globalThis);
