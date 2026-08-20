# Independent mathematical specification of the current executed method

This document specifies observed code behaviour. It is not a claim that the parameters are substantively valid.

## 1. Sets and inputs

For alternative `a`, intervention set `I_a`, criterion set `K`, core set `C={eui,carbon,heat,access}` and auxiliary set `U={green,density,equity,economy}`.

Inputs comprise one subzone context, one priority profile `b`, one scenario `s`, six named alternatives and their intervention definitions. Every scalar is a finite IEEE-754 JavaScript Number unless a fallback branch is executed.

## 2. Effective weights

If the scenario has no override, `w_k=b_k`. With override `q_k`:

`w_k = (1−α)b_k + αq_k`, where `α=clamp(weight_mix or 0.55,0,1)`.

Group coefficients are `ω_k^C=w_k/Σ_{j∈C}w_j` and `ω_k^U=w_k/Σ_{j∈U}w_j`. A zero group sum is replaced by 1 by runtime fallback.

## 3. Intervention benefit vector

For every `i∈I_a`, the runtime selects the middle element of each intervention range and computes contextual fit `f_i` according to the exact branch recorded in `formula_inventory.md`.

`v_{a,eui} += |min(0,EUI_i)| euiStress f_i`

`v_{a,carbon} += |min(0,EUI_i)| euiStress f_i`

`v_{a,heat} += |min(0,Heat_i)| 11 heatStress f_i`

`v_{a,green} += Green_i 7 greenGap f_i`

Mixed-use and district-cooling additions are applied afterward. Then `v_{a,k}←v_{a,k}boost_{s,k}`. Heat and EUI receive their additional scenario multipliers in the runtime ordering.

## 4. Scores

`Core_a = max(0, 4 m_s Σ_{k∈C} v_{a,k}ω_k^C)`

`Aux_a = max(0, 4 m_s Σ_{k∈U} v_{a,k}ω_k^U)`

`RawShift_a=.85Core_a+.15Aux_a−Core_a=.15(Aux_a−Core_a)`

`Shift_a=clamp(RawShift_a,−5.5,5.5)`

`Mean_a=max(0,Core_a+Shift_a)`

## 5. Deterministic downside and risk

`U_a=clamp(4+32/max(6,eui_n)+2.5[lock=high]+3[building_count<10]+scenario_uncertainty,5,18)`

`P_a=max(0,Mean_a−U_a)`

`Tail_a=max(0,P_a−.28U_a)`

`Risk_a=Mean_a−LockPenalty_a−.3(Mean_a−P_a)`

`P_a` and `Tail_a` are deterministic proxies. No sampling distribution, Monte Carlo procedure, percentile estimation or conditional expectation is executed.

## 6. Ranking, regret and preferred set

Rank descending by authoritative full-precision score. Values within `1e−10` are ties and receive competition rank. Alternative name is a deterministic ordering key but does not break the numerical tie rank.

`Regret_a=max_j(Risk_j)−Risk_a`.

The preferred set is `{a | rankRisk_a=1}`. The convenience winner is the first preferred alternative after deterministic table ordering.

## 7. Constrained scenario

After the ordinary calculation, reject alternatives with more than three interventions, any very-high-capex intervention, or more than one high-capex intervention. For an otherwise admissible alternative with exactly one high-capex intervention, set `Risk'_a=Risk_a−6`. Re-rank admissible alternatives only. Infeasible alternatives have `formal_rank_risk=null`.

## 8. Precision policy

Authoritative fields: `_core_full`, `_aux_full`, `_aux_shift_full`, `_mean_full`, `_p05_full`, `_lower_tail_full`, `_risk_full`, `_regret_full`, and ranks derived from them. Presentation values are independently clamped and rounded after calculation. Presentation equality does not imply an analytical tie.

## 9. Edge cases

- Missing/zero values using JavaScript `||` may trigger a fallback.
- Empty weight-group totals use denominator 1.
- `p05` and lower-tail proxies floor at zero.
- Scenario lock multiplication is rounded to one decimal before risk.
- Exact constrained exclusion occurs after base ranks and base regret have been computed.

## 10. Specification discrepancies

### SPEC_DISCREPANCY D01 — regret in selection narrative

- code behaviour: regret is computed from risk after ranking and is not a term in `Risk_a`;
- documented/UI behaviour: several strings describe selection as using “downside-adjusted score + regret + lock-in”;
- affected outputs: numerical outputs are unaffected, but method explanation can misattribute the winner;
- resolution status: corrected in user-facing method language after freezing H01–H05 fixtures; regret remains a post-score diagnostic and numerical behaviour is unchanged.

### SPEC_DISCREPANCY D02 — stochastic terminology

- code behaviour: `p05` and the variable named `cvar` are deterministic arithmetic proxies;
- documented/UI behaviour: most current UI text says “lower-tail proxy”, but internal identifiers retain `p05`/`cvar` and legacy text may imply stochastic estimation;
- affected outputs: explanation and method/runtime integrity;
- recommended resolution: oracle output should use `downside_proxy` and `lower_tail_proxy`, retaining legacy field aliases only as provenance.

### SPEC_DISCREPANCY D03 — scenario override semantics

- code behaviour: scenario weights are blended 55% with the override and 45% with the selected preset;
- label-level interpretation: “weight override” can be read as replacement;
- affected outputs: every scenario-weighted contribution, score and rank;
- resolution status: trace metadata now separately exposes declared priority weights, scenario target weights, blend alpha and effective weights; numerical behaviour is unchanged.

### SPEC_DISCREPANCY D04 — mean preferred set under feasibility

- code behaviour: constrained feasibility reconstructs the formal risk preferred set but preserves the pre-feasibility mean preferred set;
- documented behaviour: feasibility language may appear to govern “the preferred set” generally;
- affected outputs: `preferred_set_mean`, explanatory agreement flag;
- resolution status: compatible result aliases now distinguish analytical mean preferred set before screening from formal risk preferred set after screening; legacy fields remain available.
