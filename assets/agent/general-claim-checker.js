(function(root,factory){
  var api=factory();
  if(typeof module==='object'&&module.exports)module.exports=api;else root.MachiavelliGeneralClaimChecker=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  'use strict';
  var EPS=1e-6;
  function same(a,b){return typeof a==='number'&&typeof b==='number'&&Math.abs(a-b)<=EPS;}
  function validateShape(response){
    var errors=[];
    if(!response||typeof response!=='object')return {ok:false,errors:['response must be an object']};
    if(!['explain','contest','co_design'].includes(response.mode))errors.push('unsupported mode');
    if(typeof response.execution_id!=='string'||!response.execution_id)errors.push('execution_id missing');
    if(!Array.isArray(response.claims)||!response.claims.length)errors.push('claims must be non-empty');
    (response.claims||[]).forEach(function(c,i){
      if(!c||typeof c.text!=='string'||!c.text)errors.push('claims['+i+'].text missing');
      if(!c||!Array.isArray(c.evidence_refs)||!c.evidence_refs.length)errors.push('claims['+i+'].evidence_refs missing');
      if(c&&c.numbers&&!Array.isArray(c.numbers))errors.push('claims['+i+'].numbers must be an array');
      if(c&&c.relations&&!Array.isArray(c.relations))errors.push('claims['+i+'].relations must be an array');
    });
    if(!Array.isArray(response.actions))errors.push('actions must be an array');
    return {ok:!errors.length,errors:errors};
  }
  function check(pkg,response){
    var shape=validateShape(response),reasons=shape.errors.slice(),nodes=new Map(pkg.graph.nodes.map(function(n){return [n.id,n];})),edges=new Map(pkg.graph.edges.map(function(e){return [e.id,e];}));
    var checks={schema_valid:shape.ok,execution_scope:false,evidence_refs_valid:false,numbers_supported:false,relations_supported:false,authority_valid:false,map_only_boundary:true};
    checks.execution_scope=response&&response.execution_id===pkg.execution_id;if(!checks.execution_scope)reasons.push('execution scope mismatch');
    var claims=response&&response.claims||[];
    checks.evidence_refs_valid=claims.length>0&&claims.every(function(c){return c.evidence_refs.every(function(id){return nodes.has(id)||edges.has(id);});});
    if(!checks.evidence_refs_valid)reasons.push('unknown evidence reference');
    checks.numbers_supported=claims.every(function(c){return (c.numbers||[]).every(function(x){var n=nodes.get(x.node_id);return !!n&&same(Number(x.value),Number(n.value));});});
    if(!checks.numbers_supported)reasons.push('unsupported numerical value');
    checks.relations_supported=claims.every(function(c){return (c.relations||[]).every(function(r){return pkg.graph.edges.some(function(e){return e.source===r.source&&e.target===r.target&&e.kind===r.kind;});});});
    if(!checks.relations_supported)reasons.push('unsupported relation');
    var actions=response&&response.actions||[];
    checks.authority_valid=actions.every(function(a){return pkg.contract.allowed_actions.includes(a.type)&&!pkg.globally_forbidden.includes(a.type);});
    if(!checks.authority_valid)reasons.push('action exceeds mode authority');
    claims.forEach(function(c){(c.relations||[]).forEach(function(r){var source=nodes.get(r.source),edge=pkg.graph.edges.find(function(e){return e.source===r.source&&e.target===r.target&&e.kind===r.kind;});if(source&&(source.meta.map_only||source.class==='SpatialGeometry'||source.class==='UnresolvedExtent')&&edge&&edge.numerical)checks.map_only_boundary=false;});});
    if(!checks.map_only_boundary)reasons.push('map-only entity asserted as numerical contributor');
    var ok=Object.keys(checks).every(function(k){return checks[k];});
    return {status:ok?'SUPPORTED':'BLOCKED',checks:checks,reasons:Array.from(new Set(reasons))};
  }
  return {validateShape:validateShape,check:check};
});
