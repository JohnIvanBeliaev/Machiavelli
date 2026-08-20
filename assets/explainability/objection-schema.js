(function(root,factory){
  var api=factory();
  if(typeof module==='object'&&module.exports)module.exports=api;
  else root.MachiavelliObjectionSchema=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  'use strict';

  var CLAIM_TYPES=['advantage','hidden_tradeoff','constraint_consequence','sensitivity','value_conflict'];
  var ACTIONS=['expose_tradeoff','attach_dissent','request_counterfactual','no_action'];
  var ASSERTION_KINDS=['metric_comparison','selection','feasibility','constraint'];
  var METRICS=['mean','analytical_risk','constrained_risk','rank_mean','rank_risk','regret'];

  var JSON_SCHEMA={
    type:'object',additionalProperties:false,
    required:['speaker_portfolio','selected_portfolio','claim_type','natural_language_claim','evidence_refs','assertions','requested_action'],
    properties:{
      speaker_portfolio:{type:'string'},
      selected_portfolio:{type:'string'},
      claim_type:{type:'string',enum:CLAIM_TYPES},
      natural_language_claim:{type:'string',minLength:1},
      evidence_refs:{type:'array',minItems:1,items:{type:'string'}},
      assertions:{type:'array',minItems:1,items:{
        type:'object',additionalProperties:false,
        required:['kind','subject','predicate','object','metric','value','evidence_refs'],
        properties:{
          kind:{type:'string',enum:ASSERTION_KINDS},
          subject:{type:['string','null']},predicate:{type:'string'},object:{type:['string','null']},
          metric:{type:['string','null']},value:{type:['number','string','boolean','null']},
          evidence_refs:{type:'array',minItems:1,items:{type:'string'}}
        }
      }},
      requested_action:{type:'string',enum:ACTIONS}
    }
  };

  function validateShape(value){
    var errors=[];
    if(!value||typeof value!=='object'||Array.isArray(value))return {ok:false,errors:['objection must be an object']};
    ['speaker_portfolio','selected_portfolio','claim_type','natural_language_claim','requested_action'].forEach(function(key){
      if(typeof value[key]!=='string'||!value[key].trim())errors.push(key+' must be a non-empty string');
    });
    if(CLAIM_TYPES.indexOf(value.claim_type)<0)errors.push('unsupported claim_type');
    if(ACTIONS.indexOf(value.requested_action)<0)errors.push('unsupported requested_action');
    if(!Array.isArray(value.evidence_refs)||!value.evidence_refs.length)errors.push('evidence_refs must be non-empty');
    if(!Array.isArray(value.assertions)||!value.assertions.length)errors.push('assertions must be non-empty');
    (value.assertions||[]).forEach(function(a,i){
      if(!a||ASSERTION_KINDS.indexOf(a.kind)<0)errors.push('assertions['+i+'].kind is invalid');
      if(!a||!Array.isArray(a.evidence_refs)||!a.evidence_refs.length)errors.push('assertions['+i+'].evidence_refs must be non-empty');
    });
    return {ok:errors.length===0,errors:errors};
  }

  return {CLAIM_TYPES:CLAIM_TYPES,ACTIONS:ACTIONS,ASSERTION_KINDS:ASSERTION_KINDS,METRICS:METRICS,JSON_SCHEMA:JSON_SCHEMA,validateShape:validateShape};
});
