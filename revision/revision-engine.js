(function(root){
  'use strict';
  function slug(value){return String(value).toLowerCase().replace(/[^a-z0-9]+/g,'_').replace(/^_|_$/g,'');}
  function byId(xs,id){return (xs||[]).find(function(x){return x.alternativeId===id;});}
  function executionByAlternative(run,id){return (run.alternatives||[]).find(function(x){return x.meta.alternativeId===id;});}
  function contribution(execution,name){
    var prefix='intervention.'+String(name).replace(/\s+/g,'_').toLowerCase()+'.contribution.';
    return (execution&&execution.nodes||[]).filter(function(n){return n.id.indexOf(prefix)===0&&typeof n.value==='number';}).reduce(function(sum,n){return sum+n.value;},0);
  }
  function nodeMap(execution){
    var out={};(execution&&execution.nodes||[]).forEach(function(n){if(typeof n.value==='number')out[n.id]=n.value;});return out;
  }
  function marginDecomposition(originalRun,changedRun,alternativeA,alternativeB,tolerance){
    tolerance=tolerance==null?1e-8:tolerance;
    var a0=executionByAlternative(originalRun,alternativeA),b0=executionByAlternative(originalRun,alternativeB);
    var a1=executionByAlternative(changedRun,alternativeA),b1=executionByAlternative(changedRun,alternativeB);
    if(!a0||!b0||!a1||!b1)throw new Error('margin decomposition alternatives missing');
    var maps=[nodeMap(a0),nodeMap(b0),nodeMap(a1),nodeMap(b1)],ids={};maps.forEach(function(m){Object.keys(m).forEach(function(id){ids[id]=true;});});
    var include=/^(intervention\..+\.weightedContribution\.|aggregate\.(coreScore|auxScore|auxShift|mean)$|risk\.(p05|lowerTail|lockIn|score|formal)$|feasibility\.)/;
    var terms=Object.keys(ids).filter(function(id){return include.test(id)&&maps.every(function(m){return typeof m[id]==='number';});}).map(function(id){
      var marginBefore=maps[0][id]-maps[1][id],marginAfter=maps[2][id]-maps[3][id];
      return {nodeId:id,aBefore:maps[0][id],bBefore:maps[1][id],aAfter:maps[2][id],bAfter:maps[3][id],marginBefore:marginBefore,marginAfter:marginAfter,deltaMargin:marginAfter-marginBefore};
    }).filter(function(x){return Math.abs(x.deltaMargin)>tolerance;});
    var risk=function(m){return typeof m['risk.formal']==='number'?m['risk.formal']:m['risk.score'];};
    var before=risk(maps[0])-risk(maps[1]),after=risk(maps[2])-risk(maps[3]),delta=after-before;
    var riskTerm=terms.find(function(x){return x.nodeId==='risk.formal';})||terms.find(function(x){return x.nodeId==='risk.score';});
    return {schemaVersion:'margin-decomposition-v0.1',alternativeA:alternativeA,alternativeB:alternativeB,marginBefore:before,marginAfter:after,deltaMargin:delta,terms:terms,reconciliation:{authoritativeNode:riskTerm&&riskTerm.nodeId||null,reconstructedDelta:riskTerm?riskTerm.deltaMargin:null,residual:riskTerm?delta-riskTerm.deltaMargin:null,tolerance:tolerance,valid:!!riskTerm&&Math.abs(delta-riskTerm.deltaMargin)<=tolerance}};
  }
  function diagnoseAlternativeUnderState(originalRun,changedRun,alternativeId,portfolios){
    var before=byId(originalRun.ranks,alternativeId),after=byId(changedRun.ranks,alternativeId);
    var beforeExec=executionByAlternative(originalRun,alternativeId),afterExec=executionByAlternative(changedRun,alternativeId);
    if(!before||!after||!beforeExec||!afterExec)throw new Error('alternative missing from executions');
    var diff=root.MachiavelliExecutionCompare.compare(beforeExec,afterExec);
    var decisionNodes=diff.changedNodes.filter(function(n){return n.decisionConsequential;});
    var statuses=(portfolios[alternativeId]||[]).map(function(name){
      var a=contribution(beforeExec,name),b=contribution(afterExec,name),delta=b-a;
      var evidence=(beforeExec.nodes||[]).some(function(n){return n.id.indexOf('intervention.'+name.replace(/\s+/g,'_').toLowerCase()+'.')===0;});
      var status=!evidence?'INSUFFICIENT_EVIDENCE':after.inadmissible?'BLOCKED':(b<a-1e-9?'RETAIN_WEAKENED':'RETAIN');
      var prefix='intervention.'+name.replace(/\s+/g,'_').toLowerCase()+'.weightedContribution.';
      var weightedDelta=decisionNodes.filter(function(n){return n.id.indexOf(prefix)===0;}).reduce(function(sum,n){return sum+n.delta;},0);
      var role=!evidence?'INSUFFICIENT_EVIDENCE':after.inadmissible?'FEASIBILITY_CRITICAL':weightedDelta>1e-9?'SUPPORT_STRENGTHENED':weightedDelta<-1e-9?'SUPPORT_WEAKENED':decisionNodes.some(function(n){return n.id.indexOf(prefix)===0;})?'MARGIN_CRITICAL':'NON_DECISIVE';
      return {interventionId:name,structuralStatus:after.inadmissible?'BLOCKED':'KEPT',decisionRole:role,alternativeFeasibility:after.inadmissible?'INFEASIBLE':'FEASIBLE',weightedContributionShift:weightedDelta,contributionBefore:a,contributionAfter:b,contributionDelta:delta};
    });
    return {schemaVersion:'revision-diagnosis-v0.1',originalAlternative:alternativeId,stateFrom:originalRun.meta,stateTo:changedRun.meta,preferredBefore:originalRun.preferredSetRisk,preferredAfter:changedRun.preferredSetRisk,preferredSetChanged:JSON.stringify(originalRun.preferredSetRisk)!==JSON.stringify(changedRun.preferredSetRisk),alternativeFeasibleBefore:!before.inadmissible,alternativeFeasibleAfter:!after.inadmissible,scoreBefore:before.risk,scoreAfter:after.risk,rankBefore:before.rankRisk,rankAfter:after.rankRisk,changedDecisionDrivers:decisionNodes.map(function(n){return {nodeId:n.id,before:n.before,after:n.after,delta:n.delta};}),interventionStatuses:statuses,implicatedExecutionPaths:decisionNodes.map(function(n){return n.id;})};
  }
  function operation(type,name){return {operatorId:type+'__'+slug(name),type:type,interventionId:name,parameterId:null,oldValue:type==='REMOVE'?'active':null,newValue:type==='ADD'?'active':null,authority:'DECLARED_EXISTING_INTERVENTION_LIBRARY',allowedRange:null,reason:type==='REMOVE'?'bounded removal':'bounded addition'};}
  function swapOperation(removeName,addName){return {operatorId:'SWAP__'+slug(removeName)+'__'+slug(addName),type:'SWAP',removeInterventionId:removeName,addInterventionId:addName,authority:'DECLARED_EXISTING_INTERVENTION_LIBRARY',reason:'bounded fixed-size local substitution'};}
  function generateRevisionCandidates(originalAlternative,diagnosis,policy,manifest){
    var original=originalAlternative.interventions.map(function(x){return x.displayName;});
    var candidates=[],seq=0;
    function add(ops,names){seq++;candidates.push({schemaVersion:'revision-candidate-v0.1',candidateId:slug(originalAlternative.alternativeId)+'__R'+String(seq).padStart(2,'0'),parentAlternativeId:originalAlternative.alternativeId,operations:ops,interventions:names,revisionDepth:ops.length,manifestAuthority:'DECLARED_LOCAL_NEIGHBOURHOOD'});}
    add([],original.slice());
    original.forEach(function(name){var audit=manifest.interventionLibrary[name];if(audit&&audit.allowedActions.indexOf('REMOVE')>-1)add([operation('REMOVE',name)],original.filter(function(x){return x!==name;}));});
    var additions=Object.keys(manifest.interventionLibrary).filter(function(name){var audit=manifest.interventionLibrary[name];return original.indexOf(name)<0&&audit.allowedActions.indexOf('ADD')>-1;});
    var maxBundle=policy.maxBundleSize==null?4:policy.maxBundleSize;
    if(original.length<maxBundle)additions.forEach(function(name){add([operation('ADD',name)],original.concat([name]));});
    if(policy.enableSwap!==false)original.forEach(function(removeName){var removeAudit=manifest.interventionLibrary[removeName];if(!removeAudit||removeAudit.allowedActions.indexOf('REMOVE')<0)return;additions.forEach(function(addName){add([swapOperation(removeName,addName)],original.filter(function(x){return x!==removeName;}).concat([addName]));});});
    return candidates.filter(function(c){return c.revisionDepth<=(policy.maxRevisionOperations==null?1:policy.maxRevisionOperations);});
  }
  function revisionDistance(candidate,policy){
    var counts={nRemoved:0,nAdded:0,nModified:0,normalisedParameterChange:0};
    var swaps=0;candidate.operations.forEach(function(op){if(op.type==='REMOVE')counts.nRemoved++;else if(op.type==='ADD')counts.nAdded++;else if(op.type==='ADJUST')counts.nModified++;else if(op.type==='SWAP'){counts.nRemoved++;counts.nAdded++;swaps++;}});
    return Object.assign(counts,{nSwapped:swaps,revisionDistance:counts.nRemoved*(policy.wRemove||1)+counts.nAdded*(policy.wAdd||1)+counts.nModified*(policy.wModify||1)-swaps*((policy.wRemove||1)+(policy.wAdd||1)-(policy.wSwap||1))});
  }
  root.MachiavelliDesignRevision={diagnoseAlternativeUnderState:diagnoseAlternativeUnderState,marginDecomposition:marginDecomposition,generateRevisionCandidates:generateRevisionCandidates,revisionDistance:revisionDistance};
})(typeof window!=='undefined'?window:globalThis);
