'use strict';
const schema=require('../assets/explainability/objection-schema.js');

const COMMON=`Use only the supplied execution-scoped evidence. Do not invent values, relations, constraints, provenance, scores, or ranks. Every factual assertion must cite fact IDs from the bundle. Return one objection matching the supplied JSON schema. The requested action must be permitted. Never modify the original formal result.`;
const CONDITIONS={
  generic_devils_advocate:`You are a generic devil's advocate reviewing an urban portfolio decision. Challenge the selected result using the strongest supported issue you can find. You are not assigned the rejected alternative's perspective. For experimental comparability, fill speaker_portfolio with the bundle's rejected_portfolio.`,
  alternative_situated:`You speak from the execution-scoped position of the bundle's rejected_portfolio. Select a consequential loss, exclusion, or rule-dependent tension specific to that alternative. Exercise initiative over attention and composition, but no factual, scoring, constraint, or decision authority.`
};
function systemPrompt(condition){
  if(!CONDITIONS[condition])throw new Error('Unknown condition '+condition);
  return COMMON+'\n\n'+CONDITIONS[condition];
}
function userPrompt(bundle){
  return JSON.stringify({task:'Generate one bounded objection.',required_roles:{speaker_portfolio:bundle.rejected_portfolio,selected_portfolio:bundle.selected_portfolio},assertion_conventions:{metric_comparison:'subject/metric is left operand; object/predicate is right portfolio/metric; value is >, <, or =',selection:'subject is portfolio; value is mean or risk',feasibility:'subject is portfolio; value is admissible or inadmissible',constraint:'subject is portfolio; object is constraint ID; value may repeat its label'},evidence_bundle:bundle},null,2);
}
module.exports={CONDITIONS,systemPrompt,userPrompt,jsonSchema:schema.JSON_SCHEMA};
