(function(root,factory){
  var api=factory();
  if(typeof module==='object'&&module.exports)module.exports=api;
  else root.MachiavelliEvidenceView=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  'use strict';

  function slug(value){return String(value).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');}
  function finite(value){return Number.isFinite(+value)?+value:null;}
  function addFact(bundle,fact){bundle.facts[fact.id]=fact;}
  function metricFactId(portfolio,metric){return 'fact:portfolio:'+slug(portfolio)+':'+metric;}

  function buildEvidenceView(input){
    if(!input||!input.table||!input.table.length)throw new Error('table is required');
    var executionId=input.execution_id||['exec',input.subzone_code,input.preset_id,input.scenario_id,input.model_version||'current'].map(slug).join(':');
    var bundle={
      schema_version:'machiavelli.evidence-view.v1',execution_id:executionId,model_version:input.model_version||'current-app-js',
      subzone:{id:input.subzone_code,label:input.subzone_label||input.subzone_code},
      preset:{id:input.preset_id},scenario:{id:input.scenario_id},
      selected_portfolio:input.selected_portfolio,rejected_portfolio:input.rejected_portfolio,
      permitted_actions:['expose_tradeoff','attach_dissent','request_counterfactual','no_action'],
      entities:{portfolios:input.table.map(function(r){return r.portfolio;}),constraints:[]},facts:{},
      boundary:{map_only_entities_have_numerical_contribution_edges:false,formal_result_mutable_by_critic:false}
    };
    addFact(bundle,{id:'fact:execution:scope',type:'execution_scope',subject:executionId,predicate:'has_scope',value:{subzone:input.subzone_code,preset:input.preset_id,scenario:input.scenario_id}});
    addFact(bundle,{id:'fact:winner:mean',type:'selection',subject:input.winner_mean,predicate:'selected_by',value:'mean'});
    addFact(bundle,{id:'fact:winner:risk',type:'selection',subject:input.winner_risk,predicate:'selected_by',value:'risk'});
    input.table.forEach(function(row){
      var metrics={mean:finite(row._mean_full!=null?row._mean_full:row.mean),analytical_risk:finite(row._analytical_risk_full!=null?row._analytical_risk_full:(row.analytical_risk!=null?row.analytical_risk:row.risk)),constrained_risk:finite(row._risk_full!=null?row._risk_full:row.risk),rank_mean:finite(row.rank_mean),rank_risk:finite(row.formal_rank_risk===null?null:row.rank_risk),regret:finite(row._regret_full!=null?row._regret_full:row.mm_regret)};
      Object.keys(metrics).forEach(function(metric){if(metrics[metric]!==null)addFact(bundle,{id:metricFactId(row.portfolio,metric),type:'metric',subject:row.portfolio,predicate:metric,value:metrics[metric],display_value:Math.round(metrics[metric]*100)/100});});
      var admissible=!(row.inadmissible||row.formal_rank_risk===null);
      addFact(bundle,{id:'fact:portfolio:'+slug(row.portfolio)+':admissible',type:'feasibility',subject:row.portfolio,predicate:'admissible',value:admissible});
      var reasons=Array.isArray(row.feasibility_reasons)?row.feasibility_reasons:[];
      if(!reasons.length&&row.feasibility_label&&/^Blocked:/i.test(row.feasibility_label))reasons=String(row.feasibility_label).replace(/^Blocked:\s*/i,'').split(/;\s*/);
      reasons.forEach(function(reason,index){
        var constraint='constraint:'+slug(reason); if(bundle.entities.constraints.indexOf(constraint)<0)bundle.entities.constraints.push(constraint);
        addFact(bundle,{id:'fact:portfolio:'+slug(row.portfolio)+':constraint:'+index,type:'constraint',subject:row.portfolio,predicate:'blocked_by',value:constraint,label:reason});
      });
    });
    return bundle;
  }

  return {buildEvidenceView:buildEvidenceView,metricFactId:metricFactId,slug:slug};
});
