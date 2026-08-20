# Production correction plan — execute only after verification fixtures are frozen

## Fix 1 — truthful method language

Replace claims that the winner is selected using regret with: risk is calculated from mean, deterministic downside and lock-in; regret is a diagnostic derived afterward. Rename user-facing `p05`/`CVaR` language to `downside proxy`/`lower-tail proxy`. Preserve legacy field aliases in exports for compatibility.

Risk: LOW numerically, MEDIUM method/provenance. Expected score/rank change: none.

## Fix 2 — scenario-weight terminology

Rename `weight_override` conceptually to `scenario_target_weights` in documentation and trace metadata, while retaining the existing data key and 45/55 calculation for compatibility. Display declared preset, scenario target, alpha and effective weights separately.

Risk: no numerical change. Prevents parameter-realisation ambiguity.

## Fix 3 — feasibility result contract

Make the API distinguish `analytical_mean_preferred_set` from `formal_risk_preferred_set_after_feasibility`. Consumers must never use trailing convenience `rank_risk` for excluded alternatives; only `formal_rank_risk` is authoritative.

Risk: HIGH interface semantics, no intended score change. Requires regression fixture before patching.

## Fix 4 — fail closed on missing full-precision fields

Verification/export code must not allow `analyticalValue` to substitute rounded display values when an authoritative full field is expected. Production UI fallback can remain for legacy precomputed records, but execution mode and degraded authority must be explicit.

Risk: may expose incomplete legacy records rather than silently ranking them. Implement only after enumerating affected precomputed cases.

## Fix 5 — complete raw-data oracle before coefficient changes

Independently reproduce raw building/subzone data → KPI and fallback behaviour. Until then, Phase 0 validates the decision layer from ready KPI onward, not the entire data pipeline. No coefficient or formula correction is justified solely by the current post-KPI oracle.
