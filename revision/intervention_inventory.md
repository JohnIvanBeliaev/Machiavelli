# Intervention inventory — Phase 1 stop-gate audit

Audit date: 2026-08-19  
Engine: `machiavelli-v26-modular`  
Scope: the eight interventions used by the six fixed alternatives. No scoring mathematics or revision behaviour was changed.

## Baseline verification before audit

- Method/runtime terminology regression: 2,290 strings checked, 0 forbidden claims.
- Numerical invariance: 9,296 configurations, 55,776 alternative evaluations, 0 mismatches.
- Independent oracle: 140 frozen cases, 840 alternative evaluations, 10,500 fields, 0 mismatches.
- Gold cases: 10/10; historical regressions: 5/5; deliberate mutations detected: 8/8.

## Executive finding

No intervention is currently fully `REVISION_READY` for the complete specification. Seven are `PARTIALLY_DEFINED`; `Mixed-use zoning` is `NOT_REVISION_READY`.

The engine already supports a useful but narrower capability: `scorePortfolioForSubzone(..., interventionOverride, ...)` can recompute an alternative with an explicit intervention set. This makes bounded KEEP/REMOVE/ADD score counterfactuals technically possible. It does **not** yet make them valid revision candidates because:

1. budget feasibility calls `getPortfolioFeasibility(portfolio)`, which reads the original `E.portfolios[portfolio]`, not the override set;
2. intervention effect arrays are reduced to their midpoint and cannot be overridden per candidate, so `ADJUST` has no executable parameter path;
3. no intervention has a declared physical quantity, spatial target, implementation capacity, or translation rule;
4. dependencies and hard constraints are mostly implicit labels, not executable intervention-level rules;
5. traces isolate EUI/carbon/heat/green contributions, but access/equity/density/economy additions are not recorded as intervention contribution nodes;
6. contribution additivity is model-defined and contains no interaction or incompatibility model beyond portfolio-level capex/lock-in logic.

Therefore the safe first implementation after review is a **set-composition adapter plus override-aware feasibility**, followed by Level-1 KEEP/REMOVE/ADD. `ADJUST` should remain disabled until a declared parameter authority is introduced above the engine.

## Canonical alternative membership

| Alternative | Interventions |
|---|---|
| Climate package | Shading + trees; Cool roof; Green corridors |
| Energy package | HVAC upgrade; Smart controls; Envelope retrofit |
| Deep green | Shading + trees; Green corridors; Cool roof; District cooling |
| Balanced | Smart controls; Shading + trees; HVAC upgrade; Mixed-use zoning |
| Quick wins | Smart controls; Cool roof |
| Transformative | District cooling; HVAC upgrade; Green corridors; Envelope retrofit |

## Shared model behaviour

- `eui_pct`, `heat_delta`, and `green_delta` are three-value source ranges, but runtime uses index `[1]` only.
- EUI and carbon receive identical numerical intervention contributions.
- Heat contribution is `abs(mid heat_delta) * 11 * heatStress * fit`.
- Green contribution is `mid green_delta * 7 * greenGap * fit`.
- Scenario KPI boosts and score multipliers act downstream of the summed intervention contributions.
- Core path: EUI/carbon/heat/green → coreScore → bounded auxShift → mean → risk → formal rank/preferred set.
- Auxiliary path: access/density/equity/economy → auxScore → bounded auxShift → mean → risk → formal rank/preferred set.
- Lock-in is recomputed from the passed intervention set inside `portfolioLock`; constrained feasibility is not.
- No physical translation is supported for any intervention: `physical_translation_status = NOT_AVAILABLE`.

## Intervention records

### `hvac_upgrade` — HVAC upgrade

- **Classification:** `PARTIALLY_DEFINED`.
- **Alternative membership:** Energy package; Balanced; Transformative.
- **Current parameters:** `eui_pct=[-25,-17.5,-12]`; `heat_delta=[0,0,0]`; `green_delta=[0,0,0]`; `capex=high`; `lock=true`.
- **Source/authority:** “BCA Republic Plaza 17.5%; range 12–25%”. This supports a declared effect range, but runtime only executes the midpoint.
- **Affected KPIs:** EUI, carbon. Economy/access/density/equity/green/heat receive no direct contribution.
- **Fit dependencies:** retrofit potential, BCA disclosure intensity, Green Mark readiness, air-conditioning share, normalised chiller age; all clamped.
- **Contribution paths:** intervention → fit → EUI/carbon contribution → coreScore → mean → downside/lock-in → risk → rank. It also triggers portfolio lock-in and may trigger constrained high-capex penalty.
- **Hard constraints/feasibility:** high capex; in constrained state two high-capex interventions block the alternative, while exactly one produces a 6-point penalty. Current feasibility incorrectly binds to fixed bundle under override.
- **Scenario modifiers:** scenario KPI boost, score multiplier, EUI stress and scenario weight blend; constrained feasibility; scenario lock multiplier.
- **Priority sensitivity:** EUI and carbon weights directly; auxiliary weights indirectly through normalisation/auxShift only.
- **Physical quantity / translation / spatial target:** not available / not available / not available.
- **Mutable fields currently executable:** membership through intervention-set override only.
- **Immutable fields:** effect values, capex, lock and fit formula.
- **Allowed revision actions now:** KEEP; exploratory REMOVE/ADD score counterfactual. ADJUST blocked.
- **Readiness gap:** override-aware feasibility, parameter override contract, physical retrofit GFA, explicit building eligibility/dependencies.

