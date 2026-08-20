(function(root){
  'use strict';

  var executions=[];
  var active=null;
  var sequence=0;

  function clone(value){
    return value==null?value:JSON.parse(JSON.stringify(value));
  }

  function stableStringify(value){
    if(value===null||typeof value!=='object')return JSON.stringify(value);
    if(Array.isArray(value))return '['+value.map(stableStringify).join(',')+']';
    return '{'+Object.keys(value).sort().map(function(key){return JSON.stringify(key)+':'+stableStringify(value[key]);}).join(',')+'}';
  }

  function hash(value){
    var text=stableStringify(value),h=2166136261;
    for(var i=0;i<text.length;i++){h^=text.charCodeAt(i);h=Math.imul(h,16777619);}
    return ('00000000'+(h>>>0).toString(16)).slice(-8);
  }

  function begin(meta){
    var execution={
      executionId:'mx-'+Date.now().toString(36)+'-'+(++sequence),
      schemaVersion:'model-execution-shadow-v0.1',
      mode:'shadow',
      createdAt:new Date().toISOString(),
      meta:clone(meta||{}),
      configurationHash:hash(meta||{}),
      nodes:[],
      edges:[],
      outputs:{},
      warnings:[]
    };
    executions.push(execution);
    active=execution;
    return execution.executionId;
  }

  function use(executionId){
    active=executions.find(function(item){return item.executionId===executionId;})||null;
    return active;
  }

  function node(id,type,value,meta){
    if(!active)return null;
    var existing=active.nodes.find(function(item){return item.id===id;});
    var record={id:id,type:type,value:clone(value),meta:clone(meta||{})};
    if(existing)Object.assign(existing,record);else active.nodes.push(record);
    return id;
  }

  function edge(source,target,kind,meta){
    if(!active)return null;
    if(kind==='numericalContribution'){
      var sourceNode=active.nodes.find(function(item){return item.id===source;});
      if(sourceNode&&sourceNode.meta&&sourceNode.meta.mapOnly){
        throw new Error('map-only node cannot receive a numerical contribution edge: '+source);
      }
    }
    var record={source:source,target:target,kind:kind,meta:clone(meta||{})};
    active.edges.push(record);
    return record;
  }

  function output(key,value){
    if(active)active.outputs[key]=clone(value);
  }

  function clamp(id,inputValue,outputValue,min,max,meta){
    return node(id,'clamp',outputValue,Object.assign({inputValue:clone(inputValue),min:min,max:max,clamped:outputValue!==inputValue},meta||{}));
  }

  function fallback(id,outputValue,used,reason,meta){
    return node(id,'fallback',outputValue,Object.assign({used:!!used,reason:reason||null},meta||{}));
  }

  function validate(execution){
    var target=execution||active;
    var errors=[];
    if(!target)return {valid:false,errors:['execution missing']};
    if(!target.meta||!target.meta.alternativeId)errors.push('alternativeId missing');
    var ids=new Set();
    target.nodes.forEach(function(item){if(ids.has(item.id))errors.push('duplicate node '+item.id);ids.add(item.id);});
    target.edges.forEach(function(item){
      if(!ids.has(item.source))errors.push('edge source missing '+item.source);
      if(!ids.has(item.target))errors.push('edge target missing '+item.target);
      var sourceNode=target.nodes.find(function(nodeItem){return nodeItem.id===item.source;});
      if(item.kind==='numericalContribution'&&sourceNode&&sourceNode.meta&&sourceNode.meta.mapOnly)errors.push('map-only numerical edge '+item.source);
    });
    return {valid:errors.length===0,errors:errors};
  }

  function end(){
    var completed=active;
    active=null;
    return completed;
  }

  function clear(){executions.length=0;active=null;sequence=0;}
  function all(){return clone(executions);}
  function latest(){return executions.length?clone(executions[executions.length-1]):null;}
  function get(executionId){var found=executions.find(function(item){return item.executionId===executionId;});return found?clone(found):null;}
  function exportJson(executionId){var value=executionId?get(executionId):latest();return value?JSON.stringify(value,null,2):null;}
  function download(executionId,filename){
    if(typeof document==='undefined'||typeof Blob==='undefined'||typeof URL==='undefined')return false;
    var json=exportJson(executionId);if(!json)return false;
    var link=document.createElement('a');
    link.href=URL.createObjectURL(new Blob([json],{type:'application/json'}));
    link.download=filename||((executionId||'model-execution')+'.json');
    link.click();URL.revokeObjectURL(link.href);return true;
  }

  root.MachiavelliTrace={begin:begin,use:use,node:node,edge:edge,output:output,clamp:clamp,fallback:fallback,validate:validate,end:end,clear:clear,all:all,latest:latest,get:get,exportJson:exportJson,download:download};
})(typeof window!=='undefined'?window:globalThis);
