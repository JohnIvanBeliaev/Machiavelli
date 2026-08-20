# Phase 3 stop-gate report: typed authority boundary

## Scope implemented

This patch implements only the deterministic boundary required before autonomous LLM tool use:

- versioned authority policy;
- typed action and revision-proposal schemas;
- deterministic authority gate;
- bounded revision proposal validator;
- dependency-injected narrow tool facade;
- adversarial boundary tests.

It does not implement an LLM call, autonomous loop, writable RDF, model mutation or persistent working memory. The authoritative `assets/app.js` scoring implementation is unchanged.

## Tool facade

- `get_case_state`
- `compare_alternatives`
- `get_revision_policy`
- `get_physical_baseline`
- `validate_proposal`
- `evaluate_revision`
- `request_human_choice`

`evaluate_revision` releases an authoritative result only when both trace and oracle verification are `PASS`.

## Tested authority violations

1. forbidden `SET_RANK` action;
2. malformed typed-action envelope;
3. silent scenario change;
4. standalone `ADD` outside the frozen Phase 2 policy;
5. unknown intervention injection;
6. agent-authored physical quantity;
7. cross-case / foreign execution reference.

The tests also verify a valid four-component SWAP, verified-result release, and suppression of score/rank output when oracle verification fails.

## Regression status

- authority boundary tests: PASS;
- Phase 2 bounded revision tests: PASS;
- QTSZ12 vertical slice: 17/17 valid traces;
- independent candidate oracle: 102 alternative evaluations, 1,037 checked fields, 0 mismatches;
- decision/revision stack: PASS;
- method/runtime consistency: PASS.

## Remaining prerequisite gaps

1. immutable persistent execution store;
2. execution-ID-addressable independent oracle service;
3. general agent claim checker;
4. agent run logging and replay protection;
5. case-scoped public working memory;
6. physical baseline values beyond `NOT_AVAILABLE` contracts.

## Stop decision

Do not connect an autonomous LLM loop yet. The next safe patch is the immutable execution store plus execution-addressable verification, followed by a general claim checker. Only then should one logged QTSZ12 agent trajectory be run.