### `smart_controls` — Smart controls

- **Classification:** `PARTIALLY_DEFINED`.
- **Alternative membership:** Energy package; Balanced; Quick wins.
- **Current parameters:** `eui_pct=[-25,-20,-12]`; `heat_delta=[-0.5,-0.3,-0.1]`; `green_delta=[0,0,0]`; `capex=med`; `lock=false`.
- **Source/authority:** “Mughal 2020 thermostat shift”; range is stored but midpoint only is executed.
- **Affected KPIs:** EUI, carbon, heat.
- **Fit dependencies:** retrofit potential, BCA intensity, Green Mark readiness, occupancy and air-conditioning share.
- **Contribution paths:** fit → EUI/carbon and heat contributions; heat also depends on heatStress; contributions → coreScore → mean → risk → rank.
- **Hard constraints/feasibility:** no direct hard constraint; counts toward maximum-three-interventions constrained rule.
- **Scenario modifiers:** heat/EUI scenario adjustments, KPI boosts, scenario multiplier and effective weights.
- **Priority sensitivity:** EUI, carbon and heat weights.
- **Physical quantity / translation / spatial target:** not available / not available / not available.
- **Mutable fields currently executable:** membership only.
- **Immutable fields:** effects, capex, lock and fit formula.
- **Allowed revision actions now:** KEEP; exploratory REMOVE/ADD. ADJUST blocked.
- **Readiness gap:** executable parameter authority, control coverage/affected GFA and override-aware feasibility.

### `shading_trees` — Shading + trees

- **Classification:** `PARTIALLY_DEFINED`.
- **Alternative membership:** Climate package; Deep green; Balanced.
- **Current parameters:** `eui_pct=[-8,-5,-2]`; `heat_delta=[-2.8,-2.2,-1.5]`; `green_delta=[4,3,1.5]`; `capex=low`; `lock=false`.
- **Source/authority:** “CFD SG: -2.2°C measured, NParks”; stored ranges are not candidate-adjustable.
- **Affected KPIs:** EUI, carbon, heat, green.
- **Fit dependencies:** greenGap, HDB ratio and tree maturity. greenGap itself depends on baseline green, tree shade, tree maturity and scenario green-gap bonus.
- **Contribution paths:** multiple paths converge downstream: treeShade affects baseline Green and heat mitigation; treeShade also affects greenGap; intervention fit then changes green/heat/EUI/carbon contributions. All reach coreScore, mean, risk and rank.
- **Hard constraints/feasibility:** only maximum-three-interventions rule; no spatial planting or canopy constraint is executable.
- **Scenario modifiers:** green-gap bonus, heat scenario, KPI boosts, score multiplier and weights.
- **Priority sensitivity:** EUI, carbon, heat and green weights.
- **Physical quantity / translation / spatial target:** canopy/trees not available / not available / no planting polygons.
- **Mutable fields currently executable:** membership only.
- **Immutable fields:** effect arrays and fit formula.
- **Allowed revision actions now:** KEEP; exploratory REMOVE/ADD. ADJUST blocked.
- **Readiness gap:** canopy/tree quantity, available planting area, spatial target, effect parameter authority and dependency constraints.

### `cool_roof` — Cool roof

- **Classification:** `PARTIALLY_DEFINED`.
- **Alternative membership:** Climate package; Deep green; Quick wins.
- **Current parameters:** `eui_pct=[-5,-3,-1]`; `heat_delta=[-2.5,-1.3,-0.8]`; `green_delta=[0,0,0]`; `capex=low`; `lock=false`.
- **Source/authority:** “Mughal 2020: -1.3°C air temp”; runtime midpoint only.
- **Affected KPIs:** EUI, carbon, heat.
- **Fit dependencies:** no intervention-specific fit; effective fit is 1. Heat contribution still depends on heatStress.
- **Contribution paths:** EUI/carbon/heat contribution → coreScore → mean → risk → rank.
- **Hard constraints/feasibility:** only bundle size; no eligible-roof-area rule.
- **Scenario modifiers:** heat/EUI scenario treatment, KPI boosts, multiplier and weights.
- **Priority sensitivity:** EUI, carbon and heat weights.
- **Physical quantity / translation / spatial target:** roof area not available / not available / no roof polygons.
- **Mutable fields currently executable:** membership only.
- **Immutable fields:** effect arrays and unit fit.
- **Allowed revision actions now:** KEEP; exploratory REMOVE/ADD. ADJUST blocked.
- **Readiness gap:** eligible roof area, coverage/intensity parameter and range, spatial target and override-aware feasibility.

