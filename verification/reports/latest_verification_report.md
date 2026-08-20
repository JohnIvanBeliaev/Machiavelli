# VERIFICATION REPORT

Engine version: machiavelli-v26-modular
Source hash: `07c32ae5b857cc52ade743d7d199bad1dece315fd1f35fdc39894d6796e53310`
Timestamp: 2026-08-19T13:00:18.875302+00:00

Gold cases: 10/10 PASS
Frozen cases: 140 checked / 840 alternative evaluations
Intermediate numerical comparisons: 10500 fields checked / 0 mismatches
Numerical integrity: PASS
Parameter integrity: PASS
Ranking integrity: PASS
Feasibility integrity: PASS
Referential integrity: PASS (clean property and corrupted fixture)
Display separation: PASS (gold/property tests)
Method/runtime consistency: PASS detector; unresolved production terminology listed below
Property tests: PASS
Historical regressions: 5/5 prevented
Mutation detection: 8/8

## Verification boundary

The Python oracle independently recomputes raw observations → eight KPI → contextual fits → contribution vectors → scores → deterministic downside → lock-in → feasibility → ranks and preferred set.

## Known unresolved discrepancies

- D01: regret is described as part of selection but is not included in the risk formula.
- D02: p05/CVaR-like identifiers represent deterministic proxies, not stochastic procedures.
- D03: scenario weight override is a 45/55 blend rather than replacement.
- D04: constrained mean preferred set remains pre-feasibility.

## Mutation detection

- precision_ranking: `RANKING_INTEGRITY_FAILURE`
- display_authority: `DISPLAY_AUTHORITY_FAILURE`
- metric_direction: `METRIC_DIRECTION_FAILURE`
- scenario_binding: `REFERENTIAL_INTEGRITY_FAILURE`
- feasibility: `FEASIBILITY_INTEGRITY_FAILURE`
- lineage: `REFERENTIAL_INTEGRITY_FAILURE`
- parameter_realisation: `PARAMETER_REALISATION_FAILURE`
- method_claim: `METHOD_RUNTIME_MISMATCH`
