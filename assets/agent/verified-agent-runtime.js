(function(root,factory){
  var checker=typeof module==='object'&&module.exports?require('./general-claim-checker.js'):root.MachiavelliGeneralClaimChecker;
  var api=factory(checker);if(typeof module==='object'&&module.exports)module.exports=api;else root.MachiavelliVerifiedAgentRuntime=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(checker){
  'use strict';
  function create(config){
    if(!config||!config.package)throw new Error('verified agent package required');
    var pkg=config.package,adapter=config.adapter||null,log=[];
    function prepare(mode,focus){
      if(!pkg.modes[mode])throw new Error('unsupported mode '+mode);
      var modePkg={schema:'machiavelli.llm-request.v1',mode:mode,execution_id:pkg.execution_id,contract:pkg.modes[mode].contract,globally_forbidden:pkg.globally_forbidden,graph:pkg.graph,focus:focus||null,instruction:'Use only cited node and edge IDs. Report numbers with their source node IDs. Return structured JSON; never alter execution truth.'};
      return modePkg;
    }
    function verify(mode,response){return checker.check(prepare(mode),response);}
    async function run(mode,focus){
      if(!adapter||typeof adapter.complete!=='function')throw new Error('LLM adapter unavailable');
      var request=prepare(mode,focus),started=Date.now(),raw=await adapter.complete(request),check=checker.check(request,raw),entry={run_id:'agent-'+Date.now().toString(36),mode:mode,execution_id:pkg.execution_id,latency_ms:Date.now()-started,status:check.status,check:check};
      log.push(entry);
      return check.status==='SUPPORTED'?{status:'RELEASED',response:raw,verification:check,run:entry}:{status:'BLOCKED',response:null,verification:check,run:entry};
    }
    return {prepare:prepare,verify:verify,run:run,log:function(){return JSON.parse(JSON.stringify(log));}};
  }
  return {create:create};
});