### `district_cooling` — District cooling

- **Classification:** `PARTIALLY_DEFINED`.
- **Alternative membership:** Deep green; Transformative.
- **Current parameters:** `eui_pct=[-40,-30,-20]`; zero heat/green deltas; `capex=vhigh`; `lock=true`; direct economy addition `7*fit`.
- **Source/authority:** “BCA: up to 40% savings”; midpoint executed.
- **Affected KPIs:** EUI, carbon, economy; economy path is not currently represented by an intervention contribution node.
- **Fit dependencies:** density, business/commercial/white zoning share, total GFA, BCA intensity, market pressure, HDB ratio, Green Mark high-award share, water-cooled and air-conditioning shares.
- **Contribution paths:** EUI/carbon → coreScore; economy → auxScore; lock-in → risk. Multiple paths converge at mean/risk/rank.
- **Hard constraints/feasibility:** very-high capex always blocks the fixed alternative in constrained state; governance count is calculated but not enforced. Lock-in applies independently.
- **Scenario modifiers:** KPI boosts, score/lock multipliers, effective weights and constrained feasibility.
- **Priority sensitivity:** EUI, carbon and economy weights.
- **Physical quantity / translation / spatial target:** connected GFA/capacity/network length not available; no translation; no service area.
- **Mutable fields currently executable:** membership only.
- **Immutable fields:** effects, capex, lock, fit formula and economy coefficient.
- **Allowed revision actions now:** KEEP; exploratory REMOVE/ADD. ADJUST blocked.
- **Readiness gap:** largest governance and physical gap; connection capacity, service area, dependencies, feasibility binding and economy trace must be explicit.

### `green_corridors` — Green corridors

- **Classification:** `PARTIALLY_DEFINED`.
- **Alternative membership:** Climate package; Deep green; Transformative.
- **Current parameters:** `eui_pct=[-4,-2,-0.5]`; `heat_delta=[-2.2,-1.8,-1.0]`; `green_delta=[3,2,1]`; `capex=med`; `lock=false`.
- **Source/authority:** “SMU 2024: park cool island 300m”; midpoint executed.
- **Affected KPIs:** EUI, carbon, heat and green.
- **Fit dependencies:** greenGap, HDB ratio and direct tree-shade gap.
- **Contribution paths:** treeShade/baseline green → greenGap/fit → four core KPI contributions → coreScore → mean → risk → rank.
- **Hard constraints/feasibility:** only bundle size; no land continuity, corridor length or easement constraint.
- **Scenario modifiers:** green-gap bonus, heat scenario, KPI boosts, multiplier and weights.
- **Priority sensitivity:** EUI, carbon, heat and green weights.
- **Physical quantity / translation / spatial target:** green area/corridor length not available / not available / no corridor geometry.
- **Mutable fields currently executable:** membership only.
- **Immutable fields:** effects and fit formula.
- **Allowed revision actions now:** KEEP; exploratory REMOVE/ADD. ADJUST blocked.
- **Readiness gap:** corridor geometry, continuity/easement constraints, length/area quantity and parameter authority.

### `envelope_retrofit` — Envelope retrofit

- **Classification:** `PARTIALLY_DEFINED`.
- **Alternative membership:** Energy package; Transformative.
- **Current parameters:** `eui_pct=[-20,-15,-8]`; zero heat/green deltas; `capex=high`; `lock=false`.
- **Source/authority:** “BCA: double-glazing + insulation”; midpoint executed.
- **Affected KPIs:** EUI and carbon.
- **Fit dependencies:** retrofit potential, BCA intensity, Green Mark readiness, old-stock share and market pressure.
- **Contribution paths:** fit → EUI/carbon → coreScore → mean → risk → rank; capex may alter constrained feasibility/risk.
- **Hard constraints/feasibility:** high capex; two high-capex items block; one receives penalty. No façade eligibility rule.
- **Scenario modifiers:** KPI boost, score multiplier, weights and constrained feasibility.
- **Priority sensitivity:** EUI and carbon weights.
- **Physical quantity / translation / spatial target:** façade/retrofit GFA not available / not available / no building targets.
- **Mutable fields currently executable:** membership only.
- **Immutable fields:** effect arrays, capex, lock and fit formula.
- **Allowed revision actions now:** KEEP; exploratory REMOVE/ADD. ADJUST blocked.
- **Readiness gap:** eligible envelope/GFA, intervention intensity, parameter authority and override-aware feasibility.

