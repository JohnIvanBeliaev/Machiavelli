# Verified LLM decision agent

## Implemented contribution

Machiavelli uses a representation-independent `ModelExecution` as authoritative ground truth and compiles it into mode-specific evidence packages for three bounded LLM roles:

1. **Explain / RAG** — explains verified scores, dependencies, penalties, constraints and ranks using cited graph node and edge identifiers.
2. **Contest** — generates structured dissent from the position of a rejected alternative without changing the selected result.
3. **Co-design** — proposes bounded `KEEP`, `REMOVE` and `SWAP` revisions for deterministic re-evaluation; it cannot directly set score, rank, feasibility or preferred set.

Every structured response passes through a general claim checker before release. The checker validates execution scope, evidence identifiers, numerical values, asserted relationships, mode authority and the map-only boundary. Unsupported responses are blocked and not returned as verified output.

The runtime is adapter-based. It can call a hosted LLM through an injected adapter, but the LLM never receives direct write access to `ModelExecution`, oracle output or provenance.

## Empirical pilot already completed

- Model: GPT-5.6 Sol, low reasoning effort.
- 48 structured outputs across 12 paired cases.
- Conditions: generic devil's advocate and alternative-situated critique.
- Mechanisms: evaluation-rule reversal and feasibility exclusion.
- Total usage: 235,571 tokens.
- Schema validity: 100% in both conditions.
- Numerical validity: 100% in both conditions.
- Relational validity: 100% in both conditions.
- Checker-supported rate: 100% in both conditions.
- Claim-type set differed across paired conditions in 75% of cases.

This is a bounded objection pilot, not evidence of autonomous planning or improved decision quality.

## Honest CV formulations

**Compact**

> Built an evidence-bounded LLM decision agent over immutable urban-model execution graphs, supporting verified explanation/RAG, alternative-situated critique and constrained co-design proposals with automatic numerical, relational and authority checking.

**With evaluation**

> Designed and evaluated a structured LLM critique protocol on 48 GPT-5.6 outputs across 12 paired urban-decision cases; implemented execution-scoped citations and a claim checker that validated schema, numerical values, graph relations and permitted actions before releasing outputs.

**Architecture-focused**

> Architected a representation-independent AI/decision boundary in which LLM agents may interpret, contest and propose revisions while an authoritative model, immutable execution store and independent oracle retain exclusive control over scores, constraints, feasibility and rank.

Do not claim that the system is an autonomous urban planner, that RDF improves LLM reasoning, or that the pilot demonstrates improved human decision quality.
