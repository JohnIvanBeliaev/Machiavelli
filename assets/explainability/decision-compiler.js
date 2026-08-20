(function(root){
  'use strict';
  function compile(queryClass,payload){
    var allowed=['WHY_CURRENT_WINNER','WHY_NOT_ALTERNATIVE','WHAT_CHANGED','WHICH_INTERVENTIONS_CHANGED','WHAT_WOULD_FLIP_DECISION','WHICH_EVIDENCE_IS_CRITICAL','IS_CLAIM_SUPPORTED'];
    if(allowed.indexOf(queryClass)<0)throw new Error('unsupported decision query');
    return {schemaVersion:'decision-evidence-package-v0.1',queryClass:queryClass,authority:'compiled deterministic evidence; no numerical authority delegated to LLM',evidence:JSON.parse(JSON.stringify(payload)),permittedActions:['EXPLAIN','COMPARE','SUMMARIZE','ASK_FOR_CLARIFICATION','FLAG_MISSING_INFORMATION'],forbiddenActions:['CHANGE_SCORE','CHANGE_RANK','WAIVE_CONSTRAINT','INVENT_THRESHOLD']};
  }
  root.MachiavelliDecisionCompiler={compile:compile};
})(typeof window!=='undefined'?window:globalThis);
