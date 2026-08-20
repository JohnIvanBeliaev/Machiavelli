(function(root){
  'use strict';
  var MODE_QUERY={
    explanation:'WHY_CURRENT_WINNER',
    rag:'IS_CLAIM_SUPPORTED',
    co_design:'WHAT_WOULD_FLIP_DECISION'
  };
  function compile(mode,payload){
    if(!MODE_QUERY[mode])throw new Error('unsupported AI mode '+mode);
    if(!root.MachiavelliDecisionCompiler)throw new Error('Decision Compiler unavailable');
    var pkg=root.MachiavelliDecisionCompiler.compile(MODE_QUERY[mode],payload);
    pkg.aiMode=mode;
    pkg.modelExecutionAuthority='authoritative engine output; representation-independent';
    return pkg;
  }
  root.MachiavelliAIModeCompiler={MODE_QUERY:MODE_QUERY,compile:compile};
})(typeof window!=='undefined'?window:globalThis);
