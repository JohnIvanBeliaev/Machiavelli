# Machiavelli — Verified AI Co-design for Urban Decisions

Machiavelli is an urban decision-intelligence prototype for making multi-criteria model decisions explainable, contestable, and revisable. It connects physical and geospatial evidence to an authoritative deterministic evaluation engine, records each run as an immutable `ModelExecution`, exposes the executed dependency graph, and gives bounded AI modes verified evidence rather than an unstructured document dump.

The central design rule is simple: AI may interpret evidence, argue for a rejected alternative, or propose bounded revisions; it cannot rewrite the model's inputs, scores, risk calculation, or rank.

## What the system demonstrates

- **Verified execution graphs** — trace actual runtime paths from evidence and model proxies through contributions, aggregation, downside, lock-in, risk, and formal rank.
- **Execution-scoped RAG** — compile query-specific evidence packages containing exact values, relations, provenance, constraints, and permitted actions.
- **Partitioned AI agency** — separate Explain, Contest, and Co-design modes from deterministic model authority and human decision authority.
- **Claim verification** — reject unsupported identifiers, values, relations, causal paths, and actions before generated text is released.
- **Revision instead of replacement** — diagnose decision margins and propose typed, bounded interventions that must be re-evaluated by the authoritative engine.
- **Semantic interoperability** — provide RDF/SHACL projections for identity, validation, and querying without claiming that graph serialization independently improves LLM reasoning.
- **Physical grounding** — preserve the epistemic transition from source records to derived spatial aggregates, model proxies, executed states, and verified outputs.

## Architecture

```mermaid
flowchart LR
  A["Physical and geospatial evidence"] --> B["Authoritative urban model"]
  B --> C["Immutable ModelExecution"]
  C --> D["Verified execution graph"]
  D --> E["Decision Compiler / execution-scoped RAG"]
  E --> F["Explain"]
  E --> G["Contest"]
  E --> H["Co-design proposal"]
  F --> I["Claim and authority checker"]
  G --> I
  H --> I
  I --> J["Human review"]
  H --> K["Deterministic re-evaluation"]
  K --> C
```

## Interfaces

- `index.html` — the Machiavelli urban evaluation application.
- `explainability-viewer/index.html` — interactive verified execution graph with overview, `treeShade → rank`, risk, Galaxis evidence, and AI-authority views.
- `llm-workbench/index.html` — bounded AI workbench for Explain, Contest, and Co-design packages.

The graph viewer and workbench include compiled JavaScript data artifacts and can be opened directly from disk. For the main application and development work, serving the directory over HTTP is recommended:

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000/`.

## Evaluation status

- Numerical invariance was checked across **55,776 alternative evaluations with zero mismatches** between authoritative and instrumented execution.
- A controlled pilot generated **48 structured LLM outputs across 12 paired decision cases**. All released outputs passed schema, numerical, relational, and action-validity checks; alternative framing changed the selected claim-type set in 75% of paired cases.
- RDF validation fixtures test valid and deliberately broken graphs. A content-controlled ablation did **not** establish an independent LLM-performance advantage from explicit graph-edge rendering; RDF is therefore used as a validation and interoperability projection, not as model business logic.

These are prototype and pilot results, not evidence of improved real-world planning outcomes.

## Repository map

- `assets/app.js` — authoritative browser model and interface logic.
- `assets/explainability/` — shadow-mode trace collection and parameter mirror.
- `execution/` — canonical execution records, graph compiler, schemas, and generated graph artifacts.
- `explainability-viewer/` — interactive graph interface.
- `llm/` and `llm-workbench/` — Decision Compiler packages and bounded AI interface.
- `agent/` — AI mode contracts, claim checker, and verified runtime.
- `verification/` — independent oracle, replay, integrity, regression, RDF, and SHACL checks.
- `physical/` — physical-evidence grounding, provenance, and canonical-building audits.
- `revision/` — revision frontier and bounded intervention analysis.
- `evaluation/` — paired objection experiment, summaries, and evaluation scripts.

## Data and reproducibility

Compact derived artifacts required by the demos are versioned. Large external source extracts, local backups, credentials, and raw hosted-model responses are excluded from Git. Source identity, transformation status, and provenance remain explicit in the execution and physical-grounding records.

## Current boundary

Machiavelli does not present an autonomous planner. The deterministic model remains authoritative over numerical evaluation and rank; the AI layer operates downstream of verified execution and has proposal authority only. Physical intervention eligibility and any consequential design change require explicit constraints, re-evaluation, and human approval.
