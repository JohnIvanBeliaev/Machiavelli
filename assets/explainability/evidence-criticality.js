(function(root){
  'use strict';
  function classify(transitionResult){
    if(!transitionResult)return {status:'NOT_TESTABLE',reason:'No defensible admissible range or transition scan.'};
    if(!transitionResult.admissibleRangeDeclared)return {status:'NOT_TESTABLE',reason:'Transitions are exploratory until the scanned parameter range is declared admissible.',exploratoryTransitions:transitionResult.transitions.length};
    if(transitionResult.transitions.length)return {status:'DECISION_CRITICAL',nearestTransition:transitionResult.transitions.slice().sort(function(a,b){return Math.abs(a.delta)-Math.abs(b.delta);})[0]};
    var winners=new Set(transitionResult.samples.map(function(sample){return sample.winner;}));
    return winners.size>1?{status:'DECISION_CRITICAL'}:{status:'DECISION_INVARIANT',reason:'Preferred set did not change within the declared range.'};
  }
  root.MachiavelliEvidenceCriticality={classify:classify};
})(typeof window!=='undefined'?window:globalThis);
