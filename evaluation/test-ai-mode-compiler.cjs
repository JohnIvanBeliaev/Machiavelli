'use strict';
const assert=require('assert');
const path=require('path');
const {loadEngine}=require('./lib/engine-loader.js');
const ctx=loadEngine(path.resolve(__dirname,'..'));
const payload={selectedPortfolio:'Climate package',scores:{risk:61.2},alternatives:[]};
const expected={explanation:'WHY_CURRENT_WINNER',rag:'IS_CLAIM_SUPPORTED',co_design:'WHAT_WOULD_FLIP_DECISION'};
for(const [mode,queryClass] of Object.entries(expected)){
  const pkg=ctx.MachiavelliAIModeCompiler.compile(mode,payload);
  assert.equal(pkg.queryClass,queryClass);
  assert(pkg.forbiddenActions.includes('CHANGE_RANK'));
  assert.equal(pkg.evidence.scores.risk,61.2);
}
assert.throws(()=>ctx.MachiavelliAIModeCompiler.compile('decision_maker',payload));
console.log(JSON.stringify({status:'passed',modes:Object.keys(expected),numericalAuthorityDelegated:false},null,2));
