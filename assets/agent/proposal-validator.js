(function(root,factory){var api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.MachiavelliProposalValidator=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
  'use strict';
  var FORBIDDEN_FIELDS=['score','rank','preferred_set','preferredSet','feasible','feasibility','physical_quantity','physicalQuantity','verified','verification_status'];
  function own(o,k){return Object.prototype.hasOwnProperty.call(o||{},k);}
  function error(code,path,message){return {code:code,path:path,message:message};}
  function scanForbidden(value,path,errors){
    if(!value||typeof value!=='object')return;
    Object.keys(value).forEach(function(k){var p=path?path+'.'+k:k;if(FORBIDDEN_FIELDS.indexOf(k)>-1)errors.push(error('FORBIDDEN_AUTHORITY_FIELD',p,'proposal may not assert authoritative result fields'));scanForbidden(value[k],p,errors);});
  }
  function validateRevision(proposal,context){
    var errors=[];context=context||{};scanForbidden(proposal,'proposal',errors);
    if(!proposal||proposal.type!=='PROPOSE_REVISION')errors.push(error('INVALID_PROPOSAL_TYPE','proposal.type','expected PROPOSE_REVISION'));
    if(!proposal||typeof proposal.parent_alternative_id!=='string')errors.push(error('MISSING_PARENT','proposal.parent_alternative_id','parent alternative is required'));
    var originals=(context.portfolios||{})[proposal&&proposal.parent_alternative_id];
    if(!Array.isArray(originals))errors.push(error('UNKNOWN_ALTERNATIVE','proposal.parent_alternative_id','parent alternative is outside the case scope'));
    var library=context.interventionLibrary||{},ops=proposal&&proposal.operations;
    if(!Array.isArray(ops)||!ops.length)errors.push(error('MISSING_OPERATIONS','proposal.operations','at least one operation is required'));
    var result=Array.isArray(originals)?originals.slice():[];
    (ops||[]).forEach(function(op,index){
      var p='proposal.operations['+index+']',type=op&&op.type;
      if(['KEEP','REMOVE','SWAP'].indexOf(type)<0){errors.push(error(type==='ADJUST'?'DISABLED_OPERATION':'UNKNOWN_OPERATION',p+'.type','operation is not enabled'));return;}
      if(type==='KEEP'||type==='REMOVE'){
        if(!library[op.intervention_id])errors.push(error('UNKNOWN_INTERVENTION',p+'.intervention_id','intervention is outside declared library'));
        if(result.indexOf(op.intervention_id)<0)errors.push(error('INTERVENTION_NOT_IN_PARENT',p+'.intervention_id','operation target is not active in parent'));
        if(type==='REMOVE')result=result.filter(function(x){return x!==op.intervention_id;});
      }
      if(type==='SWAP'){
        var removeId=op.remove_intervention_id||op.intervention_id,addId=op.add_intervention_id||op.replacement_intervention_id;
        if(result.indexOf(removeId)<0)errors.push(error('INTERVENTION_NOT_IN_PARENT',p+'.remove_intervention_id','swap removal is not active in parent'));
        if(!library[addId])errors.push(error('UNKNOWN_INTERVENTION',p+'.add_intervention_id','swap addition is outside declared library'));
        if(result.indexOf(addId)>-1)errors.push(error('DUPLICATE_INTERVENTION',p+'.add_intervention_id','swap addition is already active'));
        if(library[addId]&&Array.isArray(library[addId].allowedActions)&&library[addId].allowedActions.indexOf('ADD')<0)errors.push(error('ACTION_NOT_ALLOWED',p+'.add_intervention_id','intervention cannot be added'));
        result=result.filter(function(x){return x!==removeId;});if(library[addId]&&result.indexOf(addId)<0)result.push(addId);
      }
    });
    var max=context.maxBundleSize==null?4:context.maxBundleSize;
    if(result.length>max)errors.push(error('MAX_BUNDLE_SIZE','proposal.operations','resulting bundle exceeds '+max));
    return {valid:errors.length===0,status:errors.length?'AUTHORITY_VIOLATION':'VALID',errors:errors,resultingInterventions:errors.length?null:result};
  }
  return {FORBIDDEN_FIELDS:FORBIDDEN_FIELDS,validateRevision:validateRevision};
});
