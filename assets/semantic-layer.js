(function(global){
  'use strict';

  var VERSION='0.1.0';

  var DATASETS={
    'dataset:ura-subzones':{label:'URA subzone boundaries',domain:'urban representation',owner:'URA'},
    'dataset:bca-bebr-2024':{label:'BCA BEBR 2024 building energy',domain:'buildings',owner:'BCA'},
    'dataset:ema-grid-2024':{label:'EMA 2024 grid emissions factor',domain:'energy',owner:'EMA'},
    'dataset:ura-master-plan-2019':{label:'URA Master Plan land use and GPR',domain:'planning regulation',owner:'URA'},
    'dataset:nparks-green':{label:'NParks parks and nature reserves',domain:'green context',owner:'NParks'},
    'dataset:osm-green':{label:'OpenStreetMap green features',domain:'green context',owner:'OSM contributors'},
    'dataset:trees-sg':{label:'Trees.sg tree inventory',domain:'urban forestry',owner:'NParks'},
    'dataset:gee-lst-ndvi':{label:'Subzone LST and NDVI layer',domain:'environmental observation',owner:'derived open-data layer'},
    'dataset:lta-mrt':{label:'LTA MRT station exits',domain:'mobility',owner:'LTA'},
    'dataset:chas-clinics':{label:'CHAS clinic locations',domain:'services',owner:'MOH/CHAS'},
    'dataset:hdb-blocks':{label:'HDB block context',domain:'housing',owner:'HDB'},
    'dataset:ses-electricity-2024':{label:'SES 2024 household electricity',domain:'residential energy',owner:'Singapore Energy Statistics'},
    'dataset:bca-green-mark':{label:'BCA Green Mark buildings',domain:'building readiness',owner:'BCA'},
    'dataset:market-pressure':{label:'Resale market pressure proxy',domain:'market context',owner:'derived proxy'}
  };

  var OBJECTIVES={
    energy:{label:'Energy performance'},
    carbon:{label:'Operational carbon'},
    heat:{label:'Thermal resilience'},
    green:{label:'Green capacity'},
    access:{label:'Accessible services and mobility'},
    density:{label:'Development intensity suitability'},
    equity:{label:'Distributional and service equity'},
    economy:{label:'Economic and implementation context'}
  };

  var KPI_DEFINITIONS={
    eui:{label:'Energy use intensity',unit:'kWh/m2/yr',role:'core',status:'observed/derived',objective:'energy',sources:['dataset:bca-bebr-2024'],limitation:'Coverage and reference-year differences across disclosed buildings.'},
    carbon:{label:'Carbon intensity',unit:'kgCO2e/m2/yr',role:'core',status:'derived',objective:'carbon',sources:['dataset:bca-bebr-2024','dataset:ema-grid-2024'],limitation:'Depends on the selected grid emissions factor.'},
    heat:{label:'Urban heat risk',unit:'degC proxy',role:'core',status:'modelled/proxy',objective:'heat',sources:['dataset:ura-master-plan-2019','dataset:nparks-green','dataset:osm-green','dataset:trees-sg','dataset:gee-lst-ndvi','dataset:hdb-blocks'],limitation:'Composite exposure proxy, not a probabilistic heat forecast.'},
    green:{label:'Green context',unit:'context score',role:'context',status:'observed/derived',objective:'green',sources:['dataset:nparks-green','dataset:osm-green','dataset:trees-sg','dataset:gee-lst-ndvi'],limitation:'Mapped green and tree context do not directly measure ecological quality.'},
    access:{label:'Accessibility',unit:'0-1',role:'core',status:'observed/derived',objective:'access',sources:['dataset:lta-mrt'],limitation:'Proximity does not represent service quality, capacity or universal access.'},
    density:{label:'Density / development intensity',unit:'0-1',role:'context',status:'derived',objective:'density',sources:['dataset:ura-master-plan-2019','dataset:hdb-blocks'],limitation:'Planning intensity is a suitability context, not an intrinsic benefit.'},
    equity:{label:'Equity / service access',unit:'0-1',role:'context',status:'composite proxy',objective:'equity',sources:['dataset:chas-clinics','dataset:lta-mrt','dataset:nparks-green','dataset:osm-green','dataset:trees-sg','dataset:hdb-blocks','dataset:ses-electricity-2024'],limitation:'Composite access and exposure proxy; income, affordability and displacement are not directly observed.'},
    economy:{label:'Economic performance context',unit:'0-1',role:'context',status:'contextual proxy',objective:'economy',sources:['dataset:ura-master-plan-2019','dataset:bca-green-mark','dataset:bca-bebr-2024','dataset:market-pressure'],limitation:'Implementation context proxy, not measured district productivity or welfare.'}
  };

  function slug(value){
    return String(value==null?'':value).trim().toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
  }

  function finite(value){
    var n=+value;
    return isFinite(n)?n:null;
  }

  function addNode(graph,node){
    if(!node||!node.id||graph._nodeIds[node.id])return;
    graph._nodeIds[node.id]=true;
    graph.nodes.push(node);
  }

  function addEdge(graph,subject,predicate,object,properties){
    if(!subject||!predicate||!object)return;
    var key=subject+'|'+predicate+'|'+object+'|'+JSON.stringify(properties||{});
    if(graph._edgeIds[key])return;
    graph._edgeIds[key]=true;
    graph.edges.push({subject:subject,predicate:predicate,object:object,properties:properties||{}});
  }

  function availableSources(kpi,context){
    var def=KPI_DEFINITIONS[kpi];
    var summary=context.summary||{};
    var spatial=context.spatial||{};
    var ext=spatial.external||{};
    return def.sources.filter(function(id){
      if(id==='dataset:gee-lst-ndvi')return finite(ext.lst_mean_c)!==null||finite(ext.ndvi_mean)!==null;
      if(id==='dataset:hdb-blocks')return (summary.hdb_building_count||0)>0||finite(ext.hdb_mean_max_floor)!==null;
      if(id==='dataset:ses-electricity-2024')return finite(summary.ses_electricity_kwh_month)!==null;
      if(id==='dataset:bca-green-mark')return (summary.green_mark_count||0)>0;
      if(id==='dataset:trees-sg')return (summary.tree_count||0)>0;
      return true;
    });
  }

  function scenarioTargets(meta){
    var targets={};
    Object.keys(meta&&meta.kpi_boost||{}).forEach(function(key){targets[key]='score multiplier '+meta.kpi_boost[key];});
    Object.keys(meta&&meta.weight_override||{}).forEach(function(key){
      targets[key]=(targets[key]?targets[key]+'; ':'')+'priority override '+meta.weight_override[key];
    });
    if(meta&&meta.heat_add)targets.heat=(targets.heat?targets.heat+'; ':'')+'heat stress +'+meta.heat_add;
    return targets;
  }

  function scenarioChanges(meta){
    var changes=[];
    if(meta&&meta.heat_add)changes.push('heat_add='+meta.heat_add);
    if(meta&&meta.score_multiplier!=null)changes.push('score_multiplier='+meta.score_multiplier);
    if(meta&&meta.uncertainty_add!=null)changes.push('downside_allowance_add='+meta.uncertainty_add);
    if(meta&&meta.lock_penalty_multiplier!=null)changes.push('lock_penalty_multiplier='+meta.lock_penalty_multiplier);
    if(meta&&meta.kpi_boost)changes.push('kpi_boost');
    if(meta&&meta.weight_override)changes.push('priority_override');
    return changes;
  }

  function buildDecisionSubgraph(input){
    var context=input.context||{};
    var summary=context.summary||{};
    var subzoneCode=summary.code||input.district;
    var subzoneLabel=summary.subzone||input.district;
    var planningArea=summary.planning_area||(context.spatial&&context.spatial.planning_area)||'Unknown planning area';
    var scenarioId='scenario:'+slug(input.scenario.id);
    var presetId='preset:'+slug(input.preset.id);
    var subzoneId='urban-object:subzone:'+slug(subzoneCode);
    var planningAreaId='urban-object:planning-area:'+slug(planningArea);
    var decisionId='decision:'+slug(subzoneCode)+':'+slug(input.scenario.id)+':'+slug(input.preset.id);
    var recommendationId=decisionId+':recommendation';
    var graph={
      schema_version:VERSION,
      scope:{task:'portfolio comparison',decision_id:decisionId,urban_object_id:subzoneId,scenario_id:scenarioId,preset_id:presetId},
      nodes:[],
      edges:[],
      traces:{},
      preferred_set:(input.decision.preferred_set||[]).slice(),
      rejected_alternatives:[],
      shared_identifiers:{subzone_code:subzoneCode,planning_area:planningArea,scenario:input.scenario.id,preset:input.preset.id},
      _nodeIds:{},
      _edgeIds:{}
    };

    addNode(graph,{id:subzoneId,type:'urban_object_instance',label:subzoneLabel,properties:{class:'URA subzone',code:subzoneCode,building_count:summary.building_count||context.eui_n||0}});
    addNode(graph,{id:planningAreaId,type:'urban_object_instance',label:planningArea,properties:{class:'planning area'}});
    addEdge(graph,subzoneId,'located_in',planningAreaId);
    if(summary.dominant_zoning){
      var zoningId='classification:zoning:'+slug(summary.dominant_zoning);
      addNode(graph,{id:zoningId,type:'regulatory_classification',label:summary.dominant_zoning,properties:{scheme:'URA Master Plan land use'}});
      addEdge(graph,subzoneId,'classified_as',zoningId);
      addNode(graph,{id:'dataset:ura-master-plan-2019',type:'evidence_dataset',label:DATASETS['dataset:ura-master-plan-2019'].label,properties:{domain:DATASETS['dataset:ura-master-plan-2019'].domain,owner:DATASETS['dataset:ura-master-plan-2019'].owner,managed_independently:true}});
      addEdge(graph,'dataset:ura-master-plan-2019','defines',zoningId,{join_key:'subzone_code'});
    }
    if(summary.dominant_typology){
      var typologyId='classification:building-typology:'+slug(summary.dominant_typology);
      addNode(graph,{id:typologyId,type:'urban_classification',label:summary.dominant_typology,properties:{scheme:'BCA-linked dominant building typology'}});
      addEdge(graph,subzoneId,'classified_as',typologyId);
      addNode(graph,{id:'dataset:bca-bebr-2024',type:'evidence_dataset',label:DATASETS['dataset:bca-bebr-2024'].label,properties:{domain:DATASETS['dataset:bca-bebr-2024'].domain,owner:DATASETS['dataset:bca-bebr-2024'].owner,managed_independently:true}});
      addEdge(graph,'dataset:bca-bebr-2024','supports',typologyId,{join_key:'subzone_code'});
    }
    addNode(graph,{id:scenarioId,type:'scenario_configuration',label:input.scenario.label,properties:{source:input.scenario.meta.source_short||'',changes:scenarioChanges(input.scenario.meta),note:input.scenario.meta.note||''}});
    addNode(graph,{id:presetId,type:'priority_preset',label:input.preset.id,properties:{weights:input.preset.weights,normative:true}});
    addNode(graph,{id:decisionId,type:'decision_problem_instance',label:'Portfolio comparison for '+subzoneLabel,properties:{formal_rule:'risk-aware ranking after downside, lock-in and feasibility'}});
    addEdge(graph,decisionId,'about',subzoneId);
    addEdge(graph,decisionId,'evaluated_under',scenarioId);
    addEdge(graph,decisionId,'weighted_by',presetId);
    if(input.decision.feasibility_rules){
      var constraintId='constraint:'+slug(input.scenario.id)+':feasibility';
      addNode(graph,{id:constraintId,type:'formal_constraint',label:input.decision.feasibility_rules.label||'Feasibility constraint',properties:{rule:input.decision.feasibility_rules.summary||''}});
      addEdge(graph,scenarioId,'imposes',constraintId);
      addEdge(graph,decisionId,'constrained_by',constraintId);
    }

    var targets=scenarioTargets(input.scenario.meta);
    Object.keys(KPI_DEFINITIONS).forEach(function(kpi){
      var def=KPI_DEFINITIONS[kpi];
      var objectiveId='objective:'+def.objective;
      var kpiId='indicator:'+kpi;
      var observationId='observation:'+slug(subzoneCode)+':'+kpi;
      var sources=availableSources(kpi,context);
      var value=context.kpis?context.kpis[kpi]:null;
      var quality=context.data_quality?context.data_quality[kpi]:null;
      addNode(graph,{id:objectiveId,type:'planning_objective',label:OBJECTIVES[def.objective].label,properties:{}});
      addNode(graph,{id:kpiId,type:'indicator_definition',label:def.label,properties:{unit:def.unit,direction:(input.kpiDirections&&input.kpiDirections[kpi])||null,analytical_role:def.role,evidence_status:def.status,principal_limitation:def.limitation}});
      addNode(graph,{id:observationId,type:'indicator_observation',label:def.label+' in '+subzoneLabel,properties:{value:value,unit:def.unit,quality:quality,evidence_status:def.status}});
      addEdge(graph,kpiId,'operationalises',objectiveId);
      addEdge(graph,observationId,'instance_of',kpiId);
      addEdge(graph,observationId,'about',subzoneId);
      addEdge(graph,observationId,'informs',decisionId,{role:def.role});
      addEdge(graph,presetId,'weights',kpiId,{effective_weight:input.preset.weights[kpi]});
      if(targets[kpi])addEdge(graph,scenarioId,'modifies',kpiId,{change:targets[kpi]});
      sources.forEach(function(sourceId){
        addNode(graph,{id:sourceId,type:'evidence_dataset',label:DATASETS[sourceId].label,properties:{domain:DATASETS[sourceId].domain,owner:DATASETS[sourceId].owner,managed_independently:true}});
        addEdge(graph,sourceId,'supports',observationId,{join_key:'subzone_code'});
      });
      graph.traces[kpi]={
        indicator_id:kpiId,
        observation_id:observationId,
        label:def.label,
        value:value,
        unit:def.unit,
        role:def.role,
        evidence_status:def.status,
        quality:quality,
        source_ids:sources,
        source_labels:sources.map(function(id){return DATASETS[id].label;}),
        objective:OBJECTIVES[def.objective].label,
        limitation:def.limitation
      };
    });

    var solutionInstances={};
    (input.table||[]).forEach(function(row){
      var portfolioSlug=slug(row.portfolio);
      var portfolioTypeId='portfolio-type:'+portfolioSlug;
      var optionId='portfolio-option:'+slug(subzoneCode)+':'+portfolioSlug+':'+slug(input.scenario.id)+':'+slug(input.preset.id);
      var evaluationId=optionId+':evaluation';
      var interventionNames=(input.portfolios[row.portfolio]||row.interventions||[]).slice();
      addNode(graph,{id:portfolioTypeId,type:'reusable_portfolio_type',label:row.portfolio,properties:{intervention_types:interventionNames}});
      addNode(graph,{id:optionId,type:'site_specific_portfolio_instance',label:row.portfolio+' for '+subzoneLabel,properties:{status:'candidate',admissible:row.formal_rank_risk!==null&&row.formal_rank_risk!==undefined}});
      addEdge(graph,optionId,'instance_of',portfolioTypeId);
      addEdge(graph,optionId,'proposed_for',subzoneId);
      addEdge(graph,optionId,'evaluated_in',decisionId);
      interventionNames.forEach(function(name){
        var typeId='solution-type:'+slug(name);
        var instanceId='candidate-solution:'+slug(subzoneCode)+':'+slug(name);
        var meta=input.interventions[name]||{};
        addNode(graph,{id:typeId,type:'reusable_urban_solution_type',label:name,properties:{capex:meta.capex||null,lock_in:!!meta.lock,documented_effect_ranges:{eui_pct:meta.eui_pct||null,heat_delta:meta.heat_delta||null,green_delta:meta.green_delta||null},source:meta.source||''}});
        if((meta.eui_pct||[]).some(function(value){return +value!==0;})){
          addEdge(graph,typeId,'affects','indicator:eui',{effect_range:meta.eui_pct});
          addEdge(graph,typeId,'affects','indicator:carbon',{via:'energy-to-carbon dependency',effect_range:meta.eui_pct});
        }
        if((meta.heat_delta||[]).some(function(value){return +value!==0;}))addEdge(graph,typeId,'affects','indicator:heat',{effect_range:meta.heat_delta});
        if((meta.green_delta||[]).some(function(value){return +value!==0;}))addEdge(graph,typeId,'affects','indicator:green',{effect_range:meta.green_delta});
        if(meta.access_bonus)addEdge(graph,typeId,'affects','indicator:access',{bonus:meta.access_bonus});
        if(meta.equity_bonus)addEdge(graph,typeId,'affects','indicator:equity',{bonus:meta.equity_bonus});
        if(name==='Mixed-use zoning'){
          addEdge(graph,typeId,'affects','indicator:density',{implementation:'engine suitability benefit'});
          addEdge(graph,typeId,'affects','indicator:economy',{implementation:'engine contextual benefit'});
        }
        if(name==='District cooling')addEdge(graph,typeId,'affects','indicator:economy',{implementation:'engine contextual benefit'});
        if(!solutionInstances[instanceId]){
          addNode(graph,{id:instanceId,type:'site_specific_solution_instance',label:name+' candidate in '+subzoneLabel,properties:{status:'candidate; not implemented'}});
          addEdge(graph,instanceId,'instance_of',typeId);
          addEdge(graph,instanceId,'proposed_for',subzoneId);
          solutionInstances[instanceId]=true;
        }
        addEdge(graph,portfolioTypeId,'composed_of',typeId);
        addEdge(graph,optionId,'composed_of',instanceId);
      });
      addNode(graph,{id:evaluationId,type:'evaluation_result',label:row.portfolio+' evaluation',properties:{mean_score:finite(row._mean_full)!=null?row._mean_full:row.mean,downside_proxy:finite(row._p05_full)!=null?row._p05_full:row.p05,risk_score:finite(row._risk_full)!=null?row._risk_full:row.risk,regret:finite(row._regret_full)!=null?row._regret_full:row.mm_regret,lock_in:row.lock,lock_penalty:row.lock_pen,mean_rank:row.rank_mean,risk_rank:row.formal_rank_risk===null?null:row.rank_risk,feasibility:row.feasibility_label||'Admissible'}});
      addEdge(graph,optionId,'has_evaluation',evaluationId);
      addEdge(graph,evaluationId,'evaluated_under',scenarioId);
      addEdge(graph,evaluationId,'weighted_by',presetId);
      if(row.formal_rank_risk===1)addEdge(graph,evaluationId,'supports',recommendationId);
      else graph.rejected_alternatives.push({portfolio:row.portfolio,option_id:optionId,evaluation_id:evaluationId,reason:row.formal_rank_risk===null?(row.feasibility_label||'Inadmissible'):'lower risk-aware rank'});
    });

    addNode(graph,{id:recommendationId,type:'formal_recommendation',label:'Preferred set: '+graph.preferred_set.join(', '),properties:{preferred_set:graph.preferred_set,decision_authority:'Layer 3 deterministic engine'}});
    addEdge(graph,recommendationId,'answers',decisionId);

    delete graph._nodeIds;
    delete graph._edgeIds;
    graph.summary={
      node_count:graph.nodes.length,
      relation_count:graph.edges.length,
      dataset_count:graph.nodes.filter(function(node){return node.type==='evidence_dataset';}).length,
      indicator_count:Object.keys(graph.traces).length,
      reusable_solution_type_count:graph.nodes.filter(function(node){return node.type==='reusable_urban_solution_type';}).length,
      site_solution_instance_count:graph.nodes.filter(function(node){return node.type==='site_specific_solution_instance';}).length,
      portfolio_instance_count:graph.nodes.filter(function(node){return node.type==='site_specific_portfolio_instance';}).length
    };
    return graph;
  }

  function esc(value){
    return String(value==null?'':value).replace(/[&<>"']/g,function(ch){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch];});
  }

  function formatValue(value){
    var n=finite(value);
    if(n===null)return 'n/a';
    return Math.abs(n)>=100?n.toFixed(1):n.toFixed(3).replace(/0+$/,'').replace(/\.$/,'');
  }

  function renderSemanticEvidence(payload){
    var summaryEl=document.getElementById('evi-semantic-summary');
    var tableEl=document.getElementById('evi-semantic-trace');
    if(!summaryEl||!tableEl||!payload||!payload.semantic)return;
    var semantic=payload.semantic;
    var summary=semantic.summary;
    summaryEl.innerHTML=[
      summary.dataset_count+' linked datasets',
      summary.indicator_count+' KPI traces',
      summary.reusable_solution_type_count+' reusable solution types',
      summary.site_solution_instance_count+' site candidates',
      summary.relation_count+' explicit relations'
    ].map(function(label){return '<span class="semantic-chip">'+esc(label)+'</span>';}).join('');
    tableEl.innerHTML='<tr><th>Indicator</th><th>Selected-object value</th><th>Role</th><th>Evidence subgraph</th><th>Objective / limitation</th></tr>'+
      Object.keys(semantic.traces).map(function(key){
        var trace=semantic.traces[key];
        var sourcePath=trace.source_labels.length?trace.source_labels.join(' + '):'No linked source in this context';
        return '<tr><td><strong>'+esc(trace.label)+'</strong><div class="semantic-id">'+esc(trace.indicator_id)+'</div></td>'+
          '<td>'+esc(formatValue(trace.value))+' '+esc(trace.unit)+'<div class="semantic-id">'+esc(trace.evidence_status)+(trace.quality?' / quality '+esc(trace.quality):'')+'</div></td>'+
          '<td>'+esc(trace.role)+'</td><td>'+esc(sourcePath)+'<div class="semantic-id">shared key: '+esc(semantic.shared_identifiers.subzone_code)+'</div></td>'+
          '<td>'+esc(trace.objective)+'<div class="semantic-limit">'+esc(trace.limitation)+'</div></td></tr>';
      }).join('');
  }

  function augmentDecisionPackage(payload){
    var packageEl=document.getElementById('evi-package');
    var semantic=payload&&payload.semantic;
    if(!packageEl||!semantic)return;
    packageEl.querySelectorAll('.semantic-package-row').forEach(function(row){row.remove();});
    packageEl.innerHTML+='<div class="pkgrow semantic-package-row"><span class="pkgk">Semantic scope</span><span class="pkgv">'+esc(semantic.scope.urban_object_id)+' / '+esc(semantic.scope.scenario_id)+' / '+esc(semantic.scope.preset_id)+'</span></div>'+
      '<div class="pkgrow semantic-package-row"><span class="pkgk">Traceable graph</span><span class="pkgv">'+semantic.summary.node_count+' nodes / '+semantic.summary.relation_count+' relations / stable subzone ID</span></div>';
  }

  function syncSemanticEvidence(){
    var distEl=document.getElementById('evi-dist');
    if(!distEl||typeof global.getEvidencePayload!=='function')return {ok:false,reason:'missing selector or payload builder'};
    var preset=typeof eviPreset!=='undefined'?eviPreset:'Balanced';
    var scenario=typeof eviScen!=='undefined'?eviScen:'baseline';
    var district=distEl.value||(typeof ENGINE_DEFAULT_SUBZONE!=='undefined'?ENGINE_DEFAULT_SUBZONE:'QTSZ12');
    var payload=global.getEvidencePayload(district,preset,scenario);
    if(!payload)return {ok:false,reason:'no payload',district:district,preset:preset,scenario:scenario};
    global.EVIDENCE_PAYLOAD=payload;
    renderSemanticEvidence(payload);
    augmentDecisionPackage(payload);
    return {ok:!!payload.semantic,district:district,preset:preset,scenario:scenario,hasSemantic:!!payload.semantic};
  }

  global.URBAN_SEMANTIC={
    version:VERSION,
    datasets:DATASETS,
    objectives:OBJECTIVES,
    indicators:KPI_DEFINITIONS,
    buildDecisionSubgraph:buildDecisionSubgraph,
    renderSemanticEvidence:renderSemanticEvidence,
    syncEvidence:syncSemanticEvidence
  };

  if(typeof getEvidencePayload==='function'){
    var baseGetEvidencePayload=getEvidencePayload;
    getEvidencePayload=function(dist,preset,scen){
      var payload=baseGetEvidencePayload(dist,preset,scen);
      if(!payload)return payload;
      var context=getAreaContext(dist);
      var scenarioMeta=SCENS[scen]||SCENS.baseline;
      var effectiveWeights=blendScenarioWeights(E.weight_presets[preset]||E.weight_presets.Balanced,scenarioMeta.weight_override,scenarioMeta.weight_mix);
      var scenarioData=getScenarioData(dist,preset,scen);
      payload.semantic=buildDecisionSubgraph({
        district:dist,
        context:context,
        scenario:{id:scen,label:scenarioMeta.label||scen,meta:scenarioMeta},
        preset:{id:preset,weights:effectiveWeights},
        portfolios:E.portfolios,
        interventions:E.interventions,
        kpiDirections:KPI_DIR,
        table:scenarioData.table,
        decision:{preferred_set:(scenarioData.preferred_set_risk||[scenarioData.winner_risk]).slice(),feasibility_rules:scenarioData.feasibility_rules||null}
      });
      return payload;
    };
  }

  if(typeof renderEvidence==='function'){
    var baseRenderEvidence=renderEvidence;
    renderEvidence=function(){
      baseRenderEvidence();
      syncSemanticEvidence();
    };
  }

  if(typeof global.goPage==='function'){
    var baseGoPage=global.goPage;
    global.goPage=function(id){
      var result=baseGoPage(id);
      if(id==='evidence')setTimeout(syncSemanticEvidence,0);
      return result;
    };
  }

  var evidenceCards=document.getElementById('evi-cards');
  if(evidenceCards&&typeof MutationObserver!=='undefined'){
    new MutationObserver(function(){syncSemanticEvidence();}).observe(evidenceCards,{childList:true});
  }
  ['evi-dist','evi-presets','evi-scens'].forEach(function(id){
    var element=document.getElementById(id);
    if(!element)return;
    element.addEventListener(id==='evi-dist'?'change':'click',function(){setTimeout(syncSemanticEvidence,0);});
  });
  setTimeout(syncSemanticEvidence,0);
})(window);
