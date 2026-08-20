# Verified execution, revision, and bounded-AI result package

## Research claim

Machiavelli now supports a representation-independent chain from an authoritative deterministic model execution to verified computation records, an execution graph, revision-frontier analysis, and evidence-bounded AI outputs. RDF is one standards-based projection and validation surface; it is not claimed to improve LLM reasoning or to be necessary for the decision method.

## Implemented system

1. `app.js` remains the only source of numerical truth.
2. The shadow `ModelExecution` record captures already-computed inputs, realized parameters, intermediate values, contributions, clamps, fallbacks, penalties, constraints, scores, preferred sets, and ranks; it does not recompute them.
3. The same substantive execution can be projected as flat typed records or RDF.
4. The Decision Compiler declares query class, allowed actions, forbidden actions, and execution-scoped evidence.
5. Three bounded AI modes are wired: explanation (`WHY_CURRENT_WINNER`), policy/RAG (`IS_CLAIM_SUPPORTED`), and co-design (`WHAT_WOULD_FLIP_DECISION`). None receives numerical or ranking authority.
6. The revision frontier searches the envelope spanned by four declared stakeholder profiles. This is a model-declared sensitivity domain, not a universal professional validity interval.

## Verified quantitative results

### Independent numerical oracle

- 140 frozen configurations and 840 alternative evaluations.
- 10,500 numerical/selection fields compared: 0 mismatches, 0 invariant failures, and 0 property failures.
- 10 hand-calculated gold cases, 5 historical regression cases, and 8/8 deliberate mutation detectors passed.
- A larger invariance sweep covered 9,296 configurations and 55,776 alternative evaluations with 0 mismatches.

### Semantic/RDF validation

- One valid RDF fixture produced 0 violations; 6/6 deliberately corrupted fixtures were detected.
- Detected classes cover missing configuration identity, missing execution binding, duplicate node identity, invalid numeric literal, missing edge source, and cross-execution endpoint.
- SHACL shapes are present. The automated fixture gate is currently a companion contract validator because `pySHACL` is not installed locally; this result must not be described as a pySHACL execution.

### Validated revision frontier

- 140 configurations x 8 weights = 1,120 parameter/configuration scans.
- 93/140 configurations contained at least one preferred-set transition inside the declared-profile envelope.
- 149/1,120 parameter/configuration pairs contained a transition.
- This demonstrates local revisability under already-declared stakeholder priorities, not external professional validity of those numerical ranges.

### Objection experiment

- 48 hosted GPT-5.6 Sol outputs: 12 execution-scoped cases x 2 conditions x 2 repetitions.
- Current checker v1.1 found 48/48 schema-valid, evidence-supported, numerically valid, relationally valid, role-consistent, and action-valid outputs; 0 unsupported outputs.
- Generic devil's advocate: 22/24 hidden-tradeoff and 2/24 constraint-consequence objections.
- Alternative-situated dissent: 8/24 hidden-tradeoff and 16/24 constraint-consequence objections.
- Across 12 paired cases, selected claim-type sets differed in 75%; requested-action sets differed in 33.3%.
- This is a small deterministic-checker pilot, not a human-rated creativity, usefulness, persuasion, or decision-quality study. It supports protocol compliance and a preliminary framing-diversity signal only.

## Negative and bounded findings

- Regret is a post-score diagnostic, not a term in formal risk.
- `p05` and `cvar` are compatibility aliases for deterministic proxies, not percentile estimation, Monte Carlo output, or CVaR.
- Weight override participates in the implemented 45% preset + 55% scenario/override blend; it is not full replacement of effective weights.
- With budget feasibility, risk preferred sets are rebuilt after filtering while the mean preferred-set field retains the pre-filter evaluation reference.
- No independent benefit of graph rendering for LLM reasoning is claimed. RDF provides explicit identity, relationships, queryability, and validation.

## Paper-ready contribution

The contribution is not that a knowledge graph makes an LLM smarter. It is an executable separation of authority: the model computes; the execution record preserves ground truth; semantic projections validate and query it; the revision frontier exposes where decisions can change; the Decision Compiler gives AI bounded evidence and permissible actions; and the checker rejects unsupported objections. The research object is the transition from opaque selection to verified, revisable, and contestable decision practice.

## Evidence package

- `verification/reports/latest_verification_report.md`
- `verification/rdf/model-execution.shacl.ttl` and `verification/rdf/fixtures/`
- `evaluation/results/validated-revision-frontier.json`
- `evaluation/results/2026-08-11T07-40-44-277Z/runs.ndjson` and `summary.json`
- `assets/explainability/decision-compiler.js`
- `assets/explainability/ai-mode-compiler.js`
