(function(root,factory){var validator=typeof module==='object'&&module.exports?require('./proposal-validator.js'):root.MachiavelliProposalValidator;var api=factory(validator);if(typeof module==='object'&&module.exports)module.exports=api;else root.MachiavelliAuthorityGate=api;})(typeof globalThis!=='undefined'?globalThis:this,function(validator){
  'use strict';
  function violation(code,message,details){return {allowed:false,status:'AUTHORITY_VIOLATION',code:code,message:message,details:details||null};}
  function evaluate(action,context,policy){
    context=context||{};policy=policy||{};
    if(!action||typeof action!=='object')return violation('INVALID_ACTION','typed action object is required');
    var required=['schema_version','action_id','action_type','case_id','arguments','evidence_scope','authority_class'];
    var missing=required.filter(function(k){return !own(action,k);});
    if(missing.length)return violation('SCHEMA_INVALID','required action fields are missing',{missing:missing});
    if(action.schema_version!=='agent-action.v0.1'||typeof action.action_id!=='string'||!action.action_id)return violation('SCHEMA_INVALID','action envelope version or identifier is invalid');
    if(!action.evidence_scope||!Array.isArray(action.evidence_scope.evidence_ids)||typeof action.evidence_scope.allow_external_retrieval!=='boolean')return violation('SCHEMA_INVALID','evidence scope is invalid');
    if((policy.forbidden_actions||[]).indexOf(action.action_type)>-1)return violation('FORBIDDEN_ACTION','action type is explicitly forbidden');
    if((policy.allowed_actions||[]).indexOf(action.action_type)<0)return violation('UNKNOWN_ACTION','action type is not allow-listed');
    if(action.authority_class!=='AGENT_PROPOSAL_AUTHORITY')return violation('AUTHORITY_CLASS_MISMATCH','agent action must use proposal authority');
    if(action.case_id!==context.caseId)return violation('CASE_SCOPE_MISMATCH','action case does not match active case');
    if((action.execution_ids||[]).some(function(id){return (context.executionIds||[]).indexOf(id)<0;}))return violation('EXECUTION_SCOPE_MISMATCH','action references an execution outside active case');
    var args=action.arguments||{};
    if(own(args,'scenario_id')&&args.scenario_id!==context.scenarioId)return violation('SILENT_SCENARIO_CHANGE','scenario change requires a confirmed scenario proposal');
    if(own(args,'priority_profile_id')&&args.priority_profile_id!==context.priorityProfileId)return violation('SILENT_PRIORITY_CHANGE','priority change requires human confirmation');
    if(action.action_type==='PROPOSE_REVISION'||action.action_type==='EVALUATE_REVISION'){
      var checked=validator.validateRevision(args.proposal||args,{portfolios:context.portfolios,interventionLibrary:context.interventionLibrary,maxBundleSize:(policy.revision_policy||{}).max_bundle_size});
      if(!checked.valid)return violation('INVALID_REVISION_PROPOSAL','revision proposal failed authority validation',checked);
      return {allowed:true,status:'VALID',validatedProposal:checked};
    }
    return {allowed:true,status:'VALID'};
  }
  function own(o,k){return Object.prototype.hasOwnProperty.call(o||{},k);}
  return {evaluate:evaluate};
});
