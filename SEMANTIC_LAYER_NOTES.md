# Pre-LLM Semantic Decision Layer

## Purpose

The semantic layer improves the existing deterministic decision package. It does not reproduce an external semantic planning system, replace source models, alter KPI values, or compute a recommendation.

Its role is to make the analytical object explicit and queryable before any LLM receives it:

`urban object -> evidence observation -> indicator -> objective -> candidate solution -> portfolio evaluation -> recommendation`

## Local adaptation of the reference ideas

| Reference idea | Adaptation in this prototype |
|---|---|
| Reusable urban-solution types versus site-specific instances | Each intervention is a `reusable_urban_solution_type`; its application to a selected subzone is a `site_specific_solution_instance` with candidate status. Portfolio types and evaluated site-specific portfolio options are also separated. |
| Shared semantic layer across representation, evaluation, projection and synthesis | Stable entities and relations connect the selected subzone, observations, indicator definitions, scenario changes, priority weights, evaluations and the formal preferred set. |
| Explicit urban entities, classifications and regulations | URA subzone and planning-area objects, dominant zoning classes, building typologies and formal feasibility constraints are represented as nodes and relations. |
| Context-specific subgraph retrieval | `buildDecisionSubgraph()` returns only the graph required for the selected subzone, scenario, preset and portfolio-comparison task. |
| Bridging independently managed information silos | Source datasets remain separate evidence nodes. They support observations through a shared `subzone_code`; they are linked, not merged. |

## Core node types

- `urban_object_instance`
- `regulatory_classification`
- `urban_classification`
- `evidence_dataset`
- `indicator_definition`
- `indicator_observation`
- `planning_objective`
- `reusable_urban_solution_type`
- `site_specific_solution_instance`
- `reusable_portfolio_type`
- `site_specific_portfolio_instance`
- `scenario_configuration`
- `priority_preset`
- `formal_constraint`
- `evaluation_result`
- `formal_recommendation`

## Core relations

- `located_in`
- `classified_as`
- `supports`
- `defines`
- `instance_of`
- `about`
- `measures`
- `operationalises`
- `informs`
- `affects`
- `composed_of`
- `proposed_for`
- `evaluated_under`
- `weighted_by`
- `modifies`
- `imposes`
- `constrained_by`
- `has_evaluation`
- `answers`

## LLM boundary

The LLM may receive the scoped semantic graph to explain, critique, retrieve related policy context or identify missing evidence. It must not modify the graph's formal scores, ranks, admissibility results or preferred set. Those remain outputs of the deterministic Layer 3 engine.

## Current limitations

- The schema is a project-specific JSON graph, not an OWL/RDF ontology.
- Source-level records are represented through subzone observations and provenance links, not copied into one merged graph.
- Zoning is represented as an observed classification; full statutory rules and temporal validity are not yet encoded.
- Candidate solution instances describe evaluated options, not constructed assets.
- Semantic correctness and KPI validity still require expert review.
