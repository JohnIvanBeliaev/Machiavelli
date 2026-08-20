(function(root){
  'use strict';
  function sameSet(a,b){return a.length===b.length&&a.every(function(value){return b.indexOf(value)>-1;});}
  function scan(options){
    var values=[],v;
    for(v=options.min;v<=options.max+options.step/2;v+=options.step)values.push(Math.min(options.max,+v.toFixed(10)));
    var samples=values.map(function(value){var result=options.evaluate(value);return {value:value,preferredSet:result.preferredSet.slice(),winner:result.winner,run:result.run};});
    var transitions=[];
    for(var i=1;i<samples.length;i++){
      if(sameSet(samples[i-1].preferredSet,samples[i].preferredSet))continue;
      var low=samples[i-1],high=samples[i],left=low.value,right=high.value,leftResult=low;
      while(right-left>options.tolerance){var mid=(left+right)/2,result=options.evaluate(mid),sample={value:mid,preferredSet:result.preferredSet.slice(),winner:result.winner,run:result.run};if(sameSet(sample.preferredSet,leftResult.preferredSet)){left=mid;leftResult=sample;}else right=mid;}
      var upperResult=options.evaluate(right);
      transitions.push({parameterId:options.parameterId,baselineValue:options.baselineValue,transitionValue:right,delta:right-options.baselineValue,normalizedDistance:Math.abs(right-options.baselineValue)/(options.max-options.min),fromPreferredSet:leftResult.preferredSet,toPreferredSet:upperResult.preferredSet,lowerExecutionRun:leftResult.run,upperExecutionRun:upperResult.run,tolerance:options.tolerance});
    }
    return {schemaVersion:'decision-transitions-v0.1',parameterId:options.parameterId,searchRange:[options.min,options.max],rangeAuthority:options.rangeAuthority||'EXPLORATORY_TECHNICAL_RANGE',admissibleRangeDeclared:options.admissibleRangeDeclared===true,baselineValue:options.baselineValue,samples:samples.map(function(item){return {value:item.value,preferredSet:item.preferredSet,winner:item.winner};}),transitions:transitions};
  }
  function frontier(results){
    var items=results.map(function(result){var nearest=result.transitions.slice().sort(function(a,b){return Math.abs(a.delta)-Math.abs(b.delta);})[0]||null;return {parameterId:result.parameterId,baselineValue:result.baselineValue,nearestTransition:nearest,canFlip:!!nearest};});
    return {schemaVersion:'revision-frontier-v0.1',items:items,nearestTransition:items.filter(function(item){return item.nearestTransition;}).sort(function(a,b){return a.nearestTransition.normalizedDistance-b.nearestTransition.normalizedDistance;})[0]||null,numberOfParametersAbleToFlipDecision:items.filter(function(item){return item.canFlip;}).length,numberOfParametersUnableToFlipDecision:items.filter(function(item){return !item.canFlip;}).length};
  }
  root.MachiavelliTransitionAnalysis={scan:scan,frontier:frontier};
})(typeof window!=='undefined'?window:globalThis);