### `mixed_use_zoning` — Mixed-use zoning

- **Classification:** `NOT_REVISION_READY`.
- **Alternative membership:** Balanced only.
- **Current parameters:** zero EUI/heat/green arrays; `capex=low`; `lock=false`; `access_bonus=0.15`; `equity_bonus=0.12`; hard-coded density addition `18*fit`; economy addition `14*fit`.
- **Source/authority:** “URA density/access”. It does not establish executable ranges for the three added effects.
- **Affected KPIs:** access, equity, density and economy.
- **Fit dependencies:** mixed zoning/typology share, density, market pressure and road/park/water/reserve share.
- **Contribution paths:** four auxiliary contributions → auxScore → capped auxShift → mean → risk → rank. These contributions currently lack individual trace nodes/edges.
- **Hard constraints/feasibility:** governance counter increments but is not enforced; maximum-three-interventions applies. No zoning permissibility, GPR or approval constraint is executable.
- **Scenario modifiers:** auxiliary KPI boosts, score multiplier and effective weights.
- **Priority sensitivity:** access, density, equity and economy weights, subject to auxShift cap.
- **Physical quantity / translation / spatial target:** GFA/programme change not available / not available / zoning polygons are context only, not revision targets.
- **Mutable fields currently executable:** membership technically changes score, but removal/addition is not yet defensible as an authorised planning operation.
- **Immutable fields:** all coefficients and fit formula.
- **Allowed revision actions now:** KEEP only. REMOVE/ADD/ADJUST blocked for research export.
- **Readiness gap:** explicit planning authority, allowed zoning transition, GPR/GFA quantities, approval constraints, contribution trace and parameter ranges.

## Source files and authoritative functions

- `assets/app.js:2`: `E.portfolios`, `E.interventions`, effect arrays, capex and lock metadata.
- `assets/app.js:642`: `getPortfolioFeasibility` — currently fixed-bundle-bound.
- `assets/app.js:664`: `applyBudgetFeasibility` — filtering, penalty and post-feasibility preferred set.
- `assets/app.js:885`: `portfolioLock` — lock-in derived from the executed intervention set.
- `assets/app.js:908`: `scorePortfolioForSubzone` — authoritative intervention scoring and override entry point.
- `assets/app.js:967`: intervention iteration, fit and contribution calculation.
- `assets/app.js:1013`: scenario modifiers after aggregation.
- `assets/app.js:1018`: core/aux aggregation through risk.
- `assets/app.js:1113`: `buildDynamicScenarioData` — fixed-six evaluation with optional per-portfolio intervention overrides.
- `assets/app.js:363`: current single-intervention removal counterfactual UI entry point.
- `assets/explainability/trace-collector.js`: shadow execution records.
- `assets/explainability/counterfactual-analysis.js`: execution comparison support.

## Readiness matrix

| Intervention | Isolated score effect | Set override | Correct revised feasibility | Parameter ADJUST | Physical translation | Final class |
|---|---:|---:|---:|---:|---:|---|
| HVAC upgrade | Yes | Yes | No | No | No | PARTIALLY_DEFINED |
| Smart controls | Yes | Yes | No | No | No | PARTIALLY_DEFINED |
| Shading + trees | Yes, multi-path | Yes | No | No | No | PARTIALLY_DEFINED |
| Cool roof | Yes | Yes | No | No | No | PARTIALLY_DEFINED |
| District cooling | Partial: economy untraced | Yes | No | No | No | PARTIALLY_DEFINED |
| Green corridors | Yes, multi-path | Yes | No | No | No | PARTIALLY_DEFINED |
| Envelope retrofit | Yes | Yes | No | No | No | PARTIALLY_DEFINED |
| Mixed-use zoning | No: auxiliary additions untraced | Technical only | No | No | No | NOT_REVISION_READY |

## Required patch order after stop-gate approval

1. Add a representation-independent immutable alternative manifest; mirror current fixed bundles.
2. Make feasibility accept the executed candidate intervention set without changing its rules.
3. Extend traces to access/equity/density/economy intervention contributions.
4. Add deterministic diagnosis using execution differences, keeping intervention status, alternative feasibility and causal role separate.
5. Freeze Phase-1 operator authority: KEEP plus declared-library ADD/REMOVE only; leave ADJUST disabled.
6. Generate Level-1 candidates, re-evaluate through the unchanged engine, and verify each execution.
7. Select one validated non-tie frontier case and freeze the acceptance condition before inspecting revision success.

## Stop-gate conclusion

The repository is ready to begin a conservative Level-1 set-revision vertical slice after the feasibility-binding defect and missing auxiliary traces are fixed. It is not ready for parameter modification or physical-design claims. Per `DESIGN_REVISION_SPEC.md` section 4, implementation stops here for review.
