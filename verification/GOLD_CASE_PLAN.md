# Proposed hand-worked gold cases

The current engine is contextual and intervention-based; gold cases will use deliberately minimal canonical manifests rather than invented “raw criterion sum” behaviour.

1. **G01 Basic grouped aggregation** — two alternatives, fixed contribution vectors, no lock, no scenario modification.
2. **G02 Core versus auxiliary grouping** — verifies independent group normalisation and the 85/15 bounded shift.
3. **G03 Scenario weight realisation** — one criterion exposes the 45/55 declared-to-effective blend.
4. **G04 Scenario KPI boost ordering** — exactly one boost changes before aggregation.
5. **G05 Downside proxy** — known mean, sample count and lock class; manual p05/lower-tail/risk.
6. **G06 Lock penalty** — one locked high-capex intervention and Green Mark sunk score.
7. **G07 Exact analytical tie** — equal full-precision risk, two-member preferred set, deterministic name ordering.
8. **G08 Display near tie** — equal rounded display risk but distinct `_risk_full` ranks.
9. **G09 Infeasible high scorer** — highest base risk excluded in constrained scenario.
10. **G10 Feasibility penalty** — one high-capex admissible alternative loses exactly six risk points before re-ranking.
11. **G11 Alternative isolation** — changing B’s interventions leaves every A intermediate identical.
12. **G12 Tree shade dual path** — shade changes Green/mitigation/Heat and both tree-intervention fits without cross-alternative contamination.
13. **G13 Fit clamp boundary** — raw Shading + trees fit above maximum is capped before all effects.
14. **G14 P05 floor** — uncertainty exceeds mean; proxy floors at zero and risk reconciles.
15. **G15 Scenario/alternative binding** — numerically plausible result with wrong scenario ID is rejected.
16. **G16 Method/runtime claim** — deterministic proxy passes when labelled proxy and fails when labelled Monte Carlo/CVaR.

Every case will contain `input.json`, `expected.json` and `HAND_CALCULATION.md`. Expected files will be derived manually from `FORMULA_SPEC.md`, not exported from the production engine.

