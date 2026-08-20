# Formula inventory — Machiavelli v26 modular

Audit date: 2026-08-19  
Audited authority: `assets/app.js`  
Scope: dynamic decision calculation and the post-score budget-feasibility branch. Explainability, revision, RDF and AI modules are not numerical authorities.

## Runtime branches

| ID | Name | Source/function | Inputs | Operation and units | Declared → effective | Precision/output | Downstream |
|---|---|---|---|---|---|---|---|
| B01 | Raw/precomputed selection | `getRawScenarioData`, lines 630–661 | area, preset, scenario | Returns legacy `E.precomputed` where available; otherwise builds dynamic data | n/a | precomputed precision | UI only for legacy branch |
| B02 | Dynamic area context | `getAreaContext`, lines 802–880 | subzone summary, buildings, external spatial data | Produces eight KPI and territorial variables | source values → fallbacks/clamps/blends | several KPI are rounded before scoring | portfolio scoring |
| B03 | Portfolio scoring | `scorePortfolioForSubzone`, lines 905–1082 | context, portfolio, preset, scenario | Fits → KPI benefit vector → grouped weighted score → risk | declared weights → scenario blend → group-normalised coefficients | authoritative fields retain JS Number precision | rank/regret/feasibility |
| B04 | Dynamic decision run | `buildDynamicScenarioData`, lines 1110–1143 | six portfolios | scores, ranks, regret, dominance, preferred sets | n/a | full precision for rank | decision result |
| B05 | Budget feasibility | `applyBudgetFeasibility`, lines 663–716 | constrained run | exclusions, optional 6-point penalty, risk re-ranking | capex classes → constraints | full risk minus integer penalty | formal risk preferred set |

## Inputs and derived KPI

| ID | Quantity | Inputs and formula | Units/direction | Clamp/fallback/rounding | Downstream |
|---|---|---|---|---|---|
| K01 | `eui` | `median_eui || median(building.eui) || city median` | kWh/m²·yr; higher baseline increases intervention benefit potential | `||` treats zero as missing | EUI stress, heat context, intervention effects |
| K02 | `carbon` | `median_carbon || round1(eui × 0.402)` | engine carbon proxy; larger baseline | carbon factor 0.402; rounded fallback | carbon contribution |
| K03 | `access` | median building access | ratio; benefit | fallback 0.72 | equity, core objective |
| K04 | `green` | base green; tree blend; optional NDVI blend | percent-like; benefit | base fallback 18 mixed/8 other; tree cap 38; NDVI cap 46; `round1` after each blend | mitigation, green gap, equity, auxiliary objective |
| K05 | `density` | `clamp(.82 × log1p(GPR)/log(15) + .18 × maxFloors/40)` | ratio; benefit in score, burden in heat | 0…1 | heat, intervention fit, economy, auxiliary objective |
| K06 | `equity` | `.42 health + .34 access + .14 clamp(green/30) + .10 hdbRatio` | ratio; benefit | health fallback .68; clamp 0…1; `round3` | auxiliary objective |
| K07 | `economy` | `.26 density + .26 commercialTypology + .22 commercialZoning + .12 gmReadiness + .08 marketPressure + .06 commercialIntensity` | ratio; benefit | clamp 0…1; `round3` | auxiliary objective |
| K08 | `heat` | `round1(28.2 + 4.8×heatRisk + .08×LSTTail)` | °C proxy; larger baseline raises benefit of cooling interventions | heatRisk capped; final `round1` | heat stress, core objective |

### Heat/context chain

`greenMitigation = clamp(.38 treeShade + .16 treeMaturity + .18 clamp(green/30) + .14 clamp(2.2 largeTreeShare) + .14 NDVI, 0, 1.15)`

`builtFormHeat = clamp(.35 density + .25 clamp(GPR/10) + .20 gfaIntensity + .20 hardscape − .10 openCool, 0, 1.2)`

`anthropogenicHeat = clamp(.44 euiNorm + .18 intensiveUse + .18 gfaIntensity + .12 commercialIntensity + .08 airconShare, 0, 1.35)`

