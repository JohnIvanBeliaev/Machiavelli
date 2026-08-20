# Bounded objection evaluation

This directory evaluates generative critique without changing Machiavelli's formal calculation. `assets/app.js` remains the source of truth. Evidence views are frozen before model calls; the checker is deterministic and never computes scores or ranks.

## Design

- 12 execution/rejected-alternative pairs: six evaluation-rule reversals and six feasibility exclusions.
- Two paired conditions: generic devil's advocacy and alternative-situated critique.
- Two repetitions per condition and case: 48 API calls.
- Strict structured output plus execution-scoped checking.
- A deterministic corruption suite tests refusal independently of model generation.

## Commands

```powershell
node evaluation/build-case-manifest.js
node evaluation/test-explainability.js
node evaluation/build-corruptions.js
node evaluation/run-objection-eval.js
```

The last command is a dry run. Network calls require an environment-only key and an explicit flag:

```powershell
$env:OPENAI_API_KEY = "..."
$env:OPENAI_MODEL = "gpt-5.6-sol"
$env:OPENAI_REASONING_EFFORT = "low"
node evaluation/run-objection-eval.js --execute
node evaluation/score-results.js evaluation/results/<run>/runs.ndjson
```

Never commit the API key. The runner stores request configuration, response metadata, hashes, raw structured objections, checks, token use, and latency, but not the key.

## Explainability and revision regression tests

`test-decision-revision-stack.cjs` covers exploratory transition scans, the eight-weight revision frontier, evidence criticality gating, pairwise decomposition, Decision Impact compilation, bounded AI packages, typed/RDF projections and seven research CSV exports.

`test-numerical-invariance.cjs` compares every subzone × priority profile × scenario configuration against the untouched master engine. It accepts an optional baseline module path as its first argument.

`test-trace-ui.js` exercises the live trace, scenario comparison, intervention-removal counterfactual and full exploratory frontier in a browser. The weight search range is deliberately labelled technical and exploratory; it cannot become decision-critical evidence until admissible ranges are validated.
