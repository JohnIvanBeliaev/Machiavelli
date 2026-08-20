# Machiavelli Explainability and Decision Revision Specification

Status: integrated shadow/revision baseline v0.3. The current `assets/app.js` is the sole numerical source of truth.

## 1. Architectural boundary

The canonical `ModelExecution` is representation-independent. It records inputs, realized parameters, operations, numerical contributions, clamps, fallbacks, proxies, penalties, constraints, outputs, alternative binding and ranks.

RDF, flat typed records and the interactive visual graph are projections of the same immutable execution. None may calculate or modify authoritative model values.

```text
Authoritative Engine -> ModelExecution -> Execution Store
                                      -> typed-record projection
                                      -> RDF projection (SHACL/SPARQL/interoperability)
                                      -> visual graph projection
                                      -> task-specific Decision Compiler -> bounded LLM
```

## 2. Required invariants

1. Instrumentation changes no numerical output.
2. `app.js` remains the model authority; the parameter registry is mirror-only.
3. The trace collector records values already computed by the engine and performs no model calculation.
4. Every numerical edge is bound to one execution and one alternative.
5. Display/map-only entities may have informational edges but never numerical-contribution edges.
6. Removing RDF support cannot change score, feasibility, risk or rank.
7. SHACL may reject an invalid RDF projection but may not repair canonical execution data.
8. No SPARQL query or LLM output implements decision or revision logic.
9. Use `executedDependencyPath` or `propagationPath`, not causal path, unless a separate causal model exists.
10. Additive reconciliation is required at additive nodes. Non-linear nodes must expose exact inputs, operation, pre/post values and clamps; residuals may not be hidden.

## 3. Layer separation

- Explainability observes one executed decision.
- Execution comparison identifies changed and decision-consequential values between two executions.
- Perturbation analysis creates new executions using explicitly permitted overrides.
- Revision analysis classifies consequences using declared deterministic rules.

An observed value is never mutated. A counterfactual creates a new execution containing an explicit override and reference to its baseline execution.

## 4. Milestones

### M1 - shadow execution trace

Instrument one vertical slice:

`treeShade -> Green / green mitigation / Heat -> green intervention fit and effect -> portfolio contribution -> core / auxiliary -> mean -> lower-tail proxies -> risk -> formal rank`

Deliverables: mirror registry, trace collector, canonical JSON export and numerical-invariance tests.

M1 canonical export contract:

- `schemaVersion`, `executionId`, `createdAt`, `configurationHash`, `mode`;
- execution binding: engine version, subzone, scenario, priority profile and alternative;
- immutable input and realized/effective parameter snapshots;
- typed nodes for observations, derived values, interventions, contributions, clamps, fallbacks, proxies, penalties, outputs and formal ranks;
- typed executed edges with operation metadata;
- structural validation before projection or AI compilation.

### M2 - execution comparison

Compare two immutable executions and separate changed-but-non-consequential values from changes that propagate to score, feasibility, preferred set or intervention status.

Current vertical slice implemented: comparison of complete six-alternative decision runs across scenario and priority-profile states; changed input/parameter/node values; numeric deltas; propagation classification against mean, risk and formal rank outputs; rank shifts; previous/new risk preferred sets; and budget-feasibility admission, penalty and exclusion states.

### M3 - pairwise alternative decomposition

Explain A versus B using exact additive deltas where valid and explicit non-linear operations elsewhere.

Implemented: operation-aware node and contribution deltas for two executions. Mean, risk, penalties, proxies, clamps and feasibility remain explicit; the system does not redistribute non-linear residuals across inputs.

### M4 - one-parameter transitions

Search only declared admissible override ranges. Re-execute and verify both sides of every reported transition.

Implemented as an exploratory technical scan for all eight effective-weight dimensions, with grid search and binary boundary refinement. The current `0–40` range is **not yet domain-validated**. Results may be labelled exploratory transitions, but evidence criticality must remain `NOT_TESTABLE` until each range is declared admissible. The UI builds both a selected-parameter scan and an eight-parameter revision frontier.

### M5 - revision analysis

Represent intervention state on independent dimensions: support, consequence, feasibility and evidence. A normative recommended action is emitted only when a separate explicit policy rule exists.

Current initial slice implemented: `RETAIN`, `RETAIN_WEAKENED` or `NO_RECORDED_SUPPORT`; `DECISION_SENSITIVE` or `NON_CONSEQUENTIAL`; `FEASIBLE` or `INFEASIBLE`; and `SUPPORTED` or `INSUFFICIENT_EVIDENCE`. `DECISION_CRITICAL` remains forbidden until an intervention-removal/weakening counterfactual demonstrates that the intervention can change the preferred ordering or set.

Intervention-removal counterfactual implemented for the current vertical slice. It creates an explicit intervention-set override for one alternative, re-executes all six alternatives without mutating `E.portfolios`, records new executions, and assigns `DECISION_CRITICAL` only when the formal preferred set changes.

### M6 - bounded AI

The Decision Compiler creates task-specific evidence packages. The LLM explains or critiques compiled evidence but has no numerical authority.

Implemented: deterministic Decision Impact Summary and compiler contract for six query classes. Packages explicitly permit explanation, comparison, summary, clarification and missing-information flags, while forbidding score/rank changes, constraint waivers and invented thresholds. No LLM call is required to create or validate the package.

### M7 - projections and research exports

Implemented: content-equivalent flat typed records and RDF/Turtle projections generated from one immutable `ModelExecution`; seven CSV research tables covering executions, alternatives, contributions, diffs, intervention revision, exploratory transitions and evidence criticality. RDF contains no scoring logic. SHACL validation and content-controlled RDF-versus-flat ablation remain validation-phase work.

## 5. RDF research claim

RDF is a standards-based projection for explicit identity, typed relations, constraint validation, querying and interoperability. No independent LLM-reasoning advantage is claimed. Content-matched typed-record and RDF projections must remain available for controlled representation ablations.