`vulnerabilityHeat = clamp(.36 hdbRatio + .27 householdStress + .17 hdbIntensity + .20 oldStock, 0, 1.1)`

`heatRiskBase = clamp(.37 builtFormHeat + .33 anthropogenicHeat + .20 vulnerabilityHeat − .22 greenMitigation − .08 openCool, 0, 1.25)`

With LST, the engine replaces this with `clamp(.54 heatRiskBase + .30 lstMeanNorm + .10 lstP90Norm + .06 commercialIntensity − .08 NDVI, 0, 1.35)`.

## Declared and effective parameters

| ID | Declared value | Realisation | Effective use | Failure condition |
|---|---|---|---|---|
| P01 | Priority weights in `E.weight_presets` | selected preset is `b_k` | normalised separately inside core and auxiliary groups | missing preset falls back to Balanced |
| P02 | Scenario `weight_override=s_k` | `w_k=.45 b_k+.55 s_k` unless `weight_mix` exists | group-normalised `w_k/Σ_group w` | treating override as replacement would disagree with runtime |
| P03 | Intervention ranges | runtime takes index `[1]` only | midpoint magnitude enters contributions | low/high endpoints are not executed |
| P04 | Scenario KPI boost | `score_k ← score_k × boost_k` | before heat/EUI stress and aggregation | unspecified boost = 1 |
| P05 | Score multiplier | explicit value, otherwise baseline 1/hot .92/extreme .84/constrained .96 | multiplies both group scores | named scenarios without explicit value fall through to 1 |
| P06 | Lock multiplier | `round1(basePenalty × multiplier)` | rounded penalty is authoritative in risk | unspecified = 1 |

Base presets: Balanced `12.5×8`; Climate-first `5,10,30,25,5,5,10,10`; Equity-first `10,10,10,10,20,5,30,5`; Growth-first `5,5,5,5,15,20,5,40`, ordered `eui,carbon,heat,green,access,density,equity,economy`.

## Intervention fits and direct contributions

For each intervention, the accumulator starts at zero for all eight criteria. `fit` starts at 1 and follows the named branch in `scorePortfolioForSubzone`.

| ID | Intervention fit | Cap |
|---|---|---|
| F01 | District cooling stage 1: `.40+.28 density+.22 business/commercial/white share+.16 clamp(GFA/800000)+.20 bcaIntensity+.10 market−.22 hdb` | .35…1.35 |
| F02 | Mixed-use: `.30+.34 mixedFit+.28 density+.20 market−.38 road/park/water/reserve share` | .20…1.28 |
| F03 | Common retrofit multiplier: `fit(.68+.24 retrofitPotential+.16 bcaIntensity)(.92+.16 gmReadiness)` | .45…1.22 |
| F04 | HVAC additional multiplier: `fit(.90+.22 aircon+.14 chillerAge)` | .45…1.30 |
| F05 | Envelope additional multiplier: `fit(.92+.20 oldStock+.10 market)` | .45…1.25 |
| F06 | Smart controls additional multiplier: `fit(.92+.18 occupancy+.10 aircon)` | .45…1.25 |
| F07 | District cooling stage 2: `fit(1−.18 gmHigh)(.90+.20 waterCooled+.12 aircon)` | .30…1.20 |
| F08 | Shading + trees: `.66+.34 greenGap+.18 hdb+.14(1−treeMaturity)` | .65…1.35 |
| F09 | Green corridors: `.66+.26 greenGap+.14 hdb+.14(1−treeShade)` | .65…1.30 |
| F10 | Cool roof | exactly 1 |

Direct contributions are:

- `c_eui = abs(min(0,eui_midpoint)) × euiStress × fit`;
- `c_carbon = c_eui`;
- `c_heat = abs(min(0,heat_midpoint)) × 11 × heatStress × fit`;
- `c_green = green_midpoint × 7 × greenGap × fit`;
- mixed-use additionally contributes `15×fit` access, `12×(.65+hdbRatio)×fit` equity, `18×fit` density and `14×fit` economy;
- district cooling additionally contributes `7×fit` economy.

