# Ambiguous or undocumented behaviours

| ID | Behaviour | Verification consequence | Initial severity |
|---|---|---|---|
| U01 | JavaScript `||` treats an observed zero EUI/carbon as missing | Oracle must reproduce code while flagging input semantics | HIGH if zero is legitimate |
| U02 | “Weight override” is a 55% target blend, not replacement | Declared/effective audit must expose both values | HIGH |
| U03 | Intervention uncertainty ranges exist but only midpoint `[1]` executes | No stochastic/range claim is supported | MEDIUM |
| U04 | `p05` and `cvar` identifiers name deterministic proxies | Method/runtime checker must reject stochastic claims | MEDIUM |
| U05 | Regret is displayed as part of selection logic but does not enter risk | Method claim differs from executed formula | HIGH explanatory; numerical winner unchanged |
| U06 | Scenario lock penalty is rounded before risk | Oracle must reproduce this intentional early rounding | HIGH if omitted |
| U07 | KPI values such as heat/green/equity are rounded before portfolio scoring | These are authoritative rounding points, not display-only | HIGH |
| U08 | Exact tie uses epsilon and multiple rank-1 alternatives; convenience winner is name-ordered | Winner and preferred set must be tested separately | CRITICAL if collapsed incorrectly |
| U09 | Constrained mean preferred set is not feasibility-filtered | Formal selection must be identified as risk preferred set | HIGH |
| U10 | Infeasible alternatives receive trailing convenience `rank_risk` but `formal_rank_risk=null` | Consumers must use the formal field | CRITICAL attribution risk |
| U11 | Precomputed and dynamic modes do not share the same intermediate observability | Frozen scope must declare which mode is being verified | MEDIUM |
| U12 | `analyticalValue` may fall back to a display field if a full field is absent | Oracle comparison must fail missing authoritative fields rather than silently accepting display fallback | HIGH |
| U13 | Density is benefit-oriented in auxiliary score and a burden in heat context | Simple global direction metadata is insufficient | MEDIUM |
| U14 | `green_to_heat` and `heat_to_eui` labels exist in data/UI but are not both direct authoritative portfolio equations | Method inventory must distinguish narrative dependency from executed scoring dependency | MEDIUM |

