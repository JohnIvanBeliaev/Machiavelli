(function(root,factory){var api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.MachiavelliAgentTools=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
  'use strict';
  function create(deps){
    if(!deps||!deps.authorityGate||!deps.policy||!deps.context)throw new Error('agent tool dependencies are required');
    function gate(action){var result=deps.authorityGate.evaluate(action,deps.context,deps.policy);if(!result.allowed)return result;return null;}
    return {
      get_case_state:function(action){var blocked=gate(action);if(blocked)return blocked;return {status:'OK',case:deps.getCaseState()};},
      compare_alternatives:function(action){var blocked=gate(action);if(blocked)return blocked;return {status:'OK',comparison:deps.compareAlternatives(action.arguments)};},
      get_revision_policy:function(action){var blocked=gate(action);if(blocked)return blocked;return {status:'OK',revision_policy:JSON.parse(JSON.stringify(deps.policy.revision_policy))};},
      get_physical_baseline:function(action){var blocked=gate(action);if(blocked)return blocked;return {status:'OK',physical_baseline:deps.getPhysicalBaseline(action.arguments)};},
      validate_proposal:function(action){var checked=deps.authorityGate.evaluate(action,deps.context,deps.policy);return checked;},
      evaluate_revision:function(action){var checked=deps.authorityGate.evaluate(action,deps.context,deps.policy);if(!checked.allowed)return checked;var result=deps.evaluateRevision(checked.validatedProposal.resultingInterventions,action);if(!result||!result.verification||result.verification.oracle!=='PASS'||result.verification.trace!=='PASS')return {status:'VERIFICATION_FAILED',proposal_id:action.action_id,verification:result&&result.verification||null};return {status:'VERIFIED',proposal_id:action.action_id,execution_id:result.execution_id,engine_version:result.engine_version,configuration_hash:result.configuration_hash,verification:result.verification,authoritative_result:result.authoritative_result};},
      request_human_choice:function(action){var blocked=gate(action);if(blocked)return blocked;return {status:'HUMAN_HANDOFF_REQUIRED',handoff:deps.requestHumanChoice(action.arguments)};}
    };
  }
  return {create:create};
});