All contributions are benefit-oriented. Baseline KPI values are context for benefit potential, not values directly summed into the portfolio score.

## Aggregation, downside, risk and rank

| ID | Quantity | Authoritative operation | Precision/cap | Consumers |
|---|---|---|---|---|
| A01 | Core weighted subtotal | `Σ score_k(w_k/Σcore w)`, core = eui/carbon/heat/access | full precision | coreScore |
| A02 | Auxiliary weighted subtotal | same, auxiliary = green/density/equity/economy | full precision | auxScore |
| A03 | `coreScore` | `max(0, coreWeighted×4×scenarioMultiplier)` | uncapped | mean |
| A04 | `auxScore` | `max(0, auxWeighted×4×scenarioMultiplier)` | uncapped | auxShift |
| A05 | `auxShiftRaw` | `.85 coreScore + .15 auxScore − coreScore` | full precision | auxShift |
| A06 | `auxShift` | clamp raw to `[-5.5,5.5]` | authoritative clamp | mean |
| A07 | `mean` | `max(0,coreScore+auxShift)` | uncapped full precision | downside/risk/rank |
| A08 | `uncertainty` | `clamp(4+32/max(6,eui_n)+(2.5 if high lock)+(3 if building_count<10)+scenarioAdd,5,18)` | deterministic proxy | p05/lower tail/risk |
| A09 | `p05` | `max(0,mean−uncertainty)` | deterministic proxy, not percentile simulation | lower tail/risk |
| A10 | `lowerTail` (`cvar` variable) | `max(0,p05−.28 uncertainty)` | deterministic proxy, not CVaR | display/explanation |
| A11 | lock penalty | see below | rounded before risk | risk |
| A12 | `risk` | `mean−lockPenalty−.3(mean−p05)` | uncapped full precision | risk rank/regret |
| A13 | regret | `maxRisk−risk` | derived after risk; not included in risk | display/dominance narrative |
| A14 | formal rank | descending full-precision value; tie if `abs(delta)≤1e−10`; secondary alternative name | competition rank | preferred set |
| A15 | preferred set | all alternatives with rank 1 | full precision | winner/decision |
| A16 | display values | mean/core/aux capped 0…92; p05/lowerTail/risk capped 0…100; then `round1` | presentation only | UI/export fields only |

Lock base penalty is categorical: zero locked interventions → `0`; one → `7`; two or more → `15`. The sunk score is `clamp(.65×highAwardShare+.35×bcaShare,0,1)`. If at least one intervention is locked and sunk score exceeds `.25`, add `round1(4×sunkScore)`. Lock label is high at penalty ≥15, medium at ≥7, otherwise low. Capex does not enter this base lock formula; it enters the separate constrained-feasibility branch.

## Feasibility

For the constrained scenario only:

- infeasible if intervention count >3;
- infeasible if any intervention has `capex=vhigh`;
- infeasible if high-capex count >1;
- otherwise, exactly one high-capex intervention subtracts 6 from authoritative risk;
- admissible alternatives are re-ranked by adjusted full-precision risk;
- infeasible alternatives receive no formal risk rank and cannot enter `preferred_set_risk`.

## Expected invariants

1. Core/aux weighted subtotals reconcile with their executed contributions and realised group weights.
2. `mean = coreScore + clamp(.15(auxScore−coreScore),−5.5,5.5)`, floored at zero.
3. `risk = mean−lockPenalty−.3×uncertainty` whenever `mean≥uncertainty`; otherwise the p05 floor changes the final term exactly as specified.
4. Regret is non-negative and zero for every risk-rank-1 alternative before feasibility.
5. Ranking uses `_mean_full`/`_risk_full`, never capped display values.
6. Every alternative-bound intermediate belongs to the same alternative execution.
7. A constrained infeasible alternative is absent from the formal risk preferred set.
