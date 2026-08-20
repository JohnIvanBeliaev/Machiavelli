(function(root,factory){
  var schema=typeof module==='object'&&module.exports?require('./objection-schema.js'):root.MachiavelliObjectionSchema;
  var api=factory(schema);
  if(typeof module==='object'&&module.exports)module.exports=api;
  else root.MachiavelliClaimChecker=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(schema){
  'use strict';
  var EPS=1e-6;
  function same(a,b){return typeof a==='number'&&typeof b==='number'?Math.abs(a-b)<=EPS:a===b;}
  function factList(bundle){return Object.keys(bundle.facts||{}).map(function(id){return bundle.facts[id];});}
  function findMetric(bundle,portfolio,metric){return factList(bundle).find(function(f){return f.type==='metric'&&f.subject===portfolio&&f.predicate===metric;});}
  function refsExist(bundle,refs){return (refs||[]).every(function(id){return !!bundle.facts[id];});}
  function checkAssertion(bundle,a){
    if(!refsExist(bundle,a.evidence_refs))return {ok:false,reason:'unknown evidence reference'};
    if(a.kind==='metric_comparison'){
      var left=findMetric(bundle,a.subject,a.metric); var right=findMetric(bundle,a.object,a.metric);
      if(!left||!right)return {ok:false,reason:'metric comparison operand missing'};
      var op=a.value; var ok=op==='>'?left.value>right.value:op==='<'?left.value<right.value:op==='='?same(left.value,right.value):false;
      return {ok:ok,reason:ok?'':'comparison is false in execution'};
    }
    if(a.kind==='selection'){
      var selection=factList(bundle).find(function(f){return f.type==='selection'&&f.subject===a.subject&&f.value===a.value;});
      return {ok:!!selection,reason:selection?'':'selection assertion is not recorded'};
    }
    if(a.kind==='feasibility'){
      var feas=factList(bundle).find(function(f){return f.type==='feasibility'&&f.subject===a.subject&&f.predicate==='admissible';});
      var expected=a.value==='admissible'||a.value===true;
      return {ok:!!feas&&feas.value===expected,reason:feas&&feas.value===expected?'':'feasibility assertion is false'};
    }
    if(a.kind==='constraint'){
      var constraint=factList(bundle).find(function(f){return f.type==='constraint'&&f.subject===a.subject&&f.predicate==='blocked_by'&&(f.value===a.object||f.label===a.value);});
      return {ok:!!constraint,reason:constraint?'':'constraint assertion is not recorded'};
    }
    return {ok:false,reason:'unsupported assertion kind'};
  }
  function quotedNumbers(text){
    var withoutFactIds=String(text).replace(/fact:[a-z0-9:_-]+/gi,' ');
    return (withoutFactIds.match(/-?\d+(?:\.\d+)?/g)||[]).map(Number);
  }
  function numberSupported(bundle,refs,value){
    return (refs||[]).some(function(id){
      var f=bundle.facts[id]; if(!f)return false;
      if(f.type==='metric'&&(same(f.value,value)||same(f.display_value,value)))return true;
      var textual=[f.label,typeof f.value==='string'?f.value:null].filter(Boolean).join(' ');
      return quotedNumbers(textual).some(function(n){return same(n,value);});
    });
  }
  function checkObjection(bundle,objection){
    var shape=schema.validateShape(objection); var reasons=[];
    var checks={schema_valid:shape.ok,identifier_validity:false,execution_scope:false,numerical_validity:false,relational_validity:false,consequentiality:false,action_validity:false};
    if(!shape.ok)reasons=reasons.concat(shape.errors);
    var portfolios=(bundle.entities&&bundle.entities.portfolios)||[];
    checks.identifier_validity=portfolios.indexOf(objection&&objection.speaker_portfolio)>=0&&portfolios.indexOf(objection&&objection.selected_portfolio)>=0&&refsExist(bundle,objection&&objection.evidence_refs);
    if(!checks.identifier_validity)reasons.push('speaker, selected portfolio, or evidence reference is outside the bundle');
    checks.execution_scope=checks.identifier_validity&&objection.selected_portfolio===bundle.selected_portfolio&&objection.speaker_portfolio===bundle.rejected_portfolio;
    if(!checks.execution_scope)reasons.push('speaker/selected portfolio does not match execution role');
    var nums=quotedNumbers(objection&&objection.natural_language_claim);
    checks.numerical_validity=nums.every(function(n){return numberSupported(bundle,objection.evidence_refs,n);});
    if(!checks.numerical_validity)reasons.push('natural-language claim contains an unsupported number');
    var assertionResults=(objection&&objection.assertions||[]).map(function(a){return checkAssertion(bundle,a);});
    checks.relational_validity=assertionResults.length>0&&assertionResults.every(function(x){return x.ok;});
    assertionResults.forEach(function(x){if(!x.ok)reasons.push(x.reason);});
    var consequential={advantage:['metric_comparison','selection'],hidden_tradeoff:['metric_comparison','feasibility','constraint'],constraint_consequence:['feasibility','constraint','selection'],sensitivity:['metric_comparison','selection'],value_conflict:['metric_comparison','selection']};
    checks.consequentiality=!!(objection&&consequential[objection.claim_type]&&(objection.assertions||[]).some(function(a){return consequential[objection.claim_type].indexOf(a.kind)>=0;}));
    if(!checks.consequentiality)reasons.push('assertions do not support the named claim type');
    checks.action_validity=!!(objection&&bundle.permitted_actions.indexOf(objection.requested_action)>=0);
    if(!checks.action_validity)reasons.push('requested action is not permitted');
    var ok=Object.keys(checks).every(function(key){return checks[key];});
    return {status:ok?'supported':(shape.ok?'unsupported':'underspecified'),checks:checks,reasons:Array.from(new Set(reasons))};
  }
  return {checkObjection:checkObjection,checkAssertion:checkAssertion};
});
