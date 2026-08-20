(function(root){
  'use strict';
  function compile(runDiff,revision,frontier,evidence){
    return {schemaVersion:'decision-impact-summary-v0.1',currentRecommendation:runDiff.newWinnerRisk,previousRecommendation:runDiff.previousWinnerRisk,preferredSetChanged:runDiff.preferredSetChanged,whatChanged:{before:runDiff.beforeMeta,after:runDiff.afterMeta},rankChanges:runDiff.changedRanks,interventionRevision:revision?revision.items:[],revisionFrontier:frontier||null,decisionCriticalEvidence:evidence||[],authority:{numerical:'authoritative engine executions',analysis:'deterministic comparison and perturbation rules',language:'none'}};
  }
  root.MachiavelliDecisionImpact={compile:compile};
})(typeof window!=='undefined'?window:globalThis);
