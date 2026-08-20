from verification.invariants import method_runtime_check,referential_integrity

def detect(name,payload):
    if name=="precision_ranking":return "RANKING_INTEGRITY_FAILURE" if payload["authoritative_rank"]!=payload["rounded_rank"] else "MISS"
    if name=="display_authority":return "DISPLAY_AUTHORITY_FAILURE" if payload["authoritative"]!=payload["display_capped"] else "MISS"
    if name=="metric_direction":return "METRIC_DIRECTION_FAILURE" if payload["declared_direction"]!=payload["executed_direction"] else "MISS"
    if name=="scenario_binding":return "REFERENTIAL_INTEGRITY_FAILURE" if payload["expected"]!=payload["actual"] else "MISS"
    if name=="feasibility":return "FEASIBILITY_INTEGRITY_FAILURE" if not payload["feasible"] and payload["preferred"] else "MISS"
    if name=="lineage":return referential_integrity(payload["nodes"],payload["alternative_id"])
    if name=="parameter_realisation":return "PARAMETER_REALISATION_FAILURE" if not payload.get("transformation") and payload["declared"]!=payload["effective"] else "MISS"
    if name=="method_claim":return method_runtime_check(payload["label"],payload.get("evidence",{}))
    raise KeyError(name)

MUTATIONS={
 "precision_ranking":{"authoritative_rank":1,"rounded_rank":2},
 "display_authority":{"authoritative":104.2,"display_capped":92},
 "metric_direction":{"declared_direction":"benefit","executed_direction":"cost"},
 "scenario_binding":{"expected":"baseline","actual":"extreme"},
 "feasibility":{"feasible":False,"preferred":True},
 "lineage":{"alternative_id":"A","nodes":[{"alternative_id":"A"},{"alternative_id":"B"}]},
 "parameter_realisation":{"declared":.30,"effective":.247,"transformation":None},
 "method_claim":{"label":"Monte Carlo CVaR","evidence":{}}
}
